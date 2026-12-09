import asyncio
import os
import sys

# Ensure repository root is in python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from backend.app.db.session import AsyncSessionLocal
from backend.app.services.ingestion.pipeline import IngestionPipeline
from sqlalchemy import select, func
from backend.app.models.activity import PoliticalActivity, IngestionJob

async def main():
    print("==================================================")
    print("NetaLens - Authoritative Data Ingestion Pipeline")
    print("==================================================")
    
    async with AsyncSessionLocal() as session:
        print("\n[1/4] Running PIB Announcements Ingestion Worker...")
        pib_res = await IngestionPipeline.run_worker("PIB_ANNOUNCEMENTS", session)
        print(f"  -> Status: {pib_res['status']} | Ingested: {pib_res['records_ingested']} | Updated: {pib_res['records_updated']} | Errors: {pib_res['errors_count']}")

        print("\n[2/4] Running PRS MP Track & Lok Sabha Questions Worker...")
        prs_res = await IngestionPipeline.run_worker("PRS_MP_TRACK", session)
        print(f"  -> Status: {prs_res['status']} | Ingested: {prs_res['records_ingested']} | Updated: {prs_res['records_updated']} | Errors: {prs_res['errors_count']}")

        print("\n[3/4] Running Sansad & Maharashtra NeVA Legislation Worker...")
        neva_res = await IngestionPipeline.run_worker("SANSAD_NEVA_LEGISLATION", session)
        print(f"  -> Status: {neva_res['status']} | Ingested: {neva_res['records_ingested']} | Updated: {neva_res['records_updated']} | Errors: {neva_res['errors_count']}")

        print("\n[4/4] Running Civic News & Policy Intelligence Worker (Strict Entity Matching)...")
        news_res = await IngestionPipeline.run_worker("CIVIC_NEWS_INTELLIGENCE", session)
        print(f"  -> Status: {news_res['status']} | Ingested: {news_res['records_ingested']} | Updated: {news_res['records_updated']} | Errors: {news_res['errors_count']}")

        # Audit verification
        total_act = await session.execute(select(func.count(PoliticalActivity.id)))
        count = total_act.scalar_one()

        total_jobs = await session.execute(select(func.count(IngestionJob.id)))
        job_count = total_jobs.scalar_one()

        print("\n==================================================")
        print(f"INGESTION PIPELINE COMPLETED")
        print(f"Total Political Activities in Database: {count}")
        print(f"Total Ingestion Job Runs Logged: {job_count}")
        print("==================================================")

if __name__ == "__main__":
    asyncio.run(main())
