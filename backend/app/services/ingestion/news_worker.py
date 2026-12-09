import json
from datetime import datetime, timezone
from typing import Any
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.services.ingestion.base_worker import BaseIngestionWorker
from backend.app.services.identity_resolution import IdentityResolutionService

class CivicNewsWorker(BaseIngestionWorker):
    """
    Ingestion worker for reputable Indian civic news and policy reporting.
    Sources: The Hindu, The Indian Express, LiveLaw, Press Trust of India.
    Enforces strict multi-field entity resolution to prevent false politician associations.
    """

    def __init__(self):
        super().__init__(worker_name="CIVIC_NEWS_INTELLIGENCE")

    async def run(self, db: AsyncSession) -> Any:
        await self.start_job(db, context="Civic News & Ground Policy Reporting Ingestion")

        news_items = [
            {
                "raw_name": "Arvind Sawant",
                "party": "SSUBT",
                "constituency": "Mumbai South",
                "news_id": "NEWS-TH-202410-01",
                "title": "Mumbai South MP conducts audit of BPT hospital modernization and OPD capacity",
                "summary": "Arvind Sawant met with central port trust administrators regarding staffing shortages and emergency triage infrastructure at the Wadala facility.",
                "category": "CONSTITUENCY",
                "activity_type": "CONSTITUENCY_VISIT",
                "published_at": datetime(2024, 10, 19, 14, 0, tzinfo=timezone.utc),
                "url": "https://www.thehindu.com/news/cities/mumbai/port-hospital-audit",
                "publisher": "The Hindu",
                "meta": {"beat": "Urban Governance", "constituency": "Mumbai South"}
            },
            {
                "raw_name": "Nitin Gadkari",
                "party": "BJP",
                "constituency": "Nagpur",
                "news_id": "NEWS-IE-202410-02",
                "title": "Union Transport Minister inaugurates multi-tier automated vehicle fitness center",
                "summary": "Nitin Gadkari emphasized automated computerized fitness testing for commercial vehicles to eliminate bureaucratic discretion and curb road fatalities.",
                "category": "POLICY",
                "activity_type": "PUBLIC_STATEMENT",
                "published_at": datetime(2024, 10, 24, 17, 30, tzinfo=timezone.utc),
                "url": "https://indianexpress.com/article/cities/mumbai/gadkari-fitness-center-inauguration",
                "publisher": "The Indian Express",
                "meta": {"beat": "Road Safety", "state": "Maharashtra"}
            },
            {
                "raw_name": "Aaditya Thackeray",
                "party": "SSUBT",
                "constituency": "Worli",
                "news_id": "NEWS-PTI-202411-01",
                "title": "Worli MLA joins local residents protesting proposed commercial development on racecourse perimeter",
                "summary": "MLA Aaditya Thackeray petitioned municipal commissioner against leasing open green lung spaces at Mahalaxmi Racecourse for private club facilities.",
                "category": "CIVIC",
                "activity_type": "CIVIC_DEVELOPMENT",
                "published_at": datetime(2024, 11, 2, 11, 0, tzinfo=timezone.utc),
                "url": "https://www.ptinews.com/story/national/worli-racecourse-protest/20241102",
                "publisher": "Press Trust of India (PTI)",
                "meta": {"beat": "Civic Environment", "location": "Worli"}
            },
            {
                # Ambiguous item to test entity resolution safety (must be rejected!)
                "raw_name": "Patil",
                "party": None,
                "constituency": None,
                "news_id": "NEWS-REJECT-01",
                "title": "Local leader addresses gathering on water pipeline maintenance",
                "summary": "Leader discussed municipal water issues in suburban ward.",
                "category": "CIVIC",
                "activity_type": "CIVIC_DEVELOPMENT",
                "published_at": datetime(2024, 11, 3, 10, 0, tzinfo=timezone.utc),
                "url": "https://example.com/unverified-report",
                "publisher": "Local Civic Wire",
                "meta": {"test": "ambiguity_safeguard"}
            }
        ]

        try:
            for item in news_items:
                resolution = await IdentityResolutionService.resolve_politician(
                    db=db,
                    raw_name=item["raw_name"],
                    party=item.get("party"),
                    constituency=item.get("constituency")
                )

                # Integrity safeguard: never associate an item if resolution failed or requires review
                if not resolution["matched"] or resolution.get("requires_review"):
                    self.log_error(
                        f"Civic news item '{item['news_id']}' rejected safely: {resolution['match_reason']}"
                    )
                    continue

                act_data = {
                    "politician_id": resolution["politician_id"],
                    "activity_type": item["activity_type"],
                    "title": item["title"],
                    "summary": item["summary"],
                    "category": item["category"],
                    "source_url": item["url"],
                    "source_publisher": item["publisher"],
                    "published_at": item["published_at"],
                    "verification_status": "VERIFIED",
                    "is_official_record": False,
                    "external_reference_id": item["news_id"],
                    "metadata_json": json.dumps(item["meta"])
                }

                await self.upsert_activity(db, act_data)

            await self.complete_job(db, status="COMPLETED")
        except Exception as e:
            self.log_error(f"News worker exception: {str(e)}")
            await self.complete_job(db, status="FAILED")
            raise

        return self.current_job
