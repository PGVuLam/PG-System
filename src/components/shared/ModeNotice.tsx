import { Info } from 'lucide-react';

export function ModeNotice({
  title,
  description,
  compact = false,
}: {
  title: string;
  description: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-lg border border-[var(--pg-border-strong)] bg-[var(--pg-bg-secondary)] ${
        compact ? 'px-3.5 py-2.5 text-xs' : 'px-4 py-3.5 text-sm'
      }`}
    >
      <Info
        className={`mt-0.5 shrink-0 text-[var(--pg-accent-cyan)] ${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'}`}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1 text-[var(--pg-text-secondary)]">
        <strong className="font-medium text-[var(--pg-text-primary)]">{title}: </strong>
        <span>{description}</span>
      </div>
    </div>
  );
}

/**
 * Unboxed typographic metadata separator helper (zero static pills).
 */
export function MetaLine({ items }: { items: Array<string | undefined | false | null> }) {
  const filtered = items.filter((item): item is string => Boolean(item && item.trim()));
  if (filtered.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--pg-text-secondary)]">
      {filtered.map((item, idx) => (
        <span key={`${item}-${idx}`} className="inline-flex items-center gap-2">
          {idx > 0 && (
            <span aria-hidden="true" className="text-[var(--pg-text-muted)]">
              ·
            </span>
          )}
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}
