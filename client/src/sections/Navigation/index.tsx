import React, { useState, useEffect, isValidElement } from 'react';
import { useLocation } from 'wouter';
import type { NavigationProps, NavItem } from '../types';

const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

export function Navigation({
  device = 'desktop',
  logo,
  navItems,
  items,
  sticky = true,
  cta,
  ctaSlot,
}: NavigationProps) {
  const [location] = useLocation();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Close on navigation
  useEffect(() => { setOpenLabel(null); setMobileOpen(false); }, [location]);

  // Resolve nav items — accept both `items` and `navItems`
  const allItems: NavItem[] = items ?? navItems ?? [];

  // Resolve logo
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

  return (
    <header style={{
      position: sticky ? 'sticky' : 'relative',
      top: 0,
      zIndex: 50,
      fontFamily: F,
      background: scrolled ? 'rgba(255,255,255,0.95)' : '#fff',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid #E5E7EB' : '1px solid transparent',
      transition: 'all 0.2s',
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
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: active || isOpen ? 'var(--jio-color-primary-pale)' : 'transparent',
                  color: active || isOpen ? 'var(--jio-color-primary)' : '#374151',
                  border: 'none',
                  cursor: hasDrop ? 'pointer' : 'default',
                  fontFamily: F,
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

        {/* Mobile hamburger */}
        <button type="button" className="lg:hidden p-2 rounded-lg"
          onClick={() => setMobileOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d={mobileOpen ? 'M4 4l14 14M4 18L18 4' : 'M3 6h16M3 11h16M3 16h16'}
              stroke="var(--jio-color-heading)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Dropdown panel */}
      {openLabel && (() => {
        const activeItem = allItems.find(i => i.label === openLabel);
        if (!activeItem?.children?.length) return null;
        return (
          <div className="hidden lg:block border-t border-[#E5E7EB]"
            style={{ background: '#fff', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
                {activeItem.children.map((child, i) => (
                  <a key={i} href={child.href ?? '#'}
                    className="flex items-start gap-3 p-3 rounded-xl transition-colors hover:bg-[#F8F9FF]"
                    style={{ textDecoration: 'none' }}
                    onClick={() => setOpenLabel(null)}>
                    {child.icon && (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>
                        {child.icon}
                      </div>
                    )}
                    <div>
                      <div style={{ fontFamily: F, fontSize: '0.875rem', fontWeight: 600, color: 'var(--jio-color-heading)', lineHeight: 1.4 }}>
                        {child.label}
                      </div>
                      {child.description && (
                        <div style={{ fontFamily: F, fontSize: '0.75rem', color: '#6B7280', lineHeight: 1.5, marginTop: 2 }}>
                          {child.description}
                        </div>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB]" style={{ background: '#fff', maxHeight: '70vh', overflowY: 'auto' }}>
          <div className="px-4 py-4 flex flex-col gap-1">
            {allItems.map(item => (
              <div key={item.label}>
                {item.href && !item.children?.length
                  ? <a href={item.href} style={{ display: 'block', padding: '10px 12px', fontFamily: F, fontSize: '0.9375rem', fontWeight: 600, color: isActive(item) ? 'var(--jio-color-primary)' : 'var(--jio-color-heading)', textDecoration: 'none', borderRadius: 8 }} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </a>
                  : <>
                    <button type="button"
                      onClick={() => setOpenLabel(openLabel === item.label ? null : item.label)}
                      style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', fontFamily: F, fontSize: '0.9375rem', fontWeight: 600, color: 'var(--jio-color-heading)', background: 'none', border: 'none', cursor: 'pointer', borderRadius: 8 }}>
                      {item.label}
                      <svg width="14" height="14" viewBox="0 0 12 12" fill="none"
                        style={{ transform: openLabel === item.label ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {openLabel === item.label && item.children?.map((child, i) => (
                      <a key={i} href={child.href ?? '#'}
                        style={{ display: 'block', padding: '8px 24px', fontFamily: F, fontSize: '0.875rem', color: 'var(--jio-color-body)', textDecoration: 'none' }}
                        onClick={() => setMobileOpen(false)}>
                        {child.label}
                      </a>
                    ))}
                  </>
                }
              </div>
            ))}
            {/* Mobile CTA */}
            <div className="pt-3 border-t border-[#E5E7EB] mt-2">
              {ctaSlot ?? (cta && (
                <a href={cta.href} style={{ display: 'block', textAlign: 'center', padding: '10px 16px', background: 'var(--jio-color-primary)', color: '#fff', borderRadius: 24, fontFamily: F, fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                  {cta.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
