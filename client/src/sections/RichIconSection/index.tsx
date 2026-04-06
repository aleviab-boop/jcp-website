import React, { useState, useRef, useEffect } from 'react';
import type { RichIconSectionProps } from '../types';

const JIO_FONT = 'var(--jio-font, "JioType", "Inter", sans-serif)';

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export function RichIconSection({
  device = 'desktop',
  columnsPerRow = 3,
  showTopPadding = true,
  showBottomPadding = true,
  showHeader = true,
  showSelector = false,
  onDarkBg = false,
  largeIcon = false,
  label,
  title,
  subtext,
  primaryCta,
  secondaryCta,
  tabs,
  activeTab: activeTabProp,
  cards,
}: RichIconSectionProps & { largeIcon?: boolean }) {
  const [activeTab, setActiveTab] = useState(activeTabProp ?? tabs?.[0]?.id ?? '');
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const textColor = onDarkBg ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = onDarkBg ? 'rgba(255,255,255,0.7)' : 'var(--jio-color-body)';
  const cardBg = onDarkBg ? 'rgba(255,255,255,0.06)' : 'var(--jio-color-bg)';
  const cardBorder = onDarkBg ? 'rgba(255,255,255,0.12)' : 'var(--jio-color-border)';
  const sectionBg = onDarkBg ? 'var(--jio-color-heading)' : 'var(--jio-color-bg)';

  const colClass = columnsPerRow === 2
    ? 'grid-cols-1 sm:grid-cols-2'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const { ref: sectionRef, visible } = useReveal();

  const reveal = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  const cardReveal = (i: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : 'translateY(36px) scale(0.97)',
    transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${0.12 + i * 0.08}s, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${0.12 + i * 0.08}s`,
  });

  return (
    <section
      ref={sectionRef as React.Ref<HTMLElement>}
      style={{
        background: sectionBg,
        paddingTop: showTopPadding ? (device === 'mobile' ? 40 : 80) : 0,
        paddingBottom: showBottomPadding ? (device === 'mobile' ? 40 : 80) : 0,
        fontFamily: JIO_FONT,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="text-center mb-10">
            {label && (
              <span
                className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{ ...reveal(0), background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
              >
                {label}
              </span>
            )}
            <h2
              style={{
                ...reveal(0.06),
                fontFamily: JIO_FONT,
                fontSize: device === 'mobile' ? 'clamp(1.5rem, 5vw, 2rem)' : 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: textColor,
              }}
            >
              {title}
            </h2>
            {subtext && (
              <p
                className="mt-3 max-w-2xl mx-auto"
                style={{ ...reveal(0.12), fontFamily: JIO_FONT, fontSize: '1rem', lineHeight: 1.6, color: subtextColor }}
              >
                {subtext}
              </p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3" style={reveal(0.18)}>
                {primaryCta && (
                  <a
                    href={primaryCta.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
                  >
                    {primaryCta.label}
                  </a>
                )}
                {secondaryCta && (
                  <a
                    href={secondaryCta.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors hover:bg-[#F3F5FF]"
                    style={{ borderColor: 'var(--jio-color-primary)', color: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
                  >
                    {secondaryCta.label}
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {showSelector && tabs && tabs.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-150"
                style={{
                  fontFamily: JIO_FONT,
                  background: activeTab === tab.id ? 'var(--jio-color-primary)' : (onDarkBg ? 'rgba(255,255,255,0.08)' : 'var(--jio-color-bg-soft)'),
                  color: activeTab === tab.id ? '#FFFFFF' : subtextColor,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className={`grid ${colClass} gap-6`}>
          {cards.map((card, i) => {
            const isExpanded = expandedIdx === i;
            return (
              <div
                key={i}
                className="flex flex-col rounded-2xl border card-lift gradient-border group"
                style={{ ...cardReveal(i), background: cardBg, borderColor: cardBorder, padding: 24 }}
              >
                {/* Icon with float animation */}
                <div
                  className={`${largeIcon ? 'w-20 h-20 rounded-2xl' : 'w-12 h-12 rounded-xl'} flex items-center justify-center ${largeIcon ? 'mb-5' : 'mb-4'} flex-shrink-0 icon-float`}
                  style={{
                    background: onDarkBg ? 'rgba(54,53,241,0.2)' : 'var(--jio-color-primary-pale)',
                    color: 'var(--jio-color-primary)',
                    animationDelay: `${i * 0.3}s`,
                  }}
                >
                  {card.icon}
                </div>

                {card.label && card.subtitle && (
                  <span
                    className="inline-block mb-2 px-2 py-0.5 rounded-full text-xs font-semibold"
                    style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)', fontFamily: JIO_FONT }}
                  >
                    {card.label}
                  </span>
                )}

                {(card.subtitle || card.label) && (
                <h3
                  className="mb-2 transition-colors duration-300 group-hover:text-[var(--jio-color-primary)]"
                  style={{
                    fontFamily: JIO_FONT,
                    fontSize: largeIcon ? '1.1875rem' : '1.0625rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    letterSpacing: '-0.01em',
                    color: textColor,
                  }}
                >
                  {card.subtitle || card.label}
                </h3>
                )}

                <p
                  className="leading-relaxed flex-1"
                  style={{
                    fontFamily: JIO_FONT,
                    fontSize: largeIcon ? '0.9375rem' : '0.875rem',
                    lineHeight: largeIcon ? 1.65 : 1.6,
                    color: subtextColor,
                    display: '-webkit-box',
                    WebkitLineClamp: isExpanded ? 'unset' : 4,
                    WebkitBoxOrient: 'vertical' as const,
                    overflow: isExpanded ? 'visible' : 'hidden',
                  }}
                >
                  {card.paragraph || (card as any).body}
                </p>

                {card.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => setExpandedIdx(isExpanded ? null : i)}
                    className="mt-3 self-start text-sm font-semibold flex items-center gap-1 transition-all hover:gap-2"
                    style={{ color: 'var(--jio-color-primary)', fontFamily: JIO_FONT, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                  >
                    {isExpanded ? 'Show less' : card.ctaLabel}
                    <svg
                      width="14" height="14" viewBox="0 0 14 14" fill="none"
                      className="transition-transform duration-300"
                      style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    >
                      <path
                        d="M3 6l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
