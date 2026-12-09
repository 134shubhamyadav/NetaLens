import uuid
from datetime import datetime, timezone
from typing import Optional, List
from sqlalchemy import (
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    Index,
    Uuid,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.models.base import Base, IdMixin, TimestampMixin

class PoliticianAlias(Base, IdMixin, TimestampMixin):
    """
    Alias and official identifiers for robust Indian politician entity resolution.
    Captures multilingual spellings (English, Hindi, Marathi), abbreviations,
    and external government platform IDs (Lok Sabha MP ID, ECI Candidate ID, NeVA ID).
    """
    __tablename__ = "politician_aliases"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="CASCADE"), nullable=False, index=True
    )
    alias_name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    language_code: Mapped[str] = mapped_column(String(10), nullable=False, default="EN")  # EN, HI, MR
    alias_type: Mapped[str] = mapped_column(String(50), nullable=False, default="NAME_VARIANT")
    source_authority: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    external_identifier: Mapped[Optional[str]] = mapped_column(String(100), nullable=True, index=True)
    is_primary: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)

    politician = relationship("Politician", backref="aliases")

    __table_args__ = (
        Index("idx_alias_lookup", "alias_name", "language_code"),
    )

class PoliticalActivity(Base, IdMixin, TimestampMixin):
    """
    Unified Activity Intelligence Record.
    Tracks official statements, parliamentary questions, debates, government announcements,
    constituency developments, and verified press coverage.
    """
    __tablename__ = "political_activities"

    politician_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("politicians.id", ondelete="CASCADE"), nullable=False, index=True
    )
    activity_type: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    title: Mapped[str] = mapped_column(String(500), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[str] = mapped_column(String(50), nullable=False, default="CIVIC")
    
    # Provenance and source tracking
    source_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        Uuid(as_uuid=True), ForeignKey("sources.id"), nullable=True, index=True
    )
    source_url: Mapped[str] = mapped_column(Text, nullable=False)
    source_publisher: Mapped[str] = mapped_column(String(255), nullable=False)
    
    # Timestamps
    published_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)
    discovered_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc)
    )
    last_verified_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc)
    )
    
    # Integrity and classification
    verification_status: Mapped[str] = mapped_column(String(50), nullable=False, default="VERIFIED")
    is_official_record: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    
    # Deduplication & external linkage
    external_reference_id: Mapped[Optional[str]] = mapped_column(String(255), nullable=True, unique=True, index=True)
    metadata_json: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    politician = relationship("Politician", backref="activities")
    source = relationship("Source", backref="activities")

    __table_args__ = (
        Index("idx_activity_timeline", "politician_id", "published_at"),
        Index("idx_activity_type_time", "activity_type", "published_at"),
    )

class IngestionJob(Base, IdMixin, TimestampMixin):
    """
    Ingestion Worker Monitoring & Sync Log.
    Tracks schedule runs, last successful sync, record counts, and failure diagnostics.
    """
    __tablename__ = "ingestion_jobs"

    worker_name: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default="RUNNING")
    started_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc)
    )
    completed_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    
    records_ingested: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    records_updated: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    errors_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    
    last_successful_sync: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    error_summary: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    execution_context: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
