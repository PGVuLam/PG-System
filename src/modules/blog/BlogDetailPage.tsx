import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useData } from '../../app/providers/DataProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine } from '../../components/shared/ModeNotice';
import { EmptyState, Skeleton } from '../../components/ui/States';
import { databaseService } from '../../services/database/databaseService';
import type { BlogPost } from '../../types/models';
import { formatDate } from '../../utils/format';
import { PUBLICATION_STATUS_LABELS } from '../../utils/labels';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { blogPosts } = useData();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    databaseService
      .getBlogPostBySlug(slug ?? '', user)
      .then((found) => {
        if (active) setPost(found);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-16 sm:px-8">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <EmptyState
          title="Không tìm thấy bài viết"
          description="Bài viết này không tồn tại hoặc đang ở trạng thái bản nháp."
        />
        <div className="mt-6 text-center">
          <Link to="/blog" className="text-sm font-medium text-[var(--pg-accent-primary)]">
            ← Quay lại Blog
          </Link>
        </div>
      </div>
    );
  }

  const related = blogPosts
    .filter((p) => p.id !== post.id && p.visibility === 'public' && p.status === 'Published')
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Quay lại Blog
      </Link>

      <header className="mt-6">
        <MetaLine
          items={[
            post.category,
            PUBLICATION_STATUS_LABELS[post.status],
            formatDate(post.updatedAt),
            `${post.readTimeMinutes} phút đọc`,
          ]}
        />
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-[var(--pg-text-primary)] sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--pg-text-secondary)]">
          {post.excerpt}
        </p>
      </header>

      <div className="mt-8 overflow-hidden rounded-lg border border-[var(--pg-border)]">
        <MediaFrame
          src={post.coverImage}
          alt={post.title}
          title={post.title}
          className="aspect-[16/9] w-full"
        />
      </div>

      <div className="mt-10 space-y-5 text-base leading-relaxed text-[var(--pg-text-secondary)] whitespace-pre-line">
        {post.content}
      </div>

      <div className="mt-10 border-t border-[var(--pg-border)] pt-6">
        <MetaLine items={['Thẻ', ...post.tags]} />
      </div>

      {related.length > 0 && (
        <section className="mt-14 border-t border-[var(--pg-border)] pt-10">
          <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
            Bài viết liên quan
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-5 transition-colors hover:border-[var(--pg-border-strong)]"
              >
                <MetaLine items={[item.category, `${item.readTimeMinutes} phút đọc`]} />
                <h3 className="mt-2 text-base font-semibold text-[var(--pg-text-primary)]">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
