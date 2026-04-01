import React from 'react';
import type { RichIconSectionProps } from '../types';
import { JioButton } from '../Foundation';

const colMap: Record<number, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function RichIconSection({ label, heading, subheading, cards, background = 'white', columns = 3, cta }: RichIconSectionProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          {label && (
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
              style={{ fontFamily: 'var(--jio-font)' }}>
              {label}
            </span>
          )}
          <h2 style={{
            fontFamily: 'var(--jio-font)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: '#131313',
          }}>
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
              {subheading}
            </p>
          )}
        </div>

        <div className={`grid ${colMap[columns] ?? colMap[3]} gap-6`}>
          {cards.map((card, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 bg-white border border-[#C5C9D2] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3635F1]/10 transition-all duration-150"
              style={{ borderRadius: 24, padding: 24 }}
            >
              <div
                className="flex items-center justify-center text-[#3635F1] bg-[#EEF0FE] flex-shrink-0"
                style={{ width: 32, height: 32, borderRadius: 4 }}
              >
                {card.icon}
              </div>
              <div>
                <p className="font-medium mb-1" style={{ fontFamily: 'var(--jio-font)', fontSize: '1.125rem', lineHeight: 1.4, letterSpacing: '-0.02em', color: '#1C1E21' }}>
                  {card.title}
                </p>
                <p style={{ fontFamily: 'var(--jio-font)', fontSize: '0.875rem', lineHeight: 1.5, color: '#4B4F56' }}>
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {cta && (
          <div className="mt-10 flex justify-center">
            <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onClick={cta.onClick} />
          </div>
        )}
      </div>
    </section>
  );
}
