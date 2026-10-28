import { describe, expect, it } from "vitest";
import { load } from "cheerio";
import { publicPageSEO } from "../shared/seo";
import {
  discoveryExcludedPaths,
  editionPageConnections,
  getPageConnections,
  pageConnections,
} from "../shared/pageConnections";
import {
  getEditionArchive,
  restoredEditionPaths,
} from "./services/editionsArchive";
import { injectEditionDiscovery } from "./services/editionDiscovery";
import { portfolioHub } from "../client/src/content/commerceResources";
import { productPages } from "../client/src/content/productPages";

/** Include product cards actually rendered by the directory, hub and section pages. */
function renderedDestinations(path: string): string[] {
  const groups = path === "/products" || path === "/portfolio"
    ? portfolioHub.groups
    : portfolioHub.groups.filter(group => path === `/portfolio/${group.id}`);
  return [...new Set([
    ...getPageConnections(path).map(link => link.href),
    ...groups.flatMap(group => group.items.map(item => item.href)),
  ])];
}

describe("Contextual marketing-page graph", () => {
  it("covers every eligible registered page with three unique, valid, non-self destinations", () => {
    for (const path of Object.keys(publicPageSEO).filter(
      path => !discoveryExcludedPaths.has(path)
    )) {
      const links = getPageConnections(path);
      expect(links, path).toHaveLength(3);
      expect(new Set(links.map(link => link.href)).size, path).toBe(3);
      for (const link of links) {
        expect(
          publicPageSEO[link.href],
          `${path} → ${link.href}`
        ).toBeDefined();
        expect(link.href).not.toBe(path);
        expect(discoveryExcludedPaths.has(link.href)).toBe(false);
      }
    }
  });

  it("gives every marketing page an inbound connection and a route back into the graph", () => {
    const inbound = new Set(Object.keys(pageConnections).flatMap(renderedDestinations));
    for (const path of Object.keys(pageConnections))
      expect(inbound.has(path), `orphan: ${path}`).toBe(true);
    // A traversal from the homepage must reach the full contextual graph, not isolated loops.
    const reached = new Set<string>();
    const pending = ["/"];
    while (pending.length) {
      const path = pending.pop()!;
      if (reached.has(path)) continue;
      reached.add(path);
      pending.push(...renderedDestinations(path));
    }
    expect(
      Object.keys(pageConnections).filter(path => !reached.has(path))
    ).toEqual([]);
  });

  it("validates product-card destinations and uses each product's editorial next steps", () => {
    for (const source of ["/products", "/portfolio", ...portfolioHub.groups.map(group => `/portfolio/${group.id}`)]) {
      for (const href of renderedDestinations(source)) {
        expect(publicPageSEO[href], `${source} → ${href}`).toBeDefined();
        expect(publicPageSEO[href].noindex, href).not.toBe(true);
      }
    }
    for (const product of productPages) {
      const path = `/products/${product.slug}`;
      expect(getPageConnections(path).map(link => link.href), path).toEqual(product.related);
      expect(product.related).toContain(`/portfolio/${product.section}`);
      for (const link of getPageConnections(path)) {
        if (link.href.startsWith("/products/")) expect(link.category).toBe("Product");
      }
      const cards = portfolioHub.groups.find(group => group.id === product.section)!.items;
      expect(cards.some(item => item.href === path), `missing product card: ${path}`).toBe(true);
    }
  });

  it("does not distract legal, conversion, utility, missing or unpublished pages", () => {
    for (const path of [
      ...Array.from(discoveryExcludedPaths),
      "/admin",
      "/404",
      "/unknown",
      "/blog/missing",
      "/landing/missing",
      "/editions/2025/unknown",
      "/products/unknown-product",
    ]) {
      expect(getPageConnections(path), path).toEqual([]);
    }
    expect(getPageConnections("/contact")).toEqual([]);
    expect(getPageConnections("/privacy")).toEqual([]);
    expect(getPageConnections("/about/?utm_source=test#team")).toEqual(
      getPageConnections("/about-us")
    );
  });

  it("uses published article context for relevant capabilities, industries and guides", () => {
    const fashion = getPageConnections("/blog/a-new-collection", {
      title: "Fashion catalog planning",
    });
    expect(fashion.map(link => link.href)).toEqual([
      "/catalog-management",
      "/industries/fashion-apparel",
      "/resources/commerce-migration-plan",
    ]);
    const operations = getPageConnections("/landing/connected-delivery", {
      title: "Coordinate fulfilment and inventory",
    });
    expect(operations.map(link => link.href)).toEqual([
      "/portfolio/move",
      "/order-management-system",
      "/resources/commerce-integration-planning",
    ]);
    expect(
      getPageConnections("/blog/hello", { title: "Business planning" })
    ).toHaveLength(3);
    expect(getPageConnections("/admin", { title: "Fashion catalog" })).toEqual(
      []
    );
  });

  it("has explicit links out of all recovered Editions without inventing archive routes", () => {
    expect(Object.keys(editionPageConnections).sort()).toEqual(
      [...restoredEditionPaths].sort()
    );
    for (const path of restoredEditionPaths)
      expect(getPageConnections(path), path).toHaveLength(3);
  });
});

describe("Standalone Editions discovery adapter", () => {
  const origin = "https://preview.example.com";
  it.each(restoredEditionPaths)(
    "adds accessible same-site destinations while preserving the archive at %s",
    path => {
      const html = getEditionArchive(path, origin)!;
      const adapted = injectEditionDiscovery(html, path, origin);
      const $ = load(adapted);
      const original = load(html);
      const links = $(
        "#jcp-edition-discovery a, #jcp-edition-discovery-desktop a, #jcp-edition-discovery-mobile a"
      );
      expect(links).toHaveLength(path === "/editions/2026" ? 6 : 3);
      links.each((_, element) => {
        const link = $(element);
        expect(link.attr("href")?.startsWith(origin + "/")).toBe(true);
        expect(link.attr("target")).toBe("_top");
        expect(link.text().trim()).not.toBe("");
      });
      expect($("script").length).toBe(original("script").length);
      expect($("canvas").length).toBe(original("canvas").length);
      expect($("[data-model]").length).toBe(original("[data-model]").length);
      expect($("[data-model-target]").length).toBe(
        original("[data-model-target]").length
      );
      expect(injectEditionDiscovery(adapted, path, origin)).toBe(adapted);
      expect($("#jcp-edition-discovery-style")).toHaveLength(1);
    }
  );

  it("keeps the 2026 links inside existing desktop/mobile menus and avoids drawer content", () => {
    const $ = load(
      injectEditionDiscovery(
        getEditionArchive("/editions/2026", origin)!,
        "/editions/2026",
        origin
      )
    );
    expect($("#hudNav #jcp-edition-discovery-desktop summary").text()).toBe(
      "Explore JCP"
    );
    expect($("#mobileNav #jcp-edition-discovery-mobile a")).toHaveLength(3);
    expect($("#modelDrawerWrap #jcp-edition-discovery-desktop")).toHaveLength(
      0
    );
  });

  it("leaves invalid origins and unknown archive pages untouched", () => {
    for (const origin of ["javascript:alert(1)", "not-a-url"])
      expect(
        injectEditionDiscovery("<html></html>", "/editions/2025", origin)
      ).toBe("<html></html>");
    expect(
      injectEditionDiscovery("<html></html>", "/editions/9999", origin)
    ).toBe("<html></html>");
  });
});
