import type { NextFunction, Request, Response } from "express";
import config from "../../shared/security-headers.json";

/**
 * Security headers for every response the app server sends (VAPT ZAP-002 to
 * ZAP-013). Files served straight from Vercel's CDN get the same common
 * headers from scripts/build-vercel.mjs.
 *
 * Two Content-Security-Policy levels:
 * - app pages get the full allowlist (scripts only from this site, Google
 *   Analytics and Vercel Analytics);
 * - archived Editions pages (Webflow exports), the admin area and local
 *   development get the base policy (no plugins, no foreign framing, no
 *   off-site form posts, no <base> hijacking) because they load scripts from
 *   many other hosts or need Vite's dev tooling.
 */

const BASE_POLICY_PATHS = /^\/(?:admin|editions(?:\/|$)|editions-\d{4}\/|api\/editions-)/;

/** Origins of optional analytics configured at build time (e.g. Umami). */
function extraScriptOrigins(): string[] {
  const endpoint = process.env.VITE_ANALYTICS_ENDPOINT;
  if (!endpoint) return [];
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" ? [url.origin] : [];
  } catch {
    return [];
  }
}

function buildAppPolicy(): string {
  const extras = extraScriptOrigins();
  const directives = config.cspApp.map(directive =>
    extras.length && /^(script-src|connect-src) /.test(directive) ? `${directive} ${extras.join(" ")}` : directive
  );
  return [...directives, ...config.cspBase].join("; ");
}

const BASE_POLICY = config.cspBase.join("; ");
/** Archived Webflow exports keep their original <base href> for relative asset URLs. */
const ARCHIVE_POLICY = config.cspBase
  .map(directive => (directive.startsWith("base-uri ") ? config.archiveBaseUri : directive))
  .join("; ");
const ARCHIVE_PATHS = /^\/(?:editions\/20(?:2[0-6])(?:\/|$)|api\/editions-proxy\/)/;
const APP_POLICY = buildAppPolicy();

/** Responses other sites may embed: the newsletter open pixel and old storage links. */
const CROSS_ORIGIN_EMBEDDABLE = /^\/(?:api\/newsletter|manus-storage\/)/;

/**
 * Cross-Origin-Embedder-Policy (VAPT ZAP-007). "credentialless" keeps
 * cross-origin images, fonts and analytics working (they load without
 * cookies); YouTube players use credentialless iframes (YouTubeEmbed.tsx).
 * Archived Webflow pages are left out: they embed third-party content that
 * can't meet the policy.
 */
const COEP = "credentialless";

export function securityHeaders(options: { dev?: boolean } = {}) {
  return (req: Request, res: Response, next: NextFunction) => {
    for (const [name, value] of Object.entries(config.common)) res.setHeader(name, value);
    const policy = ARCHIVE_PATHS.test(req.path)
      ? ARCHIVE_POLICY
      : options.dev || BASE_POLICY_PATHS.test(req.path)
        ? BASE_POLICY
        : APP_POLICY;
    res.setHeader("Content-Security-Policy", policy);
    if (!CROSS_ORIGIN_EMBEDDABLE.test(req.path)) res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    if (!ARCHIVE_PATHS.test(req.path) && !CROSS_ORIGIN_EMBEDDABLE.test(req.path)) {
      res.setHeader("Cross-Origin-Embedder-Policy", COEP);
    }
    // Pages and API answers are built per request: shared caches must not keep
    // them (VAPT ZAP-017 to ZAP-019). Routes with their own caching override this.
    res.setHeader("Cache-Control", "no-store");
    next();
  };
}
