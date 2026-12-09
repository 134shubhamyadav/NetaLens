import uuid
from datetime import date
from enum import Enum
from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from backend.app.schemas.common import ProvenanceSchema

class ProceduralStage(str, Enum):
    FIR_LODGED = "FIR_LODGED"
    POLICE_INVESTIGATION = "POLICE_INVESTIGATION"
    CHARGE_SHEET_FILED = "CHARGE_SHEET_FILED"
    COGNIZANCE_TAKEN = "COGNIZANCE_TAKEN"
    CHARGES_FRAMED = "CHARGES_FRAMED"
    EVIDENCE_TRIAL = "EVIDENCE_TRIAL"
    FINAL_ARGUMENTS = "FINAL_ARGUMENTS"
    JUDGMENT_PRONOUNCED = "JUDGMENT_PRONOUNCED"
    STAY_GRANTED = "STAY_GRANTED"
    APPEAL_PENDING = "APPEAL_PENDING"
    UNKNOWN = "UNKNOWN"

class FinalOutcome(str, Enum):
    NOT_APPLICABLE_PENDING = "NOT_APPLICABLE_PENDING"
    ACQUITTED = "ACQUITTED"
    CONVICTED = "CONVICTED"
    DISCHARGED = "DISCHARGED"
    QUASHED = "QUASHED"
    CASE_WITHDRAWN = "CASE_WITHDRAWN"
    COMPOUNDED = "COMPOUNDED"
    UNKNOWN = "UNKNOWN"

class Cognizability(str, Enum):
    COGNIZABLE = "COGNIZABLE"
    NON_COGNIZABLE = "NON_COGNIZABLE"
    MIXED_SECTIONS = "MIXED_SECTIONS"
    UNKNOWN = "UNKNOWN"
    NOT_REPORTED_BY_SOURCE = "NOT_REPORTED_BY_SOURCE"

class CriminalCaseEventSchema(BaseModel):
    id: uuid.UUID
    event_date: date
    event_type: str
    court_order_summary: str
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

class CriminalCaseSchema(BaseModel):
    id: uuid.UUID
    case_number: str
    court_name: str
    police_station: Optional[str] = None
    district_state: Optional[str] = None
    fir_or_complaint_number: Optional[str] = None
    acts_and_sections: str
    offense_description: str
    cognizability: Cognizability
    record_origin: str
    procedural_stage: ProceduralStage
    final_outcome: FinalOutcome
    date_of_cognizance: Optional[date] = None
    date_of_charges_framed: Optional[date] = None
    is_convicted: Optional[bool] = None
    appeal_details: Optional[str] = None
    provenance: ProvenanceSchema
    events: List[CriminalCaseEventSchema] = []

    model_config = ConfigDict(from_attributes=True)

class LegalSummarySchema(BaseModel):
    total_cases_declared: int
    cognizable_cases_count: int
    charges_framed_count: int
    convicted_cases_count: int
    cases: List[CriminalCaseSchema] = []
