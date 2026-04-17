import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');
const NAV_FILE = path.join(ROOT, 'client/src/sections/Navigation/index.tsx');
const JCP_NAV_FILE = path.join(ROOT, 'client/src/components/JcpNavigation.tsx');
const UPDATE_LOG_FILE = path.join(ROOT, 'client/src/pages/UpdateLog.tsx');

describe('Navbar dropdown blank-on-first-click fix', () => {
  const source = fs.readFileSync(NAV_FILE, 'utf-8');

  it('uses effectiveActiveDomain for synchronous domain derivation', () => {
    expect(source).toContain('effectiveActiveDomain');
    expect(source).toContain('activeDomain ?? categories[0].domain');
  });

  it('uses effectiveActiveDomain in visibleL3Items filter', () => {
    expect(source).toContain('effectiveActiveDomain || m.domain === effectiveActiveDomain');
  });

  it('uses effectiveActiveDomain for category sidebar active state', () => {
    expect(source).toContain('effectiveActiveDomain === cat.domain');
  });

  it('uses effectiveActiveDomain for right panel header label', () => {
    expect(source).toContain('c.domain === effectiveActiveDomain');
  });
});

describe('Sign In button removed from navbar', () => {
  const source = fs.readFileSync(JCP_NAV_FILE, 'utf-8');

  it('does not contain Sign In text', () => {
    expect(source).not.toContain('Sign In');
  });

  it('does not import LogIn icon', () => {
    expect(source).not.toContain('LogIn');
  });

  it('does not import useAuth', () => {
    expect(source).not.toContain('useAuth');
  });

  it('does not import getLoginUrl', () => {
    expect(source).not.toContain('getLoginUrl');
  });

  it('still has Request a Demo button', () => {
    expect(source).toContain('Request a Demo');
  });
});

describe('White ProductBadge removed from Update Log', () => {
  const source = fs.readFileSync(UPDATE_LOG_FILE, 'utf-8');

  it('does not render ProductBadge in entry cards or modals', () => {
    // ProductBadge component definition may still exist but should not be used
    const usageCount = (source.match(/<ProductBadge/g) || []).length;
    expect(usageCount).toBe(0);
  });
});
