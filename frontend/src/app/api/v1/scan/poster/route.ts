import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import { ALL_POLITICIANS } from '@/data/allIndiaRegistry';
import { getGeminiClient, NETALENS_GEMINI_MODEL } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') || formData.get('image');

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: 'Please upload a campaign poster image file (PNG, JPG, or WebP).' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: 'Image file exceeds the 10 MB limit.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const base64Data = Buffer.from(bytes).toString('base64');
    const mimeType = file.type || 'image/jpeg';

    const knownCandidatesIndex = ALL_POLITICIANS.map(
      p => `${p.slug}|${p.fullName}|${p.vernacularName}|${p.partyAbbreviation}|${p.constituencyName}|${p.stateName}`
    ).join('\n');

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: NETALENS_GEMINI_MODEL,
      contents: [
        {
          inlineData: {
            mimeType,
            data: base64Data
          }
        },
        {
          text:
            'Analyze this Indian political poster, hoarding, pamphlet, or public photo. ' +
            'Extract all visible Hindi/Marathi/Tamil/Bengali/Kannada/Telugu/English OCR tokens, candidate names, party names/symbols, constituency or city references, and slogans. ' +
            'Then match against the canonical Indian leaders index below ONLY if you are confident (>=70%). If the image is NOT a political poster or no known candidate appears clearly, set matched_slug to empty string and confidence_score below 50.\n\n' +
            'CANONICAL REGISTRY (slug|name|vernacular|party|constituency|state):\n' +
            knownCandidatesIndex
        }
      ],
      config: {
        systemInstruction:
          'You are the NetaLens Campaign Poster Vision & OCR Scanner. Be strictly factual and conservative on confidence scores. Never hallucinate a politician match if the image does not clearly show or name them.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detected_candidate_name: { type: Type.STRING },
            matched_slug: { type: Type.STRING },
            detected_party: { type: Type.STRING },
            detected_symbol: { type: Type.STRING },
            detected_area: { type: Type.STRING },
            confidence_score: {
              type: Type.NUMBER,
              description: 'Integer 0 to 100 indicating identification confidence'
            },
            extracted_slogans: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            ocr_tokens: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            visual_notes: { type: Type.STRING }
          },
          required: [
            'detected_candidate_name',
            'matched_slug',
            'detected_party',
            'detected_symbol',
            'detected_area',
            'confidence_score',
            'extracted_slogans',
            'ocr_tokens',
            'visual_notes'
          ]
        }
      }
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        { success: false, error: 'Vision model returned an empty response.' },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText);
    const confidence = Math.max(0, Math.min(100, Math.round(Number(parsed.confidence_score || 0))));

    // Resolve matched politician strictly from registry
    let matchedPolitician = parsed.matched_slug
      ? ALL_POLITICIANS.find(p => p.slug === parsed.matched_slug)
      : undefined;

    if (!matchedPolitician && parsed.detected_candidate_name) {
      const target = String(parsed.detected_candidate_name).toLowerCase();
      matchedPolitician = ALL_POLITICIANS.find(
        p =>
          p.fullName.toLowerCase().includes(target) ||
          target.includes(p.fullName.toLowerCase()) ||
          p.vernacularName.includes(parsed.detected_candidate_name)
      );
    }

    const passesGuardrail = Boolean(matchedPolitician && confidence >= 70);

    return NextResponse.json({
      success: true,
      guardrail_passed: passesGuardrail,
      confidence_score: confidence,
      detected_candidate_name: parsed.detected_candidate_name || 'Unidentified',
      detected_party: parsed.detected_party || 'Not Detected',
      detected_symbol: parsed.detected_symbol || 'Not Detected',
      detected_area: parsed.detected_area || 'Not Detected',
      extracted_slogans: Array.isArray(parsed.extracted_slogans) ? parsed.extracted_slogans : [],
      ocr_tokens: Array.isArray(parsed.ocr_tokens) ? parsed.ocr_tokens : [],
      visual_notes: parsed.visual_notes || '',
      matched_slug: passesGuardrail && matchedPolitician ? matchedPolitician.slug : null,
      matched_politician: passesGuardrail ? matchedPolitician : null,
      model_used: NETALENS_GEMINI_MODEL
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to analyze uploaded poster image.';
    const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}
