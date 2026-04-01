import React from 'react';
import type { ComparisonProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function Comparison({ breakpoint='desktop', showLabel=true, showSubtext=true, showButtons=false, label, title, subtext, primaryButtonLabel, secondaryButtonLabel, featureGroups, columns }: ComparisonProps) {
  const allFeatures = featureGroups.flatMap(g=>g.features);
  return (
    <section style={{paddingTop:breakpoint==='mobile'?40:80,paddingBottom:breakpoint==='mobile'?40:80,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(label||title||subtext)&&<div className="text-center mb-12 max-w-3xl mx-auto">
          {showLabel&&label&&<span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase" style={{background:'var(--jio-color-primary-pale)',color:'var(--jio-color-primary)'}}>{label}</span>}
          <h2 style={{fontFamily:F,fontSize:breakpoint==='mobile'?'clamp(1.5rem,5vw,2rem)':'clamp(2rem,3.5vw,2.75rem)',fontWeight:500,lineHeight:1.15,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{title}</h2>
          {showSubtext&&subtext&&<p className="mt-4" style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{subtext}</p>}
          {showButtons&&(primaryButtonLabel||secondaryButtonLabel)&&<div className="mt-6 flex flex-wrap justify-center gap-3">
            {primaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'var(--jio-color-primary)'}}>{primaryButtonLabel}</a>}
            {secondaryButtonLabel&&<a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border" style={{borderColor:'var(--jio-color-primary)',color:'var(--jio-color-primary)'}}>{secondaryButtonLabel}</a>}
          </div>}
        </div>}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{fontFamily:F}}>
            <thead>
              <tr>
                <th style={{width:'40%',padding:'16px 12px',textAlign:'left',fontSize:'0.875rem',fontWeight:600,color:'#6B7280',borderBottom:'2px solid #E5E7EB'}}></th>
                {columns.map((col,i)=>(
                  <th key={i} style={{padding:'16px 12px',textAlign:'center',fontSize:'0.9375rem',fontWeight:700,color:'var(--jio-color-heading)',borderBottom:'2px solid #E5E7EB',background:i===0?'#F3F5FF':'transparent',borderRadius:i===0?'12px 12px 0 0':0}}>{col.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureGroups.map((group,gi)=>(
                <React.Fragment key={gi}>
                  <tr><td colSpan={columns.length+1} style={{padding:'20px 12px 8px',fontSize:'0.8125rem',fontWeight:700,letterSpacing:'0.06em',textTransform:'uppercase',color:'#9CA3AF'}}>{group.title}</td></tr>
                  {group.features.map((feat,fi)=>{
                    const rowIdx = featureGroups.slice(0,gi).reduce((acc,g)=>acc+g.features.length,0)+fi;
                    return (
                      <tr key={fi} style={{background:rowIdx%2===0?'#FAFAFA':'#fff'}}>
                        <td style={{padding:'14px 12px',fontSize:'0.9375rem',color:'var(--jio-color-heading)',borderBottom:'1px solid #F3F4F6'}}>{feat}</td>
                        {columns.map((col,ci)=>(
                          <td key={ci} style={{padding:'14px 12px',textAlign:'center',borderBottom:'1px solid #F3F4F6',background:ci===0?'rgba(54,53,241,0.03)':'transparent'}}>
                            {col.values[rowIdx]
                              ?<svg className="mx-auto" width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="var(--jio-color-primary-pale)"/><path d="M6 10l2.5 2.5L14 7" stroke="var(--jio-color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              :<svg className="mx-auto" width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="#F3F4F6"/><path d="M7 13l6-6M13 13L7 7" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round"/></svg>
                            }
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
