import uuid
from datetime import date, datetime, timezone
from decimal import Decimal
import pytest
from backend.app.schemas.common import IntegrityState, VerificationStatus, ProvenanceSchema
from backend.app.schemas.financial import FinancialMetricSchema
from backend.app.schemas.legislative import LegislativeMetricSchema

sample_prov = ProvenanceSchema(
    id=uuid.uuid4(),
    source_document_title="Test Document",
    direct_document_url="https://affidavit.eci.gov.in/",
    declaration_date=date(2024, 4, 29),
    last_verified_at=datetime.now(timezone.utc),
    verification_status=VerificationStatus.VERIFIED
)

def test_financial_metric_declared_value_valid():
    m = FinancialMetricSchema(
        id=uuid.uuid4(),
        owner_type="SELF",
        category="TOTAL_ASSETS",
        amount=Decimal("33601036.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state=IntegrityState.DECLARED_VALUE,
        provenance=sample_prov
    )
    assert m.amount == Decimal("33601036.00")
    assert m.integrity_state == IntegrityState.DECLARED_VALUE

def test_financial_metric_declared_value_rejects_none():
    with pytest.raises(ValueError):
        FinancialMetricSchema(
            id=uuid.uuid4(),
            owner_type="SELF",
            category="TOTAL_ASSETS",
            amount=None,
            origin_type="DECLARED_BY_CANDIDATE",
            integrity_state=IntegrityState.DECLARED_VALUE,
            provenance=sample_prov
        )

def test_financial_metric_declared_zero_valid():
    m = FinancialMetricSchema(
        id=uuid.uuid4(),
        owner_type="SELF",
        category="LIABILITY",
        amount=Decimal("0.00"),
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state=IntegrityState.DECLARED_ZERO,
        provenance=sample_prov
    )
    assert m.amount == Decimal("0.00")

def test_financial_metric_declared_zero_rejects_nonzero():
    with pytest.raises(ValueError):
        FinancialMetricSchema(
            id=uuid.uuid4(),
            owner_type="SELF",
            category="LIABILITY",
            amount=Decimal("100.00"),
            origin_type="DECLARED_BY_CANDIDATE",
            integrity_state=IntegrityState.DECLARED_ZERO,
            provenance=sample_prov
        )

def test_financial_metric_not_applicable_requires_null():
    m = FinancialMetricSchema(
        id=uuid.uuid4(),
        owner_type="SPOUSE",
        category="TOTAL_ASSETS",
        amount=None,
        origin_type="DECLARED_BY_CANDIDATE",
        integrity_state=IntegrityState.NOT_APPLICABLE,
        provenance=sample_prov
    )
    assert m.amount is None

def test_financial_metric_not_applicable_rejects_value():
    with pytest.raises(ValueError):
        FinancialMetricSchema(
            id=uuid.uuid4(),
            owner_type="SPOUSE",
            category="TOTAL_ASSETS",
            amount=Decimal("0.00"),
            origin_type="DECLARED_BY_CANDIDATE",
            integrity_state=IntegrityState.NOT_APPLICABLE,
            provenance=sample_prov
        )

def test_legislative_attendance_fraction_consistency():
    m = LegislativeMetricSchema(
        id=uuid.uuid4(),
        metric_key="ATTENDANCE_PERCENTAGE",
        numeric_value=Decimal("90.91"),
        numerator=150,
        denominator=165,
        integrity_state=IntegrityState.DECLARED_VALUE,
        reporting_period_start=date(2019, 6, 17),
        reporting_period_end=date(2024, 2, 10),
        provenance=sample_prov
    )
    assert m.numeric_value == Decimal("90.91")

def test_legislative_attendance_fraction_divergence_rejected():
    with pytest.raises(ValueError):
        LegislativeMetricSchema(
            id=uuid.uuid4(),
            metric_key="ATTENDANCE_PERCENTAGE",
            numeric_value=Decimal("50.00"), # Diverges from 150/165 (90.91%)
            numerator=150,
            denominator=165,
            integrity_state=IntegrityState.DECLARED_VALUE,
            reporting_period_start=date(2019, 6, 17),
            reporting_period_end=date(2024, 2, 10),
            provenance=sample_prov
        )
