import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import type { NavigationProps, NavItem } from '../types';
import { JioButton } from '../Foundation';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Returns true when the nav item (or any of its children) matches the current path. */
function isItemActive(item: NavItem, currentPath: string): boolean {
  if (item.href && item.href !== '#') {
    // Exact match for leaf items
    if (currentPath === item.href) return true;
    // Prefix match for section roots (e.g. /solutions matches /solutions/*)
    if (item.href !== '/' && currentPath.startsWith(item.href + '/')) return true;
  }
  // Parent is active when any child is active
  if (item.children) {
    return item.children.some(child => {
      if (currentPath === child.href) return true;
      if (child.href && child.href !== '/' && currentPath.startsWith(child.href + '/')) return true;
      return false;
    });
  }
  return false;
}

// ─── Dropdown panel ───────────────────────────────────────────────────────────

function DropdownMenu({
  item,
  currentPath,
  onClose,
}: {
  item: NavItem;
  currentPath: string;
  onClose: () => void;
}) {
  if (!item.children || item.children.length === 0) return null;
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] z-50 overflow-hidden">
      <div className="p-2">
        {item.children.map((child, i) => {
          const childActive = currentPath === child.href ||
            (child.href && child.href !== '/' && currentPath.startsWith(child.href + '/'));
          return (
            <a
              key={i}
              href={child.href}
              onClick={onClose}
              className={`flex items-start gap-3 p-3 rounded-xl transition-colors duration-150 group ${
                childActive
                  ? 'bg-[#F3F5FF] text-[#3635F1]'
                  : 'hover:bg-[#F3F5FF]'
              }`}
            >
              {child.icon && (
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-150 ${
                  childActive
                    ? 'bg-[#3635F1] text-white'
                    : 'bg-[#EEF0FE] text-[#3635F1] group-hover:bg-[#3635F1] group-hover:text-white'
                }`}>
                  {child.icon}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition-colors ${
                  childActive ? 'text-[#3635F1]' : 'text-[#1C1E21] group-hover:text-[#3635F1]'
                }`} style={{ fontFamily: 'var(--jio-font)' }}>
                  {child.label}
                </p>
                {child.description && (
                  <p className="text-xs text-[#8C919C] mt-0.5 leading-relaxed" style={{ fontFamily: 'var(--jio-font)' }}>
                    {child.description}
                  </p>
                )}
              </div>
              <ArrowRight className={`w-4 h-4 flex-shrink-0 mt-0.5 transition-colors ${
                childActive ? 'text-[#3635F1]' : 'text-[#C5C9D2] group-hover:text-[#3635F1]'
              }`} />
            </a>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Navigation({ logo, items, cta, secondaryCta, ctaSlot, sticky = true }: NavigationProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentPath] = useLocation();
  const navRef = useRef<HTMLElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [currentPath]);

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
            {items.map((item, i) => {
              const routeActive = isItemActive(item, currentPath);
              const dropdownOpen = activeDropdown === item.label;

              return (
                <div key={i} className="relative">
                  {item.children && item.children.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(dropdownOpen ? null : item.label)}
                      className={`relative flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                        dropdownOpen
                          ? 'text-[#3635F1] bg-[#EEF0FE]'
                          : routeActive
                            ? 'text-[#3635F1] bg-[#EEF0FE]'
                            : 'text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA]'
                      }`}
                      style={{ fontFamily: 'var(--jio-font)' }}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`} />
                      {/* Active route indicator dot */}
                      {routeActive && !dropdownOpen && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#3635F1]" />
                      )}
                    </button>
                  ) : (
                    <a
                      href={item.href || '#'}
                      className={`relative flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                        routeActive
                          ? 'text-[#3635F1] bg-[#EEF0FE]'
                          : 'text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA]'
                      }`}
                      style={{ fontFamily: 'var(--jio-font)' }}
                    >
                      {item.label}
                      {/* Active route indicator dot */}
                      {routeActive && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#3635F1]" />
                      )}
                    </a>
                  )}

                  {dropdownOpen && (
                    <DropdownMenu
                      item={item}
                      currentPath={currentPath}
                      onClose={() => setActiveDropdown(null)}
                    />
                  )}
                </div>
              );
            })}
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
            {items.map((item, i) => {
              const routeActive = isItemActive(item, currentPath);
              return (
                <div key={i}>
                  {/* Parent label */}
                  <a
                    href={item.href || '#'}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      routeActive
                        ? 'text-[#3635F1] bg-[#EEF0FE] font-semibold'
                        : 'text-[#4B4F56] hover:text-[#1C1E21] hover:bg-[#F8F9FA]'
                    }`}
                    style={{ fontFamily: 'var(--jio-font)' }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                  {/* Children */}
                  {item.children && item.children.map((child, ci) => {
                    const childActive = currentPath === child.href ||
                      (child.href && child.href !== '/' && currentPath.startsWith(child.href + '/'));
                    return (
                      <a
                        key={ci}
                        href={child.href}
                        className={`block pl-7 pr-3 py-2 rounded-lg text-sm transition-colors ${
                          childActive
                            ? 'text-[#3635F1] bg-[#F3F5FF] font-medium'
                            : 'text-[#8C919C] hover:text-[#3635F1] hover:bg-[#F3F5FF]'
                        }`}
                        style={{ fontFamily: 'var(--jio-font)' }}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </a>
                    );
                  })}
                </div>
              );
            })}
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
