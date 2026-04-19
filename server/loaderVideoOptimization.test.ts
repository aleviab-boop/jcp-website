import { describe, it, expect } from "vitest";

/**
 * Tests for the Editions 2026 loader video optimization.
 * Validates that the proxy correctly replaces the original heavy video
 * with optimized versions and that the storage proxy is registered.
 */

describe("Loader video optimization", () => {
  const ORIGINAL_URL =
    "https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Homepage_Mall_Loader_(2).mp4";
  const OPTIMIZED_MP4 = "/manus-storage/loader_optimized_7cfd5898.mp4";
  const OPTIMIZED_WEBM = "/manus-storage/loader_optimized_4fcd8f28.webm";

  it("should reference the optimized MP4 URL in the proxy router", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(OPTIMIZED_MP4);
  });

  it("should reference the optimized WebM URL in the proxy router", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(OPTIMIZED_WEBM);
  });

  it("should reference the original URL for replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(ORIGINAL_URL);
  });

  it("should have the storage proxy registered in server/_core/index.ts", async () => {
    const fs = await import("fs/promises");
    const indexCode = await fs.readFile("server/_core/index.ts", "utf-8");
    expect(indexCode).toContain('import { registerStorageProxy }');
    expect(indexCode).toContain("registerStorageProxy(app)");
  });

  it("should have the storageProxy.ts file with correct route handler", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/_core/storageProxy.ts",
      "utf-8"
    );
    expect(proxyCode).toContain('/manus-storage/*');
    expect(proxyCode).toContain("v1/storage/presign/get");
    expect(proxyCode).toContain("res.redirect(307, url)");
  });

  it("should include Safari autoplay retry logic in injected script", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // Verify the retry mechanism exists
    expect(proxyCode).toContain("tryPlay");
    expect(proxyCode).toContain("showFallbackImage");
    expect(proxyCode).toContain("loaderImage");
  });

  it("should use <source> elements for format negotiation", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // The replacement should create <source> tags for WebM and MP4
    expect(proxyCode).toContain('type="video/webm"');
    expect(proxyCode).toContain('type="video/mp4"');
  });
});
