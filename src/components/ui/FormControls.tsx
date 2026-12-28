import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Search } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, id, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[var(--pg-text-primary)]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`min-h-[40px] w-full rounded-md border bg-[var(--pg-bg-primary)] px-3 py-2 text-sm text-[var(--pg-text-primary)] placeholder:text-[var(--pg-text-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
          error ? 'border-[var(--pg-status-danger)]' : 'border-[var(--pg-border)]'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[var(--pg-status-danger)]">{error}</p>}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, id, className = '', ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[var(--pg-text-primary)]">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`min-h-[112px] w-full rounded-md border bg-[var(--pg-bg-primary)] px-3 py-2 text-sm text-[var(--pg-text-primary)] placeholder:text-[var(--pg-text-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
          error ? 'border-[var(--pg-status-danger)]' : 'border-[var(--pg-border)]'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[var(--pg-status-danger)]">{error}</p>}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export function Select({ label, id, className = '', children, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[var(--pg-text-primary)]">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`min-h-[40px] w-full rounded-md border border-[var(--pg-border)] bg-[var(--pg-bg-primary)] pl-3 pr-8 py-2 text-sm text-[var(--pg-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Tìm kiếm...',
  ariaLabel,
  className = '',
}: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--pg-text-muted)]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="min-h-[40px] w-full rounded-md border border-[var(--pg-border)] bg-[var(--pg-bg-primary)] py-2 pl-9 pr-3 text-sm text-[var(--pg-text-primary)] placeholder:text-[var(--pg-text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
      />
    </div>
  );
}
