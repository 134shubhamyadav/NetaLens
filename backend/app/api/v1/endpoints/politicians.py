from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.politician import PoliticianSummarySchema, PoliticianDetailResponse
from backend.app.services.politician_service import list_politicians, get_politician_by_slug_or_id

router = APIRouter()

@router.get("/politicians", response_model=List[PoliticianSummarySchema])
async def get_politicians(
    q: Optional[str] = Query(None, description="Search query matching name or slug"),
    party: Optional[str] = Query(None, description="Filter by political party"),
    seat: Optional[str] = Query(None, description="Filter by constituency name"),
    tier: Optional[str] = Query(None, description="Filter by tier: TIER_1_NATIONAL, TIER_2_STATE_REGIONAL, TIER_3_LOCAL_GRASSROOTS"),
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    """Retrieve verified politician report card summaries with filtering and pagination."""
    return await list_politicians(db, query=q, party=party, seat=seat, tier=tier, skip=skip, limit=limit)

@router.get("/politicians/{slug_or_id}", response_model=PoliticianDetailResponse)
async def get_politician(
    slug_or_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve complete, verified civic report card profile for a politician."""
    politician = await get_politician_by_slug_or_id(db, slug_or_id)
    if not politician:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Politician with identifier '{slug_or_id}' was not found in verified registry."
        )
    return politician
