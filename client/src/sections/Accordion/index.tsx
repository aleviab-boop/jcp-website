import React, { useState } from 'react';
import type { AccordionProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Accordion({ device='desktop', imagePosition='none', showHeader=true, showSubsectionTitle=false, showButton=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, subsectionTitle, items, buttonCta }: AccordionProps) {
  const [openIdx, setOpenIdx] = useState<number|null>(items.findIndex(i=>i.defaultExpanded)??null);
  const vp = device==='mobile'?40:80;
  const hasImage = imagePosition!=='none'&&image;
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'#EEF0FE',color:'#3635F1'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#131313',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'#4B4F56'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap gap-3">
            {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'#3635F1'}}>{primaryCta.label}</a>}
            {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'#3635F1',color:'#3635F1'}}>{secondaryCta.label}</a>}
          </div>}
        </div>}
        <div className={`grid ${hasImage?'grid-cols-1 lg:grid-cols-2 gap-12 items-start':'grid-cols-1'}`}>
          {hasImage&&imagePosition==='left'&&<div className="rounded-2xl overflow-hidden" style={{borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block"/></div>}
          <div className="flex flex-col">
            {showSubsectionTitle&&subsectionTitle&&<h3 className="mb-4" style={{fontFamily:F,fontSize:'1.125rem',fontWeight:600,color:'#131313'}}>{subsectionTitle}</h3>}
            <div className="flex flex-col divide-y divide-[#E5E7EB]">
              {items.map((item,i)=>{
                const isOpen=openIdx===i;
                return (
                  <div key={i}>
                    <button type="button" onClick={()=>setOpenIdx(isOpen?null:i)} className="w-full flex items-center justify-between gap-4 py-5 text-left" style={{background:'none',border:'none',cursor:'pointer'}}>
                      <span style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'#131313'}}>{item.title}</span>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{background:isOpen?'#3635F1':'#F1F3F5',color:isOpen?'#fff':'#6B7280',transition:'all 0.15s'}}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d={isOpen?'M2 7l4-4 4 4':'M2 5l4 4 4-4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    </button>
                    {isOpen&&<div className="pb-5"><p style={{fontFamily:F,fontSize:'0.9375rem',lineHeight:1.65,color:'#4B4F56',margin:0}}>{item.body}</p></div>}
                  </div>
                );
              })}
            </div>
            {showButton&&buttonCta&&<a href={buttonCta.href} className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white w-fit" style={{background:'#3635F1'}}>{buttonCta.label}</a>}
          </div>
          {hasImage&&imagePosition!=='left'&&<div className="rounded-2xl overflow-hidden" style={{borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block"/></div>}
        </div>
      </div>
    </section>
  );
}
