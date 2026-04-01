import React from 'react';
import type { BentoProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Bento({ device='desktop', grid='assymetric-horizontal', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, cards }: BentoProps) {
  const vp = device==='mobile'?40:80;
  const gridClass = grid==='symmetric'?'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3':'grid-cols-1 sm:grid-cols-2 lg:grid-cols-12';
  const getSpan = (size?:string,idx?:number)=>{
    if(grid==='symmetric') return '';
    if(grid==='assymetric-horizontal'){
      if(idx===0) return 'lg:col-span-7';
      if(idx===1) return 'lg:col-span-5';
      return 'lg:col-span-4';
    }
    if(size==='wide') return 'lg:col-span-8';
    if(size==='portrait') return 'lg:col-span-4';
    return 'lg:col-span-6';
  };
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#F8F9FF'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="text-center mb-10 max-w-3xl mx-auto">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap justify-center gap-3">
            {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'var(--jio-color-primary)'}}>{primaryCta.label}</a>}
            {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'var(--jio-color-primary)',color:'var(--jio-color-primary)'}}>{secondaryCta.label}</a>}
          </div>}
        </div>}
        <div className={`grid ${gridClass} gap-5`}>
          {cards.map((card,i)=>(
            <div key={i} className={`flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E5E7EB] hover:shadow-md transition-shadow ${getSpan(card.imageSize,i)}`}>
              {card.image&&<div className="w-full overflow-hidden" style={{height:card.imageSize==='portrait'?320:200}}><img src={card.image} alt={card.subtitle} className="w-full h-full object-cover"/></div>}
              <div className="flex flex-col gap-2 p-6 flex-1">
                <h3 style={{fontFamily:F,fontSize:'1.0625rem',fontWeight:600,lineHeight:1.35,letterSpacing:'-0.01em',color:'var(--jio-color-heading)',margin:0}}>{card.subtitle}</h3>
                <p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{card.body}</p>
                {card.cta&&<a href={card.cta.href} className="mt-auto pt-3 inline-flex items-center gap-1 text-sm font-semibold" style={{color:'var(--jio-color-primary)'}}>{card.cta.label}<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
