import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_POLITICIANS,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { PoliticianProfile } from '@/types/politician';
import { getGeminiClient, NETALENS_GEMINI_MODEL } from '@/lib/gemini';
import {
  apiError,
  checkRateLimit,
  MAX_POSTER_UPLOAD_BYTES,
  validatePosterImageUpload
} from '@/lib/apiSecurity';

export const runtime = 'nodejs';

export type PosterScanStatus =
  | 'MATCHED'
  | 'AMBIGUOUS_CONFIRMATION_REQUIRED'
  | 'UNABLE_TO_IDENTIFY';

export interface RankedCandidateSuggestion {
  politician: PoliticianProfile;
  score: number;
  match_basis: string;
}

const MAX_POSTER_TEXT_LENGTH = 2000;
const CONFIDENCE_MATCH_THRESHOLD = 72;
const AMBIGUITY_MARGIN_THRESHOLD = 10;

const COMMON_STOPWORDS = new Set([
  'vote',
  'for',
  'india',
  'indian',
  'party',
  'election',
  'campaign',
  'poster',
  'ward',
  'mla',
  'mp',
  'mlc',
  'shri',
  'smt',
  'dr',
  'hon',
  'honble',
  'minister',
  'chief',
  'prime',
  'sabha',
  'lok',
  'vidhan',
  'rajya',
  'parishad',
  'municipal',
  'corporation',
  'council',
  'the',
  'and',
  'of',
  'in',
  'to',
  'from'
]);

/**
 * Pure deterministic entity matcher over OCR or manually entered poster text.
 * SECURITY & INTEGRITY INVARIANTS:
 * 1. NEVER accepts or inspects an uploaded filename.
 * 2. NEVER returns an uncomputed fallback politician (e.g. SAMPLE_POLITICIANS[0]).
 * 3. Separates confident single matches from ambiguous collisions requiring user confirmation.
 */
export function matchPoliticianFromPosterText(
  rawText: string,
  partyHint = '',
  constituencyHint = ''
): {
  status: PosterScanStatus;
  confidenceScore: number;
  matchedPolitician: PoliticianProfile | null;
  suggestions: RankedCandidateSuggestion[];
  tokens: string[];
  notes: string;
} {
  const combined = `${rawText || ''} ${partyHint || ''} ${constituencyHint || ''}`.trim();
  const normCombined = combined
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u0D7F\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normCombined) {
    return {
      status: 'UNABLE_TO_IDENTIFY',
      confidenceScore: 0,
      matchedPolitician: null,
      suggestions: [],
      tokens: [],
      notes:
        'No readable candidate name, party, or constituency text was extracted. NetaLens never guesses an identity when text is missing.'
    };
  }

  const allTokens = normCombined
    .split(' ')
    .filter(t => t.length >= 2 && !COMMON_STOPWORDS.has(t));

  if (allTokens.length === 0) {
    return {
      status: 'UNABLE_TO_IDENTIFY',
      confidenceScore: 0,
      matchedPolitician: null,
      suggestions: [],
      tokens: [],
      notes:
        'Only generic campaign terms were detected without an identifiable candidate name or constituency.'
    };
  }

  const normPartyHint = partyHint.toLowerCase().trim();
  const normSeatHint = constituencyHint.toLowerCase().trim();

  const scored: RankedCandidateSuggestion[] = [];

  for (const pol of ALL_POLITICIANS) {
    if (pol.recordStatus === 'VACANT' || pol.recordStatus === 'PLACEHOLDER_UNVERIFIED') {
      continue;
    }

    const fullLower = pol.fullName.toLowerCase();
    const vernLower = (pol.vernacularName || '').toLowerCase();
    const nameTokens = fullLower
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length >= 2);
    const constLower = pol.constituencyName.toLowerCase();
    const partyAbbr = pol.partyAbbreviation.toLowerCase();
    const partyName = pol.partyName.toLowerCase();
    const districtLower = (pol.districtName || '').toLowerCase();
    const stateLower = (pol.stateName || '').toLowerCase();
    const cityLower = (pol.cityOrPlace || '').toLowerCase();

    let score = 0;
    const reasons: string[] = [];

    if (fullLower.length >= 5 && normCombined.includes(fullLower)) {
      score += 74;
      reasons.push('Exact full name match');
    } else if (vernLower.length >= 3 && vernLower !== fullLower && normCombined.includes(vernLower)) {
      score += 74;
      reasons.push('Exact native-script name match');
    } else {
      const matchedNameTokens = nameTokens.filter(nt =>
        allTokens.some(t => t === nt || (t.length >= 4 && nt.startsWith(t)))
      );
      if (matchedNameTokens.length >= 2) {
        const ratio = matchedNameTokens.length / Math.max(nameTokens.length, 1);
        score += Math.round(45 + ratio * 25);
        reasons.push(`Matched name tokens: ${matchedNameTokens.join(', ')}`);
      } else if (matchedNameTokens.length === 1 && matchedNameTokens[0].length >= 5) {
        // Single surname/token alone can NEVER auto-match (>=72) without strong corroboration
        score += 34;
        reasons.push(`Single name token: ${matchedNameTokens[0]}`);
      }
    }

    // Require at least some name evidence before adding geographic/party corroboration
    if (score === 0) continue;

    if (
      (constLower.length >= 4 && normCombined.includes(constLower)) ||
      (normSeatHint.length >= 3 && constLower.includes(normSeatHint))
    ) {
      score += 18;
      reasons.push(`Constituency corroboration (${pol.constituencyName})`);
    } else if (
      (districtLower.length >= 4 && normCombined.includes(districtLower)) ||
      (cityLower.length >= 4 && normCombined.includes(cityLower))
    ) {
      score += 11;
      reasons.push(`Location corroboration (${pol.districtName || pol.cityOrPlace})`);
    } else if (stateLower.length >= 4 && normCombined.includes(stateLower)) {
      score += 6;
      reasons.push(`State corroboration (${pol.stateName})`);
    }

    if (
      (partyAbbr.length >= 2 && allTokens.includes(partyAbbr)) ||
      (partyName.length >= 5 && normCombined.includes(partyName)) ||
      (normPartyHint.length >= 2 &&
        (partyAbbr === normPartyHint || partyName.includes(normPartyHint)))
    ) {
      score += 10;
      reasons.push(`Party corroboration (${pol.partyAbbreviation})`);
    }

    const cappedScore = Math.min(97, score);
    if (cappedScore >= 42) {
      scored.push({
        politician: pol,
        score: cappedScore,
        match_basis: reasons.join(' · ')
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const topSuggestions = scored.slice(0, 5);

  if (topSuggestions.length === 0) {
    return {
      status: 'UNABLE_TO_IDENTIFY',
      confidenceScore: 0,
      matchedPolitician: null,
      suggestions: [],
      tokens: allTokens.slice(0, 14),
      notes:
        'No indexed Indian representative matched the extracted text. Try entering the full candidate name plus constituency or state.'
    };
  }

  const best = topSuggestions[0];
  const second = topSuggestions[1];
  const isCloseCollision =
    Boolean(second) &&
    best.score - second.score < AMBIGUITY_MARGIN_THRESHOLD &&
    second.score >= 48;

  if (best.score >= CONFIDENCE_MATCH_THRESHOLD && !isCloseCollision) {
    return {
      status: 'MATCHED',
      confidenceScore: best.score,
      matchedPolitician: best.politician,
      suggestions: topSuggestions,
      tokens: allTokens.slice(0, 14),
      notes: `Matched via text extraction (${best.match_basis}). Verify identity against the linked official ECI / SEC source before relying on political facts.`
    };
  }

  if (best.score >= 45) {
    return {
      status: 'AMBIGUOUS_CONFIRMATION_REQUIRED',
      confidenceScore: best.score,
      matchedPolitician: null,
      suggestions: topSuggestions,
      tokens: allTokens.slice(0, 14),
      notes: isCloseCollision
        ? 'Multiple indexed representatives matched closely. Explicit user confirmation is required before displaying a political dossier.'
        : 'Partial text evidence did not meet the 72% auto-identification threshold. Review candidate suggestions below or supply full name and constituency.'
    };
  }

  return {
    status: 'UNABLE_TO_IDENTIFY',
    confidenceScore: best.score,
    matchedPolitician: null,
    suggestions: [],
    tokens: allTokens.slice(0, 14),
    notes:
      'Confidence was too low to suggest a reliable candidate match. NetaLens does not fabricate matches when identification fails.'
  };
}

export async function POST(request: NextRequest) {
  // 1. Sliding-window rate limiting (30 scans / minute per IP)
  const rl = checkRateLimit(request, 'scan-poster', 30, 60_000);
  if (!rl.allowed) {
    return apiError(
      'RATE_LIMIT_EXCEEDED',
      'Too many poster scan requests. Please wait before trying again.',
      429,
      { retry_after_seconds: rl.retryAfterSec },
      { 'Retry-After': String(rl.retryAfterSec || 60) }
    );
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let base64Image = '';
    let mimeType = '';
    let posterText = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file');
      const textField = formData.get('poster_text');

      if (typeof textField === 'string') {
        posterText = textField.trim().slice(0, MAX_POSTER_TEXT_LENGTH);
      }

      if (file && file instanceof File) {
        if (file.size > MAX_POSTER_UPLOAD_BYTES) {
          return apiError(
            'FILE_TOO_LARGE',
            `Uploaded image exceeds the ${Math.round(MAX_POSTER_UPLOAD_BYTES / (1024 * 1024))} MB limit.`,
            413
          );
        }
        const arrayBuf = await file.arrayBuffer();
        const bytes = new Uint8Array(arrayBuf);
        const validation = validatePosterImageUpload({
          fileName: file.name,
          mimeType: file.type,
          sizeBytes: file.size,
          bytes
        });
        if (!validation.valid) {
          const status =
            validation.code === 'FILE_TOO_LARGE'
              ? 413
              : validation.code === 'UNSUPPORTED_MEDIA_TYPE' ||
                  validation.code === 'UNSUPPORTED_FILE_EXTENSION'
                ? 415
                : 400;
          return apiError(validation.code || 'INVALID_UPLOAD', validation.reason || 'Invalid image upload.', status);
        }
        base64Image = Buffer.from(bytes).toString('base64');
        mimeType = validation.detectedFormat === 'png'
          ? 'image/png'
          : validation.detectedFormat === 'webp'
          ? 'image/webp'
          : 'image/jpeg';
      }
    } else if (contentType.includes('application/json')) {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') {
        return apiError('INVALID_JSON', 'Request body must be valid JSON.', 400);
      }
      if (typeof body.poster_text === 'string') {
        posterText = body.poster_text.trim().slice(0, MAX_POSTER_TEXT_LENGTH);
      }
      if (typeof body.image_base64 === 'string' && body.image_base64.trim()) {
        const cleanedB64 = body.image_base64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '').trim();
        const decoded = Buffer.from(cleanedB64, 'base64');
        const declaredMime = typeof body.mime_type === 'string' ? body.mime_type : 'image/jpeg';
        const extFromMime =
          declaredMime === 'image/png'
            ? '.png'
            : declaredMime === 'image/webp'
            ? '.webp'
            : '.jpg';
        const validation = validatePosterImageUpload({
          fileName: `upload${extFromMime}`,
          mimeType: declaredMime,
          sizeBytes: decoded.length,
          bytes: new Uint8Array(decoded)
        });
        if (!validation.valid) {
          const status =
            validation.code === 'FILE_TOO_LARGE'
              ? 413
              : validation.code === 'UNSUPPORTED_MEDIA_TYPE'
                ? 415
                : 400;
          return apiError(validation.code || 'INVALID_UPLOAD', validation.reason || 'Invalid base64 image.', status);
        }
        base64Image = cleanedB64;
        mimeType = declaredMime;
      }
    } else {
      return apiError(
        'UNSUPPORTED_CONTENT_TYPE',
        'Send multipart/form-data (file or poster_text) or application/json.',
        415
      );
    }

    if (!base64Image && !posterText) {
      return apiError(
        'MISSING_INPUT',
        'Provide either a validated JPEG/PNG/WebP poster image (file) or transcribed poster text (poster_text).',
        400
      );
    }

    // 2. If only poster_text was submitted (no image), resolve strictly via deterministic text matching
    if (!base64Image && posterText) {
      const resolved = matchPoliticianFromPosterText(posterText);
      return NextResponse.json({
        success: true,
        status: resolved.status,
        guardrail_passed: resolved.status === 'MATCHED',
        requires_user_confirmation: resolved.status === 'AMBIGUOUS_CONFIRMATION_REQUIRED',
        ocr_engine_status: 'MANUAL_TEXT_INPUT',
        confidence_score: resolved.confidenceScore,
        confidence_methodology:
          'Deterministic token overlap over user-submitted poster text (name, constituency, state, party). Filenames are never used.',
        extracted_ocr: {
          candidate_name: resolved.matchedPolitician?.fullName || null,
          party: resolved.matchedPolitician?.partyName || null,
          symbol: resolved.matchedPolitician?.partySymbolName || null,
          area: resolved.matchedPolitician?.constituencyName || null,
          slogans: [],
          tokens: resolved.tokens,
          raw_text: posterText
        },
        detected_candidate_name: resolved.matchedPolitician?.fullName || 'Unidentified',
        detected_party: resolved.matchedPolitician?.partyName || 'Unidentified',
        detected_symbol: resolved.matchedPolitician?.partySymbolName || 'Unidentified',
        detected_area: resolved.matchedPolitician?.constituencyName || 'Unidentified',
        extracted_slogans: [],
        ocr_tokens: resolved.tokens,
        visual_notes: resolved.notes,
        matched_politician: resolved.matchedPolitician,
        candidate_suggestions: resolved.suggestions.map(s => s.politician),
        ranked_suggestions: resolved.suggestions.map(s => ({
          slug: s.politician.slug,
          fullName: s.politician.fullName,
          partyAbbreviation: s.politician.partyAbbreviation,
          constituencyName: s.politician.constituencyName,
          stateName: s.politician.stateName,
          score: s.score,
          match_basis: s.match_basis
        })),
        separation_notice:
          'Text extraction is separate from verified public records. Always confirm the official ECI / SEC source links on the representative profile.'
      });
    }

    // 3. Image upload path: requires server-side vision OCR (GEMINI_API_KEY).
    // NEVER infer identity from file.name and NEVER fall back to a default politician!
    if (!process.env.GEMINI_API_KEY) {
      // If user also typed explicit poster_text alongside the image, match ONLY on poster_text (never filename)
      if (posterText) {
        const resolved = matchPoliticianFromPosterText(posterText);
        return NextResponse.json({
          success: true,
          status: resolved.status,
          guardrail_passed: resolved.status === 'MATCHED',
          requires_user_confirmation: resolved.status === 'AMBIGUOUS_CONFIRMATION_REQUIRED',
          ocr_engine_status: 'VISION_OCR_UNAVAILABLE_USED_MANUAL_TEXT',
          confidence_score: resolved.confidenceScore,
          extracted_ocr: {
            candidate_name: resolved.matchedPolitician?.fullName || null,
            party: resolved.matchedPolitician?.partyName || null,
            symbol: resolved.matchedPolitician?.partySymbolName || null,
            area: resolved.matchedPolitician?.constituencyName || null,
            slogans: [],
            tokens: resolved.tokens,
            raw_text: posterText
          },
          detected_candidate_name: resolved.matchedPolitician?.fullName || 'Unidentified',
          detected_party: resolved.matchedPolitician?.partyName || 'Unidentified',
          detected_symbol: resolved.matchedPolitician?.partySymbolName || 'Unidentified',
          detected_area: resolved.matchedPolitician?.constituencyName || 'Unidentified',
          extracted_slogans: [],
          ocr_tokens: resolved.tokens,
          visual_notes: `Image validated ephemerally (never stored), but server vision OCR is not configured. Resolved strictly from your manual poster text — ${resolved.notes}`,
          matched_politician: resolved.matchedPolitician,
          candidate_suggestions: resolved.suggestions.map(s => s.politician),
          ranked_suggestions: resolved.suggestions.map(s => ({
            slug: s.politician.slug,
            fullName: s.politician.fullName,
            partyAbbreviation: s.politician.partyAbbreviation,
            constituencyName: s.politician.constituencyName,
            stateName: s.politician.stateName,
            score: s.score,
            match_basis: s.match_basis
          })),
          separation_notice:
            'Image OCR is currently unavailable on this server; only explicitly supplied text was evaluated.'
        });
      }

      return NextResponse.json({
        success: true,
        status: 'UNABLE_TO_IDENTIFY' as PosterScanStatus,
        guardrail_passed: false,
        requires_user_confirmation: false,
        ocr_engine_status: 'VISION_OCR_NOT_CONFIGURED',
        confidence_score: 0,
        extracted_ocr: {
          candidate_name: null,
          party: null,
          symbol: null,
          area: null,
          slogans: [],
          tokens: [],
          raw_text: ''
        },
        detected_candidate_name: 'Unable to identify (OCR unavailable)',
        detected_party: 'Unknown',
        detected_symbol: 'Unknown',
        detected_area: 'Unknown',
        extracted_slogans: [],
        ocr_tokens: [],
        visual_notes:
          'Image binary format was validated ephemerally in memory, but server-side vision OCR is not configured in this environment. NetaLens never guesses a candidate from a filename or returns a default politician. Use "Match by Poster Text" to transcribe visible banner text.',
        matched_politician: null,
        candidate_suggestions: [],
        ranked_suggestions: [],
        separation_notice:
          'Zero identity assumptions made. Transcribe visible text from the poster to query the registry safely.'
      });
    }

    // 4. Live Vision OCR extraction (extracts ONLY visible text/party/constituency — does NOT assert verified ECI facts)
    const prompt = `You are an optical character recognition (OCR) extractor for Indian political campaign posters.
Extract ONLY what is visibly printed in the image. Do NOT guess or fabricate names that are not visibly present.
Return ONLY strict JSON with these keys:
{
  "visible_candidate_name": "exact printed candidate name if legible, else null",
  "visible_party": "exact printed party name or abbreviation if legible, else null",
  "visible_symbol": "visible party symbol if clearly recognizable, else null",
  "visible_area": "printed constituency, ward, city, or state if legible, else null",
  "extracted_slogans": ["up to 4 printed slogans or headings"],
  "ocr_tokens": ["up to 15 individual visible text tokens"],
  "ocr_legibility_score": 0 to 100 integer representing text legibility only (NOT identity certainty),
  "visual_notes": "1 concise neutral sentence describing what text/symbols were legible or why text was unreadable"
}`;

    let parsedOcr: {
      visible_candidate_name?: string | null;
      visible_party?: string | null;
      visible_symbol?: string | null;
      visible_area?: string | null;
      extracted_slogans?: string[];
      ocr_tokens?: string[];
      ocr_legibility_score?: number;
      visual_notes?: string;
    } | null = null;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: NETALENS_GEMINI_MODEL,
        contents: [
          {
            inlineData: {
              data: base64Image,
              mimeType
            }
          },
          prompt
        ],
        config: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      });

      const rawJson = (response.text || '').trim();
      const matchJson = rawJson.match(/\{[\s\S]*\}/);
      if (matchJson) {
        parsedOcr = JSON.parse(matchJson[0]);
      }
    } catch {
      return NextResponse.json({
        success: true,
        status: 'UNABLE_TO_IDENTIFY' as PosterScanStatus,
        guardrail_passed: false,
        requires_user_confirmation: false,
        ocr_engine_status: 'VISION_OCR_ERROR',
        confidence_score: 0,
        extracted_ocr: {
          candidate_name: null,
          party: null,
          symbol: null,
          area: null,
          slogans: [],
          tokens: [],
          raw_text: ''
        },
        detected_candidate_name: 'Unable to identify',
        detected_party: 'Unknown',
        detected_symbol: 'Unknown',
        detected_area: 'Unknown',
        extracted_slogans: [],
        ocr_tokens: [],
        visual_notes:
          'Vision OCR could not process this image cleanly. Try a clearer photo or enter visible text manually via "Match by Poster Text".',
        matched_politician: null,
        candidate_suggestions: [],
        ranked_suggestions: [],
        separation_notice:
          'OCR extraction failed; NetaLens did not guess or return a fallback representative.'
      });
    }

    const ocrName = parsedOcr?.visible_candidate_name || '';
    const ocrParty = parsedOcr?.visible_party || '';
    const ocrArea = parsedOcr?.visible_area || '';
    const ocrTokens = Array.isArray(parsedOcr?.ocr_tokens) ? parsedOcr.ocr_tokens.slice(0, 15) : [];
    const ocrSlogans = Array.isArray(parsedOcr?.extracted_slogans)
      ? parsedOcr.extracted_slogans.slice(0, 4)
      : [];

    // Combine ONLY visibly extracted OCR text (+ optional user posterText) — NEVER filename!
    const extractedCombined = [ocrName, ocrArea, ...ocrTokens, posterText]
      .filter(Boolean)
      .join(' ')
      .trim();

    const resolved = matchPoliticianFromPosterText(extractedCombined, ocrParty, ocrArea);
    const legibilityScore =
      typeof parsedOcr?.ocr_legibility_score === 'number'
        ? Math.min(100, Math.max(0, Math.round(parsedOcr.ocr_legibility_score)))
        : null;

    // Calibrate confidence conservatively against OCR legibility when available
    const calibratedConfidence =
      legibilityScore !== null && resolved.confidenceScore > 0
        ? Math.min(resolved.confidenceScore, Math.round(resolved.confidenceScore * 0.75 + legibilityScore * 0.25))
        : resolved.confidenceScore;

    const finalStatus: PosterScanStatus =
      resolved.status === 'MATCHED' && calibratedConfidence >= CONFIDENCE_MATCH_THRESHOLD
        ? 'MATCHED'
        : resolved.suggestions.length > 0 && calibratedConfidence >= 45
          ? 'AMBIGUOUS_CONFIRMATION_REQUIRED'
          : 'UNABLE_TO_IDENTIFY';

    const matchedPol =
      finalStatus === 'MATCHED' && resolved.matchedPolitician
        ? getPoliticianBySlug(resolved.matchedPolitician.slug) || resolved.matchedPolitician
        : null;

    return NextResponse.json({
      success: true,
      status: finalStatus,
      guardrail_passed: finalStatus === 'MATCHED',
      requires_user_confirmation: finalStatus === 'AMBIGUOUS_CONFIRMATION_REQUIRED',
      ocr_engine_status: 'VISION_OCR_COMPLETED',
      confidence_score: calibratedConfidence,
      ocr_legibility_score: legibilityScore,
      extracted_ocr: {
        candidate_name: ocrName || null,
        party: ocrParty || null,
        symbol: parsedOcr?.visible_symbol || null,
        area: ocrArea || null,
        slogans: ocrSlogans,
        tokens: ocrTokens,
        raw_text: extractedCombined
      },
      detected_candidate_name: ocrName || 'Not legible',
      detected_party: ocrParty || 'Not legible',
      detected_symbol: parsedOcr?.visible_symbol || 'Not detected',
      detected_area: ocrArea || 'Not legible',
      extracted_slogans: ocrSlogans,
      ocr_tokens: ocrTokens,
      visual_notes:
        parsedOcr?.visual_notes ||
        resolved.notes,
      matched_politician: matchedPol,
      candidate_suggestions: resolved.suggestions.map(s => s.politician),
      ranked_suggestions: resolved.suggestions.map(s => ({
        slug: s.politician.slug,
        fullName: s.politician.fullName,
        partyAbbreviation: s.politician.partyAbbreviation,
        constituencyName: s.politician.constituencyName,
        stateName: s.politician.stateName,
        score: s.score,
        match_basis: s.match_basis
      })),
      separation_notice:
        'OCR text extraction is strictly separated from verified political records. Always confirm the official ECI / SEC source links on the dossier.'
    });
  } catch {
    return apiError(
      'SCAN_INTERNAL_ERROR',
      'Unable to process poster scan request safely.',
      500
    );
  }
}
