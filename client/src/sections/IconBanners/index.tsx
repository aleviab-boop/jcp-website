import React from 'react';
import type { IconBannersProps } from '../types';
import { JioButton } from '../Foundation';

export function IconBanners({ label, heading, subheading, items, background = 'white', layout = 'horizontal' }: IconBannersProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const isVertical = layout === 'vertical';
  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          {label && (
            <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-[#3635F1]"
              style={{ fontFamily: 'var(--jio-font)' }}>
              {label}
            </span>
          )}
          <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
              {subheading}
            </p>
          )}
        </div>

        {/* Banners */}
        <div className={`grid ${isVertical ? 'grid-cols-1 gap-6' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
          {items.map((item, i) => (
            <div key={i} className="flex flex-col gap-4 p-8 bg-white border border-[#E5E7EB] hover:border-[#3635F1] hover:shadow-lg hover:shadow-[#3635F1]/5 transition-all duration-150"
              style={{ borderRadius: 24 }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-[#3635F1] bg-[#EEF0FE] flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-medium mb-2" style={{ fontFamily: 'var(--jio-font)', fontSize: '1.25rem', lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
                  {item.body}
                </p>
              </div>
              {item.cta && (
                <div className="mt-2">
                  <JioButton label={item.cta.label} href={item.cta.href} type={item.cta.type ?? 'secondary'} onClick={item.cta.onClick} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
