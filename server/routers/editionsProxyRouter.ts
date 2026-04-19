import { Router, Request, Response } from "express";

/**
 * Server-side proxy for Webflow Editions pages.
 * Fetches the HTML from Webflow and serves it directly,
 * so the URL stays as /editions/2024, /editions/2025, /editions/2026
 * without exposing the webflow.io domain to users.
 *
 * PERFORMANCE-FIRST DESIGN (Apr 20 rewrite):
 * - Minimal JS injection: only what's strictly needed
 * - No background prefetching of Lotties or videos
 * - No MutationObservers except for essential iOS/audio fixes
 * - Device-aware Lottie stripping to reduce download size
 * - Video URL interceptor for optimized close-up videos
 * - Let Webflow handle its own rendering pipeline natively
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
 */
function rewriteInternalLinks(html: string, origin: string): string {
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
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})\/([^"]+)"/gi,
    `href="${origin}/editions/$1/$2"`
  );
  html = html.replace(
    /href="https?:\/\/(?:www\.)?jiocommerce\.io\/editions\/(\d{4})"/gi,
    `href="${origin}/editions/$1"`
  );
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
 */
function isMobileUA(ua: string): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
}

async function fetchWebflowPage(webflowPath: string, requestOrigin: string, userAgent?: string): Promise<string> {
  const url = `${WEBFLOW_BASE}${webflowPath}`;
  const isMobile = userAgent ? isMobileUA(userAgent) : false;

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

  // Remove Webflow badge/branding
  html = html.replace(
    /<a[^>]*class="w-webflow-badge"[^>]*>[\s\S]*?<\/a>/gi,
    ""
  );
  html = html.replace(
    /(<html[^>]*)\s+data-wf-domain="[^"]*"/i,
    "$1"
  );

  // Rewrite internal links
  html = rewriteInternalLinks(html, requestOrigin);

  // Fix canonical links
  html = html.replace(
    new RegExp('(<link[^>]*href=")[^"]*\\/api\\/editions-proxy\\/(\\d{4})(?:\\/[^"]*)?(")([^>]*rel="canonical")', 'gi'),
    '$1https://www.jiocommerce.io/editions/$2$3$4'
  );
  html = html.replace(
    new RegExp('(<link[^>]*rel="canonical"[^>]*href=")[^"]*\\/api\\/editions-proxy\\/(\\d{4})(?:\\/[^"]*)?(")','gi'),
    '$1https://www.jiocommerce.io/editions/$2$3'
  );

  // Add base tag for relative assets
  html = html.replace(
    /<head([^>]*)>/i,
    `<head$1><base href="${WEBFLOW_BASE}/" />`
  );

  // Convert root-relative script/link src to absolute Webflow URLs
  html = html.replace(
    /(<(?:script|link)[^>]*(?:src|href)=")\/([^/"][^"]*")/gi,
    `$1${WEBFLOW_BASE}/$2`
  );

  // ── STYLES: Minimal, performance-focused ──
  const injectedStyles = `
    <style>
      /* Force html visible — Webflow IX2 sets display:none initially */
      html { display: block !important; }

      /* Hide site loader — skip the 4s branded video wait */
      .site-loader {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* Smooth fade-in for canvas */
      #mainCanvas {
        animation: jcp-fadein 0.8s ease-out forwards;
      }
      @keyframes jcp-fadein {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      /* Hide Webflow badge */
      .w-webflow-badge {
        display: none !important;
      }

      body {
        margin: 0;
        padding: 0;
        overflow-x: hidden;
        -webkit-text-size-adjust: 100%;
      }

      /* Unlock lenis scroll */
      html.lenis-stopped { overflow: auto !important; }

      /* ── iOS Safari essentials ── */
      .model-drawer-wrap,
      .modal-wrapper,
      .main-content-wrap {
        -webkit-overflow-scrolling: touch;
      }
      .model-drawer-wrap {
        overscroll-behavior: contain;
        touch-action: pan-y;
      }
      canvas {
        -webkit-transform: translateZ(0);
        transform: translateZ(0);
      }

      /* ── Remove all audio UI ── */
      .sound-wrapper,
      .mute_btn,
      .ta-player,
      .ta-btn[data-ta-toggle],
      [data-ta-audio] {
        display: none !important;
      }

      /* ── Desktop: hide mobile Lotties ── */
      .lottie-animation-9.is-mobile {
        display: none !important;
      }

      /* ── Drawer slide layout fixes ── */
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
      .ruler { flex-shrink: 0 !important; }
      .swiper.model-swiper {
        flex: 1 1 0% !important;
        min-height: 0 !important;
        height: 0 !important;
        overflow: hidden !important;
      }
      .swiper.model-swiper .swiper-wrapper { height: 100% !important; }
      .swiper-slide {
        height: 100% !important;
        overflow: hidden !important;
      }

      /* Tabs layout */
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
      .autoplay-tabs > .tabs-menu-10 { flex-shrink: 0 !important; }
      .w-tab-content > .w-tab-pane {
        height: 100% !important;
        overflow: hidden !important;
      }
      .tabs-content_wrapper {
        height: 100% !important;
        overflow: hidden !important;
      }
      .tabs-content_wrapper.is-dif {
        flex-flow: row !important;
        height: 100% !important;
      }

      /* Image wrapper */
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
      .tab_img-wrapper .img,
      .tab_img-wrapper .picture,
      .tab_img-wrapper .picture-3 {
        object-fit: cover !important;
        width: 100% !important;
        height: 100% !important;
      }
      /* Desktop Lottie scale */
      .tab_img-wrapper .lottie-animation-9:not(.is-mobile) {
        width: 100% !important;
        height: 100% !important;
        transform: scale(1.25) !important;
        transform-origin: center center !important;
      }
      .tab_text-wrap {
        width: 30% !important;
        min-width: 280px !important;
        flex-shrink: 0 !important;
      }

      /* ── MOBILE: Clean responsive layout ── */
      @media screen and (max-width: 991px) {
        /* Column layout on mobile */
        .tabs-content_wrapper,
        .tabs-content_wrapper.is-dif {
          flex-direction: column !important;
          flex-flow: column !important;
          height: auto !important;
        }
        .tab_img-wrapper {
          width: 100% !important;
          height: 55dvh !important;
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

        /* CRITICAL: Remove desktop Lottie scale on mobile */
        .tab_img-wrapper .lottie-animation-9 {
          transform: none !important;
        }

        /* Hide ALL non-mobile Lotties on mobile.
           50 neutral Lotties (no is-desktop class) are desktop variants.
           Without this rule, both desktop and mobile Lotties overlap. */
        .lottie-animation-9:not(.is-mobile),
        .desktop-bg-video-code.is-desktop {
          display: none !important;
        }

        /* Show mobile Lotties properly */
        .lottie-animation-9.is-mobile,
        .mobile-bg-video-code.is-mobile {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          position: absolute !important;
          inset: 0 !important;
        }
        .lottie-animation-9.is-mobile svg {
          width: 100% !important;
          height: 100% !important;
        }

        /* Fix drawer on mobile */
        .model-drawer-wrap {
          contain: none !important;
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
        }
        .w-tab-pane { contain: none !important; }

        /* Prevent blank sections on mobile */
        .model-drawer-wrap:not(.is-active),
        .w-tab-pane:not(.w--tab-active) {
          content-visibility: visible !important;
        }

        /* Mobile images */
        .tab_img-wrapper .img,
        .tab_img-wrapper .picture,
        .tab_img-wrapper .picture-3 {
          object-fit: contain !important;
          width: 100% !important;
          height: auto !important;
          max-height: 100% !important;
        }

        /* Mobile outcome wrapper */
        .outcome_wrapper { grid-template-columns: 1fr !important; }
        .outcome_wrapper.is-mobile { display: grid !important; }
        .outcome_wrapper:not(.is-mobile) { display: none !important; }

        /* Mobile tab content */
        .tab_content-wrap,
        .tab_content-wrap.is-2,
        .tab_content-wrap.is-4,
        .tab_content-wrap.is-6 {
          grid-template-columns: 1fr !important;
        }
      }

      @media screen and (max-width: 767px) {
        .tab_img-wrapper { height: 50dvh !important; }
      }

      @media screen and (max-width: 479px) {
        .tab_img-wrapper { height: 45dvh !important; }
        .tab_text-wrap { padding: 1rem 0.75rem !important; }
      }

      /* ── Minimal GPU hints — only for continuously animated elements ── */
      #mainCanvas {
        will-change: contents;
        transform: translateZ(0);
      }
    </style>
  `;
  html = html.replace("</head>", `${injectedStyles}</head>`);

  // ── Preconnect hints ──
  const preconnectHints = `
    <link rel="preconnect" href="https://cdn.pixelbin.io" crossorigin>
    <link rel="preconnect" href="https://cdn.prod.website-files.com" crossorigin>
    <link rel="preconnect" href="https://d3e54v103j8qbb.cloudfront.net" crossorigin>
    <link rel="preconnect" href="https://374g5f.csb.app" crossorigin>
  `;
  html = html.replace('<head>', `<head>${preconnectHints}`);

  // ── Remove duplicate GSAP loads ──
  html = html.replace(
    /<script\s+src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/3\.11\.3\/gsap\.min\.js"[^>]*><\/script>/gi,
    '<!-- GSAP duplicate removed for performance -->'
  );
  html = html.replace(
    /<script\s+src="https:\/\/cdn\.jsdelivr\.net\/npm\/gsap@3\.12\.5\/dist\/gsap\.min\.js"[^>]*><\/script>/gi,
    '<!-- GSAP duplicate removed for performance -->'
  );

  // ── Defer non-critical scripts ──
  html = html.replace(
    /(<script\s+src="[^"]*clarity_script[^"]*\.js")/gi,
    '$1 defer'
  );
  html = html.replace(
    /(<script\s+src="https:\/\/unpkg\.com\/@barba\/core")/gi,
    '$1 defer'
  );

  // ── Device-aware Lottie stripping ──
  // Strip data-src from wrong-variant Lotties so Webflow IX2 never downloads them.
  // Mobile saves ~22 MB, desktop saves ~13.8 MB.
  if (isMobile) {
    html = html.replace(
      /(<div[^>]*class="[^"]*lottie-animation-9(?![^"]*is-mobile)[^"]*"[^>]*?)\s+data-src="[^"]*"/gi,
      '$1 data-src-stripped="desktop"'
    );
  } else {
    html = html.replace(
      /(<div[^>]*class="[^"]*lottie-animation-9[^"]*is-mobile[^"]*"[^>]*?)\s+data-src="[^"]*"/gi,
      '$1 data-src-stripped="mobile"'
    );
  }

  // ── Minimal JS injection ──
  const injectedScript = `
    <script>
      // ── VIDEO URL INTERCEPTOR ──
      // Maps original CDN URLs to optimized /manus-storage/ versions (74% smaller).
      // Must run before jscanvas.js loads.
      (function interceptVideoUrls() {
        var P = 'https://cdn.pixelbin.io/v2/';
        var N = 'nameless-waterfall-bf6e98/original/JCP_Editions/';
        var F = 'falling-surf-7c8bb8/original/webflow-team/jcp-editions/2026/';
        var urlMap = {};
        urlMap[P+N+'Mall_Loop.mp4'] = '/manus-storage/mall_loop_optimized_082bf458.mp4';
        urlMap[P+F+'Payment_loop_1_(1)_(1).mp4'] = '/manus-storage/closeup_payment_loop_1_opt_0f0de02d.mp4';
        urlMap[P+N+'Loop_1.mp4'] = '/manus-storage/closeup_loop_1_security_opt_15c6d183.mp4';
        urlMap[P+N+'Loop_2.mp4'] = '/manus-storage/closeup_loop_2_payment_opt_3fd7023f.mp4';
        urlMap[P+N+'Loop_3_(1).mp4'] = '/manus-storage/closeup_loop_3_engagement_opt_e6941743.mp4';
        urlMap[P+N+'Loop_4_(1).mp4'] = '/manus-storage/closeup_loop_4_intelligence_opt_c4dabcae.mp4';
        urlMap[P+N+'Loop_5_(1).mp4'] = '/manus-storage/closeup_loop_5_build_opt_ef4b54a2.mp4';
        urlMap[P+N+'Loop_6_(1).mp4'] = '/manus-storage/closeup_loop_6_storefront_opt_e241f98e.mp4';

        var descriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
        if (descriptor && descriptor.set) {
          var originalSet = descriptor.set;
          Object.defineProperty(HTMLMediaElement.prototype, 'src', {
            get: descriptor.get,
            set: function(val) {
              var mapped = urlMap[val];
              originalSet.call(this, mapped || val);
            },
            configurable: true,
            enumerable: true
          });
        }
      })();

      // ── LOADER REMOVAL ──
      try { localStorage.setItem("loaderShown", "true"); } catch(e) {}
      (function removeLoaderDOM() {
        function doRemove() {
          var el = document.getElementById('siteLoader');
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', doRemove);
        } else {
          doRemove();
        }
      })();

      // ── iOS Safari: playsinline on all videos ──
      (function fixIOSVideos() {
        function addPlaysinline() {
          document.querySelectorAll('video').forEach(function(v) {
            v.setAttribute('playsinline', '');
            v.setAttribute('webkit-playsinline', '');
          });
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', addPlaysinline);
        } else {
          addPlaysinline();
        }
        // Watch for dynamically added videos
        var obs = new MutationObserver(function(mutations) {
          var found = false;
          for (var i = 0; i < mutations.length; i++) {
            var nodes = mutations[i].addedNodes;
            for (var j = 0; j < nodes.length; j++) {
              if (nodes[j].nodeType === 1) {
                if (nodes[j].tagName === 'VIDEO') { found = true; break; }
                if (nodes[j].querySelectorAll && nodes[j].querySelectorAll('video').length) { found = true; break; }
              }
            }
            if (found) break;
          }
          if (found) addPlaysinline();
        });
        document.addEventListener('DOMContentLoaded', function() {
          obs.observe(document.body, { childList: true, subtree: true });
        });
      })();

      // ── Safari: user interaction unlock for autoplay ──
      (function safariUnlock() {
        var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ||
          (/AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent));
        if (!isSafari) return;

        // Force-remove loader DOM after 3s as safety net
        setTimeout(function() {
          var el = document.getElementById('siteLoader');
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }, 3000);

        var unlocked = false;
        function unlock() {
          if (unlocked) return;
          unlocked = true;
          document.querySelectorAll('video').forEach(function(v) {
            if (v.paused && v.muted) v.play().catch(function() {});
          });
          document.removeEventListener('touchstart', unlock);
          document.removeEventListener('click', unlock);
        }
        document.addEventListener('touchstart', unlock, { once: true, passive: true });
        document.addEventListener('click', unlock, { once: true });
      })();

      // ── iOS: WebGL high-performance GPU hint ──
      (function patchWebGL() {
        var orig = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type, attrs) {
          if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
            attrs = attrs || {};
            if (!attrs.powerPreference) attrs.powerPreference = 'high-performance';
          }
          return orig.call(this, type, attrs);
        };
      })();

      // ── Kill all audio ──
      (function killAudio() {
        function removeAudio() {
          document.querySelectorAll('audio, [data-ta-audio]').forEach(function(el) {
            if (el.pause) el.pause();
            el.src = '';
            el.remove();
          });
        }
        function muteVideos() {
          document.querySelectorAll('video').forEach(function(v) {
            v.muted = true;
            v.volume = 0;
          });
        }

        // Override AudioContext
        var Orig = window.AudioContext || window.webkitAudioContext;
        if (Orig) {
          var Silent = function() {
            var ctx = new Orig();
            var gain = ctx.createGain();
            gain.gain.value = 0;
            gain.connect(ctx.destination);
            var origCreate = ctx.createMediaElementSource.bind(ctx);
            ctx.createMediaElementSource = function(el) {
              var src = origCreate(el);
              src.connect(gain);
              return src;
            };
            return ctx;
          };
          window.AudioContext = Silent;
          if (window.webkitAudioContext) window.webkitAudioContext = Silent;
        }

        // Override Audio constructor
        var OrigAudio = window.Audio;
        window.Audio = function(src) {
          var a = new OrigAudio(src);
          a.muted = true;
          a.volume = 0;
          a.play = function() { return Promise.resolve(); };
          return a;
        };
        window.Audio.prototype = OrigAudio.prototype;

        // Block audio file fetches
        var origFetch = window.fetch;
        window.fetch = function(url, opts) {
          if (typeof url === 'string' && /\\.(mp3|ogg|wav)$/i.test(url)) {
            return Promise.resolve(new Response('', { status: 200 }));
          }
          return origFetch.apply(this, arguments);
        };

        removeAudio();
        muteVideos();
        document.addEventListener('DOMContentLoaded', function() {
          removeAudio();
          muteVideos();
          // Hide audio UI
          document.querySelectorAll('.ta-player, .sound-wrapper, .mute_btn').forEach(function(el) {
            el.style.display = 'none';
          });
        });
      })();

      // ── Lottie play/pause observer (save CPU on off-screen animations) ──
      (function lottiePause() {
        document.addEventListener('DOMContentLoaded', function() {
          // Wait for Webflow IX2 to initialize Lotties
          setTimeout(function() {
            var lotties = document.querySelectorAll('[data-animation-type="lottie"]');
            if (!lotties.length) return;
            var observer = new IntersectionObserver(function(entries) {
              entries.forEach(function(entry) {
                var inst = entry.target._lottie || entry.target._jcpLottieInstance;
                if (!inst) return;
                if (entry.isIntersecting) {
                  if (inst.isPaused) inst.play();
                } else {
                  if (!inst.isPaused) inst.pause();
                }
              });
            }, { rootMargin: '200px 0px', threshold: 0 });
            lotties.forEach(function(el) { observer.observe(el); });
          }, 3000);
        });
      })();

      // ── Lazy video loading for drawer videos ──
      (function lazyDrawerVideos() {
        document.addEventListener('DOMContentLoaded', function() {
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

          function loadVideosIn(container) {
            container.querySelectorAll('video[data-lazy-src]').forEach(function(v) {
              v.src = v.getAttribute('data-lazy-src');
              v.removeAttribute('data-lazy-src');
              v.load();
              var tabPane = v.closest('.w-tab-pane');
              if (!tabPane || tabPane.classList.contains('w--tab-active')) {
                if (v.hasAttribute('autoplay') || v.autoplay) {
                  v.play().catch(function() {});
                }
              }
            });
          }

          // Watch for drawer/tab activation
          var obs = new MutationObserver(function(mutations) {
            mutations.forEach(function(m) {
              if (m.type === 'attributes' && m.attributeName === 'class') {
                var el = m.target;
                var isActive = el.classList.contains('w--tab-active') ||
                               el.classList.contains('is-active') ||
                               el.classList.contains('is-open');
                if (isActive) {
                  var drawer = el.closest('.model-drawer-wrap');
                  if (drawer) {
                    loadVideosIn(drawer);
                  } else {
                    loadVideosIn(el);
                    var tabs = el.closest('.w-tabs');
                    if (tabs) loadVideosIn(tabs);
                  }
                  el.querySelectorAll('video').forEach(function(v) {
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
            obs.observe(el, { attributes: true, attributeFilter: ['class'] });
          });
        });
      })();

      // ── Arrow key navigation ──
      (function arrowNav() {
        function findActiveSwiper() {
          var els = document.querySelectorAll('.model-swiper');
          for (var i = 0; i < els.length; i++) {
            var drawer = els[i].closest('.model-drawer-wrap, .model-drawer, [class*="drawer"]');
            if (drawer) {
              var s = window.getComputedStyle(drawer);
              if (s.display === 'none' || s.visibility === 'hidden') continue;
            }
            if (els[i].offsetParent !== null && els[i].swiper) return els[i];
          }
          return null;
        }

        function handleKey(key) {
          if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(key) === -1) return;
          var el = findActiveSwiper();
          if (!el || !el.swiper) return;

          if (key === 'ArrowLeft' || key === 'ArrowRight') {
            key === 'ArrowRight' ? el.swiper.slideNext() : el.swiper.slidePrev();
            return;
          }

          var activeSlide = el.querySelector('.swiper-slide-active');
          if (!activeSlide) return;
          var tabMenu = activeSlide.querySelector('.w-tab-menu');
          if (!tabMenu) return;
          var links = Array.prototype.slice.call(tabMenu.querySelectorAll('.w-tab-link'));
          if (links.length < 2) return;
          var cur = -1;
          for (var j = 0; j < links.length; j++) {
            if (links[j].classList.contains('w--current')) { cur = j; break; }
          }
          if (cur === -1) return;
          var next = key === 'ArrowDown' ? (cur + 1) % links.length : (cur - 1 + links.length) % links.length;
          links[next].click();
        }

        document.addEventListener('keydown', function(e) {
          if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key) === -1) return;
          var tag = (e.target || e.srcElement).tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
          e.preventDefault();
          handleKey(e.key);
        });

        window.addEventListener('message', function(e) {
          if (e.data && e.data.type === 'jcp-arrow-key') handleKey(e.data.key);
        });
      })();

      // ── Safety-net click interceptor ──
      document.addEventListener("click", function(e) {
        var t = e.target;
        while (t && t.tagName !== "A") t = t.parentElement;
        if (!t || !t.href) return;
        var h = t.href;
        var wm = h.match(/jiocommerce-v2\\.webflow\\.io\\/editions\\/(?:edition-)?(\\d{4})(\\/.*)?$/);
        if (wm) { e.preventDefault(); e.stopPropagation(); window.location.href = "/editions/" + wm[1] + (wm[2] || ""); return; }
        var pm = h.match(/\\/api\\/editions-proxy\\/(\\d{4})(\\/.*)?$/);
        if (pm) { e.preventDefault(); e.stopPropagation(); window.location.href = "/editions/" + pm[1] + (pm[2] || ""); }
      }, true);
    </script>
  `;
  html = html.replace(
    /(<body[^>]*>)/i,
    `$1${injectedScript}`
  );

  // ── Strip audio from HTML ──
  html = html.replace(
    /data-audio-src="[^"]*\.mp3[^"]*"/gi,
    'data-audio-src=""'
  );
  html = html.replace(
    /<audio[^>]*data-ta-audio[^>]*><\/audio>/gi,
    ''
  );

  // ── Loader video: skipped (loader is hidden) ──
  const originalLoaderVideoUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Homepage_Mall_Loader_(2).mp4';
  const optimizedMp4Url = '/manus-storage/loader_optimized_7cfd5898.mp4';
  const optimizedWebmUrl = '/manus-storage/loader_optimized_4fcd8f28.webm';

  // ── Replace Mall_Loop.mp4 with optimized version ──
  const originalMallLoopUrl = 'https://cdn.pixelbin.io/v2/nameless-waterfall-bf6e98/original/JCP_Editions/Mall_Loop.mp4';
  const optimizedMallLoopMp4 = '/manus-storage/mall_loop_optimized_082bf458.mp4';
  html = html.replace(originalMallLoopUrl, optimizedMallLoopMp4);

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
  return subpage ? `${basePath}/${subpage}` : basePath;
}

/**
 * Determine the request origin for link rewriting.
 */
function getRequestOrigin(req: Request): string {
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "jiocommerce.io";
  return `${proto}://${host}`;
}

// Pre-warm cache on server start
function warmCache() {
  const origins = ['https://jiocommerce.io', 'https://jiocommerce-v2.manus.space'];
  const editions = ['2026', '2025', '2024'];
  const devices = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile'
  ];

  let delay = 2000;
  for (const edition of editions) {
    const webflowPath = EDITION_MAP[edition];
    if (!webflowPath) continue;
    for (const origin of origins) {
      for (const ua of devices) {
        setTimeout(() => {
          fetchWebflowPage(webflowPath, origin, ua)
            .then(() => console.log(`[CacheWarm] Cached ${edition} for ${origin} (${isMobileUA(ua) ? 'mobile' : 'desktop'})`))
            .catch(err => console.warn(`[CacheWarm] Failed ${edition}: ${err.message}`));
        }, delay);
        delay += 3000;
      }
    }
  }
}

setTimeout(warmCache, 1000);

export function registerEditionsProxyRoutes(app: Router) {
  // Direct edition routes (no iframe)
  app.get("/editions/:year(\\d{4})", async (req: Request, res: Response) => {
    const { year } = req.params;
    const webflowPath = resolveWebflowPath(year);
    if (!webflowPath) {
      return (req as any).next?.() || res.status(404).send("Edition not found");
    }
    try {
      const origin = getRequestOrigin(req);
      const ua = req.headers["user-agent"] || "";
      const html = await fetchWebflowPage(webflowPath, origin, ua);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=1800, stale-while-revalidate=300");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsDirect] Error fetching ${year}:`, error.message);
      res.status(502).json({ error: "Failed to load edition page" });
    }
  });

  // API proxy routes (for iframe usage)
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
      res.setHeader("Cache-Control", "public, max-age=1800, stale-while-revalidate=300");
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}:`, error.message);
      res.status(502).json({ error: "Failed to load edition page" });
    }
  });

  // Subpage routes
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
      res.setHeader("Cache-Control", "public, max-age=1800, stale-while-revalidate=300");
      res.removeHeader("X-Frame-Options");
      res.send(html);
    } catch (error: any) {
      console.error(`[EditionsProxy] Error fetching ${year}/${subpage}:`, error.message);
      res.status(502).json({ error: "Failed to load edition subpage" });
    }
  });
}
