import asyncio
from backend.app.db.session import engine, AsyncSessionLocal
from backend.app.models.base import Base
from backend.app.db.seed_data import seed_pilot_data
from backend.app.db.seed_tiered_politicians import seed_tiered_politicians

async def init_database():
    """Initializes tables and seeds initial authentic pilot data if empty."""
    # Create all tables using sync engine run
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # Run seed data
    async with AsyncSessionLocal() as session:
        await seed_pilot_data(session)
        await seed_tiered_politicians(session)

if __name__ == "__main__":
    asyncio.run(init_database())
