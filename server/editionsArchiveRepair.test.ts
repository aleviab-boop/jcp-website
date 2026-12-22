import type { AddressInfo } from "node:net";
import { Script } from "node:vm";
import express from "express";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { registerEditionsProxyRoutes } from "./routers/editionsProxyRouter";
import { getEditionArchive, restoredEditionPaths } from "./services/editionsArchive";

const ORIGIN = "https://jiocommerce.io";

function inlineScripts(html: string): string[] {
  return [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attrs, body]) => !/\bsrc=/i.test(attrs) && !/json|module/i.test(attrs) && body.trim())
    .map(([, , body]) => body);
}

describe("archived Editions pages: script repairs", () => {
  let base = "";
  let close = () => {};
  beforeAll(async () => {
    const app = express();
    registerEditionsProxyRoutes(app);
    const server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    close = () => server.close();
  });
  afterAll(() => close());

  // Checks the page exactly as visitors receive it (after the proxy's own clean-up).
  it.each(restoredEditionPaths)("%s is served with only valid inline JavaScript", async (path) => {
    const response = await fetch(`${base}${path.replace(/^\/editions\//, "/api/editions-proxy/")}`);
    expect(response.status).toBe(200);
    const scripts = inlineScripts(await response.text());
    expect(scripts.length).toBeGreaterThan(0);
    for (const code of scripts) {
      expect(() => new Script(code)).not.toThrow();
    }
  });

  it.each(restoredEditionPaths)("%s does not load the stylesheet as a script", (path) => {
    expect(getEditionArchive(path, ORIGIN)).not.toMatch(/<script[^>]*test_page_styles/i);
  });

  it.each(restoredEditionPaths)("%s guards scripts whose elements or libraries may be missing", (path) => {
    const html = getEditionArchive(path, ORIGIN)!;
    if (html.includes("hamburger.addEventListener")) {
      expect(html).toContain("if (!hamburger || !mobileMenu || !closeBtn || !backBtn) return;");
    }
    if (html.includes("function initializeLottieAnimations()")) {
      expect(html).toContain('if (typeof lottie === "undefined") return;');
    }
    if (html.includes("barba.init({")) {
      expect(html).toContain(`if (document.querySelector('[data-barba="wrapper"]')) barba.init({`);
    }
    expect(html).not.toContain("/* barba hook removed */");
  });
});
