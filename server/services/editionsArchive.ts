import documents from "../content/editions/documents.json";
import runtime from "../content/editions/runtime.json";
import { editionsDrawerCompatibility } from "./editionsDrawerCompatibility";

/** Original source documents recovered from the website's published history.
 * They are bundled by esbuild, so neither Webflow nor Wayback is contacted at runtime.
 * The 2026 snapshot already includes the previously approved performance/mobile fixes.
 */
const originals: Record<string, string> = documents;
const runtimeAssets: Record<string, { source: string; contentType: string; content: string }> = runtime;

export const restoredEditionPaths = Object.freeze(Object.keys(originals));

function normalizePath(path: string): string {
  return path.replace(/\/$/, "").replace(/^\/editions\/edition-2026$/, "/editions/2026").replace(/^\/editions\/playground$/, "/editions/2026");
}

/**
 * Fix script errors that were already in the saved Webflow pages. None of these change
 * what visitors see; they stop the browser console from filling with errors.
 */
export function repairArchivedScripts(html: string): string {
  return html
    // Webflow loaded a stylesheet file as a <script>, so it never ran ("Unexpected token '.'").
    .replace(/<script\b[^>]*\bsrc="[^"]*test_page_styles-1\.0\.0\.js"[^>]*><\/script>/gi, "")
    // An earlier clean-up removed only the opening lines of the page-transition (Barba)
    // hooks and left their bodies behind ("Unexpected token '}'"). Barba itself is removed,
    // so those hooks can never run: drop the leftovers too.
    .replace(/\/\* barba hook removed \*\/[\s\S]*?\/\* barba\.init removed \*\//g, "/* barba hooks and init removed */")
    // Barba throws "No Barba wrapper found" on pages (like 2024) without its wrapper element.
    .replaceAll("barba.init({", "if (document.querySelector('[data-barba=\"wrapper\"]')) barba.init({")
    // A custom script also tries to start the Lottie animations, but the lottie library is
    // never loaded ("lottie is not defined"). Webflow already plays them, so skip it then.
    .replaceAll(
      "function initializeLottieAnimations() {\n",
      "function initializeLottieAnimations() {\n    if (typeof lottie === \"undefined\") return;\n",
    )
    // The mobile-menu script runs on pages that have no mobile menu.
    .replaceAll(
      'const submenuPanels = document.querySelectorAll(".submenu-panel");',
      'const submenuPanels = document.querySelectorAll(".submenu-panel");\n        if (!hamburger || !mobileMenu || !closeBtn || !backBtn) return;',
    )
    // The audio-player script expects every player to have its audio, wave and canvas parts.
    .replaceAll(
      'const ctx    = canvas.getContext("2d");',
      'if (!audio || !wave || !canvas) return;\n    const ctx    = canvas.getContext("2d");',
    );
}

export function hasEditionArchive(path: string): boolean {
  return Object.prototype.hasOwnProperty.call(originals, normalizePath(path));
}

export function getEditionArchive(path: string, requestOrigin: string): string | null {
  const normalized = normalizePath(path);
  const source = originals[normalized];
  if (!source) return null;
  let origin: string;
  try {
    const parsed = new URL(requestOrigin);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    origin = parsed.origin;
  } catch {
    return null;
  }

  let html = repairArchivedScripts(source.replaceAll("{{EDITION_ORIGIN}}", origin));
  // The captured 2026 fixes contain absolute media URLs. Keep them same-origin
  // in preview and production rather than making preview depend on production.
  html = html.replace(
    /https:\/\/(?:www\.)?jiocommerce\.io(?=\/(?:manus-storage|api\/editions-runtime|api\/editions-proxy)\/)/g,
    origin,
  );
  html = html.replace(
    /<link\b[^>]*\brel=["']canonical["'][^>]*>/gi,
    `<link rel="canonical" href="https://jiocommerce.io${normalized}" />`,
  );
  if (normalized === "/editions/2026") {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>JCP Editions 2026 — AI-Native Commerce Playground</title>");
    html = html.replace("</body>", `<script id="editions-drawer-restoration">${editionsDrawerCompatibility}</script></body>`);
  }
  return html;
}

export function getEditionRuntimeAsset(name: string) {
  return Object.prototype.hasOwnProperty.call(runtimeAssets, name) ? runtimeAssets[name] : null;
}
