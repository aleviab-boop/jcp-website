import React, { useState } from 'react';
import type { FeatureSplitSectionProps } from '../types';
import { JioButton, JioLabel } from '../Foundation';

export function FeatureSplitSection({
  label,
  heading,
  subheading,
  imageUrl,
  imageAlt = '',
  imagePosition = 'right',
  features,
  cta,
  background = 'white',
}: FeatureSplitSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const isImageLeft = imagePosition === 'left';

  const imageBlock = imageUrl ? (
    <div className="w-full overflow-hidden rounded-[32px] aspect-[5/4]">
      <img src={imageUrl} alt={imageAlt} className="w-full h-full object-cover" />
    </div>
  ) : null;

  const textBlock = (
    <div className="flex flex-col justify-center">
      {label && <JioLabel label={label} size="small" className="mb-4" />}
      <h2
        style={{
          fontFamily: 'var(--jio-font)',
          fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
          fontWeight: 500,
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          color: '#131313',
        }}
      >
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
          {subheading}
        </p>
      )}

      {features.length > 0 && (
        <div className="mt-8 space-y-1">
          {features.map((f, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`w-full text-left rounded-xl p-4 transition-all duration-200 border ${
                i === activeIdx
                  ? 'bg-[#F3F5FF] border-[#3635F1]/20'
                  : 'bg-transparent border-transparent hover:bg-[#F8F9FA]'
              }`}
            >
              <div className="flex items-center gap-3 mb-1">
                <div
                  className={`w-2 h-2 rounded-full flex-shrink-0 transition-colors duration-200 ${
                    i === activeIdx ? 'bg-[#3635F1]' : 'bg-[#C5C9D2]'
                  }`}
                />
                {f.icon ? (
                  <span className={`flex-shrink-0 ${ i === activeIdx ? 'text-[#3635F1]' : 'text-[#8C919C]' }`}>
                    {f.icon}
                  </span>
                ) : null}
                <span
                  className={`font-semibold text-sm ${ i === activeIdx ? 'text-[#1C1E21]' : 'text-[#8C919C]' }`}
                  style={{ fontFamily: 'var(--jio-font)', letterSpacing: '-0.01em' }}
                >
                  {f.title}
                </span>
              </div>
              {i === activeIdx && (
                <p
                  className="pl-5 text-sm text-[#4B4F56] leading-relaxed"
                  style={{ fontFamily: 'var(--jio-font)' }}
                >
                  {f.body}
                </p>
              )}
            </button>
          ))}
        </div>
      )}

      {cta && (
        <div className="mt-8">
          <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onClick={cta.onClick} />
        </div>
      )}
    </div>
  );

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className={`grid grid-cols-1 ${imageUrl ? 'lg:grid-cols-2' : ''} gap-12 items-center`}>
          {isImageLeft ? (
            <>{imageBlock}{textBlock}</>
          ) : (
            <>{textBlock}{imageBlock}</>
          )}
        </div>
      </div>
    </section>
  );
}
