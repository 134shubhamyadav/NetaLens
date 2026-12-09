import re
from typing import Optional, Tuple, List, Dict, Any
from sqlalchemy import select, or_
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.models.civic import Politician, PoliticianPartyAffiliation, PoliticalParty, RepresentationSeat
from backend.app.models.candidacies import ElectionCandidacy
from backend.app.models.activity import PoliticianAlias

HONORIFICS_PATTERN = re.compile(
    r'\b(shri|shrimati|smt|dr|prof|adv|advocate|hon\'ble|honble|hon|shree|mr|mrs|ms|ji)\b\.?',
    re.IGNORECASE
)

def clean_name(name: str) -> str:
    """Normalize names by removing honorifics, punctuation, and extra whitespace."""
    if not name:
        return ""
    cleaned = HONORIFICS_PATTERN.sub('', name)
    cleaned = re.sub(r'[\.,\(\)\-\[\]]', ' ', cleaned)
    cleaned = re.sub(r'\s+', ' ', cleaned).strip()
    return cleaned

class IdentityResolutionService:
    """
    Indian Political Entity Resolution Service.
    Resolves mentions across government feeds, parliamentary records, and verified news.
    Prevents false associations and flags ambiguous candidates.
    """

    @staticmethod
    async def resolve_by_external_id(
        db: AsyncSession,
        authority: str,
        identifier: str
    ) -> Optional[Politician]:
        """Direct 100% confidence lookup via authoritative platform ID."""
        if not identifier:
            return None
        
        stmt = (
            select(Politician)
            .join(PoliticianAlias, PoliticianAlias.politician_id == Politician.id)
            .where(
                PoliticianAlias.source_authority == authority.upper(),
                PoliticianAlias.external_identifier == identifier.strip()
            )
        )
        result = await db.execute(stmt)
        return result.scalars().first()

    @staticmethod
    async def resolve_politician(
        db: AsyncSession,
        raw_name: str,
        party: Optional[str] = None,
        constituency: Optional[str] = None,
        state: Optional[str] = None,
        chamber: Optional[str] = None,
        authority_id: Optional[Tuple[str, str]] = None
    ) -> Dict[str, Any]:
        """
        Multi-field scoring entity resolution.
        Returns:
            {
                "matched": bool,
                "politician_id": str | None,
                "politician_slug": str | None,
                "politician_name": str | None,
                "confidence": float (0.0 to 1.0),
                "match_reason": str,
                "requires_review": bool
            }
        """
        # 1. Authority ID check (ECI, SANSAD, NEVA, MYNETA, PRS)
        if authority_id and authority_id[0] and authority_id[1]:
            pol = await IdentityResolutionService.resolve_by_external_id(
                db, authority_id[0], authority_id[1]
            )
            if pol:
                return {
                    "matched": True,
                    "politician_id": str(pol.id),
                    "politician_slug": pol.slug,
                    "politician_name": pol.full_name_en,
                    "confidence": 1.0,
                    "match_reason": f"Direct authoritative match via {authority_id[0]} identifier: {authority_id[1]}",
                    "requires_review": False
                }

        cleaned = clean_name(raw_name).lower()
        if not cleaned or len(cleaned) < 3:
            return {
                "matched": False,
                "politician_id": None,
                "politician_slug": None,
                "politician_name": None,
                "confidence": 0.0,
                "match_reason": "Input name too short or empty after normalizing honorifics",
                "requires_review": False
            }

        # 2. Query all politicians and aliases
        stmt = (
            select(Politician, PoliticianAlias)
            .outerjoin(PoliticianAlias, PoliticianAlias.politician_id == Politician.id)
        )
        res = await db.execute(stmt)
        rows = res.all()

        # Group by politician
        candidate_scores: Dict[str, Dict[str, Any]] = {}
        
        for pol, alias in rows:
            if pol.id not in candidate_scores:
                candidate_scores[pol.id] = {
                    "politician": pol,
                    "best_score": 0.0,
                    "reasons": []
                }
            
            # Test full_name_en, full_name_hi, slug
            names_to_test = [
                clean_name(pol.full_name_en).lower(),
                clean_name(pol.full_name_hi).lower() if pol.full_name_hi else "",
                pol.slug.replace("-", " ")
            ]
            if alias:
                names_to_test.append(clean_name(alias.alias_name).lower())
            
            for test_name in names_to_test:
                if not test_name:
                    continue
                
                # Exact match
                if test_name == cleaned:
                    score = 0.95
                    reason = f"Exact alias/name match: '{test_name}'"
                # Substring/Token subset match
                elif test_name in cleaned or cleaned in test_name:
                    cleaned_tokens = set(cleaned.split())
                    test_tokens = set(test_name.split())
                    if cleaned_tokens.issubset(test_tokens) or test_tokens.issubset(cleaned_tokens):
                        # Token overlap ratio
                        overlap = len(cleaned_tokens.intersection(test_tokens)) / max(len(cleaned_tokens), len(test_tokens))
                        score = 0.70 + (overlap * 0.15)
                        reason = f"Token overlap ({score:.2f}) with '{test_name}'"
                    else:
                        score = 0.50
                        reason = f"Partial substring with '{test_name}'"
                else:
                    score = 0.0
                    reason = ""
                
                if score > candidate_scores[pol.id]["best_score"]:
                    candidate_scores[pol.id]["best_score"] = score
                    candidate_scores[pol.id]["reasons"] = [reason]

        # 3. Contextual corroboration (party, constituency, state)
        for pol_id, data in candidate_scores.items():
            if data["best_score"] < 0.50:
                continue
            
            pol = data["politician"]
            bonus = 0.0
            
            # Party corroboration
            if party:
                cleaned_party = party.strip().upper()
                affil_stmt = (
                    select(PoliticalParty)
                    .join(PoliticianPartyAffiliation, PoliticianPartyAffiliation.party_id == PoliticalParty.id)
                    .where(PoliticianPartyAffiliation.politician_id == pol.id)
                )
                affil_res = await db.execute(affil_stmt)
                parties = affil_res.scalars().all()
                for p in parties:
                    if cleaned_party in p.abbreviation.upper() or cleaned_party in p.name.upper() or p.abbreviation.upper() in cleaned_party:
                        bonus += 0.10
                        data["reasons"].append(f"Party match: {p.abbreviation}")
                        break
            
            # Constituency / State corroboration
            if constituency or state:
                seat_stmt = (
                    select(RepresentationSeat)
                    .join(ElectionCandidacy, ElectionCandidacy.seat_id == RepresentationSeat.id)
                    .where(ElectionCandidacy.politician_id == pol.id)
                )
                seat_res = await db.execute(seat_stmt)
                seats = seat_res.scalars().all()
                for s in seats:
                    if constituency and (constituency.lower() in s.name.lower() or s.name.lower() in constituency.lower()):
                        bonus += 0.10
                        data["reasons"].append(f"Constituency match: {s.name}")
                        break
                    if state and s.state_or_ut and (state.lower() in s.state_or_ut.lower()):
                        bonus += 0.05
                        data["reasons"].append(f"State match: {s.state_or_ut}")
                        break
            
            data["best_score"] = min(1.0, data["best_score"] + bonus)

        # 4. Rank candidates and check ambiguity
        sorted_candidates = sorted(
            [d for d in candidate_scores.values() if d["best_score"] >= 0.50],
            key=lambda x: x["best_score"],
            reverse=True
        )

        if not sorted_candidates:
            return {
                "matched": False,
                "politician_id": None,
                "politician_slug": None,
                "politician_name": None,
                "confidence": 0.0,
                "match_reason": f"No candidate matched '{raw_name}' with sufficient confidence",
                "requires_review": False
            }

        top = sorted_candidates[0]
        
        # Ambiguity check: if 2nd candidate is within 0.08 of top candidate
        if len(sorted_candidates) > 1:
            second = sorted_candidates[1]
            if (top["best_score"] - second["best_score"]) < 0.08 and top["best_score"] < 0.95:
                return {
                    "matched": False,
                    "politician_id": None,
                    "politician_slug": None,
                    "politician_name": None,
                    "confidence": top["best_score"],
                    "match_reason": f"Ambiguous match between {top['politician'].full_name_en} ({top['best_score']:.2f}) and {second['politician'].full_name_en} ({second['best_score']:.2f})",
                    "requires_review": True
                }

        # Confidence threshold: >= 0.80 for acceptance
        if top["best_score"] >= 0.80:
            return {
                "matched": True,
                "politician_id": str(top["politician"].id),
                "politician_slug": top["politician"].slug,
                "politician_name": top["politician"].full_name_en,
                "confidence": round(top["best_score"], 2),
                "match_reason": "; ".join(top["reasons"]),
                "requires_review": False
            }
        else:
            return {
                "matched": False,
                "politician_id": str(top["politician"].id),
                "politician_slug": top["politician"].slug,
                "politician_name": top["politician"].full_name_en,
                "confidence": round(top["best_score"], 2),
                "match_reason": f"Low confidence match ({top['best_score']:.2f}) below threshold (0.80). {'; '.join(top['reasons'])}",
                "requires_review": True
            }
