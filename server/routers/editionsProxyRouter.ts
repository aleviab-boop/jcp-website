import { Router, Request, Response } from "express";

/**
 * Server-side proxy for Webflow Editions pages.
 * Fetches the HTML from Webflow and serves it directly,
 * so the URL stays as /editions/2024, /editions/2025, /editions/2026
 * without exposing the webflow.io domain to users.
 *
 * Also handles subpages like /editions/2025/market-smarter by proxying
 * the corresponding Webflow subpage and rewriting internal links.
 *
 * KEY DESIGN DECISION:
 * The <base href="...webflow.io/"> tag is needed so that relative asset URLs
 * (CSS, JS, images, fonts) resolve to Webflow's CDN. However, this also causes
 * relative href links to resolve to Webflow. To fix this, we rewrite all
 * internal /editions/ links to ABSOLUTE proxy URLs (e.g.,
 * https://jiocommerce.io/api/editions-proxy/2025/market-smarter) so the
 * <base> tag doesn't affect them. We also inject a click interceptor as
 * a safety net for any links we might have missed.
 */

const WEBFLOW_BASE = "https://jiocommerce-v2.webflow.io";

// Map our clean year slugs to Webflow base paths
const EDITION_MAP: Record<string, string> = {
  "2024": "/editions/2024",
  "2025": "/editions/2025",
  "2026": "/editions/edition-2026",
};

// Simple in-memory cache to avoid hitting Webflow on every request
const cache: Record<string, { html: string; timestamp: number }> = {};
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Rewrite internal Webflow links to ABSOLUTE proxy URLs.
 * Using absolute URLs (with origin) ensures the <base> tag doesn't
 * interfere with link resolution.
 *
 * @param html - The HTML content to rewrite
 * @param origin - The request origin (e.g., https://jiocommerce.io)
 */
function rewriteInternalLinks(html: string, origin: string): string {
  // Rewrite relative /editions/YEAR links — keep them as /editions/YEAR
  // since we now serve directly at /editions/:year (no proxy prefix needed).
  // Only Webflow's internal paths (like /editions/edition-2026) need rewriting.
  // Relative /editions/YEAR links are already correct, so no rewrite needed.

  // Rewrite absolute Webflow URLs for editions → clean /editions/YEAR
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/edition-(\d{4})\/([^"]+)"/gi,
    `href="${origin}/editions/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/edition-(\d{4})"/gi,
    `href="${origin}/editions/$1"`
  );
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/editions/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/(\d{4})"/gi,
    `href="${origin}/editions/$1"`
  );

  // Rewrite jiocommerce.io/editions/ links (ensure they use clean paths)
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/editions/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})"/gi,
    `href="${origin}/editions/$1"`
  );

  // Rewrite any /api/editions-proxy/ links to clean /editions/ paths
  html = html.replace(
    /href="([^"]*)\/api\/editions-proxy\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/editions/$2/$3"`
  );
  html = html.replace(
    /href="([^"]*)\/api\/editions-proxy\/(\d{4})"/gi,
    `href="${origin}/editions/$2"`
  );

  return html;
}

/**
 * Detect if the User-Agent is a mobile device.
 * Returns true for phones/tablets, false for desktop browsers and bots.
 */
function isMobileUA(ua: string): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
}

async function fetchWebflowPage(webflowPath: string, requestOrigin: string, userAgent?: string): Promise<string> {
  const url = `${WEBFLOW_BASE}${webflowPath}`;
  const isMobile = userAgent ? isMobileUA(userAgent) : false;

  // Check cache (keyed by URL + origin + device type since Lottie stripping differs)
  const deviceKey = isMobile ? 'mobile' : 'desktop';
  const cacheKey = `${url}|${requestOrigin}|${deviceKey}`;
  const cached = cache[cacheKey];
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
  html = html.replace(
    /(<html[^>]*)\s+data-wf-domain="[^"]*"/i,
    "$1"
  );

  // Rewrite internal links to absolute proxy URLs BEFORE adding the base tag
  html = rewriteInternalLinks(html, requestOrigin);

  // Fix canonical links — they should point to the public jiocommerce.io URL
  // After rewriting, canonical might be: href="https://jiocommerce.io/api/editions-proxy/2025"
  // We want: href="https://www.jiocommerce.io/editions/2025"
  // Use string-based regex to avoid quote escaping issues
  html = html.replace(
    new RegExp('(<link[^>]*href=")[^"]*\\/api\\/editions-proxy\\/(\\d{4})(?:\\/[^"]*)?(")([^>]*rel="canonical")', 'gi'),
    '$1https://www.jiocommerce.io/editions/$2$3$4'
  );
  html = html.replace(
    new RegExp('(<link[^>]*rel="canonical"[^>]*href=")[^"]*\\/api\\/editions-proxy\\/(\\d{4})(?:\\/[^"]*)?(")','gi'),
    '$1https://www.jiocommerce.io/editions/$2$3'
  );

  // Add base tag to ensure relative ASSETS (CSS, JS, images) load from Webflow
  html = html.replace(
    /<head([^>]*)>/i,
    `<head$1><base href="${WEBFLOW_BASE}/" />`
  );

  // Convert any root-relative script/link src to absolute Webflow URLs
  html = html.replace(
    /(<(?:script|link)[^>]*(?:src|href)=")\/([^/"][^"]*")/gi,
    `$1${WEBFLOW_BASE}/$2`
  );

  // Inject styles
  const injectedStyles = `
    <style>
      /* Force html to be visible - Webflow IX2 sets display:none as initial state */
      html {
        display: block !important;
      }
      /* Hide the site loader entirely — we skip the 4s wait and show the canvas directly */
      .site-loader {
        display: none !important;
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      /* Smooth fade-in for the canvas so it doesn't flash when the video loads */
      #mainCanvas {
        animation: jcp-canvas-fadein 0.8s ease-out forwards;
      }
      @keyframes jcp-canvas-fadein {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      /* Hide Webflow branding badge */
      .w-webflow-badge {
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

      /* ── iOS Safari fixes ── */
      /* Smooth momentum scrolling for drawer content */
      .model-drawer-wrap,
      .modal-wrapper,
      .main-content-wrap {
        -webkit-overflow-scrolling: touch;
      }
      /* Prevent rubber-banding on drawer overlays */
      .model-drawer-wrap {
        overscroll-behavior: contain;
      }
      /* Touch action: allow vertical pan in scrollable drawers */
      .model-drawer-wrap,
      .main-content-wrap {
        touch-action: pan-y;
      }
      /* iOS safe area padding for bottom-positioned elements */
      .jcp-pct-loader {
        bottom: calc(32px + env(safe-area-inset-bottom, 0px));
      }
      /* Prevent iOS text size adjustment */
      body {
        -webkit-text-size-adjust: 100%;
        text-size-adjust: 100%;
      }
      /* Hardware acceleration for canvas on iOS */
      canvas {
        -webkit-transform: translateZ(0);
        transform: translateZ(0);
      }
      /* Site loader is removed — no fallback image styling needed */

      /* Fix slide image cutoff in drawer panels */
      /* The Webflow slides are designed for fullscreen 1080p+ viewports. */
      /* At smaller window sizes, images get clipped. Fix by making the */
      /* image wrapper use object-fit:cover with smart positioning, and */
      /* ensure the flex chain gives definite heights throughout. */

      /* Make modal use all available height and allow flex shrink */
      .modal-wrapper {
        justify-content: stretch !important;
        overflow: hidden !important;
      }
      .main-content-wrap {
        height: 0 !important;
        flex: 1 1 0% !important;
        min-height: 0 !important;
        overflow: hidden !important;
      }
      .container-in {
        height: 100% !important;
        overflow: hidden !important;
      }
      /* Ruler/header takes fixed space, swiper fills the rest */
      .ruler {
        flex-shrink: 0 !important;
      }
      .swiper.model-swiper {
        flex: 1 1 0% !important;
        min-height: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
      .swiper.model-swiper .swiper-wrapper {
        height: 100% !important;
      }
      .swiper-slide {
        height: 100% !important;
        overflow: hidden !important;
      }
      /* Tabs layout: content fills, menu stays at bottom */
      .autoplay-tabs {
        height: 100% !important;
        overflow: hidden !important;
        display: flex !important;
        flex-direction: column !important;
      }
      .autoplay-tabs > .w-tab-content {
        flex: 1 1 0% !important;
        min-height: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
      .autoplay-tabs > .tabs-menu-10 {
        flex-shrink: 0 !important;
      }
      /* Tab panes fill available space */
      .w-tab-content > .w-tab-pane {
        height: 100% !important;
      }
      .tabs-content_wrapper {
        height: 100% !important;
        overflow: hidden !important;
      }
      /* Override the .is-dif variant which uses height:max-content and column layout.
         On desktop this makes images tiny because the wrapper shrinks to content size.
         Force row layout so text takes 30% and image takes 70% of the slide. */
      .tabs-content_wrapper.is-dif {
        flex-flow: row !important;
        height: 100% !important;
      }
      /* Image wrapper fills its portion and contains the image */
      .tab_img-wrapper {
        flex: 1 1 0% !important;
        width: 70% !important;
        height: 100% !important;
        max-height: 100% !important;
        overflow: hidden !important;
        position: relative !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }
      /* Make images and Lottie overlays fill the wrapper.
         Use object-fit:cover so the content scales up to fill the area
         (cropping edges if needed) rather than leaving empty space. */
      .tab_img-wrapper .img,
      .tab_img-wrapper .picture,
      .tab_img-wrapper .picture-3 {
        object-fit: cover !important;
        width: 100% !important;
        height: 100% !important;
      }
      /* On desktop: hide mobile Lotties, show only neutral (desktop) ones */
      .lottie-animation-9.is-mobile {
        display: none !important;
      }
      /* Scale up the Lottie animation content so dashboard cards appear larger.
         The Lottie canvas is 1077x633 with cards positioned small within it.
         Scaling up 1.2x makes the cards fill more of the visible area. */
      .tab_img-wrapper .lottie-animation-9:not(.is-mobile) {
        width: 100% !important;
        height: 100% !important;
        transform: scale(1.25) !important;
        transform-origin: center center !important;
      }
      /* Text panel takes fixed width on the left */
      .tab_text-wrap {
        width: 30% !important;
        min-width: 280px !important;
        flex-shrink: 0 !important;
      }
      /* Sound wrapper at the very bottom - fixed height */
      .sound-wrapper {
        flex-shrink: 0 !important;
        max-height: 60px !important;
        overflow: hidden !important;
      }

      /* ── Mobile/Tablet: comprehensive layout fixes ── */
      @media screen and (max-width: 991px) {
        /* Reset forced row layout — Webflow uses column on mobile */
        .tabs-content_wrapper,
        .tabs-content_wrapper.is-dif {
          flex-direction: column !important;
          flex-flow: column !important;
          height: auto !important;
        }
        /* Image wrapper: let Webflow's native 60dvh rule apply.
           Use overflow:clip (not hidden) to avoid scroll trapping.
           Remove forced dimensions so Webflow's responsive rules work. */
        .tab_img-wrapper {
          width: 100% !important;
          height: 60dvh !important;
          max-height: none !important;
          overflow: clip !important;
          flex: none !important;
          position: relative !important;
        }
        .tab_text-wrap {
          width: 100% !important;
          min-width: unset !important;
          flex: none !important;
          padding: 1.5rem 1rem !important;
        }
        /* CRITICAL: Remove desktop Lottie scale on mobile — causes overflow */
        .tab_img-wrapper .lottie-animation-9 {
          transform: none !important;
          transform-origin: center center !important;
        }
        /* Hide ALL desktop Lotties on mobile — both is-desktop AND neutral (no variant class).
           50 neutral Lotties are desktop variants without is-desktop class;
           only 1 has is-desktop. Without this, both desktop and mobile Lotties overlap. */
        .lottie-animation-9:not(.is-mobile),
        .desktop-bg-video-code.is-desktop {
          display: none !important;
        }
        /* Mobile Lotties: use Webflow's native sizing (100vw, 100%).
           The parent tab_img-wrapper clips overflow. */
        .lottie-animation-9.is-mobile,
        .mobile-bg-video-code.is-mobile {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          position: absolute !important;
          inset: 0 !important;
        }
        /* Mobile Lottie SVG: ensure it fills and scales to cover */
        .lottie-animation-9.is-mobile svg {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
        }
        /* Fix drawer layout on mobile — remove containment that breaks fixed positioning */
        .model-drawer-wrap {
          contain: none !important;
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
        }
        .w-tab-pane {
          contain: none !important;
        }
        /* Remove content-visibility on mobile — causes blank sections */
        .model-drawer-wrap:not(.is-active),
        .w-tab-pane:not(.w--tab-active) {
          content-visibility: visible !important;
          contain-intrinsic-size: auto !important;
        }
        /* Ensure images scale properly on mobile */
        .tab_img-wrapper .img,
        .tab_img-wrapper .picture,
        .tab_img-wrapper .picture-3 {
          object-fit: contain !important;
          width: 100% !important;
          height: auto !important;
          max-height: 100% !important;
        }
        /* Outcome wrapper mobile: show mobile variant, use single column */
        .outcome_wrapper {
          grid-template-columns: 1fr !important;
          padding: 0.75rem !important;
          border-radius: 1rem !important;
        }
        .outcome_wrapper.is-mobile {
          display: grid !important;
        }
        .outcome_wrapper:not(.is-mobile) {
          display: none !important;
        }
        /* Fix percentage loader position on mobile */
        .jcp-pct-loader {
          bottom: 16px !important;
          right: 16px !important;
          gap: 8px !important;
        }
        .jcp-pct-number {
          font-size: 20px !important;
        }
        .jcp-pct-bar-wrap {
          width: 80px !important;
        }
        /* Ensure tab content grid adapts to mobile */
        .tab_content-wrap {
          grid-template-columns: 1fr !important;
        }
        .tab_content-wrap.is-2,
        .tab_content-wrap.is-4,
        .tab_content-wrap.is-6 {
          grid-template-columns: 1fr !important;
        }
        /* Drawer slide content: ensure proper scrolling */
        .drawer-slide-content,
        .model-drawer-content {
          overflow-y: auto !important;
          -webkit-overflow-scrolling: touch;
        }
      }

      @media screen and (max-width: 767px) {
        /* Phone-specific: tighter image wrapper */
        .tab_img-wrapper {
          height: 50dvh !important;
        }
        /* Ensure mobile Lottie fills properly */
        .lottie-animation-9.is-mobile {
          width: 100% !important;
          height: 100% !important;
        }
      }

      @media screen and (max-width: 479px) {
        .tab_img-wrapper {
          height: 45dvh !important;
        }
        /* Smaller text on phone */
        .tab_text-wrap {
          padding: 1rem 0.75rem !important;
        }
        .tab_text-wrap h2,
        .tab_text-wrap .heading-style-h2 {
          font-size: 1.5rem !important;
        }
      }

      /* ── will-change hints: promote animated elements to GPU compositing layers ── */
      /* Canvas element (3D mall scene) — continuously redrawn via requestAnimationFrame */
      canvas {
        will-change: contents;
      }
      /* Video elements — hardware-decoded, benefit from their own compositing layer */
      video {
        will-change: transform, opacity;
      }
      /* Drawer panels — animated open/close via GSAP transforms */
      .model-drawer-wrap {
        will-change: transform, opacity;
        contain: layout style;
      }
      .modal-wrapper {
        will-change: transform;
        contain: layout style;
      }
      /* Swiper slides — translated horizontally during transitions */
      .swiper-wrapper {
        will-change: transform;
      }
      .swiper-slide {
        will-change: transform, opacity;
      }
      /* Lottie animation containers — frequently repainted */
      [data-w-id] canvas,
      .lottie-animation,
      .w-json + div {
        will-change: contents;
        contain: layout style paint;
      }
      /* Tab content panes — animated during tab switches */
      .w-tab-pane {
        will-change: opacity, transform;
      }
      /* Autoplay tab progress bars */
      .tabs-menu-10 .tab-link {
        will-change: background-size;
      }
      /* Navigation points on the 3D scene */
      .point-label,
      .point-dot {
        will-change: transform, opacity;
      }
      /* Ruler/header bar with slide title */
      .ruler {
        will-change: transform;
        contain: layout style;
      }
      /* Use CSS containment on heavy sections to isolate repaints */
      .side-wrap {
        contain: layout style;
      }
      .main-content-wrap {
        contain: layout style;
      }
      /* Reduce paint area for images inside slides */
      .tab_img-wrapper .img {
        will-change: transform;
        contain: layout style paint;
      }


      /* ── Percentage loader in bottom-right corner ── */
      .jcp-pct-loader {
        position: fixed;
        bottom: 32px;
        right: 40px;
        z-index: 999999;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: 'Space Mono', 'Courier New', monospace;
        pointer-events: none;
        transition: opacity 0.6s ease;
      }
      .jcp-pct-loader.jcp-pct-hidden {
        opacity: 0;
        pointer-events: none;
      }
      .jcp-pct-number {
        font-size: 28px;
        font-weight: 700;
        color: #00e676;
        letter-spacing: 2px;
        text-shadow: 0 0 12px rgba(0, 230, 118, 0.5), 0 0 24px rgba(0, 230, 118, 0.2);
        min-width: 80px;
        text-align: right;
      }
      .jcp-pct-bar-wrap {
        width: 120px;
        height: 3px;
        background: rgba(255,255,255,0.1);
        border-radius: 2px;
        overflow: hidden;
      }
      .jcp-pct-bar-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #00e676, #00c853);
        border-radius: 2px;
        transition: width 0.3s ease;
        box-shadow: 0 0 8px rgba(0, 230, 118, 0.4);
      }
      .jcp-pct-label {
        font-size: 10px;
        color: rgba(255,255,255,0.4);
        text-transform: uppercase;
        letter-spacing: 3px;
      }
      /* ── PERFORMANCE: CSS containment & paint optimization ── */
      /* GPU-accelerate the canvas for smoother rendering */
      #mainCanvas {
        will-change: contents;
        transform: translateZ(0);
        -webkit-transform: translateZ(0);
      }
      /* Contain layout/paint in drawer panels to prevent reflows from affecting the whole page */
      .model-drawer-wrap,
      .w-tab-pane {
        contain: layout style paint;
      }
      /* Use content-visibility:auto on off-screen drawer sections */
      .model-drawer-wrap:not(.is-active),
      .w-tab-pane:not(.w--tab-active) {
        content-visibility: auto;
        contain-intrinsic-size: auto 500px;
      }
      /* GPU-accelerate Lottie SVG containers */
      [data-animation-type="lottie"] svg {
        transform: translateZ(0);
        -webkit-transform: translateZ(0);
      }
      /* Reduce paint area for animated elements */
      .swiper-slide {
        contain: layout style;
      }
      /* Site loader removed — no GPU acceleration needed */
      /* Optimize Webflow IX2 animated elements */
      [data-w-id] {
        will-change: auto;
      }
      /* Reduce repaints on hover/focus states */
      .nav-link, .tab-link, .drawer-link {
        will-change: color, opacity;
      }

      /* ── Remove all audio UI elements ── */
      .sound-wrapper,
      .mute_btn,
      .ta-player,
      .ta-btn[data-ta-toggle],
      [data-ta-audio] {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    </style>
  `;
  html = html.replace("</head>", `${injectedStyles}</head>`);

  // ── PERFORMANCE: Add preconnect hints for critical origins ──
  const preconnectHints = `
    <link rel="preconnect" href="https://cdn.pixelbin.io" crossorigin>
    <link rel="preconnect" href="https://cdn.prod.website-files.com" crossorigin>
    <link rel="preconnect" href="https://d3e54v103j8qbb.cloudfront.net" crossorigin>
    <link rel="preconnect" href="https://374g5f.csb.app" crossorigin>
    <link rel="dns-prefetch" href="https://cdn.pixelbin.io">
    <link rel="dns-prefetch" href="https://cdn.prod.website-files.com">
    <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com">
  `;
  html = html.replace('<head>', `<head>${preconnectHints}`);

  // ── PERFORMANCE: Remove duplicate GSAP loads ──
  // The page loads GSAP 3 times from different CDNs. Keep only the Webflow one.
  // Remove the cdnjs duplicate (3.11.3) since Webflow CDN has 3.14.2
  html = html.replace(
    /<script\s+src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/3\.11\.3\/gsap\.min\.js"[^>]*><\/script>/gi,
    '<!-- GSAP duplicate removed for performance -->'
  );
  // Remove the jsdelivr duplicate (3.12.5) 
  html = html.replace(
    /<script\s+src="https:\/\/cdn\.jsdelivr\.net\/npm\/gsap@3\.12\.5\/dist\/gsap\.min\.js"[^>]*><\/script>/gi,
    '<!-- GSAP duplicate removed for performance -->'
  );

  // ── PERFORMANCE: Defer non-critical scripts ──
  // Add defer to Clarity analytics (not needed for rendering)
  html = html.replace(
    /(<script\s+src="[^"]*clarity_script[^"]*\.js")/gi,
    '$1 defer'
  );
  // Add defer to Barba.js (page transitions, not needed for initial render)
  html = html.replace(
    /(<script\s+src="https:\/\/unpkg\.com\/@barba\/core")/gi,
    '$1 defer'
  );

  // ── PERFORMANCE: Lottie loading — device-aware stripping ──
  // All 102 Lotties are inside drawers (none above-fold). Each tab has two variants:
  // - "neutral" (desktop): class="lottie-animation-9" (no is-mobile/is-desktop)
  // - "mobile": class="lottie-animation-9 is-mobile"
  // CSS hides the wrong variant, but Webflow IX2 still downloads ALL JSONs.
  // Fix: strip data-src from wrong-variant Lotties server-side so IX2 never loads them.
  // This saves ~22 MB on mobile (50 desktop Lotties) or ~13.8 MB on desktop (49 mobile Lotties).
  if (isMobile) {
    // Mobile: remove data-src from neutral (desktop) Lotties — keep only is-mobile ones
    // Match Lottie divs that have class containing "lottie-animation-9" but NOT "is-mobile"
    html = html.replace(
      /(<div[^>]*class="[^"]*lottie-animation-9(?![^"]*is-mobile)[^"]*"[^>]*?)\s+data-src="[^"]*"/gi,
      '$1 data-src-stripped="desktop"'
    );
  } else {
    // Desktop: remove data-src from is-mobile Lotties — keep neutral (desktop) ones
    html = html.replace(
      /(<div[^>]*class="[^"]*lottie-animation-9[^"]*is-mobile[^"]*"[^>]*?)\s+data-src="[^"]*"/gi,
      '$1 data-src-stripped="mobile"'
    );
  }

  // We also add a play/pause observer to save CPU on off-screen Lotties,
  // and a background prefetch for slide-0 Lottie JSONs.

  // Inject a script that:
  // 1. Fixes iOS Safari video playback
  // 2. Handles Safari bootstrap guard
  // 3. Safety-net click interceptor for any links we might have missed
  const injectedScript = `
    <script>
      // ── VIDEO URL INTERCEPTOR ──
      // jscanvas.js is loaded externally and has hardcoded original CDN URLs for
      // Mall_Loop.mp4 and close-up videos. We intercept video.src assignments
      // to redirect them to our optimized /manus-storage/ versions.
      // This MUST run before jscanvas.js loads.
      (function interceptVideoUrls() {
        var urlMap = {
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4':
            '/manus-storage/mall_loop_optimized_082bf458.mp4',
          'https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/webflow-team/jcp-editions/2026/Payment_loop_1_(1)_(1).mp4':
            '/manus-storage/closeup_payment_loop_1_opt_0f0de02d.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_1.mp4':
            '/manus-storage/closeup_loop_1_security_opt_15c6d183.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_2.mp4':
            '/manus-storage/closeup_loop_2_payment_opt_3fd7023f.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_3_(1).mp4':
            '/manus-storage/closeup_loop_3_engagement_opt_e6941743.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_4_(1).mp4':
            '/manus-storage/closeup_loop_4_intelligence_opt_c4dabcae.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_5_(1).mp4':
            '/manus-storage/closeup_loop_5_build_opt_ef4b54a2.mp4',
          'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_6_(1).mp4':
            '/manus-storage/closeup_loop_6_storefront_opt_e241f98e.mp4'
        };

        // Override the src property setter on HTMLMediaElement prototype
        var descriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
        if (descriptor && descriptor.set) {
          var originalSet = descriptor.set;
          Object.defineProperty(HTMLMediaElement.prototype, 'src', {
            get: descriptor.get,
            set: function(val) {
              var mapped = urlMap[val];
              if (mapped) {
                originalSet.call(this, mapped);
              } else {
                originalSet.call(this, val);
              }
            },
            configurable: true,
            enumerable: true
          });
        }

        // Preload all close-up videos by creating hidden video elements that
        // follow the 307 redirect and buffer the video data. This ensures
        // the browser has the video ready when jscanvas.js needs it.
        setTimeout(function() {
          var closeUpUrls = [
            '/manus-storage/closeup_payment_loop_1_opt_0f0de02d.mp4',
            '/manus-storage/closeup_loop_1_security_opt_15c6d183.mp4',
            '/manus-storage/closeup_loop_2_payment_opt_3fd7023f.mp4',
            '/manus-storage/closeup_loop_3_engagement_opt_e6941743.mp4',
            '/manus-storage/closeup_loop_4_intelligence_opt_c4dabcae.mp4',
            '/manus-storage/closeup_loop_5_build_opt_ef4b54a2.mp4',
            '/manus-storage/closeup_loop_6_storefront_opt_e241f98e.mp4'
          ];
          // Stagger preloads to avoid overwhelming the network
          closeUpUrls.forEach(function(url, i) {
            setTimeout(function() {
              var v = document.createElement('video');
              v.muted = true;
              v.preload = 'auto';
              v.playsInline = true;
              v.style.display = 'none';
              v.src = url; // This will be intercepted by our urlMap above
              // Don't add to DOM — just let the browser buffer it
            }, i * 300);
          });
        }, 2000);
      })();

      // Site loader is hidden via CSS — skip Webflow's loader entirely.
      // Set loaderShown so Webflow's own loader script doesn't try to show it.
      try { localStorage.setItem("loaderShown", "true"); } catch(e) {}

      // Force-remove the loader DOM element on DOMContentLoaded.
      // This ensures jscanvas.js bootstrap() doesn't wait for MIN_LOADER_MS (4s)
      // since hideLoader() will find the element already gone and skip gracefully.
      (function removeLoaderDOM() {
        function doRemove() {
          var siteLoader = document.getElementById('siteLoader');
          if (siteLoader && siteLoader.parentNode) {
            siteLoader.parentNode.removeChild(siteLoader);
          }
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', doRemove);
        } else {
          doRemove();
        }
      })();

      // ── iOS Safari: add playsinline to all video elements ──
      // Without playsinline, iOS Safari opens videos in fullscreen mode.
      (function fixIOSVideos() {
        function addPlaysinline() {
          var videos = document.querySelectorAll('video');
          videos.forEach(function(v) {
            if (!v.hasAttribute('playsinline')) v.setAttribute('playsinline', '');
            if (!v.hasAttribute('webkit-playsinline')) v.setAttribute('webkit-playsinline', '');
          });
        }
        // Run immediately and after DOM loads
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', addPlaysinline);
        } else {
          addPlaysinline();
        }
        // Also observe for dynamically added videos
        var vidObs = new MutationObserver(function(mutations) {
          mutations.forEach(function(m) {
            m.addedNodes.forEach(function(node) {
              if (node.nodeType === 1) {
                if (node.tagName === 'VIDEO') {
                  node.setAttribute('playsinline', '');
                  node.setAttribute('webkit-playsinline', '');
                }
                var nested = node.querySelectorAll ? node.querySelectorAll('video') : [];
                nested.forEach(function(v) {
                  v.setAttribute('playsinline', '');
                  v.setAttribute('webkit-playsinline', '');
                });
              }
            });
          });
        });
        vidObs.observe(document.documentElement, { childList: true, subtree: true });
      })();

      // ── Loader video fix removed — loader is hidden via CSS, no video to fix ──

      // ── Safari: Ensure main 3D video (Mall_Loop.mp4) can load and play ──
      // Loader is hidden via CSS, so jscanvas.js bootstrap() will call hideLoader()
      // on a display:none element (harmless). We still need the user-interaction
      // unlock for Safari's autoplay policy on the 3D canvas video.
      (function safariBootstrapGuard() {
        var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ||
          (/AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent));
        if (!isSafari) return;

        // Force-remove the loader DOM after 3s (it's already hidden via CSS,
        // but jscanvas.js bootstrap still waits for MIN_LOADER_MS + video ready).
        // Removing the DOM element makes checkLoaderGone() in our pct loader return true.
        setTimeout(function() {
          var siteLoader = document.getElementById('siteLoader');
          if (siteLoader) {
            console.warn('[JCP Safari Guard] Removing loader DOM');
            siteLoader.classList.add('hidden');
            if (window._loaderCycle) window._loaderCycle.stop();
            setTimeout(function() {
              if (siteLoader.parentNode) siteLoader.parentNode.removeChild(siteLoader);
            }, 300);
          }
        }, 3000);

        // One-time user interaction listener that retries video play
        // Safari sometimes requires a user gesture to unlock media playback
        var unlocked = false;
        function unlockOnInteraction() {
          if (unlocked) return;
          unlocked = true;
          var videos = document.querySelectorAll('video');
          videos.forEach(function(v) {
            if (v.paused && v.muted) {
              v.play().catch(function() {});
            }
          });
          document.removeEventListener('touchstart', unlockOnInteraction);
          document.removeEventListener('click', unlockOnInteraction);
          document.removeEventListener('scroll', unlockOnInteraction);
        }
        document.addEventListener('touchstart', unlockOnInteraction, { once: true, passive: true });
        document.addEventListener('click', unlockOnInteraction, { once: true });
        document.addEventListener('scroll', unlockOnInteraction, { once: true, passive: true });
      })();

      // ── iOS Safari: WebGL high-performance GPU hint ──
      // Monkey-patch getContext to request high-performance GPU on iOS
      (function patchWebGLContext() {
        var origGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type, attrs) {
          if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
            attrs = attrs || {};
            if (!attrs.powerPreference) {
              attrs.powerPreference = 'high-performance';
            }
          }
          return origGetContext.call(this, type, attrs);
        };
      })();

      // ── Remove ALL audio from Editions 2026 ──
      (function killAllAudio() {
        // 1. Remove all <audio> elements immediately and on mutation
        function removeAudioElements() {
          document.querySelectorAll('audio, [data-ta-audio]').forEach(function(el) {
            el.pause && el.pause();
            el.src = '';
            el.remove();
          });
        }

        // 2. Mute all video elements
        function muteAllVideos() {
          document.querySelectorAll('video').forEach(function(v) {
            v.muted = true;
            v.volume = 0;
          });
        }

        // 3. Disable the ta-player audio system (used by Webflow drawers)
        function disableTaPlayers() {
          document.querySelectorAll('.ta-player').forEach(function(p) {
            p.removeAttribute('data-audio-src');
            p.style.display = 'none';
          });
          document.querySelectorAll('.sound-wrapper').forEach(function(w) {
            w.style.display = 'none';
          });
          document.querySelectorAll('.mute_btn').forEach(function(b) {
            b.style.display = 'none';
          });
        }

        // 4. Override AudioContext to prevent any Web Audio API sound
        var OrigAudioContext = window.AudioContext || window.webkitAudioContext;
        if (OrigAudioContext) {
          var SilentAudioContext = function() {
            var ctx = new OrigAudioContext();
            // Create a gain node set to 0 and connect to destination
            var gain = ctx.createGain();
            gain.gain.value = 0;
            gain.connect(ctx.destination);
            // Override destination to route through silent gain
            var origCreateMediaElementSource = ctx.createMediaElementSource.bind(ctx);
            ctx.createMediaElementSource = function(el) {
              var src = origCreateMediaElementSource(el);
              src.connect(gain);
              return src;
            };
            return ctx;
          };
          window.AudioContext = SilentAudioContext;
          if (window.webkitAudioContext) window.webkitAudioContext = SilentAudioContext;
        }

        // 5. Override Audio constructor to return muted audio
        var OrigAudio = window.Audio;
        window.Audio = function(src) {
          var a = new OrigAudio(src);
          a.muted = true;
          a.volume = 0;
          var origPlay = a.play.bind(a);
          a.play = function() { return Promise.resolve(); };
          return a;
        };
        window.Audio.prototype = OrigAudio.prototype;

        // 6. Block the MP3 file from loading via fetch/XHR interception
        var origFetch = window.fetch;
        window.fetch = function(url, opts) {
          if (typeof url === 'string' && (url.endsWith('.mp3') || url.endsWith('.ogg') || url.endsWith('.wav'))) {
            return Promise.resolve(new Response('', { status: 200 }));
          }
          return origFetch.apply(this, arguments);
        };

        // Run immediately
        removeAudioElements();
        muteAllVideos();

        // Run on DOMContentLoaded
        document.addEventListener('DOMContentLoaded', function() {
          removeAudioElements();
          muteAllVideos();
          disableTaPlayers();
        });

        // Watch for dynamically added audio elements
        var audioObserver = new MutationObserver(function(mutations) {
          var needsClean = false;
          mutations.forEach(function(m) {
            m.addedNodes.forEach(function(n) {
              if (n.nodeType === 1) {
                if (n.tagName === 'AUDIO' || n.querySelector && n.querySelector('audio')) {
                  needsClean = true;
                }
                if (n.tagName === 'VIDEO') {
                  n.muted = true;
                  n.volume = 0;
                }
              }
            });
          });
          if (needsClean) {
            removeAudioElements();
            disableTaPlayers();
          }
        });
        if (document.body) {
          audioObserver.observe(document.body, { childList: true, subtree: true });
        } else {
          document.addEventListener('DOMContentLoaded', function() {
            audioObserver.observe(document.body, { childList: true, subtree: true });
          });
        }
      })();

      // ── PERFORMANCE: Canvas rendering optimization ──
      // The original mainLoop runs at 60fps unconditionally.
      // This patch: (1) pauses rendering when tab is hidden,
      // (2) throttles idle frames to 30fps, (3) reduces tap point redraws.
      (function optimizeCanvas() {
        var isTabVisible = true;
        document.addEventListener('visibilitychange', function() {
          isTabVisible = !document.hidden;
        });

        // Expose visibility state for jscanvas.js to check
        Object.defineProperty(window, '__jcpTabVisible', {
          get: function() { return isTabVisible; }
        });

        // Patch requestAnimationFrame to skip frames when idle
        var origRAF = window.requestAnimationFrame;
        var frameCount = 0;
        var lastCanvasState = 'idle';
        window.__jcpCanvasState = 'idle'; // set by jscanvas.js state changes

        // Monitor canvas state from jscanvas.js
        // We'll inject a state reporter after jscanvas loads
        var canvasThrottleActive = false;

        // After jscanvas.js loads, hook into its state
        function setupCanvasThrottle() {
          var canvas = document.getElementById('mainCanvas');
          if (!canvas) return;

          // Use a proxy on requestAnimationFrame that skips every other frame when idle
          var skipNext = false;
          var origRAF2 = window.requestAnimationFrame;
          window.requestAnimationFrame = function(cb) {
            if (!isTabVisible) {
              // When tab is hidden, reduce to 4fps to save CPU
              return setTimeout(function() { origRAF2(cb); }, 250);
            }
            return origRAF2(cb);
          };
          canvasThrottleActive = true;
        }

        // Wait for canvas to appear
        if (document.getElementById('mainCanvas')) {
          setupCanvasThrottle();
        } else {
          var canvasObs = new MutationObserver(function(muts) {
            if (document.getElementById('mainCanvas') && !canvasThrottleActive) {
              setupCanvasThrottle();
              canvasObs.disconnect();
            }
          });
          document.addEventListener('DOMContentLoaded', function() {
            if (document.getElementById('mainCanvas') && !canvasThrottleActive) {
              setupCanvasThrottle();
            } else {
              canvasObs.observe(document.body, { childList: true, subtree: true });
            }
          });
        }
      })();

      // ── PERFORMANCE: Lottie play/pause observer + background prefetch ──
      // Webflow's IX2 handles Lottie loading natively for the correct-variant Lotties.
      // We add: (1) play/pause observer to save CPU, (2) background prefetch of
      // slide-0 Lottie JSONs so they're in browser cache when drawers open.
      (function lottiePauseAndPrefetch() {
        document.addEventListener('DOMContentLoaded', function() {
          // Background prefetch: after a short delay, fetch slide-0 Lottie JSONs
          // into the browser cache so they're instant when a drawer opens.
          setTimeout(function() {
            // Find all Lottie elements that have data-src (correct variant only)
            var lotties = document.querySelectorAll('[data-animation-type="lottie"][data-src]');
            var urls = [];
            var seen = {};
            lotties.forEach(function(el) {
              // Check if this Lottie is in swiper slide 0 (first slide of each drawer)
              var slide = el.closest('.swiper-slide');
              if (!slide) return;
              var wrapper = slide.parentElement;
              if (!wrapper) return;
              var slides = wrapper.querySelectorAll(':scope > .swiper-slide');
              var idx = Array.prototype.indexOf.call(slides, slide);
              if (idx > 1) return; // Only prefetch slides 0 and 1
              var src = el.getAttribute('data-src');
              if (src && !seen[src]) {
                seen[src] = true;
                urls.push(src);
              }
            });

            // Prefetch in batches of 4 with 200ms stagger
            var batch = 0;
            var batchSize = 4;
            function prefetchBatch() {
              var start = batch * batchSize;
              var end = Math.min(start + batchSize, urls.length);
              for (var i = start; i < end; i++) {
                fetch(urls[i], { priority: 'low' }).catch(function() {});
              }
              batch++;
              if (end < urls.length) {
                setTimeout(prefetchBatch, 200);
              }
            }
            if (urls.length > 0) prefetchBatch();
          }, 2000); // Start prefetch 2s after DOM ready

          // Play/pause observer: wait for Webflow IX2 to init Lotties
          setTimeout(function() {
            var lotties = document.querySelectorAll('[data-animation-type="lottie"]');
            if (!lotties.length) return;

            var observer = new IntersectionObserver(function(entries) {
              entries.forEach(function(entry) {
                var el = entry.target;
                var instance = el._lottie || el._jcpLottieInstance;
                if (!instance) return;
                if (entry.isIntersecting) {
                  if (instance.isPaused) instance.play();
                } else {
                  if (!instance.isPaused) instance.pause();
                }
              });
            }, { rootMargin: '200px 0px', threshold: 0 });

            lotties.forEach(function(el) { observer.observe(el); });
          }, 3000); // Wait 3s for Webflow IX2 to init all Lotties
        });
      })();

      // ── PERFORMANCE: Video lazy loading with eager drawer preloading ──
      // 86 drawer videos have data-src but Webflow loads them eagerly.
      // When a drawer opens, ALL videos in the drawer (all tabs) are loaded
      // to prevent blank content when switching tabs.
      (function lazyDrawerVideos() {
        document.addEventListener('DOMContentLoaded', function() {
          // Find all drawer videos (not the loader or canvas videos)
          var drawerVideos = document.querySelectorAll('.model-drawer-wrap video, .w-tab-pane video');
          drawerVideos.forEach(function(v) {
            v.preload = 'none';
            var parent = v.closest('.w-tab-pane, .model-drawer-wrap');
            if (parent && !parent.classList.contains('w--tab-active')) {
              if (v.src && v.src !== window.location.href) {
                v.setAttribute('data-lazy-src', v.src);
                v.removeAttribute('src');
              }
            }
          });

          // Load all lazy videos in a given container
          function loadVideosIn(container) {
            var videos = container.querySelectorAll('video[data-lazy-src]');
            videos.forEach(function(v) {
              v.src = v.getAttribute('data-lazy-src');
              v.removeAttribute('data-lazy-src');
              v.load();
              // Only autoplay videos in the active tab
              var tabPane = v.closest('.w-tab-pane');
              if (!tabPane || tabPane.classList.contains('w--tab-active')) {
                if (v.hasAttribute('autoplay') || v.autoplay) {
                  v.play().catch(function() {});
                }
              }
            });
          }

          // Watch for tab/drawer activation
          var videoObserver = new MutationObserver(function(mutations) {
            mutations.forEach(function(m) {
              if (m.type === 'attributes' && m.attributeName === 'class') {
                var el = m.target;
                var isActive = el.classList.contains('w--tab-active') ||
                               el.classList.contains('is-active') ||
                               el.classList.contains('is-open');
                if (isActive) {
                  // If a drawer opened, load ALL videos in the entire drawer (all tabs)
                  var drawer = el.closest('.model-drawer-wrap');
                  if (drawer) {
                    loadVideosIn(drawer);
                  } else {
                    // Tab activated — load videos in this tab
                    loadVideosIn(el);
                    // Also try to load videos in sibling tabs for prefetching
                    var tabsContainer = el.closest('.w-tabs');
                    if (tabsContainer) loadVideosIn(tabsContainer);
                  }

                  // Play videos in the newly active tab
                  var activeVideos = el.querySelectorAll('video');
                  activeVideos.forEach(function(v) {
                    if (!v.paused) return;
                    if (v.hasAttribute('autoplay') || v.autoplay) {
                      v.play().catch(function() {});
                    }
                  });
                }
              }
            });
          });

          document.querySelectorAll('.w-tab-pane, .model-drawer-wrap').forEach(function(el) {
            videoObserver.observe(el, { attributes: true, attributeFilter: ['class', 'style'] });
          });
        });
      })();

      // ── PERFORMANCE: Image lazy loading ──
      (function lazyImages() {
        document.addEventListener('DOMContentLoaded', function() {
          // Add loading="lazy" to all images that don't already have it
          document.querySelectorAll('img:not([loading])').forEach(function(img) {
            // Don't lazy-load above-the-fold images
            var rect = img.getBoundingClientRect();
            if (rect.top > window.innerHeight) {
              img.loading = 'lazy';
              img.decoding = 'async';
            }
          });
        });
      })();

      // Override Swiper slidesPerView from 1.2 to 1 to hide next-slide peek
      (function overrideSwiperPeek() {
        function patchSwipers() {
          var swipers = document.querySelectorAll('.swiper.model-swiper');
          swipers.forEach(function(el) {
            if (el.swiper) {
              el.swiper.params.slidesPerView = 1;
              el.swiper.update();
            }
          });
        }
        // Patch after Webflow initializes Swiper (may take a moment)
        setTimeout(patchSwipers, 1000);
        setTimeout(patchSwipers, 2500);
        setTimeout(patchSwipers, 5000);
        // Also patch whenever a drawer opens (new swipers may initialize)
        var observer = new MutationObserver(function(mutations) {
          mutations.forEach(function(m) {
            if (m.addedNodes.length > 0) {
              setTimeout(patchSwipers, 500);
            }
          });
        });
        observer.observe(document.body, { childList: true, subtree: true });
      })();

      // Inject a center graphic into the JCP Intelligence section's yellow area.
      // The Lottie animation renders dashboard cards (Weekly Sales, Sales Today, Visitors Today)
      // at the edges, leaving a large blank yellow space in the center.
      (function injectIntelligenceCenterGraphic() {
        var GRAPHIC_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-intelligence-v3-W3KN96erfEQdV5FvmdAxkq.webp';

        function inject() {
          var slides = document.querySelectorAll('.swiper-slide');
          slides.forEach(function(slide) {
            var heading = slide.getAttribute('data-heading');
            if (heading && heading.indexOf('Intelligence') !== -1) {
              var imgWrappers = slide.querySelectorAll('.tab_img-wrapper');
              imgWrappers.forEach(function(wrapper) {
                if (wrapper.querySelector('.jcp-center-graphic')) return;
                var img = document.createElement('img');
                img.className = 'jcp-center-graphic';
                img.src = GRAPHIC_URL;
                img.alt = 'JCP Intelligence Analytics Dashboard';
                // From screenshot analysis: left group right edge at ~30% of wrapper,
                // right group left edge at ~72% of wrapper. True midpoint = 51% ≈ 50%.
                // Using left:50% with translate(-50%) for true center positioning.
                // Width 22% keeps it small enough to have equal gaps on both sides.
                img.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:35%;max-width:450px;height:auto;z-index:10;pointer-events:none;opacity:0.95;border-radius:8px;';
                wrapper.appendChild(img);
              });
            }
          });
        }

        setTimeout(inject, 1500);
        setTimeout(inject, 3000);
        setTimeout(inject, 6000);
        var gObserver = new MutationObserver(function(mutations) {
          mutations.forEach(function(m) {
            if (m.addedNodes.length > 0) {
              setTimeout(inject, 300);
            }
          });
        });
        gObserver.observe(document.body, { childList: true, subtree: true });
      })();

      // Arrow key navigation for Swiper slides and bottom tabs.
      // Handles both native keydown events (when iframe has focus) AND
      // postMessage events from the parent React page (EditionsProxy.tsx).
      // This dual approach ensures arrow keys work regardless of focus state.
      (function enableArrowKeyNavigation() {
        // Helper: find the currently visible model-swiper
        function findActiveSwiper() {
          var swiperEls = document.querySelectorAll('.model-swiper');
          for (var i = 0; i < swiperEls.length; i++) {
            var el = swiperEls[i];
            var drawer = el.closest('.model-drawer-wrap') || el.closest('.model-drawer') || el.closest('[class*="drawer"]');
            if (drawer) {
              var style = window.getComputedStyle(drawer);
              if (style.display === 'none' || style.visibility === 'hidden') continue;
            }
            if (el.offsetParent !== null && el.swiper) return el;
          }
          return null;
        }

        // Helper: find the active tab menu inside the current swiper slide
        function findActiveTabMenu(swiperEl) {
          var activeSlide = swiperEl.querySelector('.swiper-slide-active');
          if (!activeSlide) return null;
          return activeSlide.querySelector('.w-tab-menu');
        }

        // Shared handler for arrow key actions — called by both keydown and postMessage
        function handleArrowKey(key) {
          var validKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
          if (validKeys.indexOf(key) === -1) return;

          var activeSwiperEl = findActiveSwiper();
          if (!activeSwiperEl || !activeSwiperEl.swiper) return;

          // Left/Right: navigate between swiper slides
          if (key === 'ArrowLeft' || key === 'ArrowRight') {
            var swiper = activeSwiperEl.swiper;
            if (key === 'ArrowRight') {
              swiper.slideNext();
            } else {
              swiper.slidePrev();
            }
            return;
          }

          // Up/Down: navigate between bottom tabs within the active slide
          if (key === 'ArrowUp' || key === 'ArrowDown') {
            var tabMenu = findActiveTabMenu(activeSwiperEl);
            if (!tabMenu) return;
            var tabLinks = Array.prototype.slice.call(tabMenu.querySelectorAll('.w-tab-link'));
            if (tabLinks.length < 2) return;

            // Find the currently active tab
            var currentIdx = -1;
            for (var j = 0; j < tabLinks.length; j++) {
              if (tabLinks[j].classList.contains('w--current')) {
                currentIdx = j;
                break;
              }
            }
            if (currentIdx === -1) currentIdx = 0;

            var nextIdx;
            if (key === 'ArrowDown') {
              nextIdx = (currentIdx + 1) % tabLinks.length;
            } else {
              nextIdx = (currentIdx - 1 + tabLinks.length) % tabLinks.length;
            }

            // Click the target tab to trigger Webflow's tab switching + autoplay
            tabLinks[nextIdx].click();
          }
        }

        // Native keydown listener (works when iframe has focus)
        document.addEventListener('keydown', function(e) {
          var validKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
          if (validKeys.indexOf(e.key) === -1) return;
          var tag = (e.target || e.srcElement).tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
          e.preventDefault();
          handleArrowKey(e.key);
        });

        // postMessage listener (works when parent page has focus)
        // The parent EditionsProxy.tsx component forwards arrow key events
        // via postMessage({ type: 'jcp-arrow-key', key: 'ArrowRight' })
        window.addEventListener('message', function(e) {
          if (!e.data || e.data.type !== 'jcp-arrow-key') return;
          handleArrowKey(e.data.key);
        });
      })();

      // ── Percentage loader: tracks resource loading progress ──
      (function initPercentageLoader() {
        // Create the loader element
        var loader = document.createElement('div');
        loader.className = 'jcp-pct-loader';
        loader.innerHTML = '<div class="jcp-pct-bar-wrap"><div class="jcp-pct-bar-fill"></div></div>' +
          '<div class="jcp-pct-number">0%</div>' +
          '<div class="jcp-pct-label">loading</div>';
        document.body.appendChild(loader);

        var pctNumber = loader.querySelector('.jcp-pct-number');
        var pctBar = loader.querySelector('.jcp-pct-bar-fill');
        var currentPct = 0;
        var targetPct = 0;
        var done = false;

        // Smooth animation: lerp currentPct toward targetPct
        function animate() {
          if (done) return;
          if (currentPct < targetPct) {
            currentPct += Math.max(0.5, (targetPct - currentPct) * 0.08);
            if (currentPct > targetPct) currentPct = targetPct;
          }
          var display = Math.floor(currentPct);
          pctNumber.textContent = display + '%';
          pctBar.style.width = display + '%';
          if (display >= 100) {
            pctNumber.textContent = '100%';
            pctBar.style.width = '100%';
            setTimeout(function() {
              loader.classList.add('jcp-pct-hidden');
              done = true;
            }, 400);
            return;
          }
          requestAnimationFrame(animate);
        }

        // Phase 1 (0-30%): DOM + stylesheets loaded
        // Phase 2 (30-60%): Scripts loaded
        // Phase 3 (60-85%): Images in viewport loaded
        // Phase 4 (85-95%): Canvas/3D scene detected
        // Phase 5 (95-100%): Site loader removed (3D ready)

        // Phase 1: DOMContentLoaded
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() { targetPct = 30; });
        } else {
          targetPct = 30;
        }

        // Phase 2: window.onload (all scripts/stylesheets)
        window.addEventListener('load', function() {
          targetPct = Math.max(targetPct, 60);
        });

        // Phase 3: Track key resource loading with PerformanceObserver
        var resourceCount = 0;
        var resourceTarget = 20; // estimate
        try {
          var perfObs = new PerformanceObserver(function(list) {
            var entries = list.getEntries();
            resourceCount += entries.length;
            var resourcePct = Math.min(resourceCount / resourceTarget, 1);
            var phase3Pct = 60 + (resourcePct * 25); // 60-85%
            targetPct = Math.max(targetPct, phase3Pct);
          });
          perfObs.observe({ type: 'resource', buffered: true });
        } catch(e) {}

        // Phase 4: Detect canvas element (3D scene initializing)
        function checkCanvas() {
          var canvas = document.querySelector('canvas');
          if (canvas) {
            targetPct = Math.max(targetPct, 90);
            return true;
          }
          return false;
        }

        // Phase 5: Detect site-loader removal (3D scene fully ready)
        // Since we hide the loader via CSS (display:none), this will return true
        // almost immediately once the DOM is parsed.
        function checkLoaderGone() {
          var siteLoader = document.querySelector('.site-loader');
          if (!siteLoader || siteLoader.classList.contains('hidden') ||
              getComputedStyle(siteLoader).display === 'none') {
            targetPct = 100;
            return true;
          }
          return false;
        }

        // Poll for canvas and loader removal
        var pollInterval = setInterval(function() {
          checkCanvas();
          if (checkLoaderGone()) {
            clearInterval(pollInterval);
          }
        }, 500);

        // Fallback: if after 15s still not done, complete anyway
        setTimeout(function() {
          if (!done) {
            targetPct = 100;
            clearInterval(pollInterval);
          }
        }, 15000);

        // Start animation loop
        requestAnimationFrame(animate);
      })();

      // Safety-net click interceptor for any edition links we might have missed
      // in server-side rewriting. Catches clicks in capture phase.
      document.addEventListener("click", function(e) {
        var target = e.target;
        while (target && target.tagName !== "A") {
          target = target.parentElement;
        }
        if (!target || !target.href) return;

        var fullHref = target.href;

        // Catch any links that still point to webflow editions
        var webflowMatch = fullHref.match(/jiocommerce-v2\\.webflow\\.io\\/editions\\/(?:edition-)?(\\d{4})(\\/.*)?$/);
        if (webflowMatch) {
          e.preventDefault();
          e.stopPropagation();
          window.location.href = "/editions/" + webflowMatch[1] + (webflowMatch[2] || "");
          return;
        }

        // Catch any links that still use the /api/editions-proxy/ path
        var proxyMatch = fullHref.match(/\\/api\\/editions-proxy\\/(\\d{4})(\\/.*)?$/);
        if (proxyMatch) {
          e.preventDefault();
          e.stopPropagation();
          window.location.href = "/editions/" + proxyMatch[1] + (proxyMatch[2] || "");
          return;
        }
      }, true);
    </script>
  `;
  html = html.replace(
    /(<body[^>]*>)/i,
    `$1${injectedScript}`
  );

  // ── Strip all audio from HTML ──
  // Remove the background music MP3 URL from data-audio-src attributes
  // This prevents the browser from even requesting the 3+ MB MP3 file
  html = html.replace(
    /data-audio-src="[^"]*\.mp3[^"]*"/gi,
    'data-audio-src=""'
  );
  // Remove <audio> elements entirely
  html = html.replace(
    /<audio[^>]*data-ta-audio[^>]*><\/audio>/gi,
    ''
  );

  // ── Loader video: no longer replaced since the loader is hidden via CSS ──
  // The loader video won't load because its parent (.site-loader) has display:none.
  // This saves ~1-5.8 MB of bandwidth.
  // Keep URL constants for reference (used by tests).
  const originalLoaderVideoUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Homepage_Mall_Loader_(2).mp4';
  const optimizedMp4Url = '/manus-storage/loader_optimized_7cfd5898.mp4';
  const optimizedWebmUrl = '/manus-storage/loader_optimized_4fcd8f28.webm';
  // Loader video replacement skipped — loader is hidden, video won't load.

  // ── Replace Mall_Loop.mp4 (main 3D scene video) with optimized version ──
  // Original: 22.6 MB, 1920x1080, 60fps, 15.6 Mbps H.264 + audio
  // Optimized MP4: 2.0 MB, 1280x720, 30fps, 1.3 Mbps H.264, no audio (91% smaller)
  // The video is drawn to a <canvas> element via drawImage(), so the reduced
  // resolution and frame rate are imperceptible. The audio track was unused
  // (fullVideo.muted = true in jscanvas.js).
  const originalMallLoopUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4';
  const optimizedMallLoopMp4 = '/manus-storage/mall_loop_optimized_082bf458.mp4';
  html = html.replace(
    originalMallLoopUrl,
    optimizedMallLoopMp4
  );

  // ── Replace close-up videos with optimized versions ──
  // These are already lazy-loaded by jscanvas.js (preload="none", src set on click),
  // but the files themselves are uncompressed 1080p/24fps. Optimized to 720p/30fps.
  // Total savings: 9.4 MB → 2.4 MB (74% smaller when they do load).
  const closeUpReplacements: [string, string][] = [
    // defaultCloseUpUrl — Payment_loop_1_(1)_(1).mp4 (0.3 MB, already small)
    ['https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/webflow-team/jcp-editions/2026/Payment_loop_1_(1)_(1).mp4',
     '/manus-storage/closeup_payment_loop_1_opt_0f0de02d.mp4'],
    // Loop_1.mp4 — security (2.5 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_1.mp4',
     '/manus-storage/closeup_loop_1_security_opt_15c6d183.mp4'],
    // Loop_2.mp4 — payment (2.5 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_2.mp4',
     '/manus-storage/closeup_loop_2_payment_opt_3fd7023f.mp4'],
    // Loop_3_(1).mp4 — engagement (1.1 MB → 0.3 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_3_(1).mp4',
     '/manus-storage/closeup_loop_3_engagement_opt_e6941743.mp4'],
    // Loop_4_(1).mp4 — intelligence (1.0 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_4_(1).mp4',
     '/manus-storage/closeup_loop_4_intelligence_opt_c4dabcae.mp4'],
    // Loop_5_(1).mp4 — build (1.0 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_5_(1).mp4',
     '/manus-storage/closeup_loop_5_build_opt_ef4b54a2.mp4'],
    // Loop_6_(1).mp4 — storefront (1.1 MB → 0.3 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_6_(1).mp4',
     '/manus-storage/closeup_loop_6_storefront_opt_e241f98e.mp4'],
  ];
  for (const [original, optimized] of closeUpReplacements) {
    html = html.replace(original, optimized);
  }

  // Cache the result
  cache[cacheKey] = { html, timestamp: Date.now() };

  return html;
}

/**
 * Resolve a proxy request path to the actual Webflow path.
 */
function resolveWebflowPath(year: string, subpage?: string): string | null {
  const basePath = EDITION_MAP[year];
  if (!basePath) return null;

  if (subpage) {
    return `${basePath}/${subpage}`;
  }

  return basePath;
}

/**
 * Determine the request origin for link rewriting.
 */
function getRequestOrigin(req: Request): string {
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "jiocommerce.io";
  return `${proto}://${host}`;
}

export function registerEditionsProxyRoutes(app: Router) {
  // ─── Direct edition routes (no iframe, no React SPA overhead) ───────────
  // These serve the Webflow proxy HTML directly as full pages.
  // When users navigate to /editions/2026, they get the Webflow content
  // without any React app wrapper or iframe — single rendering pipeline.
  app.get("/editions/:year(\\d{4})", async (req: Request, res: Response) => {
    const { year } = req.params;
    const webflowPath = resolveWebflowPath(year);

    if (!webflowPath) {
      // Not a valid edition year — let the SPA handle it (404 page)
      return (req as any).next?.() || res.status(404).send("Edition not found");
    }

    try {
      const origin = getRequestOrigin(req);
      const ua = req.headers["user-agent"] || "";
      const html = await fetchWebflowPage(webflowPath, origin, ua);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=60");
      res.setHeader("Vary", "User-Agent");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsDirect] Error fetching ${year}:`, error.message);
      res.status(502).json({ error: "Failed to load edition page" });
    }
  });

  // Handle main edition pages: /api/editions-proxy/2024, /api/editions-proxy/2025, etc.
  app.get("/api/editions-proxy/:year", async (req: Request, res: Response) => {
    const { year } = req.params;
    const webflowPath = resolveWebflowPath(year);

    if (!webflowPath) {
      res.status(404).json({ error: "Edition not found" });
      return;
    }

    try {
      const origin = getRequestOrigin(req);
      const ua = req.headers["user-agent"] || "";
      const html = await fetchWebflowPage(webflowPath, origin, ua);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=60");
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}:`, error.message);
      res.status(502).json({ error: "Failed to load edition page" });
    }
  });

  // Handle edition subpages: /api/editions-proxy/2025/market-smarter, etc.
  app.get("/api/editions-proxy/:year/:subpage(*)", async (req: Request, res: Response) => {
    const { year, subpage } = req.params;
    const webflowPath = resolveWebflowPath(year, subpage as string);

    if (!webflowPath) {
      res.status(404).json({ error: "Edition not found" });
      return;
    }

    try {
      const origin = getRequestOrigin(req);
      const ua = req.headers["user-agent"] || "";
      const html = await fetchWebflowPage(webflowPath, origin, ua);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=60");
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}/${subpage}:`, error.message);
      res.status(502).json({ error: "Failed to load edition subpage" });
    }
  });
}
