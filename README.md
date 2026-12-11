# NetaLens — Independent Indian Civic & Public-Representative Registry

**Disclaimer:** NetaLens is an independent, non-partisan civic-information platform. It is **not** an official website of the Government of India, the Election Commission of India (ECI), Parliament of India, or any State Election Commission.

NetaLens organizes public electoral rosters, Form 26 affidavit summaries, Urban Local Body (ULB) directories, and source citations across all 28 States and 8 Union Territories under a strict **Zero-Fabrication & Zero-Winner Standard**.

---

## Key Capabilities & Data Integrity Standards

- **Strict Nullability (Zero Fabrication):** Missing values are explicitly represented as `null` (`NOT_REPORTED_BY_SOURCE` / `Not available`) and never coerced to `0`, `₹0`, or estimated percentage splits.
- **Field-Level Provenance (`VerifiedFact` & `SourceRegistry`):** Every record distinguishes primary statutory portals (ECI, Digital Sansad, NeVA, SECs, MoHUA, MoPR) from secondary research trackers (PRS Legislative Research) and clearly labels records as `VERIFIED`, `PARTIALLY_VERIFIED`, `OUTDATED` (e.g., ended `2020–2025` municipal terms), or `UNVERIFIED` (e.g., unindexed placeholder seats or generic portal references).
- **Honest Campaign Poster Scanner:** Validates uploaded images via MIME type, file extension, binary magic-byte header signature (JPEG/PNG/WebP), and 5 MB size cap. **Never** matches candidates from filenames and **never** falls back to a default politician when OCR fails or confidence is below 72%.
- **Smooth State → District → Ward Navigation:** Interactive Urban Local Bodies explorer with smooth enter/exit transitions when switching between state district grids and ward-level Nagarsevak lists (`prefers-reduced-motion` compliant).
- **Zero-Winner Standard:** Side-by-side comparisons display parallel disclosures without partisan scores, grades, or rankings. Pending criminal cases are always distinguished from judicial convictions.

---

## Architecture

- **`frontend/` (Next.js 16 + React 19 + Tailwind CSS + Bun):** Public portal pages, static audited registries, and Next.js `/api/v1/*` route handlers.
- **`backend/` (FastAPI + Async SQLAlchemy):** Optional relational API service with hardened CORS, security headers, authenticated ingestion trigger, and magic-byte validated poster scanner.
- **`scripts/`:**
  - `scripts/audit_data_quality.py`: Reproducible data-quality validation pipeline outputting `docs/data-quality-report.json` (`--strict` mode enforced in CI).
  - `scripts/clean_reconcile_ulb_data.py`: Reproducible ULB cleaning, quarantine, and corporation reconciliation pipeline reading from untouched raw snapshots in `data_snapshots/raw_2026-12-09/`.

---

## Environment Configuration

Copy `.env.example` to `.env.local` (never commit secrets):

```bash
# Optional: enables server-side live Vision OCR on /api/v1/scan/poster and contextual civic prose
GEMINI_API_KEY=

# Optional: enables authenticated POST /api/v1/ingestion/trigger (fails closed 503 if empty)
NETALENS_ADMIN_TOKEN=
```

---

## Development, Testing & Verification

```bash
# 1. Install dependencies
bun install

# 2. Run strict data-quality audit
python3 scripts/audit_data_quality.py --strict

# 3. Run automated unit, data-integrity & security tests
bun test frontend/tests/netalens.test.ts

# 4. Typecheck & build production bundle
bun run --filter=netalens-frontend lint
bun run --filter=netalens-frontend build

# 5. Start development server on port 3000
bun run dev
```

---

## Licensing, Attribution & Audit Reports

- Application code and third-party datasets are governed by separate terms. See [`DATA_LICENSES.md`](./DATA_LICENSES.md) and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) before redistributing any dataset.
- Full repository audit, before/after data repair metrics, and release readiness scorecard: [`docs/AUDIT_AND_RELEASE_REPORT.md`](./docs/AUDIT_AND_RELEASE_REPORT.md).
