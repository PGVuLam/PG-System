import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine, ModeNotice } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { ErrorState, SectionHeader, Skeleton } from '../../components/ui/States';
import { APP_CONFIG, SITE_ASSETS } from '../../config/env';
import { formatDate } from '../../utils/format';
import {
  LAB_SECTION_LABELS,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../utils/labels';

const ECOSYSTEM_MODULES = [
  {
    index: '01',
    title: 'Dự án & Danh mục kỹ thuật',
    description:
      'Hồ sơ phần cứng, robot, hệ thống nhúng, phần mềm và nghiên cứu với trang chi tiết động.',
    to: '/projects',
  },
  {
    index: '02',
    title: 'Phòng thí nghiệm nghiên cứu',
    description:
      'Thí nghiệm và ghi chú kỹ thuật được cấu trúc rõ ràng theo điện tử, robot, phần mềm và AI.',
    to: '/lab',
  },
  {
    index: '03',
    title: 'Blog kỹ thuật & Thư viện ảnh',
    description:
      'Bài viết chuyên sâu kết hợp cùng tài liệu hình ảnh chọn lọc và bộ sưu tập dự án.',
    to: '/blog',
  },
  {
    index: '04',
    title: 'Không gian làm việc riêng tư',
    description:
      'Quản trị tri thức có xác thực, bảng điều khiển hệ thống, giao diện trợ lý AI và công cụ quản trị.',
    to: '/workspace',
  },
];

export function HomePage() {
  const { settings, projects, blogPosts, labEntries, loading, error, mode, refreshAll } = useData();

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <ErrorState message={error} onRetry={() => void refreshAll()} />
      </div>
    );
  }

  const featuredProjects = projects.filter((p) => p.visibility === 'public' && p.featured).slice(0, 3);
  const publicPosts = blogPosts.filter((p) => p.visibility === 'public' && p.status === 'Published');
  const publicLabs = labEntries.filter((e) => e.visibility === 'public');

  const recentActivities = [
    ...featuredProjects.slice(0, 2).map((p) => ({
      id: `act-${p.id}`,
      section: 'Dự án',
      title: p.title,
      date: p.updatedAt,
      to: `/projects/${p.slug}`,
    })),
    ...publicPosts.slice(0, 2).map((post) => ({
      id: `act-${post.id}`,
      section: 'Blog',
      title: post.title,
      date: post.updatedAt,
      to: `/blog/${post.slug}`,
    })),
    ...publicLabs.slice(0, 1).map((lab) => ({
      id: `act-${lab.id}`,
      section: LAB_SECTION_LABELS[lab.section] ?? lab.section,
      title: lab.title,
      date: lab.updatedAt,
      to: '/lab',
    })),
  ]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Split Hero Section */}
      <section className="relative border-b border-[var(--pg-border)] pg-subtle-grid">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[var(--pg-accent-cyan)]">
                {APP_CONFIG.subtitle} · {APP_CONFIG.releaseLabel}
              </p>
              <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--pg-text-primary)] sm:text-5xl lg:text-[52px]">
                {settings?.heroHeading ?? APP_CONFIG.philosophy}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--pg-text-secondary)]">
                {settings?.heroSubheading ??
                  'PG System là giao diện nền tảng cho một hệ sinh thái công nghệ cá nhân dài hạn — kết hợp nghiên cứu kỹ thuật, tài liệu hóa, quản trị tri thức và hạ tầng AI cục bộ trong tương lai.'}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--pg-accent-primary)] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[var(--pg-accent-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
                >
                  Khám phá dự án
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/workspace"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--pg-border-strong)] bg-[var(--pg-bg-secondary)] px-5 py-2.5 text-sm font-medium text-[var(--pg-text-primary)] whitespace-nowrap transition-colors hover:bg-[var(--pg-bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
                >
                  Mở không gian làm việc
                </Link>
              </div>
              <p className="mt-6 text-xs text-[var(--pg-text-muted)]">
                Hồ sơ chủ sở hữu: {settings?.ownerName ?? '[Tên chủ sở hữu — Có thể chỉnh sửa]'} ·
                Có thể sửa trong Cài đặt trang
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]">
                <MediaFrame
                  src={SITE_ASSETS.heroEcosystem}
                  alt="Trạm tính toán mô-đun bằng nhôm anodized tối màu trên bàn kỹ thuật tối giản"
                  title="Ý tưởng trạm làm việc PG System"
                  className="aspect-[16/10] h-full w-full"
                  imgClassName="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-border)] sm:grid-cols-4">
            {[
              {
                label: 'Dự án công khai',
                value: String(projects.filter((p) => p.visibility === 'public').length).padStart(
                  2,
                  '0',
                ),
              },
              { label: 'Mục Phòng Lab', value: String(publicLabs.length).padStart(2, '0') },
              { label: 'Bài viết đã xuất bản', value: String(publicPosts.length).padStart(2, '0') },
              {
                label: 'Chế độ dữ liệu',
                value: mode === 'supabase' ? 'Supabase' : 'Minh họa',
              },
            ].map((item) => (
              <div key={item.label} className="bg-[var(--pg-bg-secondary)] px-5 py-4">
                <p className="text-xs text-[var(--pg-text-secondary)]">{item.label}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[var(--pg-text-primary)] tabular-nums">
                  {loading ? '—' : item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {mode === 'demo' && (
        <section className="mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8">
          <ModeNotice
            compact
            title="Chế độ minh họa nền tảng"
            description="Đang hiển thị các bản ghi minh họa có cấu trúc và thông tin hồ sơ mẫu có thể chỉnh sửa. Hãy cấu hình VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY để chuyển sang PostgreSQL với Row Level Security."
          />
        </section>
      )}

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <SectionHeader
          kicker="Danh mục"
          title="Dự án nổi bật"
          description="Một số bản thiết kế kỹ thuật và nghiên cứu chọn lọc minh họa cách PG System tổ chức hồ sơ hệ thống."
          action={
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-primary-hover)]"
            >
              Xem tất cả dự án
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        {loading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] transition-colors hover:border-[var(--pg-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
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
                  <h3 className="mt-2.5 text-lg font-semibold text-[var(--pg-text-primary)] group-hover:text-[var(--pg-accent-cyan)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                    {project.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[var(--pg-border)]">
                    <MetaLine items={project.technologies.slice(0, 3)} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]/50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <SectionHeader
            kicker="Kiến trúc"
            title="Các mô-đun hệ sinh thái"
            description="Mỗi năng lực nằm sau ranh giới dịch vụ rõ ràng để nền tảng có thể mở rộng mà không phải viết lại."
          />

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[var(--pg-border)] bg-[var(--pg-border)] md:grid-cols-2">
            {ECOSYSTEM_MODULES.map((mod) => (
              <Link
                key={mod.index}
                to={mod.to}
                className="group flex flex-col justify-between bg-[var(--pg-bg-secondary)] p-6 transition-colors hover:bg-[var(--pg-bg-elevated)]/70"
              >
                <div>
                  <span className="font-mono-tabular text-xs text-[var(--pg-accent-cyan)]">
                    {mod.index}.
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--pg-text-primary)]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                    {mod.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pg-accent-primary)] group-hover:text-[var(--pg-accent-cyan)]">
                  Mở mô-đun
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold text-[var(--pg-text-primary)]">
              Lĩnh vực quan tâm kỹ thuật
            </h2>
            <p className="mt-2 text-sm text-[var(--pg-text-secondary)]">
              Các hướng nghiên cứu chính định hình lộ trình của PG System. Có thể chỉnh sửa trong Cài
              đặt trang.
            </p>
            <ul className="mt-6 divide-y divide-[var(--pg-border)] border-y border-[var(--pg-border)]">
              {(settings?.technicalInterests ?? []).map((interest) => (
                <li key={interest} className="py-3.5 text-sm text-[var(--pg-text-primary)]">
                  {interest}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-primary-hover)]"
            >
              Xem đầy đủ hồ sơ mẫu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6">
              <div className="flex items-center justify-between border-b border-[var(--pg-border)] pb-4">
                <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
                  Hoạt động gần đây
                </h2>
                <Link
                  to="/blog"
                  className="text-xs font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-primary-hover)]"
                >
                  Tất cả cập nhật
                </Link>
              </div>
              <ul className="divide-y divide-[var(--pg-border)]">
                {recentActivities.map((activity) => (
                  <li key={activity.id}>
                    <Link
                      to={activity.to}
                      className="flex flex-col gap-1 py-4 transition-colors hover:text-[var(--pg-accent-cyan)] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--pg-text-primary)]">
                          {activity.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--pg-text-secondary)]">
                          {activity.section}
                        </p>
                      </div>
                      <span className="font-mono-tabular text-xs text-[var(--pg-text-muted)] shrink-0">
                        {formatDate(activity.date)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
