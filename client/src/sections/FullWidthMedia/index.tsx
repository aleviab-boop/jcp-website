import React, { useRef, useState, useEffect } from 'react';
import { JioButton } from '../Foundation';
import type { FullWidthMediaProps } from '../types';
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

export function FullWidthMedia({ type='feature', device='desktop', showHeader=true, showFeatures=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, imageNode, description, features=[], cards=[] }: FullWidthMediaProps) {
  const vp = device==='mobile'?40:80;
  const { ref: sectionRef, visible } = useReveal();

  /* DRAMATIC: Header with text shimmer effect on title */
  const reveal = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.92)',
    filter: visible ? 'blur(0px)' : 'blur(6px)',
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  /* DRAMATIC: Media zooms out from 1.15x with clip-path wipe from bottom */
  const mediaReveal: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    clipPath: visible ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
    transform: visible ? 'scale(1)' : 'scale(1.15)',
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s, clip-path 1.1s cubic-bezier(0.16,1,0.3,1) 0.15s, transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.15s',
  };

  /* DRAMATIC: Feature cards with perspective flip-in */
  const cardReveal = (i: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'perspective(600px) rotateX(0deg) translateY(0)'
      : 'perspective(600px) rotateX(25deg) translateY(40px)',
    transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${0.25 + i * 0.1}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.25 + i * 0.1}s`,
  });

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'transparent'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="text-center mb-10 max-w-3xl mx-auto">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{...reveal(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{...reveal(0.06), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-4" style={{...reveal(0.12), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap justify-center gap-3" style={reveal(0.18)}>
            {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
            {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
          </div>}
        </div>}
        {imageNode&&type!=='cards'&&<div className="w-full overflow-hidden mb-10 img-hover-scale" style={{...mediaReveal, borderRadius:24,background:'var(--jio-color-bg-soft)'}}>{imageNode}</div>}
        {!imageNode&&image&&type!=='cards'&&<div className="w-full overflow-hidden mb-10 img-hover-scale" style={{...mediaReveal, borderRadius:24,background:'var(--jio-color-bg-soft)'}}><img src={image} alt={title} className="w-full h-auto block" style={{maxHeight:device==='mobile'?240:520,objectFit:'cover'}} loading="lazy" decoding="async"/></div>}
        {type==='text'&&description&&<p className="max-w-3xl mx-auto text-center" style={{...reveal(0.2), fontFamily:F,fontSize:'1.0625rem',lineHeight:1.7,color:'var(--jio-color-body)'}}>{description}</p>}
        {type==='feature'&&showFeatures&&features.length>0&&<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">{features.map((f,i)=><div key={i} className="flex flex-col gap-2 p-6 rounded-2xl glass-card glass-shimmer card-lift card-glow" style={cardReveal(i)}><h4 style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'var(--jio-color-heading)',margin:0}}>{f.title}</h4><p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{f.subtext}</p></div>)}</div>}
        {type==='cards'&&cards.length>0&&<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{cards.map((c,i)=><div key={i} className="rounded-2xl overflow-hidden glass-card glass-shimmer group card-lift card-glow" style={cardReveal(i)}>{c.image&&<div className="overflow-hidden"><img src={c.image} alt={c.heading} className="w-full h-48 object-cover block transition-transform duration-700 ease-out group-hover:scale-105" loading="lazy" decoding="async"/></div>}<div className="p-5"><h4 style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'var(--jio-color-heading)',margin:'0 0 8px'}}>{c.heading}</h4><p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{c.body}</p></div></div>)}</div>}
      </div>
    </section>
  );
}
