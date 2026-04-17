import { Router, Request, Response } from "express";

/**
 * Server-side proxy for Webflow Editions pages.
 * Fetches the HTML from Webflow and serves it directly,
 * so the URL stays as /editions/2024, /editions/2025, /editions/2026
 * without exposing the webflow.io domain to users.
 */

const WEBFLOW_BASE = "https://jiocommerce-v2.webflow.io";

// Map our clean slugs to Webflow slugs
const EDITION_MAP: Record<string, string> = {
  "2024": "/editions/2024",
  "2025": "/editions/2025",
  "2026": "/editions/edition-2026",
};

// Simple in-memory cache to avoid hitting Webflow on every request
const cache: Record<string, { html: string; timestamp: number }> = {};
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function fetchWebflowPage(webflowPath: string): Promise<string> {
  const url = `${WEBFLOW_BASE}${webflowPath}`;

  // Check cache
  const cached = cache[url];
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.html;
  }

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.5",
    },
  });

  if (!response.ok) {
    throw new Error(`Webflow returned ${response.status}`);
  }

  let html = await response.text();

  // Remove Webflow badge/branding elements
  html = html.replace(
    /<a[^>]*class="w-webflow-badge"[^>]*>[\s\S]*?<\/a>/gi,
    ""
  );

  // Remove the data-wf-domain attribute from the <html> tag
  // to prevent it from being used for Webflow domain detection
  html = html.replace(
    /(<html[^>]*)\s+data-wf-domain="[^"]*"/i,
    "$1"
  );

  // Add base tag to ensure relative assets load from Webflow
  // Insert right after <head> tag
  html = html.replace(
    /<head([^>]*)>/i,
    `<head$1><base href="${WEBFLOW_BASE}/" />`
  );

  // Convert any root-relative script/link src to absolute Webflow URLs
  // This ensures scripts like /0oarx4usxq70... resolve to Webflow, not our server
  html = html.replace(
    /(<(?:script|link)[^>]*(?:src|href)=")\/([^/"][^"]*")/gi,
    `$1${WEBFLOW_BASE}/$2`
  );

  // Inject styles to:
  // 1. Force html to be visible (Webflow IX2 may set display:none as initial state)
  // 2. Hide the loading screen overlay (15-second preloader animation)
  // 3. Hide Webflow branding elements
  const injectedStyles = `
    <style>
      /* Force html to be visible - Webflow IX2 sets display:none as initial state */
      html {
        display: block !important;
      }
      /* Hide loading screen and Webflow branding */
      .loading-screen, #loader, .w-webflow-badge {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      body {
        margin: 0;
        padding: 0;
        overflow-x: hidden;
      }
      /* Ensure lenis doesn't lock scroll */
      html.lenis-stopped {
        overflow: auto !important;
      }
    </style>
  `;
  html = html.replace("</head>", `${injectedStyles}</head>`);

  // Inject a script that runs early to:
  // 1. Set localStorage flag so Webflow's loader script skips the animation
  // 2. Hide the loader element on DOMContentLoaded
  const injectedScript = `
    <script>
      // Pre-set the loaderShown flag so Webflow's own loader script skips
      try { localStorage.setItem("loaderShown", "true"); } catch(e) {}
      // Immediately hide loader if it exists
      document.addEventListener("DOMContentLoaded", function() {
        var loader = document.querySelector(".loading-screen") || document.getElementById("loader");
        if (loader) { loader.style.display = "none"; }
      });
    </script>
  `;
  // Insert the script right after the opening <body> tag
  html = html.replace(
    /(<body[^>]*>)/i,
    `$1${injectedScript}`
  );

  // Cache the result
  cache[url] = { html, timestamp: Date.now() };

  return html;
}

export function registerEditionsProxyRoutes(app: Router) {
  app.get("/api/editions-proxy/:year", async (req: Request, res: Response) => {
    const { year } = req.params;
    const webflowPath = EDITION_MAP[year];

    if (!webflowPath) {
      res.status(404).json({ error: "Edition not found" });
      return;
    }

    try {
      const html = await fetchWebflowPage(webflowPath);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      // Cache for 5 min in browser, allow CDN to serve stale while revalidating
      res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=60");
      // Remove X-Frame-Options to allow same-origin iframe embedding
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}:`, error.message);
      res.status(502).json({ error: "Failed to load edition page" });
    }
  });
}
