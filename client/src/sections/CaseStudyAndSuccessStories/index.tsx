import React, { useState } from 'react';
import type { CaseStudyAndSuccessStoriesProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function CaseStudyAndSuccessStories({ device='desktop', cardType='case-study', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryButtonLabel='View all case studies', secondaryButtonLabel, cards }: CaseStudyAndSuccessStoriesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const vp = device==='mobile'?40:80;
  const card = cards[activeIdx];
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'var(--jio-color-heading)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'rgba(54,53,241,0.25)',color:'#A5A4FF'}}>{label}</span>}
            <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#fff',margin:0}}>{title}</h2>
            {subtext&&<p className="mt-3" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'rgba(255,255,255,0.65)'}}>{subtext}</p>}
          </div>
          {primaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold flex-shrink-0" style={{background:'rgba(255,255,255,0.08)',color:'#fff',textDecoration:'none'}}>{primaryButtonLabel}</a>}
        </div>}
        {card&&<div className="rounded-3xl p-8 sm:p-12" style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)'}}>
          {card.label&&<span className="inline-block mb-6 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'rgba(54,53,241,0.25)',color:'#A5A4FF'}}>{card.label}</span>}
          <blockquote style={{fontFamily:F,fontSize:device==='mobile'?'1.25rem':'clamp(1.5rem,2.5vw,2rem)',fontWeight:500,lineHeight:1.35,letterSpacing:'-0.02em',color:'#fff',margin:'0 0 32px'}}>"{card.quote}"</blockquote>
          {card.metrics&&card.metrics.length>0&&<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {card.metrics.map((m,i)=>(
              <div key={i} className="flex flex-col gap-1">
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
        {cards.length>1&&<div className="flex items-center justify-center gap-2 mt-6">
          {cards.map((_,i)=>(
            <button key={i} type="button" onClick={()=>setActiveIdx(i)} style={{width:i===activeIdx?24:8,height:8,borderRadius:4,background:i===activeIdx?'var(--jio-color-primary)':'rgba(255,255,255,0.25)',border:'none',cursor:'pointer',transition:'all 0.2s'}}/>
          ))}
        </div>}
      </div>
    </section>
  );
}
