import pytest
import pytest_asyncio
from httpx import AsyncClient, ASGITransport
from backend.app.main import app
from backend.app.db.session import AsyncSessionLocal
from backend.app.services.identity_resolution import IdentityResolutionService, clean_name
from backend.app.services.ingestion.pipeline import IngestionPipeline

@pytest.mark.asyncio
async def test_clean_name_honorifics():
    assert clean_name("Shri Narendra Modi") == "Narendra Modi"
    assert clean_name("Hon'ble Shri Devendra Fadnavis") == "Devendra Fadnavis"
    assert clean_name("Dr. Arvind Sawant") == "Arvind Sawant"
    assert clean_name("Advocate Rahul Gandhi") == "Rahul Gandhi"
    assert clean_name("Smt. Varsha Gaikwad") == "Varsha Gaikwad"

@pytest.mark.asyncio
async def test_identity_resolution_modi():
    async with AsyncSessionLocal() as session:
        res = await IdentityResolutionService.resolve_politician(
            db=session,
            raw_name="Shri Narendra Modi"
        )
        assert res["matched"] is True
        assert res["politician_slug"] == "narendra-modi"
        assert res["confidence"] >= 0.85
        assert res["requires_review"] is False

@pytest.mark.asyncio
async def test_identity_resolution_ambiguity_safeguard():
    async with AsyncSessionLocal() as session:
        # Ambiguous surname without constituency or party
        res = await IdentityResolutionService.resolve_politician(
            db=session,
            raw_name="Patil"
        )
        # Should be rejected or flagged for review
        assert res["requires_review"] is True

@pytest.mark.asyncio
async def test_identity_resolution_with_constituency():
    async with AsyncSessionLocal() as session:
        res = await IdentityResolutionService.resolve_politician(
            db=session,
            raw_name="Aaditya",
            constituency="Worli"
        )
        assert res["matched"] is True
        assert res["politician_slug"] == "aaditya-thackeray"

@pytest.mark.asyncio
async def test_api_activities_endpoints():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Test recent activities
        res_recent = await client.get("/api/v1/activities/recent?limit=5")
        assert res_recent.status_code == 200
        recent_data = res_recent.json()
        assert isinstance(recent_data, list)
        assert len(recent_data) > 0
        assert "title" in recent_data[0]
        assert "source_publisher" in recent_data[0]
        assert "verification_status" in recent_data[0]

        # Test politician activities
        res_pol = await client.get("/api/v1/politicians/arvind-sawant/activities")
        assert res_pol.status_code == 200
        pol_data = res_pol.json()
        assert isinstance(pol_data, list)
        assert len(pol_data) > 0

        # Test ingestion status
        res_status = await client.get("/api/v1/ingestion/status")
        assert res_status.status_code == 200
        status_data = res_status.json()
        assert "total_activities" in status_data
        assert status_data["total_activities"] >= 20
        assert "active_workers" in status_data
        assert len(status_data["active_workers"]) == 4

        # Test resolve entity endpoint
        res_resolve = await client.get("/api/v1/activities/resolve-entity?name=Nitin%20Gadkari")
        assert res_resolve.status_code == 200
        resolve_data = res_resolve.json()
        assert resolve_data["matched"] is True
        assert resolve_data["politician_slug"] == "nitin-gadkari"
