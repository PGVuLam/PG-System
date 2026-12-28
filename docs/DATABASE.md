# Database Schema — PG System v1.0

Defined in `database/migrations/0001_initial_schema.sql`.

## Tables (11)
1. `profiles` — User role (`owner` | `visitor`) linked to `auth.users(id)`.
2. `categories` — Shared canonical categories across modules.
3. `tags` — Flat lowercase tag registry.
4. `projects` — Portfolio entries with `visibility`, `featured`, `status`, and `technologies[]`.
5. `project_media` — Ordered project gallery images (`ON DELETE CASCADE`).
6. `blog_posts` — Technical articles with `status` (`Draft` | `Published`) and `visibility`.
7. `post_tags` — Join table between `blog_posts` and `tags`.
8. `lab_entries` — Laboratory notes scoped across 6 engineering subsections.
9. `knowledge_items` — Private-by-default personal knowledge notes/documents.
10. `media` — Gallery & uploaded media catalog.
11. `site_settings` — Editable owner profile, hero copy, and links.

## Row Level Security (RLS)
- Enabled on all 11 tables.
- Helper function `public.is_pg_owner()` checks `profiles.role = 'owner'` for `auth.uid()`.
- Public visitors can only read rows where `visibility = 'public'` (and `status = 'Published'` for `blog_posts`).
- All mutations (`INSERT`, `UPDATE`, `DELETE`) require `public.is_pg_owner()`.
