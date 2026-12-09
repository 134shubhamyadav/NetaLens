-- NetaLens Civic Transparency Engine
-- Migration 001: Initial Relational Foundation (22 Normalized Tables)
-- Engine: PostgreSQL 15+ (Supabase)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. PROVENANCE, SOURCES & AUDIT SUBSYSTEM
-- ============================================================================

CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(250) NOT NULL UNIQUE,
    publisher VARCHAR(150) NOT NULL,
    authority_level VARCHAR(40) NOT NULL CHECK (authority_level IN (
        'CONSTITUTIONAL_BODY',   -- Election Commission of India (ECI)
        'OFFICIAL_SECRETARIAT',  -- Lok Sabha / Rajya Sabha / Vidhan Sabha
        'STATUTORY_COMMISSION',  -- Law Commission, Delimitation Commission
        'JUDICIAL_REPOSITORY',   -- Supreme Court of India, High Courts, e-Courts
        'NGO_AUDIT',             -- ADR / MyNeta
        'RESEARCH_INSTITUTION'   -- PRS Legislative Research
    )),
    transcription_type VARCHAR(40) NOT NULL CHECK (transcription_type IN (
        'PRIMARY_OFFICIAL_GAZETTE',
        'PRIMARY_SWORN_AFFIDAVIT',
        'SECONDARY_DIGITIZATION',
        'INDEPENDENT_RESEARCH_COMPILATION'
    )),
    homepage_url TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE metric_provenances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
    source_document_title VARCHAR(250) NOT NULL,
    direct_document_url TEXT NOT NULL,
    secondary_url TEXT,
    page_or_item_number VARCHAR(100),
    document_sha256 VARCHAR(64),
    declaration_date DATE NOT NULL,
    last_verified_at TIMESTAMPTZ NOT NULL,
    verification_status VARCHAR(30) NOT NULL CHECK (verification_status IN (
        'VERIFIED', 'UNVERIFIED', 'DISCREPANCY_FLAGGED', 'SUPERSEDED'
    )),
    auditor_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE provenance_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id) ON DELETE CASCADE,
    previous_status VARCHAR(30) NOT NULL,
    new_status VARCHAR(30) NOT NULL,
    changed_by VARCHAR(100) NOT NULL,
    change_reason TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE metric_discrepancies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_table VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    field_name VARCHAR(60) NOT NULL,
    primary_provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    primary_reported_value TEXT NOT NULL,
    conflicting_provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    conflicting_reported_value TEXT NOT NULL,
    discrepancy_reason TEXT NOT NULL,
    resolution_status VARCHAR(30) NOT NULL CHECK (resolution_status IN (
        'UNRESOLVED', 'PRIMARY_PREVAILS', 'SECONDARY_CORRECTED', 'SOURCE_DATA_DEFECT'
    )),
    resolution_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. CORE CIVIC ENTITIES & ACTORS
-- ============================================================================

CREATE TABLE political_parties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    abbreviation VARCHAR(30) NOT NULL UNIQUE,
    eci_recognized_status VARCHAR(40) NOT NULL CHECK (eci_recognized_status IN (
        'NATIONAL_PARTY', 'STATE_PARTY', 'REGISTERED_UNRECOGNIZED', 'INDEPENDENT'
    )),
    official_symbol_name VARCHAR(100),
    official_symbol_url TEXT,
    headquarters_address TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE representation_seats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    seat_type VARCHAR(40) NOT NULL CHECK (seat_type IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'VIDHAN_SABHA', 'VIDHAN_PARISHAD'
    )),
    state_or_ut VARCHAR(80) NOT NULL,
    constituency_number INT,
    reservation_status VARCHAR(20) NOT NULL CHECK (reservation_status IN (
        'GENERAL', 'SC', 'ST'
    )),
    is_active_delimitation BOOLEAN NOT NULL DEFAULT TRUE,
    delimitation_year INT NOT NULL DEFAULT 2008,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_seat_type_state_num UNIQUE (seat_type, state_or_ut, constituency_number)
);

CREATE TABLE elections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    election_year INT NOT NULL,
    chamber VARCHAR(40) NOT NULL CHECK (chamber IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'VIDHAN_SABHA', 'VIDHAN_PARISHAD'
    )),
    state_or_ut VARCHAR(80),
    notification_date DATE,
    polling_date DATE,
    counting_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE politicians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(120) NOT NULL UNIQUE,
    full_name_en VARCHAR(200) NOT NULL,
    full_name_hi VARCHAR(200),
    gender VARCHAR(20) CHECK (gender IN ('MALE', 'FEMALE', 'OTHER', 'NOT_DISCLOSED')),
    governance_tier VARCHAR(30) NOT NULL DEFAULT 'TIER_2_STATE_REGIONAL' CHECK (governance_tier IN (
        'TIER_1_NATIONAL', 'TIER_2_STATE_REGIONAL', 'TIER_3_LOCAL_GRASSROOTS'
    )),
    date_of_birth DATE,
    is_active_politician BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE politician_profile_facts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE CASCADE,
    fact_key VARCHAR(60) NOT NULL,
    fact_value TEXT NOT NULL,
    integrity_state VARCHAR(30) NOT NULL CHECK (integrity_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    CONSTRAINT uq_politician_fact UNIQUE (politician_id, fact_key)
);

CREATE TABLE politician_party_affiliations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE CASCADE,
    party_id UUID NOT NULL REFERENCES political_parties(id) ON DELETE RESTRICT,
    start_date DATE,
    end_date DATE,
    is_current BOOLEAN NOT NULL DEFAULT TRUE,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX uq_current_party_per_politician 
    ON politician_party_affiliations (politician_id) WHERE (is_current = TRUE);

-- ============================================================================
-- 3. CANDIDACIES & AFFIDAVITS
-- ============================================================================

CREATE TABLE election_candidacies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    election_id UUID NOT NULL REFERENCES elections(id) ON DELETE RESTRICT,
    seat_id UUID NOT NULL REFERENCES representation_seats(id) ON DELETE RESTRICT,
    party_id UUID NOT NULL REFERENCES political_parties(id) ON DELETE RESTRICT,
    nomination_status VARCHAR(30) NOT NULL CHECK (nomination_status IN (
        'ACCEPTED', 'REJECTED', 'WITHDRAWN'
    )),
    electoral_result VARCHAR(30) NOT NULL CHECK (electoral_result IN (
        'WON', 'LOST', 'DEPOSIT_FORFEITED', 'PENDING'
    )),
    votes_received INT,
    vote_share_percentage NUMERIC(5, 2),
    result_provenance_id UUID REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_candidate_contest UNIQUE (politician_id, election_id, seat_id)
);

CREATE TABLE affidavits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    candidacy_id UUID NOT NULL REFERENCES election_candidacies(id) ON DELETE RESTRICT,
    version_number INT NOT NULL DEFAULT 1,
    is_active_version BOOLEAN NOT NULL DEFAULT TRUE,
    affidavit_type VARCHAR(40) NOT NULL CHECK (affidavit_type IN (
        'ORIGINAL_FORM_26', 'CORRIGENDUM_FORM_26', 'COURT_ORDERED_SUPPLEMENT'
    )),
    filing_date DATE NOT NULL,
    supersedes_affidavit_id UUID,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_candidacy_affidavit_version UNIQUE (candidacy_id, version_number),
    CONSTRAINT uq_candidacy_affidavit_id UNIQUE (candidacy_id, id),
    CONSTRAINT fk_affidavit_supersedes FOREIGN KEY (candidacy_id, supersedes_affidavit_id) 
        REFERENCES affidavits(candidacy_id, id) ON DELETE RESTRICT
);
CREATE UNIQUE INDEX uq_active_affidavit_per_candidacy 
    ON affidavits (candidacy_id) WHERE (is_active_version = TRUE);

-- Immutability Guard Function & Trigger
CREATE OR REPLACE FUNCTION trg_fn_guard_historical_affidavits()
RETURNS TRIGGER AS $$
BEGIN
    IF (TG_OP = 'UPDATE' AND OLD.is_active_version = FALSE AND NEW.is_active_version = FALSE) THEN
        RAISE EXCEPTION 'Historical affidavit version % for candidacy % is immutable.', OLD.version_number, OLD.candidacy_id;
    END IF;
    IF (TG_OP = 'DELETE' AND OLD.is_active_version = FALSE) THEN
        RAISE EXCEPTION 'Historical affidavit version % for candidacy % cannot be deleted.', OLD.version_number, OLD.candidacy_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_guard_historical_affidavits
BEFORE UPDATE OR DELETE ON affidavits
FOR EACH ROW EXECUTE FUNCTION trg_fn_guard_historical_affidavits();

-- ============================================================================
-- 4. EDUCATION CREDENTIALS
-- ============================================================================

CREATE TABLE education_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL REFERENCES affidavits(id) ON DELETE CASCADE,
    qualification_tier VARCHAR(40) NOT NULL CHECK (qualification_tier IN (
        'DOCTORATE', 'POST_GRADUATE', 'GRADUATE_PROFESSIONAL', 'GRADUATE',
        'HIGHER_SECONDARY', 'SECONDARY', 'PRIMARY', 'LITERATE', 'ILLITERATE', 'NOT_GIVEN'
    )),
    degree_name VARCHAR(250) NOT NULL,
    institution_name VARCHAR(250) NOT NULL,
    board_or_university VARCHAR(250) NOT NULL,
    completion_year INT,
    integrity_state VARCHAR(30) NOT NULL CHECK (integrity_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 5. NORMALIZED FINANCIAL LEDGER
-- ============================================================================

CREATE TABLE financial_disclosures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL UNIQUE REFERENCES affidavits(id) ON DELETE CASCADE,
    currency VARCHAR(10) NOT NULL DEFAULT 'INR',
    reporting_date DATE NOT NULL,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE financial_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    disclosure_id UUID NOT NULL REFERENCES financial_disclosures(id) ON DELETE CASCADE,
    owner_type VARCHAR(30) NOT NULL CHECK (owner_type IN (
        'SELF', 'SPOUSE', 'DEPENDENTS_AGGREGATE', 'DEPENDENT_1', 'DEPENDENT_2', 'DEPENDENT_3', 'FAMILY_COMBINED'
    )),
    category VARCHAR(40) NOT NULL CHECK (category IN (
        'MOVABLE_ASSET', 'IMMOVABLE_ASSET', 'LIABILITY', 'ANNUAL_INCOME', 'TOTAL_ASSETS'
    )),
    subcategory VARCHAR(100),
    amount NUMERIC(16, 2),
    origin_type VARCHAR(30) NOT NULL CHECK (origin_type IN (
        'DECLARED_BY_CANDIDATE', 'CALCULATED_BY_PLATFORM'
    )),
    integrity_state VARCHAR(30) NOT NULL CHECK (integrity_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    calculation_formula TEXT,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_financial_disclosure_metric UNIQUE (disclosure_id, owner_type, category, subcategory),
    CONSTRAINT chk_financial_metric_state_amount CHECK (
        (integrity_state = 'DECLARED_VALUE' AND amount IS NOT NULL AND amount > 0.00) OR
        (integrity_state = 'DECLARED_ZERO' AND amount IS NOT NULL AND amount = 0.00) OR
        (integrity_state IN ('NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED') AND amount IS NULL)
    )
);

CREATE TABLE financial_metric_components (
    calculated_metric_id UUID NOT NULL REFERENCES financial_metrics(id) ON DELETE CASCADE,
    component_metric_id UUID NOT NULL REFERENCES financial_metrics(id) ON DELETE RESTRICT,
    weight NUMERIC(4, 2) NOT NULL DEFAULT 1.00,
    PRIMARY KEY (calculated_metric_id, component_metric_id)
);

-- ============================================================================
-- 6. CRIMINAL PROCEEDINGS SUBSYSTEM
-- ============================================================================

CREATE TABLE criminal_cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    affidavit_id UUID NOT NULL REFERENCES affidavits(id) ON DELETE CASCADE,
    case_number VARCHAR(120) NOT NULL,
    court_name VARCHAR(250) NOT NULL,
    police_station VARCHAR(150),
    district_state VARCHAR(150),
    fir_or_complaint_number VARCHAR(120),
    acts_and_sections TEXT NOT NULL,
    offense_description TEXT NOT NULL,
    cognizability VARCHAR(30) NOT NULL CHECK (cognizability IN (
        'COGNIZABLE', 'NON_COGNIZABLE', 'MIXED_SECTIONS', 'UNKNOWN', 'NOT_REPORTED_BY_SOURCE'
    )),
    record_origin VARCHAR(30) NOT NULL CHECK (record_origin IN (
        'AFFIDAVIT_DISCLOSURE', 'COURT_CERTIFIED_COPY', 'POLICE_CHARGE_SHEET', 'THIRD_PARTY_AUDIT'
    )),
    procedural_stage VARCHAR(30) NOT NULL CHECK (procedural_stage IN (
        'FIR_LODGED', 'POLICE_INVESTIGATION', 'CHARGE_SHEET_FILED', 'COGNIZANCE_TAKEN',
        'CHARGES_FRAMED', 'EVIDENCE_TRIAL', 'FINAL_ARGUMENTS', 'JUDGMENT_PRONOUNCED',
        'STAY_GRANTED', 'APPEAL_PENDING', 'UNKNOWN'
    )),
    final_outcome VARCHAR(30) NOT NULL CHECK (final_outcome IN (
        'NOT_APPLICABLE_PENDING', 'ACQUITTED', 'CONVICTED', 'DISCHARGED', 'QUASHED',
        'CASE_WITHDRAWN', 'COMPOUNDED', 'UNKNOWN'
    )),
    date_of_cognizance DATE,
    date_of_charges_framed DATE,
    is_convicted BOOLEAN,
    appeal_details TEXT,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE criminal_case_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id UUID NOT NULL REFERENCES criminal_cases(id) ON DELETE CASCADE,
    event_date DATE NOT NULL,
    event_type VARCHAR(50) NOT NULL,
    court_order_summary TEXT NOT NULL,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 7. PARLIAMENTARY & LEGISLATIVE SUBSYSTEM
-- ============================================================================

CREATE TABLE legislative_tenures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    chamber VARCHAR(40) NOT NULL CHECK (chamber IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'MAHARASHTRA_VIDHAN_SABHA', 'MAHARASHTRA_VIDHAN_PARISHAD'
    )),
    term_label VARCHAR(60) NOT NULL, -- e.g., '17th Lok Sabha (2019-2024)'
    start_date DATE NOT NULL,
    end_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_politician_tenure UNIQUE (politician_id, chamber, term_label)
);

CREATE TABLE legislative_benchmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chamber VARCHAR(40) NOT NULL CHECK (chamber IN (
        'LOK_SABHA', 'RAJYA_SABHA', 'MAHARASHTRA_VIDHAN_SABHA', 'MAHARASHTRA_VIDHAN_PARISHAD'
    )),
    term_label VARCHAR(60) NOT NULL,
    scope VARCHAR(30) NOT NULL CHECK (scope IN ('NATIONAL_AVERAGE', 'STATE_AVERAGE')),
    state_or_ut VARCHAR(80),
    metric_key VARCHAR(60) NOT NULL,
    benchmark_value NUMERIC(8, 2) NOT NULL,
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    CONSTRAINT uq_legislative_benchmark UNIQUE (chamber, term_label, scope, state_or_ut, metric_key)
);

CREATE TABLE legislative_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenure_id UUID NOT NULL REFERENCES legislative_tenures(id) ON DELETE CASCADE,
    metric_key VARCHAR(60) NOT NULL CHECK (metric_key IN (
        'ATTENDANCE_PERCENTAGE',
        'DEBATES_PARTICIPATED',
        'QUESTIONS_STARRED',
        'QUESTIONS_UNSTARRED',
        'QUESTIONS_TOTAL',
        'PRIVATE_MEMBER_BILLS'
    )),
    numeric_value NUMERIC(8, 2),
    numerator INT,
    denominator INT,
    integrity_state VARCHAR(30) NOT NULL CHECK (integrity_state IN (
        'DECLARED_VALUE', 'DECLARED_ZERO', 'NOT_DISCLOSED', 'NOT_APPLICABLE', 'NOT_REPORTED_BY_SOURCE', 'UNVERIFIED'
    )),
    reporting_period_start DATE NOT NULL,
    reporting_period_end DATE NOT NULL,
    contextual_note TEXT,
    benchmark_id UUID REFERENCES legislative_benchmarks(id),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_tenure_metric UNIQUE (tenure_id, metric_key, reporting_period_start, reporting_period_end),
    CONSTRAINT chk_legislative_fraction_consistency CHECK (
        (metric_key != 'ATTENDANCE_PERCENTAGE') OR
        (metric_key = 'ATTENDANCE_PERCENTAGE' AND integrity_state = 'DECLARED_VALUE' AND 
         numerator IS NOT NULL AND denominator IS NOT NULL AND denominator > 0 AND
         numeric_value = ROUND((numerator::numeric / denominator::numeric) * 100.00, 2)) OR
        (metric_key = 'ATTENDANCE_PERCENTAGE' AND integrity_state != 'DECLARED_VALUE')
    )
);

CREATE TABLE executive_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    politician_id UUID NOT NULL REFERENCES politicians(id) ON DELETE RESTRICT,
    title VARCHAR(150) NOT NULL,
    ministry_or_department VARCHAR(200) NOT NULL,
    government_level VARCHAR(30) NOT NULL CHECK (government_level IN ('UNION', 'STATE')),
    start_date DATE NOT NULL,
    end_date DATE,
    prs_question_reporting_state VARCHAR(30) NOT NULL CHECK (prs_question_reporting_state IN (
        'EXCLUDED_BY_CONVENTION', 'REPORTED', 'UNKNOWN'
    )),
    provenance_id UUID NOT NULL REFERENCES metric_provenances(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
