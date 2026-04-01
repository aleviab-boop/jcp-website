import React from 'react';
import type { IndexFiftyFiftyProps } from '../types';
import { JioButton } from '../Foundation';

export function IndexFiftyFifty({ label, heading, subheading, items, background = 'white', cta }: IndexFiftyFiftyProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          {label && (
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
              style={{ fontFamily: 'var(--jio-font)' }}>
              {label}
            </span>
          )}
          <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
              {subheading}
            </p>
          )}
        </div>

        {/* Indexed items */}
        <div className="space-y-20">
          {items.map((item, i) => {
            const isEven = i % 2 === 0;
            const textBlock = (
              <div className="flex flex-col justify-center">
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EEF0FE] text-[#3635F1] font-semibold text-sm flex-shrink-0"
                  style={{ fontFamily: 'var(--jio-font)' }}>
                  {String(item.index).padStart(2, '0')}
                </div>
                <h3 style={{ fontFamily: 'var(--jio-font)', fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
                  {item.heading}
                </h3>
                <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
                  {item.body}
                </p>
              </div>
            );
            const imageBlock = item.imageUrl ? (
              <div className="w-full aspect-[5/4] overflow-hidden" style={{ borderRadius: 32 }}>
                <img src={item.imageUrl} alt={item.imageAlt ?? item.heading} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-full aspect-[5/4] bg-[#EEF0FE] rounded-3xl flex items-center justify-center">
                <span className="text-6xl font-semibold text-[#3635F1]/20" style={{ fontFamily: 'var(--jio-font)' }}>
                  {String(item.index).padStart(2, '0')}
                </span>
              </div>
            );

            return (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {isEven ? (
                  <>
                    {textBlock}
                    {imageBlock}
                  </>
                ) : (
                  <>
                    {imageBlock}
                    {textBlock}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {cta && (
          <div className="mt-16 flex justify-center">
            <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onClick={cta.onClick} />
          </div>
        )}
      </div>
    </section>
  );
}
