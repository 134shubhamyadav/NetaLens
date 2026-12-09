# NetaLens (नेता लेंस) — Project Structure & Technical Architecture

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. Directory Tree & Folder-by-Folder Overview

```
NetaLens/
├── backend/                        # Python FastAPI Backend & Persistence Layer
│   ├── app/                        # Application Source Code
│   │   ├── api/                    # API Routing and Endpoints
│   │   │   ├── v1/                 # Version 1 API
│   │   │   │   ├── endpoints/      # 12 Individual Domain Route Controllers
│   │   │   │   │   ├── activities.py    # Public activities, timeline & entity resolution test
│   │   │   │   │   ├── candidacies.py   # Historical election candidacies
│   │   │   │   │   ├── compare.py       # Side-by-side comparison endpoint
│   │   │   │   │   ├── explain.py       # Plain-language bilingual legal section explanation
│   │   │   │   │   ├── finances.py      # Form 26 financial assets/liabilities
│   │   │   │   │   ├── health.py        # System health & database connectivity
│   │   │   │   │   ├── ingestion.py     # Ingestion worker status & on-demand trigger
│   │   │   │   │   ├── legal.py         # Itemized criminal proceedings & FIRs
│   │   │   │   │   ├── legislative.py   # Tenures, questions, attendance & benchmarks
│   │   │   │   │   ├── politicians.py   # Politician listing & detailed profile cards
│   │   │   │   │   ├── scanner.py       # AI poster OCR simulation & candidate mapping
│   │   │   │   │   └── sources.py       # Authoritative sources & discrepancy logs
│   │   │   │   └── router.py       # Aggregated APIRouter mounting all v1 endpoints
│   │   ├── core/                   # Core Settings and Configuration
│   │   │   ├── config.py           # Pydantic BaseSettings, Database URLs & CORS origins
│   │   ├── db/                     # Database Engine, Session & Seeding Scripts
│   │   │   ├── init_db.py          # Table initialization & startup seeder
│   │   │   ├── seed_data.py        # Pilot dataset (Mumbai candidates, parties, sources)
│   │   │   ├── seed_tiered_politicians.py # National (Tier 1) and Local (Tier 3) dataset
│   │   │   └── session.py          # AsyncSessionLocal & create_async_engine (aiosqlite)
│   │   ├── models/                 # SQLAlchemy 2.0 Relational ORM Models
│   │   │   ├── activity.py         # PoliticianAlias, PoliticalActivity, IngestionJob
│   │   │   ├── base.py             # Base, IdMixin (UUID PK), TimestampMixin
│   │   │   ├── candidacies.py      # ElectionCandidacy, Affidavit, EducationCredential
│   │   │   ├── civic.py            # PoliticalParty, RepresentationSeat, Election, Politician
│   │   │   ├── finances.py         # FinancialDisclosure, FinancialMetric, MetricComponent
│   │   │   ├── legal.py            # CriminalCase, CriminalCaseEvent
│   │   │   ├── parliament.py       # LegislativeTenure, LegislativeMetric, Benchmark, ExecutiveRole
│   │   │   ├── sources.py          # Source, MetricProvenance, MetricDiscrepancy, AuditLog
│   │   │   └── __init__.py         # Consolidated model exports
│   │   ├── schemas/                # Pydantic V2 Request & Response Data Transfer Objects
│   │   │   ├── activity.py         # PoliticalActivitySchema, IngestionJobSchema, EntityMatch
│   │   │   ├── candidacy.py        # CandidacyDetailSchema, AffidavitSummarySchema
│   │   │   ├── common.py           # IntegrityState, VerificationStatus, ProvenanceSchema
│   │   │   ├── comparison.py       # CandidateComparisonResponse, ComparisonMetricItem
│   │   │   ├── financial.py        # FinancialDisclosureResponse, FinancialSummarySchema
│   │   │   ├── health.py           # HealthCheckResponse
│   │   │   ├── legal.py            # LegalSummarySchema, CriminalCaseSchema
│   │   │   ├── legislative.py      # LegislativeTenureSchema, LegislativeMetricSchema
│   │   │   ├── politician.py       # PoliticianSummarySchema, PoliticianDetailResponse
│   │   │   ├── source.py           # SourceDetailSchema, MetricDiscrepancySchema
│   │   │   └── __init__.py         # Consolidated schema exports
│   │   ├── services/               # Domain Business Logic & Computational Orchestration
│   │   │   ├── ingestion/          # Authoritative Ingestion Pipeline Workers
│   │   │   │   ├── base_worker.py  # Abstract BaseIngestionWorker with job & error tracking
│   │   │   │   ├── news_worker.py  # Civic News Wire worker with strict entity resolution
│   │   │   │   ├── pib_worker.py   # Press Information Bureau (PIB) press release worker
│   │   │   │   ├── pipeline.py     # Master IngestionPipeline orchestrator
│   │   │   │   ├── prs_worker.py   # PRS MP Track & Lok Sabha questions worker
│   │   │   │   ├── sansad_neva_worker.py # Maharashtra Vidhan Sabha & NeVA worker
│   │   │   │   └── __init__.py     # Worker exports
│   │   │   ├── activity_service.py # Activities feed, timeline querying, ingestion trigger
│   │   │   ├── comparison_service.py # Normalized side-by-side metric comparison
│   │   │   ├── financial_service.py  # Asset aggregation & 5-state integrity calculations
│   │   │   ├── identity_resolution.py# Multi-field Indian politician entity matcher
│   │   │   ├── politician_service.py # Profile serialization, filtering & tier partitioning
│   │   │   └── source_service.py   # Provenance tracing & discrepancy audits
│   │   ├── main.py                 # FastAPI application factory, middleware, lifespan
│   │   └── __init__.py
│   ├── migrations/                 # Database Schema Migration Definitions
│   │   └── 001_initial_schema.sql  # Canonical SQLite DDL establishing all 25 tables
│   ├── tests/                      # Automated Backend Test Suite
│   │   ├── test_activities_and_ingestion.py # Ingestion & entity resolution test cases
│   │   ├── test_api.py             # HTTP endpoint integration tests
│   │   └── test_schemas.py         # Pydantic serialization & integrity validation tests
│   ├── .venv/                      # Isolated Python 3.11 Virtual Environment
│   ├── netalens.db                 # Primary SQLite 3 Database (520 KB)
│   ├── pyproject.toml              # Build tool & test configuration
│   └── requirements.txt            # Pinned Python package dependencies
│
├── frontend/                       # Next.js 16 Client Application
│   ├── src/
│   │   ├── app/                    # Next.js App Router
│   │   │   ├── globals.css         # Tailwind CSS v4 setup & stone institutional palette
│   │   │   ├── layout.tsx          # Root HTML structure, metadata & viewport
│   │   │   └── page.tsx            # Main Landing Page orchestrating all sections
│   │   ├── components/             # Reusable & Sectional UI Components
│   │   │   ├── CandidateComparisonTeaser.tsx # Objective comparison engine (Zero Winner)
│   │   │   ├── ConstituencyExplorer.tsx      # Tiered candidate directory & seat tabs
│   │   │   ├── FaqSection.tsx                # Citizen knowledge base & legal FAQ
│   │   │   ├── Footer.tsx                    # Article 19(1)(a) citation & gazette links
│   │   │   ├── Header.tsx                    # Institutional sticky header with cmd+K trigger
│   │   │   ├── Hero.tsx                      # Above-the-fold value prop & search trigger
│   │   │   ├── HowItWorksSection.tsx         # 3-step citizen verification workflow
│   │   │   ├── LiveCivicFeed.tsx             # Real-time activity stream & resolution sandbox
│   │   │   ├── PoliticianDetailModal.tsx     # Comprehensive report card modal with tabs
│   │   │   ├── PosterSimulator.tsx           # Interactive street poster OCR simulator
│   │   │   ├── QuickSearchModal.tsx          # Keyboard-navigable quick search dialog
│   │   │   ├── ReportCardAnatomy.tsx         # Visual breakdown of the 4 civic dimensions
│   │   │   ├── ScannerModal.tsx              # Camera/Image poster scan dialog & explanation
│   │   │   └── SourcingManifesto.tsx         # 6 Core integrity principles presentation
│   │   ├── data/                   # Client-side Static Verified Datasets
│   │   │   ├── mumbaiPoliticians.ts# Initial Mumbai 6 PC candidates & constituency metadata
│   │   │   └── tieredPoliticians.ts# National (Tier 1) & Local (Tier 3) verified profiles
│   │   ├── lib/                    # Shared Utilities & Network Clients
│   │   │   └── api.ts              # Fetch client communicating with FastAPI backend
│   │   └── types/                  # TypeScript Domain Interface Definitions
│   │       └── politician.ts       # PoliticianProfile, TraceableMetric, PoliticalActivity
│   ├── package.json                # Frontend package dependencies & scripts
│   ├── tsconfig.json               # TypeScript compiler configuration
│   └── next.config.mjs             # Next.js configuration
│
├── docs/                           # Comprehensive Forensic Audit & Architecture Documentation
│   ├── NETALENS_PRODUCT_OVERVIEW.md
│   ├── NETALENS_PROJECT_STRUCTURE.md
│   ├── NETALENS_FEATURE_INVENTORY.md
│   ├── NETALENS_DATABASE_AUDIT.md
│   ├── NETALENS_API_INTEGRATION_AUDIT.md
│   ├── NETALENS_UI_UX_AUDIT.md
│   ├── NETALENS_SECURITY_AUDIT.md
│   ├── NETALENS_GAPS_AND_ROADMAP.md
│   └── NETALENS_SYSTEM_ARCHITECTURE.md
│
├── scripts/                        # Automation & Administrative Utility Scripts
│   ├── append_tiered_politicians.py# Appends Tier 1 and Tier 3 data into SQLite DB
│   ├── create_activity_tables.py   # Synchronous DDL runner for activity & alias tables
│   ├── run_ingestion_pipeline.py   # Master runner executing all 4 ingestion workers
│   ├── seed_aliases.py             # Seeds 91 multilingual aliases and authority IDs
│   └── test_endpoints.py           # Quick HTTP verification across live endpoints
│
├── scratch/                        # Internal debugging scripts
│   ├── diagnose_python.ps1         # Python runtime diagnostic script
│   ├── fix_dates.js                # Timestamp formatting utility
│   └── inspect_db.py               # SQLite schema & row-count inspection script
│
├── ARCHITECTURE.md                 # Original Architecture Specification
├── DATABASE.md                     # Revision 4.0.0 Relational Specification
├── DATA_SOURCES.md                 # Public Records Sourcing Standard
├── DESIGN_SYSTEM.md                # UX4G & Civic Design Guidelines
├── README.md                       # Repository Onboarding Guide
└── ROADMAP.md                      # Phased Civic Implementation Roadmap
```

---

## 2. Technology Stack & Key Dependencies

### Frontend Framework:
- **Core:** Next.js 16.4.6 (`app` router architecture)
- **Runtime:** React 19.3.1, React-DOM 19.3.1
- **Language:** TypeScript 7.0.2
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss: ^4.3.5`, `postcss: ^8.5.32`)
- **Iconography:** Lucide React (`lucide-react: ^1.72.0`)
- **Design Standard:** Government of India User Experience (`ux4g-web-components: ^3.0.3`)

### Backend Framework:
- **Core:** FastAPI 0.162.6
- **Server:** Uvicorn 0.54.0 with standard async event loop
- **Language:** Python 3.11 (virtual environment at `backend/.venv`)
- **Data Validation:** Pydantic 2.14.3 and Pydantic-Settings 2.16.3
- **ORM / Database Access:** SQLAlchemy 2.0.38 with `aiosqlite: 0.22.1` and `asyncpg: 0.32.0`
- **Testing:** Pytest 9.2.0, Pytest-Asyncio 1.5.0, HTTPX 0.28.1

### Persistence:
- **Current Database:** SQLite 3 (`backend/netalens.db` — 520,192 bytes)
- **Engine Protocol:** `sqlite+aiosqlite:///backend/netalens.db`
- **Dialect Compatibility:** Designed with standard ANSI SQL & PostgreSQL 15+ compatible types (`CHAR(32)` UUIDs, `NUMERIC(16,2)` currency).

---

## 3. Runtime Port Allocations & Environmental Boundary Rules

| Service | Protocol | Host / Port | Environment Variable | Rule & Boundary |
|---|---|---|---|---|
| **Next.js Frontend** | HTTP / React Server | `http://localhost:3028` | `-p 3028` | **Fixed port 3028**. Must never collide with port 3000. |
| **FastAPI Backend** | HTTP REST JSON | `http://127.0.0.1:8000` | `NEXT_PUBLIC_API_URL` | **Fixed port 8000**. Cross-origin requests allowed from 3028. |
| **Reserved System Port** | System Host | `http://localhost:3000` | N/A | **STRICT BOUNDARY**: Must NOT be touched, stopped, or queried. |
