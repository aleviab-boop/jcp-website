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

  let html = source.replaceAll("{{EDITION_ORIGIN}}", origin);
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
