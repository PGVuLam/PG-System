-- PG System — Personal AI Ecosystem (Foundation Release v1.0)
-- Initial PostgreSQL Schema & Row Level Security (RLS) Policies for Supabase
-- Run inside a clean Supabase project via SQL Editor or Supabase CLI.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper trigger for updated_at timestamps
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Owner',
  role TEXT NOT NULL DEFAULT 'visitor' CHECK (role IN ('owner', 'visitor')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function checking whether current authenticated user is owner
CREATE OR REPLACE FUNCTION public.is_pg_owner()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'owner'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 2. categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  scope TEXT NOT NULL CHECK (scope IN ('project', 'blog', 'lab', 'knowledge', 'media')),
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. tags
CREATE TABLE IF NOT EXISTS public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. projects
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL DEFAULT 'Research',
  technologies TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Prototype', 'Research', 'Completed', 'Archived')),
  thumbnail_url TEXT,
  content TEXT NOT NULL DEFAULT '',
  repository_url TEXT,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_visibility ON public.projects(visibility);
CREATE INDEX IF NOT EXISTS idx_projects_category_id ON public.projects(category_id);

-- 5. project_media
CREATE TABLE IF NOT EXISTS public.project_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT DEFAULT '',
  alt TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_media_project_id ON public.project_media(project_id);

-- 6. blog_posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL DEFAULT 'Engineering',
  tags TEXT[] NOT NULL DEFAULT '{}',
  cover_image_url TEXT,
  status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Published')),
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  read_time_minutes INTEGER NOT NULL DEFAULT 4,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON public.blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_visibility_status ON public.blog_posts(visibility, status);

-- 7. post_tags
CREATE TABLE IF NOT EXISTS public.post_tags (
  post_id UUID NOT NULL REFERENCES public.blog_posts(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- 8. lab_entries
CREATE TABLE IF NOT EXISTS public.lab_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  section TEXT NOT NULL CHECK (section IN ('Electronics Lab', 'Robotics Lab', 'Software Lab', 'AI Lab', 'Hardware Lab', 'Research Lab')),
  entry_type TEXT NOT NULL CHECK (entry_type IN ('Experiment', 'Research Note', 'Technical Article')),
  summary TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  related_project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  related_project_slug TEXT,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lab_entries_section ON public.lab_entries(section);
CREATE INDEX IF NOT EXISTS idx_lab_entries_visibility ON public.lab_entries(visibility);

-- 9. knowledge_items
CREATE TABLE IF NOT EXISTS public.knowledge_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  item_type TEXT NOT NULL DEFAULT 'Note' CHECK (item_type IN ('Note', 'Document', 'Reference', 'Specification')),
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL DEFAULT 'General',
  tags TEXT[] NOT NULL DEFAULT '{}',
  content TEXT NOT NULL DEFAULT '',
  visibility TEXT NOT NULL DEFAULT 'private' CHECK (visibility IN ('public', 'private')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_knowledge_items_visibility ON public.knowledge_items(visibility);

-- 10. media
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Projects' CHECK (category IN ('Projects', 'Research', 'Hardware', 'Interface')),
  url TEXT NOT NULL,
  alt TEXT DEFAULT '',
  caption TEXT DEFAULT '',
  related_slug TEXT,
  visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  file_size_kb INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. site_settings
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'default-settings',
  owner_name TEXT NOT NULL DEFAULT '[Owner Name Placeholder]',
  owner_title TEXT NOT NULL DEFAULT '[Role / Discipline Placeholder]',
  location TEXT NOT NULL DEFAULT '[Location Placeholder]',
  bio TEXT NOT NULL DEFAULT '',
  education TEXT NOT NULL DEFAULT '[Education Placeholder]',
  contact_email TEXT NOT NULL DEFAULT '[contact@example-placeholder.invalid]',
  github_url TEXT DEFAULT '',
  linkedin_url TEXT DEFAULT '',
  x_url TEXT DEFAULT '',
  hero_heading TEXT NOT NULL DEFAULT 'One Ecosystem. Multiple Capabilities.',
  hero_subheading TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Updated_at triggers
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_categories_updated_at BEFORE UPDATE ON public.categories FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_blog_posts_updated_at BEFORE UPDATE ON public.blog_posts FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_lab_entries_updated_at BEFORE UPDATE ON public.lab_entries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_knowledge_items_updated_at BEFORE UPDATE ON public.knowledge_items FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_media_updated_at BEFORE UPDATE ON public.media FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_site_settings_updated_at BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Enable Row Level Security (RLS) on every table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lab_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Policies: profiles
CREATE POLICY "Users read own profile or owner reads all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_pg_owner());

CREATE POLICY "Owner manages profiles"
  ON public.profiles FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: categories & tags (public read, owner write)
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (TRUE);
CREATE POLICY "Owner writes categories" ON public.categories FOR ALL USING (public.is_pg_owner()) WITH CHECK (public.is_pg_owner());

CREATE POLICY "Public read tags" ON public.tags FOR SELECT USING (TRUE);
CREATE POLICY "Owner writes tags" ON public.tags FOR ALL USING (public.is_pg_owner()) WITH CHECK (public.is_pg_owner());

-- Policies: projects
CREATE POLICY "Public reads public projects"
  ON public.projects FOR SELECT
  USING (visibility = 'public' OR public.is_pg_owner());

CREATE POLICY "Owner manages projects"
  ON public.projects FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: project_media
CREATE POLICY "Public reads media of public projects"
  ON public.project_media FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_media.project_id
        AND (p.visibility = 'public' OR public.is_pg_owner())
    )
  );

CREATE POLICY "Owner manages project media"
  ON public.project_media FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: blog_posts
CREATE POLICY "Public reads published public blog posts"
  ON public.blog_posts FOR SELECT
  USING ((visibility = 'public' AND status = 'Published') OR public.is_pg_owner());

CREATE POLICY "Owner manages blog posts"
  ON public.blog_posts FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: post_tags
CREATE POLICY "Public reads post tags for visible posts"
  ON public.post_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.blog_posts b
      WHERE b.id = post_tags.post_id
        AND ((b.visibility = 'public' AND b.status = 'Published') OR public.is_pg_owner())
    )
  );

CREATE POLICY "Owner manages post tags"
  ON public.post_tags FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: lab_entries
CREATE POLICY "Public reads public lab entries"
  ON public.lab_entries FOR SELECT
  USING (visibility = 'public' OR public.is_pg_owner());

CREATE POLICY "Owner manages lab entries"
  ON public.lab_entries FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: knowledge_items (strict private isolation)
CREATE POLICY "Public reads only public knowledge items"
  ON public.knowledge_items FOR SELECT
  USING (visibility = 'public' OR public.is_pg_owner());

CREATE POLICY "Owner manages knowledge items"
  ON public.knowledge_items FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: media
CREATE POLICY "Public reads public media"
  ON public.media FOR SELECT
  USING (visibility = 'public' OR public.is_pg_owner());

CREATE POLICY "Owner manages media"
  ON public.media FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());

-- Policies: site_settings
CREATE POLICY "Public reads site settings"
  ON public.site_settings FOR SELECT
  USING (TRUE);

CREATE POLICY "Owner manages site settings"
  ON public.site_settings FOR ALL
  USING (public.is_pg_owner())
  WITH CHECK (public.is_pg_owner());
