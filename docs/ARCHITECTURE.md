# Architecture — PG System v1.0

PG System is organized as a **modular monolith** separating presentation, domain logic, and backend adapters.

## Layer Boundaries
- `src/app/` — Root providers (`AuthProvider`, `DataProvider`, `ToastProvider`) and centralized router.
- `src/components/ui/` — Stateless accessible UI primitives (`Button`, `Card`, `Modal`, `FormControls`, `States`).
- `src/components/layout/` — Distinct `PublicLayout`, `WorkspaceLayout`, and `AdminLayout`.
- `src/modules/` — Feature-isolated screens (`home`, `about`, `projects`, `lab`, `blog`, `gallery`, `contact`, `auth`, `knowledge`, `ai-assistant`, `dashboard`, `admin`).
- `src/services/` — Vendor-agnostic service interfaces:
  - `database/databaseService.ts` — Automatically selects `SupabaseDatabaseAdapter` or `DemoDatabaseAdapter`.
  - `auth/authService.ts` — Supabase Auth or explicit in-memory Demo Owner session.
  - `storage/storageService.ts` — Validated image uploads to Supabase Storage or session object URL preview.
  - `ai/aiService.ts` — Server-side proxy abstraction reporting unconfigured status honestly.
  - `monitoring/monitoringService.ts` — Demonstration telemetry provider ready for future API endpoint.

## Portability
Replacing Supabase with a self-hosted PostgreSQL REST/GraphQL API only requires adding a new class implementing `DatabaseAdapter` inside `src/services/database/`.
