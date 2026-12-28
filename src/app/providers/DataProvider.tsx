import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { databaseService, dataSourceMode } from '../../services/database/databaseService';
import type {
  BlogPost,
  KnowledgeItem,
  LabEntry,
  MediaAsset,
  Project,
  SiteSettings,
} from '../../types/models';
import { useAuth } from './AuthProvider';

interface DataContextValue {
  mode: 'demo' | 'supabase';
  loading: boolean;
  error: string | null;
  settings: SiteSettings | null;
  projects: Project[];
  labEntries: LabEntry[];
  blogPosts: BlogPost[];
  knowledgeItems: KnowledgeItem[];
  mediaAssets: MediaAsset[];
  refreshAll: () => Promise<void>;
  updateSettings: (patch: Partial<SiteSettings>) => Promise<SiteSettings>;
  saveProject: (
    input: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  ) => Promise<Project>;
  deleteProject: (id: string) => Promise<void>;
  saveBlogPost: (
    input: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  ) => Promise<BlogPost>;
  deleteBlogPost: (id: string) => Promise<void>;
  saveKnowledgeItem: (
    input: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
  ) => Promise<KnowledgeItem>;
  deleteKnowledgeItem: (id: string) => Promise<void>;
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'createdAt'>) => Promise<MediaAsset>;
  deleteMediaAsset: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

function formatDatabaseError(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err ?? '');
  if (/could not find the table|schema cache|relation .* does not exist/i.test(message)) {
    return 'Cơ sở dữ liệu Supabase đã kết nối nhưng chưa có các bảng PG System. Vui lòng chạy tệp database/migrations/0001_initial_schema.sql (và tùy chọn 0001_seed.sql) trong Supabase SQL Editor rồi thử lại.';
  }
  if (/invalid path specified in request url/i.test(message)) {
    return 'Địa chỉ VITE_SUPABASE_URL không hợp lệ. Vui lòng dùng URL gốc dự án (dạng https://<ma-du-an>.supabase.co, không kèm /rest/v1).';
  }
  return message || 'Không thể tải dữ liệu hệ sinh thái.';
}

export function DataProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [labEntries, setLabEntries] = useState<LabEntry[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [knowledgeItems, setKnowledgeItems] = useState<KnowledgeItem[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        nextSettings,
        nextProjects,
        nextLabEntries,
        nextBlogPosts,
        nextKnowledgeItems,
        nextMediaAssets,
      ] = await Promise.all([
        databaseService.getSiteSettings(),
        databaseService.listProjects(user),
        databaseService.listLabEntries(user),
        databaseService.listBlogPosts(user),
        databaseService.listKnowledgeItems(user),
        databaseService.listMediaAssets(user),
      ]);
      setSettings(nextSettings);
      setProjects(nextProjects);
      setLabEntries(nextLabEntries);
      setBlogPosts(nextBlogPosts);
      setKnowledgeItems(nextKnowledgeItems);
      setMediaAssets(nextMediaAssets);
    } catch (err) {
      setError(formatDatabaseError(err));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!authLoading) {
      void refreshAll();
    }
  }, [authLoading, refreshAll]);

  const updateSettings = useCallback(
    async (patch: Partial<SiteSettings>) => {
      const updated = await databaseService.updateSiteSettings(patch, user);
      setSettings(updated);
      return updated;
    },
    [user],
  );

  const saveProject = useCallback(
    async (input: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
      const saved = await databaseService.saveProject(input, user);
      setProjects(await databaseService.listProjects(user));
      return saved;
    },
    [user],
  );

  const deleteProject = useCallback(
    async (id: string) => {
      await databaseService.deleteProject(id, user);
      setProjects(await databaseService.listProjects(user));
    },
    [user],
  );

  const saveBlogPost = useCallback(
    async (input: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
      const saved = await databaseService.saveBlogPost(input, user);
      setBlogPosts(await databaseService.listBlogPosts(user));
      return saved;
    },
    [user],
  );

  const deleteBlogPost = useCallback(
    async (id: string) => {
      await databaseService.deleteBlogPost(id, user);
      setBlogPosts(await databaseService.listBlogPosts(user));
    },
    [user],
  );

  const saveKnowledgeItem = useCallback(
    async (input: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
      const saved = await databaseService.saveKnowledgeItem(input, user);
      setKnowledgeItems(await databaseService.listKnowledgeItems(user));
      return saved;
    },
    [user],
  );

  const deleteKnowledgeItem = useCallback(
    async (id: string) => {
      await databaseService.deleteKnowledgeItem(id, user);
      setKnowledgeItems(await databaseService.listKnowledgeItems(user));
    },
    [user],
  );

  const addMediaAsset = useCallback(
    async (asset: Omit<MediaAsset, 'id' | 'createdAt'>) => {
      const created = await databaseService.addMediaAsset(asset, user);
      setMediaAssets(await databaseService.listMediaAssets(user));
      return created;
    },
    [user],
  );

  const deleteMediaAsset = useCallback(
    async (id: string) => {
      await databaseService.deleteMediaAsset(id, user);
      setMediaAssets(await databaseService.listMediaAssets(user));
    },
    [user],
  );

  return (
    <DataContext.Provider
      value={{
        mode: dataSourceMode,
        loading,
        error,
        settings,
        projects,
        labEntries,
        blogPosts,
        knowledgeItems,
        mediaAssets,
        refreshAll,
        updateSettings,
        saveProject,
        deleteProject,
        saveBlogPost,
        deleteBlogPost,
        saveKnowledgeItem,
        deleteKnowledgeItem,
        addMediaAsset,
        deleteMediaAsset,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used inside DataProvider');
  }
  return ctx;
}
