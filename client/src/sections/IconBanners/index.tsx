import React from 'react';
import type { IconBannersProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function IconBanners({ property='with-icons', device='desktop', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, cards }: IconBannersProps) {
  const vp = device==='mobile'?40:80;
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card,i)=>(
            <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl bg-white border border-[#E5E7EB] hover:shadow-md transition-shadow">
              {property==='with-icons'&&card.icon&&<div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{card.icon}</div>}
              {property!=='with-icons'&&card.image&&<div className="w-full rounded-xl overflow-hidden" style={{height:160}}><img src={card.image} alt={card.heading} className="w-full h-full object-cover"/></div>}
              <h3 style={{fontFamily:F,fontSize:'1.0625rem',fontWeight:600,lineHeight:1.35,letterSpacing:'-0.01em',color:'var(--jio-color-heading)',margin:0}}>{card.heading}</h3>
              <p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{card.body}</p>
              {property==='with-pointers'&&card.pointers&&card.pointers.length>0&&<ul className="flex flex-col gap-2 mt-1">{card.pointers.map((p,j)=><li key={j} className="flex items-center gap-2 text-sm" style={{color:'var(--jio-color-body)'}}><span className="w-1.5 h-1.5 rounded-full bg-[var(--jio-color-primary)] flex-shrink-0"/>{p.label}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
