import hmac
import logging
from typing import Optional, Dict, Any
from fastapi import APIRouter, Depends, Header, Query, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.core.config import settings
from backend.app.db.session import get_db
from backend.app.schemas.activity import IngestionStatusResponse
from backend.app.services.activity_service import ActivityService

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/ingestion", tags=["Ingestion Pipeline"])

ALLOWED_WORKERS = {
    "PIB_ANNOUNCEMENTS",
    "PRS_MP_TRACK",
    "SANSAD_NEVA_LEGISLATION",
    "CIVIC_NEWS_INTELLIGENCE",
}


def require_admin_token(
    authorization: Optional[str] = Header(default=None),
    x_admin_token: Optional[str] = Header(default=None),
) -> None:
    """Enforce constant-time server-side Bearer/header auth on write ingestion endpoints."""
    expected = (settings.NETALENS_ADMIN_TOKEN or "").strip()
    if not expected:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Administrative ingestion trigger is disabled until NETALENS_ADMIN_TOKEN is configured.",
        )

    provided = ""
    if authorization and authorization.lower().startswith("bearer "):
        provided = authorization[7:].strip()
    elif x_admin_token:
        provided = x_admin_token.strip()

    if not provided:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing administrative authentication token.",
            headers={"WWW-Authenticate": 'Bearer realm="netalens-admin"'},
        )

    if not hmac.compare_digest(provided.encode("utf-8"), expected.encode("utf-8")):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid administrative authentication token.",
        )


@router.get(
    "/status",
    response_model=IngestionStatusResponse,
    summary="Get ingestion pipeline status",
    description="Returns worker sync status, historical job logs, and live database activity counts.",
)
async def get_status(db: AsyncSession = Depends(get_db)):
    return await ActivityService.get_ingestion_status(db)


@router.post(
    "/trigger",
    summary="Trigger ingestion pipeline (Admin Authenticated)",
    description="Triggers live sync for a validated worker or the entire pipeline. Requires NETALENS_ADMIN_TOKEN.",
)
async def trigger_pipeline(
    worker_name: Optional[str] = Query(
        None,
        description="Optional specific worker: PIB_ANNOUNCEMENTS, PRS_MP_TRACK, SANSAD_NEVA_LEGISLATION, CIVIC_NEWS_INTELLIGENCE",
    ),
    _: None = Depends(require_admin_token),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    if worker_name is not None and worker_name not in ALLOWED_WORKERS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid worker_name. Allowed values: {', '.join(sorted(ALLOWED_WORKERS))}.",
        )

    try:
        results = await ActivityService.trigger_ingestion(db, worker_name=worker_name)
        return {
            "status": "SUCCESS",
            "executed_workers": results,
        }
    except Exception:
        logger.exception("Ingestion pipeline execution failed")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Ingestion pipeline execution failed. Check server logs.",
        )
