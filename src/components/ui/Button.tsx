import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--pg-accent-primary)] text-white hover:bg-[var(--pg-accent-primary-hover)] border border-transparent',
  secondary:
    'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)] hover:bg-[var(--pg-bg-hover)] border border-[var(--pg-border)]',
  ghost:
    'bg-transparent text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)] hover:bg-[var(--pg-bg-elevated)] border border-transparent',
  danger:
    'bg-transparent text-[var(--pg-status-danger)] hover:bg-red-500/10 border border-red-500/40',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs min-h-[34px]',
  md: 'px-4 py-2 text-sm min-h-[40px]',
  lg: 'px-5 py-2.5 text-sm min-h-[44px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pg-bg-primary)] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    />
  );
}
