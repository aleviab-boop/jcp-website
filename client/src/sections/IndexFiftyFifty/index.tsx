import React, { useState, useRef, useEffect } from 'react';
import { JioButton } from '../Foundation';
import type { IndexFiftyFiftyProps } from '../types';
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

export function IndexFiftyFifty({ device='desktop', showHeader=true, showSectionTitle=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, sections, activeSectionId: activeProp }: IndexFiftyFiftyProps & { showSectionTitle?: boolean }) {
  const [activeId, setActiveId] = useState(activeProp??sections[0]?.id??'');
  const active = sections.find(s=>s.id===activeId)??sections[0];
  const vp = device==='mobile'?40:80;

  const { ref: sectionRef, visible } = useReveal();

  const reveal = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  const indexReveal = (i: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateX(0)' : 'translateX(-20px)',
    transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.06}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.06}s`,
  });

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...reveal(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{...reveal(0.06), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{...reveal(0.12), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
        </div>}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Index navigation with active left-border indicator */}
          <div className="flex flex-col gap-1">
            {sections.map((s,i)=>{
              const isActive = activeId===s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={()=>setActiveId(s.id)}
                  className="relative flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 hover:bg-[var(--jio-color-primary-pale)]"
                  style={{...indexReveal(i), background:isActive?'var(--jio-color-primary-pale)':'transparent',border:'none',cursor:'pointer'}}
                >
                  {/* Active left border indicator */}
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                    style={{
                      background: 'var(--jio-color-primary)',
                      transform: isActive ? 'scaleY(1)' : 'scaleY(0)',
                      transformOrigin: 'top',
                      transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)',
                    }}
                  />
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300"
                    style={{background:isActive?'var(--jio-color-primary)':'#E5E7EB',color:isActive?'#fff':'#6B7280', transform: isActive ? 'scale(1.1)' : 'scale(1)'}}
                  >
                    {i+1}
                  </span>
                  <span style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:isActive?600:400,color:isActive?'var(--jio-color-primary)':'var(--jio-color-body)',transition:'all 0.2s'}}>{s.indexLabel}</span>
                </button>
              );
            })}
          </div>
          {/* Content area with cross-fade transition */}
          {active&&<div key={activeId} className="flex flex-col gap-6" style={{animation:'fadeSlideUp 0.5s cubic-bezier(0.16,1,0.3,1) both'}}>
            {active.image&&<div className="rounded-2xl overflow-hidden img-hover-scale" style={{borderRadius:20,background:'var(--jio-color-bg-soft)', clipPath: 'inset(0 0 0 0)', animation: 'clipReveal 0.8s cubic-bezier(0.16,1,0.3,1) both'}}><img src={active.image} alt={active.sectionTitle} className="w-full h-auto block"/></div>}
            {showSectionTitle&&<h3 style={{fontFamily:F,fontSize:'1.375rem',fontWeight:600,lineHeight:1.25,letterSpacing:'-0.015em',color:'var(--jio-color-heading)',margin:0}}>{active.sectionTitle}</h3>}
            {active.pointers&&active.pointers.length>0&&<ul className="flex flex-col gap-3">{active.pointers.map((p,i)=><li key={i} className="flex items-start gap-3 group" style={{animation: `fadeSlideUp 0.5s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.06}s both`}}><span className="mt-1 w-5 h-5 rounded-full bg-[var(--jio-color-primary-pale)] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span><div><p className="transition-colors duration-200 group-hover:text-[var(--jio-color-primary)]" style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:600,color:'var(--jio-color-heading)',margin:0}}>{p.title}</p>{p.subtext&&<p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.5,color:'var(--jio-color-body)',margin:'2px 0 0'}}>{p.subtext}</p>}</div></li>)}</ul>}
            {active.cta&&<JioButton type="primary" size="medium" label={active.cta.label} href={active.cta.href} />}
          </div>}
        </div>
        {(primaryCta||secondaryCta)&&<div className="mt-10 flex flex-wrap gap-3" style={reveal(0.3)}>
          {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
          {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
        </div>}
      </div>
      <style>{`
        @keyframes clipReveal {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0 0 0 0); }
        }
      `}</style>
    </section>
  );
}
