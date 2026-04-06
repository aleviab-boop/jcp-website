import React, { useRef, useEffect, useState } from 'react';
import { JioButton } from '../Foundation';
import type { FiftyFiftyProps } from '../types';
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

/* Parallax hook — subtle vertical shift tied to scroll */
function useParallax(speed = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const center = rect.top + rect.height / 2;
          const offset = (center - vh / 2) * speed;
          el.style.transform = `translateY(${offset}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);
  return ref;
}

export function FiftyFifty({ imagePosition='right', device='desktop', showHeader=true, showSelectorTab=false, showPointer=true, showInlineButton=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, imageNode, tabs=[], activeTabId: activeTabIdProp, pointers=[], inlineCta, overlays, floatingBadge }: FiftyFiftyProps & { overlays?: React.ReactNode; floatingBadge?: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState(activeTabIdProp??tabs[0]?.id??'');
  const vp = device==='mobile'?40:80;
  const isImgLeft = imagePosition==='left';
  const contentOrder = isImgLeft ? 'lg:order-2' : 'lg:order-1';
  const imageOrder = isImgLeft ? 'lg:order-1' : 'lg:order-2';
  const hasMedia = image || imageNode;

  const { ref: sectionRef, visible } = useReveal(0.12);
  const parallaxRef = useParallax(0.06);

  /* DRAMATIC: Content slides in from the opposite side of the image with rotation */
  const contentSlideDir = isImgLeft ? 80 : -80;
  const contentRotate = isImgLeft ? 2 : -2;
  const stagger = (i: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible
      ? 'translateX(0) rotate(0deg)'
      : `translateX(${contentSlideDir}px) rotate(${contentRotate}deg)`,
    transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.1}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.1}s`,
  });

  /* DRAMATIC: Image reveals with clip-path wipe + scale */
  const imgSlideDir = isImgLeft ? -60 : 60;
  const mediaStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    clipPath: visible ? 'inset(0 0 0 0)' : (isImgLeft ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'),
    transform: visible ? 'scale(1) translateX(0)' : `scale(0.9) translateX(${imgSlideDir}px)`,
    transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s, clip-path 1s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s',
  };

  /* Decorative animated line between content and image */
  const lineStyle: React.CSSProperties = {
    position: 'absolute',
    top: '10%',
    bottom: '10%',
    width: 2,
    background: 'linear-gradient(to bottom, transparent, var(--jio-color-primary), transparent)',
    transform: visible ? 'scaleY(1)' : 'scaleY(0)',
    transformOrigin: 'top',
    transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.3s',
    left: '50%',
    marginLeft: -1,
    opacity: 0.2,
    zIndex: 1,
  };

  return (
    <section ref={sectionRef} style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
          {/* Decorative vertical line (desktop only) */}
          <div className="hidden lg:block" style={lineStyle} />
          {/* Content side */}
          <div className={`flex flex-col gap-5 ${contentOrder}`}>
            {showHeader&&<>
              {label&&<span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase w-fit" style={{...stagger(0), background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
              <h2 style={{...stagger(1), fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(1.75rem,3vw,2.5rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
              {subtext&&<p style={{...stagger(2), fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)',margin:0}}>{subtext}</p>}
            </>}
            {showSelectorTab&&tabs.length>0&&<div className="flex flex-wrap gap-2" style={stagger(3)}>{tabs.map(t=><button key={t.id} type="button" onClick={()=>setActiveTab(t.id)} className="px-4 py-2 rounded-full text-sm font-medium transition-all" style={{background:activeTab===t.id?'var(--jio-color-primary)':'var(--jio-color-bg-soft)',color:activeTab===t.id?'#fff':'var(--jio-color-body)',border:'none',cursor:'pointer'}}>{t.label}</button>)}</div>}
            {showPointer&&pointers.length>0&&<ul className="flex flex-col gap-3 mt-1">{pointers.map((p,i)=><li key={i} className="flex items-start gap-3 group" style={stagger(3 + i)}><span className="mt-1 w-5 h-5 rounded-full bg-[var(--jio-color-primary-pale)] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span><div><p className="transition-colors duration-200 group-hover:text-[var(--jio-color-primary)]" style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:600,color:'var(--jio-color-heading)',margin:0}}>{p.title}</p>{p.subtext&&<p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.5,color:'var(--jio-color-body)',margin:'2px 0 0'}}>{p.subtext}</p>}</div></li>)}</ul>}
            {(primaryCta||secondaryCta)&&<div className="flex flex-wrap gap-3 mt-2" style={stagger(3 + pointers.length)}>
              {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
              {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
            </div>}
            {showInlineButton&&inlineCta&&<div className="mt-1" style={stagger(4 + pointers.length)}><JioButton type="secondary" size="small" variant="icon-right" label={inlineCta.label} href={inlineCta.href} rightIcon={<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>} className="border-0 px-0 text-[var(--jio-color-primary)] hover:bg-transparent hover:underline" /></div>}
          </div>
          {/* Image / imageNode side with parallax + clip-path wipe */}
          {hasMedia&&<div className={`relative ${imageOrder}`} style={mediaStyle}>
            <div ref={parallaxRef} className="rounded-3xl overflow-hidden relative img-hover-scale gradient-border" style={{borderRadius:24,background:'var(--jio-color-bg-soft)'}}>
              {imageNode ? imageNode : <img src={image} alt={title} className="w-full h-auto block"/>}
              {overlays}
            </div>
            {floatingBadge}
          </div>}
        </div>
      </div>
    </section>
  );
}
