import React, { useRef, useState, useEffect } from 'react';
import { JioButton } from '../Foundation';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import type { MetricsProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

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

/* Animated counter that rolls numbers up */
function AnimatedValue({ value, visible, delay }: { value: string; visible: boolean; delay: number }) {
  const [display, setDisplay] = useState(value);
  const numMatch = value.match(/^([\d,.]+)/);
  const suffix = numMatch ? value.slice(numMatch[1].length) : '';
  const hasNumber = numMatch && !isNaN(parseFloat(numMatch[1].replace(/,/g, '')));

  useEffect(() => {
    if (!visible || !hasNumber) return;
    const target = parseFloat(numMatch![1].replace(/,/g, ''));
    const isDecimal = numMatch![1].includes('.');
    const decimals = isDecimal ? (numMatch![1].split('.')[1]?.length || 0) : 0;
    const hasComma = numMatch![1].includes(',');
    const duration = 1200;
    const start = performance.now();
    const startDelay = delay * 1000;

    const timer = setTimeout(() => {
      const animate = (now: number) => {
        const elapsed = now - start - startDelay;
        if (elapsed < 0) { requestAnimationFrame(animate); return; }
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        let current = target * eased;
        let formatted = isDecimal ? current.toFixed(decimals) : Math.round(current).toString();
        if (hasComma) {
          const parts = formatted.split('.');
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          formatted = parts.join('.');
        }
        setDisplay(formatted + suffix);
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, startDelay);

    return () => clearTimeout(timer);
  }, [visible]);

  return <>{display}</>;
}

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
  const title = props.title || (props as any).heading;
  const showHeader = props.showHeader !== undefined ? props.showHeader : !!title;

  const vp = device === 'mobile' ? 40 : 80;
  const isFullBleed = type === 'full-bleed';
  const isPartialBanner = type === 'partial-banner';
  const bg = isFullBleed ? 'var(--jio-color-heading)' : isPartialBanner ? 'var(--jio-color-primary)' : 'var(--jio-color-primary-pale)';
  const textColor = (isFullBleed || isPartialBanner) ? 'var(--jio-color-white)' : 'var(--jio-color-heading)';
  const subtextColor = (isFullBleed || isPartialBanner) ? 'rgba(255,255,255,0.7)' : 'var(--jio-color-body)';

  const { ref: sectionRef, visible } = useReveal();

  /* DRAMATIC: Section panel scales up with blur clear */
  const panelReveal: React.CSSProperties = !isFullBleed ? {
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1) translateY(0)' : 'scale(0.88) translateY(40px)',
    filter: visible ? 'blur(0px)' : 'blur(8px)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1), filter 0.9s cubic-bezier(0.16,1,0.3,1)',
  } : {};

  /* DRAMATIC: Header with slide-down bounce */
  const headerReveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(-35px)',
    transition: `opacity 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`,
  });

  /* DRAMATIC: Each metric flips in from bottom with 3D perspective */
  const metricReveal = (i: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'perspective(600px) rotateX(0deg) translateY(0) scale(1)'
      : 'perspective(600px) rotateX(40deg) translateY(30px) scale(0.85)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s`,
  });

  return (
    <section ref={sectionRef} style={{ paddingTop: showTopPadding ? vp : 0, paddingBottom: showBottomPadding ? vp : 0, fontFamily: F, background: isFullBleed ? bg : 'transparent' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div style={{ ...panelReveal, background: isFullBleed ? 'transparent' : bg, borderRadius: isFullBleed ? 0 : 24, padding: isFullBleed ? 0 : device === 'mobile' ? 32 : 56, backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center', backdropFilter: isFullBleed ? 'none' : 'blur(12px) saturate(1.3)', WebkitBackdropFilter: isFullBleed ? 'none' : 'blur(12px) saturate(1.3)', boxShadow: isFullBleed ? 'none' : '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.1)', border: isFullBleed ? 'none' : '1px solid rgba(255,255,255,0.12)' }}>
          {showHeader && (
            <div className="text-center mb-10 max-w-3xl mx-auto">
              {label && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{ ...headerReveal(0), background: 'rgba(255,255,255,0.15)', color: textColor }}>
                  {label}
                </span>
              )}
              {title && (
                <h2 style={{ ...headerReveal(0.08), fontFamily: F, fontSize: device === 'mobile' ? 'clamp(1.5rem,5vw,2rem)' : 'clamp(2rem,3.5vw,2.75rem)', fontWeight: 500, lineHeight: 1.15, letterSpacing: '-0.02em', color: textColor, margin: 0 }}>
                  {title}
                </h2>
              )}
              {subtext && (
                <p className="mt-4" style={{ ...headerReveal(0.15), fontFamily: F, fontSize: '1rem', lineHeight: 1.65, color: subtextColor }}>
                  {subtext}
                </p>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2" style={metricReveal(i)}>
                <div className="flex items-baseline gap-1">
                  <span style={{ fontFamily: F, fontSize: device === 'mobile' ? '2rem' : 'clamp(2.5rem,5vw,3.5rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.03em', color: textColor }}>
                    <AnimatedCounter value={m.value} duration={2000} delay={(300 + i * 150)} />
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
            <p className="mt-8 text-center text-sm" style={{ ...headerReveal(0.4), fontFamily: F, color: subtextColor }}>
              {supportLabel}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap justify-center gap-3" style={headerReveal(0.45)}>
              {primaryCta && <JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} onDarkBg={true} />}
              {secondaryCta && <JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} onDarkBg={true} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
