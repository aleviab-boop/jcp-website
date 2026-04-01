import React from 'react';
import type { SelectorTabProps } from '../types';

const JIO_FONT = 'var(--jio-font, "JioType", "Inter", sans-serif)';

/**
 * Assembly/Toggle — Section 2
 * Spec: types = 'default' | 'only-text' | 'only-icon'
 *       device = 'web' | 'mobile'
 *       onDarkBg — inverts colours
 */
export function SelectorTab({
  types = 'default',
  device = 'web',
  onDarkBg = false,
  tabs,
  activeTabId,
  onTabChange,
}: SelectorTabProps) {
  const activeBg = 'var(--jio-color-primary)';
  const activeText = '#FFFFFF';
  const inactiveBg = onDarkBg ? 'rgba(255,255,255,0.08)' : 'var(--jio-color-bg-soft)';
  const inactiveText = onDarkBg ? 'rgba(255,255,255,0.65)' : 'var(--jio-color-body)';
  const pillRadius = device === 'mobile' ? 20 : 24;

  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Section selector"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className="inline-flex items-center gap-2 transition-all duration-150 font-medium"
            style={{
              fontFamily: JIO_FONT,
              fontSize: device === 'mobile' ? '0.8125rem' : '0.875rem',
              padding: device === 'mobile' ? '6px 14px' : '8px 18px',
              borderRadius: pillRadius,
              background: isActive ? activeBg : inactiveBg,
              color: isActive ? activeText : inactiveText,
              border: 'none',
              cursor: 'pointer',
              lineHeight: 1.4,
            }}
          >
            {types !== 'only-text' && tab.icon && (
              <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
                {tab.icon}
              </span>
            )}
            {types !== 'only-icon' && <span>{tab.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
