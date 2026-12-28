# Security — PG System v1.0

1. **No Secret Exposure**: Only public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are exposed to the browser. Never place `service_role` keys or LLM API keys in frontend code or `.env` files prefixed with `VITE_`.
2. **Row Level Security**: Actual access control lives in PostgreSQL RLS policies (`0001_initial_schema.sql`), never solely in React route guards or hidden navigation links.
3. **Private Visibility Isolation**: Private projects, draft blog posts, and private knowledge items are excluded from public queries via both adapter filters (`src/services/database/visibility.ts`) and database RLS policies.
4. **No Silent Local Persistence**: In Demo Mode, private workspace data lives strictly in memory for the current session and is never written to `localStorage`.
5. **Input & Upload Validation**: Forms validate inputs before submission; media uploads restrict MIME types (JPEG, PNG, WebP, GIF, SVG) and enforce a 5 MB ceiling.
