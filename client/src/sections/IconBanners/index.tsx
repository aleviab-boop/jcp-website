import React, { useState } from 'react';
import type { IconBannersProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

export function IconBanners({
  property = 'with-icons',
  device = 'desktop',
  showHeader = true,
  showLabelAndButton = false,
  showInlineLabel = false,
  showInlineButton = false,
  showSlider = false,
  showTopPadding = true,
  showBottomPadding = true,
  label,
  title,
  subtext,
  primaryCta,
  secondaryCta,
  cards,
}: IconBannersProps) {
  const vp = device === 'mobile' ? 40 : 80;
  const [sliderPage, setSliderPage] = useState(0);

  // Slider: show 3 cards per page on desktop, 1 on mobile
  const cardsPerPage = device === 'mobile' ? 1 : 3;
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  const visibleCards = showSlider
    ? cards.slice(sliderPage * cardsPerPage, (sliderPage + 1) * cardsPerPage)
    : cards;

  return (
    <section style={{ paddingTop: showTopPadding ? vp : 0, paddingBottom: showBottomPadding ? vp : 0, fontFamily: F, background: 'var(--jio-color-bg-soft)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header block */}
        {showHeader && (
          <div className="text-center mb-10 max-w-3xl mx-auto">
            {label && (
              <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>
                {label}
              </span>
            )}
            <h2 style={{ fontFamily: F, fontSize: device === 'mobile' ? 'clamp(1.5rem,5vw,2rem)' : 'clamp(2rem,3.5vw,2.75rem)', fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--jio-color-heading)', margin: 0 }}>
              {title}
            </h2>
            {subtext && (
              <p className="mt-4" style={{ fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: 'var(--jio-color-body)' }}>
                {subtext}
              </p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {primaryCta && (
                  <a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                    style={{ background: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                    {primaryCta.label}
                  </a>
                )}
                {secondaryCta && (
                  <a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border"
                    style={{ borderColor: 'var(--jio-color-primary)', color: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                    {secondaryCta.label}
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((card, i) => (
            <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl bg-white hover:shadow-md transition-shadow"
              style={{ border: '1px solid var(--jio-color-border)' }}>

              {/* Icon (with-icons) */}
              {property === 'with-icons' && card.icon && (
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>
                  {card.icon}
                </div>
              )}

              {/* Image (only-content / with-pointers) */}
              {property !== 'with-icons' && card.image && (
                <div className="w-full rounded-xl overflow-hidden" style={{ height: 160 }}>
                  <img src={card.image} alt={card.heading} className="w-full h-full object-cover" />
                </div>
              )}

              {/* Inline label chip (showInlineLabel) */}
              {showInlineLabel && label && (
                <span className="self-start px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>
                  {label}
                </span>
              )}

              <h3 style={{ fontFamily: F, fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.35, letterSpacing: '-0.01em', color: 'var(--jio-color-heading)', margin: 0 }}>
                {card.heading}
              </h3>
              <p style={{ fontFamily: F, fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--jio-color-body)', margin: 0 }}>
                {card.body}
              </p>

              {/* Pointers (with-pointers) */}
              {property === 'with-pointers' && card.pointers && card.pointers.length > 0 && (
                <ul className="flex flex-col gap-2 mt-1">
                  {card.pointers.map((p, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm" style={{ color: 'var(--jio-color-body)' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--jio-color-primary)' }} />
                      {p.label}
                    </li>
                  ))}
                </ul>
              )}

              {/* Inline button per card (showInlineButton) */}
              {showInlineButton && primaryCta && (
                <a href={primaryCta.href} className="mt-auto self-start inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                  {primaryCta.label}
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Label + button row below cards (showLabelAndButton) */}
        {showLabelAndButton && (primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            {label && (
              <span className="text-sm font-semibold" style={{ color: 'var(--jio-color-muted)' }}>{label}</span>
            )}
            <div className="flex flex-wrap gap-3">
              {primaryCta && (
                <a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ background: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                  {primaryCta.label}
                </a>
              )}
              {secondaryCta && (
                <a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border"
                  style={{ borderColor: 'var(--jio-color-primary)', color: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                  {secondaryCta.label}
                </a>
              )}
            </div>
          </div>
        )}

        {/* Slider pagination dots (showSlider) */}
        {showSlider && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            {/* Prev arrow */}
            <button
              type="button"
              onClick={() => setSliderPage(p => Math.max(0, p - 1))}
              disabled={sliderPage === 0}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{
                background: sliderPage === 0 ? 'var(--jio-color-bg-soft)' : 'var(--jio-color-primary)',
                color: sliderPage === 0 ? 'var(--jio-color-muted)' : '#fff',
                border: 'none',
                cursor: sliderPage === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSliderPage(idx)}
                  style={{
                    width: sliderPage === idx ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: sliderPage === idx ? 'var(--jio-color-primary)' : 'var(--jio-color-border)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    padding: 0,
                  }}
                />
              ))}
            </div>

            {/* Next arrow */}
            <button
              type="button"
              onClick={() => setSliderPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={sliderPage === totalPages - 1}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{
                background: sliderPage === totalPages - 1 ? 'var(--jio-color-bg-soft)' : 'var(--jio-color-primary)',
                color: sliderPage === totalPages - 1 ? 'var(--jio-color-muted)' : '#fff',
                border: 'none',
                cursor: sliderPage === totalPages - 1 ? 'not-allowed' : 'pointer',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
