import React from 'react';
import type { FullWidthTextProps } from '../types';

const JIO_FONT = 'var(--jio-font, "JioType", "Inter", sans-serif)';

export function FullWidthText({
  alignment = 'center',
  device = 'desktop',
  onDarkBg = false,
  showLabel = true,
  showSubtext = true,
  showButtons = true,
  label,
  title,
  subtext,
  primaryCta,
  secondaryCta,
}: FullWidthTextProps) {
  const textAlign = alignment === 'center' ? 'text-center' : 'text-left';
  const itemsAlign = alignment === 'center' ? 'items-center' : 'items-start';
  const textColor = onDarkBg ? '#FFFFFF' : 'var(--jio-color-heading)';
  const subtextColor = onDarkBg ? 'rgba(255,255,255,0.7)' : 'var(--jio-color-body)';
  const vPad = device === 'mobile' ? 40 : 80;

  return (
    <section style={{ paddingTop: vPad, paddingBottom: vPad, fontFamily: JIO_FONT }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col ${itemsAlign} ${textAlign} max-w-3xl ${alignment === 'center' ? 'mx-auto' : ''}`}>
          {showLabel && label && (
            <span
              className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: onDarkBg ? 'rgba(54,53,241,0.25)' : 'var(--jio-color-primary-pale)',
                color: onDarkBg ? '#A5A4FF' : 'var(--jio-color-primary)',
                fontFamily: JIO_FONT,
              }}
            >
              {label}
            </span>
          )}
          <h2
            style={{
              fontFamily: JIO_FONT,
              fontSize: device === 'mobile' ? 'clamp(1.5rem, 5vw, 2rem)' : 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: textColor,
              margin: 0,
            }}
          >
            {title}
          </h2>
          {showSubtext && subtext && (
            <p
              className="mt-4"
              style={{
                fontFamily: JIO_FONT,
                fontSize: device === 'mobile' ? '0.9375rem' : '1rem',
                lineHeight: 1.65,
                color: subtextColor,
                maxWidth: '56ch',
              }}
            >
              {subtext}
            </p>
          )}
          {showButtons && (primaryCta || secondaryCta) && (
            <div className={`mt-7 flex flex-wrap gap-3 ${alignment === 'center' ? 'justify-center' : 'justify-start'}`}>
              {primaryCta && (
                <a
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
                >
                  {primaryCta.label}
                </a>
              )}
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border transition-colors hover:bg-[#F3F5FF]"
                  style={{ borderColor: 'var(--jio-color-primary)', color: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
                >
                  {secondaryCta.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
