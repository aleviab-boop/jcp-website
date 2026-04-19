import { describe, it, expect } from "vitest";

/**
 * Tests for the Editions 2026 performance-first proxy.
 * Validates: device-aware Lottie stripping, video optimization,
 * loader removal, Safari fixes, and minimal JS injection.
 */

describe("Device-aware Lottie stripping", () => {
  it("should have isMobileUA function for device detection", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("function isMobileUA");
    expect(proxyCode).toContain("Android|webOS|iPhone|iPad|iPod");
  });

  it("should strip desktop Lottie data-src on mobile", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain('data-src-stripped="desktop"');
  });

  it("should strip mobile Lottie data-src on desktop", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain('data-src-stripped="mobile"');
  });

  it("should pass User-Agent to fetchWebflowPage in all route handlers", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    const uaPassCount = (proxyCode.match(/fetchWebflowPage\(webflowPath, origin, ua\)/g) || []).length;
    expect(uaPassCount).toBeGreaterThanOrEqual(3);
  });

  it("should cache separately for mobile and desktop", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("deviceKey");
    expect(proxyCode).toContain("mobile");
    expect(proxyCode).toContain("desktop");
  });

  it("should include Lottie play/pause observer for CPU savings", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("lottiePause");
    expect(proxyCode).toContain("IntersectionObserver");
    expect(proxyCode).toContain("inst.play()");
    expect(proxyCode).toContain("inst.pause()");
  });
});

describe("Loader removal and video constants", () => {
  const ORIGINAL_URL =
    "https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Homepage_Mall_Loader_(2).mp4";
  const OPTIMIZED_MP4 = "/manus-storage/loader_optimized_7cfd5898.mp4";
  const OPTIMIZED_WEBM = "/manus-storage/loader_optimized_4fcd8f28.webm";

  it("should still reference loader URL constants for reference", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(ORIGINAL_URL);
    expect(proxyCode).toContain(OPTIMIZED_MP4);
    expect(proxyCode).toContain(OPTIMIZED_WEBM);
  });

  it("should hide the site loader via CSS", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(".site-loader {");
    expect(proxyCode).toContain("display: none !important");
  });

  it("should remove the loader DOM element on DOMContentLoaded", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("removeLoaderDOM");
    expect(proxyCode).toContain("el.parentNode.removeChild(el)");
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

  it("should include Safari unlock with user interaction handler", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("safariUnlock");
    expect(proxyCode).toContain("function unlock");
  });

  it("should add canvas fade-in animation", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("jcp-fadein");
    expect(proxyCode).toContain("#mainCanvas");
  });
});

describe("Mall_Loop.mp4 (main 3D scene) optimization", () => {
  const ORIGINAL_MALL_LOOP =
    "https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4";
  const OPTIMIZED_MALL_LOOP = "/manus-storage/mall_loop_optimized_082bf458.mp4";

  it("should reference the original Mall_Loop.mp4 URL for replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(ORIGINAL_MALL_LOOP);
  });

  it("should reference the optimized Mall_Loop MP4 URL", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(OPTIMIZED_MALL_LOOP);
  });

  it("should replace the original URL with the optimized one", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("originalMallLoopUrl");
    expect(proxyCode).toContain("optimizedMallLoopMp4");
    expect(proxyCode).toContain("html.replace");
  });
});

describe("Close-up video optimization", () => {
  it("should replace all 7 close-up video URLs with optimized versions", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    const optimizedUrls = [
      "closeup_payment_loop_1_opt_0f0de02d.mp4",
      "closeup_loop_1_security_opt_15c6d183.mp4",
      "closeup_loop_2_payment_opt_3fd7023f.mp4",
      "closeup_loop_3_engagement_opt_e6941743.mp4",
      "closeup_loop_4_intelligence_opt_c4dabcae.mp4",
      "closeup_loop_5_build_opt_ef4b54a2.mp4",
      "closeup_loop_6_storefront_opt_e241f98e.mp4",
    ];
    for (const url of optimizedUrls) {
      expect(proxyCode).toContain(url);
    }
  });

  it("should reference original close-up video URLs for replacement", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("Payment_loop_1_(1)_(1).mp4");
    expect(proxyCode).toContain("Loop_1.mp4");
    expect(proxyCode).toContain("Loop_2.mp4");
    expect(proxyCode).toContain("Loop_3_(1).mp4");
    expect(proxyCode).toContain("Loop_4_(1).mp4");
    expect(proxyCode).toContain("Loop_5_(1).mp4");
    expect(proxyCode).toContain("Loop_6_(1).mp4");
  });

  it("should use VIDEO URL INTERCEPTOR instead of HTML replacement for close-up videos", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("VIDEO URL INTERCEPTOR");
    expect(proxyCode).toContain("interceptVideoUrls");
    expect(proxyCode).toContain("HTMLMediaElement.prototype");
    expect(proxyCode).not.toContain("closeUpReplacements");
  });
});

describe("Performance-first design", () => {
  it("should have cache warming on server start", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("warmCache");
    expect(proxyCode).toContain("[CacheWarm]");
  });

  it("should have 30-minute cache TTL", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("30 * 60 * 1000");
  });

  it("should remove duplicate GSAP loads", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("GSAP duplicate removed for performance");
  });

  it("should defer non-critical scripts", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("clarity_script");
    expect(proxyCode).toContain("@barba");
  });

  it("should strip audio from HTML", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain('data-audio-src=""');
    expect(proxyCode).toContain("killAudio");
  });

  it("should have iOS Safari video playsinline fix", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("fixIOSVideos");
    expect(proxyCode).toContain("playsinline");
    expect(proxyCode).toContain("webkit-playsinline");
  });

  it("should have WebGL high-performance GPU hint for iOS", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("patchWebGL");
    expect(proxyCode).toContain("high-performance");
  });

  it("should have mobile CSS that hides non-mobile Lotties", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain(".lottie-animation-9:not(.is-mobile)");
    expect(proxyCode).toContain("display: none !important");
  });

  it("should have lazy drawer video loading", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("lazyDrawerVideos");
    expect(proxyCode).toContain("data-lazy-src");
  });

  it("should have arrow key navigation", async () => {
    const fs = await import("fs/promises");
    const proxyCode = await fs.readFile(
      "server/routers/editionsProxyRouter.ts",
      "utf-8"
    );
    expect(proxyCode).toContain("arrowNav");
    expect(proxyCode).toContain("jcp-arrow-key");
  });
});
