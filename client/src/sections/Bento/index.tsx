import React from 'react';
import type { BentoProps, BentoCard } from '../types';
import { JioButton, JioLabel } from '../Foundation';

function BentoCardItem({ card, className = '' }: { card: BentoCard; className?: string }) {
  const bgMap = {
    white: 'bg-white',
    soft: 'bg-[#F1F3F5]',
    primary: 'bg-[#3635F1] text-white',
    dark: 'bg-[#131313] text-white',
  };
  const bg = bgMap[card.background || 'soft'];
  const isLight = !card.background || card.background === 'white' || card.background === 'soft';
  const headingColor = isLight ? '#131313' : 'white';
  const bodyColor = isLight ? '#4B4F56' : 'rgba(255,255,255,0.8)';

  return (
    <div className={`relative rounded-[24px] overflow-hidden flex flex-col ${bg} ${className}`}>
      {card.imageUrl && (
        <div className="w-full overflow-hidden">
          <img src={card.imageUrl} alt={card.imageAlt || ''} className="w-full h-auto object-cover" />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        {card.label && (
          <span
            className="inline-block mb-2 text-xs font-semibold tracking-widest uppercase"
            style={{ fontFamily: 'var(--jio-font)', color: isLight ? '#3635F1' : 'rgba(255,255,255,0.7)' }}
          >
            {card.label}
          </span>
        )}
        {card.icon && (
          <div className="mb-3 w-10 h-10 rounded-xl flex items-center justify-center bg-[#EEF0FE] text-[#3635F1]">
            {card.icon}
          </div>
        )}
        <h3
          className="font-medium mb-2"
          style={{ fontFamily: 'var(--jio-font)', fontSize: '1.25rem', lineHeight: 1.3, letterSpacing: '-0.01em', color: headingColor }}
        >
          {card.heading}
        </h3>
        {card.body && (
          <p className="text-sm leading-relaxed flex-1" style={{ fontFamily: 'var(--jio-font)', color: bodyColor }}>
            {card.body}
          </p>
        )}
        {card.cta && (
          <div className="mt-4">
            <JioButton label={card.cta.label} href={card.cta.href} type="secondary" size="small" onDarkBg={!isLight} onClick={card.cta.onClick} />
          </div>
        )}
      </div>
    </div>
  );
}

export function Bento({ label, heading, subheading, cards, background = 'white' }: BentoProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';

  // Determine grid layout from card sizes
  const hasWide = cards.some(c => c.size === 'wide' || c.size === 'large');
  const hasTall = cards.some(c => c.size === 'tall');

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-12">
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
            <p className="mt-3 text-[#4B4F56]" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5 }}>
              {subheading}
            </p>
          )}
        </div>

        {/* Bento Grid */}
        {hasWide ? (
          // Asymmetric horizontal: 1 wide + 2 square
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {cards.map((card, i) => (
              <BentoCardItem
                key={i}
                card={card}
                className={card.size === 'wide' || card.size === 'large' ? 'lg:col-span-2' : ''}
              />
            ))}
          </div>
        ) : hasTall ? (
          // Asymmetric vertical: 1 tall + 2 stacked
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {cards.map((card, i) => (
              <BentoCardItem
                key={i}
                card={card}
                className={card.size === 'tall' ? 'lg:row-span-2' : ''}
              />
            ))}
          </div>
        ) : (
          // Symmetric: 2×2 or 3-col grid
          <div className={`grid grid-cols-1 md:grid-cols-2 ${cards.length >= 3 ? 'lg:grid-cols-3' : ''} gap-4`}>
            {cards.map((card, i) => (
              <BentoCardItem key={i} card={card} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
