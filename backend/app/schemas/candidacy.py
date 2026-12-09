import uuid
from datetime import date
from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from backend.app.schemas.common import IntegrityState, ProvenanceSchema

class EducationCredentialSchema(BaseModel):
    id: uuid.UUID
    qualification_tier: str
    degree_name: str
    institution_name: str
    board_or_university: str
    completion_year: Optional[int] = None
    integrity_state: IntegrityState
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

class AffidavitSummarySchema(BaseModel):
    id: uuid.UUID
    candidacy_id: uuid.UUID
    version_number: int
    is_active_version: bool
    affidavit_type: str
    filing_date: date
    supersedes_affidavit_id: Optional[uuid.UUID] = None
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

class CandidacyDetailSchema(BaseModel):
    id: uuid.UUID
    politician_id: uuid.UUID
    election_year: int
    chamber: str
    seat_name: str
    state_or_ut: str
    party_name: str
    party_abbreviation: str
    nomination_status: str
    electoral_result: str
    votes_received: Optional[int] = None
    vote_share_percentage: Optional[float] = None
    active_affidavit_id: Optional[uuid.UUID] = None

    model_config = ConfigDict(from_attributes=True)
