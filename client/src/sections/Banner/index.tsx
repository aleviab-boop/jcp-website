import React, { useRef, useState, useEffect } from 'react';
import { JioButton } from '../Foundation';
import type { BannerProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

function resolveBgColor(type?: string, bgColor?: string): string {
  if (bgColor) return bgColor;
  if (type === 'teal') return 'var(--jio-color-banner-teal,#E6FAF7)';
  if (type === 'dark') return 'var(--jio-color-heading)';
  return 'var(--jio-color-banner-purple,#E8E8FC)';
}

function resolveGradient(type?: string): string | undefined {
  if (type === 'dark') return 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a1a2e 100%)';
  return undefined;
}

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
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

  const heading = props.heading || props.title;
  const body = props.body || props.subtext;
  const primaryCta = props.primaryCta || props.cta;
  const secondaryCta = props.secondaryCta;
  const bgColor = resolveBgColor((props as any).type, props.bgColor);
  const isDark = bgColor?.includes('jio-color-heading') || (props as any).type === 'dark';
  const textColor = isDark ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = isDark ? 'rgba(255,255,255,0.75)' : 'var(--jio-color-body)';
  const gradient = resolveGradient((props as any).type);

  const isCenter = textAlign === 'center';
  const isImgBottom = imagePosition === 'bottom';

  const { ref: sectionRef, visible } = useReveal();

  /* DRAMATIC: Panel scales up from small with rotation + blur clear */
  const panelStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1) rotate(0deg)' : 'translateY(60px) scale(0.88) rotate(-1deg)',
    filter: visible ? 'blur(0px)' : 'blur(6px)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1), filter 0.9s cubic-bezier(0.16,1,0.3,1)',
  };

  /* DRAMATIC: Text elements slide up with elastic bounce */
  const textReveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(35px)',
    transition: `opacity 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`,
  });

  /* DRAMATIC: Image slides in from right with 3D perspective */
  const imgReveal: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'perspective(800px) rotateY(0deg) translateX(0) scale(1)' : 'perspective(800px) rotateY(8deg) translateX(50px) scale(0.92)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.25s',
  };

  return (
    <section ref={sectionRef} className={isDark ? 'shopify-section-dark' : 'shopify-section'} style={{ padding: device === 'mobile' ? '24px 16px' : '40px 24px', fontFamily: F }}>
      <div className="max-w-7xl mx-auto">
        <div
          className={`overflow-hidden ${gradient ? 'gradient-bg-anim' : ''}`}
          style={{
            ...panelStyle,
            borderRadius: 24,
            background: gradient || bgColor,
            padding: device === 'mobile' ? 24 : 48,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div className={`flex ${isImgBottom ? 'flex-col' : 'flex-col lg:flex-row'} items-center gap-8 ${isCenter ? 'text-center' : ''}`}>
            <div className={`flex flex-col gap-4 ${isCenter ? 'items-center' : ''} flex-1`}>
              {heading && (
                <h2
                  className={isDark ? 'text-glow-pulse' : ''}
                  style={{
                    ...textReveal(0.15),
                    fontFamily: F,
                    fontSize: device === 'mobile' ? 'clamp(1.375rem,5vw,1.75rem)' : 'clamp(1.75rem,3vw,2.5rem)',
                    fontWeight: 500,
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    color: textColor,
                    margin: 0,
                  }}
                >
                  {heading}
                </h2>
              )}
              {body && (
                <p style={{ ...textReveal(0.25), fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: subtextColor, margin: 0 }}>
                  {body}
                </p>
              )}
              <div className={`flex flex-wrap gap-3 mt-2 ${isCenter ? 'justify-center' : ''}`} style={textReveal(0.35)}>
                {showPrimaryCta && primaryCta && (
                  <JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} onDarkBg={isDark} />
                )}
                {showSecondaryCta && secondaryCta && (
                  <JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} onDarkBg={isDark} />
                )}
              </div>
            </div>
            {showImage && imageSrc && imagePosition !== 'none' && (
              <div className={`flex-shrink-0 ${isImgBottom ? 'w-full' : 'w-full lg:w-1/2'} rounded-2xl overflow-hidden img-hover-scale`} style={imgReveal}>
                <img src={imageSrc} alt={heading || ''} className="w-full h-auto block" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
