import React, { useState } from 'react';
import type { ProductCardsProps, ProductCard } from '../types';
import { JioButton, JioLabel, JioPointer } from '../Foundation';
import { ArrowRight } from 'lucide-react';

function ProductCardItem({ card }: { card: ProductCard }) {
  const isHighlighted = card.highlighted;
  return (
    <div
      className={`flex flex-col rounded-[24px] overflow-hidden border transition-shadow duration-200 hover:shadow-lg ${
        isHighlighted
          ? 'border-[#3635F1] shadow-md shadow-[#3635F1]/10'
          : 'border-[#C5C9D2]'
      }`}
    >
      {/* Card image */}
      {card.icon ? (
        <div className={`p-6 ${isHighlighted ? 'bg-[#3635F1]' : 'bg-[#F1F3F5]'}`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isHighlighted ? 'bg-white/20 text-white' : 'bg-white text-[#3635F1]'}`}>
            {card.icon}
          </div>
        </div>
      ) : null}

      <div className="p-6 flex flex-col flex-1">
        {card.label && (
          <span
            className="inline-block mb-2 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
            style={{ fontFamily: 'var(--jio-font)' }}
          >
            {card.label}
          </span>
        )}
        <h3
          className="font-medium mb-2 text-[#131313]"
          style={{ fontFamily: 'var(--jio-font)', fontSize: '1.25rem', lineHeight: 1.3, letterSpacing: '-0.01em' }}
        >
          {card.name}
        </h3>
        <p className="text-sm text-[#4B4F56] leading-relaxed mb-4" style={{ fontFamily: 'var(--jio-font)' }}>
          {card.description}
        </p>

        {card.features && card.features.length > 0 && (
          <div className="mb-4 space-y-1 flex-1">
            {card.features.map((f, i) => (
              <JioPointer key={i} type="check" pointerText={f} device="desktop" />
            ))}
          </div>
        )}

        {card.price && (
          <div className="mb-4">
            <span className="text-2xl font-semibold text-[#131313]" style={{ fontFamily: 'var(--jio-font)' }}>
              {card.price}
            </span>
            {card.priceUnit && (
              <span className="text-sm text-[#8C919C] ml-1" style={{ fontFamily: 'var(--jio-font)' }}>
                {card.priceUnit}
              </span>
            )}
          </div>
        )}

        {card.cta && (
          <div className="mt-auto">
            <JioButton
              label={card.cta.label}
              href={card.cta.href}
              type={isHighlighted ? 'primary' : 'secondary'}
              onClick={card.cta.onClick}
              variant="icon-right"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function ProductCards({ label, heading, subheading, cards, background = 'white' }: ProductCardsProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const colClass = cards.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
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

        {/* Card Grid */}
        <div className={`grid grid-cols-1 ${colClass} gap-6`}>
          {cards.map((card, i) => (
            <ProductCardItem key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
