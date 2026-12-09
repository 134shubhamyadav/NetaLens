from typing import Optional, List, Any
from datetime import datetime
from pydantic import BaseModel, Field

class PoliticianAliasSchema(BaseModel):
    id: str
    alias_name: str
    language_code: str
    alias_type: str
    source_authority: Optional[str] = None
    external_identifier: Optional[str] = None
    is_primary: bool

    class Config:
        from_attributes = True

class PoliticalActivitySchema(BaseModel):
    id: str
    politician_id: str
    politician_name: Optional[str] = None
    politician_slug: Optional[str] = None
    activity_type: str
    title: str
    summary: str
    category: str
    source_id: Optional[str] = None
    source_url: str
    source_publisher: str
    published_at: datetime
    discovered_at: datetime
    last_verified_at: datetime
    verification_status: str
    is_official_record: bool
    external_reference_id: Optional[str] = None
    metadata_json: Optional[str] = None

    class Config:
        from_attributes = True

class IngestionJobSchema(BaseModel):
    id: str
    worker_name: str
    status: str
    started_at: datetime
    completed_at: Optional[datetime] = None
    records_ingested: int
    records_updated: int
    errors_count: int
    last_successful_sync: Optional[datetime] = None
    error_summary: Optional[str] = None

    class Config:
        from_attributes = True

class IngestionStatusResponse(BaseModel):
    jobs: List[IngestionJobSchema]
    total_activities: int
    active_workers: List[str]
    last_sync_time: Optional[datetime] = None

class EntityMatchResultSchema(BaseModel):
    matched: bool
    politician_id: Optional[str] = None
    politician_slug: Optional[str] = None
    politician_name: Optional[str] = None
    confidence: float
    match_reason: str
    requires_review: bool
