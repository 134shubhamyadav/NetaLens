import uuid
from datetime import date
from decimal import Decimal
from typing import Optional, List
from sqlalchemy import String, Date, Numeric, Text, ForeignKey, Uuid, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class FinancialDisclosure(Base, IdMixin, TimestampMixin):
    __tablename__ = "financial_disclosures"

    affidavit_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("affidavits.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    currency: Mapped[str] = mapped_column(String(10), default="INR", nullable=False)
    reporting_date: Mapped[date] = mapped_column(Date, nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    affidavit: Mapped["Affidavit"] = relationship("Affidavit", back_populates="financial_disclosure")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
    metrics: Mapped[List["FinancialMetric"]] = relationship(
        "FinancialMetric", back_populates="disclosure", cascade="all, delete-orphan"
    )

class FinancialMetric(Base, IdMixin, TimestampMixin):
    __tablename__ = "financial_metrics"

    disclosure_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("financial_disclosures.id", ondelete="CASCADE"), nullable=False
    )
    owner_type: Mapped[str] = mapped_column(String(30), nullable=False)
    category: Mapped[str] = mapped_column(String(40), nullable=False)
    subcategory: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    amount: Mapped[Optional[Decimal]] = mapped_column(Numeric(16, 2), nullable=True)
    origin_type: Mapped[str] = mapped_column(String(30), nullable=False)
    integrity_state: Mapped[str] = mapped_column(String(30), nullable=False)
    calculation_formula: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    disclosure: Mapped["FinancialDisclosure"] = relationship("FinancialDisclosure", back_populates="metrics")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
    component_links: Mapped[List["FinancialMetricComponent"]] = relationship(
        "FinancialMetricComponent",
        foreign_keys="FinancialMetricComponent.calculated_metric_id",
        back_populates="calculated_metric",
        cascade="all, delete-orphan"
    )

    __table_args__ = (
        UniqueConstraint("disclosure_id", "owner_type", "category", "subcategory", name="uq_financial_disclosure_metric"),
    )

class FinancialMetricComponent(Base):
    __tablename__ = "financial_metric_components"

    calculated_metric_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("financial_metrics.id", ondelete="CASCADE"), primary_key=True
    )
    component_metric_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("financial_metrics.id", ondelete="RESTRICT"), primary_key=True
    )
    weight: Mapped[Decimal] = mapped_column(Numeric(4, 2), default=Decimal("1.00"), nullable=False)

    # Relationships
    calculated_metric: Mapped["FinancialMetric"] = relationship(
        "FinancialMetric", foreign_keys=[calculated_metric_id], back_populates="component_links"
    )
    component_metric: Mapped["FinancialMetric"] = relationship(
        "FinancialMetric", foreign_keys=[component_metric_id]
    )
