# NETALENS — SYSTEM ARCHITECTURE

**System Version:** 3.0.0 (Phase 2 Normalized Relational Architecture)  
**Frontend:** Next.js 16+ (App Router) on Port 3028  
**Backend:** FastAPI (Python 3.11+) Asynchronous REST API on Port 8000  
**Database:** PostgreSQL 15+ hosted on Supabase (Normalized Relational Schema with Historical Affidavits)  
**Port Invariant:** Port 3028 dedicated to NetaLens frontend; Port 3000 untouched.

---

## 1. High-Level System Architecture

```text
                  ┌──────────────────────────────────────────────────────────┐
                  │                 CLIENT / PRESENTATION                    │
                  │   Next.js 16 (App Router) + Tailwind CSS + Lucide Icons  │
                  │   Running on http://localhost:3028 (Untouched Port 3000) │
                  └─────────────────────────┬────────────────────────────────┘
                                            │ HTTP / JSON
                                            ▼
                  ┌──────────────────────────────────────────────────────────┐
                  │               FASTAPI BACKEND GATEWAY                    │
                  │         Python 3.11+ Asynchronous REST Server           │
                  ├────────────────────────┬─────────────────────────────────┤
                  │  V1 Core Endpoints     │  AI & Vision (Phase 5 Roadmap)  │
                  │  - /api/v1/politicians │  - /api/v1/scan/poster          │
                  │  - /api/v1/candidacies │  - /api/v1/ocr/extract          │
                  │  - /api/v1/finances    │  - /api/v1/explain              │
                  │  - /api/v1/legal       │                                 │
                  │  - /api/v1/legislative │                                 │
                  │  - /api/v1/compare     │                                 │
                  │  - /api/v1/sources     │                                 │
                  └───────────┬────────────┴─────────────────────────────────┘
                              │ Asyncpg / SQLAlchemy 2.0
                              ▼
                  ┌──────────────────────────────────────────────────────────┐
                  │             RELATIONAL DATABASE (SUPABASE)               │
                  │                  PostgreSQL 15+                          │
                  │  - Politicians vs. Multi-Election Candidacies            │
                  │  - Normalized Financials (Disclosures + Metrics)         │
                  │  - Strongly Typed Metric Provenance (Real FKs)           │
                  │  - Discrete Criminal Proceedings (Procedural/Conviction) │
                  │  - Legislative Performance & Sourced Benchmarks          │
                  │  - Executive Roles & PRS Ministerial Tracking Rules      │
                  └──────────────────────────────────────────────────────────┘
```

---

## 2. Component Architecture

### A. Frontend Layer (Next.js)
* **Framework:** Next.js (App Router, React 19).
* **Port:** `http://localhost:3028`.
* **Language:** TypeScript with strict type definitions matching backend Pydantic contracts.
* **Styling:** Civic-editorial Tailwind CSS tokens following [DESIGN_SYSTEM.md](file:///c:/Users/SHUBHAM/Downloads/Projects/NetaLens/DESIGN_SYSTEM.md).
* **Data Consumption:** Fetches from FastAPI `/api/v1` routes with client-side caching (SWR / React Query).

### B. Backend Layer (FastAPI)
* **Framework:** FastAPI with Uvicorn worker.
* **Port:** `http://127.0.0.1:8000`.
* **Validation & Serialization:** Pydantic v2 data contracts.
* **ORM:** SQLAlchemy 2.0 (asyncio) with `asyncpg` driver.
* **Dependency Injection:** Async database session generator with automatic rollback on errors.
* **Error Handling:** Standardized JSON error envelope (`error`, `detail`, `code`, `timestamp`).

### C. Database Layer (PostgreSQL on Supabase)
* **Separation of Concerns:** Politicians (`politicians`) separated from individual election contests (`election_candidacies`).
* **Normalized Financials:** Split into `financial_disclosures` (header) and `financial_metrics` (itemized ledger).
* **Referential Provenance:** Every metric references `metric_provenances(id)` through a true foreign key.
* **Five-State Nullability:** DB check constraints enforce `NULL` for missing/unverified values.
* **Row-Level Security (RLS):** Read-only public policies; service-role keys restricted to server environment.

---

## 3. Versioned API Contracts (V1)

```text
GET  /api/v1/politicians                  # Search & filtered listing with pagination
GET  /api/v1/politicians/{slug_or_id}     # Complete verified report card profile
GET  /api/v1/politicians/{id}/candidacies # Historical election candidacies
GET  /api/v1/candidacies/{id}/finances    # Form 26 financial disclosures
GET  /api/v1/candidacies/{id}/legal       # Discrete judicial cases & FIRs
GET  /api/v1/politicians/{id}/legislative # Chamber participation records & benchmarks
GET  /api/v1/compare                      # Side-by-Side Candidate Evaluation
GET  /api/v1/sources/{id}                 # Direct source provenance record
GET  /api/v1/health                       # Health & database connectivity check
```

---

## 4. Security, Provenance & Non-Partisanship Guarantees

1. **Zero Secret Leakage:** `SUPABASE_SERVICE_ROLE_KEY` and database connection strings are confined to backend `.env`. The client browser only accesses public REST routes.
2. **Strict Nullability:** Missing, non-applicable, or unverified values are strictly serialized as `null` and never coerced to 0 or 0%.
3. **Derived Display Values:** Formatted strings (e.g. `₹5.05 Crore`) are computed dynamically on API output and never stored as authoritative database values.
4. **Objective Comparison:** The backend never scores candidates or computes composite rankings. Equal schema fields are returned for all compared candidates.
