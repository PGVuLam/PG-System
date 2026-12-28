import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { MetaLine } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { SearchInput } from '../../components/ui/FormControls';
import { Modal } from '../../components/ui/Modal';
import { EmptyState, SectionHeader, Skeleton } from '../../components/ui/States';
import type { LabEntry, LabSection } from '../../types/models';
import { filterLabEntries } from '../../utils/filters';
import { formatDate } from '../../utils/format';
import { LAB_ENTRY_TYPE_LABELS, LAB_SECTION_LABELS, labelLabSection } from '../../utils/labels';

const LAB_SECTIONS: Array<LabSection | 'All'> = [
  'All',
  'Electronics Lab',
  'Robotics Lab',
  'Software Lab',
  'AI Lab',
  'Hardware Lab',
  'Research Lab',
];

export function LabPage() {
  const { labEntries, loading } = useData();
  const [section, setSection] = useState<LabSection | 'All'>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<LabEntry | null>(null);

  const publicEntries = useMemo(
    () => labEntries.filter((e) => e.visibility === 'public'),
    [labEntries],
  );

  const filtered = useMemo(
    () => filterLabEntries(publicEntries, { query, section }),
    [publicEntries, query, section],
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Nghiên cứu & Thử nghiệm"
        title="Phòng thí nghiệm kỹ thuật"
        description="Sổ tay tài liệu có cấu trúc được chia theo các phân khu Điện tử, Robot, Phần mềm, AI, Phần cứng và Nghiên cứu."
      />

      <div className="mt-8 space-y-4">
        <div
          role="tablist"
          aria-label="Lọc mục Lab theo phân khu"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-1"
        >
          {LAB_SECTIONS.map((opt) => {
            const active = opt === section;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(opt)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
                  active
                    ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                    : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
                }`}
              >
                {labelLabSection(opt)}
              </button>
            );
          })}
        </div>

        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Tìm kiếm thử nghiệm, quy trình và ghi chú..."
          ariaLabel="Tìm kiếm mục phòng Lab"
          className="max-w-md"
        />
      </div>

      {loading ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Không tìm thấy mục nào trong phòng Lab"
            description="Hãy chọn phân khu khác hoặc xóa từ khóa tìm kiếm."
            actionLabel="Đặt lại bộ lọc"
            onAction={() => {
              setSection('All');
              setQuery('');
            }}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <Card key={entry.id} className="flex flex-col p-6">
              <MetaLine
                items={[LAB_SECTION_LABELS[entry.section], LAB_ENTRY_TYPE_LABELS[entry.entryType]]}
              />
              <h2 className="mt-3 text-lg font-semibold text-[var(--pg-text-primary)]">
                {entry.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                {entry.summary}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--pg-border)] pt-4">
                <span className="font-mono-tabular text-xs text-[var(--pg-text-muted)]">
                  {formatDate(entry.updatedAt)}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(entry)}
                  className="text-sm font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-cyan)]"
                >
                  Mở ghi chú
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? 'Ghi chú phòng Lab'}
      >
        {selected && (
          <div className="space-y-5">
            <MetaLine
              items={[
                LAB_SECTION_LABELS[selected.section],
                LAB_ENTRY_TYPE_LABELS[selected.entryType],
                `Cập nhật ${formatDate(selected.updatedAt)}`,
              ]}
            />
            <p className="text-sm leading-relaxed text-[var(--pg-text-primary)]">
              {selected.summary}
            </p>
            <div className="border-t border-[var(--pg-border)] pt-5 text-sm leading-relaxed text-[var(--pg-text-secondary)] whitespace-pre-line">
              {selected.content}
            </div>
            {selected.relatedProjectSlug && (
              <div className="border-t border-[var(--pg-border)] pt-4">
                <Link
                  to={`/projects/${selected.relatedProjectSlug}`}
                  onClick={() => setSelected(null)}
                  className="text-sm font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-cyan)]"
                >
                  Xem dự án liên quan →
                </Link>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
