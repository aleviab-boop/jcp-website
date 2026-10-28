import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { build } from "esbuild";
import { runInNewContext } from "node:vm";
import express from "express";
import type { Server } from "node:http";
import { load } from "cheerio";
import { injectEditionAnalytics } from "./services/editionsAnalytics";
import { getEditionArchive, restoredEditionPaths } from "./services/editionsArchive";
import { registerEditionsProxyRoutes } from "./routers/editionsProxyRouter";

const confirmedId = "G-FMV8PY3WHY"; // Public web-stream ID, not a credential.
afterEach(() => vi.unstubAllEnvs());

async function bundle(manual: boolean, id = confirmedId) {
  const result = await build({
    entryPoints: [new URL("../client/src/editionsAnalytics.ts", import.meta.url).pathname],
    bundle: true, write: false, format: "iife", platform: "browser", minify: true,
    define: {
      "import.meta.env.VITE_GA_MANUAL_PAGE_VIEWS": JSON.stringify(String(manual)),
      "import.meta.env.VITE_GA4_MEASUREMENT_ID": JSON.stringify(id),
    },
  });
  return result.outputFiles[0].text;
}

describe("Standalone Editions analytics", () => {
  let script: string;
  beforeAll(async () => { script = await bundle(false); });

  function execute(url: string, embedded: boolean, code = script) {
    const appended: unknown[] = [];
    const window: Record<string, any> = { location: { href: url } };
    window.top = embedded ? {} : window;
    const document = {
      title: "JCP Editions 2026", referrer: "https://jiocommerce.io/editions",
      createElement: () => ({}), head: { appendChild: (element: unknown) => appended.push(element) },
    };
    runInNewContext(code, { window, document, URL });
    return { appended, calls: (window.dataLayer ?? []).map((args: unknown[]) => Array.from(args)) as unknown[][] };
  }

  it("configures one public top-level initial view with the confirmed Google library", () => {
    const result = execute("https://jiocommerce.io/editions/2026", false);
    expect(result.appended).toHaveLength(1);
    expect(result.appended[0]).toMatchObject({ id: "jcp-ga4", src: `https://www.googletagmanager.com/gtag/js?id=${confirmedId}` });
    const views = result.calls.filter(call => call[0] === "config" && call[1] === confirmedId);
    expect(views).toHaveLength(1);
    expect(views[0][2]).toMatchObject({ send_page_view: true, page_title: "JCP Editions 2026", page_location: "https://jiocommerce.io/editions/2026" });
  });

  it("uses the same manual-mode build flag as the SPA", async () => {
    const actual = execute("https://jiocommerce.io/editions/2025", false, await bundle(true));
    expect(actual.calls.find(call => call[0] === "config")?.[2]).toMatchObject({ send_page_view: false });
    const views = actual.calls.filter(call => call[0] === "event" && call[1] === "page_view");
    expect(views).toHaveLength(1);
    expect(views[0][2]).toMatchObject({ send_to: confirmedId, page_location: "https://jiocommerce.io/editions/2025" });
  });

  it("passes an explicit public measurement-ID override into the standalone bundle", async () => {
    const id = "G-TEST12345";
    const actual = execute("https://jiocommerce.io/editions/2025", false, await bundle(true, id));
    expect(actual.appended[0]).toMatchObject({ src: `https://www.googletagmanager.com/gtag/js?id=${id}` });
    expect(actual.calls.find(call => call[0] === "event")?.[2]).toMatchObject({ send_to: id });
  });

  it("does not record embedded documents, local previews or direct API documents", () => {
    for (const [url, embedded] of [["https://jiocommerce.io/editions/2026", true], ["http://localhost:3101/editions/2026", false], ["https://jiocommerce.io/api/editions-proxy/2025", false]] as const) {
      const result = execute(url, embedded);
      expect(result.appended).toHaveLength(0);
      expect(result.calls).toHaveLength(0);
    }
  });

  it("serves the Vite module entry in preview instead of a missing production bundle", () => {
    vi.stubEnv("NODE_ENV", "development");
    const $ = load(injectEditionAnalytics("<html><body><main>Original page</main></body></html>", "https://preview.example.com"));
    expect($("#jcp-editions-analytics").attr("type")).toBe("module");
    expect($("#jcp-editions-analytics").attr("src")).toBe("https://preview.example.com/src/editionsAnalytics.ts");
    expect($("main").text()).toBe("Original page");
  });

  it("serves the built standalone script in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const $ = load(injectEditionAnalytics("<html><body></body></html>", "https://jiocommerce.io"));
    expect($("#jcp-editions-analytics").attr("src")).toBe("https://jiocommerce.io/jcp-analytics.js");
    expect($("#jcp-editions-analytics").attr("defer")).toBeDefined();
  });

  it.each(restoredEditionPaths)("replaces legacy tags once while preserving unrelated scripts for %s", path => {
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
    for (const unrelated of nonGoogleScripts) expect(retained).toContain(unrelated);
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

  it.each(["/editions/2025", "/editions/2025/build-and-scale", "/api/editions-proxy/2025", "/api/editions-proxy/2025/build-and-scale"])("injects the standalone entry in %s", async path => {
    const response = await fetch(base + path);
    expect(response.status).toBe(200);
    const $ = load(await response.text());
    expect($("#jcp-editions-analytics")).toHaveLength(1);
    expect($("#jcp-editions-analytics").attr("src")).toBe(base + "/jcp-analytics.js");
  });

  it("does not inject HTML analytics tags into runtime JavaScript assets", async () => {
    const response = await fetch(base + "/api/editions-runtime/main.js");
    expect(response.status).toBe(200);
    expect(await response.text()).not.toContain('id="jcp-editions-analytics"');
  });
});
