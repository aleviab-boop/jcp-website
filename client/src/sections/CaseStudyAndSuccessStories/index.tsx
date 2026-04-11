import React, { useRef, useState, useEffect, useCallback } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import type { CaseStudyAndSuccessStoriesProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';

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
   3D FLIP-EFFECT SLIDER — Inspired by Webflow flip-effect-slider
   Full perspective-based card flip with direction-aware transitions,
   navigation arrows, dot pagination, and auto-advance timer.
   ═══════════════════════════════════════════════════════════════════ */

export function CaseStudyAndSuccessStories({ device='desktop', cardType='case-study', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryButtonLabel='View all case studies', secondaryButtonLabel, cards }: CaseStudyAndSuccessStoriesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [direction, setDirection] = useState<'next'|'prev'>('next');
  const [isFlipping, setIsFlipping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showFront, setShowFront] = useState(true);
  const vp = device==='mobile'?40:80;

  const { ref: sectionRef, visible } = useReveal();

  // Progress bar state for auto-advance
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const CYCLE_MS = 6000;

  const goTo = useCallback((idx: number) => {
    if (idx === activeIdx || isFlipping) return;
    const dir = idx > activeIdx ? 'next' : 'prev';
    setDirection(dir);
    setPrevIdx(activeIdx);
    setIsFlipping(true);
    setShowFront(false);

    // At mid-flip, swap content
    setTimeout(() => {
      setActiveIdx(idx);
      setShowFront(true);
    }, 350);

    // End flip
    setTimeout(() => {
      setIsFlipping(false);
    }, 700);

    // Reset progress
    setProgress(0);
    progressRef.current = 0;
    startTimeRef.current = 0;
  }, [activeIdx, isFlipping]);

  const goNext = useCallback(() => {
    const next = (activeIdx + 1) % cards.length;
    goTo(next);
  }, [activeIdx, cards.length, goTo]);

  const goPrev = useCallback(() => {
    const prev = (activeIdx - 1 + cards.length) % cards.length;
    goTo(prev);
  }, [activeIdx, cards.length, goTo]);

  // Auto-advance with smooth progress bar
  useEffect(() => {
    if (cards.length <= 1 || isHovered || isFlipping) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const pct = Math.min(elapsed / CYCLE_MS, 1);
      setProgress(pct);
      progressRef.current = pct;

      if (pct >= 1) {
        // Trigger next slide
        startTimeRef.current = 0;
        setProgress(0);
        progressRef.current = 0;
        const next = (activeIdx + 1) % cards.length;
        setDirection('next');
        setPrevIdx(activeIdx);
        setIsFlipping(true);
        setShowFront(false);
        setTimeout(() => {
          setActiveIdx(next);
          setShowFront(true);
        }, 350);
        setTimeout(() => {
          setIsFlipping(false);
        }, 700);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [cards.length, isHovered, isFlipping, activeIdx]);

  // Reset progress timer when hover state changes
  useEffect(() => {
    if (!isHovered && !isFlipping) {
      startTimeRef.current = 0;
      setProgress(0);
    }
  }, [isHovered, isFlipping]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        goNext();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        goPrev();
        break;
      case 'Home':
        e.preventDefault();
        goTo(0);
        break;
      case 'End':
        e.preventDefault();
        goTo(cards.length - 1);
        break;
    }
  }, [goNext, goPrev, goTo, cards.length]);

  const card = cards[activeIdx];
  const prevCard = cards[prevIdx];
  const displayCard = showFront ? card : prevCard;

  /* DRAMATIC: Header with staggered slide-from-left */
  const reveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateX(0) rotate(0deg)' : 'translateX(-60px) rotate(-2deg)',
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  /* DRAMATIC: Card panel with scale + blur entrance */
  const panelReveal: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(50px)',
    filter: visible ? 'blur(0px)' : 'blur(8px)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s, filter 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s',
  };

  /* 3D flip rotation based on direction */
  const getFlipTransform = (): string => {
    if (!isFlipping) return 'rotateY(0deg)';
    const angle = direction === 'next' ? -180 : 180;
    return showFront ? 'rotateY(0deg)' : `rotateY(${angle}deg)`;
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Customer success stories"
      aria-roledescription="carousel"
      className="shopify-section-dark"
      style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'var(--jio-color-heading)',outline:'none'}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...reveal(0), background:'rgba(0,87,255,0.25)',color:'#A5A4FF'}}>{label}</span>}
            <h2 style={{...reveal(0.08), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#fff',margin:0}}>{title}</h2>
            {subtext&&<p className="mt-3" style={{...reveal(0.15), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'rgba(255,255,255,0.65)'}}>{subtext}</p>}
          </div>
          <div className="flex items-center gap-3" style={reveal(0.2)}>
            {/* Navigation arrows */}
            <button
              type="button"
              onClick={goPrev}
              disabled={isFlipping}
              aria-label="Previous testimonial"
              className="flip-slider-arrow"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={isFlipping}
              aria-label="Next testimonial"
              className="flip-slider-arrow"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            {primaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02] ml-2" style={{background:'rgba(255,255,255,0.08)',color:'#fff',textDecoration:'none'}}>{primaryButtonLabel}</a>}
          </div>
        </div>}

        {/* ── 3D Flip Card Container ── */}
        <div className="flip-slider-perspective" style={panelReveal}>
          <div
            className="flip-slider-card"
            style={{
              transform: getFlipTransform(),
              transition: isFlipping
                ? 'transform 0.7s cubic-bezier(0.4, 0.0, 0.2, 1)'
                : 'transform 0.3s ease',
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIdx + 1} of ${cards.length}: ${displayCard?.label || ''}`}
          >
            {/* Front face */}
            <div className="flip-slider-face flip-slider-face-front">
              {displayCard && <FlipCardContent card={displayCard} device={device} activeIdx={activeIdx} F={F} />}
            </div>
            {/* Back face (mirror for flip illusion) */}
            <div className="flip-slider-face flip-slider-face-back">
              {displayCard && <FlipCardContent card={displayCard} device={device} activeIdx={activeIdx} F={F} />}
            </div>
          </div>

          {/* Shadow overlay during flip */}
          <div
            className="flip-slider-shadow"
            style={{
              opacity: isFlipping ? 1 : 0,
              transition: 'opacity 0.35s ease',
            }}
          />
        </div>

        {/* ── Dot pagination with progress indicator ── */}
        {cards.length>1&&<div className="flex items-center justify-center gap-3 mt-8">
          {cards.map((_,i)=>(
            <button
              key={i}
              type="button"
              onClick={()=>goTo(i)}
              disabled={isFlipping}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === activeIdx ? 'true' : undefined}
              className="flip-slider-dot"
              data-active={i === activeIdx ? '' : undefined}
            >
              {i===activeIdx && (
                <>
                  <span className="flip-slider-dot-bg" />
                  <span
                    className="flip-slider-dot-fill"
                    style={{
                      transform: `scaleX(${isHovered ? progress : progress})`,
                    }}
                  />
                </>
              )}
            </button>
          ))}
          {/* Slide counter */}
          <span className="ml-3 text-xs font-medium tabular-nums" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {String(activeIdx + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
          </span>
        </div>}
      </div>

      <style>{`
        /* ── Flip Slider Styles ── */
        .flip-slider-perspective {
          perspective: 1200px;
          perspective-origin: center center;
          position: relative;
        }

        .flip-slider-card {
          position: relative;
          transform-style: preserve-3d;
          will-change: transform;
          border-radius: 24px;
        }

        .flip-slider-face {
          border-radius: 24px;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(16px) saturate(1.3);
          -webkit-backdrop-filter: blur(16px) saturate(1.3);
          border: 1px solid rgba(255,255,255,0.15);
          box-shadow: 0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1);
          padding: 2rem 2rem;
        }
        @media (min-width: 640px) {
          .flip-slider-face { padding: 3rem; }
        }

        .flip-slider-face-front {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .flip-slider-face-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: rotateY(180deg);
        }

        .flip-slider-shadow {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          background: linear-gradient(
            90deg,
            rgba(0,0,0,0.15) 0%,
            rgba(0,0,0,0.05) 30%,
            transparent 50%,
            rgba(0,0,0,0.05) 70%,
            rgba(0,0,0,0.15) 100%
          );
          pointer-events: none;
          z-index: 10;
        }

        /* Navigation arrows */
        .flip-slider-arrow {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.8);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          flex-shrink: 0;
        }
        .flip-slider-arrow:hover:not(:disabled) {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.3);
          color: #fff;
          transform: scale(1.1);
        }
        .flip-slider-arrow:active:not(:disabled) {
          transform: scale(0.95);
        }
        .flip-slider-arrow:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        /* Dot pagination */
        .flip-slider-dot {
          position: relative;
          overflow: hidden;
          width: 10px;
          height: 10px;
          border-radius: 5px;
          background: rgba(255,255,255,0.2);
          border: none;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
          padding: 0;
        }
        .flip-slider-dot[data-active] {
          width: 40px;
          background: transparent;
        }
        .flip-slider-dot:hover:not([data-active]) {
          background: rgba(255,255,255,0.4);
          transform: scale(1.3);
        }
        .flip-slider-dot-bg {
          position: absolute;
          inset: 0;
          border-radius: 5px;
          background: rgba(0,87,255,0.3);
        }
        .flip-slider-dot-fill {
          position: absolute;
          inset: 0;
          border-radius: 5px;
          background: var(--jio-color-primary, #0057FF);
          transform-origin: left;
          transition: transform 0.1s linear;
        }

        /* ── Flip card content animations ── */
        @keyframes flipCardQuoteDrop {
          0% { opacity: 0; transform: perspective(400px) rotateX(-60deg) translateY(-30px) scale(0.7); }
          60% { opacity: 1; transform: perspective(400px) rotateX(5deg) translateY(3px) scale(1.05); }
          100% { transform: perspective(400px) rotateX(0deg) translateY(0) scale(1); }
        }
        @keyframes flipCardQuoteSlide {
          from { opacity: 0; transform: translateY(30px) translateX(-20px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0) translateX(0); filter: blur(0); }
        }
        @keyframes flipCardSwoopAuth {
          0% { opacity: 0; transform: translateX(-30px) translateY(10px); }
          70% { opacity: 1; transform: translateX(3px) translateY(-2px); }
          100% { transform: translateX(0) translateY(0); }
        }
        @keyframes flipCardMetricIn {
          from { opacity: 0; transform: perspective(600px) rotateX(35deg) translateY(20px); }
          to { opacity: 1; transform: perspective(600px) rotateX(0deg) translateY(0); }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .flip-slider-card { transition: none !important; }
          .flip-slider-arrow { transition: none !important; }
          .flip-slider-dot { transition: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ── Card Content Sub-component ── */
function FlipCardContent({ card, device, activeIdx, F }: { card: any; device: string; activeIdx: number; F: string }) {
  const [contentKey, setContentKey] = useState(0);
  useEffect(() => { setContentKey(k => k + 1); }, [activeIdx]);

  return (
    <>
      {card.label&&<span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'rgba(0,87,255,0.25)',color:'#A5A4FF'}}>{card.label}</span>}

      {/* Large quote mark with 3D flip drop */}
      <div key={`qm-${contentKey}`} style={{
        fontSize: '4rem',
        lineHeight: 1,
        fontWeight: 700,
        background: 'linear-gradient(135deg, #F5A920 0%, #FFD747 50%, #F5A920 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        filter: 'drop-shadow(0 0 10px rgba(245,169,32,0.5))',
        marginBottom: -12,
        animation: 'flipCardQuoteDrop 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards',
      }}>"</div>

      {/* Quote text with blur-slide */}
      <blockquote key={`q-${contentKey}`} style={{
        fontFamily:F,
        fontSize:device==='mobile'?'1.25rem':'clamp(1.5rem,2.5vw,2rem)',
        fontWeight:500,
        lineHeight:1.35,
        letterSpacing:'-0.02em',
        background:'linear-gradient(135deg, #F5A920 0%, #FFD747 40%, #FFC200 70%, #F5A920 100%)',
        WebkitBackgroundClip:'text',
        WebkitTextFillColor:'transparent',
        backgroundClip:'text',
        filter:'drop-shadow(0 0 14px rgba(245,169,32,0.35))',
        margin:'0 0 32px',
        animation: 'flipCardQuoteSlide 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s both',
      }}>"{card.quote}"</blockquote>

      {/* Author info */}
      {(card as any).author && (
        <div key={`auth-${contentKey}`} className="flex items-center gap-3 mb-6" style={{
          animation: 'flipCardSwoopAuth 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.3s both',
        }}>
          {(card as any).avatar && <img src={(card as any).avatar} alt={(card as any).author} className="w-10 h-10 rounded-full object-cover" />}
          <div>
            <p style={{fontFamily:F,fontSize:'0.875rem',fontWeight:600,color:'#fff',margin:0}}>{(card as any).author}</p>
            {(card as any).role && <p style={{fontFamily:F,fontSize:'0.75rem',color:'rgba(255,255,255,0.5)',margin:0}}>{(card as any).role}</p>}
          </div>
        </div>
      )}

      {/* Metrics with flip-in-X perspective */}
      {card.metrics&&card.metrics.length>0&&<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
        {card.metrics.map((m: any,i: number)=>(
          <div key={`${activeIdx}-${i}`} className="flex flex-col gap-1" style={{
            animation: `flipCardMetricIn 0.7s cubic-bezier(0.16,1,0.3,1) ${0.35 + i * 0.12}s both`,
          }}>
            <div className="flex items-baseline gap-1">
              <span style={{fontFamily:F,fontSize:'clamp(1.75rem,3.5vw,2.5rem)',fontWeight:700,lineHeight:1,letterSpacing:'-0.03em',background:'linear-gradient(135deg, #F5A920 0%, #FFD747 60%, #F5A920 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',filter:'drop-shadow(0 0 8px rgba(245,169,32,0.4))'}}><AnimatedCounter value={m.value} duration={1800} delay={350 + i * 120} /></span>
              {m.type==='profit'&&<span style={{fontSize:'0.875rem',fontWeight:600,background:'linear-gradient(135deg, #F5A920, #FFD747)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>↑</span>}
              {m.type==='loss'&&<span style={{fontSize:'0.875rem',fontWeight:600,color:'#EF4444'}}>↓</span>}
            </div>
            <p style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'rgba(255,255,255,0.55)',margin:0}}>{m.label}</p>
          </div>
        ))}
      </div>}
    </>
  );
}
