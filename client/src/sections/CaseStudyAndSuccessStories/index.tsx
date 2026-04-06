import React, { useState, useRef, useEffect, useCallback } from 'react';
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

export function CaseStudyAndSuccessStories({ device='desktop', cardType='case-study', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryButtonLabel='View all case studies', secondaryButtonLabel, cards }: CaseStudyAndSuccessStoriesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<'next'|'prev'>('next');
  const [isHovered, setIsHovered] = useState(false);
  const vp = device==='mobile'?40:80;
  const card = cards[activeIdx];

  const { ref: sectionRef, visible } = useReveal();

  const goTo = useCallback((idx: number) => {
    setDirection(idx > activeIdx ? 'next' : 'prev');
    setActiveIdx(idx);
  }, [activeIdx]);

  // Auto-advance carousel every 6s, pause on hover
  useEffect(() => {
    if (cards.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      setDirection('next');
      setActiveIdx(prev => (prev + 1) % cards.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [cards.length, isHovered]);

  // Track card change for quote animation
  const [quoteKey, setQuoteKey] = useState(0);
  useEffect(() => { setQuoteKey(k => k + 1); }, [activeIdx]);

  const reveal = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  /* Blur slide transition for card content */
  const blurSlideStyle: React.CSSProperties = {
    animation: `fadeSlideUp 0.6s cubic-bezier(0.16,1,0.3,1) both`,
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'var(--jio-color-heading)'}}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...reveal(0), background:'rgba(54,53,241,0.25)',color:'#A5A4FF'}}>{label}</span>}
            <h2 style={{...reveal(0.06), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#fff',margin:0}}>{title}</h2>
            {subtext&&<p className="mt-3" style={{...reveal(0.12), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'rgba(255,255,255,0.65)'}}>{subtext}</p>}
          </div>
          {primaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]" style={{...reveal(0.15), background:'rgba(255,255,255,0.08)',color:'#fff',textDecoration:'none'}}>{primaryButtonLabel}</a>}
        </div>}
        {card&&<div
          key={`card-${activeIdx}`}
          className="rounded-3xl p-8 sm:p-12"
          style={{
            ...reveal(0.2),
            background:'rgba(255,255,255,0.05)',
            border:'1px solid rgba(255,255,255,0.1)',
            ...blurSlideStyle,
          }}
        >
          {card.label&&<span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'rgba(54,53,241,0.25)',color:'#A5A4FF'}}>{card.label}</span>}
          {/* Large quote mark with drop animation */}
          <div key={`qm-${quoteKey}`} style={{
            fontSize: '4rem',
            lineHeight: 1,
            fontWeight: 700,
            color: 'rgba(54,53,241,0.4)',
            marginBottom: -12,
            animation: 'quoteMarkDrop 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
          }}>"</div>
          <blockquote key={`q-${quoteKey}`} style={{
            fontFamily:F,
            fontSize:device==='mobile'?'1.25rem':'clamp(1.5rem,2.5vw,2rem)',
            fontWeight:500,
            lineHeight:1.35,
            letterSpacing:'-0.02em',
            color:'#fff',
            margin:'0 0 32px',
            animation: 'fadeSlideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s both',
          }}>"{card.quote}"</blockquote>
          {/* Author info */}
          {(card as any).author && (
            <div key={`auth-${quoteKey}`} className="flex items-center gap-3 mb-6" style={{
              animation: 'fadeSlideUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.25s both',
            }}>
              {(card as any).avatar && <img src={(card as any).avatar} alt={(card as any).author} className="w-10 h-10 rounded-full object-cover" />}
              <div>
                <p style={{fontFamily:F,fontSize:'0.875rem',fontWeight:600,color:'#fff',margin:0}}>{(card as any).author}</p>
                {(card as any).role && <p style={{fontFamily:F,fontSize:'0.75rem',color:'rgba(255,255,255,0.5)',margin:0}}>{(card as any).role}</p>}
              </div>
            </div>
          )}
          {card.metrics&&card.metrics.length>0&&<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {card.metrics.map((m,i)=>(
              <div key={`${activeIdx}-${i}`} className="flex flex-col gap-1" style={{
                animation: `fadeSlideUp 0.6s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.1}s both`,
              }}>
                <div className="flex items-baseline gap-1">
                  <span style={{fontFamily:F,fontSize:'clamp(1.75rem,3.5vw,2.5rem)',fontWeight:700,lineHeight:1,letterSpacing:'-0.03em',color:'#fff'}}>{m.value}</span>
                  {m.type==='profit'&&<span style={{fontSize:'0.875rem',fontWeight:600,color:'#22C55E'}}>↑</span>}
                  {m.type==='loss'&&<span style={{fontSize:'0.875rem',fontWeight:600,color:'#EF4444'}}>↓</span>}
                </div>
                <p style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'rgba(255,255,255,0.55)',margin:0}}>{m.label}</p>
              </div>
            ))}
          </div>}
        </div>}
        {/* Enhanced dot navigation with progress indicator */}
        {cards.length>1&&<div className="flex items-center justify-center gap-3 mt-8">
          {cards.map((_,i)=>(
            <button
              key={i}
              type="button"
              onClick={()=>goTo(i)}
              className="relative overflow-hidden"
              style={{
                width: i===activeIdx ? 32 : 8,
                height: 8,
                borderRadius: 4,
                background: i===activeIdx ? 'transparent' : 'rgba(255,255,255,0.25)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {i===activeIdx && (
                <>
                  <span className="absolute inset-0 rounded-full" style={{ background: 'rgba(54,53,241,0.3)' }} />
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'var(--jio-color-primary)',
                      transformOrigin: 'left',
                      animation: isHovered ? 'none' : 'dotProgress 6s linear forwards',
                    }}
                  />
                </>
              )}
            </button>
          ))}
        </div>}
      </div>
      <style>{`
        @keyframes dotProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
