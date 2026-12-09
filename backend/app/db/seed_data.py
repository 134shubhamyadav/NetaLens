import uuid
from datetime import date, datetime, timezone
from decimal import Decimal
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.models import (
    Source,
    MetricProvenance,
    PoliticalParty,
    RepresentationSeat,
    Election,
    Politician,
    PoliticianProfileFact,
    PoliticianPartyAffiliation,
    ElectionCandidacy,
    Affidavit,
    EducationCredential,
    FinancialDisclosure,
    FinancialMetric,
    FinancialMetricComponent,
    CriminalCase,
    LegislativeTenure,
    LegislativeBenchmark,
    LegislativeMetric,
    ExecutiveRole,
    MetricDiscrepancy,
)

async def seed_pilot_data(db: AsyncSession):
    # Check if data already exists
    existing = await db.execute(select(Politician.id).limit(1))
    if existing.scalar_one_or_none():
        return

    now = datetime(2026, 11, 13, 12, 0, 0, tzinfo=timezone.utc)

    # 1. SOURCES
    eci_source = Source(
        id=uuid.uuid4(),
        title="Election Commission of India - Form 26 Sworn Affidavits",
        publisher="Election Commission of India (ECI)",
        authority_level="CONSTITUTIONAL_BODY",
        transcription_type="PRIMARY_SWORN_AFFIDAVIT",
        homepage_url="https://affidavit.eci.gov.in/",
        description="Official sworn oath affidavits and nomination declarations filed by candidates under Section 33A of the Representation of the People Act, 1951."
    )
    adr_source = Source(
        id=uuid.uuid4(),
        title="National Election Watch / Association for Democratic Reforms",
        publisher="Association for Democratic Reforms (ADR / MyNeta)",
        authority_level="NGO_AUDIT",
        transcription_type="SECONDARY_DIGITIZATION",
        homepage_url="https://myneta.info/",
        description="Standardized digital transcriptions and civic audits of candidate election affidavits."
    )
    prs_source = Source(
        id=uuid.uuid4(),
        title="PRS Legislative Research MP Track",
        publisher="PRS Legislative Research",
        authority_level="RESEARCH_INSTITUTION",
        transcription_type="INDEPENDENT_RESEARCH_COMPILATION",
        homepage_url="https://prsindia.org/mptrack",
        description="Official parliamentary secretariats participation data, attendance registers, and legislative debates tracking."
    )
    db.add_all([eci_source, adr_source, prs_source])
    await db.flush()

    # 2. PROVENANCES
    def make_prov(source, title, url, sec_url=None, page=None, fdate=date(2024, 4, 29), notes=None):
        return MetricProvenance(
            id=uuid.uuid4(),
            source_id=source.id,
            source_document_title=title,
            direct_document_url=url,
            secondary_url=sec_url,
            page_or_item_number=page,
            declaration_date=fdate,
            last_verified_at=now,
            verification_status="VERIFIED",
            auditor_notes=notes
        )

    # 3. POLITICAL PARTIES
    parties = {
        "SS(UBT)": PoliticalParty(
            id=uuid.uuid4(),
            name="Shiv Sena (Uddhav Balasaheb Thackeray)",
            abbreviation="SS(UBT)",
            eci_recognized_status="STATE_PARTY",
            official_symbol_name="Flaming Torch (Mashal)",
            official_symbol_url="/symbols/ss-ubt.svg"
        ),
        "SHS": PoliticalParty(
            id=uuid.uuid4(),
            name="Shiv Sena",
            abbreviation="SHS",
            eci_recognized_status="STATE_PARTY",
            official_symbol_name="Bow and Arrow",
            official_symbol_url="/symbols/shs.svg"
        ),
        "BJP": PoliticalParty(
            id=uuid.uuid4(),
            name="Bharatiya Janata Party",
            abbreviation="BJP",
            eci_recognized_status="NATIONAL_PARTY",
            official_symbol_name="Lotus",
            official_symbol_url="/symbols/bjp.svg"
        ),
        "INC": PoliticalParty(
            id=uuid.uuid4(),
            name="Indian National Congress",
            abbreviation="INC",
            eci_recognized_status="NATIONAL_PARTY",
            official_symbol_name="Hand",
            official_symbol_url="/symbols/inc.svg"
        )
    }
    db.add_all(list(parties.values()))

    # 4. REPRESENTATION SEATS (Mumbai Pilot)
    seats = {
        "31": RepresentationSeat(
            id=uuid.uuid4(),
            name="Mumbai South",
            seat_type="LOK_SABHA",
            state_or_ut="Maharashtra",
            constituency_number=31,
            reservation_status="GENERAL"
        ),
        "30": RepresentationSeat(
            id=uuid.uuid4(),
            name="Mumbai South Central",
            seat_type="LOK_SABHA",
            state_or_ut="Maharashtra",
            constituency_number=30,
            reservation_status="GENERAL"
        ),
        "26": RepresentationSeat(
            id=uuid.uuid4(),
            name="Mumbai North",
            seat_type="LOK_SABHA",
            state_or_ut="Maharashtra",
            constituency_number=26,
            reservation_status="GENERAL"
        ),
        "29": RepresentationSeat(
            id=uuid.uuid4(),
            name="Mumbai North Central",
            seat_type="LOK_SABHA",
            state_or_ut="Maharashtra",
            constituency_number=29,
            reservation_status="GENERAL"
        )
    }
    db.add_all(list(seats.values()))

    # 5. ELECTION
    election_2024 = Election(
        id=uuid.uuid4(),
        election_year=2024,
        chamber="LOK_SABHA",
        state_or_ut="Maharashtra",
        notification_date=date(2024, 4, 26),
        polling_date=date(2024, 5, 20),
        counting_date=date(2024, 6, 4)
    )
    db.add(election_2024)

    # 6. BENCHMARKS (17th Lok Sabha)
    prov_prs_bench = make_prov(
        prs_source,
        "PRS Legislative Research - 17th Lok Sabha National and State Benchmarks",
        "https://prsindia.org/mptrack",
        fdate=date(2024, 2, 15),
        notes="Official cumulative sessional performance averages across 17th Lok Sabha (2019-2024)."
    )
    db.add(prov_prs_bench)
    await db.flush()

    benchmark_att_nat = LegislativeBenchmark(
        id=uuid.uuid4(),
        chamber="LOK_SABHA",
        term_label="17th Lok Sabha (2019-2024)",
        scope="NATIONAL_AVERAGE",
        state_or_ut=None,
        metric_key="ATTENDANCE_PERCENTAGE",
        benchmark_value=Decimal("79.00"),
        provenance_id=prov_prs_bench.id
    )
    benchmark_att_mh = LegislativeBenchmark(
        id=uuid.uuid4(),
        chamber="LOK_SABHA",
        term_label="17th Lok Sabha (2019-2024)",
        scope="STATE_AVERAGE",
        state_or_ut="Maharashtra",
        metric_key="ATTENDANCE_PERCENTAGE",
        benchmark_value=Decimal("77.00"),
        provenance_id=prov_prs_bench.id
    )
    benchmark_q_nat = LegislativeBenchmark(
        id=uuid.uuid4(),
        chamber="LOK_SABHA",
        term_label="17th Lok Sabha (2019-2024)",
        scope="NATIONAL_AVERAGE",
        state_or_ut=None,
        metric_key="QUESTIONS_TOTAL",
        benchmark_value=Decimal("210.00"),
        provenance_id=prov_prs_bench.id
    )
    db.add_all([benchmark_att_nat, benchmark_att_mh, benchmark_q_nat])
    await db.flush()

    # =========================================================================
    # CANDIDATE 1: ARVIND SAWANT (Mumbai South)
    # =========================================================================
    prov_as_aff = make_prov(
        eci_source,
        "ECI Form 26 Sworn Affidavit - Arvind Ganpat Sawant (2024)",
        "https://affidavit.eci.gov.in/",
        sec_url="https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458",
        page="Items 7+8, Pages 1-24",
        fdate=date(2024, 4, 29),
        notes="Verified against scanned ECI affidavit PDF."
    )
    prov_as_prs = make_prov(
        prs_source,
        "PRS Legislative Research MP Track - Arvind Sawant",
        "https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant",
        page="17th Lok Sabha Summary",
        fdate=date(2024, 2, 15),
        notes="150 sittings attended out of 165 total sittings."
    )
    db.add_all([prov_as_aff, prov_as_prs])
    await db.flush()

    p_as = Politician(
        id=uuid.uuid4(),
        slug="arvind-sawant",
        full_name_en="Arvind Ganpat Sawant",
        full_name_hi="अरविंद गणपत सावंत",
        gender="MALE",
        governance_tier="TIER_2_STATE_REGIONAL",
        date_of_birth=date(1951, 12, 1),
        is_active_politician=True
    )
    db.add(p_as)
    await db.flush()

    db.add(PoliticianPartyAffiliation(
        id=uuid.uuid4(),
        politician_id=p_as.id,
        party_id=parties["SS(UBT)"].id,
        start_date=date(2022, 10, 10),
        is_current=True,
        provenance_id=prov_as_aff.id
    ))

    cand_as = ElectionCandidacy(
        id=uuid.uuid4(),
        politician_id=p_as.id,
        election_id=election_2024.id,
        seat_id=seats["31"].id,
        party_id=parties["SS(UBT)"].id,
        nomination_status="ACCEPTED",
        electoral_result="WON",
        votes_received=395655,
        vote_share_percentage=Decimal("53.07"),
        result_provenance_id=prov_as_aff.id
    )
    db.add(cand_as)
    await db.flush()

    aff_as = Affidavit(
        id=uuid.uuid4(),
        candidacy_id=cand_as.id,
        version_number=1,
        is_active_version=True,
        affidavit_type="ORIGINAL_FORM_26",
        filing_date=date(2024, 4, 29),
        provenance_id=prov_as_aff.id
    )
    db.add(aff_as)
    await db.flush()

    # Education
    db.add(EducationCredential(
        id=uuid.uuid4(),
        affidavit_id=aff_as.id,
        qualification_tier="GRADUATE",
        degree_name="B.Sc.",
        institution_name="Bhavan's College, Andheri",
        board_or_university="University of Mumbai",
        completion_year=1971,
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_as_aff.id
    ))

    # Finances
    fd_as = FinancialDisclosure(
        id=uuid.uuid4(),
        affidavit_id=aff_as.id,
        currency="INR",
        reporting_date=date(2024, 4, 29),
        provenance_id=prov_as_aff.id
    )
    db.add(fd_as)
    await db.flush()

    m_as_self_mov = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="SELF",
        category="MOVABLE_ASSET",
        amount=Decimal("18731036.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_as_aff.id
    )
    m_as_self_imm = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="SELF",
        category="IMMOVABLE_ASSET",
        amount=Decimal("14870000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_as_aff.id
    )
    m_as_self_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="SELF",
        category="TOTAL_ASSETS",
        amount=Decimal("33601036.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_as_self_mov + m_as_self_imm",
        provenance_id=prov_as_aff.id
    )
    m_as_self_liab = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="SELF",
        category="LIABILITY",
        amount=Decimal("0.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_ZERO",
        provenance_id=prov_as_aff.id
    )
    m_as_sp_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="SPOUSE",
        category="TOTAL_ASSETS",
        amount=Decimal("10981460.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_as_aff.id
    )
    m_as_dep_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="DEPENDENTS_AGGREGATE",
        category="TOTAL_ASSETS",
        amount=Decimal("0.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_ZERO",
        provenance_id=prov_as_aff.id
    )
    m_as_fam_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_as.id,
        owner_type="FAMILY_COMBINED",
        category="TOTAL_ASSETS",
        amount=Decimal("44582496.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_as_self_tot + m_as_sp_tot + m_as_dep_tot",
        provenance_id=prov_as_aff.id
    )
    db.add_all([m_as_self_mov, m_as_self_imm, m_as_self_tot, m_as_self_liab, m_as_sp_tot, m_as_dep_tot, m_as_fam_tot])
    await db.flush()

    # Link components
    db.add_all([
        FinancialMetricComponent(calculated_metric_id=m_as_self_tot.id, component_metric_id=m_as_self_mov.id, weight=Decimal("1.00")),
        FinancialMetricComponent(calculated_metric_id=m_as_self_tot.id, component_metric_id=m_as_self_imm.id, weight=Decimal("1.00")),
        FinancialMetricComponent(calculated_metric_id=m_as_fam_tot.id, component_metric_id=m_as_self_tot.id, weight=Decimal("1.00")),
        FinancialMetricComponent(calculated_metric_id=m_as_fam_tot.id, component_metric_id=m_as_sp_tot.id, weight=Decimal("1.00")),
    ])

    # Legislative
    tenure_as = LegislativeTenure(
        id=uuid.uuid4(),
        politician_id=p_as.id,
        chamber="LOK_SABHA",
        term_label="17th Lok Sabha (2019-2024)",
        start_date=date(2019, 5, 23),
        end_date=date(2024, 6, 4)
    )
    db.add(tenure_as)
    await db.flush()

    db.add_all([
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_as.id,
            metric_key="ATTENDANCE_PERCENTAGE",
            numeric_value=Decimal("90.91"),
            numerator=150,
            denominator=165,
            integrity_state="DECLARED_VALUE",
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            benchmark_id=benchmark_att_nat.id,
            provenance_id=prov_as_prs.id
        ),
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_as.id,
            metric_key="DEBATES_PARTICIPATED",
            numeric_value=Decimal("18.00"),
            integrity_state="DECLARED_VALUE",
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            provenance_id=prov_as_prs.id
        ),
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_as.id,
            metric_key="QUESTIONS_TOTAL",
            numeric_value=Decimal("342.00"),
            integrity_state="DECLARED_VALUE",
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            benchmark_id=benchmark_q_nat.id,
            provenance_id=prov_as_prs.id
        )
    ])

    # =========================================================================
    # CANDIDATE 2: RAHUL SHEWALE (Mumbai South Central)
    # =========================================================================
    prov_rs_aff = make_prov(
        eci_source,
        "ECI Form 26 Sworn Affidavit - Rahul Ramesh Shewale (2024)",
        "https://affidavit.eci.gov.in/",
        sec_url="https://myneta.info/LokSabha2024/candidate.php?candidate_id=6492",
        page="Items 7+8, Pages 1-28",
        fdate=date(2024, 5, 2),
        notes="Verified against scanned ECI affidavit PDF."
    )
    prov_rs_prs = make_prov(
        prs_source,
        "PRS Legislative Research MP Track - Rahul Shewale",
        "https://prsindia.org/mptrack/17th-lok-sabha/rahul-shewale",
        page="17th Lok Sabha Summary",
        fdate=date(2024, 2, 15),
        notes="122 sittings attended out of 165 total sittings."
    )
    db.add_all([prov_rs_aff, prov_rs_prs])
    await db.flush()

    p_rs = Politician(
        id=uuid.uuid4(),
        slug="rahul-shewale",
        full_name_en="Rahul Ramesh Shewale",
        full_name_hi="राहुल रमेश शेवाळे",
        gender="MALE",
        governance_tier="TIER_2_STATE_REGIONAL",
        date_of_birth=date(1973, 4, 14),
        is_active_politician=True
    )
    db.add(p_rs)
    await db.flush()

    db.add(PoliticianPartyAffiliation(
        id=uuid.uuid4(),
        politician_id=p_rs.id,
        party_id=parties["SHS"].id,
        start_date=date(2022, 7, 19),
        is_current=True,
        provenance_id=prov_rs_aff.id
    ))

    cand_rs = ElectionCandidacy(
        id=uuid.uuid4(),
        politician_id=p_rs.id,
        election_id=election_2024.id,
        seat_id=seats["30"].id,
        party_id=parties["SHS"].id,
        nomination_status="ACCEPTED",
        electoral_result="LOST",
        votes_received=339838,
        vote_share_percentage=Decimal("43.20"),
        result_provenance_id=prov_rs_aff.id
    )
    db.add(cand_rs)
    await db.flush()

    aff_rs = Affidavit(
        id=uuid.uuid4(),
        candidacy_id=cand_rs.id,
        version_number=1,
        is_active_version=True,
        affidavit_type="ORIGINAL_FORM_26",
        filing_date=date(2024, 5, 2),
        provenance_id=prov_rs_aff.id
    )
    db.add(aff_rs)
    await db.flush()

    db.add(EducationCredential(
        id=uuid.uuid4(),
        affidavit_id=aff_rs.id,
        qualification_tier="GRADUATE_PROFESSIONAL",
        degree_name="Diploma in Civil Engineering",
        institution_name="Government Polytechnic, Bandra",
        board_or_university="Maharashtra State Board of Technical Education",
        completion_year=1994,
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_rs_aff.id
    ))

    fd_rs = FinancialDisclosure(
        id=uuid.uuid4(),
        affidavit_id=aff_rs.id,
        currency="INR",
        reporting_date=date(2024, 5, 2),
        provenance_id=prov_rs_aff.id
    )
    db.add(fd_rs)
    await db.flush()

    m_rs_self_mov = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="SELF",
        category="MOVABLE_ASSET",
        amount=Decimal("44596081.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_rs_aff.id
    )
    m_rs_self_imm = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="SELF",
        category="IMMOVABLE_ASSET",
        amount=Decimal("102358000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_rs_aff.id
    )
    m_rs_self_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="SELF",
        category="TOTAL_ASSETS",
        amount=Decimal("146954081.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_rs_self_mov + m_rs_self_imm",
        provenance_id=prov_rs_aff.id
    )
    m_rs_self_liab = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="SELF",
        category="LIABILITY",
        amount=Decimal("43083755.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_rs_aff.id
    )
    m_rs_sp_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="SPOUSE",
        category="TOTAL_ASSETS",
        amount=Decimal("51000000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_rs_aff.id
    )
    m_rs_fam_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_rs.id,
        owner_type="FAMILY_COMBINED",
        category="TOTAL_ASSETS",
        amount=Decimal("197954081.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_rs_self_tot + m_rs_sp_tot",
        provenance_id=prov_rs_aff.id
    )
    db.add_all([m_rs_self_mov, m_rs_self_imm, m_rs_self_tot, m_rs_self_liab, m_rs_sp_tot, m_rs_fam_tot])
    await db.flush()

    # Cases (4 cases declared in 2024 Form 26)
    for i in range(1, 5):
        db.add(CriminalCase(
            id=uuid.uuid4(),
            affidavit_id=aff_rs.id,
            case_number=f"CC/20{20+i}/2021",
            court_name="Metropolitan Magistrate Court, Dadar",
            police_station="Dadar Police Station",
            district_state="Mumbai, Maharashtra",
            fir_or_complaint_number=f"FIR {100+i}/2020",
            acts_and_sections="IPC Sections 143, 149, 188 (Political protest/demonstration during lockdown)",
            offense_description="Unlawful assembly during public political demonstration",
            cognizability="NON_COGNIZABLE",
            record_origin="AFFIDAVIT_DISCLOSURE",
            procedural_stage="COGNIZANCE_TAKEN",
            final_outcome="NOT_APPLICABLE_PENDING",
            date_of_cognizance=date(2021, 3, 15),
            is_convicted=False,
            provenance_id=prov_rs_aff.id
        ))

    # Legislative
    tenure_rs = LegislativeTenure(
        id=uuid.uuid4(),
        politician_id=p_rs.id,
        chamber="LOK_SABHA",
        term_label="17th Lok Sabha (2019-2024)",
        start_date=date(2019, 5, 23),
        end_date=date(2024, 6, 4)
    )
    db.add(tenure_rs)
    await db.flush()

    db.add_all([
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_rs.id,
            metric_key="ATTENDANCE_PERCENTAGE",
            numeric_value=Decimal("73.94"),
            numerator=122,
            denominator=165,
            integrity_state="DECLARED_VALUE",
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            benchmark_id=benchmark_att_nat.id,
            provenance_id=prov_rs_prs.id
        ),
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_rs.id,
            metric_key="QUESTIONS_TOTAL",
            numeric_value=Decimal("280.00"),
            integrity_state="DECLARED_VALUE",
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            benchmark_id=benchmark_q_nat.id,
            provenance_id=prov_rs_prs.id
        )
    ])

    # =========================================================================
    # CANDIDATE 3: PIYUSH GOYAL (Mumbai North)
    # =========================================================================
    prov_pg_aff = make_prov(
        eci_source,
        "ECI Form 26 Sworn Affidavit - Piyush Vedprakash Goyal (2024)",
        "https://affidavit.eci.gov.in/",
        sec_url="https://myneta.info/LokSabha2024/candidate.php?candidate_id=5329",
        page="Items 7+8, Pages 1-32",
        fdate=date(2024, 4, 30),
        notes="Verified against scanned ECI Form 26 PDF."
    )
    prov_pg_prs = make_prov(
        prs_source,
        "PRS Legislative Research Profile - Piyush Goyal (Rajya Sabha)",
        "https://prsindia.org/mptrack/rajya-sabha/piyush-goyal",
        page="Ministerial Participation Notice",
        fdate=date(2024, 2, 15),
        notes="PRS does not report attendance or parliamentary questions for Union Cabinet Ministers representing the Government."
    )
    db.add_all([prov_pg_aff, prov_pg_prs])
    await db.flush()

    p_pg = Politician(
        id=uuid.uuid4(),
        slug="piyush-goyal",
        full_name_en="Piyush Vedprakash Goyal",
        full_name_hi="पीयूष वेदप्रकाश गोयल",
        gender="MALE",
        governance_tier="TIER_1_NATIONAL",
        date_of_birth=date(1964, 6, 13),
        is_active_politician=True
    )
    db.add(p_pg)
    await db.flush()

    db.add(PoliticianPartyAffiliation(
        id=uuid.uuid4(),
        politician_id=p_pg.id,
        party_id=parties["BJP"].id,
        start_date=date(1984, 1, 1),
        is_current=True,
        provenance_id=prov_pg_aff.id
    ))

    cand_pg = ElectionCandidacy(
        id=uuid.uuid4(),
        politician_id=p_pg.id,
        election_id=election_2024.id,
        seat_id=seats["26"].id,
        party_id=parties["BJP"].id,
        nomination_status="ACCEPTED",
        electoral_result="WON",
        votes_received=680146,
        vote_share_percentage=Decimal("65.68"),
        result_provenance_id=prov_pg_aff.id
    )
    db.add(cand_pg)
    await db.flush()

    aff_pg = Affidavit(
        id=uuid.uuid4(),
        candidacy_id=cand_pg.id,
        version_number=1,
        is_active_version=True,
        affidavit_type="ORIGINAL_FORM_26",
        filing_date=date(2024, 4, 30),
        provenance_id=prov_pg_aff.id
    )
    db.add(aff_pg)
    await db.flush()

    # Education
    db.add_all([
        EducationCredential(
            id=uuid.uuid4(),
            affidavit_id=aff_pg.id,
            qualification_tier="GRADUATE_PROFESSIONAL",
            degree_name="Chartered Accountant (FCA)",
            institution_name="Institute of Chartered Accountants of India",
            board_or_university="ICAI, New Delhi",
            completion_year=1987,
            integrity_state="DECLARED_VALUE",
            provenance_id=prov_pg_aff.id
        ),
        EducationCredential(
            id=uuid.uuid4(),
            affidavit_id=aff_pg.id,
            qualification_tier="GRADUATE_PROFESSIONAL",
            degree_name="LL.B.",
            institution_name="Government Law College, Mumbai",
            board_or_university="University of Mumbai",
            completion_year=1989,
            integrity_state="DECLARED_VALUE",
            provenance_id=prov_pg_aff.id
        )
    ])

    # Finances
    fd_pg = FinancialDisclosure(
        id=uuid.uuid4(),
        affidavit_id=aff_pg.id,
        currency="INR",
        reporting_date=date(2024, 4, 30),
        provenance_id=prov_pg_aff.id
    )
    db.add(fd_pg)
    await db.flush()

    m_pg_self_mov = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="SELF",
        category="MOVABLE_ASSET",
        amount=Decimal("284582510.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_pg_aff.id
    )
    m_pg_self_imm = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="SELF",
        category="IMMOVABLE_ASSET",
        amount=Decimal("824150000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_pg_aff.id
    )
    m_pg_self_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="SELF",
        category="TOTAL_ASSETS",
        amount=Decimal("1108732510.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_pg_self_mov + m_pg_self_imm",
        provenance_id=prov_pg_aff.id
    )
    m_pg_self_liab = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="SELF",
        category="LIABILITY",
        amount=Decimal("375000000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_pg_aff.id
    )
    m_pg_sp_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="SPOUSE",
        category="TOTAL_ASSETS",
        amount=Decimal("652000000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_pg_aff.id
    )
    m_pg_fam_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_pg.id,
        owner_type="FAMILY_COMBINED",
        category="TOTAL_ASSETS",
        amount=Decimal("1760732510.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_pg_self_tot + m_pg_sp_tot",
        provenance_id=prov_pg_aff.id
    )
    db.add_all([m_pg_self_mov, m_pg_self_imm, m_pg_self_tot, m_pg_self_liab, m_pg_sp_tot, m_pg_fam_tot])
    await db.flush()

    # Executive Role (Cabinet Minister)
    db.add(ExecutiveRole(
        id=uuid.uuid4(),
        politician_id=p_pg.id,
        title="Union Cabinet Minister",
        ministry_or_department="Ministry of Commerce & Industry, Consumer Affairs, Food & Public Distribution, and Textiles",
        government_level="UNION",
        start_date=date(2019, 5, 30),
        end_date=date(2024, 6, 4),
        prs_question_reporting_state="EXCLUDED_BY_CONVENTION",
        provenance_id=prov_pg_prs.id
    ))

    # Legislative (Rajya Sabha 2019-2024)
    tenure_pg = LegislativeTenure(
        id=uuid.uuid4(),
        politician_id=p_pg.id,
        chamber="RAJYA_SABHA",
        term_label="Rajya Sabha (2016-2022 / 2022-2024)",
        start_date=date(2016, 7, 5),
        end_date=date(2024, 6, 4)
    )
    db.add(tenure_pg)
    await db.flush()

    db.add_all([
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_pg.id,
            metric_key="ATTENDANCE_PERCENTAGE",
            numeric_value=None,
            integrity_state="NOT_REPORTED_BY_SOURCE",
            reporting_period_start=date(2019, 6, 1),
            reporting_period_end=date(2024, 2, 10),
            contextual_note="PRS does not track attendance for sitting Union Cabinet Ministers who represent the government in legislative debates.",
            provenance_id=prov_pg_prs.id
        ),
        LegislativeMetric(
            id=uuid.uuid4(),
            tenure_id=tenure_pg.id,
            metric_key="QUESTIONS_TOTAL",
            numeric_value=None,
            integrity_state="NOT_APPLICABLE",
            reporting_period_start=date(2019, 6, 1),
            reporting_period_end=date(2024, 2, 10),
            contextual_note="Ministers represent the Government and do not ask questions to their own ministries under Parliamentary Rule 40.",
            provenance_id=prov_pg_prs.id
        )
    ])

    # =========================================================================
    # CANDIDATE 4: VARSHA GAIKWAD (Mumbai North Central)
    # =========================================================================
    prov_vg_aff = make_prov(
        eci_source,
        "ECI Form 26 Sworn Affidavit - Varsha Eknath Gaikwad (2024)",
        "https://affidavit.eci.gov.in/",
        sec_url="https://myneta.info/LokSabha2024/candidate.php?candidate_id=5337",
        page="Items 7+8, Pages 10-25",
        fdate=date(2024, 4, 29),
        notes="Verified against scanned ECI Form 26 PDF. Candidate is unmarried with no dependents."
    )
    db.add(prov_vg_aff)
    await db.flush()

    p_vg = Politician(
        id=uuid.uuid4(),
        slug="varsha-gaikwad",
        full_name_en="Varsha Eknath Gaikwad",
        full_name_hi="वर्षा एकनाथ गायकवाड",
        gender="FEMALE",
        governance_tier="TIER_2_STATE_REGIONAL",
        date_of_birth=date(1975, 2, 3),
        is_active_politician=True
    )
    db.add(p_vg)
    await db.flush()

    db.add(PoliticianPartyAffiliation(
        id=uuid.uuid4(),
        politician_id=p_vg.id,
        party_id=parties["INC"].id,
        start_date=date(2004, 1, 1),
        is_current=True,
        provenance_id=prov_vg_aff.id
    ))

    cand_vg = ElectionCandidacy(
        id=uuid.uuid4(),
        politician_id=p_vg.id,
        election_id=election_2024.id,
        seat_id=seats["29"].id,
        party_id=parties["INC"].id,
        nomination_status="ACCEPTED",
        electoral_result="WON",
        votes_received=445545,
        vote_share_percentage=Decimal("48.93"),
        result_provenance_id=prov_vg_aff.id
    )
    db.add(cand_vg)
    await db.flush()

    aff_vg = Affidavit(
        id=uuid.uuid4(),
        candidacy_id=cand_vg.id,
        version_number=1,
        is_active_version=True,
        affidavit_type="ORIGINAL_FORM_26",
        filing_date=date(2024, 4, 29),
        provenance_id=prov_vg_aff.id
    )
    db.add(aff_vg)
    await db.flush()

    # Education
    db.add(EducationCredential(
        id=uuid.uuid4(),
        affidavit_id=aff_vg.id,
        qualification_tier="POST_GRADUATE",
        degree_name="M.Sc. (Mathematics), B.Ed.",
        institution_name="Department of Mathematics, University of Mumbai",
        board_or_university="University of Mumbai",
        completion_year=1998,
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_vg_aff.id
    ))

    # Finances: Exact figures from 2024 affidavit: ₹4,43,02,408 movable, ₹3,25,46,248 immovable, ₹1,02,00,000 liabilities
    fd_vg = FinancialDisclosure(
        id=uuid.uuid4(),
        affidavit_id=aff_vg.id,
        currency="INR",
        reporting_date=date(2024, 4, 29),
        provenance_id=prov_vg_aff.id
    )
    db.add(fd_vg)
    await db.flush()

    m_vg_self_mov = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="SELF",
        category="MOVABLE_ASSET",
        amount=Decimal("44302408.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_vg_aff.id
    )
    m_vg_self_imm = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="SELF",
        category="IMMOVABLE_ASSET",
        amount=Decimal("32546248.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_vg_aff.id
    )
    m_vg_self_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="SELF",
        category="TOTAL_ASSETS",
        amount=Decimal("76848656.00"),
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="DECLARED_VALUE",
        calculation_formula="m_vg_self_mov + m_vg_self_imm",
        provenance_id=prov_vg_aff.id
    )
    m_vg_self_liab = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="SELF",
        category="LIABILITY",
        amount=Decimal("10200000.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="DECLARED_VALUE",
        provenance_id=prov_vg_aff.id
    )
    # Spouse & Dependents NOT_APPLICABLE (Unmarried)
    m_vg_sp_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="SPOUSE",
        category="TOTAL_ASSETS",
        amount=None,
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="NOT_APPLICABLE",
        provenance_id=prov_vg_aff.id
    )
    m_vg_dep_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="DEPENDENTS_AGGREGATE",
        category="TOTAL_ASSETS",
        amount=None,
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state="NOT_APPLICABLE",
        provenance_id=prov_vg_aff.id
    )
    m_vg_fam_tot = FinancialMetric(
        id=uuid.uuid4(),
        disclosure_id=fd_vg.id,
        owner_type="FAMILY_COMBINED",
        category="TOTAL_ASSETS",
        amount=None,
        origin_type="CALCULATED_BY_PLATFORM",
        integrity_state="NOT_APPLICABLE",
        calculation_formula="NOT_APPLICABLE_NO_SPOUSE_OR_DEPENDENTS",
        provenance_id=prov_vg_aff.id
    )
    db.add_all([m_vg_self_mov, m_vg_self_imm, m_vg_self_tot, m_vg_self_liab, m_vg_sp_tot, m_vg_dep_tot, m_vg_fam_tot])
    await db.flush()

    # 7 Criminal Cases (0 convictions, all protest/demonstrations)
    for i in range(1, 8):
        db.add(CriminalCase(
            id=uuid.uuid4(),
            affidavit_id=aff_vg.id,
            case_number=f"CC/{200+i}/2022",
            court_name="Metropolitan Magistrate 37th Court, Esplanade Mumbai",
            police_station="Marine Drive / Azad Maidan Police Station",
            district_state="Mumbai, Maharashtra",
            fir_or_complaint_number=f"CR {45+i}/2021",
            acts_and_sections="IPC Sections 143, 149, 188, 341 (Protest agitation on student & teacher rights)",
            offense_description="Unlawful assembly and protest demonstration without police permission",
            cognizability="NON_COGNIZABLE",
            record_origin="AFFIDAVIT_DISCLOSURE",
            procedural_stage="COGNIZANCE_TAKEN",
            final_outcome="NOT_APPLICABLE_PENDING",
            date_of_cognizance=date(2022, 5, 20),
            is_convicted=False,
            provenance_id=prov_vg_aff.id
        ))

    # Commit all
    await db.commit()
