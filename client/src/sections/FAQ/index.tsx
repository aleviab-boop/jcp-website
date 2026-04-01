import React, { useState } from 'react';
import type { FaqProps, FaqItem } from '../types';
import { JioButton, JioLabel } from '../Foundation';
import { Plus, Minus } from 'lucide-react';

function FaqItemComponent({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`rounded-2xl border transition-all duration-200 ${
        isOpen
          ? 'bg-[#F3F5FF] border-[#3635F1]/20 shadow-sm'
          : 'bg-white border-[#E5E7EB] hover:border-[#C5C9D2]'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 p-6 text-left"
      >
        <span
          className="font-medium text-[#1C1E21] flex-1"
          style={{ fontFamily: 'var(--jio-font)', fontSize: '1.125rem', lineHeight: 1.4, letterSpacing: '-0.01em' }}
        >
          {item.question}
        </span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-150 ${isOpen ? 'bg-[#3635F1] text-white' : 'bg-[#E5E7EB] text-[#8C919C]'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 pt-0">
          <p className="text-sm text-[#4B4F56] leading-relaxed" style={{ fontFamily: 'var(--jio-font)' }}>
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}

export function FAQ({ label, heading, subheading, items, showCategories = false, background = 'white', cta }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';

  const categories = showCategories ? Array.from(new Set(items.map(i => i.category).filter(Boolean))) as string[] : [];
  const filteredItems = activeCategory ? items.filter(i => i.category === activeCategory) : items;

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

        {/* Category filter */}
        {showCategories && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150 ${
                activeCategory === null
                  ? 'bg-[#3635F1] text-white'
                  : 'bg-[#E7E7FF] text-[#3635F1] hover:bg-[#3635F1]/10'
              }`}
              style={{ fontFamily: 'var(--jio-font)' }}
            >
              All
            </button>
            {categories.map((cat, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150 ${
                  activeCategory === cat
                    ? 'bg-[#3635F1] text-white'
                    : 'bg-[#E7E7FF] text-[#3635F1] hover:bg-[#3635F1]/10'
                }`}
                style={{ fontFamily: 'var(--jio-font)' }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-3">
          {filteredItems.map((item, i) => (
            <FaqItemComponent
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* CTA */}
        {cta && (
          <div className="flex justify-center mt-10">
            <JioButton label={cta.label} href={cta.href} type="primary" onClick={cta.onClick} />
          </div>
        )}
      </div>
    </section>
  );
}
