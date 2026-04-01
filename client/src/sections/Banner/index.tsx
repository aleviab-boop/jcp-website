import React from 'react';
import type { BannerProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

// Map legacy type prop to bgColor
function resolveBgColor(type?: string, bgColor?: string): string {
  if (bgColor) return bgColor;
  if (type === 'teal') return 'var(--jio-color-banner-teal,#E6FAF7)';
  if (type === 'dark') return 'var(--jio-color-heading)';
  // default / purple
  return 'var(--jio-color-banner-purple,#E8E8FC)';
}

export function Banner(props: BannerProps) {
  const {
    imagePosition = 'right',
    textAlign = 'left',
    device = 'desktop',
    showImage = true,
    showPrimaryCta = true,
    showSecondaryCta = true,
    imageSrc,
  } = props;

  // Resolve heading: spec uses `heading`, legacy uses `title`
  const heading = props.heading || props.title;
  // Resolve body: spec uses `body`, legacy uses `subtext`
  const body = props.body || props.subtext;
  // Resolve CTAs: spec uses primaryCta, legacy uses cta
  const primaryCta = props.primaryCta || props.cta;
  const secondaryCta = props.secondaryCta;
  // Resolve bgColor from type or explicit bgColor
  const bgColor = resolveBgColor((props as any).type, props.bgColor);
  // Dark bg detection for text color
  const isDark = bgColor?.includes('jio-color-heading') || (props as any).type === 'dark';
  const textColor = isDark ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = isDark ? 'rgba(255,255,255,0.75)' : 'var(--jio-color-body)';

  const isCenter = textAlign === 'center';
  const isImgBottom = imagePosition === 'bottom';

  return (
    <section style={{ padding: device === 'mobile' ? '24px 16px' : '40px 24px', fontFamily: F }}>
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden" style={{ borderRadius: 24, background: bgColor, padding: device === 'mobile' ? 24 : 48 }}>
          <div className={`flex ${isImgBottom ? 'flex-col' : 'flex-col lg:flex-row'} items-center gap-8 ${isCenter ? 'text-center' : ''}`}>
            <div className={`flex flex-col gap-4 ${isCenter ? 'items-center' : ''} flex-1`}>
              {heading && (
                <h2 style={{ fontFamily: F, fontSize: device === 'mobile' ? 'clamp(1.375rem,5vw,1.75rem)' : 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: textColor, margin: 0 }}>
                  {heading}
                </h2>
              )}
              {body && (
                <p style={{ fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: subtextColor, margin: 0 }}>
                  {body}
                </p>
              )}
              <div className={`flex flex-wrap gap-3 mt-2 ${isCenter ? 'justify-center' : ''}`}>
                {showPrimaryCta && primaryCta && (
                  <a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{ background: 'var(--jio-color-primary)' }}>
                    {primaryCta.label}
                  </a>
                )}
                {showSecondaryCta && secondaryCta && (
                  <a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{ borderColor: 'var(--jio-color-primary)', color: isDark ? 'var(--jio-color-white)' : 'var(--jio-color-primary)' }}>
                    {secondaryCta.label}
                  </a>
                )}
              </div>
            </div>
            {showImage && imageSrc && imagePosition !== 'none' && (
              <div className={`flex-shrink-0 ${isImgBottom ? 'w-full' : 'w-full lg:w-1/2'} rounded-2xl overflow-hidden`}>
                <img src={imageSrc} alt={heading || ''} className="w-full h-auto block" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
