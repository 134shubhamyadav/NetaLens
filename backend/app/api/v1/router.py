from fastapi import APIRouter
from backend.app.api.v1.endpoints import (
    health,
    politicians,
    parties,
    constituencies,
    candidacies,
    finances,
    legal,
    legislative,
    compare,
    sources,
    scanner,
    explain,
    activities,
    ingestion,
    groq_explain,
)

api_router = APIRouter()

api_router.include_router(health.router, tags=["System Health"])
api_router.include_router(politicians.router, tags=["Politicians"])
api_router.include_router(parties.router, tags=["Political Parties"])
api_router.include_router(constituencies.router, tags=["Constituencies"])
api_router.include_router(activities.router, tags=["Political Activities"])
api_router.include_router(ingestion.router, tags=["Ingestion Pipeline"])
api_router.include_router(candidacies.router, tags=["Candidacies"])
api_router.include_router(finances.router, tags=["Financial Disclosures"])
api_router.include_router(legal.router, tags=["Legal Records"])
api_router.include_router(legislative.router, tags=["Legislative Records"])
api_router.include_router(compare.router, tags=["Candidate Comparison"])
api_router.include_router(sources.router, tags=["Source Provenance"])
api_router.include_router(scanner.router, tags=["AI Poster Scanner"])
api_router.include_router(explain.router, tags=["Legal Explanations"])
api_router.include_router(groq_explain.router, tags=["Groq AI Context Assistant"])
