import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useData } from '../../app/providers/DataProvider';
import { MetaLine, ModeNotice } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';
import { isAiConfigured, isMonitoringConfigured } from '../../config/env';
import { formatDate } from '../../utils/format';
import { labelVisibility } from '../../utils/labels';

export function WorkspaceOverviewPage() {
  const { user } = useAuth();
  const { projects, knowledgeItems, blogPosts, mediaAssets, mode } = useData();

  const privateKnowledgeCount = knowledgeItems.filter((k) => k.visibility === 'private').length;
  const draftBlogCount = blogPosts.filter((b) => b.status === 'Draft').length;

  return (
    <div className="space-y-8">
      <SectionHeader
        kicker="Không gian riêng tư"
        title={`Xin chào, ${user?.displayName ?? 'Chủ sở hữu'}`}
        description="Trung tâm quản lý tài liệu tri thức, xem lại bản nháp riêng tư và chuẩn bị các tích hợp AI cũng như hạ tầng trong tương lai."
      />

      {mode === 'demo' && (
        <ModeNotice
          compact
          title="Phiên minh họa đang hoạt động"
          description="Thay đổi trong không gian làm việc chỉ lưu trong bộ nhớ phiên này và không bao giờ ghi vào localStorage. Kết nối Supabase để lưu trữ riêng tư bền vững."
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Tổng dự án',
            value: projects.length,
            detail: `${projects.filter((p) => p.visibility === 'private').length} riêng tư`,
          },
          {
            label: 'Mục tri thức',
            value: knowledgeItems.length,
            detail: `${privateKnowledgeCount} riêng tư`,
          },
          {
            label: 'Bài viết Blog',
            value: blogPosts.length,
            detail: `${draftBlogCount} bản nháp`,
          },
          {
            label: 'Tài sản media',
            value: mediaAssets.length,
            detail: 'đã lưu danh mục',
          },
        ].map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-xs text-[var(--pg-text-secondary)]">{stat.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-[var(--pg-text-primary)] tabular-nums">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-[var(--pg-text-muted)]">{stat.detail}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-[var(--pg-text-primary)]">
            Mức độ sẵn sàng tích hợp
          </h2>
          <dl className="mt-4 divide-y divide-[var(--pg-border)] text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--pg-text-secondary)]">PostgreSQL & Auth (Supabase)</dt>
              <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
                {mode === 'supabase' ? 'Đã kết nối' : 'Chế độ minh họa'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--pg-text-secondary)]">Proxy Trợ lý AI</dt>
              <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
                {isAiConfigured() ? 'Đã cấu hình' : 'Chưa cấu hình'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-[var(--pg-text-secondary)]">API giám sát hệ thống</dt>
              <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
                {isMonitoringConfigured() ? 'Đã cấu hình' : 'Dữ liệu minh họa'}
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[var(--pg-text-primary)]">
              Mục tri thức gần đây
            </h2>
            <Link
              to="/workspace/knowledge"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--pg-accent-primary)]"
            >
              Quản lý <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-[var(--pg-border)]">
            {knowledgeItems.slice(0, 4).map((item) => (
              <li key={item.id} className="py-3">
                <p className="text-sm font-medium text-[var(--pg-text-primary)]">{item.title}</p>
                <div className="mt-1">
                  <MetaLine
                    items={[
                      item.category,
                      labelVisibility(item.visibility),
                      formatDate(item.updatedAt),
                    ]}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
