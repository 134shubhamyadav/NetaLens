# NetaLens (नेता लेंस) — Capability Matrix, Gaps & Engineering Roadmap

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. Political Intelligence Capability Matrix

Every capability is evaluated based on actual working implementation and database verification:

| Capability Domain | Sub-Capability | Current Status | Empirical Evidence & Findings |
|---|---|---|---|
| **Politician Profiles** | Tiered Monitored Registry (Tiers 1, 2, 3) | **`WORKING`** | 16 politicians fully seeded in SQLite DB and frontend dataset. |
| | Vernacular Names (Devnagari HI/MR) | **`WORKING`** | Hindi and Marathi names stored and searchable in DB and UI. |
| | Biographical Data (Age, Education) | **`WORKING`** | Stored in `politicians` and `education_credentials`. |
| **Political Parties** | Recognized Party Records | **`WORKING`** | 5 parties (BJP, INC, SSUBT, SHS, NCP) with symbols and abbreviations. |
| | Time-Bounded Affiliations | **`WORKING`** | `politician_party_affiliations` tracks party membership per leader. |
| **Constituencies** | Lok Sabha & Vidhan Sabha Seats | **`WORKING`** | 16 seats with delimitation year, state, reservation status. |
| | Mumbai 6 PC Seat Breakdown | **`WORKING`** | Interactive constituency selector with voter estimates and key areas. |
| **Election History** | Historical Contests Contested | **`WORKING`** | `election_candidacies` models elections and seats. |
| | Vote Counts & Vote Shares | **`PARTIALLY WORKING`** | Schema supports `votes_received` and `vote_share_percentage`; populated for 2024 candidacies. |
| **Candidate Affidavits** | ECI Form 26 Sworn Filings | **`WORKING`** | Sourced PDF URLs and declaration dates indexed in `affidavits`. |
| | Versioning & Supersession | **`PARTIALLY WORKING`** | Schema has `version_number` and `supersedes_affidavit_id`; all current records are version 1. |
| **Financial Disclosures** | Normalized Movable / Immovable Assets | **`WORKING`** | 98 financial metrics in INR with owner (`SELF`, `SPOUSE`, `DEPENDENT`). |
| | 5-State Explicit Nullability | **`WORKING`** | Enforces `DECLARED_VALUE`, `DECLARED_ZERO`, `NOT_DISCLOSED`, etc. |
| | Calculated Totals Component Provenance | **`WORKING`** | `financial_metric_components` links total assets to constituent lines. |
| **Criminal Disclosures** | Disclosed FIRs & Trial Proceedings | **`WORKING`** | 28 criminal cases across candidates with sections, police stations, courts. |
| | Cognizability & Outcome Classification | **`WORKING`** | Explicit `COGNIZABLE`/`NON_COGNIZABLE`, `CHARGES_FRAMED`/`PENDING_TRIAL`. |
| | Procedural Event History | **`NOT IMPLEMENTED`** | Table `criminal_case_events` exists in DB but has 0 rows. |
| **Parliamentary Activity** | Lok Sabha MP Attendance & Questions | **`WORKING`** | PRS metrics indexed; 18th Lok Sabha questions and debates ingested. |
| | Starred vs Unstarred Questions | **`WORKING`** | Ingested via `PRSWorker` from Digital Sansad and PRS. |
| | Private Member Bills & Debates | **`WORKING`** | Ingested for MPs (Arvind Sawant, Rahul Gandhi, Varsha Gaikwad). |
| | Executive Role Exemption Tracking | **`WORKING`** | Ministers modeled in `executive_roles`; questions tracked as executive exemption. |
| **MLA Activity** | Maharashtra Vidhan Sabha Business | **`WORKING`** | Questions, Calling Attention motions ingested via `SansadNevaWorker`. |
| **Political Activities** | Unified Activity Timeline Stream | **`WORKING`** | 24 activities indexed with deduplication via `external_reference_id`. |
| | Category Filtering | **`WORKING`** | Filtering by `LEGISLATIVE`, `EXECUTIVE`, `POLICY`, `CONSTITUENCY`. |
| | Ingestion Job Telemetry | **`WORKING`** | 4 workers tracked in `ingestion_jobs` with record counts and timestamps. |
| **Entity Resolution** | Multi-Field Corroborated Matcher | **`WORKING`** | Normalizes honorifics; boosts party (+0.10) & seat (+0.10); rejects score < 0.80. |
| | Ambiguity Protection | **`WORKING`** | Verified: bare surname `"Patil"` rejected as ambiguous. |
| **Civic News Wire** | Verified News Ingestion | **`WORKING`** | Ingests verified ground audits; rejects low-confidence matches. |
| **Constituency Development** | MPLADS / Local Fund Utilisation | **`PLANNED BUT NOT IMPLEMENTED`** | Mentioned in schema design; no dedicated MPLADS API or table yet. |
| **Politician Comparison** | Side-by-Side Dual Ledger (Zero Winner) | **`WORKING`** | Objective comparison active in frontend and `/api/v1/compare`. |
| **Poster Scanner OCR** | Multimodal Poster Simulator | **`WORKING`** | Interactive bounding-box simulation on campaign imagery. |
| | Native Computer Vision / OCR Pipeline | **`MOCK DATA`** | Uses text-hint heuristics against 16 politicians; native Tesseract/Vision API not connected. |
| **Plain-Language Law** | Criminal Legal Section Explanations | **`WORKING`** | Bilingual plain-language explanations for IPC 143, 188, 500 with fallback. |
| **Source Provenance** | Granular Citations & Discrepancies | **`WORKING`** | Direct document URLs, page/schedule citations on every metric. |

---

## 2. Most Significant Architectural Gaps

### Gap 1: Real Computer Vision Pipeline in Poster Scanner
- **Current State:** `POST /api/v1/scan/poster` performs text matching on candidate hints and filenames, returning structured simulated bounding boxes.
- **Envisioned Product:** A true multimodal pipeline (Tesseract OCR / Google Cloud Vision API / PyTorch-based emblem classifier) that takes arbitrary user camera photos, crops candidate faces, extracts Marathi/Hindi text from complex outdoor lighting, and identifies unregistered candidates.

### Gap 2: Client-Side Static Dataset vs Backend Query Synchronization
- **Current State:** The frontend renders main directory cards and quick search from `mumbaiPoliticians.ts` (16 politicians), while the backend maintains the same 16 politicians in SQLite (`backend/netalens.db`).
- **Envisioned Product:** The frontend directory should execute an async `fetch('/api/v1/politicians')` on mount with SWR or React Query, using the static dataset purely as an offline fallback.

### Gap 3: Automated Recurring Cron for Ingestion Workers
- **Current State:** Ingestion workers (`PIBWorker`, `PRSWorker`, `SansadNevaWorker`, `CivicNewsWorker`) run via manual trigger (`POST /api/v1/ingestion/trigger`) or standalone script (`scripts/run_ingestion_pipeline.py`).
- **Envisioned Product:** An automated background scheduler (e.g. APScheduler, Celery, or systemd timer) that polls PIB RSS feeds daily, Lok Sabha question papers after every sitting, and NeVA assembly journals weekly.

### Gap 4: Unpopulated Advanced Schema Tables
- **Current State:** Four tables in the database currently have 0 rows:
  - `criminal_case_events` (Step-by-step hearing history)
  - `metric_discrepancies` (Automated discrepancy flagger between ECI and ADR)
  - `politician_profile_facts` (EAV extension table)
  - `provenance_audit_logs` (Manual verification audit trail)
- **Envisioned Product:** Populate `criminal_case_events` with eCourts case status data and seed discrepancy audits between ECI and ADR where transcription differences occur.

### Gap 5: MPLADS (Member of Parliament Local Area Development Scheme) Ingestion
- **Current State:** Not implemented.
- **Envisioned Product:** Integration with `mplads.gov.in` and Open Government Data (`data.gov.in`) to show exact rupee allocation, project recommendations, and unspent balances per MP.

---

## 3. Phased Engineering Roadmap

```
+--------------------------------------------------------------------------------------------------+
|                                    NetaLens Phased Roadmap                                       |
+--------------------------------------------------------------------------------------------------+
| Phase 1: Institutional Unslop & Multi-Tier Foundation           [COMPLETED]                      |
| Phase 2: Relational Integrity & Authoritative Ingestion Pipeline [COMPLETED]                    |
| Phase 3: Client-Server Full Asynchronous Binding                [NEXT PRIORITY]                  |
| Phase 4: Production OCR & Multi-lingual Vision Engine           [FUTURE PHASE]                   |
| Phase 5: National Expansion & MPLADS Expenditure Tracking       [FUTURE PHASE]                   |
+--------------------------------------------------------------------------------------------------+
```

### Phase 3: Client-Server Full Asynchronous Binding (Next Priority)
1. Wire `ConstituencyExplorer.tsx` to directly consume `fetchBackendPoliticians()`.
2. Wire `CandidateComparisonTeaser.tsx` to consume `fetchBackendComparison(c1, c2)`.
3. Add API key authentication to `POST /api/v1/ingestion/trigger`.
4. Add rate limiting middleware (`slowapi`) to public endpoints.

### Phase 4: Production OCR & Vision Pipeline
1. Integrate Tesseract OCR or Vision API in `backend/app/services/ocr_service.py`.
2. Implement candidate facial feature embeddings using a lightweight local model.
3. Support direct photo uploads from mobile camera streams with real bounding box coordinates.

### Phase 5: National Scale & MPLADS Tracking
1. Expand from 16 pilot politicians to all 543 Lok Sabha MPs and 288 Maharashtra MLAs.
2. Build dedicated `MPLADSWorker` ingesting expenditure data from `data.gov.in`.
3. Populate `criminal_case_events` via eCourts API / National Judicial Data Grid (NJDG).
