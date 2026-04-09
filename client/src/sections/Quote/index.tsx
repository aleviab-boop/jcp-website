import React from 'react';
import type { QuoteProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Quote({ device='desktop', showTopPadding=true, showBottomPadding=true, showSubtext=false, showPersonnel=true, showImage=true, showDesignation=true, quote, subtext, personName, designation, avatarSrc }: QuoteProps) {
  const vp = device==='mobile'?40:80;
  return (
    <section style={{paddingTop:showTopPadding?vp:0,paddingBottom:showBottomPadding?vp:0,fontFamily:F,background:'var(--jio-color-bg-soft)'}}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <svg className="mx-auto mb-6 text-[var(--jio-color-primary)]" width="40" height="32" viewBox="0 0 40 32" fill="none"><path d="M0 32V19.2C0 14.4 1.33333 10.2667 4 6.8C6.66667 3.33333 10.5333 1.06667 15.6 0L17.2 3.2C14.6667 3.86667 12.5333 5.2 10.8 7.2C9.06667 9.2 8.13333 11.4667 8 14H16V32H0ZM24 32V19.2C24 14.4 25.3333 10.2667 28 6.8C30.6667 3.33333 34.5333 1.06667 39.6 0L41.2 3.2C38.6667 3.86667 36.5333 5.2 34.8 7.2C33.0667 9.2 32.1333 11.4667 32 14H40V32H24Z" fill="currentColor" fillOpacity="0.18"/></svg>
        <blockquote style={{fontFamily:F,fontSize:device==='mobile'?'1.25rem':'clamp(1.5rem,2.5vw,2rem)',fontWeight:500,lineHeight:1.35,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>
          "{quote}"
        </blockquote>
        {showSubtext&&subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.6,color:'var(--jio-color-body)'}}>{subtext}</p>}
        {showPersonnel&&(personName||avatarSrc)&&(
          <div className="mt-8 flex items-center justify-center gap-3">
            {showImage&&avatarSrc&&<img src={avatarSrc} alt={personName??''} className="w-12 h-12 rounded-full object-cover" loading="lazy" decoding="async"/>}
            <div className="text-left">
              {personName&&<p style={{fontFamily:F,fontSize:'0.9375rem',fontWeight:600,color:'var(--jio-color-heading)',margin:0}}>{personName}</p>}
              {showDesignation&&designation&&<p style={{fontFamily:F,fontSize:'0.8125rem',color:'#6B7280',margin:0}}>{designation}</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
