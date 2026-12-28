import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine } from '../../components/shared/ModeNotice';
import { EmptyState, SectionHeader, Skeleton } from '../../components/ui/States';
import type { MediaAsset } from '../../types/models';
import { formatDate, formatFileSize } from '../../utils/format';
import { labelMediaCategory, MEDIA_CATEGORY_LABELS } from '../../utils/labels';

const GALLERY_CATEGORIES: Array<MediaAsset['category'] | 'All'> = [
  'All',
  'Projects',
  'Research',
  'Hardware',
  'Interface',
];

export function GalleryPage() {
  const { mediaAssets, loading } = useData();
  const [category, setCategory] = useState<MediaAsset['category'] | 'All'>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const publicAssets = useMemo(
    () => mediaAssets.filter((m) => m.visibility === 'public'),
    [mediaAssets],
  );

  const filtered = useMemo(
    () =>
      category === 'All'
        ? publicAssets
        : publicAssets.filter((asset) => asset.category === category),
    [publicAssets, category],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filtered.length]);

  const activeAsset = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Lưu trữ hình ảnh"
        title="Thư viện ảnh"
        description="Tài liệu hình ảnh chọn lọc về ý tưởng phần cứng, bàn thí nghiệm nghiên cứu và sơ đồ kiến trúc hệ thống."
      />

      <div className="mt-8">
        <div
          role="tablist"
          aria-label="Lọc thư viện ảnh theo danh mục"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-1"
        >
          {GALLERY_CATEGORIES.map((opt) => {
            const active = opt === category;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(opt);
                  setActiveIndex(null);
                }}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
                  active
                    ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                    : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
                }`}
              >
                {labelMediaCategory(opt)}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="aspect-[4/3] w-full" />
          <Skeleton className="aspect-[4/3] w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Chưa có ảnh trong danh mục này"
            description="Hãy chọn danh mục khác để xem tài liệu hình ảnh đã lưu trữ."
            actionLabel="Hiển thị tất cả"
            onAction={() => setCategory('All')}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((asset, index) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Xem trước ${asset.title}`}
              className="group overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] text-left transition-colors hover:border-[var(--pg-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
            >
              <MediaFrame
                src={asset.url}
                alt={asset.alt}
                title={asset.title}
                className="aspect-[4/3] w-full"
                imgClassName="object-cover group-hover:scale-[1.03]"
              />
              <div className="p-4">
                <MetaLine
                  items={[MEDIA_CATEGORY_LABELS[asset.category], formatFileSize(asset.fileSizeKb)]}
                />
                <h2 className="mt-1.5 text-base font-semibold text-[var(--pg-text-primary)]">
                  {asset.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--pg-text-secondary)]">
                  {asset.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {activeAsset && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem trước ${activeAsset.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-[var(--pg-border-strong)] bg-[var(--pg-bg-secondary)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--pg-border)] px-5 py-3.5">
              <div>
                <h3 className="text-base font-semibold text-[var(--pg-text-primary)]">
                  {activeAsset.title}
                </h3>
                <MetaLine
                  items={[
                    MEDIA_CATEGORY_LABELS[activeAsset.category],
                    formatDate(activeAsset.createdAt),
                    `${activeIndex + 1} / ${filtered.length}`,
                  ]}
                />
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Đóng xem trước ảnh"
                className="flex h-10 w-10 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              <MediaFrame
                src={activeAsset.url}
                alt={activeAsset.alt}
                title={activeAsset.title}
                className="aspect-[16/9] max-h-[65vh] w-full bg-black"
                imgClassName="object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Ảnh trước"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-bg-primary)]/85 text-white hover:bg-[var(--pg-bg-elevated)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--pg-border-strong)] bg-[var(--pg-bg-primary)]/85 text-white hover:bg-[var(--pg-bg-elevated)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <p className="px-5 py-4 text-sm text-[var(--pg-text-secondary)]">
              {activeAsset.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
