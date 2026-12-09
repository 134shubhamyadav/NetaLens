import uuid
import logging
from abc import ABC, abstractmethod
from datetime import datetime, timezone
from typing import Dict, Any, Optional, Tuple, List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.models.activity import PoliticalActivity, IngestionJob

logger = logging.getLogger(__name__)

class BaseIngestionWorker(ABC):
    """
    Abstract base class for all authoritative Indian political data ingestion workers.
    Provides standard job tracking, error collection, deduplication, and update tracking.
    """

    def __init__(self, worker_name: str):
        self.worker_name = worker_name
        self.current_job: Optional[IngestionJob] = None
        self.records_ingested = 0
        self.records_updated = 0
        self.errors_count = 0
        self.errors: List[str] = []

    async def start_job(self, db: AsyncSession, context: Optional[str] = None) -> IngestionJob:
        """Create and persist a new running IngestionJob record."""
        job = IngestionJob(
            id=uuid.uuid4(),
            worker_name=self.worker_name,
            status="RUNNING",
            started_at=datetime.now(timezone.utc),
            records_ingested=0,
            records_updated=0,
            errors_count=0,
            execution_context=context
        )
        db.add(job)
        await db.commit()
        await db.refresh(job)
        self.current_job = job
        self.records_ingested = 0
        self.records_updated = 0
        self.errors_count = 0
        self.errors = []
        logger.info(f"[{self.worker_name}] Ingestion job {job.id} started.")
        return job

    async def upsert_activity(
        self,
        db: AsyncSession,
        activity_data: Dict[str, Any]
    ) -> Tuple[bool, bool]:
        """
        Deduplicate and upsert a PoliticalActivity based on external_reference_id.
        Returns: (is_new: bool, is_updated: bool)
        """
        ext_ref = activity_data.get("external_reference_id")
        
        existing: Optional[PoliticalActivity] = None
        if ext_ref:
            stmt = select(PoliticalActivity).where(PoliticalActivity.external_reference_id == ext_ref)
            res = await db.execute(stmt)
            existing = res.scalars().first()

        now = datetime.now(timezone.utc)

        if existing:
            # Update fields if changed
            existing.title = activity_data.get("title", existing.title)
            existing.summary = activity_data.get("summary", existing.summary)
            existing.source_url = activity_data.get("source_url", existing.source_url)
            existing.last_verified_at = now
            if activity_data.get("metadata_json"):
                existing.metadata_json = activity_data.get("metadata_json")
            self.records_updated += 1
            return False, True
        else:
            pol_id = activity_data["politician_id"]
            if isinstance(pol_id, str):
                pol_id = uuid.UUID(pol_id)

            act_id = activity_data.get("id") or uuid.uuid4()
            if isinstance(act_id, str):
                act_id = uuid.UUID(act_id)

            src_id = activity_data.get("source_id")
            if isinstance(src_id, str):
                src_id = uuid.UUID(src_id)

            new_act = PoliticalActivity(
                id=act_id,
                politician_id=pol_id,
                activity_type=activity_data["activity_type"],
                title=activity_data["title"],
                summary=activity_data["summary"],
                category=activity_data.get("category", "CIVIC"),
                source_id=src_id,
                source_url=activity_data["source_url"],
                source_publisher=activity_data["source_publisher"],
                published_at=activity_data["published_at"],
                discovered_at=activity_data.get("discovered_at", now),
                last_verified_at=now,
                verification_status=activity_data.get("verification_status", "VERIFIED"),
                is_official_record=activity_data.get("is_official_record", True),
                external_reference_id=ext_ref,
                metadata_json=activity_data.get("metadata_json")
            )
            db.add(new_act)
            self.records_ingested += 1
            return True, False

    def log_error(self, error_msg: str):
        """Record an error during worker execution."""
        self.errors_count += 1
        self.errors.append(error_msg)
        logger.error(f"[{self.worker_name}] Error: {error_msg}")

    async def complete_job(
        self,
        db: AsyncSession,
        status: str = "COMPLETED"
    ) -> IngestionJob:
        """Mark the active job completed or failed and commit counts."""
        if not self.current_job:
            raise RuntimeError("No active job to complete.")

        now = datetime.now(timezone.utc)
        self.current_job.status = status
        self.current_job.completed_at = now
        self.current_job.records_ingested = self.records_ingested
        self.current_job.records_updated = self.records_updated
        self.current_job.errors_count = self.errors_count
        
        if status == "COMPLETED" or self.records_ingested > 0:
            self.current_job.last_successful_sync = now

        if self.errors:
            self.current_job.error_summary = "\n".join(self.errors[:20])

        await db.commit()
        await db.refresh(self.current_job)
        logger.info(
            f"[{self.worker_name}] Ingestion job {self.current_job.id} completed. "
            f"Ingested: {self.records_ingested}, Updated: {self.records_updated}, Errors: {self.errors_count}"
        )
        return self.current_job

    @abstractmethod
    async def run(self, db: AsyncSession) -> IngestionJob:
        """Execute the ingestion pipeline."""
        pass
