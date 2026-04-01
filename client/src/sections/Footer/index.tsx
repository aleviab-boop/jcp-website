import React from 'react';
import type { FooterProps } from '../types';
import { Link } from 'wouter';

export function Footer({ logo, tagline, linkGroups, socialLinks = [], legalLinks = [], copyright }: FooterProps) {
  return (
    <footer className="bg-[#131313] text-white">
      <div className="max-w-[1184px] mx-auto px-6 py-16">
        {/* Top section: logo + link columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo + tagline */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            {logo && <div className="mb-4">{logo}</div>}
            {tagline && (
              <p className="text-sm text-white/60 leading-relaxed" style={{ fontFamily: 'var(--jio-font)' }}>
                {tagline}
              </p>
            )}
            {socialLinks.length > 0 && (
              <div className="flex gap-3 mt-6">
                {socialLinks.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-150"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {linkGroups.map((group, gi) => (
            <div key={gi}>
              <h4
                className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4"
                style={{ fontFamily: 'var(--jio-font)' }}
              >
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link, li) => (
                  <li key={li}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                      style={{ fontFamily: 'var(--jio-font)' }}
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
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40" style={{ fontFamily: 'var(--jio-font)' }}>
            {copyright || `© ${new Date().getFullYear()} Jio Commerce Platform. All rights reserved.`}
          </p>
          {legalLinks.length > 0 && (
            <div className="flex flex-wrap gap-6">
              {legalLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-xs text-white/40 hover:text-white/70 transition-colors duration-150"
                  style={{ fontFamily: 'var(--jio-font)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
