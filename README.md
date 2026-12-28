# PG System — Personal AI Ecosystem (Foundation Release v1.0)

> "One Ecosystem. Multiple Capabilities."

PG System is the foundation interface of a long-term personal technology ecosystem combining an engineering portfolio, research lab logbook, technical blog, media gallery, personal knowledge base, and future interfaces for private AI workflows and home-server monitoring.

## Core Features

- **Public Environment**: Home, About (editable placeholders), Projects (dynamic slug detail views, filtering, search), Engineering Lab (6 subsections), Blog, Gallery (keyboard-accessible lightbox), and Contact.
- **Private Workspace** (auth-protected): Overview, Projects summary, Knowledge Base (full CRUD, visibility scoping, search), AI Assistant UI (honest unconfigured proxy state), System Dashboard (explicitly labeled demonstration data), and Settings.
- **Administration Console** (owner-only): Content Management, Project Management, Blog Management, Knowledge Management, Media Management (validated image uploads), and Site Settings.
- **Supabase-Ready Backend Layer**: Modular `DatabaseAdapter` switching cleanly between Demo Mode (in-memory only) and live Supabase PostgreSQL with Row Level Security.

## Technology Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (CSS variable design tokens)
- React Router v7
- Lucide Icons
- Recharts (System Dashboard demonstration charts)
- Supabase JS client + PostgreSQL SQL migrations & RLS

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
```

## Environment Variables

See `.env.example`:

- `VITE_SUPABASE_URL` — Public Supabase project URL (leave blank for Demo Mode)
- `VITE_SUPABASE_ANON_KEY` — Public Supabase anon/publishable key (never use `service_role`)
- `VITE_SUPABASE_STORAGE_BUCKET` — Storage bucket name (default: `pg-system-media`)
- `VITE_AI_API_ENDPOINT` — Optional secure server-side AI proxy endpoint
- `VITE_MONITORING_API_ENDPOINT` — Optional authenticated monitoring API endpoint

## Supabase Setup

1. Create a Supabase project.
2. Execute `database/migrations/0001_initial_schema.sql` in the SQL Editor.
3. Optionally execute `database/seed/0001_seed.sql`.
4. Create an owner user in Supabase Auth and set their `public.profiles.role = 'owner'`.
5. Create a storage bucket named `pg-system-media`.
6. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your hosting environment.

## Documentation

- [PRD](docs/PRD.md)
- [Sitemap](docs/SITEMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Security](docs/SECURITY.md)
- [Roadmap](docs/ROADMAP.md)
