import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.db.session import get_db
from backend.app.models.candidacies import Affidavit
from backend.app.models.legal import CriminalCase, CriminalCaseEvent
from backend.app.schemas.legal import LegalSummarySchema, CriminalCaseSchema

router = APIRouter()

@router.get("/candidacies/{candidacy_id}/legal", response_model=LegalSummarySchema)
async def get_legal_records(
    candidacy_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve itemized criminal proceedings and FIRs for a candidacy."""
    stmt = (
        select(Affidavit)
        .where(Affidavit.candidacy_id == candidacy_id, Affidavit.is_active_version == True)
        .options(
            selectinload(Affidavit.criminal_cases).selectinload(CriminalCase.events).selectinload(CriminalCaseEvent.provenance),
            selectinload(Affidavit.criminal_cases).selectinload(CriminalCase.provenance)
        )
    )
    result = await db.execute(stmt)
    affidavit = result.scalar_one_or_none()

    if not affidavit:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Active affidavit for candidacy '{candidacy_id}' was not found."
        )

    cases = affidavit.criminal_cases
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

    return LegalSummarySchema(
        total_cases_declared=len(cases),
        cognizable_cases_count=cog_count,
        charges_framed_count=chg_count,
        convicted_cases_count=conv_count,
        cases=case_schemas
    )
