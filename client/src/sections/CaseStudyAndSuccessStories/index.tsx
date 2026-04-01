import React, { useState } from 'react';
import type { CaseStudyProps, CaseStudyCard } from '../types';
import { JioButton, JioLabel, JioPagination } from '../Foundation';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

function CaseStudyCardItem({ card }: { card: CaseStudyCard }) {
  return (
    <div className="bg-[#131313] rounded-[24px] p-8 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        {card.logo ? (
          <img src={card.logo} alt={card.logoAlt || card.company} className="h-8 w-auto object-contain brightness-0 invert" />
        ) : (
          <span className="text-white font-semibold text-lg" style={{ fontFamily: 'var(--jio-font)' }}>
            {card.company}
          </span>
        )}
        {card.industry && (
          <span className="text-xs text-white/40 uppercase tracking-widest" style={{ fontFamily: 'var(--jio-font)' }}>
            {card.industry}
          </span>
        )}
      </div>

      {/* Quote */}
      {card.quote && (
        <div className="flex-1 mb-6">
          <Quote className="w-6 h-6 text-[#3635F1] mb-3" />
          <p className="text-white/90 leading-relaxed" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.6 }}>
            {card.quote}
          </p>
        </div>
      )}

      {/* Metrics */}
      {card.metrics && card.metrics.length > 0 && (
        <div className={`grid grid-cols-${Math.min(card.metrics.length, 3)} gap-4 pt-6 border-t border-white/10`}>
          {card.metrics.map((m, i) => (
            <div key={i}>
              <p className="text-2xl font-semibold text-white" style={{ fontFamily: 'var(--jio-font)', letterSpacing: '-0.02em' }}>
                {m.value}
              </p>
              <p className="text-xs text-white/50 mt-0.5" style={{ fontFamily: 'var(--jio-font)' }}>
                {m.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      {card.cta && (
        <div className="mt-6">
          <JioButton label={card.cta.label} href={card.cta.href} type="secondary" size="small" onDarkBg onClick={card.cta.onClick} />
        </div>
      )}
    </div>
  );
}

export function CaseStudyAndSuccessStories({ label, heading, subheading, cards, background = 'white', cta }: CaseStudyProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const visibleCount = 3;
  const totalPages = Math.ceil(cards.length / visibleCount);
  const visibleCards = cards.slice(currentPage * visibleCount, (currentPage + 1) * visibleCount);

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 gap-6">
          <div className="max-w-2xl">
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
          {cta && (
            <div className="flex-shrink-0">
              <JioButton label={cta.label} href={cta.href} type="secondary" onClick={cta.onClick} />
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((card, i) => (
            <CaseStudyCardItem key={i} card={card} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="w-10 h-10 rounded-full border border-[#C5C9D2] flex items-center justify-center text-[#4B4F56] hover:border-[#3635F1] hover:text-[#3635F1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentPage(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-150 ${i === currentPage ? 'bg-[#3635F1] w-6' : 'bg-[#C5C9D2] hover:bg-[#3635F1]/40'}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
              className="w-10 h-10 rounded-full border border-[#C5C9D2] flex items-center justify-center text-[#4B4F56] hover:border-[#3635F1] hover:text-[#3635F1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
