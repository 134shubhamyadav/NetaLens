import logging
from typing import Dict, Any, List
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.services.ingestion.pib_worker import PIBWorker
from backend.app.services.ingestion.prs_worker import PRSWorker
from backend.app.services.ingestion.sansad_neva_worker import SansadNevaWorker
from backend.app.services.ingestion.news_worker import CivicNewsWorker

logger = logging.getLogger(__name__)

class IngestionPipeline:
    """
    Master pipeline orchestrator for Indian civic data ingestion.
    Runs individual workers with isolated error boundaries and collects consolidated metrics.
    """

    WORKERS = {
        "PIB_ANNOUNCEMENTS": PIBWorker,
        "PRS_MP_TRACK": PRSWorker,
        "SANSAD_NEVA_LEGISLATION": SansadNevaWorker,
        "CIVIC_NEWS_INTELLIGENCE": CivicNewsWorker,
    }

    @classmethod
    async def run_worker(cls, worker_name: str, db: AsyncSession) -> Dict[str, Any]:
        """Run a single ingestion worker by name."""
        worker_cls = cls.WORKERS.get(worker_name)
        if not worker_cls:
            raise ValueError(f"Unknown ingestion worker: {worker_name}")

        worker = worker_cls()
        job = await worker.run(db)
        return {
            "worker": worker_name,
            "job_id": job.id,
            "status": job.status,
            "records_ingested": job.records_ingested,
            "records_updated": job.records_updated,
            "errors_count": job.errors_count,
        }

    @classmethod
    async def run_all(cls, db: AsyncSession) -> List[Dict[str, Any]]:
        """Run all registered authoritative data ingestion workers sequentially."""
        results = []
        for name in cls.WORKERS.keys():
            try:
                res = await cls.run_worker(name, db)
                results.append(res)
            except Exception as e:
                logger.error(f"Worker {name} failed: {e}")
                results.append({
                    "worker": name,
                    "status": "FAILED",
                    "error": str(e)
                })
        return results
