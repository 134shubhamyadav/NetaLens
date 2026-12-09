import uuid
from typing import Optional, List
from sqlalchemy import select, or_, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.models.civic import Politician, PoliticianPartyAffiliation, RepresentationSeat
from backend.app.models.candidacies import ElectionCandidacy, Affidavit, EducationCredential
from backend.app.models.finances import FinancialDisclosure, FinancialMetric
from backend.app.models.legal import CriminalCase
from backend.app.models.parliament import LegislativeTenure, LegislativeMetric, ExecutiveRole
from backend.app.schemas.politician import PoliticianSummarySchema, PoliticianDetailResponse
from backend.app.schemas.candidacy import CandidacyDetailSchema, EducationCredentialSchema
from backend.app.schemas.financial import FinancialSummarySchema
from backend.app.schemas.legal import LegalSummarySchema, CriminalCaseSchema
from backend.app.schemas.legislative import LegislativeTenureSchema, LegislativeMetricSchema, ExecutiveRoleSchema
from backend.app.schemas.common import IntegrityState, ProvenanceSchema, VerificationStatus

async def list_politicians(
    db: AsyncSession,
    query: Optional[str] = None,
    party: Optional[str] = None,
    seat: Optional[str] = None,
    tier: Optional[str] = None,
    skip: int = 0,
    limit: int = 20
) -> List[PoliticianSummarySchema]:
    stmt = (
        select(Politician)
        .options(
            selectinload(Politician.affiliations).selectinload(PoliticianPartyAffiliation.party),
            selectinload(Politician.affiliations).selectinload(PoliticianPartyAffiliation.provenance),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.seat),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.party),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.education_credentials).selectinload(EducationCredential.provenance),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.financial_disclosure).selectinload(FinancialDisclosure.metrics).selectinload(FinancialMetric.provenance),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.financial_disclosure).selectinload(FinancialDisclosure.provenance),
            selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.criminal_cases).selectinload(CriminalCase.provenance),
            selectinload(Politician.legislative_tenures).selectinload(LegislativeTenure.metrics).selectinload(LegislativeMetric.provenance),
        )
    )

    if query:
        stmt = stmt.where(
            or_(
                Politician.full_name_en.ilike(f"%{query}%"),
                Politician.full_name_hi.ilike(f"%{query}%"),
                Politician.slug.ilike(f"%{query}%")
            )
        )
    if tier:
        stmt = stmt.where(Politician.governance_tier == tier)

    stmt = stmt.offset(skip).limit(limit)
    result = await db.execute(stmt)
    politicians = result.scalars().all()

    summaries: List[PoliticianSummarySchema] = []
    for p in politicians:
        curr_aff = next((a for a in p.affiliations if a.is_current), None)
        party_name = curr_aff.party.name if curr_aff else "Independent"
        party_abbr = curr_aff.party.abbreviation if curr_aff else "IND"

        # Latest candidacy
        latest_cand = p.candidacies[-1] if p.candidacies else None
        seat_name = latest_cand.seat.name if latest_cand else "Unspecified"
        seat_type = latest_cand.seat.seat_type if latest_cand else "LOK_SABHA"
        state_or_ut = latest_cand.seat.state_or_ut if latest_cand else "Maharashtra"

        # Active affidavit data
        active_aff = None
        if latest_cand and latest_cand.affidavits:
            active_aff = next((a for a in latest_cand.affidavits if a.is_active_version), latest_cand.affidavits[-1])

        # Assets & legal
        total_assets = None
        assets_state = IntegrityState.NOT_DISCLOSED
        cases_count = 0
        edu_qual = None

        if active_aff:
            if active_aff.financial_disclosure:
                for m in active_aff.financial_disclosure.metrics:
                    if m.owner_type == "SELF" and m.category == "TOTAL_ASSETS":
                        total_assets = m.amount
                        assets_state = IntegrityState(m.integrity_state)
            cases_count = len(active_aff.criminal_cases)
            if active_aff.education_credentials:
                edu_qual = active_aff.education_credentials[-1].degree_name

        # Attendance from tenures
        attendance = None
        att_state = IntegrityState.NOT_REPORTED_BY_SOURCE
        if p.legislative_tenures:
            for t in p.legislative_tenures:
                for m in t.metrics:
                    if m.metric_key == "ATTENDANCE_PERCENTAGE":
                        attendance = m.numeric_value
                        att_state = IntegrityState(m.integrity_state)

        # Filters
        if party and party_abbr.lower() != party.lower() and party_name.lower() != party.lower():
            continue
        if seat and seat.lower() not in seat_name.lower():
            continue

        summaries.append(
            PoliticianSummarySchema(
                id=p.id,
                slug=p.slug,
                full_name_en=p.full_name_en,
                full_name_hi=p.full_name_hi,
                current_party_name=party_name,
                current_party_abbreviation=party_abbr,
                current_seat_name=seat_name,
                seat_type=seat_type,
                governance_tier=p.governance_tier,
                state_or_ut=state_or_ut,
                total_assets_declared=total_assets,
                total_assets_state=assets_state,
                criminal_cases_count=cases_count,
                education_qualification=edu_qual,
                attendance_percentage=attendance,
                attendance_state=att_state,
                image_url=f"/images/politicians/{p.slug}.jpg"
            )
        )

    return summaries

async def get_politician_by_slug_or_id(
    db: AsyncSession,
    identifier: str
) -> Optional[PoliticianDetailResponse]:
    # Check if identifier is UUID
    is_uuid = False
    try:
        parsed_uuid = uuid.UUID(identifier)
        is_uuid = True
    except ValueError:
        pass

    stmt = select(Politician).options(
        selectinload(Politician.facts).selectinload(Politician.facts.property.mapper.class_.provenance),
        selectinload(Politician.affiliations).selectinload(PoliticianPartyAffiliation.party),
        selectinload(Politician.affiliations).selectinload(PoliticianPartyAffiliation.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.election),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.seat),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.party),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.education_credentials).selectinload(EducationCredential.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.financial_disclosure).selectinload(FinancialDisclosure.metrics).selectinload(FinancialMetric.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.financial_disclosure).selectinload(FinancialDisclosure.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.criminal_cases).selectinload(CriminalCase.events).selectinload(CriminalCase.events.property.mapper.class_.provenance),
        selectinload(Politician.candidacies).selectinload(ElectionCandidacy.affidavits).selectinload(Affidavit.criminal_cases).selectinload(CriminalCase.provenance),
        selectinload(Politician.legislative_tenures).selectinload(LegislativeTenure.metrics).selectinload(LegislativeMetric.provenance),
        selectinload(Politician.legislative_tenures).selectinload(LegislativeTenure.metrics).selectinload(LegislativeMetric.benchmark),
        selectinload(Politician.executive_roles).selectinload(ExecutiveRole.provenance),
    )

    if is_uuid:
        stmt = stmt.where(Politician.id == parsed_uuid)
    else:
        stmt = stmt.where(Politician.slug == identifier)

    result = await db.execute(stmt)
    p = result.scalar_one_or_none()
    if not p:
        return None

    # Current affiliation
    curr_aff = next((a for a in p.affiliations if a.is_current), p.affiliations[0] if p.affiliations else None)
    current_party_schema = {
        "id": curr_aff.id,
        "party_id": curr_aff.party_id,
        "party_name": curr_aff.party.name,
        "party_abbreviation": curr_aff.party.abbreviation,
        "official_symbol_url": curr_aff.party.official_symbol_url,
        "start_date": curr_aff.start_date,
        "end_date": curr_aff.end_date,
        "is_current": curr_aff.is_current,
        "provenance": curr_aff.provenance
    }

    # Candidacies schemas
    cand_schemas = []
    active_aff = None
    for c in p.candidacies:
        active_c_aff = next((a for a in c.affidavits if a.is_active_version), c.affidavits[-1] if c.affidavits else None)
        if not active_aff and active_c_aff:
            active_aff = active_c_aff
        cand_schemas.append(
            CandidacyDetailSchema(
                id=c.id,
                politician_id=c.politician_id,
                election_year=c.election.election_year,
                chamber=c.election.chamber,
                seat_name=c.seat.name,
                state_or_ut=c.seat.state_or_ut,
                party_name=c.party.name,
                party_abbreviation=c.party.abbreviation,
                nomination_status=c.nomination_status,
                electoral_result=c.electoral_result,
                votes_received=c.votes_received,
                vote_share_percentage=float(c.vote_share_percentage) if c.vote_share_percentage else None,
                active_affidavit_id=active_c_aff.id if active_c_aff else None
            )
        )

    # Education credentials
    edu_list = []
    latest_edu = None
    if active_aff and active_aff.education_credentials:
        for ec in active_aff.education_credentials:
            sc = EducationCredentialSchema(
                id=ec.id,
                qualification_tier=ec.qualification_tier,
                degree_name=ec.degree_name,
                institution_name=ec.institution_name,
                board_or_university=ec.board_or_university,
                completion_year=ec.completion_year,
                integrity_state=IntegrityState(ec.integrity_state),
                provenance=ec.provenance
            )
            edu_list.append(sc)
        latest_edu = edu_list[-1] if edu_list else None

    # Financial summary
    fin_summary = None
    if active_aff and active_aff.financial_disclosure:
        fd = active_aff.financial_disclosure
        self_mov = None
        self_imm = None
        self_tot = None
        self_liab = None
        sp_tot = None
        sp_state = IntegrityState.NOT_APPLICABLE
        dep_tot = None
        dep_state = IntegrityState.NOT_APPLICABLE

        for m in fd.metrics:
            if m.owner_type == "SELF":
                if m.category == "MOVABLE_ASSET": self_mov = m.amount
                elif m.category == "IMMOVABLE_ASSET": self_imm = m.amount
                elif m.category == "TOTAL_ASSETS": self_tot = m.amount
                elif m.category == "LIABILITY": self_liab = m.amount
            elif m.owner_type == "SPOUSE" and m.category == "TOTAL_ASSETS":
                sp_tot = m.amount
                sp_state = IntegrityState(m.integrity_state)
            elif m.owner_type == "DEPENDENTS_AGGREGATE" and m.category == "TOTAL_ASSETS":
                dep_tot = m.amount
                dep_state = IntegrityState(m.integrity_state)

        # Family combined total
        comb_tot = None
        comb_state = IntegrityState.NOT_APPLICABLE
        if sp_state == IntegrityState.DECLARED_VALUE and dep_state in (IntegrityState.DECLARED_VALUE, IntegrityState.DECLARED_ZERO):
            if self_tot is not None and sp_tot is not None:
                comb_tot = self_tot + sp_tot + (dep_tot or 0)
                comb_state = IntegrityState.DECLARED_VALUE
        elif sp_state == IntegrityState.DECLARED_ZERO and dep_state == IntegrityState.DECLARED_ZERO:
            comb_tot = self_tot
            comb_state = IntegrityState.DECLARED_VALUE

        fin_summary = FinancialSummarySchema(
            candidate_movable_assets=self_mov,
            candidate_immovable_assets=self_imm,
            candidate_total_assets=self_tot,
            candidate_total_liabilities=self_liab,
            spouse_total_assets=sp_tot,
            spouse_assets_state=sp_state,
            dependents_total_assets=dep_tot,
            dependents_assets_state=dep_state,
            family_combined_total_assets=comb_tot,
            family_combined_state=comb_state,
            currency=fd.currency,
            reporting_date=fd.reporting_date,
            provenance=fd.provenance
        )

    # Legal summary
    legal_summary = None
    if active_aff:
        cases = active_aff.criminal_cases
        cog_count = sum(1 for c in cases if c.cognizability == "COGNIZABLE")
        chg_count = sum(1 for c in cases if c.procedural_stage in ("CHARGES_FRAMED", "EVIDENCE_TRIAL", "FINAL_ARGUMENTS"))
        conv_count = sum(1 for c in cases if c.is_convicted is True)

        case_schemas = [
            CriminalCaseSchema(
                id=c.id,
                case_number=c.case_number,
                court_name=c.court_name,
                police_station=c.police_station,
                district_state=c.district_state,
                fir_or_complaint_number=c.fir_or_complaint_number,
                acts_and_sections=c.acts_and_sections,
                offense_description=c.offense_description,
                cognizability=c.cognizability,
                record_origin=c.record_origin,
                procedural_stage=c.procedural_stage,
                final_outcome=c.final_outcome,
                date_of_cognizance=c.date_of_cognizance,
                date_of_charges_framed=c.date_of_charges_framed,
                is_convicted=c.is_convicted,
                appeal_details=c.appeal_details,
                provenance=c.provenance,
                events=[e for e in c.events]
            ) for c in cases
        ]
        legal_summary = LegalSummarySchema(
            total_cases_declared=len(cases),
            cognizable_cases_count=cog_count,
            charges_framed_count=chg_count,
            convicted_cases_count=conv_count,
            cases=case_schemas
        )

    # Legislative tenures
    leg_tenures = []
    for t in p.legislative_tenures:
        m_schemas = []
        for m in t.metrics:
            m_schemas.append(
                LegislativeMetricSchema(
                    id=m.id,
                    metric_key=m.metric_key,
                    numeric_value=m.numeric_value,
                    numerator=m.numerator,
                    denominator=m.denominator,
                    integrity_state=IntegrityState(m.integrity_state),
                    reporting_period_start=m.reporting_period_start,
                    reporting_period_end=m.reporting_period_end,
                    contextual_note=m.contextual_note,
                    benchmark=m.benchmark,
                    provenance=m.provenance
                )
            )
        leg_tenures.append(
            LegislativeTenureSchema(
                id=t.id,
                chamber=t.chamber,
                term_label=t.term_label,
                start_date=t.start_date,
                end_date=t.end_date,
                metrics=m_schemas
            )
        )

    # Executive roles
    exec_roles = [
        ExecutiveRoleSchema(
            id=r.id,
            title=r.title,
            ministry_or_department=r.ministry_or_department,
            government_level=r.government_level,
            start_date=r.start_date,
            end_date=r.end_date,
            prs_question_reporting_state=r.prs_question_reporting_state,
            provenance=r.provenance
        ) for r in p.executive_roles
    ]

    return PoliticianDetailResponse(
        id=p.id,
        slug=p.slug,
        full_name_en=p.full_name_en,
        full_name_hi=p.full_name_hi,
        gender=p.gender,
        governance_tier=p.governance_tier,
        date_of_birth=p.date_of_birth,
        is_active_politician=p.is_active_politician,
        current_party=current_party_schema,
        affiliations_history=[
            {
                "id": a.id,
                "party_id": a.party_id,
                "party_name": a.party.name,
                "party_abbreviation": a.party.abbreviation,
                "official_symbol_url": a.party.official_symbol_url,
                "start_date": a.start_date,
                "end_date": a.end_date,
                "is_current": a.is_current,
                "provenance": a.provenance
            } for a in p.affiliations
        ],
        profile_facts=[
            {
                "id": f.id,
                "fact_key": f.fact_key,
                "fact_value": f.fact_value,
                "integrity_state": IntegrityState(f.integrity_state),
                "provenance": f.provenance
            } for f in p.facts
        ],
        candidacies=cand_schemas,
        latest_education=latest_edu,
        education_history=edu_list,
        latest_finances=fin_summary,
        legal_summary=legal_summary,
        legislative_tenures=leg_tenures,
        executive_roles=exec_roles
    )
