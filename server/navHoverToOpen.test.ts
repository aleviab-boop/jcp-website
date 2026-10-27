import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const navSource = readFileSync(
  resolve(__dirname, '../client/src/sections/Navigation/index.tsx'),
  'utf-8'
);

const desktopNav = navSource.slice(navSource.indexOf('Desktop nav'), navSource.indexOf('CTA slot'));

describe('Navigation disclosure opening and dismissal', () => {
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

  it('should preserve an open dropdown on hover without opening another one', () => {
    expect(desktopNav).toMatch(/onMouseEnter=\{\s*cancelCloseTimer\s*\}/);
  });

  it('should keep a clicked disclosure open when leaving its trigger', () => {
    expect(desktopNav).not.toContain('onMouseLeave');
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

  it('should reset activeDomain when opening a disclosure by click', () => {
    expect(desktopNav).toMatch(/onClick=\{[\s\S]*setActiveDomain\(null\);\s*setOpenLabel\(item\.label\)/);
  });

  it('should open and close disclosures through click handlers', () => {
    expect(desktopNav).toMatch(/onClick=\{[\s\S]*setOpenLabel\(null\)[\s\S]*setOpenLabel\(item\.label\)/);
  });

  it('should cleanup timer on unmount', () => {
    // Should have a cleanup effect
    expect(navSource).toMatch(/return\s*\(\)\s*=>\s*\{\s*cancelCloseTimer\(\);?\s*\}/);
  });

  it('should not have hover-to-open on mobile menu (mobile uses tap only)', () => {
    // Mobile menu section should not reference closeTimerRef or startCloseTimer
    const mobileSection = navSource.substring(navSource.indexOf('Mobile menu overlay'));
    expect(mobileSection).not.toContain('onMouseEnter');
    expect(mobileSection).not.toContain('onMouseLeave');
  });
});
