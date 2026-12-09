import uuid
from datetime import date
from typing import Optional, List
from sqlalchemy import String, Text, Date, Boolean, ForeignKey, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class CriminalCase(Base, IdMixin, TimestampMixin):
    __tablename__ = "criminal_cases"

    affidavit_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("affidavits.id", ondelete="CASCADE"), nullable=False
    )
    case_number: Mapped[str] = mapped_column(String(120), nullable=False)
    court_name: Mapped[str] = mapped_column(String(250), nullable=False)
    police_station: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    district_state: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    fir_or_complaint_number: Mapped[Optional[str]] = mapped_column(String(120), nullable=True)
    acts_and_sections: Mapped[str] = mapped_column(Text, nullable=False)
    offense_description: Mapped[str] = mapped_column(Text, nullable=False)
    cognizability: Mapped[str] = mapped_column(String(30), nullable=False)
    record_origin: Mapped[str] = mapped_column(String(30), nullable=False)
    procedural_stage: Mapped[str] = mapped_column(String(30), nullable=False)
    final_outcome: Mapped[str] = mapped_column(String(30), nullable=False)
    date_of_cognizance: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    date_of_charges_framed: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    is_convicted: Mapped[Optional[bool]] = mapped_column(Boolean, nullable=True)
    appeal_details: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    affidavit: Mapped["Affidavit"] = relationship("Affidavit", back_populates="criminal_cases")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
    events: Mapped[List["CriminalCaseEvent"]] = relationship(
        "CriminalCaseEvent", back_populates="case", cascade="all, delete-orphan"
    )

class CriminalCaseEvent(Base, IdMixin, TimestampMixin):
    __tablename__ = "criminal_case_events"

    case_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("criminal_cases.id", ondelete="CASCADE"), nullable=False
    )
    event_date: Mapped[date] = mapped_column(Date, nullable=False)
    event_type: Mapped[str] = mapped_column(String(50), nullable=False)
    court_order_summary: Mapped[str] = mapped_column(Text, nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    case: Mapped["CriminalCase"] = relationship("CriminalCase", back_populates="events")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
