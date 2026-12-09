from typing import List, Optional, Dict, Any
from sqlalchemy import select, desc, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.models.civic import Politician
from backend.app.models.activity import PoliticalActivity, IngestionJob, PoliticianAlias
from backend.app.schemas.activity import (
    PoliticalActivitySchema,
    IngestionJobSchema,
    IngestionStatusResponse,
    EntityMatchResultSchema
)
from backend.app.services.identity_resolution import IdentityResolutionService
from backend.app.services.ingestion.pipeline import IngestionPipeline

class ActivityService:
    @staticmethod
    async def get_politician_by_slug_or_id(db: AsyncSession, identifier: str) -> Optional[Politician]:
        """Fetch politician by UUID or slug safely."""
        import uuid as py_uuid
        parsed_uuid = None
        try:
            parsed_uuid = py_uuid.UUID(identifier)
        except (ValueError, AttributeError):
            pass

        if parsed_uuid:
            stmt = select(Politician).where(Politician.id == parsed_uuid)
        else:
            stmt = select(Politician).where(Politician.slug == identifier)

        res = await db.execute(stmt)
        return res.scalars().first()

    @staticmethod
    async def list_activities_for_politician(
        db: AsyncSession,
        identifier: str,
        limit: int = 50
    ) -> List[PoliticalActivitySchema]:
        """Return chronological timeline of activities for a specific politician."""
        pol = await ActivityService.get_politician_by_slug_or_id(db, identifier)
        if not pol:
            return []

        stmt = (
            select(PoliticalActivity)
            .where(PoliticalActivity.politician_id == pol.id)
            .order_by(desc(PoliticalActivity.published_at))
            .limit(limit)
        )
        res = await db.execute(stmt)
        activities = res.scalars().all()

        results = []
        for act in activities:
            results.append(
                PoliticalActivitySchema(
                    id=str(act.id),
                    politician_id=str(act.politician_id),
                    politician_name=pol.full_name_en,
                    politician_slug=pol.slug,
                    activity_type=act.activity_type,
                    title=act.title,
                    summary=act.summary,
                    category=act.category,
                    source_id=str(act.source_id) if act.source_id else None,
                    source_url=act.source_url,
                    source_publisher=act.source_publisher,
                    published_at=act.published_at,
                    discovered_at=act.discovered_at,
                    last_verified_at=act.last_verified_at,
                    verification_status=act.verification_status,
                    is_official_record=act.is_official_record,
                    external_reference_id=act.external_reference_id,
                    metadata_json=act.metadata_json
                )
            )
        return results

    @staticmethod
    async def list_recent_activities(
        db: AsyncSession,
        category: Optional[str] = None,
        limit: int = 30
    ) -> List[PoliticalActivitySchema]:
        """Return global live civic feed across all monitored leaders."""
        stmt = (
            select(PoliticalActivity, Politician)
            .join(Politician, Politician.id == PoliticalActivity.politician_id)
            .order_by(desc(PoliticalActivity.published_at))
            .limit(limit)
        )
        if category:
            stmt = stmt.where(PoliticalActivity.category == category.upper())

        res = await db.execute(stmt)
        rows = res.all()

        results = []
        for act, pol in rows:
            results.append(
                PoliticalActivitySchema(
                    id=str(act.id),
                    politician_id=str(act.politician_id),
                    politician_name=pol.full_name_en,
                    politician_slug=pol.slug,
                    activity_type=act.activity_type,
                    title=act.title,
                    summary=act.summary,
                    category=act.category,
                    source_id=str(act.source_id) if act.source_id else None,
                    source_url=act.source_url,
                    source_publisher=act.source_publisher,
                    published_at=act.published_at,
                    discovered_at=act.discovered_at,
                    last_verified_at=act.last_verified_at,
                    verification_status=act.verification_status,
                    is_official_record=act.is_official_record,
                    external_reference_id=act.external_reference_id,
                    metadata_json=act.metadata_json
                )
            )
        return results

    @staticmethod
    async def get_ingestion_status(db: AsyncSession) -> IngestionStatusResponse:
        """Fetch latest worker sync logs, active workers, and total activities."""
        stmt = (
            select(IngestionJob)
            .order_by(desc(IngestionJob.started_at))
            .limit(20)
        )
        res = await db.execute(stmt)
        jobs = res.scalars().all()

        count_stmt = select(func.count(PoliticalActivity.id))
        count_res = await db.execute(count_stmt)
        total_activities = count_res.scalar_one_or_none() or 0

        last_sync = None
        job_schemas = []
        for job in jobs:
            if job.last_successful_sync:
                if not last_sync or job.last_successful_sync > last_sync:
                    last_sync = job.last_successful_sync
            job_schemas.append(
                IngestionJobSchema(
                    id=str(job.id),
                    worker_name=job.worker_name,
                    status=job.status,
                    started_at=job.started_at,
                    completed_at=job.completed_at,
                    records_ingested=job.records_ingested,
                    records_updated=job.records_updated,
                    errors_count=job.errors_count,
                    last_successful_sync=job.last_successful_sync,
                    error_summary=job.error_summary
                )
            )

        return IngestionStatusResponse(
            jobs=job_schemas,
            total_activities=total_activities,
            active_workers=list(IngestionPipeline.WORKERS.keys()),
            last_sync_time=last_sync
        )

    @staticmethod
    async def trigger_ingestion(
        db: AsyncSession,
        worker_name: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """Trigger on-demand ingestion run."""
        if worker_name:
            res = await IngestionPipeline.run_worker(worker_name, db)
            return [res]
        else:
            return await IngestionPipeline.run_all(db)

    @staticmethod
    async def test_identity_resolution(
        db: AsyncSession,
        raw_name: str,
        party: Optional[str] = None,
        constituency: Optional[str] = None
    ) -> EntityMatchResultSchema:
        """Verify how entity resolution matches an incoming mention."""
        result = await IdentityResolutionService.resolve_politician(
            db=db,
            raw_name=raw_name,
            party=party,
            constituency=constituency
        )
        return EntityMatchResultSchema(**result)
