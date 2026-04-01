import React from 'react';
import type { MetricsProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Metrics(props: MetricsProps) {
  const {
    device = 'desktop',
    type = 'full-bleed',
    showSupportLabel = false,
    showTopPadding = true,
    showBottomPadding = true,
    label,
    subtext,
    primaryCta,
    secondaryCta,
    supportLabel,
    backgroundImage,
    metrics,
  } = props;
  // Resolve title: spec uses title, legacy uses heading
  const title = props.title || (props as any).heading;
  // Auto-show header if title is provided (even if showHeader not explicitly set)
  const showHeader = props.showHeader !== undefined ? props.showHeader : !!title;

  const vp = device === 'mobile' ? 40 : 80;
  const isFullBleed = type === 'full-bleed';
  const isPartialBanner = type === 'partial-banner';
  const bg = isFullBleed ? 'var(--jio-color-heading)' : isPartialBanner ? 'var(--jio-color-primary)' : 'var(--jio-color-primary-pale)';
  const textColor = (isFullBleed || isPartialBanner) ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = (isFullBleed || isPartialBanner) ? 'rgba(255,255,255,0.7)' : 'var(--jio-color-body)';
  return (
    <section style={{ paddingTop: showTopPadding ? vp : 0, paddingBottom: showBottomPadding ? vp : 0, fontFamily: F, background: isFullBleed ? bg : 'transparent' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ background: isFullBleed ? 'transparent' : bg, borderRadius: isFullBleed ? 0 : 24, padding: isFullBleed ? 0 : device === 'mobile' ? 32 : 56, backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          {showHeader && (
            <div className="text-center mb-10 max-w-3xl mx-auto">
              {label && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{ background: 'rgba(255,255,255,0.15)', color: textColor }}>
                  {label}
                </span>
              )}
              {title && (
                <h2 style={{ fontFamily: F, fontSize: device === 'mobile' ? 'clamp(1.5rem,5vw,2rem)' : 'clamp(2rem,3.5vw,2.75rem)', fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.02em', color: textColor, margin: 0 }}>
                  {title}
                </h2>
              )}
              {subtext && (
                <p className="mt-4" style={{ fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: subtextColor }}>
                  {subtext}
                </p>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2">
                <div className="flex items-baseline gap-1">
                  <span style={{ fontFamily: F, fontSize: device === 'mobile' ? '2rem' : 'clamp(2.5rem,5vw,3.5rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.03em', color: textColor }}>
                    {m.value}
                  </span>
                  {m.showProfit && <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#22C55E' }}>↑</span>}
                  {m.showLoss && <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#EF4444' }}>↓</span>}
                </div>
                <p style={{ fontFamily: F, fontSize: '0.875rem', lineHeight: 1.5, color: subtextColor, margin: 0 }}>
                  {m.bodyCopy}
                </p>
              </div>
            ))}
          </div>
          {showSupportLabel && supportLabel && (
            <p className="mt-8 text-center text-sm" style={{ fontFamily: F, color: subtextColor }}>
              {supportLabel}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {primaryCta && <a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold" style={{ background: 'var(--jio-color-white)', color: 'var(--jio-color-primary)' }}>{primaryCta.label}</a>}
              {secondaryCta && <a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#fff' }}>{secondaryCta.label}</a>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
