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

  it('should click the next/prev .w-tab-link on swipe', async () => {
    const src = await getRouterSource();
    // On swipe left, click the next tab link
    expect(src).toContain('ctx.links[ctx.currentIdx + 1].click()');
    // On swipe right, click the previous tab link
    expect(src).toContain('ctx.links[ctx.currentIdx - 1].click()');
  });

  it('should navigate to next/prev sub-section at boundaries', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function goNextSection()');
    expect(src).toContain('function goPrevSection()');
    expect(src).toContain("activeDrawer.querySelector('.my-next')");
    expect(src).toContain("activeDrawer.querySelector('.my-prev')");
  });

  it('should have a cooldown to prevent rapid-fire swipes', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_cooldown');
  });

  it('should skip single-card sections (no swipe needed)', async () => {
    const src = await getRouterSource();
    // findActiveTabContext should skip sections with < 2 tab links
    expect(src).toContain('links.length < 2');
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

describe('Disable Webflow autoplay on mobile', () => {
  it('should define disableWebflowAutoplay IIFE inside setupMobileSwipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('disableWebflowAutoplay');
  });

  it('should set data-duration-in to 999999999 on all tab widgets', async () => {
    const src = await getRouterSource();
    expect(src).toContain("el.setAttribute('data-duration-in', '999999999')");
  });

  it('should set data-duration-out to 0 on all tab widgets', async () => {
    const src = await getRouterSource();
    expect(src).toContain("el.setAttribute('data-duration-out', '0')");
  });

  it('should target .w-tabs, .autoplay-tabs, and [data-duration-in] elements', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.w-tabs, .autoplay-tabs, [data-duration-in]');
  });

  it('should try to destroy Webflow tabs module on mobile', async () => {
    const src = await getRouterSource();
    expect(src).toContain('tabsModule.destroy');
    expect(src).toContain('Webflow.require');
  });

  it('should run killAutoplay multiple times with setTimeout for Webflow re-initialization', async () => {
    const src = await getRouterSource();
    expect(src).toContain('setTimeout(killAutoplay, 500)');
    expect(src).toContain('setTimeout(killAutoplay, 1500)');
    expect(src).toContain('setTimeout(killAutoplay, 3000)');
  });

  it('should re-run killAutoplay when drawer opens', async () => {
    const src = await getRouterSource();
    // The disableWebflowAutoplay function watches for drawer open
    expect(src).toContain("wrap.classList.contains('is-open')");
  });

  it('should skip auto-advance MutationObserver on mobile', async () => {
    const src = await getRouterSource();
    // The setupAutoAdvance observer should bail out on mobile
    expect(src).toContain('// On mobile, autoplay is disabled');
    expect(src).toContain('if (window.innerWidth <= 768)');
  });
});
