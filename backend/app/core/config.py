import os
from pathlib import Path
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DEFAULT_DB_PATH = (BASE_DIR / "netalens.db").as_posix()

class Settings(BaseSettings):
    PROJECT_NAME: str = "NetaLens Civic Transparency Engine"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = f"sqlite+aiosqlite:///{DEFAULT_DB_PATH}"

    # Administrative auth token (read from environment; empty disables admin endpoints fail-closed)
    NETALENS_ADMIN_TOKEN: str = ""
    
    # CORS
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3028",
        "http://127.0.0.1:3028",
        "http://localhost:3000", # Fallback for local frontend dev
    ]

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )

settings = Settings()
