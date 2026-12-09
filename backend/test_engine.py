import asyncio
import sys
from backend.app.db.session import engine

async def test():
    print("Connecting to async engine...")
    sys.stdout.flush()
    async with engine.begin() as conn:
        print("Connected!")
        sys.stdout.flush()

asyncio.run(test())
