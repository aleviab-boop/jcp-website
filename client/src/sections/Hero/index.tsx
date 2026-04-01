import React from 'react';
import type { HeroProps } from '../types';
import { JioButton, JioLabel } from '../Foundation';
import { Check } from 'lucide-react';

export function Hero({
  label,
  heading,
  accentText,
  subheading,
  cta,
  secondaryCta,
  imageUrl,
  imageAlt = '',
  imagePosition = 'right',
  trustBadges = [],
  background = 'white',
}: HeroProps) {
  const bgMap = {
    white: 'bg-white',
    gradient: 'bg-gradient-to-br from-[#F8F9FF] via-white to-[#FFF8F8]',
    dark: 'bg-[#131313] text-white',
  };
  const bg = bgMap[background] || bgMap.white;
  const textColor = background === 'dark' ? 'text-white' : 'text-[#131313]';
  const subtextColor = background === 'dark' ? 'text-white/80' : 'text-[#4B4F56]';

  const textBlock = (
    <div className="flex flex-col justify-center">
      {label && <JioLabel label={label} size="small" onDarkBg={background === 'dark'} className="mb-4" />}
      <h1
        className={textColor}
        style={{
          fontFamily: 'var(--jio-font)',
          fontSize: imagePosition === 'right' ? 'clamp(2.5rem, 4vw, 3.5rem)' : 'clamp(2rem, 3.5vw, 3rem)',
          fontWeight: 500,
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
        }}
      >
        {heading}
        {accentText && (
          <>
            {' '}
            <span className="text-[#3635F1]">{accentText}</span>
          </>
        )}
      </h1>
      {subheading && (
        <p className={`mt-4 ${subtextColor}`} style={{ fontFamily: 'var(--jio-font)', fontSize: '1.125rem', lineHeight: 1.5 }}>
          {subheading}
        </p>
      )}
      {(cta || secondaryCta) && (
        <div className="flex flex-wrap gap-4 mt-8">
          {cta && <JioButton label={cta.label} href={cta.href} type="primary" onClick={cta.onClick} size="large" onDarkBg={background === 'dark'} />}
          {secondaryCta && <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" onClick={secondaryCta.onClick} size="large" onDarkBg={background === 'dark'} />}
        </div>
      )}
      {trustBadges.length > 0 && (
        <div className="flex flex-wrap gap-4 mt-8 items-center">
          {trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2 text-sm" style={{ fontFamily: 'var(--jio-font)', color: background === 'dark' ? 'white' : '#4B4F56' }}>
              <Check className="w-4 h-4 text-[#3635F1]" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const imageBlock = imageUrl ? (
    <div className="w-full overflow-hidden rounded-[32px]">
      <img src={imageUrl} alt={imageAlt} className="w-full h-auto" />
    </div>
  ) : null;

  if (imagePosition === 'background' && imageUrl) {
    return (
      <section className={`relative py-24 overflow-hidden ${bg}`}>
        <div className="absolute inset-0 z-0">
          <img src={imageUrl} alt={imageAlt} className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative z-10 max-w-[1184px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">{textBlock}</div>
        </div>
      </section>
    );
  }

  if (imagePosition === 'below') {
    return (
      <section className={`${bg} py-20`}>
        <div className="max-w-[1184px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">{textBlock}</div>
          {imageBlock}
        </div>
      </section>
    );
  }

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {imagePosition !== 'right' ? (
            <>{imageBlock}{textBlock}</>
          ) : (
            <>{textBlock}{imageBlock}</>
          )}
        </div>
      </div>
    </section>
  );
}
