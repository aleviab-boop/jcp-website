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

  const [quoteKey, setQuoteKey] = useState(0);
  useEffect(() => { setQuoteKey(k => k + 1); }, [activeIdx]);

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
            <h2 style={{...reveal(0.08), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#fff',margin:0}}>{title}</h2>
            {subtext&&<p className="mt-3" style={{...reveal(0.15), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'rgba(255,255,255,0.65)'}}>{subtext}</p>}
          </div>
          {primaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold flex-shrink-0 transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]" style={{...reveal(0.2), background:'rgba(255,255,255,0.08)',color:'#fff',textDecoration:'none'}}>{primaryButtonLabel}</a>}
        </div>}
        {card&&<div
          key={`card-${activeIdx}`}
          className="rounded-3xl p-8 sm:p-12"
          style={{
            ...panelReveal,
            background:'rgba(255,255,255,0.08)',
            backdropFilter:'blur(16px) saturate(1.3)',
            WebkitBackdropFilter:'blur(16px) saturate(1.3)',
            border:'1px solid rgba(255,255,255,0.15)',
            boxShadow:'0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1)',
          }}
        >
          {card.label&&<span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'rgba(54,53,241,0.25)',color:'#A5A4FF'}}>{card.label}</span>}
          {/* DRAMATIC: Large quote mark with 3D flip drop */}
          <div key={`qm-${quoteKey}`} style={{
            fontSize: '4rem',
            lineHeight: 1,
            fontWeight: 700,
            color: 'rgba(54,53,241,0.4)',
            marginBottom: -12,
            animation: 'quoteFlipDrop 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards',
          }}>"</div>
          {/* DRAMATIC: Quote text with blur-slide */}
          <blockquote key={`q-${quoteKey}`} style={{
            fontFamily:F,
            fontSize:device==='mobile'?'1.25rem':'clamp(1.5rem,2.5vw,2rem)',
            fontWeight:500,
            lineHeight:1.35,
            letterSpacing:'-0.02em',
            color:'#fff',
            margin:'0 0 32px',
            animation: 'quoteBlurSlide 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s both',
          }}>"{card.quote}"</blockquote>
          {/* Author info with swoop */}
          {(card as any).author && (
            <div key={`auth-${quoteKey}`} className="flex items-center gap-3 mb-6" style={{
              animation: 'swoopInAuth 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.3s both',
            }}>
              {(card as any).avatar && <img src={(card as any).avatar} alt={(card as any).author} className="w-10 h-10 rounded-full object-cover" />}
              <div>
                <p style={{fontFamily:F,fontSize:'0.875rem',fontWeight:600,color:'#fff',margin:0}}>{(card as any).author}</p>
                {(card as any).role && <p style={{fontFamily:F,fontSize:'0.75rem',color:'rgba(255,255,255,0.5)',margin:0}}>{(card as any).role}</p>}
              </div>
            </div>
          )}
          {/* DRAMATIC: Metrics with flip-in-X perspective */}
          {card.metrics&&card.metrics.length>0&&<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {card.metrics.map((m,i)=>(
              <div key={`${activeIdx}-${i}`} className="flex flex-col gap-1" style={{
                animation: `metricFlipIn 0.7s cubic-bezier(0.16,1,0.3,1) ${0.35 + i * 0.12}s both`,
              }}>
                <div className="flex items-baseline gap-1">
                  <span style={{fontFamily:F,fontSize:'clamp(1.75rem,3.5vw,2.5rem)',fontWeight:700,lineHeight:1,letterSpacing:'-0.03em',color:'#fff'}}><AnimatedCounter value={m.value} duration={1800} delay={350 + i * 120} /></span>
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
                transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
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
        @keyframes quoteFlipDrop {
          0% { opacity: 0; transform: perspective(400px) rotateX(-60deg) translateY(-30px) scale(0.7); }
          60% { opacity: 1; transform: perspective(400px) rotateX(5deg) translateY(3px) scale(1.05); }
          100% { transform: perspective(400px) rotateX(0deg) translateY(0) scale(1); }
        }
        @keyframes quoteBlurSlide {
          from { opacity: 0; transform: translateY(30px) translateX(-20px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0) translateX(0); filter: blur(0); }
        }
        @keyframes swoopInAuth {
          0% { opacity: 0; transform: translateX(-30px) translateY(10px); }
          70% { opacity: 1; transform: translateX(3px) translateY(-2px); }
          100% { transform: translateX(0) translateY(0); }
        }
        @keyframes metricFlipIn {
          from { opacity: 0; transform: perspective(600px) rotateX(35deg) translateY(20px); }
          to { opacity: 1; transform: perspective(600px) rotateX(0deg) translateY(0); }
        }
      `}</style>
    </section>
  );
}
