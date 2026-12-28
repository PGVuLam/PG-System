# Product Requirements Document (PRD) — PG System v1.0

## Objectives
1. Present an editable owner profile, technical interests, skills, and engineering projects.
2. Provide a clean research laboratory logbook and technical blog.
3. Establish a modular personal knowledge management foundation with explicit public/private visibility.
4. Prepare protected interfaces for future AI assistant integration and home-server telemetry.

## Release Scope (Foundation v1.0)
- **P0 (Implemented)**: Design system, responsive layouts, Home, About, Projects, Lab, Blog, Gallery, Contact, Auth foundation, Supabase SQL schema + RLS, Knowledge Base CRUD, Documentation.
- **P1 (Implemented)**: Admin Console, live filtering/search, System Dashboard (demo data), AI Assistant UI (honest unconfigured state), Settings.
- **P2 (Deferred)**: Live LLM completion backend, RAG/vector search, automated summarization, knowledge graph, real hardware monitoring agents.

## Non-Goals
- No microservices in v1.0.
- No fabricated personal achievements, awards, or real-time hardware telemetry.
- No silent persistence of private data inside browser `localStorage`.
