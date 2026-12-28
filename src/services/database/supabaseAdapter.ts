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
import { getSupabaseClient } from '../supabase/client';
import { DEMO_SITE_SETTINGS } from './demoData';
import type { DatabaseAdapter } from './types';
import { assertOwnerAccess } from './visibility';

/**
 * Production Supabase PostgreSQL adapter.
 * Relies on Row Level Security policies defined in database/migrations/0001_initial_schema.sql.
 */
export class SupabaseDatabaseAdapter implements DatabaseAdapter {
  readonly mode = 'supabase' as const;

  private requireClient() {
    const client = getSupabaseClient();
    if (!client) {
      throw new Error('Supabase client chưa được cấu hình. Vui lòng kiểm tra VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.');
    }
    return client;
  }

  async getSiteSettings(): Promise<SiteSettings> {
    const client = this.requireClient();
    const { data, error } = await client.from('site_settings').select('*').limit(1).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return DEMO_SITE_SETTINGS;
    return {
      ...DEMO_SITE_SETTINGS,
      id: data.id,
      ownerName: data.owner_name ?? DEMO_SITE_SETTINGS.ownerName,
      ownerTitle: data.owner_title ?? DEMO_SITE_SETTINGS.ownerTitle,
      locationPlaceholder: data.location ?? DEMO_SITE_SETTINGS.locationPlaceholder,
      bio: data.bio ?? DEMO_SITE_SETTINGS.bio,
      educationPlaceholder: data.education ?? DEMO_SITE_SETTINGS.educationPlaceholder,
      emailPlaceholder: data.contact_email ?? DEMO_SITE_SETTINGS.emailPlaceholder,
      githubUrl: data.github_url ?? '',
      linkedinUrl: data.linkedin_url ?? '',
      xUrl: data.x_url ?? '',
      heroHeading: data.hero_heading ?? DEMO_SITE_SETTINGS.heroHeading,
      heroSubheading: data.hero_subheading ?? DEMO_SITE_SETTINGS.heroSubheading,
      updatedAt: data.updated_at ?? DEMO_SITE_SETTINGS.updatedAt,
    };
  }

  async updateSiteSettings(
    patch: Partial<SiteSettings>,
    user: AuthUser | null,
  ): Promise<SiteSettings> {
    assertOwnerAccess(user, 'update site settings');
    const client = this.requireClient();
    const current = await this.getSiteSettings();
    const merged = { ...current, ...patch, updatedAt: new Date().toISOString() };
    const { error } = await client.from('site_settings').upsert({
      id: merged.id,
      owner_name: merged.ownerName,
      owner_title: merged.ownerTitle,
      location: merged.locationPlaceholder,
      bio: merged.bio,
      education: merged.educationPlaceholder,
      contact_email: merged.emailPlaceholder,
      github_url: merged.githubUrl,
      linkedin_url: merged.linkedinUrl,
      x_url: merged.xUrl,
      hero_heading: merged.heroHeading,
      hero_subheading: merged.heroSubheading,
      updated_at: merged.updatedAt,
    });
    if (error) throw new Error(error.message);
    return merged;
  }

  async listProjects(_user: AuthUser | null): Promise<Project[]> {
    const client = this.requireClient();
    const { data, error } = await client
      .from('projects')
      .select('*, project_media(*)')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      description: row.description ?? '',
      category: row.category_name ?? 'Research',
      technologies: row.technologies ?? [],
      status: row.status ?? 'Active',
      thumbnail: row.thumbnail_url ?? '',
      gallery: (row.project_media ?? []).map(
        (m: { id: string; project_id: string; url: string; caption: string; alt: string; sort_order: number }) => ({
          id: m.id,
          projectId: m.project_id,
          url: m.url,
          caption: m.caption ?? '',
          alt: m.alt ?? row.title,
          sortOrder: m.sort_order ?? 0,
        }),
      ),
      content: row.content ?? '',
      repositoryUrl: row.repository_url ?? '',
      visibility: row.visibility,
      featured: Boolean(row.featured),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async getProjectBySlug(slug: string, user: AuthUser | null): Promise<Project | null> {
    const projects = await this.listProjects(user);
    return projects.find((p) => p.slug === slug) ?? null;
  }

  async saveProject(
    input: Omit<Project, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<Project> {
    assertOwnerAccess(user, 'save projects');
    const client = this.requireClient();
    const payload = {
      ...(input.id ? { id: input.id } : {}),
      title: input.title,
      slug: input.slug,
      description: input.description,
      technologies: input.technologies,
      status: input.status,
      thumbnail_url: input.thumbnail,
      content: input.content,
      repository_url: input.repositoryUrl,
      visibility: input.visibility,
      featured: input.featured,
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await client.from('projects').upsert(payload).select().single();
    if (error) throw new Error(error.message);
    return {
      ...input,
      id: data.id,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  async deleteProject(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'delete projects');
    const client = this.requireClient();
    const { error } = await client.from('projects').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async listLabEntries(_user: AuthUser | null): Promise<LabEntry[]> {
    const client = this.requireClient();
    const { data, error } = await client
      .from('lab_entries')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      section: row.section,
      entryType: row.entry_type,
      summary: row.summary ?? '',
      content: row.content ?? '',
      relatedProjectSlug: row.related_project_slug ?? undefined,
      visibility: row.visibility,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async listBlogPosts(_user: AuthUser | null): Promise<BlogPost[]> {
    const client = this.requireClient();
    const { data, error } = await client
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      excerpt: row.excerpt ?? '',
      content: row.content ?? '',
      category: row.category_name ?? 'Engineering',
      tags: row.tags ?? [],
      coverImage: row.cover_image_url ?? '',
      status: row.status,
      visibility: row.visibility,
      readTimeMinutes: row.read_time_minutes ?? 4,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async getBlogPostBySlug(slug: string, user: AuthUser | null): Promise<BlogPost | null> {
    const posts = await this.listBlogPosts(user);
    return posts.find((p) => p.slug === slug) ?? null;
  }

  async saveBlogPost(
    input: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<BlogPost> {
    assertOwnerAccess(user, 'save blog posts');
    const client = this.requireClient();
    const { data, error } = await client
      .from('blog_posts')
      .upsert({
        ...(input.id ? { id: input.id } : {}),
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt,
        content: input.content,
        cover_image_url: input.coverImage,
        status: input.status,
        visibility: input.visibility,
        read_time_minutes: input.readTimeMinutes,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      ...input,
      id: data.id,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  async deleteBlogPost(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'delete blog posts');
    const client = this.requireClient();
    const { error } = await client.from('blog_posts').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async listKnowledgeItems(_user: AuthUser | null): Promise<KnowledgeItem[]> {
    const client = this.requireClient();
    const { data, error } = await client
      .from('knowledge_items')
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      itemType: row.item_type,
      category: row.category_name ?? 'General',
      tags: row.tags ?? [],
      content: row.content ?? '',
      visibility: row.visibility,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }

  async saveKnowledgeItem(
    input: Omit<KnowledgeItem, 'id' | 'createdAt' | 'updatedAt'> & { id?: string },
    user: AuthUser | null,
  ): Promise<KnowledgeItem> {
    assertOwnerAccess(user, 'manage knowledge items');
    const client = this.requireClient();
    const { data, error } = await client
      .from('knowledge_items')
      .upsert({
        ...(input.id ? { id: input.id } : {}),
        title: input.title,
        item_type: input.itemType,
        tags: input.tags,
        content: input.content,
        visibility: input.visibility,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      ...input,
      id: data.id,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  async deleteKnowledgeItem(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'delete knowledge items');
    const client = this.requireClient();
    const { error } = await client.from('knowledge_items').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async listMediaAssets(_user: AuthUser | null): Promise<MediaAsset[]> {
    const client = this.requireClient();
    const { data, error } = await client
      .from('media')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category ?? 'Projects',
      url: row.url,
      alt: row.alt ?? row.title,
      caption: row.caption ?? '',
      relatedSlug: row.related_slug ?? undefined,
      visibility: row.visibility,
      fileSizeKb: row.file_size_kb ?? 0,
      createdAt: row.created_at,
    }));
  }

  async addMediaAsset(
    asset: Omit<MediaAsset, 'id' | 'createdAt'>,
    user: AuthUser | null,
  ): Promise<MediaAsset> {
    assertOwnerAccess(user, 'upload media assets');
    const client = this.requireClient();
    const { data, error } = await client
      .from('media')
      .insert({
        title: asset.title,
        category: asset.category,
        url: asset.url,
        alt: asset.alt,
        caption: asset.caption,
        visibility: asset.visibility,
        file_size_kb: asset.fileSizeKb,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      ...asset,
      id: data.id,
      createdAt: data.created_at,
    };
  }

  async deleteMediaAsset(id: string, user: AuthUser | null): Promise<void> {
    assertOwnerAccess(user, 'delete media assets');
    const client = this.requireClient();
    const { error } = await client.from('media').delete().eq('id', id);
    if (error) throw new Error(error.message);
  }

  async submitContactMessage(
    _input: ContactMessageInput,
  ): Promise<{ delivered: boolean; note: string }> {
    return {
      delivered: false,
      note: 'Vui lòng kết nối Supabase Edge Function để gửi biểu mẫu liên hệ thực tế.',
    };
  }
}
