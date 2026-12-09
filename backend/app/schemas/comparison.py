from decimal import Decimal
from typing import Optional, List, Any
from pydantic import BaseModel
from backend.app.schemas.common import IntegrityState, ProvenanceSchema

class ComparisonCandidateValue(BaseModel):
    value: Optional[Any] = None
    formatted_display: str
    state: IntegrityState
    chamber: Optional[str] = None
    chamber_benchmark: Optional[Decimal] = None
    attendance_numerator: Optional[int] = None
    attendance_denominator: Optional[int] = None
    notes: Optional[str] = None
    provenance: ProvenanceSchema

class ComparisonMetricItem(BaseModel):
    category: str
    label: str
    candidate1: ComparisonCandidateValue
    candidate2: ComparisonCandidateValue

class CandidateComparisonResponse(BaseModel):
    constituency_name: str
    election_year: int
    chamber: str
    candidate1_slug: str
    candidate1_name: str
    candidate1_party: str
    candidate2_slug: str
    candidate2_name: str
    candidate2_party: str
    metrics: List[ComparisonMetricItem] = []
