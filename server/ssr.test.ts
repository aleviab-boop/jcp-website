import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import express from "express";
import type { Server } from "node:http";
import { load } from "cheerio";
import { sendSeoHtml } from "./services/seo";
import { shouldRenderPage } from "../shared/ssrRoutes";

const template = '<!doctype html><html><head></head><body><div id="root"></div><script type="module" src="/assets/app.js"></script></body></html>';

describe("Public HTML rendering boundary", () => {
  let server: Server;
  let base: string;
  const render = vi.fn(async (_url: string) => '<main><h1>Visible portfolio</h1><a href="/products">Products</a></main>');
  beforeAll(async () => {
    const app = express();
    app.get("*", (req, res, next) => {
      sendSeoHtml(req, res, template, render).catch(next);
    });
    await new Promise<void>(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  });
  afterAll(async () => {
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  });

  it("returns visible, hydratable HTML to ordinary visitors and crawlers", async () => {
    for (const userAgent of ["Mozilla/5.0", "Googlebot", "GPTBot"]) {
      const response = await fetch(base + "/portfolio?campaign=review", { headers: { "User-Agent": userAgent } });
      expect(response.status).toBe(200);
      const $ = load(await response.text());
      expect($("#root").attr("data-ssr")).toBe("true");
      expect($("#root h1").text()).toBe("Visible portfolio");
      expect($("#root a").attr("href")).toBe("/products");
      expect($('link[rel="canonical"]').attr("href")).toBe("https://jiocommerce.io/portfolio");
      expect($('script[src="/assets/app.js"]')).toHaveLength(1);
    }
    expect(render).toHaveBeenCalledWith("/portfolio?campaign=review");
  });

  it("keeps the private 2027 edition outside public static SSR", async () => {
    expect(shouldRenderPage("/editions/2027?campaign=edition")).toBe(false);
    render.mockClear();
    const response = await fetch(base + "/editions/2027?campaign=edition");
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("#root").attr("data-ssr")).toBeUndefined();
    expect($('link[rel="canonical"]').attr("href")).toBe("https://jiocommerce.io/editions/2027");
    expect(render).not.toHaveBeenCalled();
    for (const path of ["/editions/2024", "/editions/2025", "/editions/2026", "/editions/2027/missing", "/editions/2028"]) {
      expect(shouldRenderPage(path), path).toBe(false);
    }
  });

  it("does not server-render private, unknown or database-backed pages", async () => {
    for (const path of ["/admin", "/admin/approval", "/unsubscribe", "/unknown", "/products/not-real", "/portfolio/not-real", "/blog/example", "/landing/example", "/editions/2025"]) {
      expect(shouldRenderPage(path), path).toBe(false);
    }
    render.mockClear();
    const response = await fetch(base + "/admin");
    expect(response.headers.get("x-robots-tag")).toContain("noindex");
    expect(render).not.toHaveBeenCalled();
  });

  it("returns a retryable, non-indexable response on rendering errors or empty output", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      for (const fail of [() => Promise.reject(new Error("Rendering unavailable")), () => Promise.resolve("")]) {
        render.mockImplementationOnce(fail);
        const response = await fetch(base + "/portfolio");
        expect(response.status).toBe(503);
        expect(response.headers.get("retry-after")).toBe("60");
        expect(response.headers.get("x-robots-tag")).toContain("noindex");
        const $ = load(await response.text());
        expect($("#root").attr("data-ssr")).toBeUndefined();
        expect($('meta[name="robots"]').attr("content")).toContain("noindex");
      }
    } finally { log.mockRestore(); }
  });
});
