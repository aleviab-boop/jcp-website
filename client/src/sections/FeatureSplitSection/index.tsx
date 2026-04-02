import React, { useState } from 'react';
import type { FeatureSplitSectionProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function FeatureSplitSection(props: FeatureSplitSectionProps) {
  const {
    device = 'desktop',
    imagePosition = 'none',
    onDarkBg = false,
    showHeader = true,
    showSubsectionTitle = false,
    showButton = false,
    showTopPadding = true,
    showBottomPadding = true,
    label,
    subtext,
    primaryCta,
    secondaryCta,
    image,
    subsectionTitle,
    features,
    buttonCta,
  } = props;
  // Resolve title: spec uses `title`, legacy pages pass `heading`
  const title = props.title || (props as any).heading;

  const [activeIdx, setActiveIdx] = useState(() => {
    const idx = features.findIndex(f => f.defaultActive);
    return idx >= 0 ? idx : 0;
  });
  const vp = device === 'mobile' ? 40 : 80;
  const textColor = onDarkBg ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = onDarkBg ? 'rgba(255,255,255,0.7)' : 'var(--jio-color-body)';
  const bg = onDarkBg ? 'var(--jio-color-heading)' : 'var(--jio-color-bg)';
  const hasImage = imagePosition !== 'none' && image;
  return (
    <section style={{ paddingTop: showTopPadding ? vp : 0, paddingBottom: showBottomPadding ? vp : 0, fontFamily: F, background: bg }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (title || label) && (
          <div className="mb-10 max-w-3xl">
            {label && (
              <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{ background: onDarkBg ? 'rgba(54,53,241,0.25)' : 'var(--jio-color-primary-pale)', color: onDarkBg ? '#A5A4FF' : 'var(--jio-color-primary)' }}>
                {label}
              </span>
            )}
            {title && (
              <h2 style={{ fontFamily: F, fontSize: device === 'mobile' ? 'clamp(1.5rem,5vw,2rem)' : 'clamp(2rem,3.5vw,2.75rem)', fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.02em', color: textColor, margin: 0 }}>
                {title}
              </h2>
            )}
            {subtext && (
              <p className="mt-3" style={{ fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: subtextColor }}>
                {subtext}
              </p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {primaryCta && <a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{ background: 'var(--jio-color-primary)' }}>{primaryCta.label}</a>}
                {secondaryCta && <a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{ borderColor: 'var(--jio-color-primary)', color: 'var(--jio-color-primary)' }}>{secondaryCta.label}</a>}
              </div>
            )}
          </div>
        )}
        <div className={`grid ${hasImage ? 'grid-cols-1 lg:grid-cols-2 gap-12 items-start' : 'grid-cols-1'}`}>
          {hasImage && imagePosition === 'left' && (
            <div className="rounded-2xl overflow-hidden sticky top-24" style={{ borderRadius: 20 }}>
              <img src={image!.src} alt={image!.alt} className="w-full h-auto block" />
            </div>
          )}
          <div className="flex flex-col">
            {showSubsectionTitle && subsectionTitle && (
              <h3 className="mb-4" style={{ fontFamily: F, fontSize: '1.125rem', fontWeight: 600, color: textColor }}>
                {subsectionTitle}
              </h3>
            )}
            <div className="flex flex-col">
              {features.map((feat, i) => {
                const isActive = activeIdx === i;
                // Resolve feature label/title: spec uses stepLabel, legacy may use title
                const stepLabel = feat.stepLabel || (feat as any).title;
                // Resolve feature subtitle/body: spec uses subtitle+body, legacy uses stepLabel+body
                const subtitle = feat.subtitle || feat.stepLabel;
                const body = feat.body || feat.description;
                return (
                  <div
                    key={i}
                    className="relative transition-all duration-200"
                    style={{
                      background: isActive ? (onDarkBg ? 'rgba(54,53,241,0.12)' : 'var(--jio-color-bg-faq-active,#F3F5FF)') : 'transparent',
                      borderRadius: isActive ? 12 : 0,
                      marginBottom: 2,
                    }}
                  >
                    {/* Foundation/Progress thin bar — active indicator per spec */}
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 3,
                      borderRadius: 3,
                      background: isActive ? 'var(--jio-color-primary)' : (onDarkBg ? 'rgba(255,255,255,0.08)' : 'var(--jio-color-border,#E5E7EB)'),
                      transition: 'background 0.2s',
                    }} />
                    <button
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className="w-full flex items-center gap-4 text-left"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '18px 16px 18px 20px' }}
                    >
                      {stepLabel && feat.subtitle && (
                        <span className="text-xs font-bold tracking-widest uppercase flex-shrink-0" style={{ color: 'var(--jio-color-primary)', minWidth: 32 }}>
                          {stepLabel}
                        </span>
                      )}
                      <span style={{ fontFamily: F, fontSize: '1rem', fontWeight: 600, lineHeight: 1.35, color: textColor, flex: 1 }}>
                        {subtitle}
                      </span>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors" style={{ background: isActive ? 'var(--jio-color-primary)' : 'transparent', color: isActive ? '#fff' : 'var(--jio-color-muted,#9CA3AF)', border: isActive ? 'none' : '1.5px solid var(--jio-color-border,#E5E7EB)' }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d={isActive ? 'M2 7l4-4 4 4' : 'M2 5l4 4 4-4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                    {isActive && (
                      <div style={{ padding: '0 16px 18px 20px' }}>
                        {body && <p style={{ fontFamily: F, fontSize: '0.9375rem', lineHeight: 1.65, color: subtextColor, margin: 0 }}>{body}</p>}
                        {feat.pointers && feat.pointers.length > 0 && (
                          <ul className="mt-4 flex flex-col gap-2">
                            {feat.pointers.map((p, j) => (
                              <li key={j} className="flex items-center gap-2 text-sm" style={{ color: subtextColor }}>
                                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--jio-color-primary)' }} />
                                {p.text}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {showButton && buttonCta && (
              <a href={buttonCta.href} className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white w-fit" style={{ background: 'var(--jio-color-primary)' }}>
                {buttonCta.label}
              </a>
            )}
          </div>
          {hasImage && imagePosition !== 'left' && (
            <div className="rounded-2xl overflow-hidden sticky top-24" style={{ borderRadius: 20 }}>
              <img src={image!.src} alt={image!.alt} className="w-full h-auto block" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
