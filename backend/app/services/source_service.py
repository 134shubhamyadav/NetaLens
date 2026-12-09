import uuid
from typing import Optional, List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.models.sources import Source, MetricProvenance, MetricDiscrepancy
from backend.app.schemas.source import SourceDetailSchema, MetricDiscrepancySchema
from backend.app.schemas.common import ProvenanceSchema

async def get_source(
    db: AsyncSession,
    source_id: uuid.UUID
) -> Optional[SourceDetailSchema]:
    stmt = (
        select(Source)
        .where(Source.id == source_id)
        .options(selectinload(Source.provenances))
    )
    result = await db.execute(stmt)
    s = result.scalar_one_or_none()
    if not s:
        return None

    prov_schemas = [
        ProvenanceSchema(
            id=p.id,
            source_document_title=p.source_document_title,
            direct_document_url=p.direct_document_url,
            secondary_url=p.secondary_url,
            page_or_item_number=p.page_or_item_number,
            document_sha256=p.document_sha256,
            declaration_date=p.declaration_date,
            last_verified_at=p.last_verified_at,
            verification_status=p.verification_status,
            auditor_notes=p.auditor_notes,
            source_publisher=s.publisher,
            source_authority=s.authority_level
        ) for p in s.provenances
    ]

    return SourceDetailSchema(
        id=s.id,
        title=s.title,
        publisher=s.publisher,
        authority_level=s.authority_level,
        transcription_type=s.transcription_type,
        homepage_url=s.homepage_url,
        description=s.description,
        created_at=s.created_at,
        provenances=prov_schemas
    )

async def list_discrepancies(
    db: AsyncSession,
    skip: int = 0,
    limit: int = 50
) -> List[MetricDiscrepancySchema]:
    stmt = (
        select(MetricDiscrepancy)
        .options(
            selectinload(MetricDiscrepancy.primary_provenance),
            selectinload(MetricDiscrepancy.conflicting_provenance)
        )
        .offset(skip)
        .limit(limit)
    )
    result = await db.execute(stmt)
    discrepancies = result.scalars().all()

    return [
        MetricDiscrepancySchema(
            id=d.id,
            entity_table=d.entity_table,
            entity_id=d.entity_id,
            field_name=d.field_name,
            primary_reported_value=d.primary_reported_value,
            conflicting_reported_value=d.conflicting_reported_value,
            discrepancy_reason=d.discrepancy_reason,
            resolution_status=d.resolution_status,
            resolution_notes=d.resolution_notes,
            primary_provenance=d.primary_provenance,
            conflicting_provenance=d.conflicting_provenance
        ) for d in discrepancies
    ]
