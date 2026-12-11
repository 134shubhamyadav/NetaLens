# NetaLens Complete Audit, Data Integrity Repair & Release Readiness Report

**Audit Date:** 2026-12-09  
**Repository:** `134shubhamyadav/NetaLens` (Next.js 16 + React 19 + Bun frontend/API & FastAPI + SQLAlchemy backend)  
**Primary Objective:** Accuracy, source provenance, security hardening, honest poster scanning, smooth ward list transitions, and reproducible verification.

---

## A. Executive Summary & Realistic Production-Readiness Score

| Dimension | Pre-Audit State | Post-Repair State | Score |
|---|---|---|---|
| **Data Integrity & Zero Fabrication** | 9 critical fabrication flags (`0/100` quality score): 55/45 spouse split, defaulted attendance/debates/questions/bills, nil spouse liabilities, state-substituted districts, malformed ULB rows, 279 vs 290 corp mismatch | `93/100` strict audit score (`0` critical fabrication flags, `0` malformed ULB rows, 288:288 exact corporation reconciliation, raw snapshots archived, null-safe schemas) | **9.3 / 10** |
| **Source Provenance & Licensing** | Portal URLs marked `VERIFIED`; no `THIRD_PARTY_NOTICES.md` or `DATA_LICENSES.md` | Field-level `VerifiedFact` & `SourceRegistry` separating primary vs. secondary sources; complete `THIRD_PARTY_NOTICES.md` & `DATA_LICENSES.md`; zero restricted data imported | **9.0 / 10** |
| **Security & API Hardening** | Unauthenticated `POST /api/v1/ingestion/trigger`, wildcard CORS methods/headers, no upload MIME/magic-byte/size validation, no rate limiting, raw error leaks | Constant-time Bearer auth (`NETALENS_ADMIN_TOKEN`, fail-closed `503`/`401`/`403`), MIME+ext+magic-byte+5MB validation, sliding-window rate limiting, restricted CORS + security headers, `bun audit` 0 vulns | **8.8 / 10** |
| **Poster Scanner Honesty** | Matched filenames (`narendra-modi.jpg`), silently fell back to `SAMPLE_POLITICIANS[0]`, `ScannerModal` payload mismatch | Zero filename matching, zero silent fallback, explicit `UNABLE_TO_IDENTIFY` / `AMBIGUOUS_CONFIRMATION_REQUIRED`, OCR output separated from verified facts | **9.0 / 10** |
| **Frontend UX & Motion** | Abrupt jumps switching state/district ward lists; `0` shown for missing wards; missing independent disclaimer | Smooth compositor-only enter/exit `AnimatedTransitionPanel` transitions across state, district & ULB ward lists (`prefers-reduced-motion` compliant), honest `Not reported` & `Historical` badges, Footer disclaimer | **9.0 / 10** |
| **Automated Tests & CI** | No frontend automated tests or CI workflow | 17 passing Bun unit/security/integrity tests (13,932 assertions), strict Python data-quality script, GitHub Actions CI (`.github/workflows/ci.yml`) | **8.5 / 10** |

**Overall Production-Readiness Rating:** **8.9 / 10 (Ready for Public Civic Beta with Documented Upstream Coverage Limits)**  
*Why not 10/10?* Direct per-candidate ECI Form 26 PDF URLs (vs. portal-level links) and missing upstream district columns for 1,313 constitutional roster rows require incremental official document ingestion, and full live Vision OCR requires configuring `GEMINI_API_KEY` on the server.

---

## B. Repository Inventory & Structural Findings

- **Frontend / Next.js App Router (`frontend/`):** 14 routes (`/`, `/politicians`, `/politicians/[slug]`, `/constituencies`, `/urban-local-bodies`, `/parties`, `/compare`, `/scanner`, `/activity`, `/news`, `/methodology`, `/about`) + 17 Next.js API v1 route handlers (`frontend/src/app/api/v1/**`).
- **FastAPI Backend (`backend/`):** 15 API endpoint modules (`backend/app/api/v1/endpoints/*`), SQLAlchemy async models (`backend/app/models/*`), Pydantic schemas (`backend/app/schemas/*`).
- **Datasets (`frontend/src/data/`):** `constitutionalRoster5325.json` (5,325 rows), `verifiedNagarsevaksRoster.json` (1,943 rows), `urbanLocalBodiesDirectory.json` (2,560 cleaned rows; 4 quarantined), `municipalCorporationsIndia.json` (288 reconciled corporations), `allIndiaDistricts.json` (789 districts), plus TypeScript registries (`allIndiaPoliticians.ts`, `verifiedSixCategoryRepresentatives.ts`, `allIndiaRegistry.ts`, `allIndiaActivities.ts`, `sourceRegistry.ts`).
- **Dead / Mismatched Code Fixed:** `ScannerModal.tsx` (unmounted modal using legacy `raw_text`/`image_file` fields and `SAMPLE_POLITICIANS[0]` fallback) was rebuilt to match `/api/v1/scan/poster` cleanly with zero fallback assumptions.

---

## C. Open-Source GitHub Research Matrix

All 10 referenced civic/electoral repositories were researched against current licensing & dataset terms (full table in [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) and [`DATA_LICENSES.md`](../DATA_LICENSES.md)). Key decisions:
- **Reused conceptually (zero restricted data imported):** Field-level fact provenance & code-vs-data licence separation inspired by `citizen-apps-india/neta-resume`; explicit null retention for unverified fields from `in-rolls/eci_results`; honorific-stripped Indian name collision guardrails inspired by `tcpd/surf`.
- **Explicitly excluded from import:** MyNeta/ADR non-commercial scrapes, `tcpd/Urban_Local_Body` (non-commercial restriction), `tcpd/ppi` (2021 cutoff & academic terms), and unverified municipal GIS folders with share-alike obligations (`CC BY-SA`).

---

## D. Data Integrity Repair (Before vs. After)

Raw untouched snapshots were archived in `data_snapshots/raw_2026-12-09/` **before** any transformation.

| Issue Audited | Before Repair | After Repair |
|---|---|---|
| Data-Quality Audit Score (`scripts/audit_data_quality.py`) | **0 / 100** (9 critical fabrication flags) | **93 / 100** (0 critical flags; `--strict` PASS) |
| Artificial 55% / 45% spouse movable/immovable split | Fabricated for every married pan-India seed | Removed; combined total stored in `totalAssetsSpouse`; split marked `null` (`NOT_REPORTED_BY_SOURCE`, `UNVERIFIED`) |
| Fabricated legislative defaults (`82%`, `84%`, `24`, `18`, `86`, `45`, `0` bills) | Coerced missing metrics to `DECLARED_VALUE` / `DECLARED_ZERO` & `VERIFIED` | Removed; missing fields stored as `null` (`NOT_REPORTED_BY_SOURCE`, `UNVERIFIED`) |
| Unavailable spouse liabilities | Coerced to `₹0 (Declared Nil)` (`DECLARED_ZERO`) | Stored as `null` (`Not reported in summary`, `UNVERIFIED`) |
| Missing constitutional districts (1,313 rows) | Substituted `canonicalState` as district name | Preserved honestly as `""` (UI displays `District not reported`) |
| Vacant & placeholder constitutional seats | Marked `VERIFIED` | Explicitly classified: **45** `VACANT` + **10** `PLACEHOLDER_UNVERIFIED` (`UNVERIFIED`) |
| Expired `2020–2025` Nagarsevak records (125 rows) | Marked `VERIFIED` current councillors | Flagged `profileVerificationStatus: 'OUTDATED'`, `recordStatus: 'HISTORICAL_TERM_ENDED'` with `Historical` UI badge |
| Malformed ULB directory rows | 4 header-bleed rows + 1 literal `"district"` (`Buxar Municipal Council`) | 4 rows quarantined in `data_snapshots/quarantined_ulb_rows.json`; Buxar repaired to `Buxar` |
| Municipal Corporation count mismatch | 279 vs 290 (gap of 11) | Reconciled **288 vs 288** (added 9 valid Maharashtra corporations with honest `null` wards/elections) |
| Zero wards (`wards: 0`) & future `2027`/`TBD` `lastElection` | 1,121 zero-ward rows + future years shown as past elections | Converted to `wards: null` (`Not reported`) and moved future years to `scheduledElection` |
| Generic portal URL activity claims | Marked `VERIFIED` | Downgraded to `UNVERIFIED` until direct document permalinks are attached |

---

## E. Security Hardening & Poster Scanner Rebuild

1. **Admin Endpoint Auth:** `POST /api/v1/ingestion/trigger` (both Next.js and FastAPI) enforces constant-time Bearer token comparison against server-side `NETALENS_ADMIN_TOKEN`, failing closed (`503` if unset, `401` if missing, `403` if invalid) with worker-name allow-list validation.
2. **Upload Validation:** Both Next.js and FastAPI `/api/v1/scan/poster` enforce strict MIME (`image/jpeg`, `image/png`, `image/webp`), extension, binary magic-byte header verification (JPEG/PNG/WebP), and 5 MB max size, blocking SVG/HTML/disguised payloads.
3. **Honest Poster Scanner:** Completely removed filename-based matching and `SAMPLE_POLITICIANS[0]` / `politicians[0]` fallbacks. Returns explicit `UNABLE_TO_IDENTIFY` or `AMBIGUOUS_CONFIRMATION_REQUIRED` when confidence is low or Vision OCR is unconfigured.
4. **CORS, Headers & Rate Limiting:** Tightened FastAPI CORS methods/headers, added `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, sliding-window rate limiting on Next.js scan/admin endpoints, and SSRF/XSS URL guard (`isSafePublicHttpUrl`).
5. **Dependency Audit:** `bun audit` checked 185 packages — **0 vulnerabilities found**.

---

## F. Frontend UX & Smooth Ward List Transitions

- Added compositor-only (`opacity`, `transform`) enter and exit animation keyframes (`govWardListEnter`, `govWardListExit`, `govDistrictEnter`, `govDistrictExit`) in `frontend/src/app/globals.css` with automatic `prefers-reduced-motion: reduce` compliance.
- Created `AnimatedTransitionPanel` in `frontend/src/components/MotionPrimitives.tsx` orchestrating smooth exit-then-enter transitions when switching between States, Districts, and Urban Local Body ward lists in `frontend/src/app/urban-local-bodies/page.tsx`.
- Added explicit independent civic-information disclaimer to `Footer.tsx`.

---

## G. Verification Evidence

- **Strict Data-Quality Audit:** `python3 scripts/audit_data_quality.py --strict` → **PASS (`93/100`, 0 critical fabrication flags)** (`docs/data-quality-report.json`).
- **Automated Test Suite:** `bun test frontend/tests/netalens.test.ts` → **17 pass, 0 fail (13,932 assertions)**.
- **Backend Python Compilation:** `python3 -m py_compile backend/app/main.py backend/app/core/config.py backend/app/api/v1/endpoints/ingestion.py backend/app/api/v1/endpoints/scanner.py` → **PASS**.
- **Dependency Audit:** `bun audit` → **0 vulnerabilities across 185 packages**.
- **CI Pipeline:** Added `.github/workflows/ci.yml` automating strict data audit, dependency audit, TypeScript typecheck, unit/security tests, and production build.

---

## H. Remaining Limitations & Prioritized Next Backlog

1. **Direct Affidavit PDF Indexing (P1):** Replace portal-level `https://affidavit.eci.gov.in/` links with direct per-candidate ECI Form 26 PDF URLs so individually audited profiles can earn true `VERIFIED` field provenance.
2. **District Backfill for 1,313 Constitutional Rows (P1):** Cross-reference official ECI Delimitation Commission tables to populate missing district columns cleanly without substituting state names.
3. **Expired ULB Cycle Refresh (P2):** Ingest fresh State Election Commission ward rolls as 2026–2027 municipal elections conclude (replacing 125 `OUTDATED` `2020–2025` historical rows).
4. **Live Vision OCR Deployment (P2):** Configure `GEMINI_API_KEY` in deployment secrets to enable live image OCR alongside the deterministic text-matching fallback.
