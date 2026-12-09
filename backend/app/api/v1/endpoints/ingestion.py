from typing import Optional, List, Dict, Any
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.schemas.activity import IngestionStatusResponse
from backend.app.services.activity_service import ActivityService

router = APIRouter(prefix="/ingestion", tags=["Ingestion Pipeline"])

@router.get(
    "/status",
    response_model=IngestionStatusResponse,
    summary="Get ingestion pipeline status",
    description="Returns worker sync status, historical job logs, and live database activity counts."
)
async def get_status(db: AsyncSession = Depends(get_db)):
    return await ActivityService.get_ingestion_status(db)

@router.post(
    "/trigger",
    summary="Trigger ingestion pipeline",
    description="Triggers live sync for a specific worker or the entire pipeline."
)
async def trigger_pipeline(
    worker_name: Optional[str] = Query(None, description="Optional specific worker: PIB_ANNOUNCEMENTS, PRS_MP_TRACK, SANSAD_NEVA_LEGISLATION, CIVIC_NEWS_INTELLIGENCE"),
    db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    try:
        results = await ActivityService.trigger_ingestion(db, worker_name=worker_name)
        return {
            "status": "SUCCESS",
            "executed_workers": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
