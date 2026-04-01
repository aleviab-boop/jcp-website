import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronRight, ChevronLeft, ChevronDown, Search, X } from 'lucide-react';
import type {
  ButtonProps, LabelProps, PointerProps, PaginationProps,
  SearchProps, DropdownProps, InputFieldProps,
} from './types';

// ─── Foundation/Button ───────────────────────────────────────────────────────
export function JioButton({
  type = 'primary', size = 'medium', state = 'default', variant = 'text-only',
  onDarkBg = false, label, href, leftIcon, rightIcon, onClick, className = '',
}: ButtonProps) {
  const sizeMap = {
    small: 'h-8 px-3 text-sm',
    medium: 'h-10 px-4 text-base',
    large: 'h-12 px-6 text-lg',
  };
  const base = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150 cursor-pointer select-none`;
  const primary = onDarkBg
    ? 'bg-white text-[#3635F1] hover:bg-gray-100'
    : 'bg-[#3635F1] text-white hover:bg-[#2A29C0] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#3635F1]/30';
  const secondary = onDarkBg
    ? 'bg-transparent text-white border border-white hover:bg-white/10'
    : 'bg-transparent text-[#3635F1] border border-[#3635F1] hover:bg-[#EEF0FE]';
  const disabled = 'opacity-40 cursor-not-allowed pointer-events-none';
  const styleClass = state === 'disabled' ? disabled : type === 'primary' ? primary : secondary;
  const cls = `${base} ${sizeMap[size]} ${styleClass} ${className}`;

  if (href && state !== 'disabled') {
    return (
      <a href={href} className={cls}>
        {variant !== 'icon-right' && leftIcon && <span className="w-4 h-4 flex-shrink-0">{leftIcon}</span>}
        {variant !== 'icon-only' && <span style={{ fontFamily: 'var(--jio-font)', letterSpacing: 'var(--jio-ls-normal)' }}>{label}</span>}
        {(variant === 'icon-right' || variant === 'icon-only') && rightIcon && <span className="w-4 h-4 flex-shrink-0">{rightIcon}</span>}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} disabled={state === 'disabled'}>
      {variant !== 'icon-right' && leftIcon && <span className="w-4 h-4 flex-shrink-0">{leftIcon}</span>}
      {variant !== 'icon-only' && <span style={{ fontFamily: 'var(--jio-font)', letterSpacing: 'var(--jio-ls-normal)' }}>{label}</span>}
      {(variant === 'icon-right' || variant === 'icon-only') && rightIcon && <span className="w-4 h-4 flex-shrink-0">{rightIcon}</span>}
    </button>
  );
}

// ─── Foundation/Label ────────────────────────────────────────────────────────
export function JioLabel({ size = 'small', onDarkBg = false, label, leftIcon, rightIcon, showLeftIcon, showRightIcon, className = '' }: LabelProps) {
  const textColor = onDarkBg ? 'text-white/80' : 'text-[#3635F1]';
  const bgColor = onDarkBg ? 'bg-white/10 border-white/20' : 'bg-[#EEF0FE] border-[#3635F1]/20';
  const textSize = size === 'large' ? 'text-sm' : 'text-xs';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-medium ${textSize} ${textColor} ${bgColor} ${className}`}
      style={{ fontFamily: 'var(--jio-font)', borderRadius: 'var(--jio-label-radius)' }}
    >
      {showLeftIcon && leftIcon && <span className="w-3.5 h-3.5">{leftIcon}</span>}
      {label}
      {showRightIcon && rightIcon && <span className="w-3.5 h-3.5">{rightIcon}</span>}
    </span>
  );
}

// ─── Foundation/Pointer ──────────────────────────────────────────────────────
export function JioPointer({ type = 'check', pointerText, subtext, showSubtext = false, onDarkBg = false, device = 'desktop' }: PointerProps) {
  const textColor = onDarkBg ? 'text-white' : 'text-[#1C1E21]';
  const subtextColor = onDarkBg ? 'text-white/60' : 'text-[#4B4F56]';
  const iconColor = onDarkBg ? 'text-white' : 'text-[#3635F1]';
  return (
    <div className={`flex items-start gap-3 ${device === 'mobile' ? 'py-2' : 'py-2.5'}`}>
      <span className={`flex-shrink-0 mt-0.5 ${iconColor}`}>
        {type === 'check'
          ? <Check className="w-4 h-4" />
          : <ChevronRight className="w-4 h-4" />}
      </span>
      <div>
        <p className={`font-medium ${device === 'mobile' ? 'text-sm' : 'text-base'} ${textColor}`}
          style={{ fontFamily: 'var(--jio-font)', lineHeight: 'var(--jio-lh-normal)' }}>
          {pointerText}
        </p>
        {showSubtext && subtext && (
          <p className={`text-sm mt-0.5 ${subtextColor}`}
            style={{ fontFamily: 'var(--jio-font)', lineHeight: 'var(--jio-lh-relaxed)' }}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Foundation/Pagination ───────────────────────────────────────────────────
export function JioPagination({ device = 'web', type = 'horizontal', onDarkBg = false, currentPage, totalPages, onPageChange }: PaginationProps) {
  const btnBase = `flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer`;
  const btnSize = device === 'mobile' ? 'w-8 h-8' : 'w-9 h-9';
  const activeColor = onDarkBg ? 'bg-white text-[#3635F1]' : 'bg-[#3635F1] text-white';
  const inactiveColor = onDarkBg ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-[#E7E7FF] text-[#3635F1] hover:bg-[#3635F1]/20';
  const arrowColor = onDarkBg ? 'text-white' : 'text-[#3635F1]';

  if (type === 'vertical') {
    return (
      <div className="flex flex-col items-center gap-1.5">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} type="button" onClick={() => onPageChange(i + 1)}
            className={`w-2 h-2 rounded-full transition-all duration-150 ${i + 1 === currentPage ? 'bg-[#3635F1] scale-125' : 'bg-[#C5C9D2] hover:bg-[#3635F1]/40'}`} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className={`${btnBase} ${btnSize} ${inactiveColor} ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
        disabled={currentPage === 1}>
        <ChevronLeft className="w-4 h-4" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i} type="button" onClick={() => onPageChange(i + 1)}
          className={`${btnBase} ${btnSize} text-sm font-medium ${i + 1 === currentPage ? activeColor : inactiveColor}`}>
          {i + 1}
        </button>
      ))}
      <button type="button" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className={`${btnBase} ${btnSize} ${inactiveColor} ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : ''}`}
        disabled={currentPage === totalPages}>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}

// ─── Foundation/Search ───────────────────────────────────────────────────────
export function JioSearch({ device = 'desktop', state = 'default', placeholder = 'Search…', value = '', onChange }: SearchProps) {
  const [focused, setFocused] = useState(false);
  const isDisabled = state === 'disabled';
  const border = focused ? 'border-[#3635F1] ring-2 ring-[#3635F1]/20' : 'border-[#C5C9D2]';
  return (
    <div className={`relative flex items-center ${device === 'mobile' ? 'w-full' : 'w-72'}`}>
      <Search className="absolute left-3 w-4 h-4 text-[#8C919C] pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={e => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={isDisabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full h-10 pl-9 pr-9 rounded-lg border bg-white text-sm text-[#1C1E21] placeholder-[#8C919C] outline-none transition-all duration-150 ${border} ${isDisabled ? 'opacity-40 cursor-not-allowed bg-[#F1F3F5]' : ''}`}
        style={{ fontFamily: 'var(--jio-font)' }}
      />
      {value && !isDisabled && (
        <button type="button" onClick={() => onChange?.('')} className="absolute right-3 text-[#8C919C] hover:text-[#1C1E21]">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// ─── Foundation/Dropdown ─────────────────────────────────────────────────────
export function JioDropdown({ device = 'desktop', state = 'default', options, placeholder = 'Select…', value, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isDisabled = state === 'disabled';

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={`relative ${device === 'mobile' ? 'w-full' : 'w-64'}`}>
      <button
        type="button"
        onClick={() => !isDisabled && setOpen(o => !o)}
        className={`w-full h-10 px-3 flex items-center justify-between rounded-lg border text-sm transition-all duration-150 ${isDisabled ? 'opacity-40 cursor-not-allowed bg-[#F1F3F5] border-[#C5C9D2]' : open ? 'border-[#3635F1] ring-2 ring-[#3635F1]/20 bg-white' : 'border-[#C5C9D2] bg-white hover:border-[#3635F1]'}`}
        style={{ fontFamily: 'var(--jio-font)', color: value ? '#1C1E21' : '#8C919C' }}
      >
        <span>{value || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-[#8C919C] transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#C5C9D2] rounded-lg shadow-lg z-50 overflow-hidden">
          {options.map(opt => (
            <button key={opt} type="button"
              onClick={() => { onChange?.(opt); setOpen(false); }}
              className={`w-full px-3 py-2.5 text-left text-sm hover:bg-[#EEF0FE] transition-colors duration-100 ${opt === value ? 'text-[#3635F1] font-medium bg-[#EEF0FE]' : 'text-[#1C1E21]'}`}
              style={{ fontFamily: 'var(--jio-font)' }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Foundation/InputField ───────────────────────────────────────────────────
export function JioInputField({ device = 'desktop', type = 'text-field', state = 'default', label, placeholder, errorMessage, value, onChange, name, required }: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  const isDisabled = state === 'disabled';
  const borderMap = {
    default: focused ? 'border-[#3635F1] ring-2 ring-[#3635F1]/20' : 'border-[#C5C9D2]',
    active: 'border-[#3635F1] ring-2 ring-[#3635F1]/20',
    success: 'border-green-500',
    error: 'border-red-500',
    disabled: 'border-[#C5C9D2] opacity-40',
  };
  const border = borderMap[state] || borderMap.default;
  const inputCls = `w-full px-3 rounded-lg border bg-white text-sm text-[#1C1E21] placeholder-[#8C919C] outline-none transition-all duration-150 ${border} ${isDisabled ? 'cursor-not-allowed bg-[#F1F3F5]' : ''}`;

  return (
    <div className={`flex flex-col gap-1.5 ${device === 'mobile' ? 'w-full' : ''}`}>
      {label && (
        <label className="text-sm font-medium text-[#1C1E21]" style={{ fontFamily: 'var(--jio-font)' }}>
          {label}{required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      {type === 'text-area' ? (
        <textarea
          name={name}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={isDisabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={4}
          className={`${inputCls} py-2.5 resize-none`}
          style={{ fontFamily: 'var(--jio-font)' }}
        />
      ) : (
        <input
          type={type === 'contact' ? 'tel' : 'text'}
          name={name}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={isDisabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${inputCls} h-10`}
          style={{ fontFamily: 'var(--jio-font)' }}
        />
      )}
      {state === 'error' && errorMessage && (
        <p className="text-xs text-red-500" style={{ fontFamily: 'var(--jio-font)' }}>{errorMessage}</p>
      )}
    </div>
  );
}
