import uuid
from datetime import date
from decimal import Decimal
from typing import Optional, List
from pydantic import BaseModel, ConfigDict, model_validator
from backend.app.schemas.common import IntegrityState, ProvenanceSchema

class LegislativeBenchmarkSchema(BaseModel):
    id: uuid.UUID
    chamber: str
    term_label: str
    scope: str
    state_or_ut: Optional[str] = None
    metric_key: str
    benchmark_value: Decimal

    model_config = ConfigDict(from_attributes=True)

class LegislativeMetricSchema(BaseModel):
    id: uuid.UUID
    metric_key: str
    numeric_value: Optional[Decimal] = None
    numerator: Optional[int] = None
    denominator: Optional[int] = None
    integrity_state: IntegrityState
    reporting_period_start: date
    reporting_period_end: date
    contextual_note: Optional[str] = None
    benchmark: Optional[LegislativeBenchmarkSchema] = None
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)

    @model_validator(mode="after")
    def validate_attendance_metric(self) -> "LegislativeMetricSchema":
        if self.metric_key == "ATTENDANCE_PERCENTAGE" and self.integrity_state == IntegrityState.DECLARED_VALUE:
            if self.numerator is None or self.denominator is None or self.denominator <= 0:
                raise ValueError("ATTENDANCE_PERCENTAGE with DECLARED_VALUE requires valid positive numerator and denominator.")
            expected = round(Decimal(self.numerator) / Decimal(self.denominator) * Decimal("100.00"), 2)
            if self.numeric_value is not None and abs(self.numeric_value - expected) > Decimal("0.05"):
                raise ValueError(f"Attendance percentage {self.numeric_value} diverges from numerator/denominator ({expected}%).")
        return self

class LegislativeTenureSchema(BaseModel):
    id: uuid.UUID
    chamber: str
    term_label: str
    start_date: date
    end_date: Optional[date] = None
    metrics: List[LegislativeMetricSchema] = []

    model_config = ConfigDict(from_attributes=True)

class ExecutiveRoleSchema(BaseModel):
    id: uuid.UUID
    title: str
    ministry_or_department: str
    government_level: str
    start_date: date
    end_date: Optional[date] = None
    prs_question_reporting_state: str
    provenance: ProvenanceSchema

    model_config = ConfigDict(from_attributes=True)
