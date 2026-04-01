import type { ReactNode } from 'react';

// ─── Foundation/Button ───────────────────────────────────────────────────────
export interface ButtonProps {
  type?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'hover' | 'disabled' | 'active';
  variant?: 'text-only' | 'icon-left' | 'icon-right' | 'icon-only';
  onDarkBg?: boolean;
  label: string;
  href?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

// ─── Foundation/Label ────────────────────────────────────────────────────────
export interface LabelProps {
  size?: 'small' | 'large';
  onDarkBg?: boolean;
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  label: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

// ─── Foundation/Pointer ──────────────────────────────────────────────────────
export interface PointerProps {
  type?: 'pointer' | 'check';
  showLeftIcon?: boolean;
  showRightIcon?: boolean;
  showSubtext?: boolean;
  pointerText: string;
  subtext?: string;
  onDarkBg?: boolean;
  device?: 'desktop' | 'mobile';
}

// ─── Foundation/Pagination ───────────────────────────────────────────────────
export interface PaginationProps {
  device?: 'web' | 'mobile';
  type?: 'horizontal' | 'vertical';
  onDarkBg?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// ─── Foundation/Search ───────────────────────────────────────────────────────
export interface SearchProps {
  device?: 'desktop' | 'mobile';
  state?: 'default' | 'open' | 'disabled';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

// ─── Foundation/Dropdown ─────────────────────────────────────────────────────
export interface DropdownProps {
  device?: 'desktop' | 'mobile';
  state?: 'default' | 'open' | 'disabled';
  options: string[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

// ─── Foundation/InputField ───────────────────────────────────────────────────
export interface InputFieldProps {
  device?: 'desktop' | 'mobile';
  type?: 'text-field' | 'contact' | 'text-area';
  state?: 'default' | 'active' | 'success' | 'error' | 'disabled';
  label?: string;
  placeholder?: string;
  errorMessage?: string;
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
}
