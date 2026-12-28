import type {
  BlogPost,
  KnowledgeItem,
  LabEntry,
  LabSection,
  Project,
  ProjectCategory,
  ProjectStatus,
  Visibility,
} from '../types/models';

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function filterProjects(
  projects: Project[],
  options: {
    query?: string;
    category?: ProjectCategory | 'All';
    status?: ProjectStatus | 'All';
  },
): Project[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const status = options.status ?? 'All';

  return projects.filter((project) => {
    if (category !== 'All' && project.category !== category) {
      return false;
    }
    if (status !== 'All' && project.status !== status) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function filterLabEntries(
  entries: LabEntry[],
  options: {
    query?: string;
    section?: LabSection | 'All';
  },
): LabEntry[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const section = options.section ?? 'All';

  return entries.filter((entry) => {
    if (section !== 'All' && entry.section !== section) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      entry.title.toLowerCase().includes(normalizedQuery) ||
      entry.summary.toLowerCase().includes(normalizedQuery) ||
      entry.section.toLowerCase().includes(normalizedQuery) ||
      entry.entryType.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterBlogPosts(
  posts: BlogPost[],
  options: {
    query?: string;
    category?: string;
    tag?: string;
    includeDrafts?: boolean;
  },
): BlogPost[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const tag = options.tag ?? 'All';

  return posts.filter((post) => {
    if (!options.includeDrafts && post.status !== 'Published') {
      return false;
    }
    if (category !== 'All' && post.category !== category) {
      return false;
    }
    if (tag !== 'All' && !post.tags.includes(tag)) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function filterKnowledgeItems(
  items: KnowledgeItem[],
  options: {
    query?: string;
    category?: string;
    visibility?: Visibility | 'All';
  },
): KnowledgeItem[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const visibility = options.visibility ?? 'All';

  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (visibility !== 'All' && item.visibility !== visibility) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.content.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });
}
