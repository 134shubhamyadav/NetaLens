from typing import List, Optional
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.activity import (
    PoliticalActivitySchema,
    EntityMatchResultSchema
)
from backend.app.services.activity_service import ActivityService

router = APIRouter()

@router.get(
    "/politicians/{slug_or_id}/activities",
    response_model=List[PoliticalActivitySchema],
    summary="Get politician activity timeline",
    description="Returns chronological verified legislative, policy, and constituency activities."
)
async def get_politician_activities(
    slug_or_id: str,
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    activities = await ActivityService.list_activities_for_politician(
        db=db,
        identifier=slug_or_id,
        limit=limit
    )
    return activities

@router.get(
    "/activities/recent",
    response_model=List[PoliticalActivitySchema],
    summary="Live civic intelligence feed",
    description="Global feed of verified official actions, debates, and constituency projects."
)
async def get_recent_activities(
    category: Optional[str] = Query(None, description="Filter by category: LEGISLATIVE, EXECUTIVE, CONSTITUENCY, POLICY, CIVIC"),
    limit: int = Query(30, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    return await ActivityService.list_recent_activities(
        db=db,
        category=category,
        limit=limit
    )

@router.get(
    "/activities/resolve-entity",
    response_model=EntityMatchResultSchema,
    summary="Test political entity resolution",
    description="Resolves raw candidate names using aliases, honorific stripping, and contextual corroboration."
)
async def resolve_entity(
    name: str = Query(..., min_length=2, description="Candidate name variant or mention"),
    party: Optional[str] = Query(None, description="Optional party code (e.g., BJP, INC, SSUBT)"),
    constituency: Optional[str] = Query(None, description="Optional constituency name"),
    db: AsyncSession = Depends(get_db)
):
    return await ActivityService.test_identity_resolution(
        db=db,
        raw_name=name,
        party=party,
        constituency=constituency
    )
