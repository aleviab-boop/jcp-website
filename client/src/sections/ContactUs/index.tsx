import React, { useState } from 'react';
import type { ContactUsProps } from '../types';
const F = 'var(--jio-font,"JioType","Inter",sans-serif)';
export function ContactUs({ type='trusted', device='desktop', image, partnerLogos=[], overlayTitle, overlayBody, overlayCtaLabel, overlayCtaHref, formTitle, categoryOptions, submitLabel='Submit', thankYouTitle='Thank you!', thankYouBody='We will be in touch shortly.', exploreLabel, exploreHref }: ContactUsProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({firstName:'',lastName:'',email:'',phone:'',company:'',category:'',message:''});
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const vp = device==='mobile'?40:80;
  if(submitted||type==='thankyou') return (
    <section style={{paddingTop:vp,paddingBottom:vp,fontFamily:F,background:'#fff'}}>
      <div className="max-w-lg mx-auto px-4 text-center flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{background:'var(--jio-color-primary-pale)'}}><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M6 16l6 6 14-14" stroke="var(--jio-color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
        <h2 style={{fontFamily:F,fontSize:'clamp(1.5rem,4vw,2rem)',fontWeight:500,lineHeight:1.2,color:'var(--jio-color-heading)',margin:0}}>{thankYouTitle}</h2>
        <p style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'var(--jio-color-body)'}}>{thankYouBody}</p>
        {exploreLabel&&exploreHref&&<a href={exploreHref} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white" style={{background:'var(--jio-color-primary)'}}>{exploreLabel}</a>}
      </div>
    </section>
  );
  return (
    <section style={{paddingTop:vp,paddingBottom:vp,fontFamily:F,background:'#fff'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left image panel */}
          <div className="relative rounded-3xl overflow-hidden" style={{minHeight:480,background:'var(--jio-color-heading)'}}>
            {image&&<img src={image} alt="Contact" className="absolute inset-0 w-full h-full object-cover opacity-60"/>}
            <div className="relative z-10 p-8 sm:p-10 flex flex-col justify-between h-full" style={{minHeight:480}}>
              {overlayTitle&&<div>
                <h2 style={{fontFamily:F,fontSize:'clamp(1.5rem,3vw,2.25rem)',fontWeight:500,lineHeight:1.2,letterSpacing:'-0.02em',color:'#fff',margin:'0 0 12px'}}>{overlayTitle}</h2>
                {overlayBody&&<p style={{fontFamily:F,fontSize:'1rem',lineHeight:1.65,color:'rgba(255,255,255,0.7)'}}>{overlayBody}</p>}
              </div>}
              {type==='trusted'&&partnerLogos.length>0&&<div className="mt-auto pt-8"><p className="mb-4 text-xs font-semibold tracking-widest uppercase" style={{color:'rgba(255,255,255,0.45)'}}>Trusted by</p><div className="flex flex-wrap gap-4">{partnerLogos.map((logo,i)=><img key={i} src={logo} alt="" style={{height:28,filter:'brightness(0) invert(1)',opacity:0.6}}/>)}</div></div>}
              {overlayCtaLabel&&overlayCtaHref&&<a href={overlayCtaHref} className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold w-fit" style={{background:'rgba(255,255,255,0.12)',color:'#fff',textDecoration:'none'}}>{overlayCtaLabel}</a>}
            </div>
          </div>
          {/* Right form panel */}
          <div className="flex flex-col gap-6">
            <h3 style={{fontFamily:F,fontSize:'clamp(1.375rem,3vw,1.75rem)',fontWeight:500,lineHeight:1.2,letterSpacing:'-0.02em',color:'var(--jio-color-heading)',margin:0}}>{formTitle}</h3>
            <form onSubmit={e=>{e.preventDefault();setSubmitted(true);}} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                {['firstName','lastName'].map(field=>(
                  <div key={field} className="flex flex-col gap-1">
                    <label style={{fontFamily:F,fontSize:'0.8125rem',fontWeight:600,color:'var(--jio-color-subheading)'}}>{field==='firstName'?'First name':'Last name'}</label>
                    <input type="text" required value={(form as any)[field]} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} className="px-4 py-3 rounded-xl border border-[var(--jio-color-border)] text-sm outline-none focus:border-[var(--jio-color-primary)] transition-colors" style={{fontFamily:F}}/>
                  </div>
                ))}
              </div>
              {[{field:'email',label:'Work email',type:'email'},{field:'phone',label:'Phone number',type:'tel'},{field:'company',label:'Company name',type:'text'}].map(({field,label,type:t})=>(
                <div key={field} className="flex flex-col gap-1">
                  <label style={{fontFamily:F,fontSize:'0.8125rem',fontWeight:600,color:'var(--jio-color-subheading)'}}>{label}</label>
                  <input type={t} required value={(form as any)[field]} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} className="px-4 py-3 rounded-xl border border-[var(--jio-color-border)] text-sm outline-none focus:border-[var(--jio-color-primary)] transition-colors" style={{fontFamily:F}}/>
                </div>
              ))}
              {categoryOptions.length>0&&<div className="flex flex-col gap-1">
                <label style={{fontFamily:F,fontSize:'0.8125rem',fontWeight:600,color:'var(--jio-color-subheading)'}}>Category</label>
                <select required value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))} className="px-4 py-3 rounded-xl border border-[var(--jio-color-border)] text-sm outline-none focus:border-[var(--jio-color-primary)] transition-colors bg-white" style={{fontFamily:F}}>
                  <option value="">Select a category</option>
                  {categoryOptions.map((opt,i)=><option key={i} value={opt}>{opt}</option>)}
                </select>
              </div>}
              <div className="flex flex-col gap-1">
                <label style={{fontFamily:F,fontSize:'0.8125rem',fontWeight:600,color:'var(--jio-color-subheading)'}}>Message</label>
                <textarea rows={4} value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} className="px-4 py-3 rounded-xl border border-[var(--jio-color-border)] text-sm outline-none focus:border-[var(--jio-color-primary)] transition-colors resize-none" style={{fontFamily:F}}/>
              </div>
              {/* T&C checkbox — required per spec */}
              <label className="flex items-start gap-3 cursor-pointer" style={{marginTop:4}}>
                <input
                  type="checkbox"
                  required
                  checked={agreedToTerms}
                  onChange={e=>setAgreedToTerms(e.target.checked)}
                  style={{marginTop:2,accentColor:'var(--jio-color-primary)',width:16,height:16,flexShrink:0,cursor:'pointer'}}
                />
                <span style={{fontFamily:F,fontSize:'0.8125rem',lineHeight:1.5,color:'var(--jio-color-body)'}}>
                  I agree to the{' '}
                  <a href="/terms" style={{color:'var(--jio-color-primary)',textDecoration:'underline'}}>Terms &amp; Conditions</a>
                  {' '}and{' '}
                  <a href="/privacy" style={{color:'var(--jio-color-primary)',textDecoration:'underline'}}>Privacy Policy</a>
                </span>
              </label>
              <button type="submit" disabled={!agreedToTerms} className="mt-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity" style={{background:'var(--jio-color-primary)',fontFamily:F,opacity:agreedToTerms?1:0.5,cursor:agreedToTerms?'pointer':'not-allowed'}}>{submitLabel}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
