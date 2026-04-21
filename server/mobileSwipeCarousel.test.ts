import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';

const ROUTER_PATH = join(__dirname, 'routers/editionsProxyRouter.ts');

async function getRouterSource(): Promise<string> {
  return readFile(ROUTER_PATH, 'utf-8');
}

describe('Mobile swipe carousel: CSS (card-track approach)', () => {
  it('should have jcp-carousel-active class that activates the flex row layout', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content');
  });

  it('should set w-tab-content to flex row with overflow hidden when active', async () => {
    const src = await getRouterSource();
    // Find the carousel-active CSS block
    const cssBlock = src.substring(
      src.indexOf('.autoplay-tabs.jcp-carousel-active > .w-tab-content'),
      src.indexOf('/* Tab menu (bottom dots)')
    );
    expect(cssBlock).toContain('display: flex !important');
    expect(cssBlock).toContain('flex-direction: row !important');
    expect(cssBlock).toContain('flex-wrap: nowrap !important');
    expect(cssBlock).toContain('overflow: hidden !important');
    expect(cssBlock).toContain('width: 100% !important');
  });

  it('should make all w-tab-pane children visible with width:100% and flex-shrink:0', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane');
    const cssBlock = src.substring(
      src.indexOf('.autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane'),
      src.indexOf('/* Kill Webflow tram')
    );
    expect(cssBlock).toContain('display: block !important');
    expect(cssBlock).toContain('visibility: visible !important');
    expect(cssBlock).toContain('width: 100% !important');
    expect(cssBlock).toContain('flex: 0 0 100% !important');
  });

  it('should kill Webflow tram transitions on panes when carousel is active', async () => {
    const src = await getRouterSource();
    expect(src).toContain('transition: none !important');
  });

  it('should scope carousel CSS to max-width: 768px media query', async () => {
    const src = await getRouterSource();
    const match = src.match(/@media screen and \(max-width: 768px\)[\s\S]*?jcp-carousel-active/);
    expect(match).not.toBeNull();
  });

  it('should have will-change: transform on the track container', async () => {
    const src = await getRouterSource();
    expect(src).toContain('will-change: transform !important');
  });
});

describe('Mobile swipe carousel: JS engine (card-track approach)', () => {
  it('should define setupMobileSwipe IIFE', async () => {
    const src = await getRouterSource();
    expect(src).toContain('setupMobileSwipe');
  });

  it('should guard with window.innerWidth > 768 check', async () => {
    const src = await getRouterSource();
    expect(src).toContain('if (window.innerWidth > 768) return');
  });

  it('should use 20% snap threshold', async () => {
    const src = await getRouterSource();
    expect(src).toContain('SNAP_THRESHOLD = 0.20');
  });

  it('should use 350ms animation duration', async () => {
    const src = await getRouterSource();
    expect(src).toContain('ANIM_DURATION = 350');
  });

  it('should define SNAP_EASING with 0.35s cubic-bezier', async () => {
    const src = await getRouterSource();
    expect(src).toContain("SNAP_EASING = 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)'");
  });

  it('should track per-section state with sectionIndices', async () => {
    const src = await getRouterSource();
    expect(src).toContain('sectionIndices = {}');
  });

  it('should use getBoundingClientRect for container width calculation', async () => {
    const src = await getRouterSource();
    expect(src).toContain('getBoundingClientRect().width');
    // Should appear multiple times: in activateCarousel, snapTo, and touchstart
    const matches = src.match(/getBoundingClientRect\(\)\.width/g);
    expect(matches).not.toBeNull();
    expect(matches!.length).toBeGreaterThanOrEqual(3);
  });

  it('should register touchstart, touchmove, touchend, touchcancel events', async () => {
    const src = await getRouterSource();
    expect(src).toContain("document.addEventListener('touchstart'");
    expect(src).toContain("document.addEventListener('touchmove'");
    expect(src).toContain("document.addEventListener('touchend'");
    expect(src).toContain("document.addEventListener('touchcancel'");
  });

  it('should use translateX for track positioning', async () => {
    const src = await getRouterSource();
    expect(src).toContain("translateX(");
  });

  it('should calculate translateX as -(currentIndex * containerWidth) + dragDelta', async () => {
    const src = await getRouterSource();
    expect(src).toContain('-(currentIdx * _containerWidth)');
    expect(src).toContain('baseOffset + dragDelta');
  });

  it('should call preventDefault on touchmove for horizontal swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('e.preventDefault()');
  });

  it('should have touchmove listener with passive: false', async () => {
    const src = await getRouterSource();
    expect(src).toContain("{ passive: false }");
  });

  it('should implement rubber-band effect at edges', async () => {
    const src = await getRouterSource();
    expect(src).toContain('dragDelta * 0.3');
  });

  it('should have activateCarousel and deactivateCarousel functions', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function activateCarousel(');
    expect(src).toContain('function deactivateCarousel(');
  });

  it('should sync w--current and w--tab-active classes manually', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function syncTabLinks(');
    expect(src).toContain("classList.add('w--current')");
    expect(src).toContain("classList.add('w--tab-active')");
  });

  it('should have snapTo function for animated snapping', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function snapTo(');
  });

  it('should navigate to next/prev sub-section at boundaries', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function goNextSection()');
    expect(src).toContain('function goPrevSection()');
    expect(src).toContain("activeDrawer.querySelector('.my-next')");
    expect(src).toContain("activeDrawer.querySelector('.my-prev')");
  });

  it('should use direction locking to distinguish horizontal vs vertical swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_directionLocked');
    expect(src).toContain('_isHorizontal');
    expect(src).toContain('_isHorizontal = absDx > absDy');
  });

  it('should set transition to none during finger drag', async () => {
    const src = await getRouterSource();
    const touchMoveSection = src.substring(
      src.indexOf("document.addEventListener('touchmove'"),
      src.indexOf("function handleTouchEnd")
    );
    expect(touchMoveSection).toContain("style.transition = 'none'");
  });

  it('should only activate inside an open drawer', async () => {
    const src = await getRouterSource();
    expect(src).toContain("drawerWrap.classList.contains('is-open')");
  });

  it('should watch for drawer opens and swiper slide changes', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function onSlideChange()');
    expect(src).toContain('function watchSwiperChanges()');
    expect(src).toContain("el.swiper.on('slideChange'");
  });

  it('should intercept tab link clicks to sync carousel position', async () => {
    const src = await getRouterSource();
    expect(src).toContain("var link = e.target.closest('.w-tab-link')");
  });

  it('should reset sectionIndices when drawer opens', async () => {
    const src = await getRouterSource();
    // sectionIndices should be reset to {} when a drawer opens
    const drawerSection = src.substring(
      src.indexOf('Watch for drawer opens'),
      src.indexOf('Watch for swiper slide changes')
    );
    expect(drawerSection).toContain('sectionIndices = {}');
  });
});
