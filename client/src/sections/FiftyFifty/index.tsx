import React from 'react';
import type { FiftyFiftyProps } from '../types';
import { JioButton, JioPointer } from '../Foundation';

const ratioMap: Record<string, string> = {
  '5:4': 'aspect-[5/4]',
  '3:2': 'aspect-[3/2]',
  '1:1': 'aspect-square',
};

export function FiftyFifty({ label, heading, subheading, body, imageUrl, imageAlt = '', imagePosition = 'right', imageRatio = '5:4', pointers, cta, secondaryCta, background = 'white' }: FiftyFiftyProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const isImageLeft = imagePosition === 'left';

  const textBlock = (
    <div className="flex flex-col justify-center">
      {label && (
        <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
          style={{ fontFamily: 'var(--jio-font)' }}>
          {label}
        </span>
      )}
      <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3 font-medium" style={{ fontFamily: 'var(--jio-font)', fontSize: '1.125rem', lineHeight: 1.4, letterSpacing: '-0.02em', color: '#1C1E21' }}>
          {subheading}
        </p>
      )}
      {body && (
        <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
          {body}
        </p>
      )}
      {pointers && pointers.length > 0 && (
        <div className="mt-6 space-y-1">
          {pointers.map((p, i) => <JioPointer key={i} pointerText={p} type="check" />)}
        </div>
      )}
      {(cta || secondaryCta) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {cta && <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onClick={cta.onClick} />}
          {secondaryCta && <JioButton label={secondaryCta.label} href={secondaryCta.href} type="secondary" onClick={secondaryCta.onClick} />}
        </div>
      )}
    </div>
  );

  const imageBlock = (
    <div className={`w-full overflow-hidden ${ratioMap[imageRatio] ?? 'aspect-[5/4]'}`}
      style={{ borderRadius: 32 }}>
      <img src={imageUrl} alt={imageAlt} className="w-full h-full object-cover" />
    </div>
  );

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {isImageLeft ? (
            <>
              {imageBlock}
              {textBlock}
            </>
          ) : (
            <>
              {textBlock}
              {imageBlock}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
