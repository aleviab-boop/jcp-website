import React from 'react';
import type { ComparisonProps } from '../types';
import { JioButton, JioLabel } from '../Foundation';
import { Check, X } from 'lucide-react';

export function Comparison({ label, heading, subheading, columns, rows, highlightColumn, background = 'white' }: ComparisonProps) {
  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          {label && <JioLabel label={label} size="small" className="mb-4" />}
          <h2
            style={{
              fontFamily: 'var(--jio-font)',
              fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              color: '#131313',
            }}
          >
            {heading}
          </h2>
          {subheading && (
            <p className="mt-3 text-[#4B4F56]" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5 }}>
              {subheading}
            </p>
          )}
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left p-4 bg-[#F8F9FA] border-b border-[#E5E7EB] w-1/3">
                  <span className="text-sm font-semibold text-[#8C919C] uppercase tracking-widest" style={{ fontFamily: 'var(--jio-font)' }}>
                    Features
                  </span>
                </th>
                {columns.map((col, ci) => (
                  <th
                    key={ci}
                    className={`text-center p-4 border-b border-[#E5E7EB] ${ci === highlightColumn ? 'bg-[#3635F1] text-white' : 'bg-[#F8F9FA] text-[#1C1E21]'}`}
                  >
                    <span className="text-sm font-semibold" style={{ fontFamily: 'var(--jio-font)' }}>
                      {col}
                    </span>
                    {ci === highlightColumn && (
                      <div className="mt-1">
                        <span className="text-xs text-white/70 bg-white/20 px-2 py-0.5 rounded-full" style={{ fontFamily: 'var(--jio-font)' }}>
                          Recommended
                        </span>
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}>
                  <td className="p-4 border-b border-[#E5E7EB]">
                    <span className="text-sm text-[#1C1E21]" style={{ fontFamily: 'var(--jio-font)' }}>
                      {row.feature}
                    </span>
                  </td>
                  {row.values.map((val, vi) => (
                    <td
                      key={vi}
                      className={`text-center p-4 border-b border-[#E5E7EB] ${vi === highlightColumn ? 'bg-[#F3F5FF]' : ''}`}
                    >
                      {typeof val === 'boolean' ? (
                        val ? (
                          <Check className="w-5 h-5 text-[#3635F1] mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-[#C5C9D2] mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-[#4B4F56]" style={{ fontFamily: 'var(--jio-font)' }}>
                          {val}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
