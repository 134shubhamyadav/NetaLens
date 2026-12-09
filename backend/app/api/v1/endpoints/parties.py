from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.models.civic import PoliticalParty, Politician, PoliticianPartyAffiliation
from backend.app.models.activity import PoliticalActivity
from backend.app.schemas.party import PoliticalPartySummarySchema, PoliticalPartyDetailSchema

router = APIRouter()

PARTY_COLORS = {
    "BJP": "#E06D14",
    "INC": "#0078D4",
    "SS(UBT)": "#E65100",
    "SHS": "#F97316",
    "NCP": "#0047AB",
    "NCP-SP": "#1E3A8A",
    "AAP": "#008080",
    "CPI(M)": "#CC0000",
}

PARTY_METADATA = {
    "BJP": {
        "founding_year": 1980,
        "ideology": "Integral Humanism, Cultural Nationalism",
        "leadership": "J.P. Nadda (President), Narendra Modi (Parliamentary Leader)"
    },
    "INC": {
        "founding_year": 1885,
        "ideology": "Social Democracy, Democratic Socialism, Secularism",
        "leadership": "Mallikarjun Kharge (President), Rahul Gandhi (Leader of Opposition)"
    },
    "SS(UBT)": {
        "founding_year": 2022,
        "ideology": "Regional Federalism, Marathi Asmita, Welfare Centered Governance",
        "leadership": "Uddhav Thackeray (Party President), Aaditya Thackeray"
    },
    "SHS": {
        "founding_year": 1966,
        "ideology": "Shiv Sena Core Creed, Maharashtra Regional Empowerment",
        "leadership": "Eknath Shinde (Chief Leader / Mukhyaneta)"
    },
    "NCP": {
        "founding_year": 1999,
        "ideology": "Progressive Federalism, Agricultural & Cooperative Development",
        "leadership": "Ajit Pawar (National President), Praful Patel"
    }
}

@router.get("/parties", response_model=List[PoliticalPartySummarySchema])
async def list_parties(
    recognized_only: bool = Query(True, description="Filter for ECI-recognized national and state parties"),
    db: AsyncSession = Depends(get_db)
):
    """Retrieve all monitored political parties with candidate representation statistics."""
    stmt = select(PoliticalParty)
    result = await db.execute(stmt)
    parties = result.scalars().all()

    summary_list = []
    for party in parties:
        # Count affiliated politicians
        count_stmt = select(func.count(PoliticianPartyAffiliation.id)).where(
            PoliticianPartyAffiliation.party_id == party.id,
            PoliticianPartyAffiliation.is_current == True
        )
        count_res = await db.execute(count_stmt)
        politician_count = count_res.scalar() or 0

        summary_list.append(PoliticalPartySummarySchema(
            id=party.id,
            name=party.name,
            abbreviation=party.abbreviation,
            eci_recognized_status=party.eci_recognized_status,
            official_symbol_name=party.official_symbol_name or "Election Symbol",
            official_symbol_url=party.official_symbol_url,
            headquarters_address=party.headquarters_address,
            color_hex=PARTY_COLORS.get(party.abbreviation, "#4B5563"),
            politician_count=politician_count,
            active_representatives_count=politician_count
        ))

    return summary_list

@router.get("/parties/{slug_or_abbr}", response_model=PoliticalPartyDetailSchema)
async def get_party(
    slug_or_abbr: str,
    db: AsyncSession = Depends(get_db)
):
    """Retrieve verified profile dossier for a political party."""
    normalized_query = slug_or_abbr.strip().upper().replace("-", "")
    stmt = select(PoliticalParty).where(
        (func.upper(PoliticalParty.abbreviation) == normalized_query) |
        (func.lower(PoliticalParty.name).ilike(f"%{slug_or_abbr.lower()}%"))
    )
    result = await db.execute(stmt)
    party = result.scalar_one_or_none()

    if not party:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Political party '{slug_or_abbr}' not found in registry."
        )

    # Fetch associated politicians
    pol_stmt = (
        select(Politician, PoliticianPartyAffiliation)
        .join(PoliticianPartyAffiliation, PoliticianPartyAffiliation.politician_id == Politician.id)
        .where(
            PoliticianPartyAffiliation.party_id == party.id,
            PoliticianPartyAffiliation.is_current == True
        )
    )
    pol_res = await db.execute(pol_stmt)
    associated = []
    for pol, aff in pol_res.all():
        associated.append({
            "id": str(pol.id),
            "slug": pol.slug,
            "full_name_en": pol.full_name_en,
            "full_name_hi": pol.full_name_hi,
            "governance_tier": pol.governance_tier,
            "is_current": aff.is_current
        })

    # Fetch recent activities related to party
    act_stmt = (
        select(PoliticalActivity)
        .where(PoliticalActivity.title.ilike(f"%{party.abbreviation}%") | PoliticalActivity.summary.ilike(f"%{party.name}%"))
        .limit(10)
    )
    act_res = await db.execute(act_stmt)
    activities = [
        {
            "id": str(a.id),
            "title": a.title,
            "summary": a.summary,
            "activity_type": a.activity_type,
            "category": a.category,
            "published_at": a.published_at.isoformat() if a.published_at else None,
        }
        for a in act_res.scalars().all()
    ]

    meta = PARTY_METADATA.get(party.abbreviation, {})

    return PoliticalPartyDetailSchema(
        id=party.id,
        name=party.name,
        abbreviation=party.abbreviation,
        eci_recognized_status=party.eci_recognized_status,
        official_symbol_name=party.official_symbol_name,
        official_symbol_url=party.official_symbol_url,
        headquarters_address=party.headquarters_address,
        color_hex=PARTY_COLORS.get(party.abbreviation, "#4B5563"),
        founding_year=meta.get("founding_year"),
        ideology=meta.get("ideology"),
        leadership=meta.get("leadership"),
        associated_politicians=associated,
        recent_activities=activities
    )
