import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { MetaLine, ModeNotice } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { SectionHeader, Skeleton } from '../../components/ui/States';

export function AboutPage() {
  const { settings, loading } = useData();

  if (loading || !settings) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-16 sm:px-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
      <SectionHeader
        kicker="Hồ sơ"
        title="Giới thiệu về chủ sở hữu hệ sinh thái"
        description="Tất cả trường thông tin cá nhân bên dưới đều là nội dung mẫu có thể chỉnh sửa cho đến khi được cập nhật tại Quản trị → Cài đặt trang hoặc trong Supabase."
        action={
          <Link
            to="/admin/settings"
            className="text-sm font-medium text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-primary-hover)]"
          >
            Chỉnh sửa trong Cài đặt trang
          </Link>
        }
      />

      <div className="mt-8">
        <ModeNotice
          compact
          title="Nội dung mẫu có thể chỉnh sửa"
          description="Không có thành tích, bằng cấp, giải thưởng hay thông tin liên hệ cá nhân nào được bịa đặt."
        />
      </div>

      <Card className="mt-8 p-6 sm:p-8">
        <MetaLine items={[settings.ownerTitle, settings.locationPlaceholder]} />
        <h2 className="mt-2 text-2xl font-semibold text-[var(--pg-text-primary)]">
          {settings.ownerName}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--pg-text-secondary)] sm:text-base">
          {settings.bio}
        </p>

        <div className="mt-8 border-t border-[var(--pg-border)] pt-6">
          <h3 className="text-sm font-semibold text-[var(--pg-text-primary)]">Học vấn</h3>
          <p className="mt-2 text-sm text-[var(--pg-text-secondary)]">
            {settings.educationPlaceholder}
          </p>
        </div>
      </Card>

      <section className="mt-14">
        <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
          Kỹ năng & Lĩnh vực công nghệ
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {settings.skillGroups.map((group) => (
            <Card key={group.group} className="p-5">
              <h3 className="text-base font-semibold text-[var(--pg-text-primary)]">
                {group.group}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                {group.items.join(' · ')}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
            Mối quan tâm kỹ thuật
          </h2>
          <ul className="mt-4 divide-y divide-[var(--pg-border)] border-y border-[var(--pg-border)]">
            {settings.technicalInterests.map((interest) => (
              <li key={interest} className="py-3 text-sm text-[var(--pg-text-secondary)]">
                {interest}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
            Mục tiêu tương lai
          </h2>
          <ul className="mt-4 divide-y divide-[var(--pg-border)] border-y border-[var(--pg-border)]">
            {settings.futureGoals.map((goal) => (
              <li key={goal} className="py-3 text-sm text-[var(--pg-text-secondary)]">
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-semibold text-[var(--pg-text-primary)]">
          Dòng thời gian phát triển
        </h2>
        <ol className="mt-6 divide-y divide-[var(--pg-border)] rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)]">
          {settings.timeline.map((item) => (
            <li key={item.id} className="grid gap-3 p-6 sm:grid-cols-12">
              <div className="sm:col-span-3">
                <p className="font-mono-tabular text-xs font-medium text-[var(--pg-accent-cyan)]">
                  {item.period}
                </p>
              </div>
              <div className="sm:col-span-9">
                <h3 className="text-base font-semibold text-[var(--pg-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--pg-text-secondary)]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
