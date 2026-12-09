# NETALENS — DATABASE SCHEMA & SPECIFICATIONS

**Document Version:** 3.0.0 (Phase 2 Normalized Relational Architecture)  
**Database Engine:** PostgreSQL 15+ (Supabase)  
**ORM / Data Driver:** SQLAlchemy 2.0 (asyncio) + asyncpg  
**Core Invariants:**
1. Complete separation of politicians from multi-election candidacies.
2. Normalized financial metrics (`financial_disclosures` + `financial_metrics`) with exact INR decimals and owner attribution.
3. Strongly typed metric provenance (`metric_provenances`) with real foreign keys.
4. Discrete criminal proceedings with explicit conviction and procedural states.
5. Independent education credentials (`education_credentials`).
6. Chamber-segmented legislative metrics with attendance numerators/denominators and executive tenures (`executive_roles`).

---

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    POLITICIANS ||--o{ ELECTION_CANDIDACIES : contests
    POLITICIANS ||--o{ LEGISLATIVE_PERFORMANCES : records
    POLITICIANS ||--o{ EXECUTIVE_ROLES : serves_as
    
    REPRESENTATION_SEATS ||--o{ ELECTION_CANDIDACIES : held_for
    POLITICAL_PARTIES ||--o{ ELECTION_CANDIDACIES : nominates
    ELECTIONS ||--o{ ELECTION_CANDIDACIES : features
    
    ELECTION_CANDIDACIES ||--o{ AFFIDAVITS : files
    AFFIDAVITS ||--o{ FINANCIAL_DISCLOSURES : specifies
    FINANCIAL_DISCLOSURES ||--o{ FINANCIAL_METRICS : contains
    AFFIDAVITS ||--o{ CRIMINAL_CASES : discloses
    AFFIDAVITS ||--o{ EDUCATION_CREDENTIALS : declares

    SOURCES ||--o{ METRIC_PROVENANCES : defines
    METRIC_PROVENANCES ||--o{ PROVENANCE_AUDIT_LOGS : tracks_history
    METRIC_PROVENANCES ||--o{ FINANCIAL_METRICS : cites
    METRIC_PROVENANCES ||--o{ CRIMINAL_CASES : cites
    METRIC_PROVENANCES ||--o{ EDUCATION_CREDENTIALS : cites
    METRIC_PROVENANCES ||--o{ LEGISLATIVE_PERFORMANCES : cites
    METRIC_PROVENANCES ||--o{ LEGISLATIVE_BENCHMARKS : cites
    METRIC_PROVENANCES ||--o{ EXECUTIVE_ROLES : cites
```

---

## 2. Table Specifications & DDL

### Table 1: `sources`
```sql
CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(250) NOT NULL UNIQUE,
    publisher VARCHAR(150) NOT NULL,
    authority_level VARCHAR(40) NOT NULL CHECK (authority_level IN (
        'CONSTITUTIONAL', 'OFFICIAL_SECRETARIAT', 'STATUTORY_BODY', 'NGO_AUDIT', 'RESEARCH_INSTITUTION', 'JUDICIAL_GAZETTE'
    )),
    homepage_url TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Table 2: `metric_provenances`
```sql
CREATE TABLE metric_provenances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
    source_document_title VARCHAR(250) NOT NULL,
    direct_document_url TEXT NOT NULL,
    archive_url TEXT,
    page_or_item_reference VARCHAR(150) NOT NULL,
    publication_or_filing_date DATE NOT NULL,
    last_verified_at TIMESTAMPTZ NOT NULL,
    verification_status VARCHAR(30) NOT NULL CHECK (verification_status IN ('VERIFIED', 'PARTIALLY_VERIFIED', 'UNVERIFIED')),
    verification_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_provenance_source ON metric_provenances(source_id);
CREATE INDEX idx_provenance_verified ON metric_provenances(verification_status);
```

### Table 3: `provenance_audit_logs`
```sql
CREATE TABLE provenance_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE CASCADE,
    previous_status VARCHAR(30),
    new_status VARCHAR(30) NOT NULL,
    audited_by VARCHAR(120) NOT NULL,
    audit_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    change_rationale TEXT NOT NULL
);

CREATE INDEX idx_audit_log_provenance ON provenance_audit_logs(provenance_id);
```

### Table 4: `politicians`
```sql
CREATE TABLE politicians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(120) NOT NULL UNIQUE,
    full_name VARCHAR(200) NOT NULL,
    vernacular_name VARCHAR(250),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('MALE', 'FEMALE', 'OTHER', 'NOT_DISCLOSED')),
    date_of_birth DATE,
    official_photo_url TEXT,
    bio_summary TEXT,
    profile_verification_status VARCHAR(30) NOT NULL DEFAULT 'UNDER_REVIEW' CHECK (profile_verification_status IN (
        'VERIFIED_RECORD', 'PARTIALLY_VERIFIED', 'UNDER_REVIEW', 'DISPUTED'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_politicians_slug ON politicians(slug);
CREATE INDEX idx_politicians_name ON politicians(full_name);
```

### Table 5: `political_parties`
```sql
CREATE TABLE political_parties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL UNIQUE,
    abbreviation VARCHAR(25) NOT NULL UNIQUE,
    symbol_name VARCHAR(100) NOT NULL,
    symbol_image_url TEXT,
    color_hex VARCHAR(10) NOT NULL DEFAULT '#64748B',
    is_national_party BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_parties_abbrev ON political_parties(abbreviation);
```

### Table 6: `representation_seats`
```sql
CREATE TABLE representation_seats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    vernacular_name VARCHAR(200),
    seat_type VARCHAR(40) NOT NULL CHECK (seat_type IN (
        'LOK_SABHA', 'VIDHAN_SABHA', 'RAJYA_SABHA', 'VIDHAN_PARISHAD'
    )),
    electoral_system VARCHAR(50) NOT NULL CHECK (electoral_system IN (
        'TERRITORIAL_POPULAR_VOTE', 'STATE_ASSEMBLY_ELECTORAL_COLLEGE', 'LOCAL_AUTHORITIES_COLLEGE',
        'GRADUATES_CONSTITUENCY', 'TEACHERS_CONSTITUENCY', 'EXECUTIVE_NOMINATION'
    )),
    state VARCHAR(100) NOT NULL,
    district VARCHAR(100),
    seat_number INT,
    reservation_status VARCHAR(10) NOT NULL DEFAULT 'GEN' CHECK (reservation_status IN ('GEN', 'SC', 'ST')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_seat_number_type_state UNIQUE NULLS NOT DISTINCT (seat_type, state, seat_number, name)
);

CREATE INDEX idx_seats_state_type ON representation_seats(state, seat_type);
```

### Table 7: `elections`
```sql
CREATE TABLE elections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    election_year INT NOT NULL CHECK (election_year >= 1947),
    election_type VARCHAR(30) NOT NULL CHECK (election_type IN ('GENERAL', 'ASSEMBLY', 'BY_ELECTION', 'COUNCIL', 'RAJYA_SABHA_BIENNIAL')),
    state VARCHAR(100), -- NULL for National Lok Sabha General Elections
    notification_date DATE,
    polling_date DATE,
    results_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_elections_year_type_state UNIQUE NULLS NOT DISTINCT (election_year, election_type, state)
);

CREATE INDEX idx_elections_year ON elections(election_year);
```

### Table 8: `election_candidacies`
```sql
CREATE TABLE election_candidacies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    election_id UUID NOT NULL REFERENCES elections(id) ON DELETE RESTRICT,
    seat_id UUID NOT NULL REFERENCES representation_seats(id) ON DELETE RESTRICT,
    party_id UUID REFERENCES political_parties(id) ON DELETE RESTRICT, -- NULL indicates Independent candidate
    candidacy_status VARCHAR(30) NOT NULL DEFAULT 'CONTESTED' CHECK (candidacy_status IN (
        'CONTESTED', 'ELECTED', 'DEFEATED', 'WITHDRAWN', 'REJECTED'
    )),
    is_elected BOOLEAN GENERATED ALWAYS AS (candidacy_status = 'ELECTED') STORED,
    votes_received INT CHECK (votes_received >= 0),
    vote_share_percentage NUMERIC(5, 2) CHECK (vote_share_percentage BETWEEN 0 AND 100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_candidacy_poll_seat UNIQUE (politician_id, election_id, seat_id)
);

CREATE INDEX idx_candidacies_pol ON election_candidacies(politician_id);
CREATE INDEX idx_candidacies_seat ON election_candidacies(seat_id);
```

### Table 9: `affidavits`
```sql
CREATE TABLE affidavits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    candidacy_id UUID NOT NULL REFERENCES election_candidacies(id) ON DELETE RESTRICT,
    source_id UUID NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
    version_number INT NOT NULL DEFAULT 1 CHECK (version_number >= 1),
    supersedes_affidavit_id UUID REFERENCES affidavits(id) ON DELETE RESTRICT,
    is_active_version BOOLEAN NOT NULL DEFAULT TRUE,
    corrigendum_reason TEXT,
    doc_title VARCHAR(250) NOT NULL,
    filing_date DATE NOT NULL,
    affidavit_pdf_url TEXT NOT NULL,
    myneta_candidate_id INT,
    notary_name VARCHAR(200),
    oath_place VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_candidacy_version UNIQUE (candidacy_id, version_number)
);

CREATE INDEX idx_affidavits_candidacy ON affidavits(candidacy_id);
```

### Table 10: `education_credentials`
```sql
CREATE TABLE education_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL REFERENCES affidavits(id) ON DELETE RESTRICT,
    qualification_title VARCHAR(200) NOT NULL,
    qualification_level VARCHAR(40) NOT NULL CHECK (qualification_level IN (
        'DOCTORATE', 'POST_GRADUATE', 'GRADUATE', 'DIPLOMA', 'HIGHER_SECONDARY', 'SECONDARY', 'PRIMARY', 'LITERATE', 'OTHER'
    )),
    subject_or_field VARCHAR(200),
    institution_name VARCHAR(250) NOT NULL,
    institution_location VARCHAR(200),
    year_of_completion INT CHECK (year_of_completion BETWEEN 1930 AND 2030),
    disclosure_state VARCHAR(30) NOT NULL DEFAULT 'DECLARED_VALUE' CHECK (disclosure_state IN (
        'DECLARED_VALUE', 'NOT_DISCLOSED', 'UNVERIFIED'
    )),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_edu_affidavit ON education_credentials(affidavit_id);
```

### Table 11: `financial_disclosures` (Header)
```sql
CREATE TABLE financial_disclosures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL UNIQUE REFERENCES affidavits(id) ON DELETE RESTRICT,
    pan_disclosed_self BOOLEAN NOT NULL DEFAULT TRUE,
    pan_disclosed_spouse BOOLEAN,
    primary_income_source_self TEXT,
    primary_income_source_spouse TEXT,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Table 12: `financial_metrics` (Normalized Itemized Ledger)
```sql
CREATE TABLE financial_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    disclosure_id UUID NOT NULL REFERENCES financial_disclosures(id) ON DELETE CASCADE,
    owner_type VARCHAR(25) NOT NULL CHECK (owner_type IN (
        'SELF', 'SPOUSE', 'DEPENDENT_1', 'DEPENDENT_2', 'DEPENDENT_3', 'DEPENDENTS_TOTAL', 'FAMILY_COMBINED'
    )),
    category VARCHAR(30) NOT NULL CHECK (category IN (
        'MOVABLE_ASSET', 'IMMOVABLE_ASSET', 'LIABILITY', 'ANNUAL_INCOME'
    )),
    subcategory VARCHAR(60) NOT NULL CHECK (subcategory IN (
        'CASH', 'BANK_DEPOSITS', 'BONDS_AND_SHARES', 'JEWELLERY', 'VEHICLES', 'AGRICULTURAL_LAND',
        'COMMERCIAL_PROPERTY', 'RESIDENTIAL_FLAT', 'BANK_LOANS', 'GOVERNMENT_DUES',
        'TOTAL_MOVABLE', 'TOTAL_IMMOVABLE', 'TOTAL_ASSETS', 'TOTAL_LIABILITIES'
    )),
    amount NUMERIC(16, 2), -- INR Currency (Exact decimal)
    integrity_state VARCHAR(30) NOT NULL CHECK (integrity_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    is_calculated BOOLEAN NOT NULL DEFAULT FALSE,
    calculation_expression TEXT,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    -- Strict State / Nullability Constraints
    CONSTRAINT chk_fin_declared_value CHECK (
        (integrity_state = 'DECLARED_VALUE' AND amount IS NOT NULL AND amount > 0) OR
        (integrity_state != 'DECLARED_VALUE')
    ),
    CONSTRAINT chk_fin_declared_zero CHECK (
        (integrity_state = 'DECLARED_ZERO' AND amount IS NOT NULL AND amount = 0.00) OR
        (integrity_state != 'DECLARED_ZERO')
    ),
    CONSTRAINT chk_fin_null_states CHECK (
        (integrity_state IN ('NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED') AND amount IS NULL) OR
        (integrity_state NOT IN ('NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'))
    ),
    CONSTRAINT uq_disclosure_owner_subcat UNIQUE (disclosure_id, owner_type, subcategory)
);

CREATE INDEX idx_fin_metrics_lookup ON financial_metrics(disclosure_id, category, owner_type);
```

### Table 13: `criminal_cases`
```sql
CREATE TABLE criminal_cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL REFERENCES affidavits(id) ON DELETE RESTRICT,
    case_number VARCHAR(120),
    fir_number VARCHAR(120),
    police_station VARCHAR(150),
    court_name VARCHAR(200) NOT NULL,
    statute_and_sections TEXT NOT NULL,
    charges_summary TEXT NOT NULL,
    is_cognizable BOOLEAN,
    procedural_status VARCHAR(40) NOT NULL CHECK (procedural_status IN (
        'FIR_REGISTERED', 'CHARGES_FRAMED', 'TRIAL_PENDING', 'CONVICTED', 'ACQUITTED', 'APPEAL_PENDING', 'DISCHARGED', 'QUASHED', 'UNKNOWN'
    )),
    conviction_status VARCHAR(40) NOT NULL CHECK (conviction_status IN (
        'CONVICTED', 'NOT_CONVICTED', 'UNKNOWN', 'NOT_REPORTED_BY_SOURCE'
    )),
    charges_framed BOOLEAN NOT NULL DEFAULT FALSE,
    date_charges_framed DATE,
    conviction_date DATE,
    sentence_details TEXT,
    appeal_details TEXT,
    is_court_certified BOOLEAN NOT NULL DEFAULT FALSE,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    CONSTRAINT chk_case_conviction_consistency CHECK (
        (conviction_status = 'CONVICTED' AND procedural_status IN ('CONVICTED', 'APPEAL_PENDING') AND conviction_date IS NOT NULL) OR
        (conviction_status != 'CONVICTED')
    ),
    CONSTRAINT chk_case_charges_framed CHECK (
        (charges_framed = TRUE) OR
        (charges_framed = FALSE AND date_charges_framed IS NULL)
    )
);

CREATE INDEX idx_cases_affidavit ON criminal_cases(affidavit_id);
CREATE INDEX idx_cases_conviction ON criminal_cases(conviction_status);
```

### Table 14: `legislative_performances`
```sql
CREATE TABLE legislative_performances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    chamber VARCHAR(40) NOT NULL CHECK (chamber IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'MAHARASHTRA_VIDHAN_SABHA', 'MAHARASHTRA_VIDHAN_PARISHAD'
    )),
    chamber_display_name VARCHAR(150) NOT NULL,
    term VARCHAR(100) NOT NULL,
    reporting_period_start DATE NOT NULL,
    reporting_period_end DATE NOT NULL,
    
    sittings_held INT CHECK (sittings_held >= 0),
    sittings_attended INT CHECK (sittings_attended >= 0),
    attendance_percentage NUMERIC(5, 2) CHECK (attendance_percentage BETWEEN 0 AND 100),
    attendance_state VARCHAR(30) NOT NULL CHECK (attendance_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    
    debates_count INT CHECK (debates_count >= 0),
    debates_state VARCHAR(30) NOT NULL CHECK (debates_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    
    questions_count INT CHECK (questions_count >= 0),
    questions_state VARCHAR(30) NOT NULL CHECK (questions_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    
    private_member_bills_count INT CHECK (private_member_bills_count >= 0),
    private_member_bills_state VARCHAR(30) NOT NULL CHECK (private_member_bills_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    CONSTRAINT chk_leg_attendance_null CHECK (
        (attendance_state IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND attendance_percentage IS NOT NULL) OR
        (attendance_state NOT IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND attendance_percentage IS NULL)
    ),
    CONSTRAINT chk_leg_questions_null CHECK (
        (questions_state IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND questions_count IS NOT NULL) OR
        (questions_state NOT IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND questions_count IS NULL)
    ),
    CONSTRAINT chk_leg_debates_null CHECK (
        (debates_state IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND debates_count IS NOT NULL) OR
        (debates_state NOT IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND debates_count IS NULL)
    ),
    CONSTRAINT chk_leg_bills_null CHECK (
        (private_member_bills_state IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND private_member_bills_count IS NOT NULL) OR
        (private_member_bills_state NOT IN ('DECLARED_VALUE', 'DECLARED_ZERO') AND private_member_bills_count IS NULL)
    ),
    CONSTRAINT uq_politician_chamber_term UNIQUE (politician_id, chamber, term)
);

CREATE INDEX idx_leg_perf_pol ON legislative_performances(politician_id);
```

### Table 15: `legislative_benchmarks`
```sql
CREATE TABLE legislative_benchmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chamber VARCHAR(40) NOT NULL CHECK (chamber IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'MAHARASHTRA_VIDHAN_SABHA', 'MAHARASHTRA_VIDHAN_PARISHAD'
    )),
    term VARCHAR(100) NOT NULL,
    benchmark_scope VARCHAR(40) NOT NULL CHECK (benchmark_scope IN (
        'NATIONAL_CHAMBER_AVERAGE', 'STATE_DELEGATION_AVERAGE'
    )),
    state VARCHAR(100),
    avg_attendance_percentage NUMERIC(5, 2),
    avg_debates_count NUMERIC(6, 2),
    avg_questions_count NUMERIC(6, 2),
    avg_private_member_bills NUMERIC(6, 2),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_chamber_term_scope UNIQUE NULLS NOT DISTINCT (chamber, term, benchmark_scope, state)
);
```

### Table 16: `executive_roles`
```sql
CREATE TABLE executive_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    role_title VARCHAR(200) NOT NULL,
    portfolio_description TEXT,
    government_level VARCHAR(30) NOT NULL CHECK (government_level IN ('UNION', 'STATE')),
    start_date DATE NOT NULL,
    end_date DATE,
    affects_parliamentary_tracking BOOLEAN NOT NULL DEFAULT TRUE,
    tracking_policy_citation TEXT NOT NULL,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_exec_roles_pol ON executive_roles(politician_id);
```
