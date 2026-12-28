import { useMemo, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { MetaLine, ModeNotice } from '../../components/shared/ModeNotice';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input, SearchInput, Select, Textarea } from '../../components/ui/FormControls';
import { Modal } from '../../components/ui/Modal';
import { EmptyState, FilterTabs, SectionHeader } from '../../components/ui/States';
import type { KnowledgeItem, Visibility } from '../../types/models';
import { filterKnowledgeItems } from '../../utils/filters';
import { formatDate, parseCommaList } from '../../utils/format';
import { KNOWLEDGE_TYPE_LABELS, labelVisibility } from '../../utils/labels';
import { validateKnowledgeInput } from '../../utils/validation';

const VISIBILITY_OPTIONS = ['Tất cả', 'Riêng tư', 'Công khai'] as const;

export function KnowledgeBasePage() {
  const { knowledgeItems, saveKnowledgeItem, deleteKnowledgeItem, mode } = useData();
  const { notify } = useToast();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [visibilityFilter, setVisibilityFilter] =
    useState<(typeof VISIBILITY_OPTIONS)[number]>('Tất cả');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [itemType, setItemType] = useState<KnowledgeItem['itemType']>('Note');
  const [itemCategory, setItemCategory] = useState('Kiến trúc');
  const [tagsRaw, setTagsRaw] = useState('');
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState<Visibility>('private');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(knowledgeItems.map((item) => item.category)))],
    [knowledgeItems],
  );

  const filtered = useMemo(
    () =>
      filterKnowledgeItems(knowledgeItems, {
        query,
        category,
        visibility:
          visibilityFilter === 'Tất cả'
            ? 'All'
            : visibilityFilter === 'Riêng tư'
              ? 'private'
              : 'public',
      }),
    [knowledgeItems, query, category, visibilityFilter],
  );

  const openCreate = () => {
    setEditingId(undefined);
    setTitle('');
    setItemType('Note');
    setItemCategory('Kiến trúc');
    setTagsRaw('');
    setContent('');
    setVisibility('private');
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (item: KnowledgeItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setItemType(item.itemType);
    setItemCategory(item.category);
    setTagsRaw(item.tags.join(', '));
    setContent(item.content);
    setVisibility(item.visibility);
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateKnowledgeInput({ title, category: itemCategory, content });
    setErrors(validation.errors);
    if (!validation.valid) return;

    await saveKnowledgeItem({
      id: editingId,
      title: title.trim(),
      itemType,
      category: itemCategory.trim(),
      tags: parseCommaList(tagsRaw),
      content: content.trim(),
      visibility,
    });
    notify(editingId ? 'Đã cập nhật mục tri thức.' : 'Đã tạo mục tri thức mới.', 'success');
    setModalOpen(false);
  };

  const handleDelete = async (item: KnowledgeItem) => {
    await deleteKnowledgeItem(item.id);
    notify(`Đã xóa "${item.title}".`, 'info');
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị tri thức cá nhân"
        title="Kho tri thức"
        description="Ghi chú, đặc tả và tài liệu có cấu trúc được phân quyền công khai hoặc riêng tư. Sẵn sàng cho lập chỉ mục vector và truy xuất trong tương lai."
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm mục mới
          </Button>
        }
      />

      {mode === 'demo' && (
        <ModeNotice
          compact
          title="Lưu tạm trong bộ nhớ (Minh họa)"
          description="Các mục tạo mới hoặc chỉnh sửa chỉ tồn tại trong phiên làm việc này. Tài liệu riêng tư không bao giờ lộ ra trang công khai hoặc ghi vào localStorage."
        />
      )}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs
          options={VISIBILITY_OPTIONS}
          value={visibilityFilter}
          onChange={setVisibilityFilter}
          ariaLabel="Lọc mục tri thức theo quyền hiển thị"
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Tìm ghi chú hoặc thẻ..."
            ariaLabel="Tìm kiếm kho tri thức"
            className="sm:w-72"
          />
          <Select
            id="kb-category-filter"
            aria-label="Lọc mục tri thức theo danh mục"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="sm:w-48"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'Tất cả danh mục' : cat}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <p className="text-xs text-[var(--pg-text-muted)] tabular-nums">
        Hiển thị {filtered.length} / {knowledgeItems.length} mục
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          title="Không có mục tri thức phù hợp"
          description="Hãy tạo ghi chú mới hoặc xóa các bộ lọc hiện tại."
          actionLabel="Thêm mục mới"
          onAction={openCreate}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <MetaLine
                    items={[
                      KNOWLEDGE_TYPE_LABELS[item.itemType],
                      item.category,
                      `Hiển thị: ${labelVisibility(item.visibility)}`,
                    ]}
                  />
                  <h2 className="mt-2 text-base font-semibold text-[var(--pg-text-primary)]">
                    {item.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    aria-label={`Chỉnh sửa "${item.title}"`}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-[var(--pg-bg-elevated)] hover:text-[var(--pg-text-primary)]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(item)}
                    aria-label={`Xóa "${item.title}"`}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-red-500/10 hover:text-[var(--pg-status-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--pg-text-secondary)] whitespace-pre-line">
                {item.content}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--pg-border)] pt-3 text-xs text-[var(--pg-text-muted)]">
                <span>{item.tags.length > 0 ? item.tags.join(', ') : 'Chưa có thẻ'}</span>
                <span className="font-mono-tabular shrink-0">{formatDate(item.updatedAt)}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Card className="p-5">
        <h3 className="text-sm font-semibold text-[var(--pg-text-primary)]">
          Các tính năng dự kiến trong tương lai (Chưa triển khai ở v1.0)
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--pg-text-secondary)]">
          Tìm kiếm ngữ nghĩa · Lập chỉ mục cơ sở dữ liệu vector · Retrieval-Augmented Generation
          (RAG) · Tóm tắt tài liệu tự động · Đồ thị tri thức hai chiều.
        </p>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Chỉnh sửa mục tri thức' : 'Thêm mục tri thức mới'}
      >
        <form onSubmit={handleSave} noValidate className="space-y-4">
          <Input
            id="kb-title"
            label="Tiêu đề"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
            placeholder="Tiêu đề tài liệu hoặc ghi chú"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <Select
              id="kb-type"
              label="Loại"
              value={itemType}
              onChange={(e) => setItemType(e.target.value as KnowledgeItem['itemType'])}
            >
              <option value="Note">Ghi chú</option>
              <option value="Document">Tài liệu</option>
              <option value="Reference">Tham khảo</option>
              <option value="Specification">Đặc tả</option>
            </Select>
            <Input
              id="kb-category"
              label="Danh mục"
              value={itemCategory}
              onChange={(e) => setItemCategory(e.target.value)}
              error={errors.category}
            />
            <Select
              id="kb-visibility"
              label="Quyền hiển thị"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as Visibility)}
            >
              <option value="private">Riêng tư</option>
              <option value="public">Công khai</option>
            </Select>
          </div>
          <Input
            id="kb-tags"
            label="Thẻ (phân cách bằng dấu phẩy)"
            value={tagsRaw}
            onChange={(e) => setTagsRaw(e.target.value)}
            placeholder="kien-truc, bao-mat, supabase"
          />
          <Textarea
            id="kb-content"
            label="Nội dung"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            error={errors.content}
            className="min-h-[160px]"
            placeholder="Viết ghi chú hoặc đặc tả kỹ thuật có cấu trúc..."
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit">{editingId ? 'Lưu thay đổi' : 'Tạo mục'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
