import { useEffect } from "react";
import { useLocation } from "wouter";
import { loadOptionalUmami, trackPageView } from "@/lib/analytics";

/** Record public navigations after route metadata is ready. */
export default function Analytics() {
  const [location] = useLocation();
  useEffect(() => {
    const record = () => {
      // These routes replace the SPA document; the restored document owns its view.
      if (/^\/editions\/(2024|2025)(?:\/|$)/.test(location)) return;
      if (document.documentElement.dataset.seoReady !== "true") return;
      trackPageView(window.location.href, document.title, document.referrer);
      loadOptionalUmami(import.meta.env.VITE_ANALYTICS_ENDPOINT, import.meta.env.VITE_ANALYTICS_WEBSITE_ID);
    };
    document.addEventListener("jcp:seo-ready", record);
    // Static metadata may already be ready when this effect mounts; dynamic
    // pages announce readiness once their published title is available.
    const timer = window.setTimeout(record, 0);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("jcp:seo-ready", record);
    };
  }, [location]);
  return null;
}
