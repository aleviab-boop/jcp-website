import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { build } from "esbuild";
import { runInNewContext } from "node:vm";
import express from "express";
import type { Server } from "node:http";
import { load } from "cheerio";
import { injectEditionAnalytics } from "./services/editionsAnalytics";
import { getEditionArchive, restoredEditionPaths } from "./services/editionsArchive";
import { registerEditionsProxyRoutes } from "./routers/editionsProxyRouter";

describe("Standalone Editions analytics", () => {
  let script: string;
  beforeAll(async () => {
    const result = await build({ entryPoints: [new URL("../client/src/editionsAnalytics.ts", import.meta.url).pathname], bundle: true, write: false, format: "iife", platform: "browser", minify: true, define: { "import.meta.env.VITE_GA_MANUAL_PAGE_VIEWS": '"false"' } });
    script = result.outputFiles[0].text;
  });

  function execute(url: string, embedded: boolean, code = script) {
    const appended: unknown[] = [];
    const window: Record<string, any> = { location: { href: url } };
    window.top = embedded ? {} : window;
    const document = { title: "JCP Editions 2026", referrer: "https://jiocommerce.io/editions", createElement: () => ({}), head: { appendChild: (element: unknown) => appended.push(element) } };
    runInNewContext(code, { window, document, URL });
    return { appended, calls: (window.dataLayer ?? []).map((args: unknown[]) => Array.from(args)) as unknown[][] };
  }

  it("configures one initial public top-level page view and loads the Google library", () => {
    const result = execute("https://jiocommerce.io/editions/2026", false);
    expect(result.appended).toHaveLength(1);
    expect(result.appended[0]).toMatchObject({ id: "jcp-ga4", src: "https://www.googletagmanager.com/gtag/js?id=G-RE2DC5V7C1" });
    const views = result.calls.filter(call => call[0] === "config" && call[1] === "G-RE2DC5V7C1");
    expect(views).toHaveLength(1);
    expect(views[0][2]).toMatchObject({ send_page_view: true, page_title: "JCP Editions 2026", page_location: "https://jiocommerce.io/editions/2026" });
  });

  it("uses the same manual-mode build flag as the SPA when explicitly enabled", async () => {
    const result = await build({ entryPoints: [new URL("../client/src/editionsAnalytics.ts", import.meta.url).pathname], bundle: true, write: false, format: "iife", platform: "browser", minify: true, define: { "import.meta.env.VITE_GA_MANUAL_PAGE_VIEWS": '"true"' } });
    const actual = execute("https://jiocommerce.io/editions/2025", false, result.outputFiles[0].text);
    expect(actual.calls.find(call => call[0] === "config")?.[2]).toMatchObject({ send_page_view: false });
    expect(actual.calls.filter(call => call[0] === "event" && call[1] === "page_view")).toHaveLength(1);
  });

  it("does not record embedded documents, local previews or direct API documents", () => {
    for (const [url, embedded] of [["https://jiocommerce.io/editions/2026", true], ["http://localhost:3101/editions/2026", false], ["https://jiocommerce.io/api/editions-proxy/2025", false]] as const) {
      const result = execute(url, embedded);
      expect(result.appended).toHaveLength(0);
      expect(result.calls).toHaveLength(0);
    }
  });

  it.each(restoredEditionPaths)("replaces legacy Google tags once and preserves unrelated scripts for %s", path => {
    const original = getEditionArchive(path, "https://jiocommerce.io")!;
    const html = injectEditionAnalytics(original, "https://preview.example.com");
    const $ = load(html);
    expect($("#jcp-editions-analytics")).toHaveLength(1);
    expect($("#jcp-editions-analytics").attr("src")).toBe("https://preview.example.com/jcp-analytics.js");
    expect($("#jcp-editions-analytics").attr("defer")).toBeDefined();
    expect(html.includes("gtag('config', 'G-FMV8PY3WHY')")).toBe(false);
    expect(html.includes("GTM-MM8MZN8X")).toBe(false);
    expect(html.includes("google_tags_first_party")).toBe(false);
    const originalDocument = load(original);
    const nonGoogleScripts = originalDocument("script").toArray().map(element => originalDocument(element).toString()).filter(value => !value.includes("G-FMV8PY3WHY") && !value.includes("GTM-MM8MZN8X"));
    const retained = $("script").toArray().map(element => $(element).toString());
    for (const script of nonGoogleScripts) expect(retained).toContain(script);
    expect(load(injectEditionAnalytics(html, "https://preview.example.com"))("#jcp-editions-analytics")).toHaveLength(1);
  });
});

describe("Editions analytics HTML response integration", () => {
  let server: Server;
  let base: string;
  beforeAll(async () => {
    const app = express();
    registerEditionsProxyRoutes(app);
    await new Promise<void>(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  });
  afterAll(async () => { await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())); });

  it.each(["/editions/2025", "/editions/2025/build-and-scale", "/api/editions-proxy/2025", "/api/editions-proxy/2025/build-and-scale"])("injects the standalone script in %s", async path => {
    const response = await fetch(base + path);
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("#jcp-editions-analytics")).toHaveLength(1);
    expect($("#jcp-editions-analytics").attr("src")).toBe(base + "/jcp-analytics.js");
  });

  it("does not inject HTML analytics tags into JavaScript runtime assets", async () => {
    const response = await fetch(base + "/api/editions-runtime/main.js");
    expect(response.status).toBe(200);
    expect(await response.text()).not.toContain('id="jcp-editions-analytics"');
  });
});
