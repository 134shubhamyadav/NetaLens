import asyncio
import sys
from backend.app.db.init_db import init_database

async def main():
    print("Starting database initialization...")
    sys.stdout.flush()
    await init_database()
    print("Database initialization and pilot seeding complete!")
    sys.stdout.flush()

if __name__ == "__main__":
    asyncio.run(main())
