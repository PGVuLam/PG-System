# Sitemap — PG System v1.0

## Public Environment (`PublicLayout`)
- `/` — Home
- `/about` — About (Editable Placeholders)
- `/projects` — Projects Catalog
- `/projects/:slug` — Project Detail
- `/lab` — Engineering Laboratory
- `/blog` — Technical Blog
- `/blog/:slug` — Article Detail
- `/gallery` — Media Gallery & Lightbox
- `/contact` — Contact Form & Placeholders
- `/login` — Workspace Sign In

## Private Workspace (`ProtectedRoute` + `WorkspaceLayout`)
- `/workspace` — Overview
- `/workspace/projects` — Owner Projects Table
- `/workspace/knowledge` — Knowledge Base CRUD
- `/workspace/ai-assistant` — AI Assistant Interface
- `/workspace/dashboard` — System Dashboard (Demonstration Data)
- `/workspace/settings` — Environment & Session Settings

## Administration (`ProtectedRoute` + `AdminLayout`)
- `/admin` — Content Management Overview
- `/admin/projects` — Project Management
- `/admin/blog` — Blog Management
- `/admin/knowledge` — Knowledge Visibility Management
- `/admin/media` — Media Management & Upload Validation
- `/admin/settings` — Site Settings Editor
