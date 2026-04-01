import React from 'react';
import type { QuoteProps } from '../types';

export function Quote({ quote, authorName, authorTitle, authorCompany, authorAvatar, companyLogo, background = 'soft' }: QuoteProps) {
  const bgMap: Record<string, string> = {
    white: 'bg-white',
    soft: 'bg-[#F1F3F5]',
    primary: 'bg-[#3635F1]',
  };
  const isDark = background === 'primary';
  const quoteColor = isDark ? '#FFFFFF' : '#131313';
  const metaColor = isDark ? 'rgba(255,255,255,0.7)' : '#4B4F56';
  const nameColor = isDark ? '#FFFFFF' : '#1C1E21';
  const borderColor = isDark ? 'rgba(255,255,255,0.2)' : '#E5E7EB';

  return (
    <section className={`${bgMap[background] ?? 'bg-[#F1F3F5]'} py-20`}>
      <div className="max-w-[1184px] mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Large quote mark */}
          <div className="text-6xl font-serif mb-6 leading-none" style={{ color: isDark ? 'rgba(255,255,255,0.3)' : '#3635F1', opacity: 0.5 }}>
            &ldquo;
          </div>

          <blockquote>
            <p style={{ fontFamily: 'var(--jio-font)', fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', fontWeight: 500, lineHeight: 1.4, letterSpacing: '-0.02em', color: quoteColor }}>
              {quote}
            </p>
          </blockquote>

          <div className={`mt-8 pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 border-t`}
            style={{ borderColor }}>
            {authorAvatar && (
              <img
                src={authorAvatar}
                alt={authorName}
                className="rounded-full object-cover flex-shrink-0"
                style={{ width: 56, height: 56 }}
              />
            )}
            <div className="text-center sm:text-left">
              <p className="font-medium" style={{ fontFamily: 'var(--jio-font)', fontSize: '1rem', color: nameColor }}>
                {authorName}
              </p>
              <p style={{ fontFamily: 'var(--jio-font)', fontSize: '0.875rem', color: metaColor }}>
                {authorTitle}{authorCompany ? `, ${authorCompany}` : ''}
              </p>
            </div>
            {companyLogo && (
              <img
                src={companyLogo}
                alt={authorCompany ?? ''}
                className="h-8 object-contain opacity-70"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
