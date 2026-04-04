import React from 'react';
import { JioButton } from '../Foundation';
import type { HeroProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Hero(props: HeroProps) {
  const {
    breakpoint = 'desktop',
    imagePosition = 'right',
    titleSize = 'heading-m',
    showLabel = true,
    showSubtext = true,
    showButton = true,
    showTopPadding = true,
    showBottomPadding = true,
    label,
  } = props;
  // Resolve title: spec uses `title`, legacy pages may pass `heading`
  const title = props.title || (props as any).heading;
  // Resolve accentText (blue accent appended after title)
  const accentText = props.accentText;
  // Resolve subtext
  const subtext = props.subtext || (props as any).subheading;
  // Resolve image: spec uses image:{src,alt}, legacy pages use imageUrl
  const imageSrc = props.image?.src || (props as any).imageUrl;
  const imageAlt = props.image?.alt || title || '';
  // Resolve CTAs: spec uses primaryCta, legacy pages use cta
  const primaryCta = props.primaryCta || (props as any).cta;
  const secondaryCta = props.secondaryCta;
  // Legacy trust badges
  const trustBadges: string[] = (props as any).trustBadges || [];
  const vp = breakpoint === 'mobile' ? 40 : 80;
  const isImgLeft = imagePosition === 'left';
  const contentOrder = isImgLeft ? 'lg:order-2' : 'lg:order-1';
  const imageOrder = isImgLeft ? 'lg:order-1' : 'lg:order-2';
  const fs = titleSize === 'heading-s' ? 'clamp(1.75rem,3.5vw,2.5rem)' : 'clamp(2.25rem,4.5vw,3.5rem)';
  return (
    <section style={{ paddingTop: showTopPadding ? vp : 0, paddingBottom: showBottomPadding ? vp : 0, fontFamily: F, background: 'var(--jio-color-white)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`flex flex-col gap-5 ${contentOrder}`}>
            {showLabel && label && (
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase w-fit" style={{ background: 'var(--jio-color-primary-pale)', color: 'var(--jio-color-primary)' }}>
                {label}
              </span>
            )}
            <h1 style={{ fontFamily: F, fontSize: breakpoint === 'mobile' ? 'clamp(1.75rem,6vw,2.5rem)' : fs, fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.025em', color: 'var(--jio-color-heading)', margin: 0 }}>
              {title}{accentText && <span style={{ color: 'var(--jio-color-primary)' }}> {accentText}</span>}
            </h1>
            {showSubtext && subtext && (
              <p style={{ fontFamily: F, fontSize: breakpoint === 'mobile' ? '0.9375rem' : '1.0625rem', lineHeight: 1.65, color: 'var(--jio-color-body)', margin: 0 }}>
                {subtext}
              </p>
            )}
            {trustBadges.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {trustBadges.map((b, i) => (
                  <span key={i} className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'var(--jio-color-bg-soft)', color: 'var(--jio-color-heading)' }}>
                    {b}
                  </span>
                ))}
              </div>
            )}
            {showButton && (primaryCta || secondaryCta) && (
              <div className="flex flex-wrap gap-3 mt-2">
                {primaryCta && (
                  <JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />
                )}
                {secondaryCta && (
                  <JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />
                )}
              </div>
            )}
          </div>
          {imageSrc && (
            <div className={`rounded-3xl overflow-hidden ${imageOrder}`} style={{ borderRadius: 24, background: 'var(--jio-color-bg-soft)' }}>
              <img src={imageSrc} alt={imageAlt} className="w-full h-auto block" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
