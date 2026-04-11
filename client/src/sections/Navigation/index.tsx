import React, { useState, useEffect, isValidElement } from 'react';
import { useLocation } from 'wouter';
import type { NavigationProps, NavItem } from '../types';

const F = 'JioTypeW05, sans-serif';

export function Navigation({
  device = 'desktop',
  logo,
  navItems,
  items,
  sticky = true,
  transparentHero = false,
  cta,
  ctaSlot,
  menuCategories,
  menuItems,
}: NavigationProps) {
  const [location] = useLocation();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOpenLabel, setMobileOpenLabel] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', h, { passive: true });
    h(); // check initial state
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => { setOpenLabel(null); setMobileOpen(false); setMobileOpenLabel(null); }, [location]);

  const allItems: NavItem[] = items ?? navItems ?? [];

  const logoEl = isValidElement(logo)
    ? logo
    : logo && typeof logo === 'object' && 'src' in (logo as object)
      ? <img src={(logo as { src: string; alt: string }).src} alt={(logo as { src: string; alt: string }).alt} style={{ height: 28, width: 'auto' }} />
      : null;

  const isActive = (item: NavItem): boolean => {
    if (item.href && location === item.href) return true;
    if (item.children?.some(c => c.href && location === c.href)) return true;
    return false;
  };

  const openItem = openLabel ? allItems.find(i => i.label === openLabel) : null;
  const hasMegaMenuData = menuCategories && menuCategories.length > 0 && menuItems && menuItems.length > 0;

  // Derive categories from children domain field when no explicit menuCategories
  const derivedCategories: { label: string; domain: string }[] = [];
  if (openItem?.children && !hasMegaMenuData) {
    const seen = new Set<string>();
    openItem.children.forEach(child => {
      const domain = (child as any).domain ?? 'all';
      if (!seen.has(domain)) {
        seen.add(domain);
        derivedCategories.push({ label: (child as any).domainLabel ?? domain, domain });
      }
    });
  }

  const categories = hasMegaMenuData ? menuCategories! : derivedCategories;
  const showCategorySidebar = categories.length > 1;

  useEffect(() => {
    if (openLabel && categories.length > 0) {
      setActiveDomain(d => d ?? categories[0].domain);
    } else if (!openLabel) {
      setActiveDomain(null);
    }
  }, [openLabel]);

  // L3 items for right panel
  const visibleL3Items = hasMegaMenuData
    ? menuItems!.filter(m => !activeDomain || m.domain === activeDomain)
    : (openItem?.children ?? []).map(child => ({
        icon: (child as any).icon,
        title: child.label,
        subtitle: (child as any).description ?? '',
        href: child.href ?? '#',
        domain: (child as any).domain ?? 'all',
      })).filter(item => !activeDomain || categories.length <= 1 || item.domain === activeDomain);

  // Navbar is always fully opaque white
  const navTextColor = '#374151';
  const navActiveTextColor = 'var(--jio-color-primary)';
  const navActiveBg = 'var(--jio-color-primary-pale)';
  const hamburgerStroke = 'var(--jio-color-heading)';

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      width: '100%',
      fontFamily: F,
      background: '#ffffff',
      borderBottom: '1px solid rgba(229,231,235,0.8)',
      boxShadow: scrolled ? '0 1px 12px rgba(0,87,255,0.06)' : '0 1px 4px rgba(0,0,0,0.04)',
      transition: 'box-shadow 0.25s ease',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex-shrink-0">{logoEl}</div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {allItems.map(item => {
            const active = isActive(item);
            const isOpen = openLabel === item.label;
            const hasDrop = (item.children?.length ?? 0) > 0;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => hasDrop ? setOpenLabel(isOpen ? null : item.label) : undefined}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium"
                style={{
                  background: active || isOpen ? navActiveBg : 'transparent',
                  color: active || isOpen ? navActiveTextColor : navTextColor,
                  border: 'none',
                  cursor: hasDrop ? 'pointer' : 'default',
                  fontFamily: F,
                  transition: 'color 0.35s ease, background 0.35s ease',
                }}
              >
                {item.href && !hasDrop
                  ? <a href={item.href} style={{ color: 'inherit', textDecoration: 'none' }}>{item.label}</a>
                  : item.label
                }
                {hasDrop && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA slot */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          {ctaSlot ?? (cta && (
            <a href={cta.href} className="px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ background: 'var(--jio-color-primary)', textDecoration: 'none' }}>
              {cta.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger — 44×44 tap target */}
        <button
          type="button"
          className="lg:hidden jcp-hamburger-btn"
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 44, minHeight: 44, borderRadius: 10, transition: 'background 0.2s ease' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d={mobileOpen ? 'M5 5l14 14M5 19L19 5' : 'M4 6h16M4 12h16M4 18h16'}
              stroke={hamburgerStroke} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
              style={{ transition: 'stroke 0.35s ease' }} />
          </svg>
        </button>
      </div>

      {/* ── Mega-menu panel ── */}
      {openLabel && openItem && (
        <div
          className="hidden lg:block border-t"
          style={{ borderColor: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(24px) saturate(1.5)', WebkitBackdropFilter: 'blur(24px) saturate(1.5)', boxShadow: '0 16px 48px rgba(0,87,255,0.08), inset 0 1px 0 rgba(255,255,255,0.7)' }}
          onMouseLeave={() => { setOpenLabel(null); setActiveDomain(null); }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex" style={{ minHeight: 280 }}>

            {/* Left sidebar — Foundation/Menu categories */}
            {showCategorySidebar && (
              <div className="flex-shrink-0 py-6 pr-6 border-r" style={{ width: 200, borderColor: 'var(--jio-color-border)' }}>
                <p style={{ fontFamily: F, fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--jio-color-muted)', margin: '0 0 12px' }}>
                  Categories
                </p>
                <div className="flex flex-col gap-1">
                  {categories.map(cat => {
                    const isCatActive = activeDomain === cat.domain;
                    return (
                      <button
                        key={cat.domain}
                        type="button"
                        onMouseEnter={() => setActiveDomain(cat.domain)}
                        onClick={() => setActiveDomain(cat.domain)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                          padding: '8px 12px',
                          borderRadius: 8,
                          background: isCatActive ? 'var(--jio-color-primary-pale)' : 'transparent',
                          color: isCatActive ? 'var(--jio-color-primary)' : 'var(--jio-color-heading)',
                          fontFamily: F,
                          fontSize: '0.875rem',
                          fontWeight: isCatActive ? 600 : 500,
                          border: 'none',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.15s',
                        }}
                      >
                        <span>{cat.label}</span>
                        {isCatActive && (
                          <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                            <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Right panel — Foundation/L3 menu items */}
            <div className="flex-1 py-6" style={{ paddingLeft: showCategorySidebar ? 24 : 0 }}>
              {showCategorySidebar && activeDomain && (
                <p style={{ fontFamily: F, fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--jio-color-muted)', margin: '0 0 12px' }}>
                  {categories.find(c => c.domain === activeDomain)?.label ?? activeDomain}
                </p>
              )}
              <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                {visibleL3Items.map((item, i) => (
                  <a
                    key={i}
                    href={(item as any).href ?? '#'}
                    className="flex items-start gap-3 p-3 rounded-xl group"
                    style={{ textDecoration: 'none', background: 'transparent', transition: 'background 0.15s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--jio-color-primary-pale)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    onClick={() => { setOpenLabel(null); setActiveDomain(null); }}
                  >
                    {(item as any).icon && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'var(--jio-color-bg-soft)', color: 'var(--jio-color-primary)' }}>
                        {(item as any).icon}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span style={{ fontFamily: F, fontSize: '0.875rem', fontWeight: 600, color: 'var(--jio-color-heading)', lineHeight: 1.4 }}>
                          {(item as any).title ?? (item as any).label}
                        </span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0 opacity-0 group-hover:opacity-100" style={{ transition: 'opacity 0.15s' }}>
                          <path d="M2 6h8M7 3l3 3-3 3" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      {(item as any).subtitle && (
                        <span style={{ fontFamily: F, fontSize: '0.75rem', color: 'var(--jio-color-body)', lineHeight: 1.5, display: 'block', marginTop: 2 }}>
                          {(item as any).subtitle}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{ borderColor: 'rgba(229,231,235,0.8)', background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px) saturate(1.5)', WebkitBackdropFilter: 'blur(20px) saturate(1.5)', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 8px 24px rgba(0,87,255,0.08)' }}
        >
          {/* Section navigation hint */}
          <div style={{ padding: '8px 16px 0', fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--jio-color-muted)', fontFamily: F }}
            aria-hidden="true"
          >
            Navigation
          </div>

          <div className="px-3 py-3 flex flex-col gap-0.5">
            {allItems.map(item => (
              <div key={item.label}>
                {item.href && !item.children?.length
                  ? <a
                      href={item.href}
                      className="jcp-mobile-nav-item"
                      style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', fontFamily: F, fontSize: '1rem', fontWeight: 600, color: isActive(item) ? 'var(--jio-color-primary)' : 'var(--jio-color-heading)', textDecoration: 'none', borderRadius: 10, minHeight: 44, background: isActive(item) ? 'var(--jio-color-primary-pale)' : 'transparent', transition: 'background 0.15s' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  : <>
                      <button
                        type="button"
                        className="jcp-mobile-nav-item"
                        onClick={() => setMobileOpenLabel(mobileOpenLabel === item.label ? null : item.label)}
                        style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', fontFamily: F, fontSize: '1rem', fontWeight: 600, color: mobileOpenLabel === item.label ? 'var(--jio-color-primary)' : 'var(--jio-color-heading)', background: mobileOpenLabel === item.label ? 'var(--jio-color-primary-pale)' : 'transparent', border: 'none', cursor: 'pointer', borderRadius: 10, minHeight: 44, transition: 'background 0.15s' }}
                      >
                        {item.label}
                        <svg width="16" height="16" viewBox="0 0 12 12" fill="none"
                          style={{ transform: mobileOpenLabel === item.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
                          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {mobileOpenLabel === item.label && (
                        <div
                          className="flex flex-col gap-0.5 pb-2 pl-2"
                          style={{ borderLeft: '2px solid var(--jio-color-primary-pale)', marginLeft: 14 }}
                        >
                          {item.children?.map((child, i) => (
                            <a
                              key={i}
                              href={child.href ?? '#'}
                              className="jcp-mobile-nav-subitem"
                              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px 10px 16px', fontFamily: F, fontSize: '0.9375rem', fontWeight: 500, color: 'var(--jio-color-body)', textDecoration: 'none', borderRadius: 8, minHeight: 40, transition: 'background 0.15s' }}
                              onClick={() => setMobileOpen(false)}
                              onTouchStart={e => (e.currentTarget.style.background = 'var(--jio-color-primary-pale)')}
                              onTouchEnd={e => (e.currentTarget.style.background = 'transparent')}
                            >
                              {(child as any).icon && (
                                <span style={{ color: 'var(--jio-color-primary)', flexShrink: 0, display: 'flex' }}>{(child as any).icon}</span>
                              )}
                              <span style={{ flex: 1 }}>{child.label}</span>
                              {(child as any).description && (
                                <span style={{ fontSize: '0.75rem', color: 'var(--jio-color-muted)', display: 'block', marginTop: 1 }}>{(child as any).description}</span>
                              )}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                }
              </div>
            ))}

            {/* CTA area */}
            <div className="pt-3 border-t mt-2" style={{ borderColor: 'var(--jio-color-border)' }}>
              {ctaSlot
                ? <div className="jcp-nav-cta-slot" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{ctaSlot}</div>
                : cta && (
                  <a
                    href={cta.href}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '13px 16px', background: 'var(--jio-color-primary)', color: '#fff', borderRadius: 24, fontFamily: F, fontSize: '0.9375rem', fontWeight: 600, textDecoration: 'none', minHeight: 48 }}
                  >
                    {cta.label}
                  </a>
                )
              }
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
