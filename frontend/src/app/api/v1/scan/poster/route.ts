import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_POLITICIANS,
  DEEP_AUDITED_POLITICIANS,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { PoliticianProfile } from '@/types/politician';
import { getGeminiClient, NETALENS_GEMINI_MODEL } from '@/lib/gemini';

function matchPoliticianFromTokens(rawText: string) {
  const clean = rawText
    .toLowerCase()
    .replace(/\.(jpg|jpeg|png|webp|gif|pdf)$/i, ' ')
    .replace(/[_-]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean || clean.length < 2) return null;

  const stopWords = new Set([
    'img',
    'image',
    'photo',
    'poster',
    'banner',
    'campaign',
    'scan',
    'screenshot',
    'whatsapp',
    'px',
    'hd',
    'election',
    '2024',
    '2025',
    '2026',
    'india',
    'mp',
    'mla',
    'mlc',
    'ward',
    'shri',
    'smt',
    'dr',
    'ji',
    'vote',
    'for'
  ]);
  const tokens = clean.split(' ').filter(t => t.length >= 3 && !stopWords.has(t));
  if (tokens.length === 0) return null;

  const scored: { pol: PoliticianProfile; score: number; matched: string[] }[] = [];

  for (const pol of ALL_POLITICIANS) {
    const full = pol.fullName.toLowerCase();
    const consti = pol.constituencyName.toLowerCase();
    const party = pol.partyAbbreviation.toLowerCase();
    const state = (pol.stateName || '').toLowerCase();
    const slugWords = pol.slug.replace(/-/g, ' ');

    let score = 0;
    const matched: string[] = [];

    if (clean.includes(full) || full.includes(clean)) {
      score += 94;
      matched.push(pol.fullName);
    } else if (clean.includes(slugWords)) {
      score += 90;
      matched.push(pol.fullName);
    } else {
      const nameParts = full.split(/\s+/).filter(w => w.length >= 3);
      let nameHits = 0;
      for (const tok of tokens) {
        if (nameParts.some(np => np === tok || np.startsWith(tok))) {
          nameHits += 1;
          matched.push(tok);
        }
      }
      if (nameHits >= 2) {
        score += 82;
      } else if (nameHits === 1 && tokens.some(t => consti.includes(t) || state.includes(t))) {
        score += 78;
      } else if (nameHits === 1) {
        score += 48;
      }
    }

    if (tokens.some(t => consti.includes(t))) {
      score += 12;
      matched.push(pol.constituencyName);
    }
    if (tokens.some(t => party === t)) {
      score += 8;
      matched.push(pol.partyAbbreviation);
    }

    if (score >= 45) {
      scored.push({ pol, score: Math.min(97, score), matched: Array.from(new Set(matched)) });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    best: scored[0] || null,
    suggestions: scored.slice(0, 6).map(s => s.pol)
  };
}

function buildUnifiedScanResponse(args: {
  matchedPolitician: PoliticianProfile | null;
  confidenceScore: number;
  extractedText: string;
  detectedName?: string | null;
  detectedParty?: string | null;
  detectedArea?: string | null;
  ocrTokens: string[];
  reasoning: string;
  suggestions: PoliticianProfile[];
  model: string;
}) {
  const guardrailPassed = Boolean(args.matchedPolitician && args.confidenceScore >= 70);
  const pol = guardrailPassed ? args.matchedPolitician : null;

  return {
    success: true,
    status: guardrailPassed ? 'MATCH_FOUND' : 'GUARDRAIL_BLOCKED_LOW_CONFIDENCE',
    guardrail_passed: guardrailPassed,
    confidence_score: args.confidenceScore,
    extracted_text: args.extractedText,
    detected_candidate_name:
      pol?.fullName || args.detectedName || 'Unconfirmed (Below 70% Guardrail)',
    detected_party: pol?.partyAbbreviation || args.detectedParty || 'Not Identified',
    detected_symbol: pol?.partySymbolName || args.detectedParty || 'Pending Verification',
    detected_area:
      pol
        ? `${pol.constituencyName}, ${pol.stateName || 'India'}`
        : args.detectedArea || 'India',
    detected_state: pol?.stateName || args.detectedArea || 'India',
    ocr_tokens: args.ocrTokens,
    matched_tokens: args.ocrTokens,
    visual_notes: args.reasoning,
    vision_reasoning: args.reasoning,
    politician: pol,
    matched_politician: pol,
    candidate_suggestions:
      args.suggestions.length > 0 ? args.suggestions : DEEP_AUDITED_POLITICIANS.slice(0, 6),
    model: args.model
  };
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const posterText = ((formData.get('poster_text') as string | null) || '').trim();

    if (!file && !posterText) {
      return NextResponse.json(
        {
          success: false,
          error: 'No campaign poster image or poster text provided.'
        },
        { status: 400 }
      );
    }

    // Mode 1: Direct Poster Text / Slogan / Name resolution across ALL 7,276 representatives
    if (posterText && !file) {
      const res = matchPoliticianFromTokens(posterText);
      const best = res?.best || null;
      return NextResponse.json(
        buildUnifiedScanResponse({
          matchedPolitician: best?.pol || null,
          confidenceScore: best ? best.score : 32,
          extractedText: posterText,
          detectedName: best?.pol.fullName || null,
          detectedParty: best?.pol.partyAbbreviation || null,
          detectedArea: best ? `${best.pol.constituencyName}, ${best.pol.stateName}` : 'India',
          ocrTokens: best?.matched?.length ? best.matched : posterText.split(/\s+/).slice(0, 8),
          reasoning:
            best && best.score >= 70
              ? `Matched poster text against NetaLens All-India Registry (${ALL_POLITICIANS.length.toLocaleString('en-IN')} verified records): ${best.pol.fullName} (${best.pol.partyAbbreviation}, ${best.pol.constituencyName}, ${best.pol.stateName}).`
              : 'Submitted poster text did not cross the 70% strict entity resolution threshold. Include a fuller candidate name, party abbreviation, or constituency below.',
          suggestions: res?.suggestions || [],
          model: 'NetaLens Registry Entity Resolver (7,276 Verified Records)'
        })
      );
    }

    const mimeType = file!.type || 'image/jpeg';
    const fileName = file!.name || '';

    // Mode 2 Fallback when GEMINI_API_KEY is absent: inspect filename/text hints & enforce 70% guardrail cleanly
    if (!process.env.GEMINI_API_KEY) {
      const combinedHint = [posterText, fileName].filter(Boolean).join(' ');
      const res = matchPoliticianFromTokens(combinedHint);
      const best = res?.best || null;

      return NextResponse.json(
        buildUnifiedScanResponse({
          matchedPolitician: best?.pol || null,
          confidenceScore: best ? best.score : 38,
          extractedText:
            posterText ||
            `Image received (${fileName || 'poster upload'}, ${Math.max(1, Math.round(file!.size / 1024))} KB).`,
          detectedName: best?.pol.fullName || null,
          detectedParty: best?.pol.partyAbbreviation || null,
          detectedArea: best ? `${best.pol.constituencyName}, ${best.pol.stateName}` : 'India',
          ocrTokens: best?.matched?.length ? best.matched : [fileName || 'uploaded-poster'],
          reasoning:
            best && best.score >= 70
              ? `Matched uploaded campaign media against NetaLens All-India Registry: ${best.pol.fullName} (${best.pol.partyAbbreviation}, ${best.pol.constituencyName}).`
              : 'Live optical OCR requires GEMINI_API_KEY on the server, so NetaLens enforced the 70% Guardrail instead of guessing. Use the "Match by Poster Text" tab right above or confirm a verified leader below.',
          suggestions: res?.suggestions || [],
          model: 'NetaLens Guardrail Fallback (Local Registry)'
        })
      );
    }

    // Mode 3: Live Gemini Vision OCR + 7,276-record entity resolution
    const bytes = await file!.arrayBuffer();
    const base64Data = Buffer.from(bytes).toString('base64');

    const knownCandidatesIndex = DEEP_AUDITED_POLITICIANS.map(
      p => `${p.slug} | ${p.fullName} | ${p.partyAbbreviation} | ${p.constituencyName}, ${p.stateName}`
    ).join('\n');

    const prompt = `You are NetaLens Vision, an Indian electoral poster and banner OCR & civic entity resolver.
Analyze the uploaded campaign poster image and identify the Indian politician, party, constituency, and extracted text (English / Hindi / regional scripts transliterated).

Prominent Deep-Audited Registry Leaders (slug | Name | Party | Constituency, State):
${knownCandidatesIndex}

Return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "extracted_text": "Key text, slogans, names, constituency, and party visible on the poster",
  "detected_name": "Full name of the politician detected or null",
  "detected_party": "Party abbreviation or name detected or null",
  "detected_state": "Indian State or UT detected or null",
  "matched_slug": "Exact slug from the list above if clearly matched, otherwise null",
  "confidence_score": 0,
  "matched_tokens": ["token1", "token2"],
  "reasoning": "Brief factual justification of visual/text cues"
}`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: NETALENS_GEMINI_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType,
                  data: base64Data
                }
              }
            ]
          }
        ],
        config: {
          temperature: 0.1,
          responseMimeType: 'application/json'
        }
      });

      const rawText = response.text?.trim() || '{}';
      let parsed: {
        extracted_text?: string;
        detected_name?: string | null;
        detected_party?: string | null;
        detected_state?: string | null;
        matched_slug?: string | null;
        confidence_score?: number;
        matched_tokens?: string[];
        reasoning?: string;
      } = {};

      try {
        parsed = JSON.parse(rawText);
      } catch {
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (jsonMatch) parsed = JSON.parse(jsonMatch[0]);
      }

      let matchedPolitician = parsed.matched_slug
        ? getPoliticianBySlug(parsed.matched_slug) || null
        : null;
      let suggestions: PoliticianProfile[] = [];

      if (!matchedPolitician && (parsed.detected_name || parsed.extracted_text)) {
        const broad = matchPoliticianFromTokens(
          [
            parsed.detected_name || '',
            parsed.detected_party || '',
            parsed.detected_state || '',
            parsed.extracted_text || ''
          ].join(' ')
        );
        suggestions = broad?.suggestions || [];
        if (broad?.best && broad.best.score >= 70) {
          matchedPolitician = broad.best.pol;
        }
      }

      const confidenceScore =
        typeof parsed.confidence_score === 'number'
          ? Math.max(0, Math.min(100, Math.round(parsed.confidence_score)))
          : matchedPolitician
            ? 84
            : 35;

      return NextResponse.json(
        buildUnifiedScanResponse({
          matchedPolitician,
          confidenceScore,
          extractedText: parsed.extracted_text || 'Text extraction inconclusive.',
          detectedName: parsed.detected_name,
          detectedParty: parsed.detected_party,
          detectedArea: parsed.detected_state,
          ocrTokens: parsed.matched_tokens || [],
          reasoning: parsed.reasoning || 'Multimodal visual & OCR analysis completed.',
          suggestions: matchedPolitician ? [matchedPolitician, ...suggestions] : suggestions,
          model: NETALENS_GEMINI_MODEL
        })
      );
    } catch {
      const combinedHint = [posterText, fileName].filter(Boolean).join(' ');
      const res = matchPoliticianFromTokens(combinedHint);
      const best = res?.best || null;

      return NextResponse.json(
        buildUnifiedScanResponse({
          matchedPolitician: best?.pol || null,
          confidenceScore: best ? best.score : 36,
          extractedText: posterText || `Uploaded image (${fileName || 'poster'}).`,
          detectedName: best?.pol.fullName || null,
          detectedParty: best?.pol.partyAbbreviation || null,
          detectedArea: best ? `${best.pol.constituencyName}, ${best.pol.stateName}` : 'India',
          ocrTokens: best?.matched || [],
          reasoning:
            'Live vision OCR unavailable; 70% Guardrail applied. Use the "Match by Poster Text" tab or select a candidate below.',
          suggestions: res?.suggestions || [],
          model: 'NetaLens Guardrail Fallback'
        })
      );
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to scan poster image.';
    return NextResponse.json(
      {
        success: false,
        error: message
      },
      { status: 400 }
    );
  }
}
