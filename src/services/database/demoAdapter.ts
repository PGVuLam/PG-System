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
import {
  DEMO_BLOG_POSTS,
  DEMO_KNOWLEDGE_ITEMS,
  DEMO_LAB_ENTRIES,
  DEMO_MEDIA_ASSETS,
  DEMO_PROJECTS,
  DEMO_SITE_SETTINGS,
} from './demoData';
import type { DatabaseAdapter } from './types';
import { assertOwnerAccess, canViewItem, filterVisibleItems } from './visibility';

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/**
 * Adapter dữ liệu minh họa lưu tạm trong bộ nhớ.
 * Dữ liệu riêng tư KHÔNG được lưu âm thầm vào localStorage.
 */
export class DemoDatabaseAdapter implements DatabaseAdapter {
  readonly mode = 'demo' as const;

  private settings: SiteSettings = clone(DEMO_SITE_SETTINGS);
  private projects: Project[] = clone(DEMO_PROJECTS);
  private labEntries: LabEntry[] = clone(DEMO_LAB_ENTRIES);
  private blogPosts: BlogPost[] = clone(DEMO_BLOG_POSTS);
  private knowledgeItems: KnowledgeItem[] = clone(DEMO_KNOWLEDGE_ITEMS);
  private mediaAssets: MediaAsset[] = clone(DEMO_MEDIA_ASSETS);

  async getSiteSettings(): Promise<SiteSettings> {
    return clone(this.settings);
  }

  async updateSiteSettings(
    patch: Partial<SiteSettings>,
    user: AuthUser | null,
  ): Promise<SiteSettings> {
    assertOwnerAccess(user, 'cập nhật cài đặt trang');
    this.settings = {
      ...this.settings,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    return clone(this.settings);
  }

  async listProjects(user: AuthUser | null): Promise<Project[]> {
    return clone(filterVisibleItems(this.projects, user));
  }

  async getProjectBySlug(slug: string, user: AuthUser | null): Promise<Project | null> {
    const project = this.projects.find((p) => p.slug === slug);
    if (!project || !canViewItem(project.visibility, user)) {
      return null;
    }
    return clone(project);
  }

  async saveProject(
    input: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<Project> {
    assertOwnerAccess(user, 'lưu dự án');
    const now = new Date().toISOString();
    if (input.id) {
      const idx = this.projects.findIndex((p) => p.id === input.id);
      if (idx >= 0) {
        const updated: Project = {
          ...this.projects[idx],
          ...input,
          id: this.projects[idx].id,
          createdAt: this.projects[idx].createdAt,
          updatedAt: now,
        };
        this.projects[idx] = updated;
        return clone(updated);
      }
    }
    const created: Project = {
      ...input,
      id: `proj-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.projects.unshift(created);
    return clone(created);
  }

  async deleteProject(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'xóa dự án');
    this.projects = this.projects.filter((p) => p.id !== id);
  }

  async listLabEntries(user: AuthUser | null): Promise<LabEntry[]> {
    return clone(filterVisibleItems(this.labEntries, user));
  }

  async listBlogPosts(user: AuthUser | null): Promise<BlogPost[]> {
    const visible = filterVisibleItems(this.blogPosts, user);
    return clone(
      user?.role === 'owner' ? visible : visible.filter((post) => post.status === 'Published'),
    );
  }

  async getBlogPostBySlug(slug: string, user: AuthUser | null): Promise<BlogPost | null> {
    const post = this.blogPosts.find((p) => p.slug === slug);
    if (!post || !canViewItem(post.visibility, user)) {
      return null;
    }
    if (post.status !== 'Published' && user?.role !== 'owner') {
      return null;
    }
    return clone(post);
  }

  async saveBlogPost(
    input: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<BlogPost> {
    assertOwnerAccess(user, 'lưu bài viết');
    const now = new Date().toISOString();
    if (input.id) {
      const idx = this.blogPosts.findIndex((p) => p.id === input.id);
      if (idx >= 0) {
        const updated: BlogPost = {
          ...this.blogPosts[idx],
          ...input,
          id: this.blogPosts[idx].id,
          createdAt: this.blogPosts[idx].createdAt,
          updatedAt: now,
        };
        this.blogPosts[idx] = updated;
        return clone(updated);
      }
    }
    const created: BlogPost = {
      ...input,
      id: `post-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.blogPosts.unshift(created);
    return clone(created);
  }

  async deleteBlogPost(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'xóa bài viết');
    this.blogPosts = this.blogPosts.filter((p) => p.id !== id);
  }

  async listKnowledgeItems(user: AuthUser | null): Promise<KnowledgeItem[]> {
    return clone(filterVisibleItems(this.knowledgeItems, user));
  }

  async saveKnowledgeItem(
    input: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<KnowledgeItem> {
    assertOwnerAccess(user, 'quản lý mục tri thức');
    const now = new Date().toISOString();
    if (input.id) {
      const idx = this.knowledgeItems.findIndex((item) => item.id === input.id);
      if (idx >= 0) {
        const updated: KnowledgeItem = {
          ...this.knowledgeItems[idx],
          ...input,
          id: this.knowledgeItems[idx].id,
          createdAt: this.knowledgeItems[idx].createdAt,
          updatedAt: now,
        };
        this.knowledgeItems[idx] = updated;
        return clone(updated);
      }
    }
    const created: KnowledgeItem = {
      ...input,
      id: `kb-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: now,
      updatedAt: now,
    };
    this.knowledgeItems.unshift(created);
    return clone(created);
  }

  async deleteKnowledgeItem(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'xóa mục tri thức');
    this.knowledgeItems = this.knowledgeItems.filter((item) => item.id !== id);
  }

  async listMediaAssets(user: AuthUser | null): Promise<MediaAsset[]> {
    return clone(filterVisibleItems(this.mediaAssets, user));
  }

  async addMediaAsset(
    asset: Omit<MediaAsset, 'id' | 'createdAt'>,
    user: AuthUser | null,
  ): Promise<MediaAsset> {
    assertOwnerAccess(user, 'tải lên tệp media');
    const created: MediaAsset = {
      ...asset,
      id: `med-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
    };
    this.mediaAssets.unshift(created);
    return clone(created);
  }

  async deleteMediaAsset(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'xóa tệp media');
    this.mediaAssets = this.mediaAssets.filter((item) => item.id !== id);
  }

  async submitContactMessage(
    _input: ContactMessageInput,
  ): Promise<{ delivered: boolean; note: string }> {
    return {
      delivered: false,
      note: 'Đã kiểm tra hợp lệ ở Chế độ minh họa. Kết nối Supabase Edge Function hoặc dịch vụ email để gửi thư thực tế.',
    };
  }
}
