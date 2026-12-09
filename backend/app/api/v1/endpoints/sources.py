import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.source import SourceDetailSchema, MetricDiscrepancySchema
from backend.app.services.source_service import get_source, list_discrepancies

router = APIRouter()

@router.get("/sources/{source_id}", response_model=SourceDetailSchema)
async def get_source_detail(
    source_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve canonical metadata and document citations for an authoritative source."""
    source = await get_source(db, source_id)
    if not source:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Source with id '{source_id}' was not found."
        )
    return source

@router.get("/discrepancies", response_model=List[MetricDiscrepancySchema])
async def get_discrepancies(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    """List tracked discrepancies between primary ECI filings and secondary transcriptions."""
    return await list_discrepancies(db, skip=skip, limit=limit)
