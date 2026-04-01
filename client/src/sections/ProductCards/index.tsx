import React, { useState } from 'react';
import type { ProductCardsProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function ProductCards({ breakpoint='desktop', grid='3-grid', showHeader=true, showSelectorTab=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, tabs=[], cards }: ProductCardsProps) {
  const [activeTab, setActiveTab] = useState(tabs.findIndex(t=>t.active)>=0?tabs.findIndex(t=>t.active):0);
  const vp = breakpoint==='mobile'?40:80;
  const colClass = grid==='2-grid'?'grid-cols-1 sm:grid-cols-2':'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="text-center mb-10 max-w-3xl mx-auto">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:breakpoint==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap justify-center gap-3">
            {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'var(--jio-color-primary)'}}>{primaryCta.label}</a>}
            {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'var(--jio-color-primary)',color:'var(--jio-color-primary)'}}>{secondaryCta.label}</a>}
          </div>}
        </div>}
        {showSelectorTab&&tabs.length>0&&<div className="flex flex-wrap justify-center gap-2 mb-8">{tabs.map((t,i)=><button key={i} type="button" onClick={()=>setActiveTab(i)} className="px-4 py-2 rounded-full text-sm font-medium transition-all" style={{background:activeTab===i?'var(--jio-color-primary)':'var(--jio-color-bg-soft)',color:activeTab===i?'#fff':'var(--jio-color-body)',border:'none',cursor:'pointer'}}>{t.label}</button>)}</div>}
        <div className={`grid ${colClass} gap-6`}>
          {cards.map((card,i)=>(
            <div key={i} className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white hover:shadow-md transition-shadow overflow-hidden">
              {card.showImage!==false&&card.image&&<div className="w-full" style={{height:200,background:'var(--jio-color-bg-soft)'}}><img src={card.image} alt={card.title} className="w-full h-full object-cover"/></div>}
              <div className="flex flex-col gap-3 p-6 flex-1">
                <h3 style={{fontFamily:F,fontSize:'1.0625rem',fontWeight:600,lineHeight:1.35,letterSpacing:'-0.01em',color:'var(--jio-color-heading)',margin:0}}>{card.title}</h3>
                <p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{card.body}</p>
                {card.subtext2&&<p style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'#8C919C',margin:0}}>{card.subtext2}</p>}
                {card.pointers&&card.pointers.length>0&&<ul className="flex flex-col gap-2 mt-1">{card.pointers.map((p,j)=><li key={j} className="flex items-center gap-2 text-sm" style={{color:'var(--jio-color-body)'}}><span className="w-1.5 h-1.5 rounded-full bg-[var(--jio-color-primary)] flex-shrink-0"/>{p.text}</li>)}</ul>}
                {card.cta&&<a href={card.cta.href} className="mt-auto pt-2 inline-flex items-center gap-1 text-sm font-semibold" style={{color:'var(--jio-color-primary)'}}>{card.cta.label}<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
