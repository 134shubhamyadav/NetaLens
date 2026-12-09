import uuid
from datetime import date
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, ConfigDict, model_validator
from backend.app.schemas.common import IntegrityState, ProvenanceSchema

class FinancialMetricSchema(BaseModel):
    id: uuid.UUID
    owner_type: str # SELF, SPOUSE, DEPENDENTS_AGGREGATE, FAMILY_COMBINED
    category: str   # MOVABLE_ASSET, IMMOVABLE_ASSET, LIABILITY, TOTAL_ASSETS, ANNUAL_INCOME
    subcategory: Optional[str] = None
    amount: Optional[Decimal] = None
    origin_type: str # DECLARED_BY_CANDIDATE, CALCULATED_BY_PLATFORM
    integrity_state: IntegrityState
    calculation_formula: Optional[str] = None
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="after")
    def validate_amount_and_state(self) -> "FinancialMetricSchema":
        if self.integrity_state == IntegrityState.DECLARED_VALUE:
            if self.amount is None or self.amount <= Decimal("0.00"):
                raise ValueError("DECLARED_VALUE requires a strictly positive non-null amount.")
        elif self.integrity_state == IntegrityState.DECLARED_ZERO:
            if self.amount is None or self.amount != Decimal("0.00"):
                raise ValueError("DECLARED_ZERO requires amount to be exactly 0.00.")
        else:
            if self.amount is not None:
                raise ValueError(f"{self.integrity_state} requires amount to be NULL.")
        return self

class FinancialSummarySchema(BaseModel):
    candidate_movable_assets: Optional[Decimal] = None
    candidate_immovable_assets: Optional[Decimal] = None
    candidate_total_assets: Optional[Decimal] = None
    candidate_total_liabilities: Optional[Decimal] = None
    
    spouse_total_assets: Optional[Decimal] = None
    spouse_assets_state: IntegrityState = IntegrityState.NOT_APPLICABLE
    
    dependents_total_assets: Optional[Decimal] = None
    dependents_assets_state: IntegrityState = IntegrityState.NOT_APPLICABLE
    
    family_combined_total_assets: Optional[Decimal] = None
    family_combined_state: IntegrityState = IntegrityState.NOT_APPLICABLE
    
    currency: str = "INR"
    reporting_date: date
    provenance: ProvenanceSchema

class FinancialDisclosureResponse(BaseModel):
    id: uuid.UUID
    affidavit_id: uuid.UUID
    currency: str
    reporting_date: date
    provenance: ProvenanceSchema
    metrics: List[FinancialMetricSchema] = []
    summary: Optional[FinancialSummarySchema] = None

    model_config = ConfigDict(from_attributes=True)
