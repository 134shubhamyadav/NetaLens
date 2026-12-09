import uuid
from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from backend.app.models.finances import FinancialDisclosure, FinancialMetric
from backend.app.models.candidacies import ElectionCandidacy, Affidavit
from backend.app.schemas.financial import FinancialDisclosureResponse, FinancialMetricSchema, FinancialSummarySchema
from backend.app.schemas.common import IntegrityState

async def get_candidacy_finances(
    db: AsyncSession,
    candidacy_id: uuid.UUID
) -> Optional[FinancialDisclosureResponse]:
    stmt = (
        select(FinancialDisclosure)
        .join(Affidavit, FinancialDisclosure.affidavit_id == Affidavit.id)
        .where(Affidavit.candidacy_id == candidacy_id, Affidavit.is_active_version == True)
        .options(
            selectinload(FinancialDisclosure.metrics).selectinload(FinancialMetric.provenance),
            selectinload(FinancialDisclosure.provenance)
        )
    )
    result = await db.execute(stmt)
    fd = result.scalar_one_or_none()
    if not fd:
        return None

    metric_schemas = [
        FinancialMetricSchema(
            id=m.id,
            owner_type=m.owner_type,
            category=m.category,
            subcategory=m.subcategory,
            amount=m.amount,
            origin_type=m.origin_type,
            integrity_state=IntegrityState(m.integrity_state),
            calculation_formula=m.calculation_formula,
            provenance=m.provenance
        ) for m in fd.metrics
    ]

    # Calculate summary
    self_mov = next((m.amount for m in fd.metrics if m.owner_type == "SELF" and m.category == "MOVABLE_ASSET"), None)
    self_imm = next((m.amount for m in fd.metrics if m.owner_type == "SELF" and m.category == "IMMOVABLE_ASSET"), None)
    self_tot = next((m.amount for m in fd.metrics if m.owner_type == "SELF" and m.category == "TOTAL_ASSETS"), None)
    self_liab = next((m.amount for m in fd.metrics if m.owner_type == "SELF" and m.category == "LIABILITY"), None)
    
    sp_tot = next((m.amount for m in fd.metrics if m.owner_type == "SPOUSE" and m.category == "TOTAL_ASSETS"), None)
    sp_m = next((m for m in fd.metrics if m.owner_type == "SPOUSE" and m.category == "TOTAL_ASSETS"), None)
    sp_state = IntegrityState(sp_m.integrity_state) if sp_m else IntegrityState.NOT_APPLICABLE

    dep_tot = next((m.amount for m in fd.metrics if m.owner_type == "DEPENDENTS_AGGREGATE" and m.category == "TOTAL_ASSETS"), None)
    dep_m = next((m for m in fd.metrics if m.owner_type == "DEPENDENTS_AGGREGATE" and m.category == "TOTAL_ASSETS"), None)
    dep_state = IntegrityState(dep_m.integrity_state) if dep_m else IntegrityState.NOT_APPLICABLE

    # Strict invariant: no combined total if components are missing, unmarried, or unverified
    comb_tot = None
    comb_state = IntegrityState.NOT_APPLICABLE
    if sp_state == IntegrityState.DECLARED_VALUE and dep_state in (IntegrityState.DECLARED_VALUE, IntegrityState.DECLARED_ZERO):
        if self_tot is not None and sp_tot is not None:
            comb_tot = self_tot + sp_tot + (dep_tot or 0)
            comb_state = IntegrityState.DECLARED_VALUE
    elif sp_state == IntegrityState.DECLARED_ZERO and dep_state == IntegrityState.DECLARED_ZERO:
        comb_tot = self_tot
        comb_state = IntegrityState.DECLARED_VALUE

    summary = FinancialSummarySchema(
        candidate_movable_assets=self_mov,
        candidate_immovable_assets=self_imm,
        candidate_total_assets=self_tot,
        candidate_total_liabilities=self_liab,
        spouse_total_assets=sp_tot,
        spouse_assets_state=sp_state,
        dependents_total_assets=dep_tot,
        dependents_assets_state=dep_state,
        family_combined_total_assets=comb_tot,
        family_combined_state=comb_state,
        currency=fd.currency,
        reporting_date=fd.reporting_date,
        provenance=fd.provenance
    )

    return FinancialDisclosureResponse(
        id=fd.id,
        affidavit_id=fd.affidavit_id,
        currency=fd.currency,
        reporting_date=fd.reporting_date,
        provenance=fd.provenance,
        metrics=metric_schemas,
        summary=summary
    )
