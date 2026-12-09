import uuid
from datetime import date
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from backend.app.schemas.common import IntegrityState, ProvenanceSchema
from backend.app.schemas.candidacy import CandidacyDetailSchema, EducationCredentialSchema
from backend.app.schemas.financial import FinancialSummarySchema
from backend.app.schemas.legal import LegalSummarySchema
from backend.app.schemas.legislative import LegislativeTenureSchema, ExecutiveRoleSchema

class PoliticianProfileFactSchema(BaseModel):
    id: uuid.UUID
    fact_key: str
    fact_value: str
    integrity_state: IntegrityState
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

class PoliticianPartyAffiliationSchema(BaseModel):
    id: uuid.UUID
    party_id: uuid.UUID
    party_name: str
    party_abbreviation: str
    official_symbol_url: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    is_current: bool
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

class PoliticianSummarySchema(BaseModel):
    id: uuid.UUID
    slug: str
    full_name_en: str
    full_name_hi: Optional[str] = None
    current_party_name: str
    current_party_abbreviation: str
    current_seat_name: str
    seat_type: str
    governance_tier: str = "TIER_2_STATE_REGIONAL"
    state_or_ut: str
    total_assets_declared: Optional[Decimal] = None
    total_assets_state: IntegrityState = IntegrityState.DECLARED_VALUE
    criminal_cases_count: int = 0
    education_qualification: Optional[str] = None
    attendance_percentage: Optional[Decimal] = None
    attendance_state: IntegrityState = IntegrityState.DECLARED_VALUE
    image_url: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)

class PoliticianDetailResponse(BaseModel):
    id: uuid.UUID
    slug: str
    full_name_en: str
    full_name_hi: Optional[str] = None
    gender: Optional[str] = None
    governance_tier: str = "TIER_2_STATE_REGIONAL"
    date_of_birth: Optional[date] = None
    is_active_politician: bool
    
    current_party: PoliticianPartyAffiliationSchema
    affiliations_history: List[PoliticianPartyAffiliationSchema] = []
    profile_facts: List[PoliticianProfileFactSchema] = []
    candidacies: List[CandidacyDetailSchema] = []
    
    latest_education: Optional[EducationCredentialSchema] = None
    education_history: List[EducationCredentialSchema] = []
    
    latest_finances: Optional[FinancialSummarySchema] = None
    legal_summary: Optional[LegalSummarySchema] = None
    
    legislative_tenures: List[LegislativeTenureSchema] = []
    executive_roles: List[ExecutiveRoleSchema] = []

    model_config = ConfigDict(from_attributes=True)
