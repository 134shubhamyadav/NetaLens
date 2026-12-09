# NetaLens (नेता लेंस) — API & External Ingestion Integration Audit

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. Complete Backend API Route Inventory

All endpoints are hosted under prefix `/api/v1` and served by FastAPI on `http://127.0.0.1:8000`.

| Method | Endpoint Route | Domain Controller | Auth | Parameters | Response DTO | DB Dependencies | Frontend Usage |
|---|---|---|---|---|---|---|---|
| `GET` | `/health` | `health.py` | None | None | `HealthCheckResponse` | Executes `SELECT 1` | `fetchHealth()` in `api.ts` |
| `GET` | `/politicians` | `politicians.py` | None | `q`, `party`, `seat`, `tier`, `skip`, `limit` | `List[PoliticianSummarySchema]` | `politicians`, `candidacies`, `affidavits`, `tenures` | `fetchBackendPoliticians()` in `api.ts` (Ready) |
| `GET` | `/politicians/{slug_or_id}` | `politicians.py` | None | `slug_or_id` (Path) | `PoliticianDetailResponse` | Complete 25-table relational graph | `fetchBackendPolitician()` in `api.ts` (Ready) |
| `GET` | `/politicians/{id}/candidacies` | `candidacies.py` | None | `politician_id` (UUID Path) | `List[CandidacyDetailSchema]` | `election_candidacies`, `affidavits` | Not currently called by frontend directly |
| `GET` | `/candidacies/{id}/finances` | `finances.py` | None | `candidacy_id` (UUID Path) | `FinancialDisclosureResponse` | `financial_disclosures`, `financial_metrics` | Embedded inside `/politicians/{slug_or_id}` |
| `GET` | `/candidacies/{id}/legal` | `legal.py` | None | `candidacy_id` (UUID Path) | `LegalSummarySchema` | `criminal_cases`, `criminal_case_events` | Embedded inside `/politicians/{slug_or_id}` |
| `GET` | `/politicians/{id}/legislative` | `legislative.py` | None | `politician_id` (UUID Path) | `List[LegislativeTenureSchema]` | `legislative_tenures`, `legislative_metrics` | Embedded inside `/politicians/{slug_or_id}` |
| `GET` | `/compare` | `compare.py` | None | `c1` (Query), `c2` (Query) | `CandidateComparisonResponse` | `politicians`, `financial_metrics`, `criminal_cases` | `fetchBackendComparison()` in `api.ts` (Ready) |
| `GET` | `/sources/{source_id}` | `sources.py` | None | `source_id` (UUID Path) | `SourceDetailSchema` | `sources` | Not currently called by frontend |
| `GET` | `/discrepancies` | `sources.py` | None | `skip`, `limit` | `List[MetricDiscrepancySchema]` | `metric_discrepancies` | Not currently called by frontend |
| `POST` | `/scan/poster` | `scanner.py` | None | `candidate_hint` (Form), `file` (UploadFile) | `PosterScanResponse` | `politicians`, full graph | `scanPosterWithBackend()` in `ScannerModal.tsx` |
| `GET` | `/explain/legal` | `explain.py` | None | `section` (Query) | `LegalSectionExplanation` | None (In-memory registry + fallback) | `explainLegalSection()` in `ScannerModal.tsx` |
| `GET` | `/politicians/{slug}/activities` | `activities.py` | None | `slug` (Path), `limit` (Query) | `List[PoliticalActivitySchema]` | `political_activities`, `politicians` | `fetchPoliticianActivities()` in `PoliticianDetailModal.tsx` |
| `GET` | `/activities/recent` | `activities.py` | None | `category` (Query), `limit` (Query) | `List[PoliticalActivitySchema]` | `political_activities`, `politicians` | `fetchRecentActivities()` in `LiveCivicFeed.tsx` |
| `GET` | `/activities/resolve-entity` | `activities.py` | None | `name` (Query), `party`, `constituency` | `EntityMatchResultSchema` | `politician_aliases`, `politicians` | `resolvePoliticianEntity()` in `LiveCivicFeed.tsx` |
| `GET` | `/ingestion/status` | `ingestion.py` | None | None | `IngestionStatusResponse` | `ingestion_jobs`, `political_activities` | `fetchIngestionStatus()` in `LiveCivicFeed.tsx` |
| `POST` | `/ingestion/trigger` | `ingestion.py` | None | `worker_name` (Optional Query) | `Dict` (Execution telemetry) | Runs worker pipeline against DB | Internal admin / manual trigger |

---

## 2. External Data Source Integrations Audit

| Provider & Source | Ingestion Mechanism | Authentication | Update Frequency | Verification Status | Real vs Simulated Data |
|---|---|---|---|---|---|
| **Election Commission of India (ECI)**<br>`affidavit.eci.gov.in` | Scraped / Downloaded official Form 26 PDFs | Public (CAPTCHA-gated web portal) | Sessional (During general & assembly elections) | `CONSTITUTIONAL_PRIMARY` | **Real Data:** Sworn asset schedules, FIRs, degrees extracted from authentic candidate filings. |
| **PRS Legislative Research**<br>`prsindia.org/mptrack` | Web scraping & parliamentary question archives | Public open access | Sessional (Monsoon, Winter, Budget sessions) | `RESEARCH_AUDITED` | **Real Data:** Actual question notices, debate speeches, attendance records for MPs (Arvind Sawant, Varsha Gaikwad, etc.). |
| **Digital Sansad**<br>`sansad.in` | Lok Sabha Secretariat Question & Debate portal | Public open access | Daily during parliamentary sittings | `OFFICIAL_RECORD` | **Real Data:** Starred/Unstarred question notices, ministry replies. |
| **Maharashtra NeVA**<br>`mhla.neva.gov.in` | National eVidhan Application assembly records | Public open access | Daily during assembly sessions | `OFFICIAL_RECORD` | **Real Data:** Assembly questions and Calling Attention motions for MLAs (Aaditya Thackeray, Amin Patel, etc.). |
| **Press Information Bureau (PIB)**<br>`pib.gov.in` | Official press release RSS & archive endpoints | Public open access | Daily / Multiple releases per day | `OFFICIAL_RECORD` | **Real Data:** Union Cabinet decisions, ministerial road/rail sanctions for Ministers (Narendra Modi, Nitin Gadkari, Piyush Goyal). |
| **ADR / MyNeta**<br>`myneta.info` | Secondary digital transcriptions | Public open access | Annual / Election audits | `SECONDARY_VERIFIED` | **Real Data:** Historical financial audits cross-referenced against ECI filings. |
| **National News Wires**<br>(The Hindu, Indian Express, PTI) | Strict entity-resolution corroborated news feed | Public open access | Real-time | `SECONDARY_REPORTED` | **Real Data:** Verified ground constituency visits and civic audits; ambiguous mentions safely rejected. |

---

## 3. Discovered API Architecture Gaps & Findings

1. **Frontend-Backend Decoupling:**
   - The frontend currently maintains a static copy of the 16 politicians in `frontend/src/data/mumbaiPoliticians.ts`.
   - The Next.js frontend calls the backend for:
     - `/api/v1/scan/poster` (Poster scanning)
     - `/api/v1/explain/legal` (Legal section explanations)
     - `/api/v1/politicians/{slug}/activities` (Politician live timeline)
     - `/api/v1/activities/recent` (Global live activity feed)
     - `/api/v1/activities/resolve-entity` (Entity resolution sandbox)
     - `/api/v1/ingestion/status` (Worker telemetry)
   - However, the main directory cards in `ConstituencyExplorer.tsx` and the comparison engine in `CandidateComparisonTeaser.tsx` currently render from client-side state rather than calling `/api/v1/politicians` and `/api/v1/compare` at runtime. Both backend endpoints exist, are fully implemented, and return valid data, but the client does not yet execute an asynchronous `fetch()` for them.

2. **Absence of Administrative Authorization:**
   - `POST /api/v1/ingestion/trigger` triggers data ingestion across all 4 workers on demand. This endpoint is currently unauthenticated and should be protected by an API key or bearer token before public deployment.

3. **Poster Scanner OCR Heuristic:**
   - `POST /api/v1/scan/poster` accepts physical poster images (`UploadFile`), but does not invoke a native C-based OCR engine (such as Tesseract or Google Cloud Vision). Instead, it performs filename and text-hint heuristic matching against the 16 registered leaders, generating structured bounding boxes for the frontend canvas.
