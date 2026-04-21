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
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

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

async function fetchWebflowPage(webflowPath: string, requestOrigin: string): Promise<string> {
  const url = `${WEBFLOW_BASE}${webflowPath}`;

  // Check cache (keyed by URL + origin since origin affects link rewriting)
  const cacheKey = `${url}|${requestOrigin}`;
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
      /* Hide Webflow branding badge only — loader screen is kept visible */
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
      /* ── PERFORMANCE: Disable Lenis smooth scroll on mobile (conflicts with iOS Safari native scroll) ── */
      @media screen and (max-width: 991px) {
        html.lenis, html.lenis-smooth {
          scroll-behavior: auto !important;
        }
        .lenis-wrapper {
          overflow: auto !important;
          height: auto !important;
        }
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
      /* Safari loader video fallback: if video doesn't play, show the image */
      /* The .loader-mobile-image is hidden by default on desktop; our JS will
         force display:block if the video fails to play. This CSS ensures it
         renders correctly when shown. */
      .site-loader .loader-mobile-image {
        filter: contrast(1.08) saturate(1.08);
      }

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
      /* Image wrapper fills its portion and contains the image.
         Use object-fit:contain so the full composition is always visible
         without cropping. */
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
      /* Images: use object-fit:contain to show the full graphic without cropping */
      .tab_img-wrapper .img,
      .tab_img-wrapper .picture,
      .tab_img-wrapper .picture-3 {
        object-fit: contain !important;
        width: 100% !important;
        height: 100% !important;
      }
      /* Lottie overlays: no scale — show at natural size to avoid cropping */
      .tab_img-wrapper .lottie-animation-9 {
        width: 100% !important;
        height: 100% !important;
        transform: scale(1) !important;
        transform-origin: center center !important;
      }
      /* Desktop video backgrounds: use object-fit:contain to show full composition */
      .tab_img-wrapper .desktop-bg-video-code {
        width: 100% !important;
        height: 100% !important;
        position: absolute !important;
        inset: 0 !important;
      }
      .tab_img-wrapper .desktop-bg-video-code video {
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        object-position: center center !important;
      }
      /* Lottie SVG should fill its container */
      .tab_img-wrapper .lottie-animation-9:not(.is-mobile) svg {
        width: 100% !important;
        height: 100% !important;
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
          height: 70dvh !important;
          max-height: none !important;
          overflow: hidden !important;
          flex: none !important;
          position: relative !important;
        }
        .tab_text-wrap,
        .tabs-content_wrapper.is-dif .tab_text-wrap {
          width: 100% !important;
          min-width: unset !important;
          max-width: 100% !important;
          flex: none !important;
          padding: 1.5rem 1rem !important;
          box-sizing: border-box !important;
        }
        /* Fix text not filling full width in .is-dif sections (AI Customer Support, AI Alignment) */
        .tabs-content_wrapper.is-dif .tab_text-wrap p,
        .tabs-content_wrapper.is-dif .tab_text-wrap .text-size-small,
        .tabs-content_wrapper.is-dif .tab_text-wrap .tab-text,
        .tabs-content_wrapper.is-dif .tab_text-wrap .tabs-desc-txt,
        .tabs-content_wrapper.is-dif .tab_text-wrap div[class*="desc"] {
          text-align: justify !important;
          line-height: 1.5 !important;
          white-space: normal !important;
          max-width: 100% !important;
          width: 100% !important;
          display: block !important;
        }
        /* CRITICAL: Remove desktop Lottie scale on mobile — causes overflow */
        .tab_img-wrapper .lottie-animation-9 {
          transform: none !important;
          transform-origin: center center !important;
        }

        /* ── CRITICAL FIX: Hide ALL desktop Lottie variants on mobile/tablet ──
           Webflow uses 3 classes: unclassed (desktop), .is-desktop, .is-mobile.
           The unclassed ones are desktop variants that have a corresponding .is-mobile sibling.
           Webflow's own CSS only hides unclassed at max-width:479px, leaving a gap at 480-991px
           where both desktop and mobile Lotties render simultaneously → overlapping graphics.
           Fix: Hide unclassed Lotties (desktop variants) at our 991px breakpoint. */
        .lottie-animation-9:not(.is-mobile):not(.is-diff) {
          display: none !important;
        }
        /* Also hide unclassed desktop-bg-video-code elements (43 desktop variants).
           Same pattern: unclassed = desktop, .is-desktop = desktop, .is-mobile = mobile.
           Webflow only hides unclassed at 479px, leaving overlap at 480-991px. */
        .desktop-bg-video-code:not(.is-mobile) {
          display: none !important;
        }

        /* Mobile Lotties: use Webflow's native sizing (100vw, 100%).
           The parent tab_img-wrapper clips overflow. */
        .lottie-animation-9.is-mobile {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          position: absolute !important;
          inset: 0 !important;
        }
        .mobile-bg-video-code.is-mobile,
        .mobile-bg-video-code:not(.is-desktop) {
          display: block !important;
          height: 100% !important;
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
        /* CRITICAL: Force w-tab-content to block layout on mobile.
           On desktop it may use flex/grid which shows all panes side by side.
           On mobile we need block layout so only the active pane is visible. */
        .w-tab-content {
          display: block !important;
          overflow: visible !important;
          height: auto !important;
        }
        /* CRITICAL: Ensure inactive tab panes stay hidden on mobile.
           Webflow sets display:none on inactive .w-tab-pane, but other CSS
           (content-visibility, contain) can interfere. Reinforce it here. */
        .w-tab-pane:not(.w--tab-active) {
          display: none !important;
          visibility: hidden !important;
          height: 0 !important;
          overflow: hidden !important;
          content-visibility: visible !important;
          contain-intrinsic-size: auto !important;
        }
        .w-tab-pane.w--tab-active {
          display: block !important;
        }
        /* Remove content-visibility on inactive drawers */
        .model-drawer-wrap:not(.is-active) {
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
        /* Hide the injected intelligence center graphic on mobile */
        .jcp-center-graphic {
          display: none !important;
        }

        /* ── STOREFRONT DRAWER: Mobile static image replacement ──
           On mobile, replace all Lottie/video content in the Storefront drawer
           (first .modal-wrapper child of #modelDrawerWrap) with static PNGs.
           The .jcp-storefront-static-img is injected by JS below. */
        /* Fix layout: Webflow uses display:grid + column-reverse on non-is-dif
           slides, putting image above text. Override to flex column so text
           (heading + description) always appears on top, image below. */
        #modelDrawerWrap > .modal-wrapper:first-child .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        /* Static image styling */
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .jcp-storefront-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        /* Hide ALL original Lottie/video/picture content in Storefront drawer.
           Covers both classed (.is-desktop, .is-mobile) and unclassed variants.
           The unclassed .lottie-animation-9 and .mobile-bg-video-code elements
           in API-First Tool and No-Code Tool slides were not being hidden before. */
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .desktop-bg-video-code,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .mobile-bg-video-code,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .lottie-animation-9,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .picture,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper .picture-3,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper video,
        #modelDrawerWrap > .modal-wrapper:first-child .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── PAYMENTS DRAWER: Mobile static image replacement ──
           On mobile, replace all Lottie/video content in the Payments drawer
           (second .modal-wrapper, data-model="payments") with static PNGs.
           The .jcp-payments-static-img is injected by JS below. */
        .modal-wrapper[data-model="payments"] .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .jcp-payments-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .desktop-bg-video-code,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .mobile-bg-video-code,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .lottie-animation-9,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .picture,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper .picture-3,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper video,
        .modal-wrapper[data-model="payments"] .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── INTELLIGENCE DRAWER: Mobile static image replacement ──
           On mobile, replace all Lottie/video content in the Intelligence drawer
           (data-model="intelligence") with static PNGs. */
        .modal-wrapper[data-model="intelligence"] .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .jcp-intelligence-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .desktop-bg-video-code,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .mobile-bg-video-code,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .lottie-animation-9,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .picture,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper .picture-3,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper video,
        .modal-wrapper[data-model="intelligence"] .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── ENGAGEMENT DRAWER: Mobile static image replacement ── */
        .modal-wrapper[data-model="engagement"] .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .jcp-engagement-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .desktop-bg-video-code,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .mobile-bg-video-code,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .lottie-animation-9,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .picture,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper .picture-3,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper video,
        .modal-wrapper[data-model="engagement"] .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── BUILD DRAWER: Mobile static image replacement ── */
        .modal-wrapper[data-model="build"] .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        .modal-wrapper[data-model="build"] .tab_img-wrapper .jcp-build-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        .modal-wrapper[data-model="build"] .tab_img-wrapper .desktop-bg-video-code,
        .modal-wrapper[data-model="build"] .tab_img-wrapper .mobile-bg-video-code,
        .modal-wrapper[data-model="build"] .tab_img-wrapper .lottie-animation-9,
        .modal-wrapper[data-model="build"] .tab_img-wrapper .picture,
        .modal-wrapper[data-model="build"] .tab_img-wrapper .picture-3,
        .modal-wrapper[data-model="build"] .tab_img-wrapper video,
        .modal-wrapper[data-model="build"] .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── SECURITY DRAWER: Mobile static image replacement ── */
        .modal-wrapper[data-model="security"] .tabs-content_wrapper {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
        .modal-wrapper[data-model="security"] .tab_img-wrapper .jcp-security-static-img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          object-position: center !important;
          position: absolute !important;
          inset: 0 !important;
          z-index: 15 !important;
          background: transparent !important;
        }
        .modal-wrapper[data-model="security"] .tab_img-wrapper .desktop-bg-video-code,
        .modal-wrapper[data-model="security"] .tab_img-wrapper .mobile-bg-video-code,
        .modal-wrapper[data-model="security"] .tab_img-wrapper .lottie-animation-9,
        .modal-wrapper[data-model="security"] .tab_img-wrapper .picture,
        .modal-wrapper[data-model="security"] .tab_img-wrapper .picture-3,
        .modal-wrapper[data-model="security"] .tab_img-wrapper video,
        .modal-wrapper[data-model="security"] .tab_img-wrapper canvas {
          display: none !important;
          visibility: hidden !important;
        }

        /* ── BUILDING BLOCKS SLIDE FIX ──
           The .tabs-content_wrapper.is-dif slides (including Building Blocks) use
           column layout on mobile. The Lottie (393x542, portrait) and video need
           to be properly contained within tab_img-wrapper without overflow.
           The Lottie is absolutely positioned over the video background. */
        .tabs-content_wrapper.is-dif .tab_img-wrapper {
          width: 100% !important;
          height: auto !important;
          aspect-ratio: 393 / 542 !important;
          max-height: 55dvh !important;
          overflow: hidden !important;
          position: relative !important;
        }
        .tabs-content_wrapper.is-dif .lottie-animation-9.is-mobile {
          width: 100% !important;
          height: 100% !important;
          position: absolute !important;
          inset: 0 !important;
          object-fit: contain !important;
        }
        .tabs-content_wrapper.is-dif .lottie-animation-9.is-mobile svg {
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
        }
        .tabs-content_wrapper.is-dif .mobile-bg-video-code.is-mobile video {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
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
        /* Unclassed mobile-bg-video-code should show on mobile (Webflow shows them at 767px) */
        .mobile-bg-video-code {
          display: block !important;
          height: 100% !important;
        }
      }

      @media screen and (max-width: 479px) {
        /* CRITICAL: Override Webflow's phone-specific display:grid + column-reverse
           which puts image on top and text below. Force flex column (text top, image below)
           for ALL drawer panes. Webflow's shared CSS has:
             .tabs-content_wrapper { display:grid; flex-flow:column-reverse wrap; }
             .tabs-content_wrapper.is-dif { flex-flow:column-reverse wrap; display:flex; }
           at @media (max-width:479px). Our override must win via higher specificity. */
        #modelDrawerWrap .tabs-content_wrapper,
        #modelDrawerWrap .tabs-content_wrapper.is-dif {
          display: flex !important;
          flex-direction: column !important;
          flex-flow: column nowrap !important;
        }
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
      /* Hide the section nav bar (Storefront/Payments/...) when a drawer panel is open.
         The body gets .jcp-drawer-open class via JS when model-drawer-wrap has is-open. */
      body.jcp-drawer-open #hudNav,
      body.jcp-drawer-open .hud-nav {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      /* Hide the CSS DRAG TO EXPLORE pill when a drawer panel is open */
      body.jcp-drawer-open #jcp-drag-hint {
        display: none !important;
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
      /* GPU-accelerate the site loader for smooth fade-out */
      .site-loader {
        will-change: opacity;
        transform: translateZ(0);
        -webkit-transform: translateZ(0);
      }
      /* Optimize Webflow IX2 animated elements */
      [data-w-id] {
        will-change: auto;
      }
      /* Reduce repaints on hover/focus states */
      .nav-link, .tab-link, .drawer-link {
        will-change: color, opacity;
      }

      /* ── MOBILE SWIPE CAROUSEL: card-track structure ── */
      /* When JS adds .jcp-carousel-active to .autoplay-tabs, the .w-tab-content
         becomes the overflow:hidden container and its children (.w-tab-pane) become
         flex items in a row. translateX is applied to .w-tab-content itself as the track.
         Structure: .w-tab-content (container+track, overflow:hidden, display:flex)
                      → .w-tab-pane (card, width:100%, flex-shrink:0) */
      @media screen and (max-width: 768px) {
        .autoplay-tabs.jcp-carousel-active > .w-tab-content {
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: nowrap !important;
          overflow: hidden !important;
          position: relative !important;
          width: 100% !important;
          will-change: transform !important;
        }
        .autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane,
        .autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane:not(.w--tab-active) {
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
          width: 100% !important;
          flex: 0 0 100% !important;
          min-width: 0 !important;
          height: auto !important;
          overflow: visible !important;
          position: relative !important;
          /* Kill Webflow tram transitions on panes when carousel is active */
          transition: none !important;
          /* Prevent Webflow from collapsing inactive panes */
          content-visibility: visible !important;
          contain-intrinsic-size: auto !important;
        }
        /* Tab menu (bottom dots) stays visible */
        .autoplay-tabs.jcp-carousel-active > .tabs-menu-10 {
          flex-shrink: 0 !important;
          position: relative !important;
          z-index: 10 !important;
        }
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

  // ── PERFORMANCE: Preload critical fonts ──
  // The page uses 18 font files but none are preloaded, causing FOIT.
  // Preload the 3 most critical fonts (used in headings and body text).
  const fontPreloads = `
    <link rel="preload" href="https://cdn.prod.website-files.com/670e4693b2b4e60e76e6b4a0/css/jiocommerce-v2.webflow.e6e1e1e78.css" as="style">
    <link rel="preload" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap" as="style">
  `;
  html = html.replace('</head>', `${fontPreloads}</head>`);

  // ── PERFORMANCE: Remove Clarity analytics (keep GA only — double tracking overhead) ──
  // Remove the Clarity external script tag (loaded from Webflow CDN with "clarity_script" in the URL)
  html = html.replace(
    /<script\s+src="[^"]*clarity_script[^"]*\.js"[^>]*><\/script>/gi,
    '<!-- Clarity script removed: duplicate tracking with GA -->'
  );
  // Remove inline Clarity initialization snippet (contains clarity.ms tracking code)
  // Use a two-pass approach: first find all script blocks, then filter
  html = html.replace(
    /<script[^>]*>([^<]*(?:<(?!\/script>)[^<]*)*)<\/script>/gi,
    function(match, content) {
      if (content.includes('clarity.ms') || content.includes('clarity("set"')) {
        return '<!-- Clarity inline removed -->';
      }
      return match;
    }
  );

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
  // (Clarity is removed entirely above, no need to defer it)
  // ── PERFORMANCE: Remove Barba.js entirely (page transition library, unused on this page) ──
  html = html.replace(
    /<script\s+src="https:\/\/unpkg\.com\/@barba\/core"[^>]*><\/script>/gi,
    '<!-- Barba.js removed: unused page transition library (saves ~15KB) -->'
  );
  // Remove Barba hooks and init calls from inline scripts (surgical removal)
  // These are inside a shared script block with other important code, so we
  // remove only the Barba-specific lines, not the entire script block.
  html = html.replace(/barba\.hooks\.beforeEnter\([\s\S]*?\);/g, '/* barba hook removed */');
  html = html.replace(/barba\.hooks\.after\([\s\S]*?\);/g, '/* barba hook removed */');
  html = html.replace(/barba\.init\([\s\S]*?\]\s*\}\s*\);/g, '/* barba.init removed */');

  // ── PERFORMANCE: Defer Lottie JSON fetching ──
  // Rename data-src to data-deferred-src on ALL Lottie elements so Webflow's
  // IX2 system doesn't fetch all 102 JSON files on page load.
  // Our injected JS will restore data-src via IntersectionObserver when visible.
  html = html.replace(
    /data-animation-type="lottie"([^>]*)data-src="([^"]+)"/g,
    'data-animation-type="lottie"$1data-deferred-src="$2"'
  );

  // Inject a script that:
  // 1. Sets localStorage flag so Webflow's loader script skips the animation
  // 2. Hides the loader element on DOMContentLoaded
  // 3. Safety-net click interceptor for any links we might have missed
  const injectedScript = `
    <script>
      // Allow Webflow's native loader to run — it shows a video/image
      // with scrambling text while the 3D mall scene loads, then fades out
      // automatically once the canvas video is ready (via jscanvas.js bootstrap).
      // We only clear the loaderShown flag so the loader always shows on our proxy.
      try { localStorage.removeItem("loaderShown"); } catch(e) {}

      // ── Runtime video src interceptor for Mall_Loop.mp4 ──
      // jscanvas.js is an external script (374g5f.csb.app) that hardcodes
      // CONFIG.fullSceneUrl = "...Mall_Loop.mp4" and sets fullVideo.src = CONFIG.fullSceneUrl.
      // Since we can't modify the external script, we intercept the HTMLMediaElement.src
      // setter to redirect the Mall_Loop.mp4 URL to our new WebM version.
      (function interceptMallLoopVideo() {
        // Build the original URL via concatenation to prevent server-side html.replace()
        // from corrupting it (the proxy replaces this URL string in the HTML).
        var origBase = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/';
        var origPath = 'JCP_Editions/Mall_Loop.mp4';
        var origUrl = origBase + origPath;
        // Also match the server-side replaced URL (in case html.replace caught an inline ref)
        var replacedUrl = '/manus-storage/mall_loop_optimized_082bf458.mp4';
        // IMPORTANT: Use absolute URL with window.location.origin to avoid the <base href>
        // tag resolving relative paths to Webflow instead of our server.
        var newUrl = window.location.origin + '/manus-storage/MallLoop2_9c988735.webm';

        var desc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
        if (desc && desc.set) {
          var originalSet = desc.set;
          Object.defineProperty(HTMLMediaElement.prototype, 'src', {
            set: function(val) {
              if (typeof val === 'string') {
                if (val === origUrl || val === replacedUrl || val.indexOf('Mall_Loop.mp4') !== -1) {
                  console.log('[JCP] Intercepted Mall_Loop video, redirecting to new WebM');
                  return originalSet.call(this, newUrl);
                }
              }
              return originalSet.call(this, val);
            },
            get: desc.get,
            enumerable: desc.enumerable,
            configurable: true
          });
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

      // ── Desktop-only loader video swap ──
      // On mobile (≤991px), remove the user's desktop video source so the
      // smaller optimized versions play instead. On desktop, the user's video
      // is the first <source> and takes priority.
      (function swapLoaderVideoForMobile() {
        function swap() {
          var v = document.getElementById('loaderVideo');
          if (!v) { setTimeout(swap, 50); return; }
          if (window.innerWidth <= 991) {
            // Mobile: remove the desktop-only source
            var desktopSrc = v.querySelector('source[data-desktop-only]');
            if (desktopSrc) {
              desktopSrc.parentNode.removeChild(desktopSrc);
              v.load(); // reload with remaining sources
            }
          }
        }
        swap();
      })();

      // ── Safari: Fix loader video black background ──
      // Safari (both desktop and iOS) can block video autoplay even when muted.
      // The loader video shows a black background (#1a1a1a) when it fails to play.
      // This fix: 1) retries play() multiple times, 2) shows the fallback image
      // if video still won't play, 3) ensures proper attributes on iOS.
      (function fixLoaderVideo() {
        var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ||
          (/AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent));
        var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
          (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

        function fix() {
          var v = document.getElementById('loaderVideo');
          if (!v) {
            setTimeout(fix, 30);
            return;
          }
          
          // Ensure playsinline and muted for Safari autoplay
          v.setAttribute('playsinline', '');
          v.setAttribute('webkit-playsinline', '');
          v.muted = true;
          v.setAttribute('muted', '');
          
          // On iPad, if main.js hid the video (mobile path), restore it
          var isIPad = isIOS && navigator.maxTouchPoints > 1 && window.innerWidth >= 768;
          if (isIPad && v.style.display === 'none') {
            v.style.display = '';
            var dataSrc = v.getAttribute('data-src') || v.getAttribute('data-video-src');
            if (dataSrc && !v.getAttribute('src')) v.src = dataSrc;
          }

          // Retry play() with exponential backoff
          var attempts = 0;
          function tryPlay() {
            if (attempts > 5) {
              // Video won't play — show fallback image instead
              showFallbackImage();
              return;
            }
            attempts++;
            var playPromise = v.play();
            if (playPromise && playPromise.catch) {
              playPromise.catch(function() {
                setTimeout(tryPlay, attempts * 200);
              });
            }
          }
          
          // Check if video is actually rendering frames
          function checkVideoPlaying() {
            if (!v || v.paused || v.ended || v.readyState < 2) {
              showFallbackImage();
            }
          }
          
          function showFallbackImage() {
            var img = document.getElementById('loaderImage');
            if (img) {
              img.style.display = 'block';
              img.style.position = 'absolute';
              img.style.inset = '0';
              img.style.width = '100%';
              img.style.height = '100%';
              img.style.objectFit = 'cover';
              img.style.zIndex = '0';
            }
          }
          
          // Start trying to play
          tryPlay();
          // After 2s, check if video is actually playing; if not, show image
          setTimeout(checkVideoPlaying, 2000);
        }
        
        // Run immediately and with delays
        fix();
        setTimeout(fix, 100);
        setTimeout(fix, 500);
      })();

      // ── Safari: Ensure main 3D video (Mall_Loop.mp4) can load and play ──
      // jscanvas.js creates fullVideo via document.createElement('video') and calls
      // fullVideo.play(). On Safari, this can fail because:
      // 1. Safari may refuse to play programmatically created videos without user gesture
      // 2. The large video may never reach readyState >= 2 due to throttling
      // 3. The play() Promise may reject, leaving the bootstrap() stuck
      // This fix monitors the bootstrap and force-completes it if stuck.
      (function safariBootstrapGuard() {
        var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ||
          (/AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent));
        if (!isSafari) return;

        // After 10s, check if the site loader is still visible
        // (jscanvas.js should have hidden it within 8s max via its safety timeout)
        setTimeout(function() {
          var siteLoader = document.getElementById('siteLoader');
          if (!siteLoader || siteLoader.classList.contains('hidden')) return;

          // The loader is stuck. Force-hide it.
          console.warn('[JCP Safari Guard] Loader stuck after 10s, force-hiding');
          siteLoader.classList.add('hidden');
          if (window._loaderCycle) window._loaderCycle.stop();
          setTimeout(function() {
            if (siteLoader.parentNode) siteLoader.parentNode.removeChild(siteLoader);
          }, 500);

          // Also try to kick-start the fullVideo if it exists in jscanvas scope
          // by finding the canvas and triggering a resize event
          var canvas = document.getElementById('mainCanvas');
          if (canvas) {
            window.dispatchEvent(new Event('resize'));
          }
        }, 10000);

        // Also add a one-time user interaction listener that retries video play
        // Safari sometimes requires a user gesture to unlock media playback
        var unlocked = false;
        function unlockOnInteraction() {
          if (unlocked) return;
          unlocked = true;
          // Find all video elements and try to play them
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

      // ── PERFORMANCE: Deferred Lottie loading with background prefetch ──
      // All 102 Lotties are inside drawers (none above-fold). Strategy:
      // 1. HTML-level: data-src → data-deferred-src prevents Webflow IX2 from
      //    fetching all JSONs during initial page load (blocks loader/canvas).
      // 2. After page load completes, silently prefetch ALL Lottie JSON files
      //    in the background using fetch() to warm the browser HTTP cache.
      // 3. When a drawer opens, lottie.loadAnimation() pulls from cache → instant.
      (function deferredLotties() {
        function waitForLottie(cb, attempts) {
          attempts = attempts || 0;
          if (attempts > 40) return;
          if (window.lottie) { cb(); return; }
          if (window.Webflow && window.Webflow.require) {
            try { var m = window.Webflow.require('lottie'); if (m) { cb(); return; } } catch(e) {}
          }
          setTimeout(function() { waitForLottie(cb, attempts + 1); }, 500);
        }

        document.addEventListener('DOMContentLoaded', function() {
          var lotties = document.querySelectorAll('[data-animation-type="lottie"][data-deferred-src]');
          if (!lotties.length) return;

          var lottieReady = false;
          var pendingQueue = [];

          waitForLottie(function() {
            lottieReady = true;
            pendingQueue.forEach(function(el) { initLottie(el); });
            pendingQueue = [];
          });

          // ── Background prefetch: warm browser cache for ALL Lottie JSONs ──
          // After the page loader finishes (or after 8s), silently fetch every
          // unique Lottie URL so it’s in the HTTP cache when the drawer opens.
          function prefetchAllLottieJsons() {
            var urls = {};
            lotties.forEach(function(el) {
              var src = el.getAttribute('data-deferred-src');
              if (src && !urls[src]) urls[src] = true;
            });
            var urlList = Object.keys(urls);
            var idx = 0;
            // Fetch in small batches to avoid flooding the network
            function fetchBatch() {
              var batch = urlList.slice(idx, idx + 6);
              if (!batch.length) return;
              batch.forEach(function(url) {
                fetch(url, { priority: 'low' }).catch(function() {});
              });
              idx += 6;
              // Stagger batches by 200ms to stay gentle on bandwidth
              setTimeout(fetchBatch, 200);
            }
            fetchBatch();
          }

          // Start prefetch after loader is gone or after 8s (whichever comes first)
          var prefetchStarted = false;
          function startPrefetch() {
            if (prefetchStarted) return;
            prefetchStarted = true;
            prefetchAllLottieJsons();
          }
          // Watch for loader removal
          var loaderCheck = setInterval(function() {
            var loader = document.getElementById('siteLoader');
            if (!loader || loader.classList.contains('hidden') ||
                getComputedStyle(loader).display === 'none') {
              clearInterval(loaderCheck);
              // Small delay to let canvas settle, then start prefetching
              setTimeout(startPrefetch, 1000);
            }
          }, 500);
          // Fallback: start after 8s regardless
          setTimeout(startPrefetch, 8000);

          function isVisible(el) {
            if (!el) return false;
            var style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
          }

          function initLottie(el) {
            if (el._jcpLottieInit) return;
            var src = el.getAttribute('data-deferred-src');
            if (!src) return;

            // Skip if element is hidden (desktop Lottie on mobile or vice versa)
            if (!isVisible(el)) {
              el._jcpLottieSkipped = true;
              return;
            }

            el.setAttribute('data-src', src);
            el._jcpLottieInit = true;
            el._jcpLottieSkipped = false;

            if (!window.lottie) {
              pendingQueue.push(el);
              return;
            }

            try {
              var instance = window.lottie.loadAnimation({
                container: el,
                renderer: el.getAttribute('data-renderer') || 'svg',
                loop: el.getAttribute('data-loop') !== '0',
                autoplay: true,
                path: src
              });
              el._lottie = instance;
              el._jcpLottieInstance = instance;
            } catch(e) {
              el.setAttribute('data-autoplay', '1');
            }
          }

          // ── Eager drawer init: when drawer opens, init ALL Lotties immediately ──
          // Since JSONs are already in browser cache from prefetch, this is instant.
          function preloadDrawerLotties(drawerEl) {
            var allLotties = drawerEl.querySelectorAll('[data-animation-type="lottie"][data-deferred-src]');
            allLotties.forEach(function(l) {
              if (!l._jcpLottieInit) {
                if (lottieReady) initLottie(l);
                else pendingQueue.push(l);
              }
            });
          }

          // ── Swiper slide preloading ──
          function preloadSwiperSlide(swiperEl, direction) {
            if (!swiperEl || !swiperEl.swiper) return;
            var swiper = swiperEl.swiper;
            var targetIdx = direction === 'next' ? swiper.activeIndex + 1 : swiper.activeIndex - 1;
            if (targetIdx < 0 || targetIdx >= swiper.slides.length) return;
            var slide = swiper.slides[targetIdx];
            if (!slide) return;
            var slideLotties = slide.querySelectorAll('[data-animation-type="lottie"][data-deferred-src]');
            slideLotties.forEach(function(l) {
              if (!l._jcpLottieInit) {
                if (lottieReady) initLottie(l);
                else pendingQueue.push(l);
              }
            });
          }

          // IntersectionObserver: play/pause Lotties based on visibility
          var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
              var el = entry.target;
              if (entry.isIntersecting) {
                if (!el._jcpLottieInit) {
                  if (lottieReady) initLottie(el);
                  else pendingQueue.push(el);
                } else if (el._jcpLottieInstance && el._jcpLottieInstance.isPaused) {
                  el._jcpLottieInstance.play();
                }
              } else {
                if (el._jcpLottieInstance && !el._jcpLottieInstance.isPaused) {
                  el._jcpLottieInstance.pause();
                }
              }
            });
          }, { rootMargin: '400px 0px', threshold: 0 });

          lotties.forEach(function(el) { observer.observe(el); });

          // Watch for drawer/tab activation
          var drawerObserver = new MutationObserver(function(mutations) {
            mutations.forEach(function(m) {
              if (m.type === 'attributes' && m.attributeName === 'class') {
                var el = m.target;
                var isActive = el.classList.contains('w--tab-active') ||
                               el.classList.contains('is-active') ||
                               el.classList.contains('is-open');
                if (isActive) {
                  var drawer = el.closest('.model-drawer-wrap') || el.closest('.w-tabs') || el;
                  preloadDrawerLotties(drawer);

                  var activeLotties = el.querySelectorAll('[data-animation-type="lottie"]');
                  activeLotties.forEach(function(l) {
                    if (l._jcpLottieInstance && l._jcpLottieInstance.isPaused) {
                      l._jcpLottieInstance.play();
                    }
                  });
                }
              }
            });
          });

          var containers = document.querySelectorAll('.w-tab-pane, .model-drawer-wrap, [class*="drawer"]');
          containers.forEach(function(c) {
            drawerObserver.observe(c, { attributes: true, attributeFilter: ['class'] });
          });

          // ── Swiper navigation preloading ──
          function hookSwiperNav() {
            document.querySelectorAll('.swiper-button-next, .model-swiper-next, [class*="swiper"][class*="next"]').forEach(function(btn) {
              if (btn._jcpHooked) return;
              btn._jcpHooked = true;
              btn.addEventListener('click', function() {
                var swiperEl = btn.closest('.swiper, .model-swiper');
                preloadSwiperSlide(swiperEl, 'next');
              }, true);
            });
            document.querySelectorAll('.swiper-button-prev, .model-swiper-prev, [class*="swiper"][class*="prev"]').forEach(function(btn) {
              if (btn._jcpHooked) return;
              btn._jcpHooked = true;
              btn.addEventListener('click', function() {
                var swiperEl = btn.closest('.swiper, .model-swiper');
                preloadSwiperSlide(swiperEl, 'prev');
              }, true);
            });
          }
          setTimeout(hookSwiperNav, 1500);
          setTimeout(hookSwiperNav, 3000);
          setTimeout(hookSwiperNav, 6000);

          // Viewport resize: retry skipped Lotties
          var resizeTimer;
          window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
              lotties.forEach(function(el) {
                if (el._jcpLottieSkipped && !el._jcpLottieInit) {
                  if (lottieReady) initLottie(el);
                  else pendingQueue.push(el);
                }
              });
            }, 300);
          });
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

      // ── PERFORMANCE: Image lazy loading + CLS prevention ──
      (function lazyImages() {
        document.addEventListener('DOMContentLoaded', function() {
          document.querySelectorAll('img').forEach(function(img) {
            // Add width/height to prevent CLS (23 images missing dimensions)
            if (!img.hasAttribute('width') && !img.hasAttribute('height')) {
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                img.setAttribute('width', img.naturalWidth);
                img.setAttribute('height', img.naturalHeight);
              } else {
                img.addEventListener('load', function() {
                  if (!img.hasAttribute('width')) {
                    img.setAttribute('width', img.naturalWidth);
                    img.setAttribute('height', img.naturalHeight);
                  }
                }, { once: true });
              }
            }
            // Add loading="lazy" to below-fold images
            if (!img.hasAttribute('loading')) {
              var rect = img.getBoundingClientRect();
              if (rect.top > window.innerHeight) {
                img.loading = 'lazy';
                img.decoding = 'async';
              }
            }
          });
        });
      })();

      // ── PERFORMANCE: Preload hotspot close-up videos ──
      // jscanvas.js creates close-up videos with preload="none" and only
      // sets src when a hotspot is clicked. This causes a visible delay
      // while the video downloads. Fix: after the page loader finishes,
      // eagerly preload all 7 close-up video URLs so they're in the
      // browser HTTP cache when the user clicks a hotspot.
      (function preloadCloseUpVideos() {
        // jscanvas.js is an external script that hardcodes close-up video URLs.
        // We build the URLs dynamically here to prevent the server-side
        // html.replace() from corrupting them.
        var base1 = 'https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/webflow-team/jcp-editions/2026/';
        var base2 = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/';
        var closeUpUrls = [
          base1 + 'Payment_loop_1_(1)_(1).mp4',
          base2 + 'Loop_1.mp4',
          base2 + 'Loop_2.mp4',
          base2 + 'Loop_3_(1).mp4',
          base2 + 'Loop_4_(1).mp4',
          base2 + 'Loop_5_(1).mp4',
          base2 + 'Loop_6_(1).mp4'
        ];
        function doPreload() {
          closeUpUrls.forEach(function(url) {
            var link = document.createElement('link');
            link.rel = 'prefetch';
            link.as = 'video';
            link.href = url;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
          });
        }
        // Start after loader is gone (same pattern as Lottie prefetch)
        var started = false;
        function start() {
          if (started) return;
          started = true;
          doPreload();
        }
        var check = setInterval(function() {
          var loader = document.getElementById('siteLoader');
          if (!loader || loader.classList.contains('hidden') ||
              getComputedStyle(loader).display === 'none') {
            clearInterval(check);
            setTimeout(start, 500);
          }
        }, 500);
        setTimeout(start, 8000);
      })();

      // ── PERFORMANCE: Kill Lenis smooth scroll on mobile ──
      // Lenis conflicts with iOS Safari native momentum scroll, causing
      // janky/stuck scrolling in drawers. Disable it entirely on mobile.
      (function killLenisOnMobile() {
        if (window.innerWidth > 991) return;
        // Override Lenis constructor to return a no-op
        var origLenis = window.Lenis;
        Object.defineProperty(window, 'Lenis', {
          get: function() { return function() { this.destroy = function(){}; this.raf = function(){}; this.on = function(){}; }; },
          set: function() {},
          configurable: true
        });
        // Also kill any existing Lenis instance
        document.addEventListener('DOMContentLoaded', function() {
          if (window.__lenis) {
            try { window.__lenis.destroy(); } catch(e) {}
          }
          // Remove lenis classes that lock scrolling
          document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
          document.body.style.overflow = '';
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
        function checkLoaderGone() {
          var siteLoader = document.querySelector('.site-loader');
          if (!siteLoader || siteLoader.classList.contains('hidden') ||
              siteLoader.style.display === 'none' || siteLoader.style.opacity === '0' ||
              getComputedStyle(siteLoader).opacity === '0' ||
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

        // Safari-specific: force-hide the site loader after 12s if it's still visible.
        // On Safari, fullVideo.play() can fail silently, causing jscanvas.js bootstrap()
        // to hang on waitForMediaReady(fullVideo). The 8s timeout in waitForMediaReady
        // should fire, but if the Promise chain is broken, the loader stays forever.
        // This forces the loader to hide and the percentage to complete.
        setTimeout(function() {
          var siteLoader = document.querySelector('.site-loader');
          if (siteLoader && !siteLoader.classList.contains('hidden')) {
            // Force-hide the Webflow site loader
            siteLoader.classList.add('hidden');
            setTimeout(function() {
              if (siteLoader.parentNode) siteLoader.parentNode.removeChild(siteLoader);
            }, 500);
            // Stop the loader text cycle
            if (window._loaderCycle) window._loaderCycle.stop();
            targetPct = 100;
          }
        }, 12000);

        // Fallback: if after 20s still not done, complete anyway
        setTimeout(function() {
          if (!done) {
            targetPct = 100;
            clearInterval(pollInterval);
          }
        }, 20000);

        // Start animation loop
        requestAnimationFrame(animate);
      })();

      // ── GLOBAL TAP HANDLER for mobile static images ──
      // Uses the currently-active tab (w--current) at tap time instead of
      // a closure-captured pane reference, making it robust against autoplay.
      // Includes a 400ms cooldown to prevent double-firing from touchend+click.
      window._jcpTapCooldown = 0;
      window._jcpHandleTap = function(img, tapX) {
        // Cooldown: ignore taps within 400ms of last tap to prevent double-fire
        var now = Date.now();
        if (now - window._jcpTapCooldown < 400) return;
        window._jcpTapCooldown = now;

        var rect = img.getBoundingClientRect();
        var relX = tapX - rect.left;
        var isRight = relX > rect.width / 2;
        var slide = img.closest('.swiper-slide');
        if (!slide) return;
        var tabLinks = Array.from(slide.querySelectorAll('.w-tab-link'));
        // Find the currently active tab link
        var currentIdx = -1;
        tabLinks.forEach(function(link, i) {
          if (link.classList.contains('w--current')) currentIdx = i;
        });
        if (currentIdx < 0) return; // No active tab found
        if (isRight) {
          if (currentIdx < tabLinks.length - 1) {
            tabLinks[currentIdx + 1].click();
          } else {
            // Last tab → go to next sub-section
            if (window._jcpTapDebounce) return;
            window._jcpTapDebounce = true;
            setTimeout(function() { window._jcpTapDebounce = false; }, 800);
            var d = img.closest('.modal-wrapper');
            if (d) { var a = d.querySelector('.my-next'); if (a) a.click(); }
          }
        } else {
          if (currentIdx > 0) {
            tabLinks[currentIdx - 1].click();
          } else {
            // First tab → go to previous sub-section
            if (window._jcpTapDebounce) return;
            window._jcpTapDebounce = true;
            setTimeout(function() { window._jcpTapDebounce = false; }, 800);
            var d2 = img.closest('.modal-wrapper');
            if (d2) { var a2 = d2.querySelector('.my-prev'); if (a2) a2.click(); }
          }
        }
      };

      // ── JS-based layout fix: force text-top, image-bottom on mobile ──
      // Webflow's CSS at 479px uses display:grid + column-reverse which puts
      // image on top. We override via inline styles (always wins over CSS).
      window._jcpFixLayout = function() {
        if (window.innerWidth > 991) return;
        // For non-is-dif wrappers (API-First Tool, No-Code Tool):
        // Webflow uses display:grid + column-reverse which puts image on top.
        // CSS 'order' property works with BOTH grid and flex layouts.
        // Set order:1 on text, order:2 on image to force text-first regardless
        // of column-reverse or any other CSS ordering.
        var wrappers = document.querySelectorAll('#modelDrawerWrap .tabs-content_wrapper:not(.is-dif)');
        wrappers.forEach(function(w) {
          var textWrap = w.querySelector('.tab_text-wrap');
          var imgWrap = w.querySelector('.tab_img-wrapper');
          if (textWrap) textWrap.setAttribute('style', 'order: -1 !important;');
          if (imgWrap) imgWrap.setAttribute('style', 'order: 1 !important;');
        });
      };
      // Run on load and periodically to catch dynamically rendered content
      if (window.innerWidth <= 991) {
        setTimeout(window._jcpFixLayout, 500);
        setTimeout(window._jcpFixLayout, 1500);
        // Continuously re-apply every 2s in case Webflow JS resets styles
        setInterval(window._jcpFixLayout, 2000);
        setTimeout(window._jcpFixLayout, 3000);
        // Also run whenever a drawer opens
        var _layoutObsTarget = document.getElementById('modelDrawerWrap');
        if (_layoutObsTarget) {
          var _layoutObs = new MutationObserver(function() {
            setTimeout(window._jcpFixLayout, 100);
            setTimeout(window._jcpFixLayout, 500);
          });
          _layoutObs.observe(_layoutObsTarget, { childList: true, subtree: true, attributes: true });
        }
      }

      // ── STOREFRONT DRAWER: Inject static images on mobile ──
      // On mobile (<=991px), replace Lottie/video content in the Storefront drawer
      // (first .modal-wrapper in #modelDrawerWrap) with user-provided static PNGs.
      // Uses absolute URLs (window.location.origin + path) to avoid <base href> issue.
      (function injectStorefrontStaticImages() {
        if (window.innerWidth > 991) return; // Desktop: do nothing

        var imageMap = {
          'Building Blocks': '/manus-storage/Building_Blocks_7d354f86.png',
          'API-First Tool': '/manus-storage/API-First_Tool_2a5e679b.png',
          'No-Code Tool': '/manus-storage/No-Code_Tool_0cda568b.png',
          'Extensions & Themes': '/manus-storage/Extensions_&_Themes_ba699490.png',
          'Collection Management': '/manus-storage/Collection_Management_03f46c84.png',
          'UI error handling': '/manus-storage/UI_error_handling_938dfefa.png',
          'Launch Essentials': '/manus-storage/Launch_Essentials_35c1a293.png',
          'First Sale Toolkit': '/manus-storage/First_Sale_Toolkit_bbec1090.png',
          'Customer Support': '/manus-storage/Customer_Support_5de55e73.png',
          'Public newsroom': '/manus-storage/Public_newsroom_a692bf8b.png',
          'Launch site builder': '/manus-storage/Launch_site_builder_2791efd0.png',
          '360\u00b0customer profile view': '/manus-storage/360customer_profile_view_e6f38924.png',
          'Integrated wish-list': '/manus-storage/Integrated_wish-list_7ca4f85a.png',
          'Purchase tracking': '/manus-storage/Purchase_tracking_0b0f7d52.png'
        };

        function injectImages() {
          var drawerWrap = document.getElementById('modelDrawerWrap');
          if (!drawerWrap) return;
          var modals = drawerWrap.querySelectorAll('.modal-wrapper');
          if (!modals.length) return;
          var storefront = modals[0]; // First modal-wrapper = Storefront

          // Find all swiper-slides inside the Storefront drawer
          var swiperSlides = storefront.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            // Each slide has an .autoplay-tabs with .tabs-heading-txt and .w-tab-pane
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');

            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;

              var pane = panes[idx];
              if (!pane) return;

              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;

              // Skip if already injected
              if (imgWrapper.querySelector('.jcp-storefront-static-img')) return;

              var img = document.createElement('img');
              img.className = 'jcp-storefront-static-img';
              // CRITICAL: Use absolute URL to avoid <base href> resolving to Webflow
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }

        // Run after DOM is ready and after Webflow IX2 initializes
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() {
            setTimeout(injectImages, 1000);
            setTimeout(injectImages, 3000);
          });
        } else {
          setTimeout(injectImages, 1000);
          setTimeout(injectImages, 3000);
        }
        // Also watch for dynamic content changes
        var sfObserver = new MutationObserver(function() {
          setTimeout(injectImages, 500);
        });
        sfObserver.observe(document.body, { childList: true, subtree: true });
        
        // Hook into drawer open to inject images when drawer opens
        var drawerWrap = document.getElementById('modelDrawerWrap');
        if (drawerWrap) {
          var drawerObserver = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
              if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                if (mutation.target.classList.contains('is-open')) {
                  setTimeout(injectImages, 300);
                  // Reset swiper to first slide when drawer opens
                  setTimeout(function() {
                    var swiper = mutation.target.querySelector('.swiper.model-swiper');
                    if (swiper && swiper.swiper) {
                      swiper.swiper.slideTo(0, 0);
                    }
                  }, 100);
                }
              }
            });
          });
          var drawers = drawerWrap.querySelectorAll('.modal-wrapper');
          drawers.forEach(function(drawer) {
            drawerObserver.observe(drawer, { attributes: true, attributeFilter: ['class'] });
          });
        }
        
        // Add tap-to-advance handler for already-injected images
        function addTapHandlers() {
          if (window.innerWidth > 991) return;
          var images = document.querySelectorAll('.jcp-storefront-static-img');
          images.forEach(function(img) {
            if (img.hasListener) return;
            img.hasListener = true;
            img.style.cursor = 'pointer';
            img.addEventListener('touchend', function(e) {
              e.stopPropagation(); e.preventDefault();
              var touch = e.changedTouches[0];
              if (touch) window._jcpHandleTap(img, touch.clientX);
            });
            img.addEventListener('click', function(e) {
              e.stopPropagation(); e.preventDefault();
              window._jcpHandleTap(img, e.clientX);
            });
          });
        }
        setTimeout(addTapHandlers, 1500);
        setTimeout(addTapHandlers, 3500);
      })();

      // ── PAYMENTS DRAWER: Mobile static image injection ──
      // On mobile (<=991px), replace Lottie/video content in the Payments drawer
      // (data-model="payments") with user-provided static PNGs.
      (function injectPaymentsStaticImages() {
        if (window.innerWidth > 991) return; // Desktop: do nothing

        var imageMap = {
          'Payment Management': '/manus-storage/payments-payment-management_d71e4199.png',
          'Cross-Platform Wallet': '/manus-storage/payments-cross-platform-wallet_45e86b88.png',
          'Enterprise Workflows': '/manus-storage/payments-enterprise-workflows_d3af2008.png',
          'Indian Tax Dashboard': '/manus-storage/payments-indian-tax-dashboard_f6f9861a.png',
          'Invoice generation': '/manus-storage/payments-invoice-generation_0dd9e7a1.png',
          'Map settings': '/manus-storage/payments-map-settings_eda84c18.png',
          'Flexible fulfillment': '/manus-storage/payments-flexible-fulfillment_a464b3bb.png',
          'Real-time delivery': '/manus-storage/payments-real-time-delivery_908c84b3.png',
          'Payment Routing': '/manus-storage/payments-payment-routing_d02a3ce3.png',
          'Smart retry option': '/manus-storage/payments-smart-retry-option_f6c48747.png',
          'Transaction status': '/manus-storage/payments-transaction-status_1fbdf102.png',
          'Refunds': '/manus-storage/payments-refunds_088127a0.png',
          'India': '/manus-storage/payments-india_1f771b1f.png',
          'UAE': '/manus-storage/payments-uae_ffa0a6a7.png',
          'US': '/manus-storage/payments-us_5385d7aa.png',
          'Canada': '/manus-storage/payments-canada_8faa82e0.png',
          'UK': '/manus-storage/payments-uk_12774c86.png'
        };

        function injectImages() {
          var paymentsDrawer = document.querySelector('.modal-wrapper[data-model="payments"]');
          if (!paymentsDrawer) return;

          var swiperSlides = paymentsDrawer.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');

            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;

              var pane = panes[idx];
              if (!pane) return;

              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;

              if (imgWrapper.querySelector('.jcp-payments-static-img')) return;

              var img = document.createElement('img');
              img.className = 'jcp-payments-static-img';
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() {
            setTimeout(injectImages, 1000);
            setTimeout(injectImages, 3000);
          });
        } else {
          setTimeout(injectImages, 1000);
          setTimeout(injectImages, 3000);
        }
        var pmObserver = new MutationObserver(function() {
          setTimeout(injectImages, 500);
        });
        pmObserver.observe(document.body, { childList: true, subtree: true });
      })();

      // ── INTELLIGENCE DRAWER: Desktop background image for Real-Time Storytelling ──
      // On desktop (>991px), inject the store image as background behind the Lottie
      // animation in the Real-Time Storytelling tab of the Intelligence drawer.
      (function injectRTSBackground() {
        if (window.innerWidth <= 991) return; // Mobile: handled separately below

        // IMPORTANT: Use absolute URL with window.location.origin to avoid <base href>
        // resolving relative paths to Webflow instead of our proxy server.
        var bgUrl = window.location.origin + '/manus-storage/Screenshot2026-04-21at12.33.56PM_6ab04d8e.png';

        function inject() {
          var intDrawer = document.querySelector('.modal-wrapper[data-model="intelligence"]');
          if (!intDrawer) return;
          var firstSlide = intDrawer.querySelector('.model-swiper .swiper-slide');
          if (!firstSlide) return;
          var firstPane = firstSlide.querySelector('.w-tab-content .w-tab-pane');
          if (!firstPane) return;
          var imgWrapper = firstPane.querySelector('.tab_img-wrapper');
          if (!imgWrapper) return;
          // Already injected?
          if (imgWrapper.querySelector('.jcp-rts-bg')) return;
          var picture = imgWrapper.querySelector('picture');
          if (picture) {
            // Replace the picture's img src with our store image
            var img = picture.querySelector('img');
            if (img) {
              img.src = bgUrl;
              img.srcset = '';
            }
            var sources = picture.querySelectorAll('source');
            sources.forEach(function(s) { s.srcset = ''; });
            // Ensure picture fills the wrapper and sits behind Lottie (z-index 5)
            picture.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:2;';
            if (img) img.style.cssText = 'width:100%;height:100%;object-fit:cover;';
            picture.classList.add('jcp-rts-bg');
          }
          // Hide the jcp-center-graphic (analytics dashboard image) that sits on top at z-index 10
          var centerGraphic = imgWrapper.querySelector('.jcp-center-graphic');
          if (centerGraphic) centerGraphic.style.display = 'none';
        }

        // Run on load and watch for drawer open
        setTimeout(inject, 2000);
        var obs = new MutationObserver(function() { setTimeout(inject, 500); });
        obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      })();

      // ── INTELLIGENCE DRAWER: Mobile static image injection ──
      // On mobile (<=991px), replace Lottie/video content in the Intelligence drawer
      // (data-model="intelligence") with user-provided static PNGs.
      (function injectIntelligenceStaticImages() {
        if (window.innerWidth > 991) return; // Desktop: do nothing

        var imageMap = {
          'Real-Time Storytelling': '/manus-storage/intelligence-realtime-storytelling-mobile_702e359b.png',
          'KPI Tracking': '/manus-storage/intelligence-kpi-tracking_6b18ccfa.png',
          'JioFrames & JioStar': '/manus-storage/intelligence-jioframes-jiostar_07f39cf5.png',
          'Open Telecom Platform': '/manus-storage/intelligence-open-telecom-platform_20eaf7d2.png',
          'AI customer support': '/manus-storage/intelligence-ai-customer-support_ab5f18fe.png',
          'AI alignment': '/manus-storage/intelligence-ai-alignment_30d912c8.png',
          'AI + Green-Energy DCs': '/manus-storage/intelligence-ai-green-energy-dcs_4a94ab2d.png',
          'Cloud Deployment': '/manus-storage/pasted_file_3liXl3_image_8ac7455b.png',
          'Catalog Performance': '/manus-storage/pasted_file_9Wqg8c_image_07b3568a.png'
        };

        function injectImages() {
          var intelDrawer = document.querySelector('.modal-wrapper[data-model="intelligence"]');
          if (!intelDrawer) return;

          var swiperSlides = intelDrawer.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');

            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;

              var pane = panes[idx];
              if (!pane) return;

              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;

              if (imgWrapper.querySelector('.jcp-intelligence-static-img')) return;

              var img = document.createElement('img');
              img.className = 'jcp-intelligence-static-img';
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() {
            setTimeout(injectImages, 1000);
            setTimeout(injectImages, 3000);
          });
        } else {
          setTimeout(injectImages, 1000);
          setTimeout(injectImages, 3000);
        }
        var intObserver = new MutationObserver(function() {
          setTimeout(injectImages, 500);
        });
        intObserver.observe(document.body, { childList: true, subtree: true });
      })();

      // ── ENGAGEMENT DRAWER: Mobile static image injection ──
      (function injectEngagementStaticImages() {
        if (window.innerWidth > 991) return;
        var imageMap = {
          'Real-time Virtual Try-On': '/manus-storage/engagement-real-time-virtual-try-on_ea1554f6.png',
          'AI skin analysis': '/manus-storage/engagement-ai-skin-analysis_b393f337.png',
          'AI Image Generator': '/manus-storage/engagement-ai-image-generator_63692e65.png',
          'Motion & Video Generation': '/manus-storage/engagement-motion-video-generation_d42deaeb.png',
          'Press & Studio': '/manus-storage/engagement-press-studio_e486d24f.png',
          'SaleAssist \u2014 Reels': '/manus-storage/engagement-saleassist-reels_c29befdf.png'
        };
        function injectImages() {
          var drawer = document.querySelector('.modal-wrapper[data-model="engagement"]');
          if (!drawer) return;
          var swiperSlides = drawer.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');
            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;
              var pane = panes[idx];
              if (!pane) return;
              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;
              if (imgWrapper.querySelector('.jcp-engagement-static-img')) return;
              var img = document.createElement('img');
              img.className = 'jcp-engagement-static-img';
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); });
        } else { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); }
        var obs = new MutationObserver(function() { setTimeout(injectImages, 500); });
        obs.observe(document.body, { childList: true, subtree: true });
      })();

      // ── BUILD DRAWER: Mobile static image injection ──
      (function injectBuildStaticImages() {
        if (window.innerWidth > 991) return;
        var imageMap = {
          'Tracking & Timeline': '/manus-storage/build-tracking-timeline_2bc9cb60.png',
          'Hub & Version Control': '/manus-storage/build-hub-version-control_6ee09654.png',
          'Visual canvas interface': '/manus-storage/build-visual-canvas-interface_83c0e728.png',
          'Summarised run history': '/manus-storage/build-summarised-run-history_adda10ae.png',
          'Boltic': '/manus-storage/build-boltic_ecce2ef1.png',
          'GLAM AR': '/manus-storage/build-glam-ar_f82cdbe2.png',
          'Glam AR': '/manus-storage/build-glam-ar_f82cdbe2.png',
          'Self-serve integration': '/manus-storage/build-self-serve-integration_0b957a41.png',
          'Partner onboarding': '/manus-storage/build-partner-onboarding_fdab52dc.png',
          'Revenue sharing': '/manus-storage/build-revenue-sharing_1bd0a706.png'
        };
        function injectImages() {
          var drawer = document.querySelector('.modal-wrapper[data-model="build"]');
          if (!drawer) return;
          var swiperSlides = drawer.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');
            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;
              var pane = panes[idx];
              if (!pane) return;
              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;
              if (imgWrapper.querySelector('.jcp-build-static-img')) return;
              var img = document.createElement('img');
              img.className = 'jcp-build-static-img';
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); });
        } else { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); }
        var obs = new MutationObserver(function() { setTimeout(injectImages, 500); });
        obs.observe(document.body, { childList: true, subtree: true });
      })();

      // ── SECURITY DRAWER: Mobile static image injection ──
      (function injectSecurityStaticImages() {
        if (window.innerWidth > 991) return;
        var imageMap = {
          'Data Protection': '/manus-storage/security-data-protection_4047c702.png',
          'Threat Prevention': '/manus-storage/security-threat-prevention_ead23e2f.png',
          'Disaster Recovery': '/manus-storage/security-disaster-recovery_eef87784.png',
          'Governance Framework': '/manus-storage/security-governance-framework_9dfaa113.png'
        };
        function injectImages() {
          var drawer = document.querySelector('.modal-wrapper[data-model="security"]');
          if (!drawer) return;
          var swiperSlides = drawer.querySelectorAll('.swiper.model-swiper .swiper-slide');
          swiperSlides.forEach(function(slide) {
            var headings = slide.querySelectorAll('.tabs-heading-txt');
            var panes = slide.querySelectorAll('.w-tab-content > .w-tab-pane');
            headings.forEach(function(heading, idx) {
              var headingText = heading.textContent.trim();
              var cdnPath = imageMap[headingText];
              if (!cdnPath) return;
              var pane = panes[idx];
              if (!pane) return;
              var imgWrapper = pane.querySelector('.tab_img-wrapper');
              if (!imgWrapper) return;
              if (imgWrapper.querySelector('.jcp-security-static-img')) return;
              var img = document.createElement('img');
              img.className = 'jcp-security-static-img';
              img.src = window.location.origin + cdnPath;
              img.alt = headingText;
              img.loading = 'lazy';
              // Add tap-to-advance on mobile
              if (window.innerWidth <= 991) {
                img.style.cursor = 'pointer';
                img.addEventListener('touchend', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  var touch = e.changedTouches[0];
                  if (touch) window._jcpHandleTap(img, touch.clientX);
                });
                img.addEventListener('click', function(e) {
                  e.stopPropagation(); e.preventDefault();
                  window._jcpHandleTap(img, e.clientX);
                });
              }
              imgWrapper.appendChild(img);
            });
          });
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', function() { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); });
        } else { setTimeout(injectImages, 1000); setTimeout(injectImages, 3000); }
        var obs = new MutationObserver(function() { setTimeout(injectImages, 500); });
        obs.observe(document.body, { childList: true, subtree: true });
      })();

      // ── FIX: Drawer close behavior ──
      // Desktop: Stay on close-up page when drawer closes. User can watch the video
      // and click the bounding box to reopen the drawer. "← BACK TO OVERVIEW" button
      // still available to zoom out manually.
      // Mobile: Keep old behavior — zoom out to overview on drawer close.
      (function fixDrawerClose() {
        var drawerWrap = document.querySelector('.model-drawer-wrap') || document.getElementById('modelDrawerWrap');
        if (!drawerWrap) {
          setTimeout(fixDrawerClose, 1000);
          return;
        }
        var wasOpen = false;
        var triggering = false;
        var isDesktop = window.innerWidth > 991;

        var observer = new MutationObserver(function() {
          if (triggering) return;
          var isOpen = drawerWrap.classList.contains('is-open');
          // Toggle body class to hide/show hudNav via CSS
          if (isOpen) {
            document.body.classList.add('jcp-drawer-open');
          } else {
            document.body.classList.remove('jcp-drawer-open');
          }
          if (wasOpen && !isOpen) {
            if (isDesktop) {
              // DESKTOP: Stay on close-up page, reset progress bar so
              // clicking the bounding box area reopens the drawer.
              // Show the backBtn, zoomFrame, zoomLabel etc. so user sees the close-up UI
              var zoomProgress = document.querySelector('.zoom-progress');
              var zoomFrame = document.querySelector('.zoom-frame');
              var zoomLabel = document.querySelector('.zoom-label');
              var backBtn = document.getElementById('backBtn');
              var camIndicator = document.querySelector('.cam-indicator');
              var timestampEl = document.querySelector('.timestamp');
              // Keep these visible so user sees the close-up UI
              if (backBtn) backBtn.classList.add('visible');
              if (zoomFrame) zoomFrame.classList.add('visible');
              if (zoomLabel) zoomLabel.classList.add('visible');
              if (camIndicator) camIndicator.classList.add('visible');
              if (timestampEl) timestampEl.classList.add('visible');
              // Show the progress bar and make the bounding box area clickable
              if (zoomProgress) zoomProgress.classList.add('visible');
              // Make the zoom-frame (bounding box) clickable to reopen drawer
              if (zoomFrame && !zoomFrame._jcpClickable) {
                zoomFrame._jcpClickable = true;
                zoomFrame.style.cursor = 'pointer';
                zoomFrame.style.pointerEvents = 'auto';
                zoomFrame.addEventListener('click', function(e) {
                  e.stopPropagation();
                  // Find which drawer section was active and reopen it
                  // We look at the highlighted nav link to determine the section
                  var hudNav = document.querySelector('.hud-nav');
                  var highlighted = hudNav ? hudNav.querySelector('a.highlighted') : null;
                  var section = '';
                  if (highlighted) {
                    section = highlighted.dataset.section || highlighted.textContent.trim().toLowerCase();
                  }
                  // Directly call showDrawer if available, otherwise click the nav link
                  if (section) {
                    // Re-show the drawer by toggling classes
                    drawerWrap.classList.remove('is-closing');
                    drawerWrap.classList.add('is-open');
                    // Find and activate the correct panel
                    var panels = drawerWrap.querySelectorAll('.modal-wrapper');
                    panels.forEach(function(p) {
                      var k = (p.getAttribute('data-model') || '').trim();
                      p.classList.toggle('is-active', k === section);
                    });
                    requestAnimationFrame(function() {
                      drawerWrap.classList.add('is-visible');
                      drawerWrap.setAttribute('aria-hidden', 'false');
                    });
                  }
                });
              }
            } else {
              // MOBILE: Zoom out to overview (old behavior)
              triggering = true;
              var backBtn = document.getElementById('backBtn');
              if (backBtn) {
                backBtn.click();
              }
              setTimeout(function() { triggering = false; }, 3000);
            }
          }
          wasOpen = isOpen;
        });
        observer.observe(drawerWrap, { attributes: true, attributeFilter: ['class'] });
      })();

      // ── FIX: Reposition "DRAG TO EXPLORE" pill to top on mobile ──
      // Strategy: CSS OVERLAY approach.
      // 1. Hide the original canvas-drawn pill by making its draws invisible
      // 2. Create a styled HTML pill element positioned at the top center
      // This gives us full control over centering, sizing, and styling.
      (function fixDragHintPosition() {
        if (window.innerWidth >= 992) return; // Desktop: leave at bottom

        // Create the CSS overlay pill
        var pill = document.createElement('div');
        pill.id = 'jcp-drag-hint';
        pill.innerHTML = '\u25C2 &nbsp;DRAG TO EXPLORE&nbsp; \u25B8';
        pill.style.cssText = 'position:fixed;top:70px;left:50%;transform:translateX(-50%);' +
          'background:rgba(30,30,30,0.75);color:rgba(255,255,255,0.85);' +
          'font-family:"Space Mono",monospace;font-size:10px;letter-spacing:2px;' +
          'padding:6px 16px;border-radius:20px;z-index:9999;pointer-events:none;' +
          'backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
          'border:1px solid rgba(255,255,255,0.15);white-space:nowrap;' +
          'display:none;text-align:center;';

        // Show the pill once the canvas is loaded
        function showPill() {
          var canvas = document.getElementById('mainCanvas');
          if (!canvas) return false;
          // Only show after loading is done (canvas has content)
          if (canvas.width < 100) return false;
          document.body.appendChild(pill);
          pill.style.display = 'block';
          return true;
        }

        // Hide the original canvas pill by making its draws transparent
        function patchCanvas() {
          var canvas = document.getElementById('mainCanvas');
          if (!canvas) return false;
          var ctx = canvas.getContext('2d');
          if (!ctx) return false;
          if (ctx._dragHintPatched) return true;
          ctx._dragHintPatched = true;

          var origFillText = ctx.fillText.bind(ctx);
          var origRoundRect = ctx.roundRect ? ctx.roundRect.bind(ctx) : null;
          var origFill = ctx.fill.bind(ctx);
          var origSave = ctx.save.bind(ctx);
          var origRestore = ctx.restore.bind(ctx);

          var pillY = -1;
          var pillH = -1;
          var hidePill = false;
          var origAlpha = 1;

          if (origRoundRect) {
            ctx.roundRect = function(x, y, w, h, r) {
              // Once we know pill Y, hide matching roundRects
              if (pillY > 0 && Math.abs(y - pillY) < 5 && Math.abs(h - pillH) < 5) {
                hidePill = true;
                origAlpha = ctx.globalAlpha;
                ctx.globalAlpha = 0;
                return origRoundRect(x, y, w, h, r);
              }
              if (hidePill) {
                ctx.globalAlpha = origAlpha;
                hidePill = false;
              }
              return origRoundRect(x, y, w, h, r);
            };
          }

          ctx.fillText = function(text, x, y) {
            var str = typeof text === 'string' ? text : '';

            // Detect DRAG TO EXPLORE to learn pill position
            if (str.indexOf('DRAG') !== -1 && str.indexOf('EXPLORE') !== -1 && y > canvas.height * 0.3) {
              if (pillY < 0) {
                pillY = y - 18; // approximate roundRect Y from text Y
                pillH = 36;
              }
              // Hide original text
              return; // don't draw
            }

            // Hide arrow chars near pill Y
            if (pillY > 0 && (str === '\u25C2' || str === '\u25B8') && Math.abs(y - (pillY + 18)) < 10) {
              return; // don't draw
            }

            return origFillText(text, x, y);
          };

          return true;
        }

        // Try immediately, then retry
        function trySetup() {
          var canvasOk = patchCanvas();
          var pillOk = showPill();
          return canvasOk && pillOk;
        }

        if (!trySetup()) {
          var attempts = 0;
          var retryInterval = setInterval(function() {
            attempts++;
            if (trySetup() || attempts > 20) {
              clearInterval(retryInterval);
            }
          }, 500);
        }

        // Watch for canvas recreation
        var observer = new MutationObserver(function(mutations) {
          mutations.forEach(function(m) {
            m.addedNodes.forEach(function(node) {
              if (node.id === 'mainCanvas' || (node.querySelector && node.querySelector('#mainCanvas'))) {
                setTimeout(trySetup, 100);
              }
            });
          });
        });
        observer.observe(document.body, { childList: true, subtree: true });
      })();

      // ── GLOBAL SWIPE FLAG ──
      // When true, the mobile swipe carousel is actively being used.
      // AutoAdvance and Webflow autoplay should be suppressed.
      window._jcpSwipeActive = false;

      // AUTO-ADVANCE SUB-SECTIONS: When autoplay wraps from last tab
      // back to first tab, click .my-next to go to the next sub-section.
      // Resets drawer to slide 0 on every open.
      //
      // KEY FIXES:
      // 1. Only the ACTIVE swiper slide's observer can trigger advance
      // 2. Global lock prevents double-advance
      // 3. Reset happens on EVERY drawer open (not just first time)
      // 4. Multiple reset attempts to fight Webflow re-initialization
      (function setupAutoAdvance() {
        var _wiredDrawers = new Set();
        // Per-drawer lock instead of global lock
        var _advanceLocks = {};

        // Aggressively reset drawer to slide 0 with multiple attempts
        function resetDrawer(drawer) {
          var key = drawer.getAttribute('data-model') || 'unknown';
          _advanceLocks[key] = false;
          function doReset() {
            var swiperEl = drawer.querySelector('.model-swiper');
            if (swiperEl && swiperEl.swiper && swiperEl.swiper.activeIndex !== 0) {
              swiperEl.swiper.slideTo(0, 0);
            }
            // Reset all tab widgets to first tab
            var tabMenus = drawer.querySelectorAll('.w-tab-menu');
            tabMenus.forEach(function(menu) {
              var firstLink = menu.querySelector('.w-tab-link');
              if (firstLink && !firstLink.classList.contains('w--current')) {
                firstLink.click();
              }
            });
          }
          // Multiple attempts: Webflow may re-initialize after our reset
          doReset();
          setTimeout(doReset, 300);
          setTimeout(doReset, 800);
          setTimeout(doReset, 1500);
        }

        function getCurrentTabIndex(menu) {
          var links = menu.querySelectorAll('.w-tab-link');
          for (var i = 0; i < links.length; i++) {
            if (links[i].classList.contains('w--current')) return i;
          }
          return -1;
        }

        function wire(drawer) {
          var key = drawer.getAttribute('data-model') || 'unknown';
          if (_wiredDrawers.has(key)) return;

          var slides = drawer.querySelectorAll('.model-swiper .swiper-slide');
          if (slides.length === 0) slides = drawer.querySelectorAll('.swiper-slide');

          // Don't mark as wired if no slides found — allow retry
          if (slides.length === 0) {
            console.log('[AutoAdvance] No slides found for ' + key + ', will retry');
            return;
          }

          var wiredCount = 0;
          slides.forEach(function(slide, slideIdx) {
            var menu = slide.querySelector('.w-tab-menu');
            if (!menu) return;
            var tabLinks = menu.querySelectorAll('.w-tab-link');
            if (tabLinks.length < 2) return;

            wiredCount++;
            var totalTabs = tabLinks.length;
            var lastTabIdx = totalTabs - 1;
            var prevIdx = getCurrentTabIndex(menu);

            var obs = new MutationObserver(function() {
              // CRITICAL: Only the ACTIVE swiper slide can trigger advance
              if (!slide.classList.contains('swiper-slide-active')) {
                prevIdx = getCurrentTabIndex(menu);
                return;
              }

              // SWIPE GUARD: Skip auto-advance when user is swiping
              if (window._jcpSwipeActive) {
                prevIdx = getCurrentTabIndex(menu);
                return;
              }

              if (_advanceLocks[key]) return;

              var currIdx = getCurrentTabIndex(menu);
              if (currIdx === -1 || currIdx === prevIdx) return;

              // Detect wrap: last tab → first tab
              if (prevIdx === lastTabIdx && currIdx === 0) {
                _advanceLocks[key] = true;
                var swiperEl = drawer.querySelector('.model-swiper');
                var swiper = swiperEl ? swiperEl.swiper : null;
                var isLastSlide = swiper ? (swiper.activeIndex >= swiper.slides.length - 1) : true;
                var nextBtn = drawer.querySelector('.my-next');
                var btnDisabled = nextBtn && nextBtn.classList.contains('swiper-button-disabled');

                if (!isLastSlide && nextBtn && !btnDisabled) {
                  // Use swiper API directly instead of clicking button
                  setTimeout(function() {
                    if (swiper) {
                      swiper.slideNext();
                    } else if (nextBtn) {
                      nextBtn.click();
                    }
                    setTimeout(function() { _advanceLocks[key] = false; }, 1200);
                  }, 400);
                } else {
                  _advanceLocks[key] = false;
                }
              }
              prevIdx = currIdx;
            });

            tabLinks.forEach(function(link) {
              obs.observe(link, { attributes: true, attributeFilter: ['class'] });
            });
          });

          // Only mark as wired if we actually wired at least one slide
          if (wiredCount > 0) {
            _wiredDrawers.add(key);
            console.log('[AutoAdvance] Wired ' + key + ' with ' + wiredCount + ' slides');
          } else {
            console.log('[AutoAdvance] No tab menus found in ' + key + ', will retry');
          }
        }

        // Wire up when drawers open
        var wrap = document.getElementById('modelDrawerWrap');
        if (!wrap) {
          setTimeout(setupAutoAdvance, 1000);
          return;
        }

        var drawers = wrap.querySelectorAll('.modal-wrapper');

        // Watch each drawer for is-active class changes
        drawers.forEach(function(d) {
          new MutationObserver(function() {
            if (d.classList.contains('is-active')) {
              // ALWAYS reset on open, even if already wired
              setTimeout(function() { resetDrawer(d); }, 200);
              // Try wiring immediately, and retry after delays for lazy-loaded content
              wire(d);
              setTimeout(function() { wire(d); }, 500);
              setTimeout(function() { wire(d); }, 1500);
              setTimeout(function() { wire(d); }, 3000);
            }
          }).observe(d, { attributes: true, attributeFilter: ['class'] });
          // Handle already-active drawers
          if (d.classList.contains('is-active')) {
            setTimeout(function() { resetDrawer(d); }, 200);
            wire(d);
          }
        });

        // Backup: watch the wrap itself for is-open
        new MutationObserver(function() {
          if (wrap.classList.contains('is-open')) {
            var active = wrap.querySelector('.modal-wrapper.is-active');
            if (active) {
              setTimeout(function() { resetDrawer(active); }, 200);
              wire(active);
            }
          }
        }).observe(wrap, { attributes: true, attributeFilter: ['class'] });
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

      // ── MOBILE SWIPE CAROUSEL: card-track translateX carousel ──
      // On mobile (<=768px), converts each .autoplay-tabs into a horizontal
      // carousel: .w-tab-content = container+track (overflow:hidden, display:flex),
      // .w-tab-pane = cards (width:100%, flex-shrink:0).
      // translateX on the track = -(currentIndex * containerWidth) + dragDeltaX.
      // containerWidth is recalculated via getBoundingClientRect() on every swipe start.
      (function setupMobileSwipe() {
        if (window.innerWidth > 768) return;

        var SNAP_THRESHOLD = 0.20; // 20% of container width
        var ANIM_DURATION = 350; // ms
        var SNAP_EASING = 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        // Per-section state: sectionIndices[slideIdx] = currentCardIndex
        var sectionIndices = {};

        // Touch state
        var _startX = 0;
        var _startY = 0;
        var _currentX = 0;
        var _isDragging = false;
        var _directionLocked = false;
        var _isHorizontal = false;
        var _activeTabContent = null; // the .w-tab-content (track) being swiped
        var _activeSlideIdx = -1;
        var _containerWidth = 0; // recalculated via getBoundingClientRect on every swipe start
        var _cardCount = 0;
        var _animating = false;
        var _pendingCleanup = false; // blocks new touchstarts during cleanup
        var _sectionNavInProgress = false; // blocks during goNextSection/goPrevSection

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

        // Helper: get the slide index within the swiper
        function getSlideIndex(swiperEl) {
          if (swiperEl && swiperEl.swiper) return swiperEl.swiper.activeIndex;
          return -1;
        }

        // Helper: get the active swiper slide element
        function getActiveSlide(swiperEl) {
          return swiperEl ? swiperEl.querySelector('.swiper-slide-active') : null;
        }

        // Activate carousel mode on a .autoplay-tabs element
        function activateCarousel(tabsEl, slideIdx) {
          if (!tabsEl) { console.log('[SWIPE-DEBUG] activateCarousel: tabsEl is null'); return; }
          tabsEl.classList.add('jcp-carousel-active');
          var tabContent = tabsEl.querySelector('.w-tab-content');
          if (!tabContent) { console.log('[SWIPE-DEBUG] activateCarousel: no .w-tab-content found'); return; }

          var panes = tabContent.querySelectorAll(':scope > .w-tab-pane');
          var count = panes.length;
          if (count < 2) { console.log('[SWIPE-DEBUG] activateCarousel: only ' + count + ' pane(s), skipping'); return; }

          // Initialize section index if not set
          if (sectionIndices[slideIdx] === undefined) {
            var activeIdx = 0;
            for (var i = 0; i < panes.length; i++) {
              if (panes[i].classList.contains('w--tab-active')) {
                activeIdx = i;
                break;
              }
            }
            sectionIndices[slideIdx] = activeIdx;
            console.log('[SWIPE-DEBUG] activateCarousel: initialized sectionIndices[' + slideIdx + '] = ' + activeIdx);
          }

          // Get accurate container width via getBoundingClientRect
          var containerW = tabContent.getBoundingClientRect().width;
          var idx = sectionIndices[slideIdx];
          tabContent.style.transition = 'none';
          tabContent.style.transform = 'translateX(' + (-(idx * containerW)) + 'px)';

          // Log pane details for debugging black screen
          console.log('[SWIPE-DEBUG] activateCarousel: slideIdx=' + slideIdx + ', idx=' + idx + ', containerW=' + containerW.toFixed(1) + ', paneCount=' + count);
          for (var p = 0; p < panes.length; p++) {
            var pane = panes[p];
            var paneRect = pane.getBoundingClientRect();
            var children = pane.children;
            var firstChild = children.length > 0 ? children[0] : null;
            var hasImages = pane.querySelectorAll('img').length;
            var hasLottie = pane.querySelectorAll('lottie-player, [data-w-id]').length;
            var computedDisplay = window.getComputedStyle(pane).display;
            var computedVisibility = window.getComputedStyle(pane).visibility;
            var computedOpacity = window.getComputedStyle(pane).opacity;
            console.log('[SWIPE-DEBUG]   pane[' + p + ']: ' + paneRect.width.toFixed(0) + 'x' + paneRect.height.toFixed(0) + ', display=' + computedDisplay + ', visibility=' + computedVisibility + ', opacity=' + computedOpacity + ', children=' + children.length + ', imgs=' + hasImages + ', lottie=' + hasLottie + ', firstChild=' + (firstChild ? firstChild.tagName + '.' + (firstChild.className || '').substring(0,40) : 'none') + ', classes=' + pane.className.substring(0,60));
          }

          // Sync the w--current class on tab links
          syncTabLinks(tabsEl, idx);

          // ── CRITICAL: Initialize Lotties and videos in all panes ──
          // When carousel activates, all panes become display:block via CSS.
          // But Lotties in inactive panes were skipped by initLottie() because
          // they were display:none when the drawer opened. Now they're visible,
          // so we need to initialize them.
          for (var q = 0; q < panes.length; q++) {
            var paneEl = panes[q];
            // Initialize skipped Lotties
            var lotties = paneEl.querySelectorAll('[data-animation-type="lottie"][data-deferred-src]');
            lotties.forEach(function(l) {
              if (!l._jcpLottieInit) {
                // The element is now visible because of jcp-carousel-active CSS
                // Force-clear the skipped flag and try init
                l._jcpLottieSkipped = false;
                if (window.lottie) {
                  var src = l.getAttribute('data-deferred-src');
                  if (src) {
                    l.setAttribute('data-src', src);
                    l._jcpLottieInit = true;
                    try {
                      var inst = window.lottie.loadAnimation({
                        container: l,
                        renderer: l.getAttribute('data-renderer') || 'svg',
                        loop: l.getAttribute('data-loop') !== '0',
                        autoplay: true,
                        path: src
                      });
                      l._lottie = inst;
                      l._jcpLottieInstance = inst;
                      console.log('[SWIPE-DEBUG] activateCarousel: initialized Lottie in pane[' + q + '], src=' + src.substring(src.lastIndexOf('/') + 1));
                    } catch(e) {
                      l.setAttribute('data-autoplay', '1');
                    }
                  }
                }
              } else if (l._jcpLottieInstance && l._jcpLottieInstance.isPaused) {
                // Already initialized but paused — resume it
                l._jcpLottieInstance.play();
                console.log('[SWIPE-DEBUG] activateCarousel: resumed paused Lottie in pane[' + q + ']');
              }
            });

            // Play paused videos in all panes
            var videos = paneEl.querySelectorAll('video');
            videos.forEach(function(v) {
              if (v.paused && (v.hasAttribute('autoplay') || v.autoplay)) {
                v.play().catch(function() {});
              }
              // Also load lazy videos
              if (v.hasAttribute('data-lazy-src')) {
                v.src = v.getAttribute('data-lazy-src');
                v.removeAttribute('data-lazy-src');
                v.load();
                v.play().catch(function() {});
              }
            });
          }
        }

        // Deactivate carousel mode
        function deactivateCarousel(tabsEl) {
          if (!tabsEl) return;
          console.log('[SWIPE-DEBUG] deactivateCarousel: removing jcp-carousel-active');

          // Before removing carousel class, sync Webflow classes to match
          // the current carousel position so Webflow picks up where we left off
          var swiperEl = findActiveSwiper();
          var slideIdx = swiperEl ? getSlideIndex(swiperEl) : 0;
          var currentIdx = sectionIndices[slideIdx] || 0;

          // Remove carousel class FIRST so syncTabLinks does the full Webflow sync
          tabsEl.classList.remove('jcp-carousel-active');

          // Now do the full Webflow class handoff
          syncTabLinks(tabsEl, currentIdx);

          // Reset dot opacity styles
          var tabMenu = tabsEl.querySelector('.w-tab-menu');
          if (tabMenu) {
            var links = tabMenu.querySelectorAll('.w-tab-link');
            for (var i = 0; i < links.length; i++) {
              links[i].style.opacity = '';
              links[i].removeAttribute('data-jcp-active');
            }
          }

          var tabContent = tabsEl.querySelector('.w-tab-content');
          if (tabContent) {
            tabContent.style.transform = '';
            tabContent.style.transition = '';
          }
        }

        // Sync the w--current class on tab links and w--tab-active on panes
        // IMPORTANT: When carousel is active, we do NOT touch Webflow classes
        // to prevent Webflow's internal JS from fighting our translateX.
        // We only update classes when deactivating the carousel (for Webflow handoff).
        function syncTabLinks(tabsEl, idx) {
          if (!tabsEl) return;
          console.log('[SWIPE-DEBUG] syncTabLinks: setting active idx=' + idx);

          // When carousel is active, do NOT change Webflow classes.
          // Changing w--current / w--tab-active triggers Webflow's tram engine
          // which fights our translateX positioning and causes the jerk.
          // Only update the visual dot indicators (via a data attribute).
          if (tabsEl.classList.contains('jcp-carousel-active')) {
            // Update dot indicators only (visual feedback without triggering Webflow)
            var tabMenu = tabsEl.querySelector('.w-tab-menu');
            if (tabMenu) {
              var links = tabMenu.querySelectorAll('.w-tab-link');
              for (var i = 0; i < links.length; i++) {
                if (i === idx) {
                  links[i].setAttribute('data-jcp-active', 'true');
                  links[i].style.opacity = '1';
                } else {
                  links[i].removeAttribute('data-jcp-active');
                  links[i].style.opacity = '0.4';
                }
              }
            }
            console.log('[SWIPE-DEBUG] syncTabLinks: carousel active, skipped Webflow class changes');
            return;
          }

          // Carousel NOT active: do the full Webflow class sync (for handoff)
          var tabMenu = tabsEl.querySelector('.w-tab-menu');
          if (!tabMenu) return;
          var links = tabMenu.querySelectorAll('.w-tab-link');
          for (var i = 0; i < links.length; i++) {
            if (i === idx) {
              links[i].classList.add('w--current');
              links[i].setAttribute('aria-selected', 'true');
            } else {
              links[i].classList.remove('w--current');
              links[i].setAttribute('aria-selected', 'false');
            }
          }
          // Also sync pane active class
          var tabContent = tabsEl.querySelector('.w-tab-content');
          if (tabContent) {
            var panes = tabContent.querySelectorAll(':scope > .w-tab-pane');
            for (var j = 0; j < panes.length; j++) {
              if (j === idx) {
                panes[j].classList.add('w--tab-active');
              } else {
                panes[j].classList.remove('w--tab-active');
              }
            }
          }
        }

        // Snap to a specific card index with animation
        function snapTo(tabContent, idx, slideIdx, totalCards) {
          if (!tabContent) { console.log('[SWIPE-DEBUG] snapTo: tabContent is null'); return; }
          _animating = true;
          sectionIndices[slideIdx] = idx;
          // Recalculate width for accurate snap
          var containerW = tabContent.getBoundingClientRect().width;
          var translateVal = -(idx * containerW);
          tabContent.style.transition = SNAP_EASING;
          tabContent.style.transform = 'translateX(' + translateVal + 'px)';
          console.log('[SWIPE-DEBUG] snapTo: idx=' + idx + ', slideIdx=' + slideIdx + ', containerW=' + containerW.toFixed(1) + ', translateX=' + translateVal.toFixed(1) + ', totalCards=' + totalCards);

          // Sync tab links
          var tabsEl = tabContent.closest('.autoplay-tabs');
          syncTabLinks(tabsEl, idx);

          // Clear transition after animation completes
          setTimeout(function() {
            if (tabContent) tabContent.style.transition = 'none';
            _animating = false;
            console.log('[SWIPE-DEBUG] snapTo: animation complete, _animating=false');
          }, ANIM_DURATION + 50);
        }

        // Navigate to next sub-section
        function goNextSection() {
          var drawerWrap = document.getElementById('modelDrawerWrap');
          if (!drawerWrap) return;
          var activeDrawer = drawerWrap.querySelector('.modal-wrapper.is-active');
          if (!activeDrawer) return;
          var nextBtn = activeDrawer.querySelector('.my-next');
          if (nextBtn && !nextBtn.classList.contains('swiper-button-disabled')) {
            console.log('[SWIPE-DEBUG] goNextSection: clicking .my-next');
            nextBtn.click();
          } else {
            console.log('[SWIPE-DEBUG] goNextSection: .my-next not found or disabled');
          }
        }

        // Navigate to previous sub-section
        function goPrevSection() {
          var drawerWrap = document.getElementById('modelDrawerWrap');
          if (!drawerWrap) return;
          var activeDrawer = drawerWrap.querySelector('.modal-wrapper.is-active');
          if (!activeDrawer) return;
          var prevBtn = activeDrawer.querySelector('.my-prev');
          if (prevBtn && !prevBtn.classList.contains('swiper-button-disabled')) {
            console.log('[SWIPE-DEBUG] goPrevSection: clicking .my-prev');
            prevBtn.click();
          } else {
            console.log('[SWIPE-DEBUG] goPrevSection: .my-prev not found or disabled');
          }
        }

        // ── TOUCH HANDLERS ──

        document.addEventListener('touchstart', function(e) {
          if (window.innerWidth > 768) return;
          if (_animating) { console.log('[SWIPE-DEBUG] touchstart: blocked by _animating=true'); return; }
          if (_pendingCleanup) { console.log('[SWIPE-DEBUG] touchstart: blocked by _pendingCleanup=true'); return; }
          if (_sectionNavInProgress) { console.log('[SWIPE-DEBUG] touchstart: blocked by _sectionNavInProgress=true'); return; }

          // Only activate inside an open drawer
          var drawerWrap = document.getElementById('modelDrawerWrap');
          if (!drawerWrap || !drawerWrap.classList.contains('is-open')) return;

          var swiperEl = findActiveSwiper();
          if (!swiperEl) { console.log('[SWIPE-DEBUG] touchstart: no active swiper found'); return; }

          var activeSlide = getActiveSlide(swiperEl);
          if (!activeSlide) { console.log('[SWIPE-DEBUG] touchstart: no active slide found'); return; }

          var tabsEl = activeSlide.querySelector('.autoplay-tabs');
          if (!tabsEl) { console.log('[SWIPE-DEBUG] touchstart: no .autoplay-tabs found in active slide'); return; }

          var tabContent = tabsEl.querySelector('.w-tab-content');
          if (!tabContent) { console.log('[SWIPE-DEBUG] touchstart: no .w-tab-content found'); return; }

          var panes = tabContent.querySelectorAll(':scope > .w-tab-pane');
          if (panes.length < 2) { console.log('[SWIPE-DEBUG] touchstart: only ' + panes.length + ' pane(s), skipping'); return; }

          var t = e.touches[0];
          if (!t) return;

          _startX = t.clientX;
          _startY = t.clientY;
          _currentX = t.clientX;
          _isDragging = false;
          _directionLocked = false;
          _isHorizontal = false;
          _activeSlideIdx = getSlideIndex(swiperEl);
          _cardCount = panes.length;
          // CRITICAL: Recalculate container width on every swipe start
          // using getBoundingClientRect for accuracy
          _containerWidth = tabContent.getBoundingClientRect().width;

          console.log('[SWIPE-DEBUG] touchstart: slideIdx=' + _activeSlideIdx + ', cardCount=' + _cardCount + ', containerWidth=' + _containerWidth.toFixed(1) + ', currentSectionIdx=' + (sectionIndices[_activeSlideIdx] || 0) + ', startX=' + _startX.toFixed(1));

          // SET SWIPE FLAG: Suppress autoplay and auto-advance during touch
          window._jcpSwipeActive = true;

          // Pause Webflow's built-in tab autoplay by stopping the timer
          // Webflow uses window.Webflow to manage tab autoplay
          // We stop it by triggering a fake interaction that pauses the autoplay
          try {
            var tabWidget = tabsEl.closest('[data-duration-in]') || tabsEl;
            // Store original durations to restore later
            if (!tabWidget._jcpOrigDurationIn) {
              tabWidget._jcpOrigDurationIn = tabWidget.getAttribute('data-duration-in');
              tabWidget._jcpOrigDurationOut = tabWidget.getAttribute('data-duration-out');
            }
            // Set very long durations to effectively pause autoplay
            tabWidget.setAttribute('data-duration-in', '999999');
            tabWidget.setAttribute('data-duration-out', '999999');
            console.log('[SWIPE-DEBUG] touchstart: paused Webflow autoplay');
          } catch(e) {}

          // Activate carousel mode on this slide
          activateCarousel(tabsEl, _activeSlideIdx);
          _activeTabContent = tabContent;

        }, { passive: true });

        document.addEventListener('touchmove', function(e) {
          if (window.innerWidth > 768) return;
          if (_animating) return;
          if (!_activeTabContent) return;

          var t = e.touches[0];
          if (!t) return;

          // Use clientX directly from the touch event, not _currentX
          var dx = t.clientX - _startX;
          var dy = t.clientY - _startY;

          // Lock direction on first significant movement
          if (!_directionLocked) {
            var absDx = Math.abs(dx);
            var absDy = Math.abs(dy);
            if (absDx < 5 && absDy < 5) return;
            _directionLocked = true;
            _isHorizontal = absDx > absDy;
          }

          if (!_isHorizontal) {
            // Vertical scroll — let the browser handle it, tear down
            _activeTabContent = null;
            return;
          }

          // Horizontal swipe — prevent vertical scrolling
          e.preventDefault();
          _isDragging = true;
          _currentX = t.clientX; // Track latest position for touchend

          // Calculate the translateX offset:
          // translateX(-(currentIndex * containerWidth) + dragDeltaX)
          var currentIdx = sectionIndices[_activeSlideIdx] || 0;
          var baseOffset = -(currentIdx * _containerWidth);
          var dragDelta = t.clientX - _startX; // Use touch event directly, not stale _currentX

          // Add resistance at edges
          var atEdge = false;
          if ((currentIdx === 0 && dragDelta > 0) ||
              (currentIdx === _cardCount - 1 && dragDelta < 0)) {
            dragDelta = dragDelta * 0.3; // Rubber-band effect
            atEdge = true;
          }

          var finalTranslate = baseOffset + dragDelta;
          _activeTabContent.style.transition = 'none';
          _activeTabContent.style.transform = 'translateX(' + finalTranslate + 'px)';

          // Throttled logging (every 10th move)
          if (!window._swipeLogCount) window._swipeLogCount = 0;
          window._swipeLogCount++;
          if (window._swipeLogCount % 10 === 0) {
            console.log('[SWIPE-DEBUG] touchmove: currentIdx=' + currentIdx + ', baseOffset=' + baseOffset.toFixed(1) + ', dragDelta=' + dragDelta.toFixed(1) + ', finalTranslate=' + finalTranslate.toFixed(1) + ', atEdge=' + atEdge + ', containerW=' + _containerWidth.toFixed(1));
          }

        }, { passive: false });

        function handleTouchEnd(e) {
          if (window.innerWidth > 768) return;
          if (!_activeTabContent || !_isDragging) {
            console.log('[SWIPE-DEBUG] touchend: early exit, _activeTabContent=' + !!_activeTabContent + ', _isDragging=' + _isDragging);
            _activeTabContent = null;
            _isDragging = false;
            return;
          }

          window._swipeLogCount = 0; // reset throttle counter
          // Use _currentX which was updated in the last touchmove
          var dx = _currentX - _startX;
          // Clamp dx to reasonable bounds (max 1.5x container width)
          var maxDx = _containerWidth * 1.5;
          if (dx > maxDx) dx = maxDx;
          if (dx < -maxDx) dx = -maxDx;
          var currentIdx = sectionIndices[_activeSlideIdx] || 0;
          var threshold = _containerWidth * SNAP_THRESHOLD;

          console.log('[SWIPE-DEBUG] touchend: dx=' + dx.toFixed(1) + ', currentIdx=' + currentIdx + ', threshold=' + threshold.toFixed(1) + ', cardCount=' + _cardCount + ', slideIdx=' + _activeSlideIdx + ', containerW=' + _containerWidth.toFixed(1));

          if (Math.abs(dx) > threshold) {
            if (dx < 0) {
              // Swipe LEFT → next card
              if (currentIdx < _cardCount - 1) {
                console.log('[SWIPE-DEBUG] touchend: DECISION → snap to NEXT card idx=' + (currentIdx + 1));
                snapTo(_activeTabContent, currentIdx + 1, _activeSlideIdx, _cardCount);
              } else {
                // Last card → snap back then go to next sub-section
                console.log('[SWIPE-DEBUG] touchend: DECISION → at LAST card, snap back + goNextSection');
                snapTo(_activeTabContent, currentIdx, _activeSlideIdx, _cardCount);
                _sectionNavInProgress = true;
                setTimeout(function() {
                  goNextSection();
                  // Keep blocked until the slide transition settles
                  setTimeout(function() { _sectionNavInProgress = false; }, 600);
                }, ANIM_DURATION + 50);
              }
            } else {
              // Swipe RIGHT → previous card
              if (currentIdx > 0) {
                console.log('[SWIPE-DEBUG] touchend: DECISION → snap to PREV card idx=' + (currentIdx - 1));
                snapTo(_activeTabContent, currentIdx - 1, _activeSlideIdx, _cardCount);
              } else {
                // First card → snap back then go to previous sub-section
                console.log('[SWIPE-DEBUG] touchend: DECISION → at FIRST card, snap back + goPrevSection');
                snapTo(_activeTabContent, currentIdx, _activeSlideIdx, _cardCount);
                _sectionNavInProgress = true;
                setTimeout(function() {
                  goPrevSection();
                  // Keep blocked until the slide transition settles
                  setTimeout(function() { _sectionNavInProgress = false; }, 600);
                }, ANIM_DURATION + 50);
              }
            }
          } else {
            // Didn't pass threshold → snap back
            console.log('[SWIPE-DEBUG] touchend: DECISION → below threshold, snap BACK to idx=' + currentIdx);
            snapTo(_activeTabContent, currentIdx, _activeSlideIdx, _cardCount);
          }

          _isDragging = false;
          _activeTabContent = null;
          _pendingCleanup = true;

          // CLEAR SWIPE FLAG after snap animation completes
          setTimeout(function() {
            window._jcpSwipeActive = false;
            _pendingCleanup = false;
            console.log('[SWIPE-DEBUG] touchend: cleared _jcpSwipeActive and _pendingCleanup flags');

            // Restore Webflow autoplay durations
            try {
              var drawerWrap2 = document.getElementById('modelDrawerWrap');
              if (drawerWrap2) {
                var activeDrawer2 = drawerWrap2.querySelector('.modal-wrapper.is-active');
                if (activeDrawer2) {
                  var tabWidgets = activeDrawer2.querySelectorAll('[data-duration-in="999999"]');
                  tabWidgets.forEach(function(tw) {
                    if (tw._jcpOrigDurationIn) tw.setAttribute('data-duration-in', tw._jcpOrigDurationIn);
                    if (tw._jcpOrigDurationOut) tw.setAttribute('data-duration-out', tw._jcpOrigDurationOut);
                    console.log('[SWIPE-DEBUG] touchend: restored Webflow autoplay durations');
                  });
                }
              }
            } catch(e) {}
          }, ANIM_DURATION + 100);
        }

        document.addEventListener('touchend', handleTouchEnd, { passive: true });
        document.addEventListener('touchcancel', handleTouchEnd, { passive: true });

        // ── DRAWER/SLIDE CHANGE OBSERVER ──
        function onSlideChange() {
          // Guard: skip during active swipe to prevent fighting
          if (window._jcpSwipeActive) {
            console.log('[SWIPE-DEBUG] onSlideChange: skipped, _jcpSwipeActive=true');
            return;
          }
          var swiperEl = findActiveSwiper();
          if (!swiperEl) { console.log('[SWIPE-DEBUG] onSlideChange: no active swiper'); return; }
          var activeSlide = getActiveSlide(swiperEl);
          if (!activeSlide) { console.log('[SWIPE-DEBUG] onSlideChange: no active slide'); return; }

          // Deactivate carousel on all other slides
          var allTabs = document.querySelectorAll('.autoplay-tabs.jcp-carousel-active');
          var deactivatedCount = 0;
          allTabs.forEach(function(t) {
            if (!activeSlide.contains(t)) {
              deactivateCarousel(t);
              deactivatedCount++;
            }
          });

          // Activate on the current slide
          var tabsEl = activeSlide.querySelector('.autoplay-tabs');
          if (tabsEl) {
            var slideIdx = getSlideIndex(swiperEl);
            console.log('[SWIPE-DEBUG] onSlideChange: activating carousel on slideIdx=' + slideIdx + ', deactivated ' + deactivatedCount + ' others');
            activateCarousel(tabsEl, slideIdx);
          } else {
            console.log('[SWIPE-DEBUG] onSlideChange: no .autoplay-tabs in active slide');
          }
        }

        // Watch for drawer opens
        var drawerWrap = document.getElementById('modelDrawerWrap');
        if (drawerWrap) {
          var modals = drawerWrap.querySelectorAll('.modal-wrapper');
          modals.forEach(function(m) {
            new MutationObserver(function() {
              if (m.classList.contains('is-active')) {
                console.log('[SWIPE-DEBUG] OBSERVER: modal became active, resetting sectionIndices');
                sectionIndices = {};
                setTimeout(onSlideChange, 300);
                setTimeout(onSlideChange, 800);
              }
            }).observe(m, { attributes: true, attributeFilter: ['class'] });
          });

          new MutationObserver(function() {
            if (drawerWrap.classList.contains('is-open')) {
              console.log('[SWIPE-DEBUG] OBSERVER: drawer opened, resetting sectionIndices');
              sectionIndices = {};
              setTimeout(onSlideChange, 300);
              setTimeout(onSlideChange, 800);
            } else {
              console.log('[SWIPE-DEBUG] OBSERVER: drawer closed, deactivating all carousels');
              var allTabs = document.querySelectorAll('.autoplay-tabs.jcp-carousel-active');
              allTabs.forEach(function(t) { deactivateCarousel(t); });
              sectionIndices = {};
            }
          }).observe(drawerWrap, { attributes: true, attributeFilter: ['class'] });
        }

        // Watch for swiper slide changes
        function watchSwiperChanges() {
          var swipers = document.querySelectorAll('.model-swiper');
          swipers.forEach(function(el) {
            if (el.swiper && !el._jcpCarouselWatched) {
              el._jcpCarouselWatched = true;
              el.swiper.on('slideChange', function() {
                setTimeout(onSlideChange, 200);
              });
            }
          });
        }
        setTimeout(watchSwiperChanges, 1500);
        setTimeout(watchSwiperChanges, 3000);
        setTimeout(watchSwiperChanges, 5000);

        // Intercept tab link clicks to sync carousel position
        document.addEventListener('click', function(e) {
          if (window.innerWidth > 768) return;
          var link = e.target.closest('.w-tab-link');
          if (!link) return;
          var tabMenu = link.closest('.w-tab-menu');
          if (!tabMenu) return;
          var tabsEl = link.closest('.autoplay-tabs');
          if (!tabsEl || !tabsEl.classList.contains('jcp-carousel-active')) return;

          var links = tabMenu.querySelectorAll('.w-tab-link');
          var clickedIdx = -1;
          for (var i = 0; i < links.length; i++) {
            if (links[i] === link) { clickedIdx = i; break; }
          }
          if (clickedIdx === -1) return;

          var swiperEl = findActiveSwiper();
          var slideIdx = swiperEl ? getSlideIndex(swiperEl) : _activeSlideIdx;

          var tabContent = tabsEl.querySelector('.w-tab-content');
          if (tabContent) {
            e.preventDefault();
            e.stopPropagation();
            snapTo(tabContent, clickedIdx, slideIdx, tabContent.querySelectorAll(':scope > .w-tab-pane').length);
          }
        }, true);

      })();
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

  // ── Replace loader video with user-provided version ──
  // Desktop: Use user's HomepageMallLoader video (1.8 MB MP4)
  // Mobile: Keep the original optimized versions (smaller file size)
  const originalLoaderVideoUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Homepage_Mall_Loader_(2).mp4';
  const userLoaderMp4Url = `${requestOrigin}/manus-storage/homepage-mall-loader_00e89de7.mp4`;
  const optimizedMp4Url = `${requestOrigin}/manus-storage/loader_optimized_7cfd5898.mp4`;
  const optimizedWebmUrl = `${requestOrigin}/manus-storage/loader_optimized_4fcd8f28.webm`;

  // Replace the single <video> tag with a <video> that has <source> elements
  // Desktop gets the user's new video; mobile gets the optimized versions
  // The JS injected below will swap the source at runtime based on screen width
  // NOTE: Must use absolute URLs because <base href> points to Webflow domain
  html = html.replace(
    new RegExp(
      `<video([^>]*?)src="${originalLoaderVideoUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"([^>]*?)>`,
      'i'
    ),
    `<video$1$2><source src="${userLoaderMp4Url}" type="video/mp4" data-desktop-only><source src="${optimizedWebmUrl}" type="video/webm"><source src="${optimizedMp4Url}" type="video/mp4">`
  );

  // Also replace the URL in jscanvas.js CONFIG if it appears inline
  html = html.replace(
    originalLoaderVideoUrl,
    optimizedMp4Url
  );

  // ── Replace Mall_Loop.mp4 (main 3D scene video) with user-provided WebM ──
  // Original: 22.6 MB, 1920x1080, 60fps, 15.6 Mbps H.264 + audio
  // New: MallLoop(2).webm — 11 MB WebM uploaded by user (Apr 20, 2026)
  // The video is drawn to a <canvas> element via drawImage() in jscanvas.js.
  // Note: The URL is hardcoded in jscanvas.js (external script on CodeSandbox),
  // so html.replace() alone won't work. We also inject a runtime interceptor
  // (see below) that catches video.src assignments from jscanvas.js.
  const originalMallLoopUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4';
  const newMallLoopWebm = `${requestOrigin}/manus-storage/MallLoop2_9c988735.webm`;
  // HTML-level replacement (catches any inline references)
  html = html.replace(
    originalMallLoopUrl,
    newMallLoopWebm
  );

  // ── Replace close-up videos with optimized versions ──
  // These are already lazy-loaded by jscanvas.js (preload="none", src set on click),
  // but the files themselves are uncompressed 1080p/24fps. Optimized to 720p/30fps.
  // Total savings: 9.4 MB → 2.4 MB (74% smaller when they do load).
  const closeUpReplacements: [string, string][] = [
    // defaultCloseUpUrl — Payment_loop_1_(1)_(1).mp4 (0.3 MB, already small)
    ['https://cdn.pixelbin.io/v2/falling-surf-7c8bb8/original/webflow-team/jcp-editions/2026/Payment_loop_1_(1)_(1).mp4',
     `${requestOrigin}/manus-storage/closeup_payment_loop_1_opt_0f0de02d.mp4`],
    // Loop_1.mp4 — security (2.5 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_1.mp4',
     `${requestOrigin}/manus-storage/closeup_loop_1_security_opt_15c6d183.mp4`],
    // Loop_2.mp4 — payment (2.5 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_2.mp4',
     `${requestOrigin}/manus-storage/closeup_loop_2_payment_opt_3fd7023f.mp4`],
    // Loop_3_(1).mp4 — engagement (1.1 MB → 0.3 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_3_(1).mp4',
     `${requestOrigin}/manus-storage/closeup_loop_3_engagement_opt_e6941743.mp4`],
    // Loop_4_(1).mp4 — intelligence (1.0 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_4_(1).mp4',
     `${requestOrigin}/manus-storage/closeup_loop_4_intelligence_opt_c4dabcae.mp4`],
    // Loop_5_(1).mp4 — build (1.0 MB → 0.4 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_5_(1).mp4',
     `${requestOrigin}/manus-storage/closeup_loop_5_build_opt_ef4b54a2.mp4`],
    // Loop_6_(1).mp4 — storefront (1.1 MB → 0.3 MB)
    ['https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Loop_6_(1).mp4',
     `${requestOrigin}/manus-storage/closeup_loop_6_storefront_opt_e241f98e.mp4`],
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

/**
 * Warm the cache on server start by pre-fetching all edition pages.
 * This ensures the first user request hits the cache instead of waiting
 * 10-15s for Webflow to respond.
 */
export function warmEditionsCache() {
  const origins = ["https://jiocommerce.io", "https://jiocommerce-weqayzpd.manus.space"];
  const years = Object.keys(EDITION_MAP);
  let delay = 1000; // Start 1s after boot

  for (const origin of origins) {
    for (const year of years) {
      const webflowPath = EDITION_MAP[year];
      if (!webflowPath) continue;
      setTimeout(async () => {
        try {
          await fetchWebflowPage(webflowPath, origin);
          console.log(`[CacheWarm] Warmed ${year} for ${origin}`);
        } catch (e: any) {
          console.warn(`[CacheWarm] Failed ${year} for ${origin}: ${e.message}`);
        }
      }, delay);
      delay += 3000; // Stagger 3s apart to avoid overwhelming Webflow
    }
  }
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
      const html = await fetchWebflowPage(webflowPath, origin);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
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
      const html = await fetchWebflowPage(webflowPath, origin);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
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
      const html = await fetchWebflowPage(webflowPath, origin);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}/${subpage}:`, error.message);
      res.status(502).json({ error: "Failed to load edition subpage" });
    }
  });
}
