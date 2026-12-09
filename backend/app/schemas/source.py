import uuid
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from backend.app.schemas.common import AuthorityLevel, ProvenanceSchema

class SourceDetailSchema(BaseModel):
    id: uuid.UUID
    title: str
    publisher: str
    authority_level: AuthorityLevel
    transcription_type: str
    homepage_url: str
    description: Optional[str] = None
    created_at: datetime
    provenances: List[ProvenanceSchema] = []

    model_config = ConfigDict(from_attributes=True)

class MetricDiscrepancySchema(BaseModel):
    id: uuid.UUID
    entity_table: str
    entity_id: uuid.UUID
    field_name: str
    primary_reported_value: str
    conflicting_reported_value: str
    discrepancy_reason: str
    resolution_status: str
    resolution_notes: Optional[str] = None
    primary_provenance: ProvenanceSchema
    conflicting_provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)
