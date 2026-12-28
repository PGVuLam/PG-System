import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';
import { formatDate } from '../../utils/format';
import {
  labelVisibility,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../utils/labels';

export function WorkspaceProjectsPage() {
  const { projects } = useData();

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Không gian làm việc"
        title="Tổng quan dự án"
        description="Bao gồm cả hồ sơ dự án công khai và riêng tư hiển thị cho chủ sở hữu đã xác thực."
        action={
          <Link
            to="/admin/projects"
            className="inline-flex min-h-[38px] items-center rounded-md bg-[var(--pg-accent-primary)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--pg-accent-primary-hover)]"
          >
            Quản lý trong Quản trị
          </Link>
        }
      />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[var(--pg-border)] text-xs font-medium text-[var(--pg-text-muted)]">
            <tr>
              <th className="px-5 py-3">Dự án</th>
              <th className="px-5 py-3">Danh mục</th>
              <th className="px-5 py-3">Trạng thái</th>
              <th className="px-5 py-3">Hiển thị</th>
              <th className="px-5 py-3 text-right">Cập nhật</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--pg-border)]">
            {projects.map((project) => (
              <tr key={project.id} className="hover:bg-[var(--pg-bg-elevated)]/40">
                <td className="px-5 py-3.5 font-medium text-[var(--pg-text-primary)]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-[var(--pg-accent-cyan)]"
                  >
                    {project.title}
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {PROJECT_CATEGORY_LABELS[project.category]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {PROJECT_STATUS_LABELS[project.status]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {labelVisibility(project.visibility)}
                </td>
                <td className="px-5 py-3.5 text-right font-mono-tabular text-xs text-[var(--pg-text-muted)]">
                  {formatDate(project.updatedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
