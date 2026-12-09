import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.db.session import get_db
from backend.app.models.civic import Politician
from backend.app.models.candidacies import ElectionCandidacy, Affidavit
from backend.app.schemas.candidacy import CandidacyDetailSchema

router = APIRouter()

@router.get("/politicians/{politician_id}/candidacies", response_model=List[CandidacyDetailSchema])
async def get_candidacies(
    politician_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve historical election candidacies contested by a politician."""
    stmt = (
        select(ElectionCandidacy)
        .where(ElectionCandidacy.politician_id == politician_id)
        .options(
            selectinload(ElectionCandidacy.election),
            selectinload(ElectionCandidacy.seat),
            selectinload(ElectionCandidacy.party),
            selectinload(ElectionCandidacy.affidavits)
        )
    )
    result = await db.execute(stmt)
    candidacies = result.scalars().all()

    if not candidacies:
        # Check if politician exists
        p_stmt = select(Politician.id).where(Politician.id == politician_id)
        p_res = await db.execute(p_stmt)
        if not p_res.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Politician {politician_id} not found."
            )

    results = []
    for c in candidacies:
        active_aff = next((a for a in c.affidavits if a.is_active_version), c.affidavits[-1] if c.affidavits else None)
        results.append(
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
                active_affidavit_id=active_aff.id if active_aff else None
            )
        )
    return results
