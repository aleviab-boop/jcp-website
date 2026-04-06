import React, { useState, useRef, useEffect, useCallback } from 'react';
import { JioButton } from '../Foundation';
import type { ProductCardsProps } from '../types';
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

/* 3D tilt per card */
function TiltCard({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px) scale3d(1.01,1.01,1.01)`;
  }, []);
  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = '';
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

export function ProductCards({ breakpoint='desktop', grid='3-grid', showHeader=true, showSelectorTab=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, tabs=[], cards }: ProductCardsProps) {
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

  /* DRAMATIC: Cards fly in from alternating sides with rotation + scale */
  const cardStyle = (i: number): React.CSSProperties => {
    const fromLeft = i % 2 === 0;
    const xOffset = fromLeft ? -80 : 80;
    const rotation = fromLeft ? -4 : 4;
    return {
      opacity: visible ? 1 : 0,
      transform: visible
        ? 'translateX(0) translateY(0) rotate(0deg) scale(1)'
        : `translateX(${xOffset}px) translateY(30px) rotate(${rotation}deg) scale(0.85)`,
      transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.12}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.12}s`,
    };
  };

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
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
            <TiltCard
              key={i}
              className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden group gradient-border card-tilt card-glow"
              style={cardStyle(i)}
            >
              {card.showImage!==false&&card.image&&<div className="w-full overflow-hidden img-hover-scale" style={{height:200,background:'var(--jio-color-bg-soft)'}}><img src={card.image} alt={card.title} className="w-full h-full object-cover"/></div>}
              <div className="flex flex-col gap-3 p-6 flex-1">
                <h3 style={{fontFamily:F,fontSize:'1.0625rem',fontWeight:600,lineHeight:1.35,letterSpacing:'-0.01em',color:'var(--jio-color-heading)',margin:0}}>{card.title}</h3>
                <p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{card.body}</p>
                {card.subtext2&&<p style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'#8C919C',margin:0}}>{card.subtext2}</p>}
                {card.pointers&&card.pointers.length>0&&<ul className="flex flex-col gap-2 mt-1">{card.pointers.map((p,j)=><li key={j} className="flex items-center gap-2 text-sm" style={{color:'var(--jio-color-body)'}}><span className="w-1.5 h-1.5 rounded-full bg-[var(--jio-color-primary)] flex-shrink-0"/>{p.text}</li>)}</ul>}
                {card.cta&&<div className="mt-auto pt-2"><JioButton type="secondary" size="small" variant="icon-right" label={card.cta.label} href={card.cta.href} rightIcon={<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} className="border-0 px-0 text-[var(--jio-color-primary)] hover:bg-transparent hover:underline" /></div>}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
