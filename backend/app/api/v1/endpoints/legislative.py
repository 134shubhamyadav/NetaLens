import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.db.session import get_db
from backend.app.models.parliament import LegislativeTenure, LegislativeMetric
from backend.app.schemas.legislative import LegislativeTenureSchema, LegislativeMetricSchema
from backend.app.schemas.common import IntegrityState

router = APIRouter()

@router.get("/politicians/{politician_id}/legislative", response_model=List[LegislativeTenureSchema])
async def get_legislative_records(
    politician_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve chamber-segmented legislative performance tenures and metrics."""
    stmt = (
        select(LegislativeTenure)
        .where(LegislativeTenure.politician_id == politician_id)
        .options(
            selectinload(LegislativeTenure.metrics).selectinload(LegislativeMetric.provenance),
            selectinload(LegislativeTenure.metrics).selectinload(LegislativeMetric.benchmark)
        )
    )
    result = await db.execute(stmt)
    tenures = result.scalars().all()

    if not tenures:
        return []

    tenure_schemas = []
    for t in tenures:
        m_schemas = []
        for m in t.metrics:
            m_schemas.append(
                LegislativeMetricSchema(
                    id=m.id,
                    metric_key=m.metric_key,
                    numeric_value=m.numeric_value,
                    numerator=m.numerator,
                    denominator=m.denominator,
                    integrity_state=IntegrityState(m.integrity_state),
                    reporting_period_start=m.reporting_period_start,
                    reporting_period_end=m.reporting_period_end,
                    contextual_note=m.contextual_note,
                    benchmark=m.benchmark,
                    provenance=m.provenance
                )
            )
        tenure_schemas.append(
            LegislativeTenureSchema(
                id=t.id,
                chamber=t.chamber,
                term_label=t.term_label,
                start_date=t.start_date,
                end_date=t.end_date,
                metrics=m_schemas
            )
        )
    return tenure_schemas
