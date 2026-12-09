import uuid
from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class ConstituencySummarySchema(BaseModel):
    id: uuid.UUID
    name: str
    seat_type: str
    state_or_ut: str
    district: Optional[str] = None
    constituency_number: Optional[int] = None
    reservation_status: str = "GENERAL"
    is_active_delimitation: bool = True
    delimitation_year: int = 2008
    electorate_size: Optional[int] = None
    incumbent_name: Optional[str] = None
    incumbent_party: Optional[str] = None
    candidate_count: int = 0

    model_config = ConfigDict(from_attributes=True)

class ConstituencyDetailSchema(BaseModel):
    id: uuid.UUID
    name: str
    seat_type: str
    state_or_ut: str
    district: Optional[str] = None
    constituency_number: Optional[int] = None
    reservation_status: str = "GENERAL"
    is_active_delimitation: bool = True
    delimitation_year: int = 2008
    electorate_size: Optional[int] = None
    overview: Optional[str] = None
    candidates: List[dict] = []
    historical_results: List[dict] = []

    model_config = ConfigDict(from_attributes=True)
