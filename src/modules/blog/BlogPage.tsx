import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine } from '../../components/shared/ModeNotice';
import { SearchInput, Select } from '../../components/ui/FormControls';
import { EmptyState, SectionHeader, Skeleton } from '../../components/ui/States';
import { filterBlogPosts } from '../../utils/filters';
import { formatDate } from '../../utils/format';

export function BlogPage() {
  const { blogPosts, loading } = useData();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [tag, setTag] = useState('All');

  const publishedPosts = useMemo(
    () => blogPosts.filter((p) => p.visibility === 'public' && p.status === 'Published'),
    [blogPosts],
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedPosts.map((p) => p.category)))],
    [publishedPosts],
  );

  const tags = useMemo(
    () => ['All', ...Array.from(new Set(publishedPosts.flatMap((p) => p.tags)))],
    [publishedPosts],
  );

  const filtered = useMemo(
    () => filterBlogPosts(publishedPosts, { query, category, tag }),
    [publishedPosts, query, category, tag],
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Bài viết kỹ thuật"
        title="Blog"
        description="Các bài viết chuyên sâu về hệ thống mô-đun, tài liệu hóa phần cứng và kiến trúc tri thức cá nhân."
      />

      <div className="mt-8 space-y-4">
        <div
          role="tablist"
          aria-label="Lọc bài viết theo danh mục"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-1"
        >
          {categories.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)] ${
                  active
                    ? 'bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                    : 'text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]'
                }`}
              >
                {cat === 'All' ? 'Tất cả' : cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Tìm kiếm bài viết hoặc thẻ..."
            ariaLabel="Tìm kiếm bài viết"
            className="flex-1"
          />
          <Select
            id="blog-tag-filter"
            aria-label="Lọc bài viết theo thẻ"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="sm:w-48"
          >
            {tags.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'Tất cả thẻ' : t}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Không tìm thấy bài viết phù hợp"
            description="Hãy điều chỉnh từ khóa, danh mục hoặc bộ lọc thẻ để xem các bài viết đã xuất bản."
            actionLabel="Xóa bộ lọc"
            onAction={() => {
              setQuery('');
              setCategory('All');
              setTag('All');
            }}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] transition-colors hover:border-[var(--pg-border-strong)]"
            >
              <MediaFrame
                src={post.coverImage}
                alt={post.title}
                title={post.title}
                className="aspect-[16/10] w-full"
                imgClassName="object-cover group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-5">
                <MetaLine
                  items={[
                    post.category,
                    formatDate(post.updatedAt),
                    `${post.readTimeMinutes} phút đọc`,
                  ]}
                />
                <h2 className="mt-2.5 text-lg font-semibold leading-snug text-[var(--pg-text-primary)] group-hover:text-[var(--pg-accent-cyan)] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                  {post.excerpt}
                </p>
                <div className="mt-4 border-t border-[var(--pg-border)] pt-3">
                  <MetaLine items={post.tags} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
