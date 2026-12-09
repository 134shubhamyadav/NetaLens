import uuid
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.models.civic import RepresentationSeat, Politician, PoliticalParty
from backend.app.models.candidacies import ElectionCandidacy
from backend.app.schemas.constituency import ConstituencySummarySchema, ConstituencyDetailSchema

router = APIRouter()

CONSTITUENCY_DISTRICTS = {
    "Mumbai South": "Mumbai City",
    "Mumbai South Central": "Mumbai Suburban",
    "Mumbai North": "Mumbai Suburban",
    "Mumbai North Central": "Mumbai Suburban",
    "Mumbai North East": "Mumbai Suburban",
    "Mumbai North West": "Mumbai Suburban",
    "Varanasi": "Varanasi",
    "Gandhinagar": "Gandhinagar",
    "Rae Bareli": "Rae Bareli",
    "Nagpur": "Nagpur",
    "Worli": "Mumbai City",
    "Malabar Hill": "Mumbai City",
    "Vandre East": "Mumbai Suburban",
    "Dharavi": "Mumbai City",
    "Kopri-Pachpakhadi": "Thane",
    "Nagpur South West": "Nagpur"
}

ELECTORATE_SIZES = {
    "Mumbai South": 1548000,
    "Mumbai South Central": 1620000,
    "Mumbai North": 1780000,
    "Mumbai North Central": 1690000,
    "Mumbai North East": 1590000,
    "Mumbai North West": 1740000,
    "Varanasi": 1960000,
    "Gandhinagar": 2150000,
    "Rae Bareli": 1820000,
    "Nagpur": 2160000,
    "Worli": 265000,
    "Malabar Hill": 280000,
    "Vandre East": 245000,
    "Dharavi": 255000,
    "Kopri-Pachpakhadi": 340000,
    "Nagpur South West": 380000
}

@router.get("/constituencies", response_model=List[ConstituencySummarySchema])
async def list_constituencies(
    state: Optional[str] = Query(None, description="Filter by state or UT"),
    seat_type: Optional[str] = Query(None, description="Filter by seat type (LOK_SABHA, VIDHAN_SABHA)"),
    db: AsyncSession = Depends(get_db)
):
    """Retrieve all monitored parliamentary and legislative constituencies."""
    stmt = select(RepresentationSeat)
    if state:
        stmt = stmt.where(func.lower(RepresentationSeat.state_or_ut) == state.lower())
    if seat_type:
        stmt = stmt.where(RepresentationSeat.seat_type == seat_type)

    result = await db.execute(stmt)
    seats = result.scalars().all()

    summary_list = []
    for seat in seats:
        # Count candidacies
        cand_stmt = (
            select(func.count(ElectionCandidacy.id))
            .where(ElectionCandidacy.seat_id == seat.id)
        )
        cand_count = (await db.execute(cand_stmt)).scalar() or 0

        summary_list.append(ConstituencySummarySchema(
            id=seat.id,
            name=seat.name,
            seat_type=seat.seat_type,
            state_or_ut=seat.state_or_ut,
            district=CONSTITUENCY_DISTRICTS.get(seat.name, seat.state_or_ut),
            constituency_number=seat.constituency_number,
            reservation_status=seat.reservation_status,
            is_active_delimitation=seat.is_active_delimitation,
            delimitation_year=seat.delimitation_year,
            electorate_size=ELECTORATE_SIZES.get(seat.name, 1500000),
            candidate_count=cand_count
        ))

    return summary_list

@router.get("/constituencies/{seat_id_or_name}", response_model=ConstituencyDetailSchema)
async def get_constituency(
    seat_id_or_name: str,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve detailed seat dossier, candidate list, and delimitation information."""
    stmt = select(RepresentationSeat).where(
        (func.lower(RepresentationSeat.name) == seat_id_or_name.lower().replace("-", " ")) |
        (func.lower(RepresentationSeat.name) == seat_id_or_name.lower())
    )
    result = await db.execute(stmt)
    seat = result.scalar_one_or_none()

    if not seat:
        # Try by UUID
        try:
            uid = uuid.UUID(seat_id_or_name)
            stmt = select(RepresentationSeat).where(RepresentationSeat.id == uid)
            seat = (await db.execute(stmt)).scalar_one_or_none()
        except ValueError:
            pass

    if not seat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Constituency '{seat_id_or_name}' not found."
        )

    # Fetch candidates
    cand_stmt = (
        select(ElectionCandidacy, Politician, PoliticalParty)
        .join(Politician, ElectionCandidacy.politician_id == Politician.id)
        .join(PoliticalParty, ElectionCandidacy.party_id == PoliticalParty.id)
        .where(ElectionCandidacy.seat_id == seat.id)
    )
    cand_res = await db.execute(cand_stmt)
    candidates = []
    for cand, pol, party in cand_res.all():
        candidates.append({
            "candidacy_id": str(cand.id),
            "politician_id": str(pol.id),
            "slug": pol.slug,
            "full_name_en": pol.full_name_en,
            "full_name_hi": pol.full_name_hi,
            "party_name": party.name,
            "party_abbreviation": party.abbreviation,
            "election_year": cand.election_year,
            "electoral_result": cand.electoral_result,
            "votes_received": cand.votes_received,
            "vote_share_percentage": cand.vote_share_percentage
        })

    return ConstituencyDetailSchema(
        id=seat.id,
        name=seat.name,
        seat_type=seat.seat_type,
        state_or_ut=seat.state_or_ut,
        district=CONSTITUENCY_DISTRICTS.get(seat.name, seat.state_or_ut),
        constituency_number=seat.constituency_number,
        reservation_status=seat.reservation_status,
        is_active_delimitation=seat.is_active_delimitation,
        delimitation_year=seat.delimitation_year,
        electorate_size=ELECTORATE_SIZES.get(seat.name, 1500000),
        overview=f"{seat.name} is a {seat.seat_type.replace('_', ' ')} constituency in {seat.state_or_ut} with {seat.reservation_status} reservation status under the {seat.delimitation_year} Delimitation Commission.",
        candidates=candidates,
        historical_results=[]
    )
