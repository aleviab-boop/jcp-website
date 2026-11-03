import { afterAll, beforeAll, describe, expect, it } from "vitest";
import express from "express";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Server } from "node:http";
import { load } from "cheerio";
import { buildSitemap, injectSEO, registerSeoRoutes, resolvePageSEO } from "./services/seo";
import { DEFAULT_IMAGE, getStaticSEO, publicPageSEO, routeAliases, SITE_URL } from "../shared/seo";
import { serveStatic } from "./_core/vite";
import { registerEditionsProxyRoutes } from "./routers/editionsProxyRouter";
import { portfolioSections } from "../client/src/content/portfolioSections";
import { productPages } from "../client/src/content/productPages";
import { getPageConnections, pageConnections, editionPageConnections } from "../shared/pageConnections";

const template = '<!doctype html><html><head><title>Old title</title><meta content="old" name="description"><meta property="og:title" content="old"><link href="https://wrong.example/" rel="canonical"><meta name="viewport" content="width=device-width"><style>.hero {color:blue}</style></head><body><div id="root"></div><script type="module" src="/assets/app.js"></script></body></html>';

describe("Shared SEO metadata", () => {
  it("registers each product under a unique slug and an existing portfolio section", () => {
    expect(productPages.length).toBeGreaterThan(0);
    expect(new Set(productPages.map(product => product.slug)).size).toBe(productPages.length);
    for (const product of productPages) {
      expect(product.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(portfolioSections.some(section => section.id === product.section), product.slug).toBe(true);
      expect(publicPageSEO[`/products/${product.slug}`]?.description).toBe(product.description);
    }
  });

  it("covers every static application route without indexing utilities or aliases", () => {
    const app = readFileSync(new URL("../client/src/App.tsx", import.meta.url), "utf8");
    const paths = Array.from(app.matchAll(/<Route path="([^"]+)"/g), match => match[1]).filter(path => !path.includes(":"));
    for (const path of paths) expect(getStaticSEO(path), path).toBeDefined();
    for (const path of Object.keys(routeAliases)) expect(publicPageSEO[path]).toBeUndefined();
    for (const path of ["/admin", "/admin/approval", "/unsubscribe", "/design-system", "/sections", "/404"]) expect(getStaticSEO(path)?.noindex).toBe(true);
  });

  it("injects unique escaped metadata and structured data without changing the body or styles", () => {
    const seo = { ...getStaticSEO("/order-management-system")!, title: 'Orders & "stock" <script>unsafe</script>', description: '</script><script>alert("x")</script>' };
    const html = injectSEO(template, seo);
    const $ = load(html);
    expect($("title")).toHaveLength(1);
    expect($("title").text()).toBe(seo.title);
    expect($('meta[name="description"]')).toHaveLength(1);
    expect($('meta[property="og:title"]').attr("content")).toBe(seo.title);
    expect($('meta[name="twitter:title"]').attr("content")).toBe(seo.title);
    expect($('link[rel="canonical"]')).toHaveLength(1);
    expect($('link[rel="canonical"]').attr("href")).toBe(SITE_URL + "/order-management-system");
    expect($('meta[name="viewport"]').attr("content")).toBe("width=device-width");
    expect($("style").text()).toBe(".hero {color:blue}");
    expect(html.split("<body>")[1]).toBe(template.split("<body>")[1]);
    const graph = JSON.parse($("#route-seo-structured-data").text());
    expect(graph["@graph"].map((entry: { "@type": string }) => entry["@type"])).toEqual(["Organization", "WebSite", "WebPage"]);
    expect($("script")).toHaveLength(2);
    expect(injectSEO(html, seo).match(/<title>/g)).toHaveLength(1);
  });

  it("keeps the private edition resolvable without public discovery or promotional metadata", async () => {
    const path = "/editions/2027";
    const resolved = await resolvePageSEO(path);
    expect(resolved.status).toBe(200);
    expect(resolved.seo.noindex).toBe(true);
    expect(resolved.seo.title).toBe("Private Preview | JioCommerce Editions 2027");
    expect(resolved.seo.image).toBeUndefined();
    expect(getPageConnections(path)).toEqual([]);
    for (const destinations of Object.values({ ...pageConnections, ...editionPageConnections })) {
      expect(destinations).not.toContain(path);
    }
    for (const source of Object.keys(publicPageSEO)) {
      expect(getPageConnections(source).map(link => link.href)).not.toContain(path);
    }
    const $ = load(injectSEO(template, resolved.seo));
    expect($('meta[name="robots"]').attr("content")).toContain("noindex");
    expect($("#route-seo-structured-data")).toHaveLength(0);
    expect($('meta[property="og:image"]').attr("content")).toBe(DEFAULT_IMAGE);
    expect($('meta[name="twitter:image"]').attr("content")).toBe(DEFAULT_IMAGE);
  });

  it("resolves published content metadata, rejects missing entries and distinguishes outages", async () => {
    const published = await resolvePageSEO("/blog/real-article", async () => ({ title: "Actual article", metaDescription: "Actual summary", featuredImageUrl: "/manus-storage/article.png", publishedAt: new Date("2026-01-02T00:00:00Z") }));
    expect(published.status).toBe(200);
    expect(published.seo.title).toBe("Actual article");
    expect(published.seo.type).toBe("article");
    expect(published.seo.image).toBe(SITE_URL + "/manus-storage/article.png");
    expect(published.seo.publishedAt).toBe("2026-01-02T00:00:00.000Z");
    expect((await resolvePageSEO("/blog/missing", async () => null)).status).toBe(404);
    const unavailable = await resolvePageSEO("/landing/published-page", async () => "unavailable");
    expect(unavailable.status).toBe(503);
    expect(unavailable.seo.noindex).toBe(true);
    expect((await resolvePageSEO("/not-a-real-route")).status).toBe(404);
  });

  it("includes only canonical public URLs and actual content dates in the sitemap", () => {
    const xml = buildSitemap([{ path: "/blog/actual-published-article", updatedAt: new Date("2026-02-03T00:00:00Z") }, { path: "/admin" }]);
    const $ = load(xml, { xmlMode: true });
    const urls = $("loc").map((_, node) => $(node).text()).get();
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(SITE_URL + "/blog/actual-published-article");
    expect(urls).toContain(SITE_URL + "/editions/2025/build-and-scale");
    expect(urls).not.toContain(SITE_URL + "/editions/2027");
    for (const [path, seo] of Object.entries(publicPageSEO)) {
      if (seo.noindex) expect(urls).not.toContain(SITE_URL + path);
    }
    for (const section of portfolioSections) expect(urls).toContain(`${SITE_URL}/portfolio/${section.id}`);
    for (const product of productPages) expect(urls).toContain(`${SITE_URL}/products/${product.slug}`);
    expect(urls).not.toContain(SITE_URL + "/portfolio/unknown-stage");
    expect(urls).not.toContain(SITE_URL + "/products/unknown-product");
    expect($("lastmod").text()).toBe("2026-02-03T00:00:00.000Z");
    for (const path of ["/admin", "/unsubscribe", "/sections", "/design-system", "/about", "/404"]) expect(urls).not.toContain(SITE_URL + path);
  });
});

describe("Initial HTTP response SEO", () => {
  let server: Server;
  let base: string;
  let directory: string;
  beforeAll(async () => {
    directory = mkdtempSync(join(tmpdir(), "jcp-seo-"));
    mkdirSync(join(directory, "assets"));
    writeFileSync(join(directory, "index.html"), template);
    writeFileSync(join(directory, "assets/app.js"), "console.log('asset');");
    const app = express();
    registerSeoRoutes(app, async () => []);
    registerEditionsProxyRoutes(app);
    app.get("/api/health", (_req, res) => res.json({ ok: true }));
    serveStatic(app, directory);
    await new Promise<void>(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  });
  afterAll(async () => {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    rmSync(directory, { recursive: true, force: true });
  });

  it("serves distinct homepage and product metadata before JavaScript runs", async () => {
    for (const path of ["/", "/order-management-system", "/privacy-policy", "/resources", "/portfolio", "/industries/fashion-apparel"]) {
      const response = await fetch(base + path);
      expect(response.status).toBe(200);
      const $ = load(await response.text());
      expect($("title").text()).toBe(getStaticSEO(path)?.title);
      expect($('link[rel="canonical"]').attr("href")).toBe(SITE_URL + path);
    }
  });

  it.each(portfolioSections)("serves canonical metadata and breadcrumbs for portfolio $id", async section => {
    const path = `/portfolio/${section.id}`;
    const canonical = SITE_URL + path;
    const response = await fetch(base + path);
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("title").text()).toBe(`${section.title} | JioCommerce Portfolio`);
    expect($('meta[name="description"]').attr("content")).toBe(section.description);
    expect($('meta[name="robots"]').attr("content")).not.toContain("noindex");
    expect($('link[rel="canonical"]').attr("href")).toBe(canonical);
    expect($('meta[property="og:url"]').attr("content")).toBe(canonical);
    expect($('meta[property="og:image"]').attr("content")).toBe(section.image);
    expect($('meta[name="twitter:image"]').attr("content")).toBe(section.image);
    const graph = JSON.parse($("#route-seo-structured-data").text())["@graph"];
    const breadcrumb = graph.find((node: { "@type": string }) => node["@type"] === "BreadcrumbList");
    expect(breadcrumb.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: SITE_URL + "/portfolio" },
      { "@type": "ListItem", position: 3, name: section.title, item: canonical },
    ]);
    expect(graph.find((node: { "@type": string }) => node["@type"] === "WebPage").breadcrumb).toEqual({ "@id": breadcrumb["@id"] });
    const duplicate = await fetch(base + path + "/?utm_source=portfolio", { redirect: "manual" });
    expect(duplicate.status).toBe(301);
    expect(duplicate.headers.get("location")).toBe(path + "?utm_source=portfolio");
  });

  it("does not treat unknown portfolio sections as indexable pages", async () => {
    for (const path of ["/portfolio/unknown-stage", "/portfolio/plan/unknown-child"]) {
      expect(getStaticSEO(path)).toBeUndefined();
      const response = await fetch(base + path);
      expect(response.status).toBe(404);
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
      const $ = load(await response.text());
      expect($('meta[name="robots"]').attr("content")).toContain("noindex");
      expect($("#route-seo-structured-data")).toHaveLength(0);
    }
  });

  it.each(productPages)("serves product $slug with canonical metadata and portfolio breadcrumbs", async product => {
    const path = `/products/${product.slug}`;
    const canonical = SITE_URL + path;
    const section = portfolioSections.find(section => section.id === product.section)!;
    const response = await fetch(base + path);
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("title").text()).toBe(`${product.name} | JioCommerce`);
    expect($('meta[name="description"]').attr("content")).toBe(product.description);
    expect($('meta[name="robots"]').attr("content")).not.toContain("noindex");
    expect($('link[rel="canonical"]').attr("href")).toBe(canonical);
    expect($('meta[property="og:url"]').attr("content")).toBe(canonical);
    expect($('meta[property="og:title"]').attr("content")).toBe(`${product.name} | JioCommerce`);
    expect($('meta[property="og:image"]').attr("content")).toBe(DEFAULT_IMAGE);
    expect($('meta[name="twitter:image"]').attr("content")).toBe(DEFAULT_IMAGE);
    const graph = JSON.parse($("#route-seo-structured-data").text())["@graph"];
    expect(graph.find((node: { "@type": string }) => node["@type"] === "BreadcrumbList").itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: SITE_URL + "/portfolio" },
      { "@type": "ListItem", position: 3, name: section.title, item: `${SITE_URL}/portfolio/${product.section}` },
      { "@type": "ListItem", position: 4, name: product.name, item: canonical },
    ]);
    const duplicate = await fetch(base + path + "/?utm_source=directory", { redirect: "manual" });
    expect(duplicate.status).toBe(301);
    expect(duplicate.headers.get("location")).toBe(path + "?utm_source=directory");
  });

  it("returns 404 and noindex for unknown product slugs and nested paths", async () => {
    for (const path of ["/products/unknown-product", `/products/${productPages[0].slug}/unknown-child`]) {
      expect(getStaticSEO(path)).toBeUndefined();
      const response = await fetch(base + path);
      expect(response.status).toBe(404);
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
      const $ = load(await response.text());
      expect($('meta[name="robots"]').attr("content")).toContain("noindex");
      expect($("#route-seo-structured-data")).toHaveLength(0);
    }
  });

  it("permanently redirects known aliases and trailing slashes while preserving query strings", async () => {
    for (const [path, expected] of [["/about?campaign=one", "/about-us?campaign=one"], ["/editions-2026", "/editions/2026"], ["/editions/playground", "/editions/2026"], ["/products/", "/products"]]) {
      const response = await fetch(base + path, { redirect: "manual" });
      expect(response.status).toBe(301);
      expect(response.headers.get("location")).toBe(expected);
    }
  });

  it("marks the native private edition noindex without using the archive proxy", async () => {
    const response = await fetch(base + "/editions/2027");
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("title").text()).toBe(getStaticSEO("/editions/2027")?.title);
    expect($('link[rel="canonical"]').attr("href")).toBe(SITE_URL + "/editions/2027");
    expect($('meta[name="robots"]').attr("content")).toContain("noindex");
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
    expect($("#root")).toHaveLength(1);
    expect($("[data-wf-site]")).toHaveLength(0);
    expect((await fetch(base + "/api/editions-proxy/2027")).status).toBe(404);
  });

  it("returns real 404s and noindex for missing pages without disrupting assets, APIs or Editions", async () => {
    const missing = await fetch(base + "/unknown-page");
    expect(missing.status).toBe(404);
    expect(missing.headers.get("x-robots-tag")).toContain("noindex");
    for (const path of ["/assets/missing.js", "/api/missing", "/editions/2028", "/editions/2027/missing"]) expect((await fetch(base + path)).status).toBe(404);
    expect((await fetch(base + "/assets/app.js")).headers.get("content-type")).toContain("javascript");
    expect(await (await fetch(base + "/api/health")).json()).toEqual({ ok: true });
    const edition = await fetch(base + "/editions/2025");
    expect(edition.status).toBe(200);
    expect(await edition.text()).toContain("data-wf-site");
    const admin = await fetch(base + "/admin");
    expect(admin.headers.get("x-robots-tag")).toContain("noindex");
    expect(await admin.text()).not.toContain('id="route-seo-structured-data"');
  });

  it("serves valid crawler documents and HEAD responses", async () => {
    const robots = await fetch(base + "/robots.txt");
    expect(robots.headers.get("content-type")).toContain("text/plain");
    expect(await robots.text()).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    const sitemap = await fetch(base + "/sitemap.xml");
    expect(sitemap.headers.get("content-type")).toContain("application/xml");
    expect(await sitemap.text()).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    const head = await fetch(base + "/products", { method: "HEAD" });
    expect(head.status).toBe(200);
    expect(await head.text()).toBe("");
  });
});
