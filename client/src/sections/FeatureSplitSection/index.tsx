import React, { useState } from 'react';
import type { FeatureSplitSectionProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function FeatureSplitSection({ device='desktop', imagePosition='none', onDarkBg=false, showHeader=true, showSubsectionTitle=false, showButton=false, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, subsectionTitle, features, buttonCta }: FeatureSplitSectionProps) {
  const [activeIdx, setActiveIdx] = useState(features.findIndex(f=>f.defaultActive)>=0?features.findIndex(f=>f.defaultActive):0);
  const vp = device==='mobile'?40:80;
  const textColor = onDarkBg?'#fff':'#131313';
  const subtextColor = onDarkBg?'rgba(255,255,255,0.7)':'#4B4F56';
  const bg = onDarkBg?'#0D0D0D':'#fff';
  const hasImage = imagePosition!=='none'&&image;
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:bg}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="mb-10 max-w-3xl">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:onDarkBg?'rgba(54,53,241,0.25)':'#EEF0FE',color:onDarkBg?'#A5A4FF':'#3635F1'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:textColor,margin:0}}>{title}</h2>
          {subtext&&<p className="mt-3" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:subtextColor}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap gap-3">
            {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'#3635F1'}}>{primaryCta.label}</a>}
            {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'#3635F1',color:'#3635F1'}}>{secondaryCta.label}</a>}
          </div>}
        </div>}
        <div className={`grid ${hasImage?'grid-cols-1 lg:grid-cols-2 gap-12 items-start':'grid-cols-1'}`}>
          {hasImage&&imagePosition==='left'&&<div className="rounded-2xl overflow-hidden sticky top-24" style={{borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block"/></div>}
          <div className="flex flex-col">
            {showSubsectionTitle&&subsectionTitle&&<h3 className="mb-4" style={{fontFamily:F,fontSize:'1.125rem',fontWeight:600,color:textColor}}>{subsectionTitle}</h3>}
            <div className="flex flex-col divide-y" style={{borderColor:onDarkBg?'rgba(255,255,255,0.1)':'#E5E7EB'}}>
              {features.map((feat,i)=>{
                const isActive=activeIdx===i;
                return (
                  <div key={i} className="transition-all duration-200" style={{background:isActive?(onDarkBg?'rgba(54,53,241,0.12)':'#F3F5FF'):'transparent',borderRadius:isActive?12:0,padding:isActive?'16px 20px':'0'}}>
                    <button type="button" onClick={()=>setActiveIdx(i)} className="w-full flex items-center gap-4 py-5 text-left" style={{background:'none',border:'none',cursor:'pointer',padding:isActive?0:'20px 0'}}>
                      <span className="text-xs font-bold tracking-widest uppercase flex-shrink-0" style={{color:'#3635F1',minWidth:32}}>{feat.stepLabel}</span>
                      <span style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:textColor,flex:1}}>{feat.subtitle}</span>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{background:isActive?'#3635F1':'#F1F3F5',color:isActive?'#fff':'#6B7280'}}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d={isActive?'M2 7l4-4 4 4':'M2 5l4 4 4-4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                    </button>
                    {isActive&&<div className="pb-2">
                      <p style={{fontFamily:F,fontSize:'0.9375rem',lineHeight:1.65,color:subtextColor,margin:0}}>{feat.body}</p>
                      {feat.pointers&&feat.pointers.length>0&&<ul className="mt-4 flex flex-col gap-2">{feat.pointers.map((p,j)=><li key={j} className="flex items-center gap-2 text-sm" style={{color:subtextColor}}><span className="w-1.5 h-1.5 rounded-full bg-[#3635F1] flex-shrink-0"/>{p.text}</li>)}</ul>}
                    </div>}
                  </div>
                );
              })}
            </div>
            {showButton&&buttonCta&&<a href={buttonCta.href} className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white w-fit" style={{background:'#3635F1'}}>{buttonCta.label}</a>}
          </div>
          {hasImage&&imagePosition!=='left'&&<div className="rounded-2xl overflow-hidden sticky top-24" style={{borderRadius:20}}><img src={image!.src} alt={image!.alt} className="w-full h-auto block"/></div>}
        </div>
      </div>
    </section>
  );
}
