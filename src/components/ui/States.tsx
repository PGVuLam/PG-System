import type { ReactNode } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import { Button } from './Button';

export function Skeleton({ className = 'h-6 w-full' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-[var(--pg-bg-elevated)] ${className}`}
    />
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] px-6 py-14 text-center">
      <Inbox className="mb-3 h-7 w-7 text-[var(--pg-text-muted)]" aria-hidden="true" />
      <h3 className="text-base font-semibold text-[var(--pg-text-primary)]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[var(--pg-text-secondary)]">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="secondary" size="sm" className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Không thể tải nội dung',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-lg border border-red-500/35 bg-[var(--pg-bg-secondary)] px-6 py-12 text-center"
    >
      <AlertCircle className="mb-3 h-7 w-7 text-[var(--pg-status-danger)]" aria-hidden="true" />
      <h3 className="text-base font-semibold text-[var(--pg-text-primary)]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[var(--pg-text-secondary)]">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary" size="sm" className="mt-5">
          Thử lại
        </Button>
      )}
    </div>
  );
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-1"
    >
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option)}
            className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
              active
                ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function SectionHeader({
  kicker,
  title,
  description,
  action,
}: {
  kicker?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {kicker && (
          <p className="mb-1.5 text-xs font-medium text-[var(--pg-accent-cyan)]">{kicker}</p>
        )}
        <h2 className="text-2xl font-semibold text-[var(--pg-text-primary)] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-[var(--pg-text-secondary)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
