import { Link } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { useData } from '../../app/providers/DataProvider';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';
import { APP_CONFIG, isAiConfigured, isMonitoringConfigured } from '../../config/env';
import { ROLE_LABELS } from '../../utils/labels';

export function WorkspaceSettingsPage() {
  const { user } = useAuth();
  const { mode } = useData();

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Không gian làm việc"
        title="Cài đặt & Môi trường"
        description="Tổng quan chỉ đọc về phiên đăng nhập hiện tại, adapter backend và trạng thái biến môi trường."
        action={
          <Link
            to="/admin/settings"
            className="inline-flex min-h-[38px] items-center rounded-md border border-[var(--pg-border-strong)] px-4 py-2 text-xs font-medium text-[var(--pg-text-primary)] hover:bg-[var(--pg-bg-elevated)]"
          >
            Sửa hồ sơ trang
          </Link>
        }
      />

      <Card className="p-6">
        <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
          Phiên đang hoạt động
        </h2>
        <dl className="mt-4 divide-y divide-[var(--pg-border)] text-sm">
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Tên hiển thị</dt>
            <dd className="text-[var(--pg-text-primary)]">{user?.displayName}</dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Vai trò</dt>
            <dd className="text-[var(--pg-text-primary)]">
              {user ? ROLE_LABELS[user.role] : '—'}
            </dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Loại phiên</dt>
            <dd className="text-[var(--pg-text-primary)]">
              {user?.isDemoSession
                ? 'Chủ sở hữu minh họa tạm thời (Chỉ lưu trong bộ nhớ)'
                : 'Supabase Auth'}
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="p-6">
        <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
          Adapter dịch vụ
        </h2>
        <dl className="mt-4 divide-y divide-[var(--pg-border)] text-sm">
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Adapter cơ sở dữ liệu</dt>
            <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
              {mode === 'supabase' ? 'supabase' : 'demo (minh họa)'}
            </dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Bucket lưu trữ</dt>
            <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
              {APP_CONFIG.storageBucket}
            </dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Endpoint proxy AI</dt>
            <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
              {isAiConfigured() ? 'Đã cấu hình' : 'Chưa cấu hình (VITE_AI_API_ENDPOINT)'}
            </dd>
          </div>
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-[var(--pg-text-secondary)]">Endpoint giám sát</dt>
            <dd className="font-mono text-xs text-[var(--pg-text-primary)]">
              {isMonitoringConfigured()
                ? 'Đã cấu hình'
                : 'Chưa cấu hình (VITE_MONITORING_API_ENDPOINT)'}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}
