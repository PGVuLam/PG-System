import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterBlogPosts,
  filterKnowledgeItems,
  filterLabEntries,
  filterProjects,
  slugify,
} from './filters';
import type { BlogPost, KnowledgeItem, LabEntry, Project } from '../types/models';

const sampleProjects: Project[] = [
  {
    id: '1',
    title: 'Rover Platform',
    slug: 'rover-platform',
    description: 'Autonomous ground robot',
    category: 'Robotics',
    technologies: ['C++', 'LiDAR'],
    status: 'Prototype',
    thumbnail: '',
    gallery: [],
    content: '',
    repositoryUrl: '',
    visibility: 'public',
    featured: true,
    createdAt: '2026-01-01',
    updatedAt: '2026-01-02',
  },
  {
    id: '2',
    title: 'Carrier Board',
    slug: 'carrier-board',
    description: 'Embedded STM32 sensor PCB',
    category: 'Embedded Systems',
    technologies: ['KiCad', 'STM32'],
    status: 'Active',
    thumbnail: '',
    gallery: [],
    content: '',
    repositoryUrl: '',
    visibility: 'public',
    featured: false,
    createdAt: '2026-01-01',
    updatedAt: '2026-01-02',
  },
];

test('slugify normalizes titles cleanly', () => {
  assert.equal(slugify('PG System — Core v1.0!'), 'pg-system-core-v10');
});

test('filterProjects filters by category, status, and query', () => {
  assert.equal(filterProjects(sampleProjects, { category: 'Robotics' }).length, 1);
  assert.equal(filterProjects(sampleProjects, { status: 'Active' })[0].id, '2');
  assert.equal(filterProjects(sampleProjects, { query: 'lidar' })[0].id, '1');
});

test('filterLabEntries filters by section and keyword', () => {
  const entries: LabEntry[] = [
    {
      id: 'l1',
      title: 'Buck Converter Ripple',
      slug: 'buck-ripple',
      section: 'Electronics Lab',
      entryType: 'Experiment',
      summary: 'Load step test',
      content: '',
      visibility: 'public',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: 'l2',
      title: 'Odometry Grid',
      slug: 'odometry',
      section: 'Robotics Lab',
      entryType: 'Experiment',
      summary: 'Encoder drift',
      content: '',
      visibility: 'public',
      createdAt: '',
      updatedAt: '',
    },
  ];
  assert.equal(filterLabEntries(entries, { section: 'Robotics Lab' }).length, 1);
  assert.equal(filterLabEntries(entries, { query: 'ripple' })[0].id, 'l1');
});

test('filterBlogPosts hides drafts unless explicitly included', () => {
  const posts: BlogPost[] = [
    {
      id: 'b1',
      title: 'Published Guide',
      slug: 'pub',
      excerpt: 'Public excerpt',
      content: '',
      category: 'Architecture',
      tags: ['systems'],
      coverImage: '',
      status: 'Published',
      visibility: 'public',
      readTimeMinutes: 3,
      createdAt: '',
      updatedAt: '',
    },
    {
      id: 'b2',
      title: 'Secret Draft',
      slug: 'draft',
      excerpt: 'Draft notes',
      content: '',
      category: 'Architecture',
      tags: ['internal'],
      coverImage: '',
      status: 'Draft',
      visibility: 'private',
      readTimeMinutes: 2,
      createdAt: '',
      updatedAt: '',
    },
  ];
  assert.equal(filterBlogPosts(posts, {}).length, 1);
  assert.equal(filterBlogPosts(posts, { includeDrafts: true }).length, 2);
});

test('filterKnowledgeItems scopes visibility and tags', () => {
  const items: KnowledgeItem[] = [
    {
      id: 'k1',
      title: 'Security Baseline',
      itemType: 'Specification',
      category: 'Security',
      tags: ['rls'],
      content: 'Row Level Security checklist',
      visibility: 'private',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: 'k2',
      title: 'Public Tokens',
      itemType: 'Reference',
      category: 'Design',
      tags: ['css'],
      content: 'Color tokens',
      visibility: 'public',
      createdAt: '',
      updatedAt: '',
    },
  ];
  assert.equal(filterKnowledgeItems(items, { visibility: 'private' }).length, 1);
  assert.equal(filterKnowledgeItems(items, { query: 'rls' })[0].id, 'k1');
});
