import uuid
from datetime import date, datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field

class IntegrityState(str, Enum):
    DECLARED_VALUE = "DECLARED_VALUE"
    DECLARED_ZERO = "DECLARED_ZERO"
    NOT_DISCLOSED = "NOT_DISCLOSED"
    NOT_APPLICABLE = "NOT_APPLICABLE"
    NOT_REPORTED_BY_SOURCE = "NOT_REPORTED_BY_SOURCE"
    UNVERIFIED = "UNVERIFIED"

class VerificationStatus(str, Enum):
    VERIFIED = "VERIFIED"
    UNVERIFIED = "UNVERIFIED"
    DISCREPANCY_FLAGGED = "DISCREPANCY_FLAGGED"
    SUPERSEDED = "SUPERSEDED"

class AuthorityLevel(str, Enum):
    CONSTITUTIONAL_BODY = "CONSTITUTIONAL_BODY"
    OFFICIAL_SECRETARIAT = "OFFICIAL_SECRETARIAT"
    STATUTORY_COMMISSION = "STATUTORY_COMMISSION"
    JUDICIAL_REPOSITORY = "JUDICIAL_REPOSITORY"
    NGO_AUDIT = "NGO_AUDIT"
    RESEARCH_INSTITUTION = "RESEARCH_INSTITUTION"

class ProvenanceSchema(BaseModel):
    id: uuid.UUID
    source_document_title: str
    direct_document_url: str
    secondary_url: Optional[str] = None
    page_or_item_number: Optional[str] = None
    document_sha256: Optional[str] = None
    declaration_date: date
    last_verified_at: datetime
    verification_status: VerificationStatus
    auditor_notes: Optional[str] = None
    source_publisher: Optional[str] = None
    source_authority: Optional[AuthorityLevel] = None

    model_config = ConfigDict(from_attributes=True)
