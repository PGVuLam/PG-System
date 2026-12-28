import { useRef, useState, type ChangeEvent } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { useData } from '../../app/providers/DataProvider';
import { useToast } from '../../app/providers/ToastProvider';
import { MediaFrame } from '../../components/shared/MediaFrame';
import { MetaLine, ModeNotice } from '../../components/shared/ModeNotice';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SectionHeader } from '../../components/ui/States';
import { storageService } from '../../services/storage/storageService';
import { formatFileSize } from '../../utils/format';
import { labelVisibility, MEDIA_CATEGORY_LABELS } from '../../utils/labels';

export function AdminMediaPage() {
  const { mediaAssets, addMediaAsset, deleteMediaAsset } = useData();
  const { notify } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);

    try {
      const result = await storageService.uploadImage(file);
      await addMediaAsset({
        title: file.name.replace(/\.[^.]+$/, ''),
        category: 'Projects',
        url: result.url,
        alt: file.name,
        caption:
          result.storageMode === 'supabase'
            ? 'Đã tải lên Supabase Storage'
            : 'Xem trước trong phiên (Chế độ minh họa — kết nối Supabase Storage để lưu lâu dài)',
        visibility: 'public',
        fileSizeKb: result.fileSizeKb,
      });
      notify('Đã kiểm tra và thêm tệp media.', 'success');
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Tải lên thất bại.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Quản trị"
        title="Quản lý media"
        description="Kiểm tra định dạng ảnh và giới hạn dung lượng 5 MB trước khi tải lên Supabase Storage."
        action={
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              onChange={(e) => void handleFileChange(e)}
              className="hidden"
              aria-label="Tải lên tệp hình ảnh"
            />
            <Button onClick={() => fileInputRef.current?.click()} disabled={uploading}>
              <Upload className="h-4 w-4" aria-hidden="true" />
              {uploading ? 'Đang kiểm tra...' : 'Tải ảnh lên'}
            </Button>
          </>
        }
      />

      {!storageService.isConfigured() && (
        <ModeNotice
          compact
          title="Lưu trữ xem trước minh họa"
          description="Tệp tải lên được kiểm tra ở trình duyệt và xem trước trong bộ nhớ. Cấu hình Supabase và bucket pg-system-media để lưu trữ đám mây lâu dài."
        />
      )}

      {uploadError && (
        <div
          role="alert"
          className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {uploadError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mediaAssets.map((asset) => (
          <Card key={asset.id} className="overflow-hidden">
            <MediaFrame
              src={asset.url}
              alt={asset.alt}
              title={asset.title}
              className="aspect-[4/3] w-full"
            />
            <div className="flex items-start justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--pg-text-primary)]">
                  {asset.title}
                </p>
                <div className="mt-1">
                  <MetaLine
                    items={[
                      MEDIA_CATEGORY_LABELS[asset.category],
                      formatFileSize(asset.fileSizeKb),
                      labelVisibility(asset.visibility),
                    ]}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  void deleteMediaAsset(asset.id);
                  notify(`Đã xóa "${asset.title}".`, 'info');
                }}
                aria-label={`Xóa tệp media "${asset.title}"`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--pg-text-secondary)] hover:bg-red-500/10 hover:text-[var(--pg-status-danger)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
