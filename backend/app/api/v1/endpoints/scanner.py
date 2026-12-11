import os
import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from backend.app.db.session import get_db
from backend.app.models.civic import Politician
from backend.app.services.politician_service import get_politician_by_slug_or_id
from backend.app.schemas.politician import PoliticianDetailResponse

router = APIRouter()

MAX_UPLOAD_BYTES = 5 * 1024 * 1024  # 5 MB
ALLOWED_MIME_TYPES = {"image/jpeg", "image/jpg", "image/png", "image/webp"}
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def detect_image_signature(data: bytes) -> Optional[str]:
    if len(data) < 12:
        return None
    if data[:3] == b"\xff\xd8\xff":
        return "jpeg"
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None


class OCRDetectedBlock(BaseModel):
    text: str
    confidence: float
    category: str  # "CANDIDATE_NAME", "PARTY_SLOGAN", "CONSTITUENCY", "PARTY_SYMBOL"


class PosterScanResponse(BaseModel):
    scan_id: str
    status: str  # "MATCHED" | "AMBIGUOUS_CONFIRMATION_REQUIRED" | "UNABLE_TO_IDENTIFY"
    matched_politician: Optional[PoliticianDetailResponse] = None
    confidence_score: float
    is_ambiguous: bool
    detected_blocks: List[OCRDetectedBlock] = []
    message: str


@router.post("/scan/poster", response_model=PosterScanResponse)
async def scan_poster(
    candidate_hint: Optional[str] = Form(None, description="Optional transcribed poster text"),
    poster_text: Optional[str] = Form(None, description="Transcribed text visible on the poster"),
    file: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Campaign Poster Scanner (Honest Guardrail Implementation):
    - Validates uploaded image MIME type, extension, binary magic bytes, and 5 MB max size.
    - NEVER uses uploaded filename to infer or match a politician.
    - NEVER falls back to politicians[0] when recognition fails.
    """
    if file is not None:
        ext = os.path.splitext(file.filename or "")[1].lower()
        mime = (file.content_type or "").lower().strip()
        if mime not in ALLOWED_MIME_TYPES or ext not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
                detail="Only JPEG, PNG, and WebP poster images are supported.",
            )
        payload = await file.read(MAX_UPLOAD_BYTES + 1)
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded image file is empty.",
            )
        if len(payload) > MAX_UPLOAD_BYTES:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail="Uploaded image exceeds the 5 MB size limit.",
            )
        detected_sig = detect_image_signature(payload)
        if not detected_sig:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded file does not match a valid JPEG, PNG, or WebP binary signature.",
            )

    # Strictly use explicitly provided OCR/transcribed text — NEVER file.filename!
    query_text = (poster_text or candidate_hint or "").strip()
    if not query_text:
        return PosterScanResponse(
            scan_id=str(uuid.uuid4()),
            status="UNABLE_TO_IDENTIFY",
            matched_politician=None,
            confidence_score=0.0,
            is_ambiguous=True,
            detected_blocks=[],
            message=(
                "No legible poster text was extracted. Server-side image OCR is not configured on this "
                "endpoint, and NetaLens never guesses a candidate from filenames or default fallbacks."
            ),
        )

    stmt = select(Politician)
    res = await db.execute(stmt)
    politicians = res.scalars().all()

    q_lower = query_text.lower()
    scored_matches: list[tuple[float, Politician]] = []
    for p in politicians:
        tokens = [t.lower() for t in p.full_name_en.split() if len(t) >= 2]
        if p.slug.lower() in q_lower or p.full_name_en.lower() in q_lower:
            scored_matches.append((0.92, p))
        elif len(tokens) >= 2 and tokens[0] in q_lower and tokens[-1] in q_lower:
            scored_matches.append((0.86, p))
        elif tokens and len(tokens[-1]) >= 5 and tokens[-1] in q_lower:
            scored_matches.append((0.55, p))

    scored_matches.sort(key=lambda pair: pair[0], reverse=True)

    if not scored_matches:
        return PosterScanResponse(
            scan_id=str(uuid.uuid4()),
            status="UNABLE_TO_IDENTIFY",
            matched_politician=None,
            confidence_score=0.0,
            is_ambiguous=True,
            detected_blocks=[],
            message="No indexed politician matched the provided poster text.",
        )

    best_score, best_pol = scored_matches[0]
    second_score = scored_matches[1][0] if len(scored_matches) > 1 else 0.0
    is_collision = len(scored_matches) > 1 and (best_score - second_score) < 0.12

    if best_score < 0.72 or is_collision:
        return PosterScanResponse(
            scan_id=str(uuid.uuid4()),
            status="AMBIGUOUS_CONFIRMATION_REQUIRED",
            matched_politician=None,
            confidence_score=best_score,
            is_ambiguous=True,
            detected_blocks=[
                OCRDetectedBlock(text=query_text[:120], confidence=best_score, category="CANDIDATE_NAME")
            ],
            message=(
                "Multiple or low-confidence candidate matches detected. Provide full candidate name "
                "and constituency for deterministic confirmation."
            ),
        )

    matched = await get_politician_by_slug_or_id(db, best_pol.slug)
    detected_blocks = [
        OCRDetectedBlock(text=best_pol.full_name_en, confidence=best_score, category="CANDIDATE_NAME")
    ]
    if matched and matched.current_party:
        detected_blocks.append(
            OCRDetectedBlock(
                text=matched.current_party.party_name,
                confidence=best_score,
                category="PARTY_SLOGAN",
            )
        )

    return PosterScanResponse(
        scan_id=str(uuid.uuid4()),
        status="MATCHED",
        matched_politician=matched,
        confidence_score=best_score,
        is_ambiguous=False,
        detected_blocks=detected_blocks,
        message="Matched from transcribed poster text. Verify identity against linked official ECI records.",
    )
