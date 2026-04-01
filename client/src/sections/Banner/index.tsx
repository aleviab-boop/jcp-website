import React from 'react';
import type { BannerProps } from '../types';
import { JioButton } from '../Foundation';

const variantStyles: Record<string, { bg: string; heading: string; body: string; label: string }> = {
  purple: { bg: 'bg-[#E8E8FC]', heading: '#131313', body: '#4B4F56', label: '#3635F1' },
  teal: { bg: 'bg-[#E6FAF7]', heading: '#131313', body: '#4B4F56', label: '#0D9488' },
  dark: { bg: 'bg-[#131313]', heading: '#FFFFFF', body: 'rgba(255,255,255,0.7)', label: 'rgba(255,255,255,0.5)' },
  image: { bg: 'bg-[#131313]', heading: '#FFFFFF', body: 'rgba(255,255,255,0.7)', label: 'rgba(255,255,255,0.5)' },
};

export function Banner({ variant = 'purple', label, heading, subheading, cta, secondaryCta, backgroundImage }: BannerProps) {
  const style = variantStyles[variant] ?? variantStyles.purple;
  const isDark = variant === 'dark' || variant === 'image';

  return (
    <section className="py-6 px-6">
      <div className="max-w-[1184px] mx-auto">
        <div
          className={`relative overflow-hidden ${style.bg} flex flex-col md:flex-row items-center justify-between gap-8 px-10 py-12`}
          style={{ borderRadius: 24 }}
        >
          {/* Background image overlay */}
          {variant === 'image' && backgroundImage && (
            <div className="absolute inset-0 z-0">
              <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50" />
            </div>
          )}

          <div className="relative z-10 flex-1">
            {label && (
              <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase"
                style={{ fontFamily: 'var(--jio-font)', color: style.label }}>
                {label}
              </span>
            )}
            <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: style.heading }}>
              {heading}
            </h2>
            {subheading && (
              <p className="mt-3" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: style.body }}>
                {subheading}
              </p>
            )}
          </div>

          {(cta || secondaryCta) && (
            <div className="relative z-10 flex flex-wrap gap-3 flex-shrink-0">
              {cta && <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onDarkBg={isDark} onClick={cta.onClick} />}
              {secondaryCta && <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" onDarkBg={isDark} onClick={secondaryCta.onClick} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
