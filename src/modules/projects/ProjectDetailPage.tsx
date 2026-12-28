import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { EmptyState, Skeleton } from '../../components/ui/States';
import { databaseService } from '../../services/database/databaseService';
import type { Project } from '../../types/models';
import { formatDate } from '../../utils/format';
import {
  labelVisibility,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../utils/labels';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    databaseService
      .getProjectBySlug(slug ?? '', user)
      .then((found) => {
        if (active) {
          setProject(found);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [slug, user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-16 sm:px-8">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-12 w-96" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <EmptyState
          title="Không tìm thấy dự án"
          description="Dự án này không tồn tại hoặc đang ở chế độ riêng tư và yêu cầu xác thực chủ sở hữu."
        />
        <div className="mt-6 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--pg-accent-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách dự án
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--pg-text-secondary)] hover:text-[var(--pg-text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Quay lại Dự án
      </Link>

      <header className="mt-6">
        <MetaLine
          items={[
            PROJECT_CATEGORY_LABELS[project.category],
            PROJECT_STATUS_LABELS[project.status],
            `Hiển thị: ${labelVisibility(project.visibility)}`,
            `Cập nhật ${formatDate(project.updatedAt)}`,
          ]}
        />
        <h1 className="mt-3 text-3xl font-semibold text-[var(--pg-text-primary)] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--pg-text-secondary)]">
          {project.description}
        </p>

        {project.repositoryUrl && (
          <div className="mt-6">
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[var(--pg-border-strong)] bg-[var(--pg-bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--pg-text-primary)] hover:bg-[var(--pg-bg-elevated)]"
            >
              Xem liên kết mã nguồn
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      <div className="mt-8 overflow-hidden rounded-lg border border-[var(--pg-border)]">
        <MediaFrame
          src={project.thumbnail}
          alt={project.title}
          title={project.title}
          className="aspect-[16/9] w-full"
        />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="space-y-4 text-sm leading-relaxed text-[var(--pg-text-secondary)] sm:text-base whitespace-pre-line">
            {project.content}
          </div>

          {project.gallery.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
                Thư viện ảnh dự án
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {project.gallery.map((media) => (
                  <figure
                    key={media.id}
                    className="overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]"
                  >
                    <MediaFrame
                      src={media.url}
                      alt={media.alt}
                      title={media.caption}
                      className="aspect-[4/3] w-full"
                    />
                    <figcaption className="px-4 py-3 text-xs text-[var(--pg-text-secondary)]">
                      {media.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4">
          <Card className="space-y-5 p-6">
            <div>
              <h2 className="text-xs font-medium text-[var(--pg-text-muted)]">Danh mục</h2>
              <p className="mt-1 text-sm text-[var(--pg-text-primary)]">
                {PROJECT_CATEGORY_LABELS[project.category]}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium text-[var(--pg-text-muted)]">Trạng thái</h2>
              <p className="mt-1 text-sm text-[var(--pg-text-primary)]">
                {PROJECT_STATUS_LABELS[project.status]}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium text-[var(--pg-text-muted)]">Công nghệ</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--pg-text-primary)]">
                {project.technologies.join(' · ')}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium text-[var(--pg-text-muted)]">Dấu thời gian</h2>
              <p className="mt-1 font-mono-tabular text-xs text-[var(--pg-text-secondary)]">
                Tạo lúc: {formatDate(project.createdAt)}
              </p>
              <p className="mt-1 font-mono-tabular text-xs text-[var(--pg-text-secondary)]">
                Cập nhật: {formatDate(project.updatedAt)}
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </article>
  );
}
