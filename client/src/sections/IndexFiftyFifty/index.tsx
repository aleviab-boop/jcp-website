import React, { useState } from 'react';
import type { IndexFiftyFiftyProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function IndexFiftyFifty({ device='desktop', showHeader=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, sections, activeSectionId: activeProp }: IndexFiftyFiftyProps) {
  const [activeId, setActiveId] = useState(activeProp??sections[0]?.id??'');
  const active = sections.find(s=>s.id===activeId)??sections[0];
  const vp = device==='mobile'?40:80;
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
        </div>}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Index dropdown */}
          <div className="flex flex-col gap-1">
            {sections.map((s,i)=>(
              <button key={s.id} type="button" onClick={()=>setActiveId(s.id)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all" style={{background:activeId===s.id?'var(--jio-color-primary-pale)':'transparent',border:'none',cursor:'pointer'}}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{background:activeId===s.id?'var(--jio-color-primary)':'#E5E7EB',color:activeId===s.id?'#fff':'#6B7280'}}>{i+1}</span>
                <span style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:activeId===s.id?600:400,color:activeId===s.id?'var(--jio-color-primary)':'var(--jio-color-body)'}}>{s.indexLabel}</span>
              </button>
            ))}
          </div>
          {/* Active section content */}
          {active&&<div className="flex flex-col gap-6">
            {active.image&&<div className="rounded-2xl overflow-hidden" style={{borderRadius:20,background:'var(--jio-color-bg-soft)'}}><img src={active.image} alt={active.sectionTitle} className="w-full h-auto block"/></div>}
            <h3 style={{fontFamily:F,fontSize:'1.375rem',fontWeight:600,lineHeight:1.25,letterSpacing:'-0.015em',color:'var(--jio-color-heading)',margin:0}}>{active.sectionTitle}</h3>
            {active.pointers&&active.pointers.length>0&&<ul className="flex flex-col gap-3">{active.pointers.map((p,i)=><li key={i} className="flex items-start gap-3"><span className="mt-1 w-5 h-5 rounded-full bg-[var(--jio-color-primary-pale)] flex items-center justify-center flex-shrink-0"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span><div><p style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:600,color:'var(--jio-color-heading)',margin:0}}>{p.title}</p>{p.subtext&&<p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.5,color:'var(--jio-color-body)',margin:'2px 0 0'}}>{p.subtext}</p>}</div></li>)}</ul>}
            {active.cta&&<a href={active.cta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white w-fit" style={{background:'var(--jio-color-primary)'}}>{active.cta.label}</a>}
          </div>}
        </div>
        {(primaryCta||secondaryCta)&&<div className="mt-10 flex flex-wrap gap-3">
          {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'var(--jio-color-primary)'}}>{primaryCta.label}</a>}
          {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'var(--jio-color-primary)',color:'var(--jio-color-primary)'}}>{secondaryCta.label}</a>}
        </div>}
      </div>
    </section>
  );
}
