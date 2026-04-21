import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';

const ROUTER_PATH = join(__dirname, 'routers/editionsProxyRouter.ts');

async function getRouterSource(): Promise<string> {
  return readFile(ROUTER_PATH, 'utf-8');
}

describe('Mobile swipe: Simple gesture detection → click Webflow tab link', () => {
  it('should define setupMobileSwipe IIFE', async () => {
    const src = await getRouterSource();
    expect(src).toContain('setupMobileSwipe');
  });

  it('should guard with window.innerWidth > 768 check', async () => {
    const src = await getRouterSource();
    expect(src).toContain('if (window.innerWidth > 768) return');
  });

  it('should define a SWIPE_THRESHOLD for minimum swipe distance', async () => {
    const src = await getRouterSource();
    expect(src).toContain('SWIPE_THRESHOLD');
  });

  it('should register touchstart, touchmove, touchend, touchcancel events', async () => {
    const src = await getRouterSource();
    expect(src).toContain("document.addEventListener('touchstart'");
    expect(src).toContain("document.addEventListener('touchmove'");
    expect(src).toContain("document.addEventListener('touchend'");
    expect(src).toContain("document.addEventListener('touchcancel'");
  });

  it('should call preventDefault on touchmove for horizontal swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('e.preventDefault()');
  });

  it('should have touchmove listener with passive: false', async () => {
    const src = await getRouterSource();
    expect(src).toContain('{ passive: false }');
  });

  it('should use direction locking to distinguish horizontal vs vertical swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_directionLocked');
    expect(src).toContain('_isHorizontal');
  });

  it('should only activate inside an open drawer', async () => {
    const src = await getRouterSource();
    expect(src).toContain("drawerWrap.classList.contains('is-open')");
  });

  it('should find the active tab context with tab links and current index', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function findActiveTabContext()');
    expect(src).toContain("classList.contains('w--current')");
  });

  it('should click the next/prev .w-tab-link on swipe using clickTabLinkSafe', async () => {
    const src = await getRouterSource();
    // Uses clickTabLinkSafe to prevent Swiper slide change when clicking tab links
    expect(src).toContain('function clickTabLinkSafe(link, swiperEl)');
    // On swipe left, click the next tab link safely
    expect(src).toContain('clickTabLinkSafe(nextLink, ctx.swiperEl)');
    expect(src).toContain('ctx.links[ctx.currentIdx + 1]');
    // On swipe right, click the previous tab link safely
    expect(src).toContain('clickTabLinkSafe(prevLink, ctx.swiperEl)');
    expect(src).toContain('ctx.links[ctx.currentIdx - 1]');
    // Locks Swiper before clicking and restores after
    expect(src).toContain('swiper.allowSlideNext = false');
    expect(src).toContain('swiper.allowSlidePrev = false');
    expect(src).toContain('swiper.slideTo(savedIdx, 0, false)');
  });

  it('should navigate to next/prev sub-section at boundaries using Swiper API', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function goNextSection()');
    expect(src).toContain('function goPrevSection()');
    // Uses Swiper API directly (slideNext/slidePrev) since allowTouchMove is disabled
    expect(src).toContain('swiper.slideNext()');
    expect(src).toContain('swiper.slidePrev()');
    // Falls back to button click if Swiper API not available
    expect(src).toContain("'.my-next'");
    expect(src).toContain("'.my-prev'");
  });

  it('should have a cooldown to prevent rapid-fire swipes', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_cooldown');
  });

  it('should handle single-card sections (swipe advances to next/prev subsection)', async () => {
    const src = await getRouterSource();
    // findActiveTabContext should skip sections with 0 tab links but allow 1-card sections
    expect(src).toContain('links.length < 1');
  });

  it('should check for disabled swiper buttons before section navigation', async () => {
    const src = await getRouterSource();
    expect(src).toContain("classList.contains('swiper-button-disabled')");
  });

  it('should capture tab context at touchstart to avoid autoplay race condition', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_touchStartCtx');
    expect(src).toContain('_touchStartCtx = ctx');
  });
});

describe('Disable Refokus automatic-tabs on mobile', () => {
  it('should define disableRefokusAutoplay IIFE inside setupMobileSwipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('disableRefokusAutoplay');
  });

  it('should remove the Refokus script tag from the DOM', async () => {
    const src = await getRouterSource();
    expect(src).toContain('script[src*="refokus"]');
    expect(src).toContain('script[src*="automatic-tabs"]');
    expect(src).toContain('s.parentNode.removeChild(s)');
  });

  it('should strip r-automatic-tabs attributes from all elements', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function stripAutoTabAttrs()');
    expect(src).toContain("querySelectorAll('[r-automatic-tabs]')");
    expect(src).toContain("removeAttribute('r-automatic-tabs')");
  });

  it('should store disabled duration in data attribute for debugging', async () => {
    const src = await getRouterSource();
    expect(src).toContain("setAttribute('data-r-automatic-tabs-disabled'");
  });

  it('should clear all existing timeouts as nuclear option', async () => {
    const src = await getRouterSource();
    // Clears all timeout IDs up to the current max
    expect(src).toContain('clearTimeout(i)');
    expect(src).toContain('for (var i = 0; i < maxId; i++)');
  });

  it('should monkey-patch setTimeout to block Refokus autoplay timers', async () => {
    const src = await getRouterSource();
    expect(src).toContain('var _origSetTimeout = window.setTimeout');
    expect(src).toContain('window.setTimeout = function');
    // Should check for .click() pattern in callback source
    expect(src).toContain("fnStr.indexOf('.click()')");
  });

  it('should re-strip attributes when drawers open', async () => {
    const src = await getRouterSource();
    // The disableRefokusAutoplay function watches for drawer open
    expect(src).toContain("wrap.classList.contains('is-open')");
    expect(src).toContain('setTimeout(stripAutoTabAttrs');
  });

  it('should skip auto-advance MutationObserver on mobile', async () => {
    const src = await getRouterSource();
    // The setupAutoAdvance observer should bail out on mobile
    expect(src).toContain('// On mobile, autoplay is disabled');
    expect(src).toContain('if (window.innerWidth <= 768)');
  });
});

describe('Disable Swiper native touch handling on mobile', () => {
  it('should define disableSwiperTouch IIFE', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function disableAllSwiperTouch()');
    expect(src).toContain("querySelectorAll('.model-swiper')");
  });

  it('should disable allowTouchMove and simulateTouch on all swipers', async () => {
    const src = await getRouterSource();
    expect(src).toContain('sw.allowTouchMove = false');
    expect(src).toContain('sw.params.allowTouchMove = false');
    expect(src).toContain('sw.params.simulateTouch = false');
  });

  it('should re-disable when drawers open and on DOM mutations', async () => {
    const src = await getRouterSource();
    // Re-disable on drawer open
    expect(src).toContain('disableAllSwiperTouch()');
    // Watch for new .model-swiper elements
    expect(src).toContain('childList: true, subtree: true');
  });
});

describe('Overlay visibility management when drawer is open', () => {
  it('should hide #dragHint via CSS when body has jcp-drawer-open class', async () => {
    const src = await getRouterSource();
    expect(src).toContain('body.jcp-drawer-open #dragHint');
    expect(src).toContain('display: none !important');
  });

  it('should only hide .jcp-pct-loader via CSS when it has completed (jcp-pct-hidden)', async () => {
    const src = await getRouterSource();
    // The CSS rule should target the completed loader, not the running one
    expect(src).toContain('body.jcp-drawer-open .jcp-pct-loader.jcp-pct-hidden');
  });

  it('should use the existing jcp-drawer-open class set by fixDrawerClose', async () => {
    const src = await getRouterSource();
    // fixDrawerClose adds/removes jcp-drawer-open on body when drawer opens/closes
    expect(src).toContain("classList.add('jcp-drawer-open')");
    expect(src).toContain("classList.remove('jcp-drawer-open')");
  });

  it('should define _jcpToggleOverlays helper that checks loader completion state', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function _jcpToggleOverlays(hide)');
    // Should check if loader is done before hiding
    expect(src).toContain("loader.classList.contains('jcp-pct-hidden')");
  });

  it('should NOT hide the loader while it is still animating', async () => {
    const src = await getRouterSource();
    // The toggle function should skip hiding an in-progress loader
    expect(src).toContain("Loader still running");
  });

  it('should call _jcpToggleOverlays from fixDrawerClose MutationObserver', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_jcpToggleOverlays(isOpen)');
  });

  it('should call _jcpToggleOverlays from watchModalWrappers poller', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_jcpToggleOverlays(!!isShowing)');
  });

  it('should observe class, aria-hidden, and style attributes on drawer', async () => {
    const src = await getRouterSource();
    expect(src).toContain("attributeFilter: ['class', 'aria-hidden', 'style']");
  });
});

describe('Percentage loader completion and drag hint sequencing', () => {
  it('should use both class and ID selectors for site-loader detection', async () => {
    const src = await getRouterSource();
    // checkLoaderGone should use both selectors
    expect(src).toContain("document.querySelector('.site-loader') || document.getElementById('siteLoader')");
  });

  it('should have an 8s fallback timeout for loader completion', async () => {
    const src = await getRouterSource();
    // Reduced from 20s to 8s to ensure loader completes before user interacts
    expect(src).toContain('}, 8000)');
    expect(src).toContain('targetPct = 100');
  });

  it('should show drag hint only after percentage loader completes', async () => {
    const src = await getRouterSource();
    // showPill checks for jcp-pct-hidden class on the loader
    expect(src).toContain("pctLoader.classList.contains('jcp-pct-hidden')");
    expect(src).toContain("Loader still running, don't show pill yet");
  });

  it('should retry drag hint setup up to 40 attempts to account for loader completion time', async () => {
    const src = await getRouterSource();
    expect(src).toContain('attempts > 40');
  });

  it('should add jcp-pct-hidden class when loader reaches 100%', async () => {
    const src = await getRouterSource();
    expect(src).toContain("loader.classList.add('jcp-pct-hidden')");
  });
});
