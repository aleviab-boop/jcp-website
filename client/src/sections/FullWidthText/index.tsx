import React from 'react';
import type { FullWidthTextProps } from '../types';
import { JioButton } from '../Foundation';

export function FullWidthText({ label, heading, subheading, body, background = 'white', align = 'center', cta, secondaryCta }: FullWidthTextProps) {
  const bgMap: Record<string, string> = {
    white: 'bg-white',
    soft: 'bg-[#F1F3F5]',
    dark: 'bg-[#131313]',
    primary: 'bg-[#3635F1]',
  };
  const isDark = background === 'dark' || background === 'primary';
  const headingColor = isDark ? '#FFFFFF' : '#131313';
  const bodyColor = isDark ? 'rgba(255,255,255,0.75)' : '#4B4F56';
  const labelColor = isDark ? 'rgba(255,255,255,0.6)' : '#3635F1';
  const textAlign = align === 'left' ? 'text-left' : 'text-center';
  const mx = align === 'left' ? '' : 'mx-auto';

  return (
    <section className={`${bgMap[background] ?? 'bg-white'} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className={`max-w-3xl ${mx} ${textAlign}`}>
          {label && (
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase"
              style={{ fontFamily: 'var(--jio-font)', color: labelColor }}>
              {label}
            </span>
          )}
          <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: headingColor }}>
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 text-lg font-medium" style={{ fontFamily: 'var(--jio-font)', lineHeight: 1.4, letterSpacing: '-0.02em', color: headingColor }}>
              {subheading}
            </p>
          )}
          {body && (
            <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: bodyColor }}>
              {body}
            </p>
          )}
          {(cta || secondaryCta) && (
            <div className={`mt-8 flex flex-wrap gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
              {cta && <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onDarkBg={isDark} onClick={cta.onClick} />}
              {secondaryCta && <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" onDarkBg={isDark} onClick={secondaryCta.onClick} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
