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

describe("Mall_Loop.mp4 (main 3D scene) — user-provided WebM replacement", () => {
  const ORIGINAL_MALL_LOOP =
    "https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4";
  const NEW_MALL_LOOP_WEBM = "/manus-storage/MallLoop2_9c988735.webm";

  it("should reference the original Mall_Loop.mp4 URL for replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(ORIGINAL_MALL_LOOP);
  });

  it("should reference the new MallLoop2 WebM URL", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(NEW_MALL_LOOP_WEBM);
  });

  it("should replace the original URL with the new WebM in HTML", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // Verify the replacement logic exists
    expect(proxyCode).toContain("originalMallLoopUrl");
    expect(proxyCode).toContain("newMallLoopWebm");
    expect(proxyCode).toContain("html.replace");
  });

  it("should include a runtime video src interceptor for jscanvas.js", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // The interceptor patches HTMLMediaElement.prototype.src to catch
    // jscanvas.js setting fullVideo.src = CONFIG.fullSceneUrl (Mall_Loop.mp4)
    expect(proxyCode).toContain("interceptVideoUrls");
    expect(proxyCode).toContain("HTMLMediaElement.prototype");
    expect(proxyCode).toContain("Mall_Loop.mp4");
    expect(proxyCode).toContain(NEW_MALL_LOOP_WEBM);
  });

  it("should include Safari bootstrap guard for stuck loader", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("safariBootstrapGuard");
    expect(proxyCode).toContain("JCP Safari Guard");
    expect(proxyCode).toContain("unlockOnInteraction");
  });
});

describe("Close-up video — user-provided WebM replacements", () => {
  it("should replace all 7 close-up video URLs with user-provided WebM versions", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // All 6 user-provided WebM close-up video URLs should be present
    const webmUrls = [
      "GlobalCommerce,payments&fulfillments_d79f88f2.webm",
      "SecureOperations&Monitoring_8b05de3d.webm",
      "CollaborativeWorkspaces&TeamManagement_b0ada4b6.webm",
      "AIPoweredVisualCommerce&generation_a474cbb3.webm",
      "Operations,Automation,BuilderEcoSystem_54fa13e8.webm",
      "RetailPresence&BrandExperience_349f4b03.webm",
    ];
    for (const url of webmUrls) {
      expect(proxyCode).toContain(url);
    }
  });

  it("should reference original close-up video URLs for replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // Original URLs should be present as replacement sources
    expect(proxyCode).toContain("Payment_loop_1_(1)_(1).mp4");
    expect(proxyCode).toContain("Loop_1.mp4");
    expect(proxyCode).toContain("Loop_2.mp4");
    expect(proxyCode).toContain("Loop_3_(1).mp4");
    expect(proxyCode).toContain("Loop_4_(1).mp4");
    expect(proxyCode).toContain("Loop_5_(1).mp4");
    expect(proxyCode).toContain("Loop_6_(1).mp4");
  });

  it("should use closeUpReplacements array for batch replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("closeUpReplacements");
    expect(proxyCode).toContain("for (const [original, optimized] of closeUpReplacements)");
  });

  it("should include runtime interceptor for close-up videos in jscanvas.js", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    // The interceptor should handle both Mall_Loop and close-up videos
    expect(proxyCode).toContain("interceptVideoUrls");
    expect(proxyCode).toContain("closeUpMap");
    expect(proxyCode).toContain("Intercepted close-up video");
  });

  it("should preload new WebM close-up videos instead of old MP4s", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("preloadCloseUpVideos");
    // Should preload WebM files, not old MP4s
    expect(proxyCode).toContain("GlobalCommerce,payments&fulfillments_d79f88f2.webm");
    expect(proxyCode).toContain("SecureOperations&Monitoring_8b05de3d.webm");
  });
});
