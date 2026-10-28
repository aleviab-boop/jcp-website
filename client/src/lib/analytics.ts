import { parseGa4MeasurementId } from "@shared/googleAnalytics";

/** Public GA4 measurement ID for the owner-confirmed JioCommerce production stream. */
const DEFAULT_GA_MEASUREMENT_ID = "G-FMV8PY3WHY";
export const GA_MEASUREMENT_ID = parseGa4MeasurementId(import.meta.env?.VITE_GA4_MEASUREMENT_ID) ?? DEFAULT_GA_MEASUREMENT_ID;
// Enable only after the stream's enhanced browser-history page views are disabled.
export const GA_MANUAL_PAGE_VIEWS = import.meta.env?.VITE_GA_MANUAL_PAGE_VIEWS === "true";
const PUBLIC_HOSTS = new Set(["jiocommerce.io", "www.jiocommerce.io"]);
const PRIVATE_PATH = /^\/(?:admin|api|unsubscribe|design-system|sections)(?:\/|$)/;
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_term", "utm_content", "gclid"];

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag; doNotTrack?: string; }
  interface Navigator { globalPrivacyControl?: boolean; }
}

export function isAnalyticsPage(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && PUBLIC_HOSTS.has(parsed.hostname) && !PRIVATE_PATH.test(parsed.pathname);
  } catch { return false; }
}

/** Respect browser-level tracking opt-outs before loading or sending analytics. */
export function isAnalyticsOptedOut(): boolean {
  if (typeof navigator === "undefined") return false;
  const doNotTrack = navigator.doNotTrack ?? (typeof window !== "undefined" ? window.doNotTrack : undefined);
  return doNotTrack === "1" || doNotTrack === "yes" || navigator.globalPrivacyControl === true;
}

/**
 * Keep GA disabled for non-public routes before route metadata is available.
 * This has no side effects beyond the GA disable flag and never sends an event.
 */
export function setAnalyticsEnabledForUrl(url: string): boolean {
  const enabled = isAnalyticsPage(url) && !isAnalyticsOptedOut();
  if (typeof window !== "undefined") {
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = !enabled;
  }
  return enabled;
}

/** Do not send form query parameters, auth tokens or URL fragments to analytics. */
export function analyticsUrl(url: string, campaigns = false): string {
  try {
    const parsed = new URL(url);
    const clean = new URL(parsed.origin + parsed.pathname);
    if (campaigns) for (const key of CAMPAIGN_KEYS) {
      const value = parsed.searchParams.get(key);
      if (value) clean.searchParams.set(key, value);
    }
    return clean.href;
  } catch { return ""; }
}

let initialized = false;
let previousPage = "";
let visitedExcludedPage = false;

export function trackPageView(url: string, title: string, referrer: string): void {
  if (!setAnalyticsEnabledForUrl(url)) { visitedExcludedPage = true; return; }
  const pageLocation = analyticsUrl(url, true);
  if (pageLocation === previousPage && !visitedExcludedPage) return;
  visitedExcludedPage = false;
  // A first visit can arrive from an excluded page in another document.
  const cleanReferrer = analyticsUrl(referrer);
  const privateReferrer = cleanReferrer && PUBLIC_HOSTS.has(new URL(cleanReferrer).hostname) && !isAnalyticsPage(cleanReferrer);
  const pageReferrer = previousPage || (privateReferrer ? "" : cleanReferrer);
  const context = {
    page_location: pageLocation,
    page_title: title,
    page_referrer: pageReferrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  };

  if (!initialized) {
    window.dataLayer ??= [];
    window.gtag ??= function () { window.dataLayer!.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { ...context, send_page_view: !GA_MANUAL_PAGE_VIEWS });
    const script = document.createElement("script");
    script.id = "jcp-ga4";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  } else {
    // Google's supported update flag merges context without another initial view.
    window.gtag!("config", GA_MEASUREMENT_ID, { ...context, update: true, send_page_view: false });
  }
  // Default mode lets the existing stream measure history changes. Such events
  // can precede metadata readiness; update:true cannot correct an event already sent.
  // Manual mode requires the separate GA stream history option to be disabled.
  if (GA_MANUAL_PAGE_VIEWS) window.gtag!("event", "page_view", {
    send_to: GA_MEASUREMENT_ID,
    page_location: pageLocation,
    page_title: title,
    page_referrer: pageReferrer,
  });
  initialized = true;
  previousPage = pageLocation;
}

export function loadOptionalUmami(endpoint?: string, websiteId?: string): void {
  if (!setAnalyticsEnabledForUrl(window.location.href) || !endpoint || !websiteId || document.getElementById("jcp-umami")) return;
  try {
    const base = new URL(endpoint);
    if (base.protocol !== "https:" || !/^[\da-f-]{36}$/i.test(websiteId)) return;
    const script = document.createElement("script");
    script.id = "jcp-umami";
    script.defer = true;
    script.src = `${base.href.replace(/\/$/, "")}/umami`;
    script.dataset.websiteId = websiteId;
    document.head.appendChild(script);
  } catch { /* Optional analytics must never interrupt the site. */ }
}
