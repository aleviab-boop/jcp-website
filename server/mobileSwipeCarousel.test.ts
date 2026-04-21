import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';

const ROUTER_PATH = join(__dirname, 'routers/editionsProxyRouter.ts');

async function getRouterSource(): Promise<string> {
  return readFile(ROUTER_PATH, 'utf-8');
}

describe('Mobile swipe carousel: CSS (single-pane approach)', () => {
  it('should have jcp-swiping class for active pane during drag', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.w-tab-pane.jcp-swiping');
    expect(src).toContain('will-change: transform');
  });

  it('should have jcp-slide-in animation for forward navigation', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.w-tab-pane.jcp-slide-in');
    expect(src).toContain('jcpSlideIn');
    expect(src).toContain('from { transform: translateX(100%); }');
    expect(src).toContain('to { transform: translateX(0); }');
  });

  it('should have jcp-slide-in-reverse animation for backward navigation', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.w-tab-pane.jcp-slide-in-reverse');
    expect(src).toContain('jcpSlideInReverse');
    expect(src).toContain('from { transform: translateX(-100%); }');
  });

  it('should have jcp-swipe-active class for overflow clipping on tab content', async () => {
    const src = await getRouterSource();
    expect(src).toContain('.w-tab-content.jcp-swipe-active');
    expect(src).toContain('overflow: hidden !important');
  });

  it('should scope swipe CSS to max-width: 768px media query', async () => {
    const src = await getRouterSource();
    const match = src.match(/@media screen and \(max-width: 768px\)[\s\S]*?jcp-swiping/);
    expect(match).not.toBeNull();
  });

  it('should use 0.35s cubic-bezier animation timing', async () => {
    const src = await getRouterSource();
    expect(src).toContain('0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)');
  });

  it('should NOT have the old jcp-carousel-active approach that shows all panes', async () => {
    const src = await getRouterSource();
    // The old approach made all panes visible in a flex row - this caused black screens
    expect(src).not.toContain('.autoplay-tabs.jcp-carousel-active > .w-tab-content > .w-tab-pane');
  });
});

describe('Mobile swipe carousel: JS engine (single-pane approach)', () => {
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

  it('should use 350ms animation duration matching CSS', async () => {
    const src = await getRouterSource();
    expect(src).toContain('ANIM_DURATION = 350');
  });

  it('should register touchstart, touchmove, touchend, touchcancel events', async () => {
    const src = await getRouterSource();
    expect(src).toContain("document.addEventListener('touchstart'");
    expect(src).toContain("document.addEventListener('touchmove'");
    expect(src).toContain("document.addEventListener('touchend'");
    expect(src).toContain("document.addEventListener('touchcancel'");
  });

  it('should use translateX for pane positioning during drag', async () => {
    const src = await getRouterSource();
    expect(src).toContain("translateX(");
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

  it('should have getTabInfo helper to find active tab state', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function getTabInfo(');
  });

  it('should have cleanPane function to remove swipe classes/styles', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function cleanPane(');
    expect(src).toContain("'jcp-swiping'");
    expect(src).toContain("'jcp-slide-in'");
    expect(src).toContain("'jcp-slide-in-reverse'");
  });

  it('should navigate to next/prev sub-section at boundaries', async () => {
    const src = await getRouterSource();
    expect(src).toContain('function goNextSection()');
    expect(src).toContain('function goPrevSection()');
    expect(src).toContain("activeDrawer.querySelector('.my-next')");
    expect(src).toContain("activeDrawer.querySelector('.my-prev')");
  });

  it('should click Webflow tab links to switch panes (not manual class toggling)', async () => {
    const src = await getRouterSource();
    // The new approach clicks tab links and lets Webflow handle the pane switch
    expect(src).toContain('.click()');
    // Should use info.links to click
    expect(src).toContain('info.links[');
  });

  it('should apply jcp-slide-in class on the new pane after Webflow switches', async () => {
    const src = await getRouterSource();
    expect(src).toContain("classList.add('jcp-slide-in')");
    expect(src).toContain("classList.add('jcp-slide-in-reverse')");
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

  it('should add jcp-swipe-active class to tab content during swipe', async () => {
    const src = await getRouterSource();
    expect(src).toContain("classList.add('jcp-swipe-active')");
    expect(src).toContain("classList.remove('jcp-swipe-active')");
  });

  it('should only activate inside an open drawer', async () => {
    const src = await getRouterSource();
    expect(src).toContain("drawerWrap.classList.contains('is-open')");
  });
});
