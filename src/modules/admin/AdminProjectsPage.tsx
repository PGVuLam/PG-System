import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input, Select, Textarea } from '../../components/ui/FormControls';
import { Modal } from '../../components/ui/Modal';
import { SectionHeader } from '../../components/ui/States';
import { SITE_ASSETS } from '../../config/env';
import type { Project, ProjectCategory, ProjectStatus, Visibility } from '../../types/models';
import { slugify } from '../../utils/filters';
import { formatDate, parseCommaList } from '../../utils/format';
import {
  labelVisibility,
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
} from '../../utils/labels';

export function AdminProjectsPage() {
  const { projects, saveProject, deleteProject } = useData();
  const { notify } = useToast();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Software Engineering');
  const [status, setStatus] = useState<ProjectStatus>('Active');
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [techRaw, setTechRaw] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [content, setContent] = useState('');
  const [featured, setFeatured] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setCategory('Software Engineering');
    setStatus('Active');
    setVisibility('public');
    setTechRaw('');
    setRepoUrl('');
    setContent('');
    setFeatured(false);
    setFormError(null);
    setOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setTitle(p.title);
    setDescription(p.description);
    setCategory(p.category);
    setStatus(p.status);
    setVisibility(p.visibility);
    setTechRaw(p.technologies.join(', '));
    setRepoUrl(p.repositoryUrl);
    setContent(p.content);
    setFeatured(p.featured);
    setFormError(null);
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || description.trim().length < 10) {
      setFormError('Yêu cầu tiêu đề (tối thiểu 3 ký tự) và mô tả (tối thiểu 10 ký tự).');
      return;
    }

    await saveProject({
      id: editing?.id,
      title: title.trim(),
      slug: editing?.slug ?? slugify(title),
      description: description.trim(),
      category,
      technologies: parseCommaList(techRaw),
      status,
      thumbnail: editing?.thumbnail || SITE_ASSETS.gallerySoftwareArch,
      gallery: editing?.gallery ?? [],
      content: content.trim() || description.trim(),
      repositoryUrl: repoUrl.trim(),
      visibility,
      featured,
    });

    notify(editing ? 'Đã cập nhật dự án.' : 'Đã tạo dự án mới.', 'success');
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Quản lý dự án"
        description="Quản lý hồ sơ dự án, quyền hiển thị và các dự án nổi bật trên trang chủ."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm dự án
          </Button>
        }
      />

      <Card className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-[var(--pg-border)] text-xs font-medium text-[var(--pg-text-muted)]">
            <tr>
              <th className="px-5 py-3">Tiêu đề</th>
              <th className="px-5 py-3">Danh mục</th>
              <th className="px-5 py-3">Trạng thái</th>
              <th className="px-5 py-3">Hiển thị</th>
              <th className="px-5 py-3">Cập nhật</th>
              <th className="px-5 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--pg-border)]">
            {projects.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-3.5 font-medium text-[var(--pg-text-primary)]">{p.title}</td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {PROJECT_CATEGORY_LABELS[p.category]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {PROJECT_STATUS_LABELS[p.status]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {labelVisibility(p.visibility)}
                </td>
                <td className="px-5 py-3.5 font-mono-tabular text-xs text-[var(--pg-text-muted)]">
                  {formatDate(p.updatedAt)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      aria-label={`Chỉnh sửa dự án "${p.title}"`}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void deleteProject(p.id);
                        notify(`Đã xóa dự án "${p.title}".`, 'info');
                      }}
                      aria-label={`Xóa dự án "${p.title}"`}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-red-500/10 hover:text-[var(--pg-status-danger)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? 'Chỉnh sửa dự án' : 'Thêm dự án mới'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <p className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {formError}
            </p>
          )}
          <Input
            id="proj-title"
            label="Tiêu đề"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            id="proj-desc"
            label="Mô tả ngắn"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[84px]"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Select
              id="proj-cat"
              label="Danh mục"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            >
              <option value="Robotics">Robot học</option>
              <option value="Electronics">Điện tử</option>
              <option value="Embedded Systems">Hệ thống nhúng</option>
              <option value="Software Engineering">Kỹ thuật phần mềm</option>
              <option value="Artificial Intelligence">Trí tuệ nhân tạo</option>
              <option value="Research">Nghiên cứu</option>
            </Select>
            <Select
              id="proj-status"
              label="Trạng thái"
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            >
              <option value="Active">Đang hoạt động</option>
              <option value="Prototype">Nguyên mẫu</option>
              <option value="Research">Nghiên cứu</option>
              <option value="Completed">Hoàn thành</option>
              <option value="Archived">Lưu trữ</option>
            </Select>
            <Select
              id="proj-vis"
              label="Hiển thị"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as Visibility)}
            >
              <option value="public">Công khai</option>
              <option value="private">Riêng tư</option>
            </Select>
          </div>
          <Input
            id="proj-tech"
            label="Công nghệ (phân cách bằng dấu phẩy)"
            value={techRaw}
            onChange={(e) => setTechRaw(e.target.value)}
          />
          <Input
            id="proj-repo"
            label="Liên kết kho mã nguồn (tùy chọn)"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
          />
          <Textarea
            id="proj-content"
            label="Nội dung chi tiết"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <label className="flex items-center gap-2 text-sm text-[var(--pg-text-secondary)]">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[var(--pg-accent-primary)]"
            />
            Hiển thị nổi bật trên Trang chủ
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type="submit">{editing ? 'Lưu thay đổi' : 'Tạo dự án'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
