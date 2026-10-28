import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

/**
 * Unit tests for the mobile navigation hamburger menu.
 * Verifies that the Navigation component (sections/Navigation/index.tsx)
 * and JcpNavigation (components/JcpNavigation.tsx) contain the required
 * mobile menu markup and behavior.
 */

const ROOT = path.resolve(__dirname, '..');
const NAV_FILE = path.join(ROOT, 'client/src/sections/Navigation/index.tsx');
const JCP_NAV_FILE = path.join(ROOT, 'client/src/components/JcpNavigation.tsx');

describe('Mobile Navigation - Navigation component', () => {
  const source = fs.readFileSync(NAV_FILE, 'utf-8');

  it('contains a mobile hamburger button with correct aria-labels', () => {
    expect(source).toMatch(/["']Open menu["']/);
    expect(source).toMatch(/["']Close menu["']/);
    expect(source).toContain('aria-label=');
  });

  it('hamburger button uses lg:hidden to show only on mobile', () => {
    expect(source).toContain('lg:hidden');
  });

  it('has mobileOpen state for toggling the mobile menu', () => {
    expect(source).toContain('mobileOpen');
    expect(source).toContain('setMobileOpen');
  });

  it('renders a mobile menu overlay panel', () => {
    expect(source).toContain('Mobile menu overlay');
    expect(source).toContain('fixed inset-0');
  });

  it('locks body scroll when mobile menu is open', () => {
    expect(source).toMatch(/document\.body\.style\.overflow\s*=\s*["']hidden["']/);
    expect(source).toMatch(/document\.body\.style\.overflow\s*=\s*(["'])\1/);
  });

  it('has accordion toggle state for mobile nav sections', () => {
    expect(source).toContain('mobileOpenLabel');
    expect(source).toContain('setMobileOpenLabel');
  });

  it('handles external links with target="_blank"', () => {
    expect(source).toContain('target="_blank"');
    expect(source).toContain('rel="noopener noreferrer"');
  });

  it('closes mobile menu on route change', () => {
    expect(source).toContain('setMobileOpen(false)');
    expect(source).toContain('setMobileOpenLabel(null)');
    expect(source).toContain('[location]');
  });

  it('renders the ctaSlot inside the mobile menu', () => {
    expect(source).toContain('Mobile CTA');
    expect(source).toContain('{ctaSlot}');
  });

  it('renders hamburger icon (3 lines) and close icon (X)', () => {
    expect(source).toContain('x1="3" y1="6" x2="21" y2="6"');
    expect(source).toContain('x1="3" y1="12" x2="21" y2="12"');
    expect(source).toContain('x1="3" y1="18" x2="21" y2="18"');
    expect(source).toContain('x1="18" y1="6" x2="6" y2="18"');
    expect(source).toContain('x1="6" y1="6" x2="18" y2="18"');
  });
});

describe('Mobile Navigation - JcpNavigation wrapper', () => {
  const source = fs.readFileSync(JCP_NAV_FILE, 'utf-8');

  it('passes ctaSlot prop to Navigation component', () => {
    expect(source).toContain('ctaSlot=');
  });

  it('includes AuthCtaSlot with Request a Demo (Sign In removed)', () => {
    expect(source).toContain('AuthCtaSlot');
    expect(source).toContain('Request a Demo');
    expect(source).not.toContain('Sign In');
  });

  it('imports Navigation from sections', () => {
    expect(source).toContain("import { Navigation } from");
  });
});
