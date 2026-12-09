# NetaLens (नेता लेंस) — Database & Schema Audit

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  
**Database File:** `backend/netalens.db` (SQLite 3, File Size: 520,192 bytes)  
**ORM:** SQLAlchemy 2.0.38 (Async via `aiosqlite`)  

---

## 1. Database Table Summary & Row Counts

The primary database contains **25 relational tables**:

| # | Table Name | Row Count | Primary Key | Description / Purpose |
|---|---|---|---|---|
| 1 | `politicians` | **16** | `id` (CHAR 32) | Core representative identities across Tiers 1, 2, and 3 |
| 2 | `political_parties` | **5** | `id` (CHAR 32) | Recognized parties (BJP, INC, SSUBT, SHS, NCP) |
| 3 | `representation_seats` | **16** | `id` (CHAR 32) | Lok Sabha & Vidhan Sabha constituencies |
| 4 | `elections` | **2** | `id` (CHAR 32) | General Election 2024 (Lok Sabha) & Assembly Election 2019/2024 |
| 5 | `election_candidacies` | **16** | `id` (CHAR 32) | Candidacy contested by a politician in an election seat |
| 6 | `affidavits` | **16** | `id` (CHAR 32) | ECI Form 26 sworn affidavit filings (with versioning) |
| 7 | `sources` | **3** | `id` (CHAR 32) | Authoritative publishers (ECI, ADR MyNeta, PRS) |
| 8 | `metric_provenances` | **20** | `id` (CHAR 32) | Granular document, page, URL, and verification tracking |
| 9 | `financial_disclosures` | **16** | `id` (CHAR 32) | Normalized financial filing container per affidavit |
| 10 | `financial_metrics` | **98** | `id` (CHAR 32) | Itemized assets, movable/immovable, liabilities with 5-state integrity |
| 11 | `financial_metric_components`| **4** | Composite (`calculated_metric_id`, `component_metric_id`) | Provenance linkages for calculated total assets/liabilities |
| 12 | `criminal_cases` | **28** | `id` (CHAR 32) | Disclosed FIRs, court names, sections, stage, cognizability |
| 13 | `criminal_case_events` | **0** | `id` (CHAR 32) | Procedural event timeline (hearings, bail, charges framed) |
| 14 | `education_credentials` | **17** | `id` (CHAR 32) | Declared degrees, institutions, and completion years |
| 15 | `legislative_tenures` | **16** | `id` (CHAR 32) | Segmented legislative house terms (17th/18th Lok Sabha, 14th Vidhan Sabha) |
| 16 | `legislative_benchmarks` | **3** | `id` (CHAR 32) | Chamber-wide averages (National & State attendance/questions averages) |
| 17 | `legislative_metrics` | **48** | `id` (CHAR 32) | Attendance %, questions asked, debates, private member bills |
| 18 | `executive_roles` | **6** | `id` (CHAR 32) | Ministerial portfolios (Prime Minister, Home Minister, CM, Deputy CM) |
| 19 | `politician_aliases` | **91** | `id` (CHAR 32) | Multilingual name variants (EN/HI/MR) & official authority IDs (ECI/Sansad/NeVA) |
| 20 | `political_activities` | **24** | `id` (CHAR 32) | Unified activity timeline (questions, debates, cabinet announcements) |
| 21 | `ingestion_jobs` | **4** | `id` (CHAR 32) | Background worker sync logs, telemetry, record counts |
| 22 | `politician_party_affiliations`| **16** | `id` (CHAR 32) | Time-bounded party affiliations |
| 23 | `politician_profile_facts` | **0** | `id` (CHAR 32) | Extensible EAV profile attributes |
| 24 | `metric_discrepancies` | **0** | `id` (CHAR 32) | Tracked conflicts between primary affidavits and secondary sources |
| 25 | `provenance_audit_logs` | **0** | `id` (CHAR 32) | Audit history of manual provenance verification changes |

---

## 2. Table-by-Table Schema Specification

### 1. `politicians`
- **Columns:**
  - `id` (CHAR(32), PK): UUID primary key without hyphens.
  - `slug` (VARCHAR(120), UNIQUE, NOT NULL): URL slug (e.g. `narendra-modi`, `arvind-sawant`).
  - `full_name_en` (VARCHAR(200), NOT NULL): Official English full name.
  - `full_name_hi` (VARCHAR(200), NULL): Devnagari vernacular name.
  - `gender` (VARCHAR(20), NULL): Gender declaration (`MALE`, `FEMALE`, `OTHER`).
  - `governance_tier` (VARCHAR(30), NOT NULL): `TIER_1_NATIONAL`, `TIER_2_STATE_REGIONAL`, or `TIER_3_LOCAL_GRASSROOTS`.
  - `date_of_birth` (DATE, NULL): Date of birth from affidavit.
  - `is_active_politician` (BOOLEAN, DEFAULT 1): Active political status flag.
  - `created_at` (DATETIME), `updated_at` (DATETIME).
- **Indexes:** `ix_politicians_id`, `ix_politicians_slug`, `ix_politicians_full_name_en`, `ix_politicians_governance_tier`.

### 2. `financial_metrics` & `financial_disclosures`
- **Normalization:** Replaced monolithic disclosure records with granular metric normalization:
  - `financial_disclosures`: Foreign key to `affidavits.id`, currency (`INR`), reporting date.
  - `financial_metrics`: Foreign key to `financial_disclosures.id`.
    - `owner_type`: `SELF`, `SPOUSE`, `DEPENDENT`, `HUF`.
    - `category`: `MOVABLE_ASSETS`, `IMMOVABLE_ASSETS`, `TOTAL_ASSETS`, `TOTAL_LIABILITIES`, `ANNUAL_INCOME`.
    - `subcategory`: e.g. `CASH_IN_HAND`, `BANK_DEPOSITS`, `JEWELLERY`, `AGRICULTURAL_LAND`, `RESIDENTIAL_BUILDINGS`.
    - `amount` (NUMERIC(16, 2)): Stored in exact INR numeric type.
    - `integrity_state` (VARCHAR(30)): Enforces `DECLARED_VALUE`, `DECLARED_ZERO`, `NOT_DISCLOSED`, `NOT_APPLICABLE`, `UNVERIFIED`.
    - `origin_type`: `ORIGINAL_DECLARATION` vs `CALCULATED_TOTAL`.
    - `provenance_id` -> `metric_provenances.id`.
  - `financial_metric_components`: Retains exact component weights and metric IDs when a total is calculated from schedules.

### 3. `criminal_cases` & `criminal_case_events`
- **Columns in `criminal_cases`:**
  - `affidavit_id` -> `affidavits.id`
  - `case_number` (VARCHAR(120)), `court_name` (VARCHAR(250)), `police_station` (VARCHAR(150)), `district_state` (VARCHAR(150))
  - `fir_or_complaint_number` (VARCHAR(120))
  - `acts_and_sections` (TEXT): e.g. "Section 143, 149 IPC; Section 37(1)(3) Bombay Police Act"
  - `offense_description` (TEXT)
  - `cognizability` (VARCHAR(30)): `COGNIZABLE`, `NON_COGNIZABLE`, `UNKNOWN`
  - `procedural_stage` (VARCHAR(30)): `FIR_REGISTERED`, `COGNIZANCE_TAKEN`, `CHARGES_FRAMED`, `EVIDENCE_TRIAL`, `FINAL_ARGUMENTS`
  - `final_outcome` (VARCHAR(30)): `PENDING_TRIAL`, `ACQUITTED`, `CONVICTED`, `DISCHARGED`, `QUASHED_BY_HIGH_COURT`
  - `is_convicted` (BOOLEAN, DEFAULT 0)
  - `appeal_details` (TEXT): Appellate court filing details
  - `provenance_id` -> `metric_provenances.id`

### 4. `legislative_metrics`, `legislative_tenures`, `legislative_benchmarks`
- **Granular Legislative Provenance:**
  - Each metric (`ATTENDANCE_PERCENTAGE`, `QUESTIONS_COUNT`, `DEBATES_COUNT`, `PMB_COUNT`) has its own `provenance_id` pointing to `metric_provenances`.
  - Supports `numerator` (e.g. 280 days attended) and `denominator` (e.g. 350 sitting days).
  - Explicit `benchmark_id` linking to `legislative_benchmarks` (e.g. Lok Sabha National Average: 79% attendance, 210 questions).
  - Executive exception handling (`prs_question_reporting_state`): Ministers do not ask questions to their own government; tracked explicitly rather than treated as a zero failure.

### 5. `politician_aliases`
- Multi-field alias index for Indian entity resolution:
  - `politician_id` -> `politicians.id` (ON DELETE CASCADE)
  - `alias_name` (VARCHAR(255), INDEXED): e.g. "NaMo", "नरेंद्र मोदी", "Arvind Ganpat Sawant"
  - `language_code` (`EN`, `HI`, `MR`)
  - `alias_type` (`NAME_VARIANT`, `VERNACULAR`, `OFFICIAL_IDENTIFIER`, `NICKNAME`)
  - `source_authority` (`ECI`, `SANSAD`, `NEVA`, `MYNETA`, `PRS`)
  - `external_identifier` (VARCHAR(100), INDEXED): Official platform ID (e.g. `LS-MP-4530`, `MH-LA-182-THACKERAY`)
  - `is_primary` (BOOLEAN)

### 6. `political_activities`
- Chronological timeline of public records:
  - `politician_id` -> `politicians.id`
  - `activity_type`: `PARLIAMENTARY_QUESTION`, `PARLIAMENTARY_DEBATE`, `BILL_INTRODUCED`, `GOVERNMENT_ANNOUNCEMENT`, `CABINET_DECISION`, `CONSTITUENCY_VISIT`, `CIVIC_DEVELOPMENT`, `PUBLIC_STATEMENT`
  - `title` (VARCHAR(500)), `summary` (TEXT), `category` (`LEGISLATIVE`, `EXECUTIVE`, `POLICY`, `CONSTITUENCY`, `CIVIC`)
  - `source_publisher` (VARCHAR(255)), `source_url` (TEXT), `source_id` -> `sources.id`
  - `published_at` (DATETIME, INDEXED), `discovered_at` (DATETIME), `last_verified_at` (DATETIME)
  - `verification_status` (`VERIFIED`, `OFFICIAL_RECORD`, `CLAIM_UNVERIFIED`)
  - `is_official_record` (BOOLEAN, DEFAULT 1)
  - `external_reference_id` (VARCHAR(255), UNIQUE, INDEXED): Deduplication key preventing duplicate ingestion
  - `metadata_json` (TEXT): Session, ministry, question type, rule number

---

## 3. Discovered Anomalies, Unused Tables & Schema Observations

1. **Tables with Zero Rows (Schema Defined but Unpopulated):**
   - `criminal_case_events` (0 rows): The relational schema supports step-by-step judicial history (e.g., date of bail, framing of charges), but current seed datasets embed stage directly on `criminal_cases`.
   - `metric_discrepancies` (0 rows): Table exists to track conflicts between ECI affidavits and secondary aggregators (ADR/MyNeta). Currently, all seed values have been reconciled.
   - `politician_profile_facts` (0 rows): Designed as an extensible EAV table for miscellaneous biographical claims; current profile attributes are stored directly in `politicians` and `politician_party_affiliations`.
   - `provenance_audit_logs` (0 rows): Audit table designed to record when a human researcher changes a verification status; currently static in pilot mode.

2. **Root vs Backend Database Files:**
   - Root directory contains an older `netalens.db` (344 KB).
   - The active database configured in `backend/app/core/config.py` is `backend/netalens.db` (520 KB).
   - All migrations, seeds, and API operations run strictly against `backend/netalens.db`.

3. **Strict UUID Handling:**
   - Primary keys use `CHAR(32)` without hyphens in SQLite, mapped via SQLAlchemy `Uuid(as_uuid=True)`. All queries in services safely parse string identifiers to UUID objects to avoid SQLite dialect type-conversion errors.
