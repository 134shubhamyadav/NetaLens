import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import {
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  getAllIndiaStats,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { getGeminiClient, NETALENS_GEMINI_MODEL } from '@/lib/gemini';

function buildGroundedContext(body: {
  context_type?: string;
  target_slug?: string;
  section_code?: string;
  candidate1_slug?: string;
  candidate2_slug?: string;
  user_query?: string;
}): string {
  const stats = getAllIndiaStats();
  const blocks: string[] = [
    `Registry Scope: ${stats.totalPoliticians} verified elected representatives across all ${stats.totalStates} Indian States and ${stats.totalUTs} Union Territories (${stats.totalDistrictsAllIndia} districts, ${stats.totalConstituenciesIndexed} indexed constituencies, ${stats.totalParties} ECI-recognized parties).`
  ];

  if (body.target_slug) {
    const p = getPoliticianBySlug(body.target_slug);
    if (p) {
      blocks.push(
        `TARGET POLITICIAN RECORD:\n` +
          `Name: ${p.fullName} (${p.vernacularName})\n` +
          `Party: ${p.partyName} (${p.partyAbbreviation}), Symbol: ${p.partySymbolName}\n` +
          `Constituency: ${p.constituencyName} (${p.constituencyType}) | District: ${p.districtName || 'N/A'} | City/Place: ${p.cityOrPlace || 'N/A'} | State/UT: ${p.stateName || 'India'}\n` +
          `Designation: ${p.currentDesignation}\n` +
          `Affidavit Date: ${p.affidavitFilingDate} | Verification: ${p.profileVerificationStatus}\n` +
          `Education: ${p.education.degree.formattedDisplay} from ${p.education.institution.formattedDisplay} (${p.education.declaredYear.formattedDisplay})\n` +
          `Total Declared Assets: ${p.finances.totalAssets.formattedDisplay} | Self Movable: ${p.finances.movableAssetsSelf.formattedDisplay} | Self Immovable: ${p.finances.immovableAssetsSelf.formattedDisplay} | Liabilities Self: ${p.finances.totalLiabilitiesSelf.formattedDisplay}\n` +
          `Declared Legal Record: Total Cases: ${p.legal.totalCases.formattedDisplay}, Pending: ${p.legal.pendingCases.formattedDisplay}, Charges Framed: ${p.legal.chargesFramed.formattedDisplay}, Convictions: ${p.legal.convictions.formattedDisplay}\n` +
          `Legislative Record (${p.legislative?.chamberDisplayName || p.constituencyType}, ${p.legislative?.term || 'Current Term'}): Attendance: ${p.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}, Debates: ${p.legislative?.debatesCount.formattedDisplay || 'Not Indexed'}, Questions: ${p.legislative?.questionsAsked.formattedDisplay || 'Not Indexed'}, Bills: ${p.legislative?.privateMemberBills.formattedDisplay || 'Not Indexed'}. Notes: ${p.legislative?.notes || 'None'}`
      );
    }
  }

  if (body.candidate1_slug && body.candidate2_slug) {
    const p1 = getPoliticianBySlug(body.candidate1_slug);
    const p2 = getPoliticianBySlug(body.candidate2_slug);
    if (p1 && p2) {
      blocks.push(
        `SIDE-BY-SIDE COMPARISON:\n` +
          `Candidate 1: ${p1.fullName} (${p1.partyAbbreviation}, ${p1.constituencyName}, ${p1.stateName}) — Assets: ${p1.finances.totalAssets.formattedDisplay}, Liabilities: ${p1.finances.totalLiabilitiesSelf.formattedDisplay}, Cases: ${p1.legal.totalCases.value} (Convictions: ${p1.legal.convictions.value}), Attendance: ${p1.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}, Debates: ${p1.legislative?.debatesCount.formattedDisplay || 'Not Indexed'}, Questions: ${p1.legislative?.questionsAsked.formattedDisplay || 'Not Indexed'}.\n` +
          `Candidate 2: ${p2.fullName} (${p2.partyAbbreviation}, ${p2.constituencyName}, ${p2.stateName}) — Assets: ${p2.finances.totalAssets.formattedDisplay}, Liabilities: ${p2.finances.totalLiabilitiesSelf.formattedDisplay}, Cases: ${p2.legal.totalCases.value} (Convictions: ${p2.legal.convictions.value}), Attendance: ${p2.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}, Debates: ${p2.legislative?.debatesCount.formattedDisplay || 'Not Indexed'}, Questions: ${p2.legislative?.questionsAsked.formattedDisplay || 'Not Indexed'}.`
      );
    }
  }

  if (body.user_query) {
    const q = body.user_query.toLowerCase();
    // Match any mentioned politicians or states from the query so Gemini has exact grounded records
    const matchedPols = ALL_POLITICIANS.filter(
      p =>
        q.includes(p.fullName.toLowerCase()) ||
        q.includes(p.slug.replace(/-/g, ' ')) ||
        (p.fullName.split(' ').length > 1 &&
          q.includes(p.fullName.split(' ').slice(-1)[0].toLowerCase()) &&
          p.fullName.split(' ').slice(-1)[0].length > 4) ||
        q.includes(p.constituencyName.toLowerCase())
    ).slice(0, 5);

    if (matchedPols.length > 0) {
      blocks.push(
        'MATCHED REGISTRY POLITICIANS:\n' +
          matchedPols
            .map(
              p =>
                `- ${p.fullName} (${p.partyAbbreviation}, ${p.constituencyName}, ${p.districtName || ''}, ${p.stateName}): ${p.currentDesignation}. Assets: ${p.finances.totalAssets.formattedDisplay}; Cases: ${p.legal.totalCases.value} (${p.legal.convictions.value} convictions); Attendance: ${p.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}.`
            )
            .join('\n')
      );
    }

    const matchedStates = ALL_STATES_UTS.filter(
      s =>
        q.includes(s.name.toLowerCase()) ||
        q.includes(s.capital.toLowerCase()) ||
        s.districts.some(
          d =>
            q.includes(d.name.toLowerCase()) ||
            d.majorCitiesAndPlaces.some(place => place.length > 4 && q.includes(place.toLowerCase()))
        )
    ).slice(0, 3);

    if (matchedStates.length > 0) {
      blocks.push(
        'MATCHED INDIAN STATES / UTs:\n' +
          matchedStates
            .map(
              s =>
                `- ${s.name} (${s.type}, Capital: ${s.capital}, Region: ${s.region}): ${s.lokSabhaSeats} Lok Sabha seats, ${s.vidhanSabhaSeats} Vidhan Sabha seats, ${s.rajyaSabhaSeats} Rajya Sabha seats, ${s.totalDistricts} districts, Electorate: ${s.electorateEstimate}. Key districts: ${s.districts.map(d => d.name).join(', ')}.`
            )
            .join('\n')
      );
    }
  }

  return blocks.join('\n\n');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const contextType = String(body.context_type || 'GENERAL_QUERY');
    const groundedContext = buildGroundedContext(body);

    const userPrompt = [
      `Context Type: ${contextType}`,
      body.section_code ? `Statutory / Legal Section: ${body.section_code}` : null,
      body.user_query ? `Citizen Question: ${body.user_query}` : null,
      '',
      'GROUNDED PUBLIC REGISTRY DATA:',
      groundedContext
    ]
      .filter(Boolean)
      .join('\n');

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: NETALENS_GEMINI_MODEL,
      contents: userPrompt,
      config: {
        systemInstruction:
          'You are the NetaLens Civic Intelligence Explainer for India. ' +
          'Enforce the strict ZERO WINNER RULE: never endorse any politician or party, never rank candidates as better/worse, and never declare a winner. ' +
          'Clearly distinguish between pending criminal cases (unproven allegations), charges framed by a court, and actual judicial convictions. ' +
          'Explain why Union/State Ministers show "Not Tracked by Source" in PRS India attendance registers (ministers represent the executive and do not sign backbench attendance rolls or file private member bills). ' +
          'Base factual claims on the provided ECI Form 26 affidavits, Digital Sansad / PRS India parliamentary data, and Indian constitutional / IPC / BNS law. ' +
          'Keep explanations concise, clear, plain-English, and strictly non-partisan.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: {
              type: Type.STRING,
              description: 'Short factual neutral headline (max 14 words)'
            },
            explanation: {
              type: Type.STRING,
              description: 'Clear 2-4 sentence non-partisan civic explanation grounded in public records'
            },
            grounded_citations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 4 brief source citations (e.g. ECI Form 26 Sworn Affidavit, PRS India MP Track, Indian Penal Code / BNS)'
            },
            neutrality_disclaimer: {
              type: Type.STRING,
              description: 'One-sentence civic neutrality notice'
            }
          },
          required: ['headline', 'explanation', 'grounded_citations', 'neutrality_disclaimer']
        }
      }
    });

    const rawText = response.text;
    if (!rawText) {
      return NextResponse.json(
        { success: false, error: 'Gemini returned an empty response.' },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      success: true,
      headline: parsed.headline,
      explanation: parsed.explanation,
      grounded_citations: Array.isArray(parsed.grounded_citations)
        ? parsed.grounded_citations
        : ['ECI Form 26 Sworn Affidavit Registry', 'PRS Legislative Research'],
      neutrality_disclaimer:
        parsed.neutrality_disclaimer ||
        'Non-partisan public data summary. NetaLens enforces a Zero Winner rule and does not endorse any candidate or party.',
      model_used: NETALENS_GEMINI_MODEL
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI civic explanation.';
    const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
    return NextResponse.json({ success: false, error: message }, { status });
  }
}
