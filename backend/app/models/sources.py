import uuid
from datetime import date, datetime
from typing import Optional, List
from sqlalchemy import String, Text, Date, DateTime, ForeignKey, Uuid, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class Source(Base, IdMixin, TimestampMixin):
    __tablename__ = "sources"

    title: Mapped[str] = mapped_column(String(250), unique=True, nullable=False)
    publisher: Mapped[str] = mapped_column(String(150), nullable=False)
    authority_level: Mapped[str] = mapped_column(String(40), nullable=False)
    transcription_type: Mapped[str] = mapped_column(String(40), nullable=False)
    homepage_url: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    provenances: Mapped[List["MetricProvenance"]] = relationship(
        "MetricProvenance", back_populates="source", cascade="all, delete-orphan"
    )

class MetricProvenance(Base, IdMixin, TimestampMixin):
    __tablename__ = "metric_provenances"

    source_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("sources.id", ondelete="RESTRICT"), nullable=False
    )
    source_document_title: Mapped[str] = mapped_column(String(250), nullable=False)
    direct_document_url: Mapped[str] = mapped_column(Text, nullable=False)
    secondary_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    page_or_item_number: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    document_sha256: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    declaration_date: Mapped[date] = mapped_column(Date, nullable=False)
    last_verified_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    verification_status: Mapped[str] = mapped_column(String(30), nullable=False)
    auditor_notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    # Relationships
    source: Mapped["Source"] = relationship("Source", back_populates="provenances")
    audit_logs: Mapped[List["ProvenanceAuditLog"]] = relationship(
        "ProvenanceAuditLog", back_populates="provenance", cascade="all, delete-orphan"
    )

class ProvenanceAuditLog(Base, IdMixin, TimestampMixin):
    __tablename__ = "provenance_audit_logs"

    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id", ondelete="CASCADE"), nullable=False
    )
    previous_status: Mapped[str] = mapped_column(String(30), nullable=False)
    new_status: Mapped[str] = mapped_column(String(30), nullable=False)
    changed_by: Mapped[str] = mapped_column(String(100), nullable=False)
    change_reason: Mapped[str] = mapped_column(Text, nullable=False)

    # Relationships
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance", back_populates="audit_logs")

class MetricDiscrepancy(Base, IdMixin, TimestampMixin):
    __tablename__ = "metric_discrepancies"

    entity_table: Mapped[str] = mapped_column(String(50), nullable=False)
    entity_id: Mapped[uuid.UUID] = mapped_column(Uuid(as_uuid=True), nullable=False)
    field_name: Mapped[str] = mapped_column(String(60), nullable=False)
    primary_provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )
    primary_reported_value: Mapped[str] = mapped_column(Text, nullable=False)
    conflicting_provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )
    conflicting_reported_value: Mapped[str] = mapped_column(Text, nullable=False)
    discrepancy_reason: Mapped[str] = mapped_column(Text, nullable=False)
    resolution_status: Mapped[str] = mapped_column(String(30), nullable=False)
    resolution_notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    primary_provenance: Mapped["MetricProvenance"] = relationship(
        "MetricProvenance", foreign_keys=[primary_provenance_id]
    )
    conflicting_provenance: Mapped["MetricProvenance"] = relationship(
        "MetricProvenance", foreign_keys=[conflicting_provenance_id]
    )
