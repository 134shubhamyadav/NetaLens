import uuid
from datetime import date, datetime
from typing import Optional, List
from sqlalchemy import String, Text, Date, DateTime, Boolean, Integer, ForeignKey, Uuid, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class PoliticalParty(Base, IdMixin, TimestampMixin):
    __tablename__ = "political_parties"

    name: Mapped[str] = mapped_column(String(150), nullable=False)
    abbreviation: Mapped[str] = mapped_column(String(30), unique=True, nullable=False)
    eci_recognized_status: Mapped[str] = mapped_column(String(40), nullable=False)
    official_symbol_name: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    official_symbol_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    headquarters_address: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    candidacies: Mapped[List["ElectionCandidacy"]] = relationship(
        "ElectionCandidacy", back_populates="party"
    )
    affiliations: Mapped[List["PoliticianPartyAffiliation"]] = relationship(
        "PoliticianPartyAffiliation", back_populates="party"
    )

class RepresentationSeat(Base, IdMixin, TimestampMixin):
    __tablename__ = "representation_seats"

    name: Mapped[str] = mapped_column(String(150), nullable=False)
    seat_type: Mapped[str] = mapped_column(String(40), nullable=False)
    state_or_ut: Mapped[str] = mapped_column(String(80), nullable=False)
    constituency_number: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    reservation_status: Mapped[str] = mapped_column(String(20), nullable=False, default="GENERAL")
    is_active_delimitation: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    delimitation_year: Mapped[int] = mapped_column(Integer, default=2008, nullable=False)

    # Relationships
    candidacies: Mapped[List["ElectionCandidacy"]] = relationship(
        "ElectionCandidacy", back_populates="seat"
    )

class Election(Base, IdMixin, TimestampMixin):
    __tablename__ = "elections"

    election_year: Mapped[int] = mapped_column(Integer, nullable=False)
    chamber: Mapped[str] = mapped_column(String(40), nullable=False)
    state_or_ut: Mapped[Optional[str]] = mapped_column(String(80), nullable=True)
    notification_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    polling_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    counting_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)

    # Relationships
    candidacies: Mapped[List["ElectionCandidacy"]] = relationship(
        "ElectionCandidacy", back_populates="election"
    )

class Politician(Base, IdMixin, TimestampMixin):
    __tablename__ = "politicians"

    slug: Mapped[str] = mapped_column(String(120), unique=True, nullable=False, index=True)
    full_name_en: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    full_name_hi: Mapped[Optional[str]] = mapped_column(String(200), nullable=True)
    gender: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    governance_tier: Mapped[str] = mapped_column(String(30), default="TIER_2_STATE_REGIONAL", nullable=False, index=True)
    date_of_birth: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    is_active_politician: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    # Relationships
    facts: Mapped[List["PoliticianProfileFact"]] = relationship(
        "PoliticianProfileFact", back_populates="politician", cascade="all, delete-orphan"
    )
    affiliations: Mapped[List["PoliticianPartyAffiliation"]] = relationship(
        "PoliticianPartyAffiliation", back_populates="politician", cascade="all, delete-orphan"
    )
    candidacies: Mapped[List["ElectionCandidacy"]] = relationship(
        "ElectionCandidacy", back_populates="politician"
    )
    legislative_tenures: Mapped[List["LegislativeTenure"]] = relationship(
        "LegislativeTenure", back_populates="politician"
    )
    executive_roles: Mapped[List["ExecutiveRole"]] = relationship(
        "ExecutiveRole", back_populates="politician"
    )

class PoliticianProfileFact(Base, IdMixin):
    __tablename__ = "politician_profile_facts"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="CASCADE"), nullable=False
    )
    fact_key: Mapped[str] = mapped_column(String(60), nullable=False)
    fact_value: Mapped[str] = mapped_column(Text, nullable=False)
    integrity_state: Mapped[str] = mapped_column(String(30), nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    politician: Mapped["Politician"] = relationship("Politician", back_populates="facts")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")

class PoliticianPartyAffiliation(Base, IdMixin, TimestampMixin):
    __tablename__ = "politician_party_affiliations"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="CASCADE"), nullable=False
    )
    party_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("political_parties.id", ondelete="RESTRICT"), nullable=False
    )
    start_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    end_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    is_current: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    provenance_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("metric_provenances.id"), nullable=False
    )

    # Relationships
    politician: Mapped["Politician"] = relationship("Politician", back_populates="affiliations")
    party: Mapped["PoliticalParty"] = relationship("PoliticalParty", back_populates="affiliations")
    provenance: Mapped["MetricProvenance"] = relationship("MetricProvenance")
