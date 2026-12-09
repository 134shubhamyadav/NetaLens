from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.comparison import CandidateComparisonResponse
from backend.app.services.comparison_service import compare_candidates

router = APIRouter()

@router.get("/compare", response_model=CandidateComparisonResponse)
async def compare_politicians(
    c1: str = Query(..., description="Slug or ID of candidate 1"),
    c2: str = Query(..., description="Slug or ID of candidate 2"),
    db: AsyncSession = Depends(get_db)
):
    """Generate an objective, side-by-side metric comparison between two candidates."""
    comparison = await compare_candidates(db, slug1=c1, slug2=c2)
    if not comparison:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"One or both candidates ('{c1}', '{c2}') were not found in the verified database."
        )
    return comparison
