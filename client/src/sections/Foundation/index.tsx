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
    ? 'bg-white text-[var(--jio-color-primary)] hover:bg-gray-100'
    : 'bg-[var(--jio-color-primary)] text-white hover:bg-[var(--jio-color-primary-dark)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--jio-color-primary)]/30';
  const secondary = onDarkBg
    ? 'bg-transparent text-white border border-white hover:bg-white/10'
    : 'bg-transparent text-[var(--jio-color-primary)] border border-[var(--jio-color-primary)] hover:bg-[var(--jio-color-primary-pale)]';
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
  const textColor = onDarkBg ? 'text-white/80' : 'text-[var(--jio-color-primary)]';
  const bgColor = onDarkBg ? 'bg-white/10 border-white/20' : 'bg-[var(--jio-color-primary-pale)] border-[var(--jio-color-primary)]/20';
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
  const textColor = onDarkBg ? 'text-white' : 'text-[var(--jio-color-subheading)]';
  const subtextColor = onDarkBg ? 'text-white/60' : 'text-[var(--jio-color-body)]';
  const iconColor = onDarkBg ? 'text-white' : 'text-[var(--jio-color-primary)]';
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
  const activeColor = onDarkBg ? 'bg-white text-[var(--jio-color-primary)]' : 'bg-[var(--jio-color-primary)] text-white';
  const inactiveColor = onDarkBg ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-[#E7E7FF] text-[var(--jio-color-primary)] hover:bg-[var(--jio-color-primary)]/20';
  const arrowColor = onDarkBg ? 'text-white' : 'text-[var(--jio-color-primary)]';

  if (type === 'vertical') {
    return (
      <div className="flex flex-col items-center gap-1.5">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} type="button" onClick={() => onPageChange(i + 1)}
            className={`w-2 h-2 rounded-full transition-all duration-150 ${i + 1 === currentPage ? 'bg-[var(--jio-color-primary)] scale-125' : 'bg-[#C5C9D2] hover:bg-[var(--jio-color-primary)]/40'}`} />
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
  const border = focused ? 'border-[var(--jio-color-primary)] ring-2 ring-[var(--jio-color-primary)]/20' : 'border-[var(--jio-color-border-medium)]';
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
        className={`w-full h-10 pl-9 pr-9 rounded-lg border bg-white text-sm text-[var(--jio-color-subheading)] placeholder-[#8C919C] outline-none transition-all duration-150 ${border} ${isDisabled ? 'opacity-40 cursor-not-allowed bg-[var(--jio-color-bg-soft)]' : ''}`}
        style={{ fontFamily: 'var(--jio-font)' }}
      />
      {value && !isDisabled && (
        <button type="button" onClick={() => onChange?.('')} className="absolute right-3 text-[#8C919C] hover:text-[var(--jio-color-subheading)]">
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
        className={`w-full h-10 px-3 flex items-center justify-between rounded-lg border text-sm transition-all duration-150 ${isDisabled ? 'opacity-40 cursor-not-allowed bg-[var(--jio-color-bg-soft)] border-[var(--jio-color-border-medium)]' : open ? 'border-[var(--jio-color-primary)] ring-2 ring-[var(--jio-color-primary)]/20 bg-white' : 'border-[var(--jio-color-border-medium)] bg-white hover:border-[var(--jio-color-primary)]'}`}
        style={{ fontFamily: 'var(--jio-font)', color: value ? '#1C1E21' : '#8C919C' }}
      >
        <span>{value || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-[#8C919C] transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[var(--jio-color-border-medium)] rounded-lg shadow-lg z-50 overflow-hidden">
          {options.map(opt => (
            <button key={opt} type="button"
              onClick={() => { onChange?.(opt); setOpen(false); }}
              className={`w-full px-3 py-2.5 text-left text-sm hover:bg-[var(--jio-color-primary-pale)] transition-colors duration-100 ${opt === value ? 'text-[var(--jio-color-primary)] font-medium bg-[var(--jio-color-primary-pale)]' : 'text-[var(--jio-color-subheading)]'}`}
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
    default: focused ? 'border-[var(--jio-color-primary)] ring-2 ring-[var(--jio-color-primary)]/20' : 'border-[var(--jio-color-border-medium)]',
    active: 'border-[var(--jio-color-primary)] ring-2 ring-[var(--jio-color-primary)]/20',
    success: 'border-green-500',
    error: 'border-red-500',
    disabled: 'border-[var(--jio-color-border-medium)] opacity-40',
  };
  const border = borderMap[state] || borderMap.default;
  const inputCls = `w-full px-3 rounded-lg border bg-white text-sm text-[var(--jio-color-subheading)] placeholder-[#8C919C] outline-none transition-all duration-150 ${border} ${isDisabled ? 'cursor-not-allowed bg-[var(--jio-color-bg-soft)]' : ''}`;

  return (
    <div className={`flex flex-col gap-1.5 ${device === 'mobile' ? 'w-full' : ''}`}>
      {label && (
        <label className="text-sm font-medium text-[var(--jio-color-subheading)]" style={{ fontFamily: 'var(--jio-font)' }}>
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
