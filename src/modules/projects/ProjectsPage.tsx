import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine } from '../../components/shared/ModeNotice';
import { SearchInput, Select } from '../../components/ui/FormControls';
import { EmptyState, ErrorState, SectionHeader, Skeleton } from '../../components/ui/States';
import type { ProjectCategory, ProjectStatus } from '../../types/models';
import { filterProjects } from '../../utils/filters';
import {
  labelProjectCategory,
  labelProjectStatus,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../utils/labels';

const CATEGORY_OPTIONS: Array<ProjectCategory | 'All'> = [
  'All',
  'Robotics',
  'Electronics',
  'Embedded Systems',
  'Software Engineering',
  'Artificial Intelligence',
  'Research',
];

const STATUS_OPTIONS: Array<ProjectStatus | 'All'> = [
  'All',
  'Active',
  'Prototype',
  'Research',
  'Completed',
  'Archived',
];

export function ProjectsPage() {
  const { projects, loading, error, refreshAll } = useData();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All');
  const [status, setStatus] = useState<ProjectStatus | 'All'>('All');

  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [projects],
  );

  const filtered = useMemo(
    () => filterProjects(publicProjects, { query, category, status }),
    [publicProjects, query, category, status],
  );

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <ErrorState message={error} onRetry={() => void refreshAll()} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Danh mục"
        title="Dự án"
        description="Các bản dựng kỹ thuật, hồ sơ phần cứng nhúng và bản thiết kế nghiên cứu kiến trúc. Các bản ghi minh họa được gắn nhãn trong từng trang chi tiết."
      />

      <div className="mt-8 space-y-4">
        <div
          role="tablist"
          aria-label="Lọc dự án theo danh mục"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-1"
        >
          {CATEGORY_OPTIONS.map((opt) => {
            const active = opt === category;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(opt)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
                  active
                    ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                    : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
                }`}
              >
                {labelProjectCategory(opt)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Tìm kiếm dự án, danh mục hoặc công nghệ..."
            ariaLabel="Tìm kiếm dự án"
            className="flex-1"
          />
          <Select
            id="project-status-filter"
            aria-label="Lọc theo trạng thái dự án"
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus | 'All')}
            className="sm:w-52"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {labelProjectStatus(opt)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <p className="mt-5 text-xs text-[var(--pg-text-muted)] tabular-nums">
        Hiển thị {filtered.length} / {publicProjects.length} dự án công khai
      </p>

      {loading ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Không có dự án phù hợp"
            description="Hãy điều chỉnh từ khóa tìm kiếm, danh mục hoặc bộ lọc trạng thái."
            actionLabel="Xóa bộ lọc"
            onAction={() => {
              setQuery('');
              setCategory('All');
              setStatus('All');
            }}
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] transition-colors hover:border-[var(--pg-border-strong)]"
            >
              <MediaFrame
                src={project.thumbnail}
                alt={project.title}
                title={project.title}
                className="aspect-[4/3] w-full"
                imgClassName="object-cover group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <MetaLine
                  items={[
                    PROJECT_CATEGORY_LABELS[project.category],
                    PROJECT_STATUS_LABELS[project.status],
                  ]}
                />
                <h2 className="mt-2.5 text-lg font-semibold text-[var(--pg-text-primary)] group-hover:text-[var(--pg-accent-cyan)] transition-colors">
                  {project.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                  {project.description}
                </p>
                <div className="mt-4 border-t border-[var(--pg-border)] pt-3">
                  <MetaLine items={project.technologies} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
