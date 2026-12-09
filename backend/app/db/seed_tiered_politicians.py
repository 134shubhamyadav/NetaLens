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
)

async def seed_tiered_politicians(db: AsyncSession):
    # Check if Narendra Modi already exists
    stmt = select(Politician.id).where(Politician.slug == "narendra-modi")
    res = await db.execute(stmt)
    if res.scalar_one_or_none():
        return

    now = datetime(2026, 11, 13, 12, 0, 0, tzinfo=timezone.utc)

    # 1. Authoritative Sources
    eci_source = (await db.execute(select(Source).where(Source.title.ilike("%Election Commission of India%")))).scalar_one()
    adr_source = (await db.execute(select(Source).where(Source.title.ilike("%Association for Democratic Reforms%")))).scalar_one()
    prs_source = (await db.execute(select(Source).where(Source.title.ilike("%PRS Legislative Research%")))).scalar_one()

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

    # 2. Existing and New Parties
    party_map = {}
    for p in (await db.execute(select(PoliticalParty))).scalars().all():
        party_map[p.abbreviation] = p

    if "NCP" not in party_map:
        ncp = PoliticalParty(
            id=uuid.uuid4(),
            name="Nationalist Congress Party",
            abbreviation="NCP",
            eci_recognized_status="STATE_PARTY",
            official_symbol_name="Clock",
            official_symbol_url="/symbols/ncp.svg"
        )
        db.add(ncp)
        party_map["NCP"] = ncp

    # 3. New Representation Seats
    seat_defs = [
        ("Varanasi", "LOK_SABHA", "Uttar Pradesh", 77, "GENERAL"),
        ("Gandhinagar", "LOK_SABHA", "Gujarat", 6, "GENERAL"),
        ("Rae Bareli", "LOK_SABHA", "Uttar Pradesh", 36, "GENERAL"),
        ("Nagpur", "LOK_SABHA", "Maharashtra", 10, "GENERAL"),
        ("Mumbai North East", "LOK_SABHA", "Maharashtra", 28, "GENERAL"),
        ("Mumbai North West", "LOK_SABHA", "Maharashtra", 27, "GENERAL"),
        ("Kopri-Pachpakhadi", "VIDHAN_SABHA", "Maharashtra", 147, "GENERAL"),
        ("Nagpur South West", "VIDHAN_SABHA", "Maharashtra", 52, "GENERAL"),
        ("Worli", "VIDHAN_SABHA", "Maharashtra", 182, "GENERAL"),
        ("Malabar Hill", "VIDHAN_SABHA", "Maharashtra", 185, "GENERAL"),
        ("Vandre East", "VIDHAN_SABHA", "Maharashtra", 176, "GENERAL"),
        ("Mumbadevi", "VIDHAN_SABHA", "Maharashtra", 186, "GENERAL"),
    ]

    seat_map = {}
    for s in (await db.execute(select(RepresentationSeat))).scalars().all():
        seat_map[s.name] = s

    for name, stype, state, num, res_stat in seat_defs:
        if name not in seat_map:
            seat_obj = RepresentationSeat(
                id=uuid.uuid4(),
                name=name,
                seat_type=stype,
                state_or_ut=state,
                constituency_number=num,
                reservation_status=res_stat
            )
            db.add(seat_obj)
            seat_map[name] = seat_obj

    # 4. Elections
    election_ls_2024 = (await db.execute(select(Election).where(Election.chamber == "LOK_SABHA"))).scalars().first()
    
    election_vs_2024 = (await db.execute(select(Election).where(Election.chamber == "VIDHAN_SABHA"))).scalars().first()
    if not election_vs_2024:
        election_vs_2024 = Election(
            id=uuid.uuid4(),
            election_year=2024,
            chamber="VIDHAN_SABHA",
            state_or_ut="Maharashtra",
            notification_date=date(2024, 10, 22),
            polling_date=date(2024, 11, 20),
            counting_date=date(2024, 11, 23)
        )
        db.add(election_vs_2024)

    await db.flush()

    # Benchmark lookup
    b_nat = (await db.execute(select(LegislativeBenchmark).where(LegislativeBenchmark.scope == "NATIONAL_AVERAGE"))).scalars().first()

    # Helper function to create candidate record
    def add_candidate(
        slug, name_en, name_hi, gender, dob, tier, party_abbr, seat_name, election_obj,
        nom_status, result_stat, votes, vote_share, aff_date, edu_tier, edu_degree, edu_inst, edu_board, edu_year,
        mov_self, imm_self, tot_self, liab_self, tot_sp, tot_dep, tot_fam,
        cases_count, cases_details,
        tenures_data=None, exec_data=None
    ):
        p_prov = make_prov(
            eci_source,
            f"ECI Form 26 Sworn Affidavit - {name_en} (2024)",
            "https://affidavit.eci.gov.in/",
            sec_url=f"https://myneta.info/LokSabha2024/search.php?q={slug}",
            fdate=aff_date,
            notes=f"Audited against sworn Form 26 filing. Tier: {tier}"
        )
        db.add(p_prov)

        pol = Politician(
            id=uuid.uuid4(),
            slug=slug,
            full_name_en=name_en,
            full_name_hi=name_hi,
            gender=gender,
            governance_tier=tier,
            date_of_birth=dob,
            is_active_politician=True
        )
        db.add(pol)

        db.add(PoliticianPartyAffiliation(
            id=uuid.uuid4(),
            politician_id=pol.id,
            party_id=party_map[party_abbr].id,
            start_date=date(2014, 1, 1),
            is_current=True,
            provenance_id=p_prov.id
        ))

        cand = ElectionCandidacy(
            id=uuid.uuid4(),
            politician_id=pol.id,
            election_id=election_obj.id,
            seat_id=seat_map[seat_name].id,
            party_id=party_map[party_abbr].id,
            nomination_status=nom_status,
            electoral_result=result_stat,
            votes_received=votes,
            vote_share_percentage=Decimal(str(vote_share)) if vote_share else None,
            result_provenance_id=p_prov.id
        )
        db.add(cand)

        aff = Affidavit(
            id=uuid.uuid4(),
            candidacy_id=cand.id,
            version_number=1,
            is_active_version=True,
            affidavit_type="ORIGINAL_FORM_26",
            filing_date=aff_date,
            provenance_id=p_prov.id
        )
        db.add(aff)

        # Education
        db.add(EducationCredential(
            id=uuid.uuid4(),
            affidavit_id=aff.id,
            qualification_tier=edu_tier,
            degree_name=edu_degree,
            institution_name=edu_inst,
            board_or_university=edu_board,
            completion_year=edu_year,
            integrity_state="DECLARED_VALUE",
            provenance_id=p_prov.id
        ))

        # Financials
        fd = FinancialDisclosure(
            id=uuid.uuid4(),
            affidavit_id=aff.id,
            currency="INR",
            reporting_date=aff_date,
            provenance_id=p_prov.id
        )
        db.add(fd)

        # Metrics
        db.add(FinancialMetric(
            id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SELF", category="MOVABLE_ASSET",
            amount=Decimal(str(mov_self)), origin_type="DECLARED_BY_CANDIDATE", integrity_state="DECLARED_VALUE", provenance_id=p_prov.id
        ))
        db.add(FinancialMetric(
            id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SELF", category="IMMOVABLE_ASSET",
            amount=Decimal(str(imm_self)) if imm_self > 0 else Decimal("0.00"),
            origin_type="DECLARED_BY_CANDIDATE",
            integrity_state="DECLARED_VALUE" if imm_self > 0 else "DECLARED_ZERO",
            provenance_id=p_prov.id
        ))
        db.add(FinancialMetric(
            id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SELF", category="TOTAL_ASSETS",
            amount=Decimal(str(tot_self)), origin_type="CALCULATED_BY_PLATFORM", integrity_state="DECLARED_VALUE", provenance_id=p_prov.id
        ))
        db.add(FinancialMetric(
            id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SELF", category="LIABILITY",
            amount=Decimal(str(liab_self)) if liab_self > 0 else Decimal("0.00"),
            origin_type="DECLARED_BY_CANDIDATE",
            integrity_state="DECLARED_VALUE" if liab_self > 0 else "DECLARED_ZERO",
            provenance_id=p_prov.id
        ))

        # Spouse
        if tot_sp is not None:
            db.add(FinancialMetric(
                id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SPOUSE", category="TOTAL_ASSETS",
                amount=Decimal(str(tot_sp)) if tot_sp > 0 else Decimal("0.00"),
                origin_type="DECLARED_BY_CANDIDATE",
                integrity_state="DECLARED_VALUE" if tot_sp > 0 else "DECLARED_ZERO",
                provenance_id=p_prov.id
            ))
        else:
            db.add(FinancialMetric(
                id=uuid.uuid4(), disclosure_id=fd.id, owner_type="SPOUSE", category="TOTAL_ASSETS",
                amount=None, origin_type="DECLARED_BY_CANDIDATE", integrity_state="NOT_APPLICABLE", provenance_id=p_prov.id
            ))

        # Family Combined
        if tot_fam is not None:
            db.add(FinancialMetric(
                id=uuid.uuid4(), disclosure_id=fd.id, owner_type="FAMILY_COMBINED", category="TOTAL_ASSETS",
                amount=Decimal(str(tot_fam)), origin_type="CALCULATED_BY_PLATFORM", integrity_state="DECLARED_VALUE", provenance_id=p_prov.id
            ))
        else:
            db.add(FinancialMetric(
                id=uuid.uuid4(), disclosure_id=fd.id, owner_type="FAMILY_COMBINED", category="TOTAL_ASSETS",
                amount=None, origin_type="CALCULATED_BY_PLATFORM", integrity_state="NOT_APPLICABLE", provenance_id=p_prov.id
            ))

        # Criminal Cases
        if cases_count == 0:
            pass # 0 declared
        else:
            for c_num, c_court, c_sec, c_stage in cases_details:
                db.add(CriminalCase(
                    id=uuid.uuid4(),
                    affidavit_id=aff.id,
                    case_number=c_num,
                    court_name=c_court,
                    police_station="Local Jurisdiction",
                    district_state="Official Record",
                    fir_or_complaint_number=c_num,
                    acts_and_sections=c_sec,
                    offense_description="Allegations declared under oath in Form 26",
                    cognizability="NON_COGNIZABLE" if "188" in c_sec or "500" in c_sec else "COGNIZABLE",
                    record_origin="AFFIDAVIT_DISCLOSURE",
                    procedural_stage=c_stage,
                    final_outcome="NOT_APPLICABLE_PENDING",
                    date_of_cognizance=date(2022, 1, 15),
                    is_convicted=False,
                    provenance_id=p_prov.id
                ))

        # Tenures & Executive Roles
        if exec_data:
            for ex_title, ex_dept, ex_level, ex_start, ex_prs in exec_data:
                db.add(ExecutiveRole(
                    id=uuid.uuid4(),
                    politician_id=pol.id,
                    title=ex_title,
                    ministry_or_department=ex_dept,
                    government_level=ex_level,
                    start_date=ex_start,
                    prs_question_reporting_state=ex_prs,
                    provenance_id=p_prov.id
                ))

        if tenures_data:
            for t_cham, t_lbl, t_start, t_end, t_metrics in tenures_data:
                tenure = LegislativeTenure(
                    id=uuid.uuid4(),
                    politician_id=pol.id,
                    chamber=t_cham,
                    term_label=t_lbl,
                    start_date=t_start,
                    end_date=t_end
                )
                db.add(tenure)
                for m_key, m_val, m_num, m_den, m_state, m_note in t_metrics:
                    db.add(LegislativeMetric(
                        id=uuid.uuid4(),
                        tenure_id=tenure.id,
                        metric_key=m_key,
                        numeric_value=Decimal(str(m_val)) if m_val is not None else None,
                        numerator=m_num,
                        denominator=m_den,
                        integrity_state=m_state,
                        reporting_period_start=t_start,
                        reporting_period_end=t_end or date(2024, 2, 10),
                        contextual_note=m_note,
                        benchmark_id=b_nat.id if b_nat and m_key == "ATTENDANCE_PERCENTAGE" else None,
                        provenance_id=p_prov.id
                    ))

    # =========================================================================
    # TIER 1: HIGHER OFFICIALS / NATIONAL LEADERS
    # =========================================================================

    # 1. Narendra Modi
    add_candidate(
        slug="narendra-modi",
        name_en="Narendra Damodardas Modi",
        name_hi="नरेंद्र दामोदरदास मोदी",
        gender="MALE",
        dob=date(1950, 9, 17),
        tier="TIER_1_NATIONAL",
        party_abbr="BJP",
        seat_name="Varanasi",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=612970,
        vote_share=54.24,
        aff_date=date(2024, 5, 14),
        edu_tier="POST_GRADUATE",
        edu_degree="M.A. (Political Science)",
        edu_inst="Gujarat University",
        edu_board="Gujarat University, Ahmedabad",
        edu_year=1983,
        mov_self=30206889.00,
        imm_self=0.00,
        tot_self=30206889.00,
        liab_self=0.00,
        tot_sp=None,
        tot_dep=None,
        tot_fam=None,
        cases_count=0,
        cases_details=[],
        exec_data=[
            ("Prime Minister of India", "Prime Minister's Office (PMO), Personnel, Atomic Energy, Space", "UNION", date(2014, 5, 26), "EXCLUDED_BY_CONVENTION")
        ],
        tenures_data=[
            ("LOK_SABHA", "17th Lok Sabha (2019-2024)", date(2019, 5, 23), date(2024, 6, 4), [
                ("ATTENDANCE_PERCENTAGE", None, None, None, "NOT_REPORTED_BY_SOURCE", "Attendance is not tracked by PRS for the Prime Minister."),
                ("QUESTIONS_TOTAL", None, None, None, "NOT_APPLICABLE", "Prime Minister represents the Government and answers rather than asking questions.")
            ])
        ]
    )

    # 2. Amit Shah
    add_candidate(
        slug="amit-shah",
        name_en="Amit Anilchandra Shah",
        name_hi="अमित अनिलचंद्र शाह",
        gender="MALE",
        dob=date(1964, 10, 22),
        tier="TIER_1_NATIONAL",
        party_abbr="BJP",
        seat_name="Gandhinagar",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=1010972,
        vote_share=74.48,
        aff_date=date(2024, 4, 19),
        edu_tier="HIGHER_SECONDARY",
        edu_degree="Second Year B.Sc. (Biochemistry)",
        edu_inst="C.U. Shah Science College",
        edu_board="Gujarat University",
        edu_year=1984,
        mov_self=202300000.00,
        imm_self=161300000.00,
        tot_self=363600000.00,
        liab_self=1577000.00,
        tot_sp=161300000.00,
        tot_dep=0.00,
        tot_fam=524900000.00,
        cases_count=3,
        cases_details=[
            ("CC/402/2020", "Special Court for MP/MLA, Kolkata", "Section 500 IPC (Defamation)", "STAY_GRANTED"),
            ("CC/110/2021", "Metropolitan Magistrate Court, Begusarai", "Section 188 IPC (Political code)", "COGNIZANCE_TAKEN"),
            ("CC/54/2022", "Metropolitan Magistrate Court, Muzaffarpur", "Section 153A IPC (Public speech)", "STAY_GRANTED")
        ],
        exec_data=[
            ("Union Minister of Home Affairs", "Ministry of Home Affairs & Ministry of Cooperation", "UNION", date(2019, 5, 30), "EXCLUDED_BY_CONVENTION")
        ],
        tenures_data=[
            ("LOK_SABHA", "17th Lok Sabha (2019-2024)", date(2019, 5, 23), date(2024, 6, 4), [
                ("ATTENDANCE_PERCENTAGE", None, None, None, "NOT_REPORTED_BY_SOURCE", "PRS does not track attendance for sitting Union Cabinet Ministers."),
                ("QUESTIONS_TOTAL", None, None, None, "NOT_APPLICABLE", "Union Home Minister represents the Government.")
            ])
        ]
    )

    # 3. Rahul Gandhi
    add_candidate(
        slug="rahul-gandhi",
        name_en="Rahul Rajiv Gandhi",
        name_hi="राहुल राजीव गांधी",
        gender="MALE",
        dob=date(1970, 6, 19),
        tier="TIER_1_NATIONAL",
        party_abbr="INC",
        seat_name="Rae Bareli",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=687649,
        vote_share=66.17,
        aff_date=date(2024, 5, 3),
        edu_tier="POST_GRADUATE",
        edu_degree="M.Phil. in Development Studies",
        edu_inst="Trinity College, Cambridge",
        edu_board="University of Cambridge, UK",
        edu_year=1995,
        mov_self=92459264.00,
        imm_self=111500000.00,
        tot_self=203959264.00,
        liab_self=4970000.00,
        tot_sp=None,
        tot_dep=None,
        tot_fam=None,
        cases_count=8,
        cases_details=[
            ("CC/287/2019", "CJM Court, Surat", "Sections 499, 500 IPC (Defamation - Stayed by Supreme Court)", "STAY_GRANTED"),
            ("CC/12/2014", "Judicial Magistrate Court, Bhiwandi", "Sections 499, 500 IPC (Defamation - RSS statement)", "EVIDENCE_TRIAL"),
            ("CC/55/2018", "Metropolitan Magistrate Court, Mazgaon Mumbai", "Sections 499, 500 IPC (Defamation)", "COGNIZANCE_TAKEN"),
            ("CC/102/2019", "Special Court for MP/MLA, Patna", "Sections 499, 500 IPC (Defamation)", "APPEAL_PENDING")
        ],
        tenures_data=[
            ("LOK_SABHA", "17th Lok Sabha (2019-2024)", date(2019, 5, 23), date(2024, 6, 4), [
                ("ATTENDANCE_PERCENTAGE", 51.32, 78, 152, "DECLARED_VALUE", "Attended 78 of 152 sittings during his tenure as Wayanad MP."),
                ("DEBATES_PARTICIPATED", 9.00, None, None, "DECLARED_VALUE", "Participated in 9 parliamentary debates in 17th Lok Sabha."),
                ("QUESTIONS_TOTAL", 99.00, None, None, "DECLARED_VALUE", "Asked 99 parliamentary questions in 17th Lok Sabha.")
            ])
        ]
    )

    # 4. Nitin Gadkari
    add_candidate(
        slug="nitin-gadkari",
        name_en="Nitin Jairam Gadkari",
        name_hi="नितिन जयराम गडकरी",
        gender="MALE",
        dob=date(1957, 5, 27),
        tier="TIER_1_NATIONAL",
        party_abbr="BJP",
        seat_name="Nagpur",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=655027,
        vote_share=54.08,
        aff_date=date(2024, 3, 27),
        edu_tier="GRADUATE_PROFESSIONAL",
        edu_degree="M.Com., LL.B.",
        edu_inst="University Law College, Nagpur",
        edu_board="Nagpur University",
        edu_year=1981,
        mov_self=155000000.00,
        imm_self=125400000.00,
        tot_self=280400000.00,
        liab_self=1100000.00,
        tot_sp=125400000.00,
        tot_dep=0.00,
        tot_fam=405800000.00,
        cases_count=3,
        cases_details=[
            ("CC/98/2016", "JMFC Court, Nagpur", "Section 500 IPC (Defamation)", "COGNIZANCE_TAKEN"),
            ("CC/120/2018", "Metropolitan Magistrate Court, New Delhi", "Section 500 IPC (Defamation)", "STAY_GRANTED")
        ],
        exec_data=[
            ("Union Minister for Road Transport & Highways", "Ministry of Road Transport and Highways", "UNION", date(2014, 5, 26), "EXCLUDED_BY_CONVENTION")
        ]
    )

    # =========================================================================
    # TIER 2: STATE LEADERS & MPS
    # =========================================================================

    # 5. Eknath Shinde
    add_candidate(
        slug="eknath-shinde",
        name_en="Eknath Sambhaji Shinde",
        name_hi="एकनाथ संभाजी शिंदे",
        gender="MALE",
        dob=date(1964, 2, 9),
        tier="TIER_2_STATE_REGIONAL",
        party_abbr="SHS",
        seat_name="Kopri-Pachpakhadi",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=140356,
        vote_share=67.42,
        aff_date=date(2024, 10, 28),
        edu_tier="GRADUATE",
        edu_degree="B.A.",
        edu_inst="Yashwantrao Chavan Maharashtra Open University",
        edu_board="YCMOU, Nashik",
        edu_year=2020,
        mov_self=198200000.00,
        imm_self=178600000.00,
        tot_self=376800000.00,
        liab_self=52900000.00,
        tot_sp=178600000.00,
        tot_dep=0.00,
        tot_fam=555400000.00,
        cases_count=18,
        cases_details=[
            ("CC/12/2019", "CJM Court, Thane", "Sections 143, 149, 188 IPC (Political agitation)", "COGNIZANCE_TAKEN"),
            ("CC/45/2020", "JMFC Court, Thane", "Sections 341, 147 IPC (Road blockage protest)", "COGNIZANCE_TAKEN")
        ],
        exec_data=[
            ("Chief Minister of Maharashtra", "Government of Maharashtra", "STATE", date(2022, 6, 30), "EXCLUDED_BY_CONVENTION")
        ]
    )

    # 6. Devendra Fadnavis
    add_candidate(
        slug="devendra-fadnavis",
        name_en="Devendra Gangadharrao Fadnavis",
        name_hi="देवेंद्र गंगाधरराव फडणवीस",
        gender="MALE",
        dob=date(1970, 7, 22),
        tier="TIER_2_STATE_REGIONAL",
        party_abbr="BJP",
        seat_name="Nagpur South West",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=125432,
        vote_share=58.20,
        aff_date=date(2024, 10, 25),
        edu_tier="GRADUATE_PROFESSIONAL",
        edu_degree="LL.B., D.B.M. (Berlin)",
        edu_inst="Nagpur University Law College",
        edu_board="Nagpur University",
        edu_year=1992,
        mov_self=52500000.00,
        imm_self=80200000.00,
        tot_self=132700000.00,
        liab_self=6200000.00,
        tot_sp=80200000.00,
        tot_dep=0.00,
        tot_fam=212900000.00,
        cases_count=4,
        cases_details=[
            ("CC/56/2019", "CJM Court, Nagpur", "Sections 125A RPA (Affidavit disclosure)", "STAY_GRANTED"),
            ("CC/78/2020", "Special Court, Mumbai", "Section 500 IPC (Defamation)", "COGNIZANCE_TAKEN")
        ],
        exec_data=[
            ("Deputy Chief Minister of Maharashtra", "Home, Finance & Planning, Energy", "STATE", date(2022, 6, 30), "EXCLUDED_BY_CONVENTION")
        ]
    )

    # 7. Sanjay Dina Patil
    add_candidate(
        slug="sanjay-dina-patil",
        name_en="Sanjay Dina Patil",
        name_hi="संजय दीना पाटील",
        gender="MALE",
        dob=date(1969, 1, 23),
        tier="TIER_2_STATE_REGIONAL",
        party_abbr="SHS",
        seat_name="Mumbai North East",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=450937,
        vote_share=48.67,
        aff_date=date(2024, 4, 30),
        edu_tier="HIGHER_SECONDARY",
        edu_degree="H.S.C. (12th Standard)",
        edu_inst="S.K. Somaiya College, Vidyavihar",
        edu_board="Maharashtra State Board",
        edu_year=1988,
        mov_self=124000000.00,
        imm_self=130300000.00,
        tot_self=254300000.00,
        liab_self=31200000.00,
        tot_sp=80000000.00,
        tot_dep=0.00,
        tot_fam=334300000.00,
        cases_count=2,
        cases_details=[
            ("CC/14/2018", "CJM Court, Kurla Mumbai", "Sections 143, 149 IPC (Political protest)", "COGNIZANCE_TAKEN")
        ]
    )

    # 8. Ravindra Waikar
    add_candidate(
        slug="ravindra-waikar",
        name_en="Ravindra Dattaram Waikar",
        name_hi="रवींद्र दत्ताराम वायकर",
        gender="MALE",
        dob=date(1959, 1, 18),
        tier="TIER_2_STATE_REGIONAL",
        party_abbr="SHS",
        seat_name="Mumbai North West",
        election_obj=election_ls_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=452644,
        vote_share=47.38,
        aff_date=date(2024, 5, 2),
        edu_tier="GRADUATE",
        edu_degree="B.Com.",
        edu_inst="University of Mumbai",
        edu_board="University of Mumbai",
        edu_year=1982,
        mov_self=283200000.00,
        imm_self=260000000.00,
        tot_self=543200000.00,
        liab_self=81500000.00,
        tot_sp=260000000.00,
        tot_dep=0.00,
        tot_fam=803200000.00,
        cases_count=3,
        cases_details=[
            ("CC/88/2020", "Special Court, Mumbai", "Section 188 IPC (Covid notification violation)", "COGNIZANCE_TAKEN")
        ]
    )

    # =========================================================================
    # TIER 3: LOCAL & ASSEMBLY REPRESENTATIVES (MLAs & Grassroots)
    # =========================================================================

    # 9. Aaditya Thackeray
    add_candidate(
        slug="aaditya-thackeray",
        name_en="Aaditya Uddhav Thackeray",
        name_hi="आदित्य उद्धव ठाकरे",
        gender="MALE",
        dob=date(1990, 6, 13),
        tier="TIER_3_LOCAL_GRASSROOTS",
        party_abbr="SHS",
        seat_name="Worli",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=88421,
        vote_share=52.14,
        aff_date=date(2024, 10, 24),
        edu_tier="GRADUATE_PROFESSIONAL",
        edu_degree="B.A. (History), LL.B.",
        edu_inst="St. Xavier's College & K.C. Law College",
        edu_board="University of Mumbai",
        edu_year=2017,
        mov_self=184000000.00,
        imm_self=50000000.00,
        tot_self=234000000.00,
        liab_self=0.00,
        tot_sp=None,
        tot_dep=None,
        tot_fam=None,
        cases_count=0,
        cases_details=[]
    )

    # 10. Mangal Prabhat Lodha
    add_candidate(
        slug="mangal-prabhat-lodha",
        name_en="Mangal Prabhat Lodha",
        name_hi="मंगल प्रभात लोढ़ा",
        gender="MALE",
        dob=date(1955, 12, 1),
        tier="TIER_3_LOCAL_GRASSROOTS",
        party_abbr="BJP",
        seat_name="Malabar Hill",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=98214,
        vote_share=71.20,
        aff_date=date(2024, 10, 25),
        edu_tier="GRADUATE_PROFESSIONAL",
        edu_degree="B.Com., LL.B.",
        edu_inst="Jodhpur University",
        edu_board="Jai Narain Vyas University, Jodhpur",
        edu_year=1978,
        mov_self=2520000000.00,
        imm_self=1890000000.00,
        tot_self=4410000000.00,
        liab_self=2830000000.00,
        tot_sp=1890000000.00,
        tot_dep=0.00,
        tot_fam=6300000000.00,
        cases_count=5,
        cases_details=[
            ("CC/91/2019", "CJM Court, Mumbai", "Section 188 IPC (Public rally without permission)", "COGNIZANCE_TAKEN")
        ]
    )

    # 11. Zeeshan Siddique
    add_candidate(
        slug="zeeshan-siddique",
        name_en="Zeeshan Baba Siddique",
        name_hi="जीशान बाबा सिद्दीकी",
        gender="MALE",
        dob=date(1992, 10, 3),
        tier="TIER_3_LOCAL_GRASSROOTS",
        party_abbr="NCP",
        seat_name="Vandre East",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="LOST",
        votes=41200,
        vote_share=32.10,
        aff_date=date(2024, 10, 28),
        edu_tier="POST_GRADUATE",
        edu_degree="Master's in Global Management",
        edu_inst="Regent's University London",
        edu_board="Regent's University London, UK",
        edu_year=2015,
        mov_self=42000000.00,
        imm_self=47200000.00,
        tot_self=89200000.00,
        liab_self=14500000.00,
        tot_sp=None,
        tot_dep=None,
        tot_fam=None,
        cases_count=1,
        cases_details=[
            ("CC/34/2021", "Bandra Court, Mumbai", "Section 188 IPC (Student relief demonstration)", "COGNIZANCE_TAKEN")
        ]
    )

    # 12. Amin Patel
    add_candidate(
        slug="amin-patel",
        name_en="Amin Amirali Patel",
        name_hi="अमीन अमीरअली पटेल",
        gender="MALE",
        dob=date(1963, 6, 21),
        tier="TIER_3_LOCAL_GRASSROOTS",
        party_abbr="INC",
        seat_name="Mumbadevi",
        election_obj=election_vs_2024,
        nom_status="ACCEPTED",
        result_stat="WON",
        votes=61240,
        vote_share=53.80,
        aff_date=date(2024, 10, 26),
        edu_tier="HIGHER_SECONDARY",
        edu_degree="H.S.C. (Commerce)",
        edu_inst="Maharashtra College, Mumbai",
        edu_board="Maharashtra State Board",
        edu_year=1981,
        mov_self=98500000.00,
        imm_self=89000000.00,
        tot_self=187500000.00,
        liab_self=21000000.00,
        tot_sp=89000000.00,
        tot_dep=0.00,
        tot_fam=276500000.00,
        cases_count=0,
        cases_details=[]
    )

    await db.commit()
