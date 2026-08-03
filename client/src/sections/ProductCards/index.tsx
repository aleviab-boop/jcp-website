import React, { useState, useRef, useEffect, useCallback } from 'react';
import { JioButton } from '../Foundation';
import type { ProductCardsProps } from '../types';
const F = 'JioTypeW05, sans-serif';

function useReveal(threshold = 0.12) {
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

/* ═══════════════════════════════════════════════════════════════════
   3D FLIP PRODUCT CARDS — Inspired by Webflow flip-effect-slider
   Each card flips on hover to reveal details on the back face.
   Uses CSS perspective + preserve-3d for true 3D card flips.
   ═══════════════════════════════════════════════════════════════════ */

/* Accent colors for card back faces */
const CARD_ACCENTS = [
  { bg: 'linear-gradient(135deg, #0057FF 0%, #3B82F6 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
  { bg: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
  { bg: 'linear-gradient(135deg, #0891B2 0%, #22D3EE 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
  { bg: 'linear-gradient(135deg, #059669 0%, #34D399 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
  { bg: 'linear-gradient(135deg, #DC2626 0%, #F87171 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
  { bg: 'linear-gradient(135deg, #D97706 0%, #FBBF24 100%)', text: '#fff', accent: 'rgba(255,255,255,0.15)' },
];

/* Icon removed per design request */

function FlipProductCard({ card, index, visible }: { card: any; index: number; visible: boolean }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  const fromLeft = index % 2 === 0;
  const xOffset = fromLeft ? -80 : 80;
  const rotation = fromLeft ? -4 : 4;
  const enterStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'translateX(0) translateY(0) rotate(0deg) scale(1)'
      : `translateX(${xOffset}px) translateY(30px) rotate(${rotation}deg) scale(0.85)`,
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.15 + index * 0.12}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.15 + index * 0.12}s`,
  };

  return (
    <div
      className="product-flip-perspective"
      style={enterStyle}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(prev => !prev)}
    >
      <div
        className="product-flip-inner"
        style={{
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* ── Front Face ── */}
        <div className="product-flip-face product-flip-front glass-card glass-shimmer">
          {card.showImage !== false && card.image && (
            <div className="w-full overflow-hidden" style={{ height: 180, background: 'var(--jio-color-bg-soft)', borderRadius: '16px 16px 0 0' }}>
              <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex flex-col gap-3 p-6 flex-1">
            <h3 style={{ fontFamily: F, fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.35, letterSpacing: '-0.01em', color: 'var(--jio-color-heading)', margin: 0 }}>{card.title}</h3>
            <p style={{ fontFamily: F, fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--jio-color-body)', margin: 0 }}>{card.body}</p>
            {card.cta && (
              <div className="mt-auto pt-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--jio-color-primary)' }}>
                  Tap to explore
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ animation: 'flipHintPulse 2s ease-in-out infinite' }}>
                    <path d="M17 8l4 4m0 0l-4 4m4-4H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Back Face ── */}
        <div
          className="product-flip-face product-flip-back"
          style={{ background: accent.bg, color: accent.text }}
        >
          <div className="flex flex-col justify-between h-full p-6">
            <div>
              <h3 style={{ fontFamily: F, fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em', margin: '0 0 12px' }}>{card.title}</h3>
              {card.subtext2 && <p style={{ fontFamily: F, fontSize: '0.8125rem', lineHeight: 1.5, opacity: 0.8, margin: '0 0 16px' }}>{card.subtext2}</p>}
              {card.pointers && card.pointers.length > 0 && (
                <ul className="flex flex-col gap-2.5">
                  {card.pointers.map((p: any, j: number) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm" style={{ opacity: 0.9 }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: accent.accent }} />
                      {p.text}
                    </li>
                  ))}
                </ul>
              )}
              {!card.pointers && (
                <p style={{ fontFamily: F, fontSize: '0.875rem', lineHeight: 1.65, opacity: 0.85, margin: 0 }}>{card.body}</p>
              )}
            </div>
            {card.cta && (
              <div className="mt-4">
                <a
                  href={card.cta.href || '#'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: accent.text,
                    textDecoration: 'none',
                  }}
                >
                  {card.cta.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .product-flip-perspective {
          perspective: 1000px;
        }
        .product-flip-inner {
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1);
          will-change: transform;
        }
        .product-flip-face {
          border-radius: 20px;
          overflow: hidden;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          min-height: 280px;
        }
        .product-flip-front {
          position: relative;
          z-index: 2;
        }
        .product-flip-back {
          position: absolute;
          inset: 0;
          transform: rotateY(180deg);
          z-index: 1;
          box-shadow: 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.15);
        }
        @keyframes flipHintPulse {
          0%, 100% { transform: translateX(0); opacity: 0.5; }
          50% { transform: translateX(4px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .product-flip-inner { transition: none !important; }
        }
      `}</style>
    </div>
  );
}

/* Static (non-flip) card for type='stacked' */
function StaticProductCard({ card, index, visible }: { card: any; index: number; visible: boolean }) {
  const fromLeft = index % 2 === 0;
  const xOffset = fromLeft ? -80 : 80;
  const rotation = fromLeft ? -4 : 4;
  const enterStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'translateX(0) translateY(0) rotate(0deg) scale(1)'
      : `translateX(${xOffset}px) translateY(30px) rotate(${rotation}deg) scale(0.85)`,
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.15 + index * 0.12}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.15 + index * 0.12}s`,
  };
  return (
    <div style={enterStyle}>
      <div className="glass-card glass-shimmer" style={{ borderRadius: 20, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {card.showImage !== false && card.image && (
          <div className="w-full overflow-hidden" style={{ height: 200, background: 'var(--jio-color-bg-soft)', borderRadius: '16px 16px 0 0' }}>
            <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex flex-col gap-3 p-6 flex-1">
          <h3 style={{ fontFamily: F, fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.35, letterSpacing: '-0.01em', color: 'var(--jio-color-heading)', margin: 0 }}>{card.title}</h3>
          <p style={{ fontFamily: F, fontSize: '0.875rem', lineHeight: 1.6, color: 'var(--jio-color-body)', margin: 0 }}>{card.body}</p>
          {card.cta && (
            <div className="mt-auto pt-2">
              <a href={card.cta.href || '#'} className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--jio-color-primary)', textDecoration: 'none' }}>
                {card.cta.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M17 8l4 4m0 0l-4 4m4-4H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProductCards({ breakpoint='desktop', type='wrap', grid='3-grid', showHeader=true, showSelectorTab=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, tabs=[], cards }: ProductCardsProps) {
  const [activeTab, setActiveTab] = useState(tabs.findIndex(t=>t.active)>=0?tabs.findIndex(t=>t.active):0);
  const vp = breakpoint==='mobile'?40:80;
  const colClass = grid==='2-grid'?'grid-cols-1 sm:grid-cols-2':'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const { ref: sectionRef, visible } = useReveal();

  /* DRAMATIC: Header with scale-blur entrance */
  const headerStyle = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
    filter: visible ? 'blur(0px)' : 'blur(6px)',
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'transparent'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="text-center mb-10 max-w-3xl mx-auto">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...headerStyle(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{...headerStyle(0.08), fontFamily:F,fontSize:breakpoint==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-4" style={{...headerStyle(0.16), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap justify-center gap-3" style={headerStyle(0.24)}>
            {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
            {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
          </div>}
        </div>}
        {showSelectorTab&&tabs.length>0&&<div className="flex flex-wrap justify-center gap-2 mb-8">{tabs.map((t,i)=><button key={i} type="button" onClick={()=>setActiveTab(i)} className="px-4 py-2 rounded-full text-sm font-medium transition-all" style={{background:activeTab===i?'var(--jio-color-primary)':'var(--jio-color-bg-soft)',color:activeTab===i?'#fff':'var(--jio-color-body)',border:'none',cursor:'pointer'}}>{t.label}</button>)}</div>}
        <div className={`grid ${colClass} gap-6`}>
          {cards.map((card,i)=>(
            type === 'stacked'
              ? <StaticProductCard key={i} card={card} index={i} visible={visible} />
              : <FlipProductCard key={i} card={card} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
