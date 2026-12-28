import type {
  AuthUser,
  BlogPost,
  ContactMessageInput,
  KnowledgeItem,
  LabEntry,
  MediaAsset,
  Project,
  SiteSettings,
} from '../../types/models';

export interface DatabaseAdapter {
  readonly mode: 'demo' | 'supabase';

  getSiteSettings(): Promise<SiteSettings>;
  updateSiteSettings(patch: Partial<SiteSettings>, user: AuthUser | null): Promise<SiteSettings>;

  listProjects(user: AuthUser | null): Promise<Project[]>;
  getProjectBySlug(slug: string, user: AuthUser | null): Promise<Project | null>;
  saveProject(
    project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<Project>;
  deleteProject(id: string, user: AuthUser | null): Promise<void>;

  listLabEntries(user: AuthUser | null): Promise<LabEntry[]>;

  listBlogPosts(user: AuthUser | null): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string, user: AuthUser | null): Promise<BlogPost | null>;
  saveBlogPost(
    post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<BlogPost>;
  deleteBlogPost(id: string, user: AuthUser | null): Promise<void>;

  listKnowledgeItems(user: AuthUser | null): Promise<KnowledgeItem[]>;
  saveKnowledgeItem(
    item: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<KnowledgeItem>;
  deleteKnowledgeItem(id: string, user: AuthUser | null): Promise<void>;

  listMediaAssets(user: AuthUser | null): Promise<MediaAsset[]>;
  addMediaAsset(
    asset: Omit<MediaAsset, 'id' | 'createdAt'>,
    user: AuthUser | null,
  ): Promise<MediaAsset>;
  deleteMediaAsset(id: string, user: AuthUser | null): Promise<void>;

  submitContactMessage(input: ContactMessageInput): Promise<{ delivered: boolean; note: string }>;
}
