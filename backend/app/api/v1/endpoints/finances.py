import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.financial import FinancialDisclosureResponse
from backend.app.services.financial_service import get_candidacy_finances

router = APIRouter()

@router.get("/candidacies/{candidacy_id}/finances", response_model=FinancialDisclosureResponse)
async def get_finances(
    candidacy_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve normalized Form 26 financial disclosures for an election candidacy."""
    finances = await get_candidacy_finances(db, candidacy_id)
    if not finances:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Financial disclosures for candidacy '{candidacy_id}' were not found."
        )
    return finances
