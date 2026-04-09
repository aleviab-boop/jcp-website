import React, { useState, useRef, useEffect } from 'react';
import { JioButton } from '../Foundation';
import type { AccordionProps } from '../types';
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

function AccordionBody({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | 'auto'>(0);
  useEffect(() => {
    if (isOpen) {
      const el = contentRef.current;
      if (el) setHeight(el.scrollHeight);
      const timer = setTimeout(() => setHeight('auto'), 450);
      return () => clearTimeout(timer);
    } else {
      const el = contentRef.current;
      if (el) {
        setHeight(el.scrollHeight);
        requestAnimationFrame(() => setHeight(0));
      }
    }
  }, [isOpen]);
  return (
    <div ref={contentRef} style={{
      height: typeof height === 'number' ? height : 'auto',
      overflow: 'hidden',
      transition: 'height 0.45s cubic-bezier(0.34,1.56,0.64,1), opacity 0.35s ease',
      opacity: isOpen ? 1 : 0,
    }}>
      <div className="pb-5" style={{
        transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.98)',
        opacity: isOpen ? 1 : 0,
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.1s, opacity 0.3s ease 0.1s',
      }}>{children}</div>
    </div>
  );
}

export function Accordion({ device='desktop', imagePosition='none', showHeader=true, showSubsectionTitle=false, showButton=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, subsectionTitle, items, buttonCta }: AccordionProps) {
  const [openIdx, setOpenIdx] = useState<number|null>(items.findIndex(i=>i.defaultExpanded)??null);
  const vp = device==='mobile'?40:80;
  const hasImage = imagePosition!=='none'&&image;
  const { ref: sectionRef, visible } = useReveal();

  /* DRAMATIC: Header with scale-blur reveal */
  const reveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
    filter: visible ? 'blur(0px)' : 'blur(6px)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, filter 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  /* DRAMATIC: Items cascade from alternating sides */
  const itemReveal = (i: number): React.CSSProperties => {
    const fromLeft = i % 2 === 0;
    return {
      opacity: visible ? 1 : 0,
      transform: visible
        ? 'translateX(0) rotate(0deg)'
        : `translateX(${fromLeft ? -50 : 50}px) rotate(${fromLeft ? -1.5 : 1.5}deg)`,
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.08}s`,
    };
  };

  /* DRAMATIC: Image with perspective tilt reveal */
  const imageRevealStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'perspective(800px) rotateY(0deg) scale(1)' : 'perspective(800px) rotateY(-12deg) scale(0.88)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s',
  };

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'transparent'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...reveal(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{...reveal(0.06), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{...reveal(0.12), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap gap-3" style={reveal(0.18)}>
            {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
            {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
          </div>}
        </div>}
        <div className={`grid ${hasImage?'grid-cols-1 lg:grid-cols-2 gap-12 items-start':'grid-cols-1'}`}>
          {hasImage&&imagePosition==='left'&&<div className="rounded-2xl overflow-hidden img-hover-scale" style={{...imageRevealStyle, borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block" loading="lazy" decoding="async"/></div>}
          <div className="flex flex-col">
            {showSubsectionTitle&&subsectionTitle&&<h3 className="mb-4" style={{...reveal(0.1), fontFamily:F,fontSize:'1.125rem',fontWeight:600,color:'var(--jio-color-heading)'}}>{subsectionTitle}</h3>}
            <div className="flex flex-col">
              {items.map((item,i)=>{
                const isOpen=openIdx===i;
                return (
                  <div
                    key={i}
                    className="relative border-b border-white/40"
                    style={itemReveal(i)}
                  >
                    {/* Active highlight left border with spring */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
                      style={{
                        background: 'var(--jio-color-primary)',
                        transform: isOpen ? 'scaleY(1)' : 'scaleY(0)',
                        transformOrigin: 'top',
                        transition: 'transform 0.45s cubic-bezier(0.34,1.56,0.64,1)',
                      }}
                    />
                    <button
                      type="button"
                      onClick={()=>setOpenIdx(isOpen?null:i)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                      style={{background:'none',border:'none',cursor:'pointer', paddingLeft: isOpen ? 16 : 0, transition: 'padding-left 0.4s cubic-bezier(0.34,1.56,0.64,1)'}}
                    >
                      <span
                        className="transition-colors duration-200"
                        style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:isOpen?'var(--jio-color-primary)':'var(--jio-color-heading)'}}
                      >
                        {item.title}
                      </span>
                      <span
                        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                        style={{
                          background: isOpen ? 'var(--jio-color-primary)' : 'var(--jio-color-bg-soft)',
                          color: isOpen ? '#fff' : '#6B7280',
                          transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                          transform: isOpen ? 'rotate(180deg) scale(1.1)' : 'rotate(0deg) scale(1)',
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    </button>
                    <AccordionBody isOpen={isOpen}>
                      <div style={{ paddingLeft: 16 }}>
                        <p style={{fontFamily:F,fontSize:'0.9375rem',lineHeight:1.65,color:'var(--jio-color-body)',margin:0}}>{item.body}</p>
                      </div>
                    </AccordionBody>
                  </div>
                );
              })}
            </div>
            {showButton&&buttonCta&&<div className="mt-6" style={reveal(0.3)}><JioButton type="primary" size="medium" label={buttonCta.label} href={buttonCta.href} /></div>}
          </div>
          {hasImage&&imagePosition!=='left'&&<div className="rounded-2xl overflow-hidden img-hover-scale" style={{...imageRevealStyle, borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block" loading="lazy" decoding="async"/></div>}
        </div>
      </div>
    </section>
  );
}
