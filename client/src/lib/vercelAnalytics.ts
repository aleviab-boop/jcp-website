import { inject, type BeforeSendEvent } from "@vercel/analytics";
import { isAnalyticsOptedOut } from "./analytics";

/** Same private areas Google Analytics skips, plus the admin sign-in page. */
const PRIVATE_PATH = /^\/(?:admin|api|login|unsubscribe|design-system|sections)(?:\/|$)/;

let started = false;

/** Strip query strings and fragments; drop private pages entirely. */
export function vercelAnalyticsBeforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const url = new URL(event.url);
    if (PRIVATE_PATH.test(url.pathname)) return null;
    return { ...event, url: url.origin + url.pathname };
  } catch {
    return null;
  }
}

/**
 * Vercel Web Analytics (cookieless visitor counts in the Vercel dashboard).
 * Runs alongside Google Analytics. Only on deployed sites: the collector at
 * /_vercel/insights exists on Vercel, not on a local dev server.
 */
export function startVercelAnalytics(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  if (isAnalyticsOptedOut()) return;
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return;
  inject({ mode: "production", beforeSend: vercelAnalyticsBeforeSend });
}
