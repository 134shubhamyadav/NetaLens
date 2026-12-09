import uuid
from datetime import date
from typing import Optional, List
from sqlalchemy import String, Date, Boolean, Integer, Numeric, ForeignKey, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class ElectionCandidacy(Base, IdMixin, TimestampMixin):
    __tablename__ = "election_candidacies"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="RESTRICT"), nullable=False
    )
    election_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("elections.id", ondelete="RESTRICT"), nullable=False
    )
    seat_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("representation_seats.id", ondelete="RESTRICT"), nullable=False
    )
    party_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("political_parties.id", ondelete="RESTRICT"), nullable=False
    )
    nomination_status: Mapped[str] = mapped_column(String(30), nullable=False)
    electoral_result: Mapped[str] = mapped_column(String(30), nullable=False)
    votes_received: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    vote_share_percentage: Mapped[Optional[float]] = mapped_column(Numeric(5, 2), nullable=True)
    result_provenance_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=True
    )

    # Relationships
    politician: Mapped["Politician"] = relationship("Politician", back_populates="candidacies")
    election: Mapped["Election"] = relationship("Election", back_populates="candidacies")
    seat: Mapped["RepresentationSeat"] = relationship("RepresentationSeat", back_populates="candidacies")
    party: Mapped["PoliticalParty"] = relationship("PoliticalParty", back_populates="candidacies")
    affidavits: Mapped[List["Affidavit"]] = relationship(
        "Affidavit", back_populates="candidacy", cascade="all, delete-orphan"
    )
    result_provenance: Mapped[Optional["MetricProvenance"]] = relationship("MetricProvenance")

class Affidavit(Base, IdMixin, TimestampMixin):
    __tablename__ = "affidavits"

    candidacy_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("election_candidacies.id", ondelete="RESTRICT"), nullable=False
    )
    version_number: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    is_active_version: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    affidavit_type: Mapped[str] = mapped_column(String(40), nullable=False)
    filing_date: Mapped[date] = mapped_column(Date, nullable=False)
    supersedes_affidavit_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("affidavits.id", ondelete="RESTRICT"), nullable=True
    )
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    candidacy: Mapped["ElectionCandidacy"] = relationship("ElectionCandidacy", back_populates="affidavits")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
    financial_disclosure: Mapped[Optional["FinancialDisclosure"]] = relationship(
        "FinancialDisclosure", back_populates="affidavit", uselist=False, cascade="all, delete-orphan"
    )
    criminal_cases: Mapped[List["CriminalCase"]] = relationship(
        "CriminalCase", back_populates="affidavit", cascade="all, delete-orphan"
    )
    education_credentials: Mapped[List["EducationCredential"]] = relationship(
        "EducationCredential", back_populates="affidavit", cascade="all, delete-orphan"
    )

class EducationCredential(Base, IdMixin, TimestampMixin):
    __tablename__ = "education_credentials"

    affidavit_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("affidavits.id", ondelete="CASCADE"), nullable=False
    )
    qualification_tier: Mapped[str] = mapped_column(String(40), nullable=False)
    degree_name: Mapped[str] = mapped_column(String(250), nullable=False)
    institution_name: Mapped[str] = mapped_column(String(250), nullable=False)
    board_or_university: Mapped[str] = mapped_column(String(250), nullable=False)
    completion_year: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    integrity_state: Mapped[str] = mapped_column(String(30), nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    affidavit: Mapped["Affidavit"] = relationship("Affidavit", back_populates="education_credentials")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
