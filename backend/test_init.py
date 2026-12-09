import sys
import asyncio
from backend.app.models.base import Base
import backend.app.models.sources
import backend.app.models.civic
import backend.app.models.candidacies
import backend.app.models.finances
import backend.app.models.legal
import backend.app.models.parliament
from backend.app.db.session import engine, AsyncSessionLocal
from backend.app.db.seed_data import seed_pilot_data

async def main():
    print("1. Creating tables using async engine...")
    sys.stdout.flush()
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("2. Tables created successfully.")
    sys.stdout.flush()

    print("3. Seeding pilot data...")
    sys.stdout.flush()
    async with AsyncSessionLocal() as session:
        await seed_pilot_data(session)
    print("4. Pilot data seeded successfully!")
    sys.stdout.flush()

if __name__ == "__main__":
    asyncio.run(main())
