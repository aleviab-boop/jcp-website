import React, { useState, useRef, useEffect } from 'react';
import type { NavigationProps, NavItem } from '../types';
import { JioButton } from '../Foundation';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

function DropdownMenu({ item, onClose }: { item: NavItem; onClose: () => void }) {
  if (!item.children || item.children.length === 0) return null;
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] z-50 overflow-hidden">
      <div className="p-2">
        {item.children.map((child, i) => (
          <a
            key={i}
            href={child.href}
            onClick={onClose}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F3F5FF] transition-colors duration-150 group"
          >
            {child.icon && (
              <div className="w-8 h-8 rounded-lg bg-[#EEF0FE] text-[#3635F1] flex items-center justify-center flex-shrink-0 mt-0.5">
                {child.icon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1C1E21] group-hover:text-[#3635F1] transition-colors" style={{ fontFamily: 'var(--jio-font)' }}>
                {child.label}
              </p>
              {child.description && (
                <p className="text-xs text-[#8C919C] mt-0.5 leading-relaxed" style={{ fontFamily: 'var(--jio-font)' }}>
                  {child.description}
                </p>
              )}
            </div>
            <ArrowRight className="w-4 h-4 text-[#C5C9D2] group-hover:text-[#3635F1] transition-colors flex-shrink-0 mt-0.5" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function Navigation({ logo, items, cta, secondaryCta, ctaSlot, sticky = true }: NavigationProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveItem(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`w-full bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] z-50 ${sticky ? 'sticky top-0' : ''}`}
    >
      <div className="max-w-[1184px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logo}
          </div>

          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-1">
            {items.map((item, i) => (
              <div key={i} className="relative">
                {item.children && item.children.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setActiveItem(activeItem === item.label ? null : item.label)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      activeItem === item.label ? 'text-[#3635F1] bg-[#EEF0FE]' : 'text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA]'
                    }`}
                    style={{ fontFamily: 'var(--jio-font)' }}
                  >
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${activeItem === item.label ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <a
                    href={item.href || '#'}
                    className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA] transition-colors duration-150"
                    style={{ fontFamily: 'var(--jio-font)' }}
                  >
                    {item.label}
                  </a>
                )}
                {activeItem === item.label && (
                  <DropdownMenu item={item} onClose={() => setActiveItem(null)} />
                )}
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {ctaSlot ? ctaSlot : (
              <>
                {secondaryCta && (
                  <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" size="small" onClick={secondaryCta.onClick} />
                )}
                {cta && (
                  <JioButton label={cta.label} href={cta.href} type="primary" size="small" onClick={cta.onClick} />
                )}
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-[#4B4F56] hover:bg-[#F8F9FA] transition-colors"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white">
          <div className="max-w-[1184px] mx-auto px-6 py-4 space-y-1">
            {items.map((item, i) => (
              <div key={i}>
                <a
                  href={item.href || '#'}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA] transition-colors"
                  style={{ fontFamily: 'var(--jio-font)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
                {item.children && item.children.map((child, ci) => (
                  <a
                    key={ci}
                    href={child.href}
                    className="block pl-7 pr-3 py-2 rounded-lg text-sm text-[#8C919C] hover:text-[#3635F1] hover:bg-[#F3F5FF] transition-colors"
                    style={{ fontFamily: 'var(--jio-font)' }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              {ctaSlot ? ctaSlot : (
                <>
                  {secondaryCta && <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" onClick={secondaryCta.onClick} />}
                  {cta && <JioButton label={cta.label} href={cta.href} type="primary" onClick={cta.onClick} />}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
