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
  // Rewrite relative /editions/YEAR/SUBPAGE links to absolute proxy URLs
  // e.g., href="/editions/2025/market-smarter" → href="https://jiocommerce.io/api/editions-proxy/2025/market-smarter"
  html = html.replace(
    /href="\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/api/editions-proxy/$1/$2"`
  );

  // Rewrite relative /editions/YEAR links (without subpage)
  html = html.replace(
    /href="\/editions\/(\d{4})"/gi,
    `href="${origin}/api/editions-proxy/$1"`
  );

  // Rewrite absolute Webflow URLs for editions
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/api/editions-proxy/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/jiocommerce-v2\.webflow\.io\/editions\/(\d{4})"/gi,
    `href="${origin}/api/editions-proxy/$1"`
  );

  // Rewrite jiocommerce.io/editions/ links
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/api/editions-proxy/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})"/gi,
    `href="${origin}/api/editions-proxy/$1"`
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

  // Add base tag + resource hints to ensure fast loading
  // Preconnect to critical CDN domains so DNS/TLS handshakes happen early
  // Preload jscanvas.js since it's the critical path for the loading animation
  const resourceHints = `
    <base href="${WEBFLOW_BASE}/" />
    <link rel="preconnect" href="https://374g5f.csb.app" crossorigin />
    <link rel="preconnect" href="https://cdn.pixelbin.io" crossorigin />
    <link rel="preconnect" href="https://assets-global.website-files.com" crossorigin />
    <link rel="dns-prefetch" href="https://374g5f.csb.app" />
    <link rel="dns-prefetch" href="https://cdn.pixelbin.io" />
    <link rel="dns-prefetch" href="https://assets-global.website-files.com" />
    <link rel="preload" href="https://374g5f.csb.app/jscanvas.js" as="script" crossorigin />
  `;
  html = html.replace(
    /<head([^>]*)>/i,
    `<head$1>${resourceHints}`
  );

  // Convert any root-relative script/link src to absolute Webflow URLs
  html = html.replace(
    /(<(?:script|link)[^>]*(?:src|href)=")\/([^/"][^"]*")/gi,
    `$1${WEBFLOW_BASE}/$2`
  );

  // Inject styles
  const injectedStyles = `
    <style>
      /* ── LIGHTWEIGHT PRE-LOADER ──────────────────────────── */
      /* Shows instantly while jscanvas.js loads and creates the real loader. */
      /* Uses pure CSS animation — no JS dependency. */
      .jcp-preloader {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: #0a0a0a;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: opacity 0.6s ease;
      }
      .jcp-preloader.fade-out {
        opacity: 0;
        pointer-events: none;
      }
      .jcp-preloader-spinner {
        width: 48px;
        height: 48px;
        border: 2px solid rgba(0, 255, 65, 0.15);
        border-top-color: #00ff41;
        border-radius: 50%;
        animation: jcp-spin 0.8s linear infinite;
      }
      .jcp-preloader-text {
        margin-top: 20px;
        font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;
        font-size: 13px;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: rgba(0, 255, 65, 0.7);
        animation: jcp-pulse 1.5s ease-in-out infinite;
      }
      @keyframes jcp-spin {
        to { transform: rotate(360deg); }
      }
      @keyframes jcp-pulse {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
      }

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
      /* Scale up the Lottie animation content so dashboard cards appear larger.
         The Lottie canvas is 1077x633 with cards positioned small within it.
         Scaling up 1.2x makes the cards fill more of the visible area. */
      .tab_img-wrapper .lottie-animation-9 {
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

      /* Mobile: adjust for stacked layout */
      @media screen and (max-width: 767px) {
        .tabs-content_wrapper,
        .tabs-content_wrapper.is-dif {
          flex-direction: column !important;
          flex-flow: column !important;
        }
        .tab_img-wrapper {
          width: 100% !important;
          height: 50% !important;
          max-height: 50% !important;
        }
        .tab_text-wrap {
          width: 100% !important;
          min-width: unset !important;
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

      /* ── PERFORMANCE: content-visibility for off-screen drawer content ── */
      /* Browser skips rendering of hidden drawer modals entirely until they */
      /* become visible, saving massive layout/paint/composite costs. */
      .modal-wrapper {
        content-visibility: auto;
        contain-intrinsic-size: auto 100vh;
      }
      /* Lottie containers that haven't been initialized yet — hide to prevent */
      /* layout thrashing from empty SVG placeholders */
      [data-animation-type="lottie"]:empty {
        visibility: hidden;
      }
      /* Optimize video rendering — don't decode until visible */
      video {
        content-visibility: auto;
        contain-intrinsic-size: auto 400px;
      }
      /* Reduce paint complexity for images */
      .model-drawer-wrap img {
        content-visibility: auto;
        contain-intrinsic-size: auto 300px;
      }
      /* Hardware-accelerate the 3D canvas for smoother rendering */
      #mainCanvas, canvas {
        image-rendering: auto;
        -webkit-transform: translateZ(0);
        transform: translateZ(0);
        backface-visibility: hidden;
      }
    </style>
  `;
  html = html.replace("</head>", `${injectedStyles}</head>`);

  // Inject a script that:
  // 1. Sets localStorage flag so Webflow's loader script skips the animation
  // 2. Hides the loader element on DOMContentLoaded
  // 3. Safety-net click interceptor for any links we might have missed
  // Inject the pre-loader HTML element right after <body>
  // This shows instantly (pure CSS) while jscanvas.js loads
  const preloaderHTML = `
    <div class="jcp-preloader" id="jcpPreloader">
      <div class="jcp-preloader-spinner"></div>
      <div class="jcp-preloader-text">Loading Experience</div>
    </div>
  `;

  const injectedScript = `
    <script>
      // ═══════════════════════════════════════════════════════════════════
      // PRE-LOADER: Fade out our lightweight pre-loader once the Webflow
      // site-loader appears (created by jscanvas.js) or after a timeout.
      // This bridges the gap between HTML load and jscanvas.js execution.
      // ═══════════════════════════════════════════════════════════════════
      (function managePreloader() {
        function fadeOutPreloader() {
          var pl = document.getElementById('jcpPreloader');
          if (pl && !pl.classList.contains('fade-out')) {
            pl.classList.add('fade-out');
            setTimeout(function() { if (pl.parentNode) pl.parentNode.removeChild(pl); }, 700);
          }
        }
        // Watch for the site-loader to appear (created by jscanvas.js)
        var preloaderObserver = new MutationObserver(function(mutations) {
          var siteLoader = document.querySelector('.site-loader');
          if (siteLoader) {
            fadeOutPreloader();
            preloaderObserver.disconnect();
          }
        });
        if (document.body) {
          preloaderObserver.observe(document.body, { childList: true, subtree: true });
        } else {
          document.addEventListener('DOMContentLoaded', function() {
            preloaderObserver.observe(document.body, { childList: true, subtree: true });
          });
        }
        // Safety timeout: fade out after 8s even if site-loader never appears
        setTimeout(fadeOutPreloader, 8000);
        // Also fade out when the 3D canvas starts rendering
        var canvasCheck = setInterval(function() {
          var canvas = document.getElementById('mainCanvas');
          if (canvas && canvas.width > 0 && canvas.height > 0) {
            fadeOutPreloader();
            clearInterval(canvasCheck);
          }
        }, 500);
      })();

      // Allow Webflow's native loader to run — it shows a video/image
      // with scrambling text while the 3D mall scene loads, then fades out
      // automatically once the canvas video is ready (via jscanvas.js bootstrap).
      // We only clear the loaderShown flag so the loader always shows on our proxy.
      try { localStorage.removeItem("loaderShown"); } catch(e) {}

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

      // ═══════════════════════════════════════════════════════════════════
      // FIX CRITICAL #1: Lazy-initialize Lottie animations
      // Webflow IX2 only initializes Lotties that are visible at page load.
      // Lotties in hidden drawers/tabs/slides never get initialized.
      // We use Webflow.require('lottie').lottie (the underlying lottie-web)
      // to manually loadAnimation on elements that are empty when they
      // become visible (drawer open, tab switch, slide change).
      // ═══════════════════════════════════════════════════════════════════
      (function lazyInitLottiesAndVideos() {
        var lastVisibleDrawerIdx = -1;
        var initedDrawers = {};

        function getLottiePlayer() {
          try {
            var mod = window.Webflow && window.Webflow.require('lottie');
            return mod && mod.lottie;
          } catch(e) { return null; }
        }

        function initAllLottiesIn(container) {
          var player = getLottiePlayer();
          if (!player || !container) return;
          var lotties = container.querySelectorAll('[data-animation-type="lottie"]');
          var queue = [];
          lotties.forEach(function(el) {
            // Skip if already has rendered content
            if (el.querySelector('svg') || el.querySelector('canvas')) return;
            // Restore data-lazy-src to data-src if needed (we renamed it to block eager loading)
            var dataSrc = el.getAttribute('data-lazy-src') || el.getAttribute('data-src');
            if (!dataSrc) return;
            // Restore the real data-src for Webflow compatibility
            if (el.getAttribute('data-lazy-src')) {
              el.setAttribute('data-src', dataSrc);
              el.removeAttribute('data-lazy-src');
            }
            queue.push({ el: el, src: dataSrc });
          });
          // Stagger Lottie loading to avoid flooding the network/GPU
          // Load 3 at a time with 200ms delay between batches
          var batchSize = 3;
          for (var i = 0; i < queue.length; i += batchSize) {
            (function(batch) {
              setTimeout(function() {
                batch.forEach(function(item) {
                  try {
                    player.loadAnimation({ container: item.el, renderer: 'svg', loop: true, autoplay: true, path: item.src });
                  } catch(e) { /* silent */ }
                });
              }, (i / batchSize) * 200);
            })(queue.slice(i, i + batchSize));
          }
        }

        function activateVideosIn(container) {
          if (!container) return;
          var videos = container.querySelectorAll('video[data-src]');
          videos.forEach(function(video) {
            if (video.getAttribute('src')) return;
            var dataSrc = video.getAttribute('data-src');
            if (!dataSrc) return;
            video.setAttribute('src', dataSrc);
            video.load();
          });
        }

        // Init all Lotties + videos in a drawer
        function initDrawerContent(modal, drawerIdx) {
          if (!modal) return;
          initAllLottiesIn(modal);
          activateVideosIn(modal);
          // Check if all content was initialized
          var emptyLotties = modal.querySelectorAll('[data-animation-type="lottie"]');
          var allRendered = true;
          emptyLotties.forEach(function(el) {
            if (!el.querySelector('svg') && !el.querySelector('canvas')) allRendered = false;
          });
          var emptyVideos = modal.querySelectorAll('video[data-src]:not([src])');
          if (allRendered && emptyVideos.length === 0 && typeof drawerIdx === 'number') {
            initedDrawers[drawerIdx] = true;
          }
        }

        // Find which drawer is currently visible
        function findVisibleDrawer() {
          var modals = document.querySelectorAll('.modal-wrapper');
          for (var i = 0; i < modals.length; i++) {
            var cs = window.getComputedStyle(modals[i]);
            if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0) {
              return { modal: modals[i], idx: i };
            }
          }
          return null;
        }

        // Poll for drawer visibility changes
        function pollDrawerVisibility() {
          var visible = findVisibleDrawer();
          if (visible) {
            // Always try to init if not fully done yet
            if (visible.idx !== lastVisibleDrawerIdx || !initedDrawers[visible.idx]) {
              lastVisibleDrawerIdx = visible.idx;
              initDrawerContent(visible.modal, visible.idx);
            }
          } else {
            lastVisibleDrawerIdx = -1;
          }
        }

        // Intercept clicks on hotspot buttons and nav links
        document.addEventListener('click', function(e) {
          var target = e.target;
          var isHotspot = target.closest && (target.closest('.point-label') || target.closest('.point-dot') || target.closest('[class*="point"]'));
          var isNavLink = target.closest && target.closest('.side-wrap a');
          if (isHotspot || isNavLink) {
            // Drawer will open shortly — poll aggressively
            var checks = [300, 600, 1000, 2000, 3000];
            checks.forEach(function(delay) {
              setTimeout(function() {
                var v = findVisibleDrawer();
                if (v) initDrawerContent(v.modal, v.idx);
              }, delay);
            });
          }
        }, true);

        // Watch for tab switches and slide changes within drawers
        var tabObserver = new MutationObserver(function(mutations) {
          mutations.forEach(function(m) {
            if (m.type === 'attributes' && (m.attributeName === 'class' || m.attributeName === 'style')) {
              var el = m.target;
              if (el.classList && (el.classList.contains('w-tab-pane') || el.classList.contains('swiper-slide'))) {
                if (el.classList.contains('w--tab-active') || el.classList.contains('swiper-slide-active')) {
                  setTimeout(function() { initAllLottiesIn(el); activateVideosIn(el); }, 300);
                }
              }
              // Also detect modal-wrapper style changes (GSAP animations)
              if (el.classList && el.classList.contains('modal-wrapper')) {
                var cs = window.getComputedStyle(el);
                if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0) {
                  setTimeout(function() { initDrawerContent(el); }, 500);
                }
              }
            }
          });
        });

        function start() {
          var drawerWrap = document.querySelector('.model-drawer-wrap');
          if (!drawerWrap) {
            if (!start._retries) start._retries = 0;
            start._retries++;
            if (start._retries < 30) { setTimeout(start, 500); }
            return;
          }
          // Start polling every 400ms for drawer visibility
          setInterval(pollDrawerVisibility, 400);
          // Observe attribute changes on drawer wrap and all descendants
          tabObserver.observe(drawerWrap, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] });
        }

        // Start after Webflow scripts have had time to run
        if (document.readyState === 'complete') {
          setTimeout(start, 1000);
        } else {
          window.addEventListener('load', function() { setTimeout(start, 1000); });
        }
      })();

      // ═══════════════════════════════════════════════════════════════════
      // FIX HIGH #3: Retry broken images
      // Some .avif images fail to load on first attempt. Add error handler
      // to retry once with a cache-busting parameter.
      // ═══════════════════════════════════════════════════════════════════
      (function retryBrokenImages() {
        function addRetryHandlers(container) {
          var imgs = (container || document).querySelectorAll('.model-drawer-wrap img');
          imgs.forEach(function(img) {
            if (img.getAttribute('data-jcp-retry')) return;
            img.setAttribute('data-jcp-retry', '1');
            img.addEventListener('error', function() {
              if (img.getAttribute('data-jcp-retried')) return;
              img.setAttribute('data-jcp-retried', '1');
              var src = img.getAttribute('src');
              if (src) {
                var sep = src.indexOf('?') === -1 ? '?' : '&';
                img.src = src + sep + '_r=' + Date.now();
              }
            });
          });
        }

        setTimeout(function() { addRetryHandlers(); }, 2000);
        setTimeout(function() { addRetryHandlers(); }, 5000);

        var imgObserver = new MutationObserver(function() {
          setTimeout(function() { addRetryHandlers(); }, 500);
        });
        imgObserver.observe(document.body, { childList: true, subtree: true });
      })();

      // ═══════════════════════════════════════════════════════════════════
      // FIX HIGH #4: Fix duplicate "Taxation" heading in Payments drawer
      // Payments Slide 1 has data-heading="Taxation" but contains
      // "Payment Management" and "Cross-Platform Wallet" tabs.
      // Rename it to "Payment Processing" for clarity.
      // ═══════════════════════════════════════════════════════════════════
      (function fixDuplicateHeadings() {
        function fix() {
          var modals = document.querySelectorAll('.modal-wrapper');
          modals.forEach(function(modal) {
            var closeBtn = modal.querySelector('.model-drawer-close');
            if (!closeBtn || closeBtn.textContent.trim() !== 'Payments') return;
            var slides = modal.querySelectorAll('.swiper-slide');
            var taxationCount = 0;
            slides.forEach(function(slide) {
              if (slide.getAttribute('data-heading') === 'Taxation') {
                taxationCount++;
                if (taxationCount === 1) {
                  // First "Taxation" slide — check if it has Payment Management tabs
                  var tabs = slide.querySelectorAll('.w-tab-link');
                  var tabTexts = Array.prototype.map.call(tabs, function(t) { return t.textContent.trim(); });
                  var hasPaymentMgmt = tabTexts.some(function(t) { return t.indexOf('Payment') !== -1 || t.indexOf('Wallet') !== -1; });
                  if (hasPaymentMgmt) {
                    slide.setAttribute('data-heading', 'Payment Processing');
                  }
                }
              }
            });
          });
        }

        setTimeout(fix, 2000);
        setTimeout(fix, 5000);
      })();

      // ═══════════════════════════════════════════════════════════════════
      // PERFORMANCE: Throttle 3D canvas when drawer is open
      // The 3D mall scene runs requestAnimationFrame at 60fps continuously.
      // When a drawer is open, the 3D scene is hidden behind it, so we can
      // throttle the canvas to save GPU/CPU cycles for the drawer content.
      // Also pause all Lottie animations that are not in the visible drawer.
      // ═══════════════════════════════════════════════════════════════════
      (function throttle3DWhenDrawerOpen() {
        var origRAF = window.requestAnimationFrame;
        var throttleActive = false;
        var frameCount = 0;

        // Override rAF to skip frames when throttled
        window.requestAnimationFrame = function(cb) {
          if (throttleActive) {
            frameCount++;
            // Only render every 4th frame (15fps instead of 60fps)
            if (frameCount % 4 !== 0) {
              return origRAF.call(window, function() {
                // Skip this frame but schedule next
                origRAF.call(window, cb);
              });
            }
          }
          return origRAF.call(window, cb);
        };

        // Monitor drawer visibility
        setInterval(function() {
          var modals = document.querySelectorAll('.modal-wrapper');
          var anyVisible = false;
          for (var i = 0; i < modals.length; i++) {
            var cs = window.getComputedStyle(modals[i]);
            if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.5) {
              anyVisible = true;
              break;
            }
          }
          throttleActive = anyVisible;
        }, 500);

        // Pause Lottie animations in non-visible drawers to save CPU
        setInterval(function() {
          var modals = document.querySelectorAll('.modal-wrapper');
          modals.forEach(function(modal) {
            var cs = window.getComputedStyle(modal);
            var isVisible = cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.5;
            var svgs = modal.querySelectorAll('[data-animation-type="lottie"] svg');
            svgs.forEach(function(svg) {
              if (isVisible) {
                svg.style.animationPlayState = '';
              } else {
                svg.style.animationPlayState = 'paused';
              }
            });
          });
        }, 2000);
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
        var webflowMatch = fullHref.match(/jiocommerce-v2\\.webflow\\.io\\/editions\\/(\\d{4})(\\/.*)?$/);
        if (webflowMatch) {
          e.preventDefault();
          e.stopPropagation();
          window.location.href = "/api/editions-proxy/" + webflowMatch[1] + (webflowMatch[2] || "");
          return;
        }
      }, true);
    </script>
  `;
  html = html.replace(
    /(<body[^>]*>)/i,
    `$1${preloaderHTML}${injectedScript}`
  );

  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE: Block eager Lottie JSON fetching
  // Webflow IX2 eagerly fetches ALL 102 Lottie JSON files on page load
  // (~30-40MB). Rename data-src to data-lazy-src so IX2 can't find them.
  // Our lazyInitLottiesAndVideos script will restore data-src on demand.
  // ═══════════════════════════════════════════════════════════════════
  html = html.replace(
    /(<[^>]*data-animation-type="lottie"[^>]*)data-src="([^"]*\.json[^"]*)"/gi,
    '$1data-lazy-src="$2" data-src=""'
  );

  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE: Compress Pixelbin CDN images
  // Add CDN transform parameters for quality reduction and WebP format.
  // Pixelbin supports URL-based transforms: /t.resize(w:WIDTH)/
  // ═══════════════════════════════════════════════════════════════════
  html = html.replace(
    /(https:\/\/cdn\.pixelbin\.io\/v2\/[^/]+)\/original\//gi,
    '$1/t.compress(q:70)/'
  );

  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE: Add loading="lazy" to ALL images in drawer content
  // ═══════════════════════════════════════════════════════════════════
  html = html.replace(
    /(<img(?![^>]*loading=)[^>]*)(>)/gi,
    '$1 loading="lazy"$2'
  );

  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE: Add fetchpriority="low" to non-critical video elements
  // ═══════════════════════════════════════════════════════════════════
  html = html.replace(
    /(<video(?![^>]*fetchpriority)[^>]*)(>)/gi,
    '$1 fetchpriority="low" preload="none"$2'
  );

  // Defer non-critical Webflow analytics/tracking scripts
  // These don't affect the loading animation or 3D scene
  html = html.replace(
    /(<script[^>]*src="[^"]*(?:google-analytics|gtag|segment|hotjar|intercom|hubspot|mixpanel|amplitude)[^"]*")>/gi,
    '$1 defer>'
  );

  // ═══════════════════════════════════════════════════════════════════
  // PERFORMANCE: Defer non-critical library scripts
  // jQuery, GSAP Flip, Lenis smooth scroll, and refokus tabs are not
  // needed for the initial 3D scene loading. Defer them.
  // ═══════════════════════════════════════════════════════════════════
  html = html.replace(
    /(<script[^>]*src="[^"]*(?:jquery|lenis|Flip\.min|automatic-tabs)[^"]*")(?!\s*defer)>/gi,
    '$1 defer>'
  );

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
      const html = await fetchWebflowPage(webflowPath, origin);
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
