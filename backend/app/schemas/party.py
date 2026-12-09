import uuid
from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class PoliticalPartySummarySchema(BaseModel):
    id: uuid.UUID
    name: str
    abbreviation: str
    eci_recognized_status: str
    official_symbol_name: Optional[str] = None
    official_symbol_url: Optional[str] = None
    headquarters_address: Optional[str] = None
    color_hex: Optional[str] = None
    politician_count: int = 0
    active_representatives_count: int = 0

    model_config = ConfigDict(from_attributes=True)

class PoliticalPartyDetailSchema(BaseModel):
    id: uuid.UUID
    name: str
    abbreviation: str
    eci_recognized_status: str
    official_symbol_name: Optional[str] = None
    official_symbol_url: Optional[str] = None
    headquarters_address: Optional[str] = None
    color_hex: Optional[str] = None
    founding_year: Optional[int] = None
    ideology: Optional[str] = None
    leadership: Optional[str] = None
    associated_politicians: List[dict] = []
    recent_activities: List[dict] = []

    model_config = ConfigDict(from_attributes=True)
