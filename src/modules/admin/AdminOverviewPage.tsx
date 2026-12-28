import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { ModeNotice } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';

export function AdminOverviewPage() {
  const { projects, blogPosts, knowledgeItems, mediaAssets, mode } = useData();

  const sections = [
    {
      title: 'Quản lý dự án',
      count: `${projects.length} bản ghi`,
      description: 'Tạo, chỉnh sửa, xóa và bật/tắt quyền hiển thị công khai hoặc riêng tư cho dự án.',
      to: '/admin/projects',
    },
    {
      title: 'Quản lý bài viết',
      count: `${blogPosts.length} bản ghi`,
      description: 'Quản lý bài viết kỹ thuật, trạng thái xuất bản (Bản nháp / Đã xuất bản) và thẻ.',
      to: '/admin/blog',
    },
    {
      title: 'Quản lý tri thức',
      count: `${knowledgeItems.length} bản ghi`,
      description: 'Kiểm soát phạm vi hiển thị công khai/riêng tư của tài liệu tri thức cá nhân.',
      to: '/admin/knowledge',
    },
    {
      title: 'Quản lý media',
      count: `${mediaAssets.length} tệp`,
      description: 'Kiểm tra tệp hình ảnh tải lên và tổ chức thư viện ảnh gắn với dự án.',
      to: '/admin/media',
    },
    {
      title: 'Cài đặt trang',
      count: 'Hồ sơ & nội dung',
      description: 'Sửa tên chủ sở hữu, tiểu sử, học vấn, liên kết xã hội và nội dung trang chủ.',
      to: '/admin/settings',
    },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Quản lý nội dung"
        description="Bảng quản trị chỉ dành cho chủ sở hữu để kiểm soát nội dung công khai, tài liệu riêng tư và cấu hình hệ sinh thái."
      />

      {mode === 'demo' && (
        <ModeNotice
          compact
          title="Chế độ minh họa"
          description="Cập nhật áp dụng ngay trong phiên này. Kết nối Supabase với luật RLS chủ sở hữu để lưu trữ bền vững."
        />
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.to}
            to={section.to}
            className="group rounded-lg border border-[var(--pg-border)] bg-[var(--pg-bg-secondary)] p-6 transition-colors hover:border-[var(--pg-border-strong)]"
          >
            <p className="font-mono-tabular text-xs text-[var(--pg-accent-cyan)]">
              {section.count}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-[var(--pg-text-primary)]">
              {section.title}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--pg-text-secondary)]">{section.description}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pg-accent-primary)] group-hover:text-[var(--pg-accent-cyan)]">
              Mở trình quản lý
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <Card className="p-5">
        <h3 className="text-sm font-semibold text-[var(--pg-text-primary)]">Ranh giới bảo mật</h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--pg-text-secondary)]">
          Bảo vệ route ở frontend giúp điều hướng rõ ràng, nhưng bảo mật dữ liệu thực sự được thực
          thi bằng PostgreSQL Row Level Security trong database/migrations/0001_initial_schema.sql.
        </p>
      </Card>
    </div>
  );
}
