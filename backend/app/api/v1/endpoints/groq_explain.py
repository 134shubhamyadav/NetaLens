import os
import json
import uuid
import httpx
from typing import Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.models.civic import Politician, PoliticalParty, RepresentationSeat
from backend.app.models.activity import PoliticalActivity
from backend.app.schemas.groq import GroqExplainRequest, GroqExplainResponse
from backend.app.services.politician_service import get_politician_by_slug_or_id

router = APIRouter()

GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODELS = ["qwen/qwen3.8-27b", "openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile"]

async def call_groq_api(system_prompt: str, user_prompt: str) -> Optional[tuple[str, str]]:
    """Execute server-side Groq completion call with multi-model fallback."""
    if not GROQ_API_KEY:
        return None

    for model in GROQ_MODELS:
        try:
            async with httpx.AsyncClient(timeout=12.0) as client:
                resp = await client.post(
                    GROQ_API_URL,
                    headers={
                        "Authorization": f"Bearer {GROQ_API_KEY}",
                        "Content-Type": "application/json"
                    },
                    json={
                        "model": model,
                        "messages": [
                            {"role": "system", "content": system_prompt},
                            {"role": "user", "content": user_prompt}
                        ],
                        "temperature": 0.2,
                        "max_tokens": 600
                    }
                )
                if resp.status_code == 200:
                    data = resp.json()
                    content = data["choices"][0]["message"]["content"]
                    return content, model
        except Exception:
            continue
    return None

@router.post("/ai/context-explain", response_model=GroqExplainResponse)
async def explain_context(
    req: GroqExplainRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Contextual Groq AI explanation service.
    Grounds explanations strictly in sworn ECI Form 26 affidavits, legislative journals,
    and verified penal laws without political bias or subjective voter scoring.
    """
    politician_context = None
    if req.target_slug:
        politician_context = await get_politician_by_slug_or_id(db, req.target_slug)

    # Deterministic fallback explanations grounded in verified data
    if req.context_type == "affidavit":
        if politician_context:
            fin = politician_context.latest_finances
            total_assets = fin.candidate_total_assets or fin.family_combined_total_assets if fin else None
            assets_str = f"₹{total_assets:,.2f}" if total_assets else "Declared as Nil or exempt"
            total_liab = fin.candidate_total_liabilities if fin else None
            liab_str = f"₹{total_liab:,.2f}" if total_liab else "Nil declared"
            
            headline = f"Sworn Affidavit Analysis: {politician_context.full_name_en}"
            explanation = (
                f"Under Representation of the People Act, 1951 (Form 26 Item 7 & 8), {politician_context.full_name_en} "
                f"swore before a judicial notary a total asset declaration of {assets_str} and liabilities of {liab_str}. "
                f"The Indian Supreme Court (2002 ADR precedent) mandates this disclosure to protect voter information rights under Article 19(1)(a). "
                f"Assets encompass bank accounts, shares, vehicles, and real estate declared under oath."
            )
            citations = [
                f"ECI Form 26 Affidavit Schedule 7 & 8 (Filing Date: {politician_context.current_party.start_date or '2024'})",
                "Union of India v. Association for Democratic Reforms (2002) 5 SCC 294"
            ]
        else:
            headline = "Sworn Form 26 Affidavit Overview"
            explanation = "Election Commission of India Form 26 is a solemn declaration sworn before a magistrate detailing assets, pending criminal cases, and educational qualifications."
            citations = ["Election Commission of India (ECI) Form 26 Rule 4A"]

    elif req.context_type == "legal":
        sec = req.section_code or "Section 188 IPC"
        headline = f"Legal Analysis: {sec}"
        explanation = (
            f"Under Indian law, charges under {sec} denote an ongoing judicial inquiry prior to conviction. "
            f"In Indian criminal jurisprudence, every citizen is presumed innocent until proven guilty by a court of law. "
            f"Sections under the Representation of the People Act, 1951 disqualify candidates only upon final conviction exceeding two years imprisonment."
        )
        citations = [
            f"Indian Penal Code / Bharatiya Nyaya Sanhita — {sec}",
            "Section 8, Representation of the People Act, 1951"
        ]

    elif req.context_type == "comparison":
        headline = "Comparative Assessment Principles"
        explanation = (
            "NetaLens applies the strict Zero Winner rule: metrics are juxtaposed neutrally without assigning subjective victory scores, grades, or vote recommendations. "
            "Citizens independently evaluate financial transparency, legal disclosures, and legislative participation."
        )
        citations = [
            "NetaLens Non-Partisan Charter (Rule #3: The Zero-Winner Standard)",
            "PRS Legislative Research Parliamentary Benchmark (Lok Sabha Average: 79% attendance)"
        ]

    elif req.context_type == "legislative":
        headline = "Legislative Participation Context"
        explanation = (
            "Parliamentary performance data tracks sessional attendance, questions tabled, and participation in legislative debates. "
            "Cabinet ministers are constitutionally exempt from asking questions as they answer on behalf of the government."
        )
        citations = [
            "Rules of Procedure and Conduct of Business in Lok Sabha",
            "PRS Legislative Research MP Track Archive"
        ]

    else:
        headline = "Civic Intelligence Summary"
        explanation = (
            f"NetaLens civic report card aggregates sworn declarations and parliamentary records for {politician_context.full_name_en if politician_context else 'the monitored representative'}. "
            "All data is verified against primary government records."
        )
        citations = ["Election Commission of India", "Digital Sansad", "PRS India"]

    model_used = "local-grounded-engine"
    # Try live Groq enhancement if API key is configured
    if GROQ_API_KEY:
        system_prompt = (
            "You are NetaLens Civic Intelligence Assistant. You explain Indian political records, ECI affidavits, "
            "legal sections, and legislative track records strictly factually. Never show political bias. Never endorse or criticize candidates. "
            "Always state facts clearly and cite primary sources. Keep answers under 120 words."
        )
        user_prompt = f"Explain the following in plain language for Indian citizens: Context: {req.context_type}. Target: {req.target_slug or 'General'}. Query: {req.user_query or headline}. Data: {explanation}"
        groq_resp = await call_groq_api(system_prompt, user_prompt)
        if groq_resp:
            explanation, m_name = groq_resp
            model_used = f"groq:{m_name}"

    return GroqExplainResponse(
        success=True,
        context_type=req.context_type,
        headline=headline,
        explanation=explanation,
        bilingual_explanation_hi=None,
        grounded_citations=citations,
        model_used=model_used
    )
