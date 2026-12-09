import uuid
from datetime import date
from decimal import Decimal
from typing import Optional, List
from sqlalchemy import String, Text, Date, Integer, Numeric, ForeignKey, Uuid, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class LegislativeTenure(Base, IdMixin, TimestampMixin):
    __tablename__ = "legislative_tenures"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="RESTRICT"), nullable=False
    )
    chamber: Mapped[str] = mapped_column(String(40), nullable=False)
    term_label: Mapped[str] = mapped_column(String(60), nullable=False)
    start_date: Mapped[date] = mapped_column(Date, nullable=False)
    end_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)

    # Relationships
    politician: Mapped["Politician"] = relationship("Politician", back_populates="legislative_tenures")
    metrics: Mapped[List["LegislativeMetric"]] = relationship(
        "LegislativeMetric", back_populates="tenure", cascade="all, delete-orphan"
    )

    __table_args__ = (
        UniqueConstraint("politician_id", "chamber", "term_label", name="uq_politician_tenure"),
    )

class LegislativeBenchmark(Base, IdMixin):
    __tablename__ = "legislative_benchmarks"

    chamber: Mapped[str] = mapped_column(String(40), nullable=False)
    term_label: Mapped[str] = mapped_column(String(60), nullable=False)
    scope: Mapped[str] = mapped_column(String(30), nullable=False)
    state_or_ut: Mapped[Optional[str]] = mapped_column(String(80), nullable=True)
    metric_key: Mapped[str] = mapped_column(String(60), nullable=False)
    benchmark_value: Mapped[Decimal] = mapped_column(Numeric(8, 2), nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
    metrics: Mapped[List["LegislativeMetric"]] = relationship(
        "LegislativeMetric", back_populates="benchmark"
    )

    __table_args__ = (
        UniqueConstraint("chamber", "term_label", "scope", "state_or_ut", "metric_key", name="uq_legislative_benchmark"),
    )

class LegislativeMetric(Base, IdMixin, TimestampMixin):
    __tablename__ = "legislative_metrics"

    tenure_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("legislative_tenures.id", ondelete="CASCADE"), nullable=False
    )
    metric_key: Mapped[str] = mapped_column(String(60), nullable=False)
    numeric_value: Mapped[Optional[Decimal]] = mapped_column(Numeric(8, 2), nullable=True)
    numerator: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    denominator: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    integrity_state: Mapped[str] = mapped_column(String(30), nullable=False)
    reporting_period_start: Mapped[date] = mapped_column(Date, nullable=False)
    reporting_period_end: Mapped[date] = mapped_column(Date, nullable=False)
    contextual_note: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    benchmark_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("legislative_benchmarks.id"), nullable=True
    )
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    tenure: Mapped["LegislativeTenure"] = relationship("LegislativeTenure", back_populates="metrics")
    benchmark: Mapped[Optional["LegislativeBenchmark"]] = relationship("LegislativeBenchmark", back_populates="metrics")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")

    __table_args__ = (
        UniqueConstraint("tenure_id", "metric_key", "reporting_period_start", "reporting_period_end", name="uq_tenure_metric"),
    )

class ExecutiveRole(Base, IdMixin, TimestampMixin):
    __tablename__ = "executive_roles"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="RESTRICT"), nullable=False
    )
    title: Mapped[str] = mapped_column(String(150), nullable=False)
    ministry_or_department: Mapped[str] = mapped_column(String(200), nullable=False)
    government_level: Mapped[str] = mapped_column(String(30), nullable=False)
    start_date: Mapped[date] = mapped_column(Date, nullable=False)
    end_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    prs_question_reporting_state: Mapped[str] = mapped_column(String(30), nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    politician: Mapped["Politician"] = relationship("Politician", back_populates="executive_roles")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
