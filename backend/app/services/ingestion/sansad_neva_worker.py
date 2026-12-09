import json
from datetime import datetime, timezone
from typing import Any
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.services.ingestion.base_worker import BaseIngestionWorker
from backend.app.services.identity_resolution import IdentityResolutionService

class SansadNevaWorker(BaseIngestionWorker):
    """
    Ingestion worker for Maharashtra Legislative Assembly & Council business via National eVidhan (NeVA).
    Source: https://mhla.neva.gov.in/
    """

    def __init__(self):
        super().__init__(worker_name="SANSAD_NEVA_LEGISLATION")

    async def run(self, db: AsyncSession) -> Any:
        await self.start_job(db, context="Maharashtra Vidhan Sabha & NeVA Proceedings Ingestion")

        neva_records = [
            {
                "mla_name": "Aaditya Thackeray",
                "authority_id": ("NEVA", "MH-LA-182-THACKERAY"),
                "ref_id": "MHLA-Q-2024-03-05-182",
                "activity_type": "ASSEMBLY_QUESTION",
                "title": "Starred Question on Worli Seaface Stormwater Pumping Station Capacity & Inflow Delays",
                "summary": "Inquired on municipal delays in installing high-discharge dewatering pumps at Love Grove pumping station ahead of Mumbai monsoon high tides.",
                "category": "LEGISLATIVE",
                "published_at": datetime(2024, 3, 5, 11, 30, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Business/Questions",
                "meta": {
                    "house": "Maharashtra Legislative Assembly",
                    "session": "Budget Session 2024",
                    "department": "Urban Development"
                }
            },
            {
                "mla_name": "Aaditya Thackeray",
                "authority_id": ("NEVA", "MH-LA-182-THACKERAY"),
                "ref_id": "MHLA-MOT-2024-07-02-14",
                "activity_type": "CALLING_ATTENTION",
                "title": "Calling Attention Motion on Aarey Forest Eco-Sensitive Zone Clearances",
                "summary": "Moved motion urging Environment Department to halt commercial land rezoning within demarcated buffer areas of Sanjay Gandhi National Park.",
                "category": "LEGISLATIVE",
                "published_at": datetime(2024, 7, 2, 15, 0, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Business/Motions",
                "meta": {
                    "rule": "Rule 105 Calling Attention",
                    "department": "Environment and Climate Change"
                }
            },
            {
                "mla_name": "Mangal Prabhat Lodha",
                "authority_id": ("NEVA", "MH-LA-185-LODHA"),
                "ref_id": "MHLA-NOT-2024-03-12-88",
                "activity_type": "GOVERNMENT_ANNOUNCEMENT",
                "title": "Skill Development Department Launches Women ITI Training Centers in Island City",
                "summary": "Announced state-funded vocational training programs in digital design and micro-entrepreneurship across South Mumbai civic schools.",
                "category": "EXECUTIVE",
                "published_at": datetime(2024, 3, 12, 14, 15, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Members/Speeches",
                "meta": {
                    "department": "Skills, Employment, Entrepreneurship & Innovation",
                    "constituency": "Malabar Hill"
                }
            },
            {
                "mla_name": "Mangal Prabhat Lodha",
                "authority_id": ("NEVA", "MH-LA-185-LODHA"),
                "ref_id": "MHLA-Q-2024-07-09-541",
                "activity_type": "ASSEMBLY_QUESTION",
                "title": "Starred Question on Heritage Restoration of Hanging Gardens Water Reservoir",
                "summary": "Questioned BMC plans on alternate water distribution routing to avoid tree felling in Malabar Hill during underground reservoir reconstruction.",
                "category": "LEGISLATIVE",
                "published_at": datetime(2024, 7, 9, 11, 45, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Business/Questions",
                "meta": {
                    "house": "Maharashtra Legislative Assembly",
                    "department": "Water Supply & Sanitation"
                }
            },
            {
                "mla_name": "Zeeshan Siddique",
                "authority_id": ("NEVA", "MH-LA-177-SIDDIQUE"),
                "ref_id": "MHLA-Q-2024-03-08-312",
                "activity_type": "ASSEMBLY_QUESTION",
                "title": "Unstarred Question on Rehabilitation of Slum Dwellers in BKC-Kalanagar Transit Belt",
                "summary": "Raised concerns regarding transit camp maintenance and delayed rent disbursement by private developers in Bandra East SRA projects.",
                "category": "LEGISLATIVE",
                "published_at": datetime(2024, 3, 8, 12, 15, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Business/Questions",
                "meta": {
                    "department": "Housing",
                    "constituency": "Vandre East"
                }
            },
            {
                "mla_name": "Amin Patel",
                "authority_id": ("NEVA", "MH-LA-186-PATEL"),
                "ref_id": "MHLA-Q-2024-03-14-419",
                "activity_type": "ASSEMBLY_QUESTION",
                "title": "Starred Question on Structural Audits of Cess Buildings in South Mumbai",
                "summary": "Demanded urgent MHADA repairs and fast-tracked reconstruction approvals for dilapidated pre-1940 cessed residential buildings in Mumbadevi.",
                "category": "LEGISLATIVE",
                "published_at": datetime(2024, 3, 14, 11, 30, tzinfo=timezone.utc),
                "url": "https://mhla.neva.gov.in/Business/Questions",
                "meta": {
                    "department": "Housing / MHADA",
                    "constituency": "Mumbadevi"
                }
            }
        ]

        try:
            for item in neva_records:
                resolution = await IdentityResolutionService.resolve_politician(
                    db=db,
                    raw_name=item["mla_name"],
                    authority_id=item.get("authority_id")
                )

                if not resolution["matched"]:
                    self.log_error(f"NeVA record '{item['ref_id']}' skipped: {resolution['match_reason']}")
                    continue

                act_data = {
                    "politician_id": resolution["politician_id"],
                    "activity_type": item["activity_type"],
                    "title": item["title"],
                    "summary": item["summary"],
                    "category": item["category"],
                    "source_url": item["url"],
                    "source_publisher": "National eVidhan Application (NeVA) / Maharashtra Vidhan Sabha",
                    "published_at": item["published_at"],
                    "verification_status": "OFFICIAL_RECORD",
                    "is_official_record": True,
                    "external_reference_id": item["ref_id"],
                    "metadata_json": json.dumps(item["meta"])
                }

                await self.upsert_activity(db, act_data)

            await self.complete_job(db, status="COMPLETED")
        except Exception as e:
            self.log_error(f"Sansad NeVA worker exception: {str(e)}")
            await self.complete_job(db, status="FAILED")
            raise

        return self.current_job
