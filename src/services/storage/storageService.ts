import { APP_CONFIG, isSupabaseConfigured } from '../../config/env';
import { validateMediaUpload } from '../../utils/validation';
import { getSupabaseClient } from '../supabase/client';

export interface UploadResult {
  url: string;
  fileSizeKb: number;
  storageMode: 'supabase' | 'demo-preview';
}

export const storageService = {
  isConfigured(): boolean {
    return isSupabaseConfigured();
  },

  async uploadImage(file: File): Promise<UploadResult> {
    const validation = validateMediaUpload(file);
    if (!validation.valid) {
      throw new Error(validation.error ?? 'Tệp hình ảnh không hợp lệ.');
    }

    const client = getSupabaseClient();
    if (!client) {
      const previewUrl = URL.createObjectURL(file);
      return {
        url: previewUrl,
        fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
        storageMode: 'demo-preview',
      };
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `uploads/${Date.now()}-${safeName}`;
    const { error } = await client.storage
      .from(APP_CONFIG.storageBucket)
      .upload(path, file, { cacheControl: '3600', upsert: false });

    if (error) {
      throw new Error(error.message);
    }

    const { data } = client.storage.from(APP_CONFIG.storageBucket).getPublicUrl(path);
    return {
      url: data.publicUrl,
      fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
      storageMode: 'supabase',
    };
  },
};
