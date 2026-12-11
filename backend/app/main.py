import time
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from backend.app.core.config import settings
from backend.app.api.v1.router import api_router
from backend.app.db.init_db import init_database

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize database tables & seed verified pilot records
    await init_database()
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="NetaLens Civic Transparency Engine — Turning Indian Political Posters into Verified Public Report Cards.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    lifespan=lifespan
)

# CORS Configuration (explicit allow-list of methods and headers)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-Admin-Token"],
)

# Execution Timing & Security Headers Middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = f"{process_time:.4f}s"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response

# Standard API Routers
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/", tags=["Root"])
async def root():
    return {
        "platform": "NetaLens Civic Transparency Engine",
        "version": "1.0.0",
        "api_v1": f"{settings.API_V1_STR}",
        "docs": "/docs",
        "pilot_region": "Mumbai (6 Lok Sabha Constituencies)",
        "integrity_model": "Five-State Explicit Nullability"
    }
