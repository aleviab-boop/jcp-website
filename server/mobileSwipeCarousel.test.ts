import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';

const ROUTER_PATH = join(__dirname, 'routers/editionsProxyRouter.ts');

async function getRouterSource(): Promise<string> {
  return readFile(ROUTER_PATH, 'utf-8');
}

describe('Mobile swipe carousel: CSS', () => {
  it('should have carousel CSS scoped to .jcp-carousel-active class', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active');
  });

  it('should override .w-tab-content to flex row when carousel is active', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content');
    expect(src).toContain('display: flex !important');
    expect(src).toContain('flex-direction: row !important');
    expect(src).toContain('flex-wrap: nowrap !important');
  });

  it('should make all .w-tab-pane children visible with 100% width', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane');
    expect(src).toContain('flex: 0 0 100% !important');
  });

  it('should kill Webflow tram transitions when carousel is active', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane *');
    expect(src).toContain('transition: none !important');
  });

  it('should set touch-action: pan-y on the carousel container', async () => {
    const src = await getRouterSource();
    expect(src).toContain('touch-action: pan-y !important');
  });

  it('should scope carousel CSS to max-width: 768px media query', async () => {
    const src = await getRouterSource();
    // The carousel CSS block should be inside a 768px media query
    const carouselCssMatch = src.match(/@media screen and \(max-width: 768px\)[\s\S]*?jcp-carousel-active/);
    expect(carouselCssMatch).not.toBeNull();
  });
});

describe('Mobile swipe carousel: JS engine', () => {
  it('should define setupMobileCarousel IIFE', async () => {
    const src = await getRouterSource();
    expect(src).toContain('setupMobileCarousel');
  });

  it('should guard with window.innerWidth > 768 check', async () => {
    const src = await getRouterSource();
    expect(src).toContain('if (window.innerWidth > 768) return');
  });

  it('should track per-section indices in sectionIndices object', async () => {
    const src = await getRouterSource();
    expect(src).toContain('var sectionIndices = {}');
  });

  it('should use 20% snap threshold', async () => {
    const src = await getRouterSource();
    expect(src).toContain('SNAP_THRESHOLD = 0.20');
  });

  it('should use the specified cubic-bezier snap transition', async () => {
    const src = await getRouterSource();
    expect(src).toContain('transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)');
  });

  it('should register touchstart, touchmove, touchend, touchcancel events', async () => {
    const src = await getRouterSource();
    expect(src).toContain("document.addEventListener('touchstart'");
    expect(src).toContain("document.addEventListener('touchmove'");
    expect(src).toContain("document.addEventListener('touchend'");
    expect(src).toContain("document.addEventListener('touchcancel'");
  });

  it('should use translateX for card positioning', async () => {
    const src = await getRouterSource();
    expect(src).toContain("translateX(");
  });

  it('should call preventDefault on touchmove for horizontal swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('e.preventDefault()');
  });

  it('should have touchmove listener with passive: false', async () => {
    const src = await getRouterSource();
    // The touchmove listener must be non-passive to allow preventDefault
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

  it('should add jcp-carousel-active class in activateCarousel', async () => {
    const src = await getRouterSource();
    expect(src).toContain("tabsEl.classList.add('jcp-carousel-active')");
  });

  it('should remove jcp-carousel-active class in deactivateCarousel', async () => {
    const src = await getRouterSource();
    expect(src).toContain("tabsEl.classList.remove('jcp-carousel-active')");
  });

  it('should sync tab links (w--current) and pane active class', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function syncTabLinks(');
    expect(src).toContain("links[i].classList.add('w--current')");
    expect(src).toContain("links[i].classList.remove('w--current')");
    expect(src).toContain("panes[j].classList.add('w--tab-active')");
    expect(src).toContain("panes[j].classList.remove('w--tab-active')");
  });

  it('should have snapTo function with transition animation', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function snapTo(');
    expect(src).toContain('tabContent.style.transition = SNAP_TRANSITION');
  });

  it('should navigate to next/prev sub-section at boundaries', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function goNextSection()');
    expect(src).toContain('function goPrevSection()');
    expect(src).toContain("activeDrawer.querySelector('.my-next')");
    expect(src).toContain("activeDrawer.querySelector('.my-prev')");
  });

  it('should reset sectionIndices when a new drawer opens', async () => {
    const src = await getRouterSource();
    expect(src).toContain('sectionIndices = {}');
  });

  it('should watch for swiper slideChange events', async () => {
    const src = await getRouterSource();
    expect(src).toContain("el.swiper.on('slideChange'");
  });

  it('should intercept tab link clicks to sync carousel position', async () => {
    const src = await getRouterSource();
    expect(src).toContain("var link = e.target.closest('.w-tab-link')");
  });

  it('should use direction locking to distinguish horizontal vs vertical swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain('_directionLocked');
    expect(src).toContain('_isHorizontal');
    expect(src).toContain('_isHorizontal = absDx > absDy');
  });

  it('should set transition to none during finger drag', async () => {
    const src = await getRouterSource();
    // During touchmove, transition should be none for instant following
    const touchMoveSection = src.substring(
      src.indexOf("document.addEventListener('touchmove'"),
      src.indexOf("function handleTouchEnd")
    );
    expect(touchMoveSection).toContain("style.transition = 'none'");
  });
});
