# NETALENS — DEVELOPMENT ROADMAP

This document tracks progress across all 8 development phases of NetaLens.

---

## Phase Status Summary

| Phase | Description | Status | Target Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Project foundation, design system & landing page | 🟢 **Completed** | Design system, landing page, search/scanner entry points, project docs |
| **Phase 2** | Database architecture & backend APIs | ⚪ Upcoming | PostgreSQL schema, FastAPI REST endpoints, Pydantic models |
| **Phase 3** | Mumbai politician data collection & import pipeline | ⚪ Upcoming | 50–100 Mumbai profiles, ECI/ADR extraction pipeline, seed data |
| **Phase 4** | Politician profiles & report cards | ⚪ Upcoming | Interactive report card UI, financial charts, legal records, attendance |
| **Phase 5** | AI-powered poster scanning & politician identification | ⚪ Upcoming | Image upload/camera capture, OCR + vision matching, fallback flow |
| **Phase 6** | Candidate comparison | ⚪ Upcoming | Objective side-by-side metric tables & visual radar/bar comparisons |
| **Phase 7** | AI explanations in English & Hindi | ⚪ Upcoming | Plain-language legal/performance summaries strictly grounded in facts |
| **Phase 8** | Testing, security, optimisation & deployment | ⚪ Upcoming | E2E verification, security audit, Vercel/Supabase deployment |

---

## Detailed Phase Breakdown

### Phase 1: Foundation, Design System & Landing Page (Completed)
- [x] Create project documentation baseline (`PROJECT.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DATABASE.md`, `DATA_SOURCES.md`, `README.md`).
- [x] Define cohesive civic-tech visual design system (`DESIGN_SYSTEM.md` — Ashoka Editorial / Civic Ledger theme).
- [x] Scaffold Next.js frontend with TypeScript, Tailwind CSS, and Lucide icons.
- [x] Implement responsive Header with Mumbai Pilot status ribbon, quick search shortcut, and Scan CTA.
- [x] Implement Hero section with high-impact value proposition, dual entry paths, and verified trust bar.
- [x] Build interactive Poster-to-Report-Card visual simulator with live poster switching & low-confidence fallback.
- [x] Build Mumbai 6 Lok Sabha Constituency Explorer with interactive tabs and representative cards.
- [x] Build Anatomy of a Report Card deep-dive (Financial, Legal Scrutiny, Legislative Record, Education).
- [x] Build Candidate Comparison showcase with neutral side-by-side metrics and Zero Winner Rule callout.
- [x] Build Trust & Data Sourcing Manifesto with primary database directory and legal precision principles.
- [x] Build Citizen Knowledge Base (FAQ accordion) and comprehensive institutional civic footer.
- [x] Implement interactive Scanner Modal, Politician Detail Modal, and Cmd+K Search Dialog.

### Phase 2: Database Architecture & Backend APIs
- [ ] Configure Supabase PostgreSQL instance.
- [ ] Apply normalized relational schema with historical election versions.
- [ ] Setup FastAPI backend project with async SQLAlchemy / asyncpg.
- [ ] Implement CRUD and filter endpoints for politicians, constituencies, affidavits, cases, and metrics.
- [ ] Implement OpenAPI docs and strict Pydantic validation.

### Phase 3: Mumbai Politician Data Collection & Import Pipeline
- [ ] Gather verified public records for Mumbai's 6 Lok Sabha constituencies.
- [ ] Extract ECI Form 26 affidavits and ADR MyNeta summaries.
- [ ] Build idempotent ETL/import scripts to populate PostgreSQL.
- [ ] Audit data completeness and attach source URLs and declaration dates.

### Phase 4: Politician Profiles & Report Cards
- [ ] Implement `/politicians/[slug]` dynamic profile route.
- [ ] Build Financial Breakdown ledger with movable/immovable charts.
- [ ] Build Legal Section breakdown with clear pending vs. conviction tags.
- [ ] Build Parliamentary performance meter (Attendance, Questions, Debates).
- [ ] Add PDF / Share Report Card generation feature.

### Phase 5: AI-Powered Poster Scanning & Identification
- [ ] Build camera capture & file drag-and-drop interface.
- [ ] Setup OCR pipeline (text, names, party symbols).
- [ ] Integrate multimodal vision model for facial recognition & context analysis.
- [ ] Implement confidence score thresholding and manual confirmation modal.

### Phase 6: Candidate Comparison Engine
- [ ] Implement `/compare?c1=id1&c2=id2` route.
- [ ] Build side-by-side metric comparison matrix.
- [ ] Enforce strict neutrality guardrails (no winners, no ranks).

### Phase 7: Plain-Language AI Explanations
- [ ] Implement English and Hindi summary generator for legal sections and affidavits.
- [ ] Ensure strict adherence to ground truth (RAG on stored database records only).

### Phase 8: Hardening & Deployment
- [ ] Audit mobile responsiveness and performance benchmarks.
- [ ] Configure caching and rate-limiting.
- [ ] Deploy frontend to Vercel and backend to production hosting.
