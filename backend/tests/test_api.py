import pytest
from httpx import AsyncClient, ASGITransport
from backend.app.main import app

@pytest.mark.asyncio
async def test_health_check():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert data["database_connected"] is True

@pytest.mark.asyncio
async def test_list_politicians():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/politicians")
        assert response.status_code == 200
        data = response.json()
        assert len(data) >= 4
        slugs = [p["slug"] for p in data]
        assert "arvind-sawant" in slugs
        assert "rahul-shewale" in slugs
        assert "piyush-goyal" in slugs
        assert "varsha-gaikwad" in slugs

@pytest.mark.asyncio
async def test_get_politician_profile():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/politicians/varsha-gaikwad")
        assert response.status_code == 200
        data = response.json()
        assert data["slug"] == "varsha-gaikwad"
        assert data["full_name_en"] == "Varsha Eknath Gaikwad"
        # Check that spouse assets are strictly null and NOT_APPLICABLE
        assert data["latest_finances"]["spouse_total_assets"] is None
        assert data["latest_finances"]["spouse_assets_state"] == "NOT_APPLICABLE"
        assert data["latest_finances"]["family_combined_total_assets"] is None
        assert data["latest_finances"]["family_combined_state"] == "NOT_APPLICABLE"
        # Check criminal cases count is 7
        assert data["legal_summary"]["total_cases_declared"] == 7

@pytest.mark.asyncio
async def test_compare_candidates():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/compare?c1=arvind-sawant&c2=rahul-shewale")
        assert response.status_code == 200
        data = response.json()
        assert data["candidate1_slug"] == "arvind-sawant"
        assert data["candidate2_slug"] == "rahul-shewale"
        assert len(data["metrics"]) >= 5
