import { Link } from 'react-router-dom';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';
import { formatDate } from '../../utils/format';
import { KNOWLEDGE_TYPE_LABELS, labelVisibility } from '../../utils/labels';

export function AdminKnowledgePage() {
  const { knowledgeItems, saveKnowledgeItem, deleteKnowledgeItem } = useData();
  const { notify } = useToast();

  const toggleVisibility = async (id: string) => {
    const item = knowledgeItems.find((k) => k.id === id);
    if (!item) return;
    const nextVis = item.visibility === 'private' ? 'public' : 'private';
    await saveKnowledgeItem({ ...item, visibility: nextVis });
    notify(`Đã đổi quyền hiển thị "${item.title}" sang ${labelVisibility(nextVis)}.`, 'success');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Quản lý tri thức"
        description="Kiểm soát phạm vi hiển thị công khai hoặc riêng tư trên toàn bộ kho tri thức cá nhân."
        action={
          <Link
            to="/workspace/knowledge"
            className="inline-flex min-h-[38px] items-center rounded-md bg-[var(--pg-accent-primary)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--pg-accent-primary-hover)]"
          >
            Mở trình soạn thảo tri thức
          </Link>
        }
      />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[var(--pg-border)] text-xs font-medium text-[var(--pg-text-muted)]">
            <tr>
              <th className="px-5 py-3">Tiêu đề</th>
              <th className="px-5 py-3">Loại</th>
              <th className="px-5 py-3">Danh mục</th>
              <th className="px-5 py-3">Hiển thị</th>
              <th className="px-5 py-3">Cập nhật</th>
              <th className="px-5 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--pg-border)]">
            {knowledgeItems.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-3.5 font-medium text-[var(--pg-text-primary)]">
                  {item.title}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {KNOWLEDGE_TYPE_LABELS[item.itemType]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">{item.category}</td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {labelVisibility(item.visibility)}
                </td>
                <td className="px-5 py-3.5 font-mono-tabular text-xs text-[var(--pg-text-muted)]">
                  {formatDate(item.updatedAt)}
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-3 text-xs font-medium whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => void toggleVisibility(item.id)}
                      className="text-[var(--pg-accent-primary)] hover:text-[var(--pg-accent-cyan)]"
                    >
                      {item.visibility === 'private' ? 'Đặt công khai' : 'Đặt riêng tư'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void deleteKnowledgeItem(item.id);
                        notify(`Đã xóa "${item.title}".`, 'info');
                      }}
                      className="text-[var(--pg-status-danger)] hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
