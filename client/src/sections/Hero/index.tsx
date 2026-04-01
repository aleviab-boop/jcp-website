import React from 'react';
import type { HeroProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Hero({ breakpoint='desktop', imagePosition='right', titleSize='heading-m', showLabel=true, showSubtext=true, showButton=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, image, primaryCta, secondaryCta }: HeroProps) {
  const vp = breakpoint==='mobile'?40:80;
  const isImgLeft = imagePosition==='left';
  const contentOrder = isImgLeft?'lg:order-2':'lg:order-1';
  const imageOrder = isImgLeft?'lg:order-1':'lg:order-2';
  const fs = titleSize==='heading-s'?'clamp(1.75rem,3.5vw,2.5rem)':'clamp(2.25rem,4.5vw,3.5rem)';
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`flex flex-col gap-5 ${contentOrder}`}>
            {showLabel&&label&&<span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase w-fit" style={{background:'#EEF0FE',color:'#3635F1'}}>{label}</span>}
            <h1 style={{fontFamily:F,fontSize:breakpoint==='mobile'?'clamp(1.75rem,6vw,2.5rem)':fs,fontWeight:500,lineHeight:1.1,letterSpacing:'-0.025em',color:'#131313',margin:0}}>{title}</h1>
            {showSubtext&&subtext&&<p style={{fontFamily:F,fontSize:breakpoint==='mobile'?'0.9375rem':'1.0625rem',lineHeight:1.65,color:'#4B4F56',margin:0}}>{subtext}</p>}
            {showButton&&(primaryCta||secondaryCta)&&<div className="flex flex-wrap gap-3 mt-2">
              {primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90" style={{background:'#3635F1'}}>{primaryCta.label}</a>}
              {secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border transition-colors hover:bg-[#F3F5FF]" style={{borderColor:'#3635F1',color:'#3635F1'}}>{secondaryCta.label}</a>}
            </div>}
          </div>
          {image&&<div className={`rounded-3xl overflow-hidden ${imageOrder}`} style={{borderRadius:24,background:'#F1F3F5'}}><img src={image.src} alt={image.alt} className="w-full h-auto block"/></div>}
        </div>
      </div>
    </section>
  );
}
