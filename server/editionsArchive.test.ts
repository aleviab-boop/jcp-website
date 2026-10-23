import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import express from "express";
import { get as httpGet } from "node:http";
import type { Server } from "node:http";
import { getEditionArchive, getEditionRuntimeAsset, hasEditionArchive, restoredEditionPaths } from "./services/editionsArchive";
import { flushEditionsCache, registerEditionsProxyRoutes } from "./routers/editionsProxyRouter";

const origin = "https://preview.example.com";
const expectedPaths = [
  "/editions/2024", "/editions/2025", "/editions/2026",
  "/editions/2025/build-and-scale", "/editions/2025/create-without-limits",
  "/editions/2025/gen-ai", "/editions/2025/market-smarter",
  "/editions/2025/move-efficiently", "/editions/2025/sell-everywhere",
];

describe("Recovered original Editions documents", () => {
  it("contains all three years and the six original 2025 pillar pages", () => {
    expect([...restoredEditionPaths].sort()).toEqual([...expectedPaths].sort());
  });

  it.each(expectedPaths)("preserves complete original HTML for %s", (path) => {
    const html = getEditionArchive(path, origin)!;
    expect(html).toContain("data-wf-site");
    expect(html).toContain("</body>");
    expect(html).toContain("</html>");
    expect(html).toContain(`href="https://jiocommerce.io${path}"`);
    expect(html).not.toContain("/assets/index-Df0UTdjD.js");
    expect(html).not.toContain("{{EDITION_ORIGIN}}");
    expect(html).not.toContain("web.archive.org");
  });

  it("keeps the original six-pillar canvas and source-backed feature content", () => {
    const html = getEditionArchive("/editions/2026", origin)!;
    expect(html).toContain('id="mainCanvas"');
    for (const pillar of ["storefront", "payments", "intelligence", "security", "build", "engagement"]) {
      expect(html).toContain(`data-model="${pillar}"`);
    }
    for (const feature of ["Building Blocks", "Payment Management", "Data Protection", "KPI Tracking", "Cloud Deployment"]) {
      expect(html).toContain(feature);
    }
    expect(html).toContain("_jcpFixLayout");
    expect(html).toContain(`${origin}/manus-storage/`);
    expect(html).toContain(`${origin}/api/editions-runtime/scene.js`);
    expect(html).not.toContain('src="https://374g5f.csb.app/');
  });

  it("maps historical playground and edition-2026 aliases to the same original", () => {
    expect(getEditionArchive("/editions/playground", origin)).toBe(getEditionArchive("/editions/2026", origin));
    expect(hasEditionArchive("/editions/edition-2026")).toBe(true);
  });

  it("rejects unknown pages, malformed origins and runtime path traversal", () => {
    expect(getEditionArchive("/editions/2027", origin)).toBeNull();
    expect(hasEditionArchive("/editions/2025/not-a-real-feature")).toBe(false);
    expect(getEditionArchive("/editions/2026", "javascript:alert(1)")).toBeNull();
    expect(getEditionRuntimeAsset("../documents.json")).toBeNull();
    expect(getEditionRuntimeAsset("__proto__")).toBeNull();
  });

  it("bundles the actual original scene, main and carousel implementations", () => {
    expect(getEditionRuntimeAsset("scene.js")?.content).toContain("mainCanvas");
    expect(getEditionRuntimeAsset("main.js")?.content.length).toBeGreaterThan(1000);
    expect(getEditionRuntimeAsset("carousel.js")?.content).toContain("Swiper");
  });
});

describe("Editions routes during a complete upstream outage", () => {
  let server: Server;
  let port: number;
  let upstreamFetch: ReturnType<typeof vi.spyOn>;

  function request(path: string): Promise<{ status: number; html: string; headers: Record<string, unknown> }> {
    return new Promise((resolve, reject) => {
      httpGet({ hostname: "127.0.0.1", port, path }, (response) => {
        let html = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => { html += chunk; });
        response.on("end", () => resolve({ status: response.statusCode!, html, headers: response.headers }));
      }).on("error", reject);
    });
  }

  beforeAll(async () => {
    flushEditionsCache();
    upstreamFetch = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Webflow is unavailable"));
    const app = express();
    registerEditionsProxyRoutes(app);
    app.use((_req, res) => { res.status(404).send("Not found"); });
    await new Promise<void>((resolve) => { server = app.listen(0, "127.0.0.1", resolve); });
    port = (server.address() as { port: number }).port;
  });

  afterAll(async () => {
    upstreamFetch.mockRestore();
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  });

  it.each(expectedPaths)("serves %s without contacting an external content host", async (path) => {
    const result = await request(path);
    expect(result.status).toBe(200);
    expect(result.headers["content-type"]).toContain("text/html");
    expect(result.html).toContain("data-wf-site");
    expect(result.html).not.toContain("Failed to load edition");
    expect(upstreamFetch).not.toHaveBeenCalled();
  });

  it.each(["2024", "2025", "2026", "2025/market-smarter"])("keeps the SPA API endpoint %s working", async (year) => {
    const result = await request(`/api/editions-proxy/${year}`);
    expect(result.status).toBe(200);
    expect(result.html).toContain("</html>");
    expect(upstreamFetch).not.toHaveBeenCalled();
  });

  it("serves the original scene script locally", async () => {
    const result = await request("/api/editions-runtime/scene.js");
    expect(result.status).toBe(200);
    expect(result.headers["content-type"]).toContain("javascript");
    expect(result.html).toContain("mainCanvas");
  });

  it("redirects the historical playground URL instead of returning a missing page", async () => {
    const result = await request("/editions/playground");
    expect(result.status).toBe(302);
    expect(result.headers.location).toBe("/editions/2026");
  });

  it("returns a proper 404 for unknown years, features and runtime scripts", async () => {
    for (const path of ["/api/editions-proxy/2027", "/api/editions-proxy/2025/missing", "/api/editions-runtime/missing.js"]) {
      expect((await request(path)).status).toBe(404);
    }
    expect(upstreamFetch).not.toHaveBeenCalled();
  });
});
