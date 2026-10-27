import { trackPageView } from "./lib/analytics";

// Editions HTML may also be embedded inside the SPA. Only its top-level
// document records a page view; trackPageView enforces the production hosts.
if (window.top === window) {
  trackPageView(window.location.href, document.title, document.referrer);
}
