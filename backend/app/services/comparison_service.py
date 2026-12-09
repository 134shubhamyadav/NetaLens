from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.services.politician_service import get_politician_by_slug_or_id
from backend.app.schemas.comparison import (
    CandidateComparisonResponse,
    ComparisonMetricItem,
    ComparisonCandidateValue,
)
from backend.app.schemas.common import IntegrityState

async def compare_candidates(
    db: AsyncSession,
    slug1: str,
    slug2: str
) -> Optional[CandidateComparisonResponse]:
    c1 = await get_politician_by_slug_or_id(db, slug1)
    c2 = await get_politician_by_slug_or_id(db, slug2)

    if not c1 or not c2:
        return None

    # Determine common seat or latest seat
    seat1 = c1.candidacies[-1].seat_name if c1.candidacies else "General"
    seat2 = c2.candidacies[-1].seat_name if c2.candidacies else "General"
    constituency_label = seat1 if seat1 == seat2 else f"{seat1} vs {seat2}"

    metrics = []

    # 1. Total Declared Assets
    c1_assets = c1.latest_finances.candidate_total_assets if c1.latest_finances else None
    c2_assets = c2.latest_finances.candidate_total_assets if c2.latest_finances else None
    metrics.append(
        ComparisonMetricItem(
            category="TOTAL_ASSETS",
            label="Total Declared Assets",
            candidate1=ComparisonCandidateValue(
                value=float(c1_assets) if c1_assets else None,
                formatted_display=f"₹{c1_assets:,.0f}" if c1_assets else "Not Disclosed",
                state=IntegrityState.DECLARED_VALUE if c1_assets else IntegrityState.NOT_DISCLOSED,
                provenance=c1.latest_finances.provenance if c1.latest_finances else c1.candidacies[-1].active_affidavit_id
            ),
            candidate2=ComparisonCandidateValue(
                value=float(c2_assets) if c2_assets else None,
                formatted_display=f"₹{c2_assets:,.0f}" if c2_assets else "Not Disclosed",
                state=IntegrityState.DECLARED_VALUE if c2_assets else IntegrityState.NOT_DISCLOSED,
                provenance=c2.latest_finances.provenance if c2.latest_finances else c2.candidacies[-1].active_affidavit_id
            )
        )
    )

    # 2. Total Declared Liabilities
    c1_liab = c1.latest_finances.candidate_total_liabilities if c1.latest_finances else None
    c2_liab = c2.latest_finances.candidate_total_liabilities if c2.latest_finances else None
    metrics.append(
        ComparisonMetricItem(
            category="TOTAL_LIABILITIES",
            label="Total Declared Liabilities",
            candidate1=ComparisonCandidateValue(
                value=float(c1_liab) if c1_liab else 0.0,
                formatted_display=f"₹{c1_liab:,.0f}" if c1_liab else "₹0 (Nil)",
                state=IntegrityState.DECLARED_VALUE if c1_liab else IntegrityState.DECLARED_ZERO,
                provenance=c1.latest_finances.provenance
            ),
            candidate2=ComparisonCandidateValue(
                value=float(c2_liab) if c2_liab else 0.0,
                formatted_display=f"₹{c2_liab:,.0f}" if c2_liab else "₹0 (Nil)",
                state=IntegrityState.DECLARED_VALUE if c2_liab else IntegrityState.DECLARED_ZERO,
                provenance=c2.latest_finances.provenance
            )
        )
    )

    # 3. Criminal Cases
    c1_cases = c1.legal_summary.total_cases_declared if c1.legal_summary else 0
    c2_cases = c2.legal_summary.total_cases_declared if c2.legal_summary else 0
    metrics.append(
        ComparisonMetricItem(
            category="CRIMINAL_CASES",
            label="Declared Criminal Proceedings",
            candidate1=ComparisonCandidateValue(
                value=c1_cases,
                formatted_display=f"{c1_cases} Cases" if c1_cases > 0 else "0 (No Cases Declared)",
                state=IntegrityState.DECLARED_VALUE if c1_cases > 0 else IntegrityState.DECLARED_ZERO,
                provenance=c1.legal_summary.cases[0].provenance if c1.legal_summary and c1.legal_summary.cases else c1.latest_finances.provenance
            ),
            candidate2=ComparisonCandidateValue(
                value=c2_cases,
                formatted_display=f"{c2_cases} Cases" if c2_cases > 0 else "0 (No Cases Declared)",
                state=IntegrityState.DECLARED_VALUE if c2_cases > 0 else IntegrityState.DECLARED_ZERO,
                provenance=c2.legal_summary.cases[0].provenance if c2.legal_summary and c2.legal_summary.cases else c2.latest_finances.provenance
            )
        )
    )

    # 4. Educational Qualification
    c1_edu = c1.latest_education.degree_name if c1.latest_education else "Not Disclosed"
    c2_edu = c2.latest_education.degree_name if c2.latest_education else "Not Disclosed"
    metrics.append(
        ComparisonMetricItem(
            category="EDUCATION",
            label="Highest Declared Education",
            candidate1=ComparisonCandidateValue(
                value=c1_edu,
                formatted_display=c1_edu,
                state=IntegrityState.DECLARED_VALUE if c1.latest_education else IntegrityState.NOT_DISCLOSED,
                provenance=c1.latest_education.provenance if c1.latest_education else c1.latest_finances.provenance
            ),
            candidate2=ComparisonCandidateValue(
                value=c2_edu,
                formatted_display=c2_edu,
                state=IntegrityState.DECLARED_VALUE if c2.latest_education else IntegrityState.NOT_DISCLOSED,
                provenance=c2.latest_education.provenance if c2.latest_education else c2.latest_finances.provenance
            )
        )
    )

    # 5. Legislative Attendance
    c1_att = None
    c1_prov = None
    c1_chamber = None
    c1_num = None
    c1_den = None
    c1_state = IntegrityState.NOT_REPORTED_BY_SOURCE
    c1_bench = None
    c1_notes = None

    if c1.legislative_tenures:
        for t in c1.legislative_tenures:
            for m in t.metrics:
                if m.metric_key == "ATTENDANCE_PERCENTAGE":
                    c1_att = m.numeric_value
                    c1_prov = m.provenance
                    c1_chamber = t.chamber
                    c1_num = m.numerator
                    c1_den = m.denominator
                    c1_state = m.integrity_state
                    c1_bench = m.benchmark.benchmark_value if m.benchmark else None
                    c1_notes = m.contextual_note

    c2_att = None
    c2_prov = None
    c2_chamber = None
    c2_num = None
    c2_den = None
    c2_state = IntegrityState.NOT_REPORTED_BY_SOURCE
    c2_bench = None
    c2_notes = None

    if c2.legislative_tenures:
        for t in c2.legislative_tenures:
            for m in t.metrics:
                if m.metric_key == "ATTENDANCE_PERCENTAGE":
                    c2_att = m.numeric_value
                    c2_prov = m.provenance
                    c2_chamber = t.chamber
                    c2_num = m.numerator
                    c2_den = m.denominator
                    c2_state = m.integrity_state
                    c2_bench = m.benchmark.benchmark_value if m.benchmark else None
                    c2_notes = m.contextual_note

    metrics.append(
        ComparisonMetricItem(
            category="LEGISLATIVE_ATTENDANCE",
            label="Parliamentary Attendance",
            candidate1=ComparisonCandidateValue(
                value=float(c1_att) if c1_att else None,
                formatted_display=f"{c1_att}% ({c1_num} of {c1_den} Sittings)" if c1_att and c1_num else ("Not Tracked (Minister)" if c1_state == IntegrityState.NOT_REPORTED_BY_SOURCE else "Not Available"),
                state=c1_state,
                chamber=c1_chamber,
                chamber_benchmark=c1_bench,
                attendance_numerator=c1_num,
                attendance_denominator=c1_den,
                notes=c1_notes,
                provenance=c1_prov or c1.latest_finances.provenance
            ),
            candidate2=ComparisonCandidateValue(
                value=float(c2_att) if c2_att else None,
                formatted_display=f"{c2_att}% ({c2_num} of {c2_den} Sittings)" if c2_att and c2_num else ("Not Tracked (Minister)" if c2_state == IntegrityState.NOT_REPORTED_BY_SOURCE else "Not Available"),
                state=c2_state,
                chamber=c2_chamber,
                chamber_benchmark=c2_bench,
                attendance_numerator=c2_num,
                attendance_denominator=c2_den,
                notes=c2_notes,
                provenance=c2_prov or c2.latest_finances.provenance
            )
        )
    )

    return CandidateComparisonResponse(
        constituency_name=constituency_label,
        election_year=2024,
        chamber="LOK_SABHA",
        candidate1_slug=c1.slug,
        candidate1_name=c1.full_name_en,
        candidate1_party=c1.current_party.party_name,
        candidate2_slug=c2.slug,
        candidate2_name=c2.full_name_en,
        candidate2_party=c2.current_party.party_name,
        metrics=metrics
    )
