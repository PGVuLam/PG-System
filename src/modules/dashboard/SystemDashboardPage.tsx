import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ModeNotice } from '../../components/shared/ModeNotice';
import { Card } from '../../components/ui/Card';
import { FilterTabs, SectionHeader, Skeleton } from '../../components/ui/States';
import { monitoringService } from '../../services/monitoring/monitoringService';
import type { SystemTelemetrySnapshot } from '../../types/models';

const TIME_RANGES = ['1g', '6g', '24g'] as const;

export function SystemDashboardPage() {
  const [rangeLabel, setRangeLabel] = useState<(typeof TIME_RANGES)[number]>('6g');
  const [snapshot, setSnapshot] = useState<SystemTelemetrySnapshot | null>(null);

  useEffect(() => {
    let active = true;
    const rangeKey = rangeLabel === '1g' ? '1h' : rangeLabel === '24g' ? '24h' : '6h';
    monitoringService.getSnapshot(rangeKey).then((data) => {
      if (active) setSnapshot(data);
    });
    return () => {
      active = false;
    };
  }, [rangeLabel]);

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Xem trước hạ tầng"
        title="Bảng điều khiển hệ thống"
        description="Giao diện nền tảng phục vụ giám sát máy chủ tại nhà và suy luận AI cục bộ trong tương lai."
        action={
          <FilterTabs
            options={TIME_RANGES}
            value={rangeLabel}
            onChange={setRangeLabel}
            ariaLabel="Chọn khoảng thời gian dữ liệu"
          />
        }
      />

      <ModeNotice
        title="Chỉ là dữ liệu minh họa"
        description="Toàn bộ chỉ số phần cứng và biểu đồ bên dưới là giá trị giả lập minh họa, KHÔNG phản ánh số liệu CPU, GPU, RAM, ổ cứng hay mạng thực tế. Kết nối VITE_MONITORING_API_ENDPOINT để xem dữ liệu trực tiếp."
      />

      {!snapshot ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Mức dùng CPU (Minh họa)</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {snapshot.cpuPercent}%
              </p>
              <p className="mt-1 text-xs text-[var(--pg-text-muted)]">Mẫu giả lập</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Mức dùng GPU (Minh họa)</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {snapshot.gpuPercent}%
              </p>
              <p className="mt-1 text-xs text-[var(--pg-text-muted)]">Mẫu giả lập</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Bộ nhớ RAM (Minh họa)</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {snapshot.ramUsedGb} / {snapshot.ramTotalGb} GB
              </p>
              <p className="mt-1 text-xs text-[var(--pg-text-muted)]">Phân bổ giả lập</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Lưu trữ (Minh họa)</p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                {snapshot.storageUsedTb} / {snapshot.storageTotalTb} TB
              </p>
              <p className="mt-1 text-xs text-[var(--pg-text-muted)]">Nhóm ổ giả lập</p>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-5">
              <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
                Lịch sử sử dụng tính toán (Minh họa)
              </h2>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={snapshot.history}>
                    <CartesianGrid stroke="#26364c" strokeDasharray="3 3" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#101a2b',
                        border: '1px solid #26364c',
                        borderRadius: '8px',
                        color: '#f1f5f9',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cpu"
                      name="CPU %"
                      stroke="#3989e8"
                      fill="#3989e8"
                      fillOpacity={0.18}
                    />
                    <Area
                      type="monotone"
                      dataKey="gpu"
                      name="GPU %"
                      stroke="#20d5e7"
                      fill="#20d5e7"
                      fillOpacity={0.14}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-5">
              <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
                Lịch sử lưu lượng mạng (Minh họa)
              </h2>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={snapshot.history}>
                    <CartesianGrid stroke="#26364c" strokeDasharray="3 3" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} unit=" Mb" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#101a2b',
                        border: '1px solid #26364c',
                        borderRadius: '8px',
                        color: '#f1f5f9',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="network"
                      name="Mbps (Minh họa)"
                      stroke="#20d5e7"
                      fill="#20d5e7"
                      fillOpacity={0.18}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Mạng (Minh họa)</p>
              <p className="mt-1 font-mono-tabular text-sm text-[var(--pg-text-primary)]">
                Tải xuống {snapshot.networkDownMbps} Mbps · Tải lên {snapshot.networkUpMbps} Mbps
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Trạng thái máy chủ tại nhà</p>
              <p className="mt-1 font-mono text-sm text-[var(--pg-text-primary)]">
                {snapshot.serverStatus}
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs text-[var(--pg-text-secondary)]">Trạng thái dịch vụ AI</p>
              <p className="mt-1 font-mono text-sm text-[var(--pg-text-primary)]">
                {snapshot.aiServiceStatus}
              </p>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
