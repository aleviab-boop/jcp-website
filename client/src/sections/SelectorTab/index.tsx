import React, { useState } from 'react';
import type { SelectorTabProps } from '../types';
import { JioButton, JioPointer } from '../Foundation';

export function SelectorTab({ label, heading, subheading, tabs, background = 'white', cta }: SelectorTabProps) {
  const [active, setActive] = useState(0);
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  const current = tabs[active];

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="mb-10 max-w-2xl">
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

        {/* Tab pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 border ${
                i === active
                  ? 'bg-[#3635F1] text-white border-[#3635F1]'
                  : 'bg-white text-[#4B4F56] border-[#C5C9D2] hover:border-[#3635F1] hover:text-[#3635F1]'
              }`}
              style={{ fontFamily: 'var(--jio-font)' }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        {current && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 style={{ fontFamily: 'var(--jio-font)', fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
                {current.heading}
              </h3>
              <p className="mt-4" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5, color: '#4B4F56' }}>
                {current.body}
              </p>
              {current.pointers && current.pointers.length > 0 && (
                <div className="mt-6 space-y-1">
                  {current.pointers.map((p, j) => (
                    <JioPointer key={j} pointerText={p} type="check" />
                  ))}
                </div>
              )}
            </div>
            {current.image && (
              <div className="rounded-3xl overflow-hidden" style={{ borderRadius: 24 }}>
                <img
                  src={current.image}
                  alt={current.imageAlt ?? current.heading}
                  className="w-full h-auto block"
                />
              </div>
            )}
          </div>
        )}

        {cta && (
          <div className="mt-10 flex justify-center">
            <JioButton label={cta.label} href={cta.href} type={cta.type ?? 'primary'} onClick={cta.onClick} />
          </div>
        )}
      </div>
    </section>
  );
}
