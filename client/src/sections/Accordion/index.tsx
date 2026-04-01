import React, { useState } from 'react';
import type { AccordionProps } from '../types';
import { ChevronDown } from 'lucide-react';

export function Accordion({ label, heading, subheading, items, background = 'white', defaultOpen }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen ?? null);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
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

        {/* Accordion items */}
        <div className="max-w-3xl space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="border border-[#E5E7EB] bg-white overflow-hidden transition-all duration-150"
                style={{ borderRadius: 16 }}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="font-medium" style={{ fontFamily: 'var(--jio-font)', fontSize: '1.125rem', lineHeight: 1.4, letterSpacing: '-0.02em', color: '#131313' }}>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`flex-shrink-0 text-[#8C919C] transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-0">
                    <p style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
