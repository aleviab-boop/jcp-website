import React, { useState } from 'react';
import type { FAQProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function FAQ({ device='desktop', showSubtext=true, title, subtext, items }: FAQProps) {
  const [openIdx, setOpenIdx] = useState<number|null>(items.findIndex(i=>i.defaultOpen)>=0?items.findIndex(i=>i.defaultOpen):null);
  const vp = device==='mobile'?40:80;
  return (
    <section style={{paddingTop:vp,paddingBottom:vp,fontFamily:F,background:'#fff'}}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 style={{fontFamily:F,fontSize:device==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'#131313',margin:0}}>{title}</h2>
          {showSubtext&&subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'#4B4F56'}}>{subtext}</p>}
        </div>
        <div className="flex flex-col divide-y divide-[#E5E7EB]">
          {items.map((item,i)=>{
            const isOpen=openIdx===i;
            return (
              <div key={i} style={{background:isOpen?'#F3F5FF':'transparent',borderRadius:isOpen?12:0,margin:isOpen?'4px 0':0,padding:isOpen?'0 16px':0,transition:'all 0.2s'}}>
                <button type="button" onClick={()=>setOpenIdx(isOpen?null:i)} className="w-full flex items-center justify-between gap-4 py-5 text-left" style={{background:'none',border:'none',cursor:'pointer'}}>
                  <span style={{fontFamily:F,fontSize:'1rem',fontWeight:600,lineHeight:1.35,color:'#131313'}}>{item.question}</span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center" style={{background:isOpen?'#3635F1':'#F1F3F5',color:isOpen?'#fff':'#6B7280',transition:'all 0.15s'}}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d={isOpen?'M3 9l4-4 4 4':'M3 5l4 4 4-4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
                {isOpen&&<div className="pb-5"><p style={{fontFamily:F,fontSize:'0.9375rem',lineHeight:1.65,color:'#4B4F56',margin:0}}>{item.answer}</p></div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
