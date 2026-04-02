import React from 'react';
import { JioButton } from '../Foundation';
import type { FullWidthMediaProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function FullWidthMedia({ type='feature', device='desktop', showHeader=true, showFeatures=true, showTopPadding=true, showBottomPadding=true, label, title, subtext, primaryCta, secondaryCta, image, description, features=[], cards=[], overlays }: FullWidthMediaProps & { overlays?: React.ReactNode }) {
  const vp = device==='mobile'?40:80;
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader&&<div className="text-center mb-10 max-w-3xl mx-auto">
          {label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {(primaryCta||secondaryCta)&&<div className="mt-6 flex flex-wrap justify-center gap-3">
            {primaryCta&&<JioButton type="primary" size="medium" label={primaryCta.label} href={primaryCta.href} />}
            {secondaryCta&&<JioButton type="secondary" size="medium" label={secondaryCta.label} href={secondaryCta.href} />}
          </div>}
        </div>}
        {image&&type!=='cards'&&(
          <div className="w-full overflow-hidden mb-10 relative" style={{borderRadius:24,background:'var(--jio-color-bg-soft)'}}>
            <img src={image} alt={title} className="w-full h-auto block" style={{maxHeight:device==='mobile'?240:520,objectFit:'cover'}}/>
            {overlays&&<div className="absolute inset-0 pointer-events-none overflow-hidden" style={{borderRadius:24}}>{overlays}</div>}
          </div>
        )}
        {type==='text'&&description&&<p className="max-w-3xl mx-auto text-center" style={{fontFamily:F,fontSize:'1.0625rem',lineHeight:1.7,color:'var(--jio-color-body)'}}>{description}</p>}
        {type==='feature'&&showFeatures&&features.length>0&&<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">{features.map((f,i)=><div key={i} className="flex flex-col gap-2 p-6 rounded-2xl bg-[#F8F9FF] border border-[#E5E7EB]"><h4 style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'var(--jio-color-heading)',margin:0}}>{f.title}</h4><p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{f.subtext}</p></div>)}</div>}
        {type==='cards'&&cards.length>0&&<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{cards.map((c,i)=><div key={i} className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white">{c.image&&<img src={c.image} alt={c.heading} className="w-full h-48 object-cover block"/>}<div className="p-5"><h4 style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'var(--jio-color-heading)',margin:'0 0 8px'}}>{c.heading}</h4><p style={{fontFamily:F,fontSize:'0.875rem',lineHeight:1.6,color:'var(--jio-color-body)',margin:0}}>{c.body}</p></div></div>)}</div>}
      </div>
    </section>
  );
}
