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
import type { BlogPost, PublicationStatus, Visibility } from '../../types/models';
import { slugify } from '../../utils/filters';
import { formatDate, parseCommaList } from '../../utils/format';
import { labelVisibility, PUBLICATION_STATUS_LABELS } from '../../utils/labels';

export function AdminBlogPage() {
  const { blogPosts, saveBlogPost, deleteBlogPost } = useData();
  const { notify } = useToast();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('Kỹ thuật');
  const [tagsRaw, setTagsRaw] = useState('');
  const [status, setStatus] = useState<PublicationStatus>('Draft');
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [content, setContent] = useState('');

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setExcerpt('');
    setCategory('Kỹ thuật');
    setTagsRaw('');
    setStatus('Draft');
    setVisibility('public');
    setContent('');
    setOpen(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditing(post);
    setTitle(post.title);
    setExcerpt(post.excerpt);
    setCategory(post.category);
    setTagsRaw(post.tags.join(', '));
    setStatus(post.status);
    setVisibility(post.visibility);
    setContent(post.content);
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3 || excerpt.trim().length < 5) return;
    await saveBlogPost({
      id: editing?.id,
      title: title.trim(),
      slug: editing?.slug ?? slugify(title),
      excerpt: excerpt.trim(),
      content: content.trim() || excerpt.trim(),
      category: category.trim() || 'Kỹ thuật',
      tags: parseCommaList(tagsRaw),
      coverImage: editing?.coverImage || SITE_ASSETS.heroEcosystem,
      status,
      visibility,
      readTimeMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
    });
    notify(editing ? 'Đã cập nhật bài viết.' : 'Đã tạo bài viết mới.', 'success');
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Quản lý bài viết"
        description="Soạn thảo, xuất bản, chỉnh sửa và kiểm soát quyền hiển thị cho các bài viết kỹ thuật."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm bài viết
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
            {blogPosts.map((post) => (
              <tr key={post.id}>
                <td className="px-5 py-3.5 font-medium text-[var(--pg-text-primary)]">
                  {post.title}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">{post.category}</td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {PUBLICATION_STATUS_LABELS[post.status]}
                </td>
                <td className="px-5 py-3.5 text-[var(--pg-text-secondary)]">
                  {labelVisibility(post.visibility)}
                </td>
                <td className="px-5 py-3.5 font-mono-tabular text-xs text-[var(--pg-text-muted)]">
                  {formatDate(post.updatedAt)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(post)}
                      aria-label={`Chỉnh sửa bài viết "${post.title}"`}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void deleteBlogPost(post.id);
                        notify(`Đã xóa bài viết "${post.title}".`, 'info');
                      }}
                      aria-label={`Xóa bài viết "${post.title}"`}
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
        title={editing ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="blog-title"
            label="Tiêu đề"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            id="blog-excerpt"
            label="Tóm tắt ngắn"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="min-h-[76px]"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              id="blog-cat"
              label="Danh mục"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Select
              id="blog-status"
              label="Trạng thái xuất bản"
              value={status}
              onChange={(e) => setStatus(e.target.value as PublicationStatus)}
            >
              <option value="Draft">Bản nháp</option>
              <option value="Published">Đã xuất bản</option>
            </Select>
            <Select
              id="blog-vis"
              label="Hiển thị"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as Visibility)}
            >
              <option value="public">Công khai</option>
              <option value="private">Riêng tư</option>
            </Select>
          </div>
          <Input
            id="blog-tags"
            label="Thẻ (phân cách bằng dấu phẩy)"
            value={tagsRaw}
            onChange={(e) => setTagsRaw(e.target.value)}
          />
          <Textarea
            id="blog-content"
            label="Nội dung bài viết"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[160px]"
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type="submit">{editing ? 'Lưu thay đổi' : 'Tạo bài viết'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
