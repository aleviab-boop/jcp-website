import React from 'react';
import type { MetricsProps, MetricItem } from '../types';
import { JioButton, JioLabel } from '../Foundation';
import { TrendingUp, TrendingDown } from 'lucide-react';

function MetricUnit({ metric, onDark = false }: { metric: MetricItem; onDark?: boolean }) {
  const valueColor = onDark ? 'text-white' : 'text-[#131313]';
  const labelColor = onDark ? 'text-white/80' : 'text-[#4B4F56]';
  const descColor = onDark ? 'text-white/60' : 'text-[#8C919C]';

  return (
    <div className="flex flex-col">
      {metric.icon && (
        <div className={`mb-3 w-10 h-10 rounded-xl flex items-center justify-center ${onDark ? 'bg-white/10 text-white' : 'bg-[#EEF0FE] text-[#3635F1]'}`}>
          {metric.icon}
        </div>
      )}
      <div className="flex items-baseline gap-2">
        <span
          className={`font-semibold ${valueColor}`}
          style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
        >
          {metric.value}
        </span>
        <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0" />
      </div>
      <p className={`mt-1 font-medium text-base ${labelColor}`} style={{ fontFamily: 'var(--jio-font)' }}>
        {metric.label}
      </p>
      {metric.description && (
        <p className={`mt-0.5 text-sm ${descColor}`} style={{ fontFamily: 'var(--jio-font)' }}>
          {metric.description}
        </p>
      )}
    </div>
  );
}

export function Metrics({ label, heading, subheading, metrics, background = 'white', columns = 4 }: MetricsProps) {
  const colMap = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 lg:grid-cols-4' };
  const colClass = colMap[columns] || colMap[4];

  if (background === 'dark' || background === 'primary') {
    const isDark = background === 'dark';
    const bg = isDark ? 'bg-[#131313]' : 'bg-[#3635F1]';
    return (
      <section className={`${bg} py-20`}>
        <div className="max-w-[1184px] mx-auto px-6">
          {(label || heading) && (
            <div className="mb-12 max-w-2xl">
              {label && (
                <span className="inline-block mb-3 text-xs font-semibold tracking-widest uppercase text-white/60" style={{ fontFamily: 'var(--jio-font)' }}>
                  {label}
                </span>
              )}
              {heading && (
                <h2 className="text-white" style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
                  {heading}
                </h2>
              )}
              {subheading && (
                <p className="mt-3 text-white/80" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5 }}>
                  {subheading}
                </p>
              )}
            </div>
          )}
          <div className={`grid grid-cols-1 ${colClass} gap-8`}>
            {metrics.map((m, i) => <MetricUnit key={i} metric={m} onDark />)}
          </div>
        </div>
      </section>
    );
  }

  const bg = background === 'soft' ? 'bg-[#F1F3F5]' : 'bg-white';
  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        {(label || heading) && (
          <div className="mb-12 max-w-2xl">
            {label && <JioLabel label={label} size="small" className="mb-4" />}
            {heading && (
              <h2 style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', fontWeight: 500, lineHeight: 1.2, letterSpacing: '-0.02em', color: '#131313' }}>
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="mt-3 text-[#4B4F56]" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', lineHeight: 1.5 }}>
                {subheading}
              </p>
            )}
          </div>
        )}
        <div className={`grid grid-cols-1 ${colClass} gap-8`}>
          {metrics.map((m, i) => <MetricUnit key={i} metric={m} />)}
        </div>
      </div>
    </section>
  );
}
