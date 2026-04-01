import React from 'react';
import type { FullWidthMediaProps } from '../types';

const ratioMap: Record<string, string> = {
  '16:5': 'aspect-[16/5]',
  '16:9': 'aspect-video',
  '3:2': 'aspect-[3/2]',
};

export function FullWidthMedia({ label, heading, subheading, imageUrl, imageAlt = '', ratio = '16:5', caption, background = 'white' }: FullWidthMediaProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {(label || heading || subheading) && (
          <div className="mb-10 max-w-2xl">
            {label && (
              <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
                style={{ fontFamily: 'var(--jio-font)' }}>
                {label}
              </span>
            )}
            {heading && (
              <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
                {subheading}
              </p>
            )}
          </div>
        )}

        <div className={`w-full overflow-hidden ${ratioMap[ratio] ?? 'aspect-[16/5]'}`}
          style={{ borderRadius: 32 }}>
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {caption && (
          <p className="mt-4 text-center text-sm text-[#8C919C]" style={{ fontFamily: 'var(--jio-font)' }}>
            {caption}
          </p>
        )}
      </div>
    </section>
  );
}
