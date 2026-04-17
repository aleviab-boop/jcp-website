import React, { isValidElement } from 'react';
import type { FooterProps } from '../types';

const F = 'JioTypeW05, sans-serif';

export function Footer({
  device = 'desktop',
  logo,
  tagline,
  columns,
  linkGroups,
  socialLinks,
  legalLinks,
  copyrightText,
  copyright,
  bottomLinks,
}: FooterProps) {
  // Resolve logo — can be ReactNode or { src, alt }
  const logoEl = isValidElement(logo)
    ? logo
    : logo && typeof logo === 'object' && 'src' in (logo as object)
      ? <img src={(logo as { src: string; alt: string }).src} alt={(logo as { src: string; alt: string }).alt} style={{ height: 32, width: 'auto' }} />
      : null;

  // Resolve columns — accept both `columns` and `linkGroups`
  const cols = (columns ?? linkGroups ?? []).map(c => ({
    heading: (c as { heading?: string; title?: string }).heading ?? (c as { heading?: string; title?: string }).title ?? '',
    links: c.links,
  }));

  // Resolve copyright text
  const copyrightLine = copyrightText ?? copyright ?? '';

  // Resolve bottom links — accept both `bottomLinks` and `legalLinks`
  const bottomBar = bottomLinks ?? legalLinks ?? [];

  return (
    <footer style={{ background: 'rgba(20, 20, 20, 0.85)', backdropFilter: 'blur(24px) saturate(1.3)', WebkitBackdropFilter: 'blur(24px) saturate(1.3)', borderTop: '1px solid rgba(255,255,255,0.08)', fontFamily: F, paddingTop: 48, paddingBottom: 28, position: 'relative' as const }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo + tagline + columns */}
        <div className="jcp-footer-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand block — full width on mobile */}
          <div className="jcp-footer-brand col-span-2 sm:col-span-3 lg:col-span-1 mb-2 lg:mb-0 flex flex-col gap-3">
            {logoEl}
            {tagline && (
              <p style={{ fontFamily: F, fontSize: '0.8125rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
                {tagline}
              </p>
            )}
            {/* Social links — 40×40 tap targets */}
            {socialLinks && socialLinks.length > 0 && (
              <div className="flex gap-2 mt-1">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    className="jcp-footer-social-btn hover:bg-white/15 transition-colors"
                    style={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: 10, background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
          {cols.map((col, i) => (
            <div key={i} className="flex flex-col gap-2">
              <h4 style={{ fontFamily: F, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', margin: '0 0 4px' }}>
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-0 list-none p-0 m-0">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      {...((link as { external?: boolean }).external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="jcp-footer-link hover:text-white transition-colors"
                      style={{ fontFamily: F, fontSize: '0.875rem', color: 'rgba(255,255,255,0.72)', textDecoration: 'none', lineHeight: 1.5, display: 'flex', alignItems: 'center', minHeight: 36, paddingTop: 4, paddingBottom: 4 }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: F, fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>{copyrightLine}</p>
          <div className="flex flex-wrap gap-4">
            {bottomBar.map((link, i) => (
              <a key={i} href={link.href} style={{ fontFamily: F, fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }} className="hover:text-white/70 transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
