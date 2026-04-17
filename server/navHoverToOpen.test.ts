import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const navSource = readFileSync(
  resolve(__dirname, '../client/src/sections/Navigation/index.tsx'),
  'utf-8'
);

describe('Navigation hover-to-open implementation', () => {
  it('should have useRef and useCallback imports for timer management', () => {
    expect(navSource).toContain('useRef');
    expect(navSource).toContain('useCallback');
  });

  it('should define a closeTimerRef for debounced close', () => {
    expect(navSource).toContain('closeTimerRef');
    expect(navSource).toContain('useRef<ReturnType<typeof setTimeout> | null>(null)');
  });

  it('should define cancelCloseTimer callback', () => {
    expect(navSource).toContain('cancelCloseTimer');
    expect(navSource).toContain('clearTimeout(closeTimerRef.current)');
  });

  it('should define startCloseTimer callback with debounce delay', () => {
    expect(navSource).toContain('startCloseTimer');
    // Should have a timeout delay (180ms)
    expect(navSource).toMatch(/setTimeout\(\(\)\s*=>\s*\{[^}]*setOpenLabel\(null\)/s);
  });

  it('should have onMouseEnter on desktop nav buttons that opens dropdown', () => {
    // The nav button should have onMouseEnter handler
    expect(navSource).toMatch(/onMouseEnter=\{.*cancelCloseTimer/s);
    // Should set openLabel on hover
    expect(navSource).toMatch(/onMouseEnter=\{.*setOpenLabel\(item\.label\)/s);
  });

  it('should have onMouseLeave on desktop nav buttons that starts close timer', () => {
    expect(navSource).toMatch(/onMouseLeave=\{.*startCloseTimer/s);
  });

  it('should have onMouseEnter on mega-menu panel that cancels close timer', () => {
    // The mega-menu panel should cancel close timer on mouse enter
    const megaMenuSection = navSource.substring(navSource.indexOf('Mega-menu panel'));
    expect(megaMenuSection).toContain('cancelCloseTimer');
  });

  it('should have onMouseLeave on mega-menu panel that starts close timer', () => {
    const megaMenuSection = navSource.substring(navSource.indexOf('Mega-menu panel'));
    expect(megaMenuSection).toContain('startCloseTimer');
  });

  it('should reset activeDomain when switching between nav items on hover', () => {
    // When hovering a different item, activeDomain should be reset to null
    expect(navSource).toMatch(/onMouseEnter=\{.*setActiveDomain\(null\)/s);
  });

  it('should still have click handlers as fallback for accessibility', () => {
    // onClick should still exist on nav buttons
    expect(navSource).toMatch(/onClick=\{.*setOpenLabel/s);
  });

  it('should cleanup timer on unmount', () => {
    // Should have a cleanup effect
    expect(navSource).toContain('return () => { cancelCloseTimer(); }');
  });

  it('should not have hover-to-open on mobile menu (mobile uses tap only)', () => {
    // Mobile menu section should not reference closeTimerRef or startCloseTimer
    const mobileSection = navSource.substring(navSource.indexOf('Mobile menu overlay'));
    expect(mobileSection).not.toContain('onMouseEnter');
    expect(mobileSection).not.toContain('onMouseLeave');
  });
});
