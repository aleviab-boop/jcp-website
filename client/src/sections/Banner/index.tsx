import React from 'react';
import type { BannerProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Banner({ imagePosition='right', textAlign='left', device='desktop', bgColor='#EEF0FE', showImage=true, showPrimaryCta=true, showSecondaryCta=false, heading, body, imageSrc, primaryCta, secondaryCta }: BannerProps) {
  const isCenter = textAlign==='center';
  const isImgBottom = imagePosition==='bottom';
  return (
    <section style={{padding:device==='mobile'?'24px 16px':'40px 24px',fontFamily:F}}>
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden" style={{borderRadius:24,background:bgColor,padding:device==='mobile'?24:48}}>
          <div className={`flex ${isImgBottom?'flex-col':'flex-col lg:flex-row'} items-center gap-8 ${isCenter?'text-center':''}`}>
            <div className={`flex flex-col gap-4 ${isCenter?'items-center':''} flex-1`}>
              <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.375rem,5vw,1.75rem)':'clamp(1.75rem,3vw,2.5rem)',fontWeight:500,lineHeight:1.2,letterSpacing:'-0.02em',color:'#131313',margin:0}}>{heading}</h2>
              <p style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'#4B4F56',margin:0}}>{body}</p>
              <div className={`flex flex-wrap gap-3 mt-2 ${isCenter?'justify-center':''}`}>
                {showPrimaryCta&&primaryCta&&<a href={primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'#3635F1'}}>{primaryCta.label}</a>}
                {showSecondaryCta&&secondaryCta&&<a href={secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'#3635F1',color:'#3635F1'}}>{secondaryCta.label}</a>}
              </div>
            </div>
            {showImage&&imageSrc&&imagePosition!=='none'&&<div className={`flex-shrink-0 ${isImgBottom?'w-full':'w-full lg:w-1/2'} rounded-2xl overflow-hidden`}><img src={imageSrc} alt={heading} className="w-full h-auto block"/></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
