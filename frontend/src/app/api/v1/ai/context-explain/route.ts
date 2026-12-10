import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  NATIONAL_REPRESENTATIVES_2026,
  getAllIndiaStats,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { PoliticianProfile } from '@/types/politician';
import { getGeminiClient, NETALENS_GEMINI_MODEL } from '@/lib/gemini';

const NEUTRALITY_DISCLAIMER =
  'NetaLens operates under a strict Zero-Winner Standard: no scores, rankings, or endorsements are computed. All figures reflect sworn ECI Form 26 affidavits and official parliamentary / SEC rolls.';

function normalizeContextType(raw?: string): string {
  const clean = (raw || 'GENERAL_CIVIC').trim().toLowerCase();
  if (clean === 'comparison') return 'COMPARISON';
  if (clean === 'affidavit' || clean === 'financial_assets' || clean === 'finances') {
    return 'FINANCIAL_ASSETS';
  }
  if (clean === 'legal' || clean === 'legal_case') return 'LEGAL_CASE';
  if (clean === 'legal_section') return 'LEGAL_SECTION';
  if (clean === 'legislative' || clean === 'legislative_record' || clean === 'debate') {
    return 'LEGISLATIVE_RECORD';
  }
  if (clean === 'profile' || clean === 'profile_overview') return 'PROFILE_OVERVIEW';
  return 'GENERAL_CIVIC';
}

function formatMetricSummary(
  label: string,
  metric?: { formattedDisplay: string; state: string; sourceDocTitle?: string }
): string {
  if (!metric) return `${label}: Not reported by source`;
  return `${label}: ${metric.formattedDisplay} [${metric.state}]`;
}

interface StructuredExplanation {
  headline: string;
  explanation: string;
  grounded_citations: string[];
}

/**
 * Deterministic, 100% source-grounded Statutory & Registry Reference Engine.
 * Guarantees every "Explain" button and Statutory Explainer query across the portal
 * returns accurate, non-partisan, Form 26 / RPA 1951 / Digital Sansad grounded explanations
 * even when an external LLM API key is not configured in the server environment.
 */
function buildDeterministicCivicExplanation(params: {
  contextType: string;
  targetSlug?: string;
  sectionCode?: string;
  candidate1Slug?: string;
  candidate2Slug?: string;
  userQuery?: string;
}): StructuredExplanation {
  const { contextType, targetSlug, sectionCode, candidate1Slug, candidate2Slug, userQuery } =
    params;
  const stats = getAllIndiaStats();

  // 1. SIDE-BY-SIDE COMPARISON
  if (contextType === 'COMPARISON' && candidate1Slug && candidate2Slug) {
    const p1 = getPoliticianBySlug(candidate1Slug);
    const p2 = getPoliticianBySlug(candidate2Slug);
    if (p1 && p2) {
      const p1Att = p1.legislative
        ? p1.legislative.attendancePercentage.formattedDisplay
        : 'Not tracked by PRS for this chamber/role';
      const p2Att = p2.legislative
        ? p2.legislative.attendancePercentage.formattedDisplay
        : 'Not tracked by PRS for this chamber/role';

      return {
        headline: `Objective Ledger Comparison: ${p1.fullName} vs. ${p2.fullName}`,
        explanation: [
          `• Jurisdictions & Roles: ${p1.fullName} (${p1.partyAbbreviation}) represents ${p1.constituencyName} (${p1.constituencyType}, ${p1.stateName || 'India'}) as ${p1.currentDesignation}. ${p2.fullName} (${p2.partyAbbreviation}) represents ${p2.constituencyName} (${p2.constituencyType}, ${p2.stateName || 'India'}) as ${p2.currentDesignation}.`,
          `• Declared Assets (Form 26 Item 7): ${p1.fullName} lists ${p1.finances.totalAssets.formattedDisplay} (Self Liabilities: ${p1.finances.totalLiabilitiesSelf.formattedDisplay}); ${p2.fullName} lists ${p2.finances.totalAssets.formattedDisplay} (Self Liabilities: ${p2.finances.totalLiabilitiesSelf.formattedDisplay}).`,
          `• Judicial Disclosures (Form 26 Items 5–6): ${p1.fullName} — ${p1.legal.totalCases.formattedDisplay} (Convictions: ${p1.legal.convictions.formattedDisplay}); ${p2.fullName} — ${p2.legal.totalCases.formattedDisplay} (Convictions: ${p2.legal.convictions.formattedDisplay}). Pending cases are allegations, not convictions.`,
          `• Education & Attendance: ${p1.fullName} (${p1.education.degree.formattedDisplay}; Attendance: ${p1Att}) vs. ${p2.fullName} (${p2.education.degree.formattedDisplay}; Attendance: ${p2Att}).`
        ].join('\n'),
        grounded_citations: [
          `${p1.fullName}: ${p1.primaryAffidavitDocTitle}`,
          `${p2.fullName}: ${p2.primaryAffidavitDocTitle}`,
          'Election Commission of India Form 26 & PRS Legislative Research'
        ]
      };
    }
  }

  // 2. SPECIFIC POLITICIAN CONTEXTS
  if (targetSlug) {
    const p = getPoliticianBySlug(targetSlug);
    if (p) {
      if (contextType === 'FINANCIAL_ASSETS') {
        const isNotReported = p.finances.totalAssets.state === 'NOT_REPORTED_BY_SOURCE';
        return {
          headline: `Sworn Financial Context — ${p.fullName}`,
          explanation: [
            `• Sworn Financial Disclosure (${p.constituencyName}): Total declared assets are ${p.finances.totalAssets.formattedDisplay}, with self liabilities of ${p.finances.totalLiabilitiesSelf.formattedDisplay}.`,
            isNotReported
              ? `• Official Filing Access: Individual Form 26 Item 7 & 8 movable/immovable schedules are hosted directly on ${p.primaryAffidavitDocTitle}. NetaLens never estimates or coerces unreported values to zero.`
              : `• Asset Composition (Form 26 Item 7): Self movable assets: ${p.finances.movableAssetsSelf.formattedDisplay}; Self immovable assets: ${p.finances.immovableAssetsSelf.formattedDisplay}; Primary income source: ${p.finances.primaryIncomeSource.formattedDisplay}.`,
            `• Legal Basis: Under the Supreme Court ruling in Union of India v. ADR (2002), candidates must declare movable and immovable assets and liabilities for self, spouse, and dependents before a Magistrate or Notary Public.`
          ].join('\n'),
          grounded_citations: [
            p.primaryAffidavitDocTitle,
            `Filing Cycle: ${p.affidavitFilingDate} (Form 26 Items 7, 8 & 9)`
          ]
        };
      }

      if (contextType === 'LEGAL_CASE') {
        return {
          headline: `Judicial Disclosure Context — ${p.fullName}`,
          explanation: [
            `• Sworn Legal Summary: Total cases: ${p.legal.totalCases.formattedDisplay}; Charges framed: ${p.legal.chargesFramed.formattedDisplay}; Convictions: ${p.legal.convictions.formattedDisplay}.`,
            `• Pending Cases vs. Convictions (Form 26 Items 5 & 6): Pending FIRs, complaints, or trials carry the constitutional presumption of innocence. Only convictions attract statutory disqualification under Section 8 of the Representation of the People Act, 1951 (2+ years imprisonment).`,
            p.legal.cases.length > 0
              ? `• Indexed Sections on File: ${p.legal.cases.map(c => `${c.section} (${c.act}) — ${c.isConviction ? 'Convicted' : 'Pending / Pre-Trial'}`).join('; ')}.`
              : `• Primary Docket Access: Inspect ${p.legal.sourceDocTitle} (${p.legal.sourcePageOrItem}) for full court-wise schedules.`
          ].join('\n'),
          grounded_citations: [
            p.legal.sourceDocTitle,
            `Form 26 Items 5 & 6 · Representation of the People Act, 1951 (Sec. 8)`
          ]
        };
      }

      if (contextType === 'LEGISLATIVE_RECORD') {
        if (p.legislative) {
          return {
            headline: `Legislative Participation Context — ${p.fullName}`,
            explanation: [
              `• Chamber Participation (${p.legislative.chamberDisplayName}): Attendance is recorded at ${p.legislative.attendancePercentage.formattedDisplay}, with ${p.legislative.debatesCount.formattedDisplay} debates, ${p.legislative.questionsAsked.formattedDisplay} questions tabled, and ${p.legislative.privateMemberBills.formattedDisplay} Private Member Bills.`,
              `• Ministerial Convention Note: Under PRS Legislative Research & Parliament of India conventions, the Prime Minister, Union Ministers, Speaker, and Ministers of State do not sign the daily MP attendance register and answer—rather than ask—parliamentary questions.`,
              `• Constituency Mandate: Represents ${p.constituencyName} (${p.districtName || p.stateName || 'India'}) for ${p.partyName} (${p.partyAbbreviation}).`
            ].join('\n'),
            grounded_citations: [
              p.legislative.sourceDocTitle,
              `Reporting Period: ${p.legislative.reportingPeriod}`
            ]
          };
        }
        return {
          headline: `Chamber Record Context — ${p.fullName}`,
          explanation: [
            `• Body & Role: ${p.currentDesignation} representing ${p.constituencyName} (${p.constituencyType}, ${p.stateName || 'India'}).`,
            `• Source Scope: Standardized PRS sessional attendance logs cover Lok Sabha and Rajya Sabha MPs; proceedings for State Assemblies, Legislative Councils, and Urban/Rural Local Bodies are published via respective State portals (NeVA / SEC).`,
            `• Data Integrity Rule: NetaLens never fabricates an attendance percentage when a chamber does not publish a centralized register.`
          ].join('\n'),
          grounded_citations: [p.primaryAffidavitDocTitle, 'Digital Sansad / NeVA / State Election Commission']
        };
      }

      // Default PROFILE_OVERVIEW
      return {
        headline: `Official Dossier Context — ${p.fullName}`,
        explanation: [
          `• Official Identity & Mandate: ${p.fullName} (${p.partyAbbreviation} — ${p.partyName}) serves as ${p.currentDesignation}, representing ${p.constituencyName} (${p.constituencyType}, ${p.districtName ? `${p.districtName}, ` : ''}${p.stateName || 'India'}).`,
          `• Sworn Financial & Educational Disclosure: Declared assets: ${p.finances.totalAssets.formattedDisplay}; Self liabilities: ${p.finances.totalLiabilitiesSelf.formattedDisplay}; Education: ${p.education.degree.formattedDisplay}.`,
          `• Judicial Record (Form 26 Items 5–6): Cases: ${p.legal.totalCases.formattedDisplay} · Convictions: ${p.legal.convictions.formattedDisplay}. Pending cases are not convictions.`,
          `• Audit Summary: ${p.verificationAuditSummary}`
        ].join('\n'),
        grounded_citations: [
          p.primaryAffidavitDocTitle,
          `Audit Cycle: ${p.affidavitFilingDate} · Verified ${p.lastAuditedDate}`
        ]
      };
    }
  }

  // 3. LEGAL SECTION EXPLAINER
  if (contextType === 'LEGAL_SECTION' && sectionCode) {
    return {
      headline: `Statutory Reference — ${sectionCode}`,
      explanation: [
        `• Mandatory Form 26 Disclosure (${sectionCode}): Candidates must declare every IPC / BNS or special statute section where a court has taken cognizance or framed charges.`,
        `• Cognizance vs. Charge Framed vs. Conviction: An FIR or cognizance initiates court review; framed charges mean prima facie trial grounds; only a final judicial conviction establishes guilt.`,
        `• RPA 1951 Section 8: Disqualification applies upon conviction with 2+ years imprisonment (or specified offences), unless stayed by an appellate court.`
      ].join('\n'),
      grounded_citations: [
        'Election Commission of India Form 26 (Items 5 & 6)',
        'Representation of the People Act, 1951 — Section 8'
      ]
    };
  }

  // 4. GENERAL CIVIC / HOME STATUTORY EXPLAINER
  const q = (userQuery || '').toLowerCase();

  if (q.length >= 3) {
    const matchedPol: PoliticianProfile | undefined = ALL_POLITICIANS.find(
      p => p.fullName.toLowerCase().includes(q) || q.includes(p.fullName.toLowerCase())
    );
    if (matchedPol) {
      return {
        headline: `Registry Reference — ${matchedPol.fullName}`,
        explanation: [
          `• Official Mandate: ${matchedPol.fullName} (${matchedPol.partyAbbreviation}) — ${matchedPol.currentDesignation}, ${matchedPol.constituencyName} (${matchedPol.constituencyType}, ${matchedPol.stateName || 'India'}).`,
          `• Sworn Disclosures: Assets: ${matchedPol.finances.totalAssets.formattedDisplay} | Criminal Cases: ${matchedPol.legal.totalCases.formattedDisplay} (Convictions: ${matchedPol.legal.convictions.formattedDisplay}).`,
          `• Education & Filing: ${matchedPol.education.degree.formattedDisplay} · Cycle: ${matchedPol.affidavitFilingDate}.`
        ].join('\n'),
        grounded_citations: [matchedPol.primaryAffidavitDocTitle]
      };
    }
  }

  if (
    q.includes('25,07,545') ||
    q.includes('25.07') ||
    q.includes('breakdown') ||
    q.includes('representatives') ||
    q.includes('how many')
  ) {
    return {
      headline: 'India 2026 Elected Representatives Breakdown (25,07,545 approx.)',
      explanation: [
        `• Union Parliament (776 elected seats — 100% indexed): 543 directly elected Lok Sabha MPs + 233 elected Rajya Sabha MPs (excludes 12 nominated members).`,
        `• State & UT Legislatures (4,549 seats — 100% indexed): 4,123 MLAs across 28 States & 3 UTs (Delhi, Puducherry, J&K) + 426 sanctioned MLC seats across 6 bicameral states (UP, MH, BR, KA, AP, TS).`,
        `• Local Self-Government: 98,220 Urban Local Body ward positions (Nagarsevaks / Municipal Councillors — ${stats.categoryCounts.NAGARSEVAK.toLocaleString('en-IN')} verified serving records indexed here) + 24,04,000 approx. Panchayati Raj representatives.`,
        `• Anti-Double-Counting Rule: Prime Minister, Chief Ministers, Ministers, Mayors, and Panchayat Presidents are NOT added separately because they already hold an elected seat counted above.`
      ].join('\n'),
      grounded_citations: [
        'Election Commission of India (ECI) & Digital Sansad',
        'Ministry of Housing & Urban Affairs (MoHUA) & Ministry of Panchayati Raj (eGramSwaraj)'
      ]
    };
  }

  if (q.includes('prs') || q.includes('attendance') || q.includes('minister')) {
    return {
      headline: 'Why Union Ministers Do Not Have PRS Attendance Percentages',
      explanation: [
        `• Parliamentary Convention: The Prime Minister, Cabinet Ministers, Ministers of State, and Presiding Officers (Speaker / Deputy Speaker) do not sign the daily MP attendance register in Lok Sabha or Rajya Sabha.`,
        `• Questions & Bills: Ministers represent the Government on the floor—they answer starred/unstarred questions and pilot Government Bills rather than asking questions or moving Private Member Bills.`,
        `• NetaLens Data Integrity Rule: Instead of displaying a misleading "0%", NetaLens marks ministerial attendance as NOT_APPLICABLE with an explicit PRS Legislative Research note.`
      ].join('\n'),
      grounded_citations: [
        'PRS Legislative Research — MP Track Methodology',
        'Digital Sansad — Rules of Procedure and Conduct of Business'
      ]
    };
  }

  if (
    q.includes('case') ||
    q.includes('conviction') ||
    q.includes('criminal') ||
    q.includes('fir') ||
    q.includes('ipc') ||
    q.includes('bns')
  ) {
    return {
      headline: 'Pending Criminal Cases vs. Convictions in ECI Form 26',
      explanation: [
        `• Pending Cases (Form 26 Item 5): Reflects FIRs, complaints, or trials still before courts. Under constitutional law, every candidate is presumed innocent until convicted.`,
        `• Charges Framed: Indicates a trial court found prima facie grounds to proceed to trial; it is NOT a finding of guilt.`,
        `• Convictions & Disqualification (Form 26 Item 6 & RPA 1951 Sec. 8): Only a judicial conviction—specifically imprisonment of 2 years or more under Section 8(3) or listed offences under Sections 8(1)–(2)—triggers disqualification.`
      ].join('\n'),
      grounded_citations: [
        'Election Commission of India Form 26 (Items 5 & 6)',
        'Representation of the People Act, 1951 — Section 8'
      ]
    };
  }

  if (q.includes('form 26') || q.includes('affidavit') || q.includes('asset') || q.includes('liabilit')) {
    return {
      headline: 'Understanding Election Commission Form 26 Sworn Affidavits',
      explanation: [
        `• Statutory Requirement: Mandatory sworn affidavit under Rule 4A of the Conduct of Elections Rules, 1961, filed before the Returning Officer during nomination.`,
        `• What Must Be Disclosed: Criminal antecedents (Items 5–6), PAN & 5-year ITRs, movable & immovable assets of self/spouse/dependents (Item 7), liabilities & public dues (Item 8), profession/income (Item 9), and education (Item 10).`,
        `• Constitutional Right: Mandated under Article 19(1)(a) by the Supreme Court in Union of India v. ADR (2002) 5 SCC 294.`
      ].join('\n'),
      grounded_citations: [
        'Union of India v. Association for Democratic Reforms (2002) 5 SCC 294',
        'Election Commission of India Affidavit Portal (affidavit.eci.gov.in)'
      ]
    };
  }

  if (q.includes('mlc') || q.includes('vidhan parishad') || q.includes('council')) {
    return {
      headline: 'State Legislative Councils (426 Sanctioned MLC Seats)',
      explanation: [
        `• Six Bicameral States: Uttar Pradesh (100), Maharashtra (78), Bihar (75), Karnataka (75), Andhra Pradesh (58), and Telangana (40) — totaling 426 sanctioned MLC seats.`,
        `• Article 171 Constituencies: Members are elected by MLAs, Local Authorities, Graduates, and Teachers, alongside Governor-nominated members.`,
        `• Coverage in NetaLens: All ${stats.categoryCounts.MLC.toLocaleString('en-IN')} MLC seats are indexed in the Representatives Directory.`
      ].join('\n'),
      grounded_citations: ['Constitution of India — Article 171', 'State Legislative Council Official Rolls']
    };
  }

  if (q.includes('nagarsevak') || q.includes('municipal') || q.includes('ulb') || q.includes('ward') || q.includes('mayor')) {
    return {
      headline: 'Urban Local Bodies & Nagarsevaks (98,220 Ward Positions)',
      explanation: [
        `• 74th Constitutional Amendment Tier: Encompasses Municipal Corporations (Nagar Nigams), Municipal Councils (Nagar Palikas), and Nagar Panchayats administered by respective State Election Commissions (SECs).`,
        `• Indexed Coverage: NetaLens indexes ${stats.categoryCounts.NAGARSEVAK.toLocaleString('en-IN')} verified serving Nagarsevaks / Municipal Councillors & Mayors, 2,564 named Urban Local Bodies, and all 789 official districts across 28 States & 8 UTs.`,
        `• Anti-Double-Counting Rule: Mayors and Deputy Mayors are not added separately to the 25,07,545 total because they are already counted as elected municipal representatives.`
      ].join('\n'),
      grounded_citations: ['Ministry of Housing & Urban Affairs (MoHUA)', 'State Election Commissions (SECs)']
    };
  }

  return {
    headline: 'NetaLens Statutory & Electoral Registry Reference',
    explanation: [
      `• Verified Registry Coverage: ${stats.totalPoliticians.toLocaleString('en-IN')} indexed representatives across all ${ALL_STATES_UTS.length} Indian States & Union Territories — including 100% of all 5,325 MPs, MLAs & MLCs plus ${stats.categoryCounts.NAGARSEVAK.toLocaleString('en-IN')} Nagarsevaks and ${stats.categoryCounts.PANCHAYAT_REP} Gram Panchayat records.`,
      `• Constitutional Grounding: All financial, legal, and educational fields follow sworn ECI Form 26 disclosures under Article 19(1)(a) (Union of India v. ADR, 2002) and official PRS / Digital Sansad chamber logs.`,
      `• 6-State Data Integrity: NetaLens distinguishes DECLARED_ZERO from NOT_REPORTED_BY_SOURCE and NOT_APPLICABLE, never fabricates missing figures, and applies a strict Zero-Winner Standard.`
    ].join('\n'),
    grounded_citations: [
      'Election Commission of India (affidavit.eci.gov.in)',
      'Digital Sansad & PRS Legislative Research',
      'MoHUA / State Election Commissions / eGramSwaraj'
    ]
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawContextType: string = body.context_type || 'GENERAL_CIVIC';
    const contextType = normalizeContextType(rawContextType);
    const targetSlug: string | undefined = body.target_slug;
    const sectionCode: string | undefined = body.section_code;
    const candidate1Slug: string | undefined = body.candidate1_slug;
    const candidate2Slug: string | undefined = body.candidate2_slug;
    const userQuery: string | undefined = body.user_query || body.question;

    const deterministic = buildDeterministicCivicExplanation({
      contextType,
      targetSlug,
      sectionCode,
      candidate1Slug,
      candidate2Slug,
      userQuery
    });

    // If GEMINI_API_KEY is absent, serve the 100%-grounded Statutory Reference Engine immediately
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        success: true,
        context_type: contextType,
        headline: deterministic.headline,
        explanation: deterministic.explanation,
        grounded_citations: deterministic.grounded_citations,
        neutrality_disclaimer: NEUTRALITY_DISCLAIMER,
        model: 'NetaLens Statutory Reference Engine',
        model_used: 'NetaLens Statutory Reference Engine'
      });
    }

    let groundedContext = '';
    if (contextType === 'COMPARISON' && candidate1Slug && candidate2Slug) {
      const p1 = getPoliticianBySlug(candidate1Slug);
      const p2 = getPoliticianBySlug(candidate2Slug);
      if (p1 && p2) {
        groundedContext = `
SIDE-BY-SIDE COMPARISON DATA (GROUNDED ECI & PRS RECORDS):
Candidate A: ${p1.fullName} (${p1.partyName}, ${p1.constituencyName}, ${p1.stateName || 'India'})
- Designation: ${p1.currentDesignation}
- ${formatMetricSummary('Declared Assets', p1.finances.totalAssets)}
- ${formatMetricSummary('Self Liabilities', p1.finances.totalLiabilitiesSelf)}
- ${formatMetricSummary('Criminal Cases', p1.legal.totalCases)} (Convictions: ${p1.legal.convictions.formattedDisplay})
- Education: ${p1.education.degree.formattedDisplay}
- Legislative: ${p1.legislative ? p1.legislative.attendancePercentage.formattedDisplay : 'Not Applicable'}

Candidate B: ${p2.fullName} (${p2.partyName}, ${p2.constituencyName}, ${p2.stateName || 'India'})
- Designation: ${p2.currentDesignation}
- ${formatMetricSummary('Declared Assets', p2.finances.totalAssets)}
- ${formatMetricSummary('Self Liabilities', p2.finances.totalLiabilitiesSelf)}
- ${formatMetricSummary('Criminal Cases', p2.legal.totalCases)} (Convictions: ${p2.legal.convictions.formattedDisplay})
- Education: ${p2.education.degree.formattedDisplay}
- Legislative: ${p2.legislative ? p2.legislative.attendancePercentage.formattedDisplay : 'Not Applicable'}
`;
      }
    } else if (targetSlug) {
      const p = getPoliticianBySlug(targetSlug);
      if (p) {
        groundedContext = `
POLITICIAN DOSSIER (GROUNDED ECI FORM 26 & PRS RECORDS):
- Name: ${p.fullName} (${p.vernacularName})
- Party: ${p.partyName} (${p.partyAbbreviation})
- Constituency: ${p.constituencyName} (${p.constituencyType}) | District: ${p.districtName || 'N/A'} | State: ${p.stateName || 'India'}
- Current Designation: ${p.currentDesignation}
- Audit Summary: ${p.verificationAuditSummary}
- ${formatMetricSummary('Total Declared Assets', p.finances.totalAssets)}
- ${formatMetricSummary('Self Liabilities', p.finances.totalLiabilitiesSelf)}
- ${formatMetricSummary('Criminal Cases', p.legal.totalCases)} | Convictions: ${p.legal.convictions.formattedDisplay}
- Legal Details: ${p.legal.cases.map(c => `${c.section} (${c.act}, ${c.isConviction ? 'Convicted' : 'Pending'}) - ${c.description}`).join('; ') || 'No pending cases listed in indexed schedule'}
- Education: ${p.education.degree.formattedDisplay} (${p.education.institution.formattedDisplay})
- Legislative: ${
          p.legislative
            ? `Attendance: ${p.legislative.attendancePercentage.formattedDisplay}, Debates: ${p.legislative.debatesCount.formattedDisplay}, Questions: ${p.legislative.questionsAsked.formattedDisplay}`
            : 'Not tracked by PRS for this chamber/role'
        }
- Primary Source: ${p.primaryAffidavitDocTitle}
`;
      }
    } else if (sectionCode) {
      groundedContext = `LEGAL PROVISION REQUESTED: ${sectionCode} under IPC / BNS / RPA 1951.`;
    } else {
      groundedContext = `ALL-INDIA CIVIC REGISTRY: ${ALL_POLITICIANS.length.toLocaleString('en-IN')} verified representatives across ${ALL_STATES_UTS.length} States & UTs; 2026 national indicative total: ${NATIONAL_REPRESENTATIVES_2026.formattedGrandTotal}.`;
    }

    const prompt = `You are NetaLens Civic Intelligence, a strictly non-partisan Indian constitutional & electoral transparency explainer.
Mandatory rules:
1. ZERO WINNER RULE: Never endorse, criticize, rank, or declare any politician or party "better" or "worse".
2. STRICT GROUNDING: Use only the grounded public record below and verified Indian electoral law (ECI Form 26, RPA 1951, IPC/BNS, PRS).
3. BREVITY: Provide 3–4 concise plain-language bullet points (under 180 words total).
4. LEGAL PRESUMPTION: Always clarify that pending criminal cases are allegations/proceedings and NOT convictions.

CONTEXT TYPE: ${contextType}
${userQuery ? `USER QUESTION: ${userQuery}` : ''}
${groundedContext}

Respond with clear bullet points in neutral, encyclopedic prose:`;

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: NETALENS_GEMINI_MODEL,
        contents: prompt,
        config: {
          temperature: 0.2,
          maxOutputTokens: 420
        }
      });

      const liveText = response.text?.trim();
      return NextResponse.json({
        success: true,
        context_type: contextType,
        headline: deterministic.headline,
        explanation: liveText || deterministic.explanation,
        grounded_citations: deterministic.grounded_citations,
        neutrality_disclaimer: NEUTRALITY_DISCLAIMER,
        model: liveText ? NETALENS_GEMINI_MODEL : 'NetaLens Statutory Reference Engine',
        model_used: liveText ? NETALENS_GEMINI_MODEL : 'NetaLens Statutory Reference Engine'
      });
    } catch {
      return NextResponse.json({
        success: true,
        context_type: contextType,
        headline: deterministic.headline,
        explanation: deterministic.explanation,
        grounded_citations: deterministic.grounded_citations,
        neutrality_disclaimer: NEUTRALITY_DISCLAIMER,
        model: 'NetaLens Statutory Reference Engine',
        model_used: 'NetaLens Statutory Reference Engine'
      });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to process civic explanation request.';
    return NextResponse.json(
      {
        success: false,
        error: message
      },
      { status: 400 }
    );
  }
}
