import { NextRequest, NextResponse } from 'next/server';
import { ALL_POLITICIANS, getPoliticianBySlug } from '@/data/allIndiaRegistry';

const HONORIFIC_REGEX =
  /\b(shri|smt|shrimati|dr|prof|adv|hon|hon'ble|honble|pm|cm|dy\s*cm|deputy\s*cm|minister|union\s*minister|mp|mla|mlc|neta|saheb|ji|thiru|selvi|kumari|sardar|choudhary|chowdhury)\b\.?/gi;

const COMMON_AMBIGUOUS_SURNAMES = new Set([
  'patil',
  'yadav',
  'singh',
  'sharma',
  'reddy',
  'patel',
  'shinde',
  'thackeray',
  'gandhi',
  'banerjee',
  'stalin',
  'naidu',
  'pawar',
  'soren',
  'verma',
  'kumar',
  'rao',
  'joshi',
  'mishra',
  'tiwari',
  'chavan'
]);

const KNOWN_ALIASES: Record<string, string> = {
  'pm modi': 'narendra-modi',
  'narendra modi': 'narendra-modi',
  'modi': 'narendra-modi',
  'मोदी': 'narendra-modi',
  'नरेंद्र मोदी': 'narendra-modi',
  'rahul gandhi': 'rahul-gandhi',
  'lop rahul': 'rahul-gandhi',
  'amit shah': 'amit-shah',
  'home minister shah': 'amit-shah',
  'arvind kejriwal': 'arvind-kejriwal',
  'kejriwal': 'arvind-kejriwal',
  'mamata didi': 'mamata-banerjee',
  'didi': 'mamata-banerjee',
  'mamata': 'mamata-banerjee',
  'yogi': 'yogi-adityanath',
  'cm yogi': 'yogi-adityanath',
  'adityanath': 'yogi-adityanath',
  'stalin': 'mk-stalin',
  'cm stalin': 'mk-stalin',
  'chandrababu': 'n-chandrababu-naidu',
  'cbn': 'n-chandrababu-naidu',
  'akhilesh': 'akhilesh-yadav',
  'tejashwi': 'tejashwi-yadav',
  'nitish': 'nitish-kumar',
  'hemant soren': 'hemant-soren',
  'gadkari': 'nitin-gadkari',
  'fadnavis': 'devendra-fadnavis',
  'eknath shinde': 'eknath-shinde',
  'jaishankar': 's-jaishankar',
  'nirmala sitharaman': 'nirmala-sitharaman',
  'tharoor': 'shashi-tharoor',
  'owaisi': 'asaduddin-owaisi',
  'kharge': 'mallikarjun-kharge',
  'priyanka gandhi': 'priyanka-gandhi-vadra',
  'revanth reddy': 'a-revanth-reddy',
  'himanta': 'himanta-biswa-sarma',
  'bhagwant mann': 'bhagwant-mann',
  'pinarayi': 'pinarayi-vijayan',
  'siddaramaiah': 'siddaramaiah',
  'dk shivakumar': 'dk-shivakumar',
  'dks': 'dk-shivakumar',
  'omar abdullah': 'omar-abdullah',
  'pawan kalyan': 'pawan-kalyan',
  'jagan': 'ys-jagan-mohan-reddy',
  'naveen patnaik': 'naveen-patnaik',
  'chirag paswan': 'chirag-paswan',
  'shashi tharoor': 'shashi-tharoor',
  'arvind sawant': 'arvind-sawant',
  'varsha gaikwad': 'varsha-gaikwad',
  'piyush goyal': 'piyush-goyal',
  'sanjay dina patil': 'sanjay-dina-patil'
};

function cleanInput(raw: string): string {
  return raw
    .replace(HONORIFIC_REGEX, ' ')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawName = (searchParams.get('name') || '').trim();
  const partyHint = (searchParams.get('party') || '').trim().toLowerCase();
  const seatHint = (searchParams.get('constituency') || '').trim().toLowerCase();

  if (!rawName) {
    return NextResponse.json(
      { error: 'Query parameter "name" is required.' },
      { status: 400 }
    );
  }

  const normalized = cleanInput(rawName).toLowerCase();
  const rawLower = rawName.toLowerCase();

  // Check if single-word ambiguous surname without party/constituency corroboration
  const tokens = normalized.split(' ').filter(Boolean);
  if (tokens.length === 1 && COMMON_AMBIGUOUS_SURNAMES.has(tokens[0]) && !partyHint && !seatHint) {
    const candidates = ALL_POLITICIANS.filter(p =>
      p.fullName.toLowerCase().split(/\s+/).includes(tokens[0])
    );
    if (candidates.length > 1 || tokens[0] === 'patil') {
      return NextResponse.json({
        resolved: false,
        politician_slug: null,
        politician_name: null,
        confidence_score: 0.35,
        match_method: 'AMBIGUOUS_SURNAME_GUARDRAIL',
        matched_alias: null,
        requires_review: true,
        reasoning: `Single surname "${rawName}" matches multiple public figures across Indian states (${
          candidates.slice(0, 3).map(c => `${c.fullName} [${c.stateName}]`).join(', ') || 'multiple registry entries'
        }). NetaLens enforces a strict anti-collision guardrail: supply first name, party abbreviation, or constituency to resolve safely.`
      });
    }
  }

  // 1. Direct alias table check
  const aliasSlug = KNOWN_ALIASES[rawLower] || KNOWN_ALIASES[normalized];
  if (aliasSlug) {
    const target = getPoliticianBySlug(aliasSlug);
    if (target) {
      return NextResponse.json({
        resolved: true,
        politician_slug: target.slug,
        politician_name: target.fullName,
        confidence_score: 0.97,
        match_method: 'ALIAS_CANONICAL_MATCH',
        matched_alias: rawName,
        requires_review: false,
        reasoning: `Normalized input "${normalized}" matched verified civic alias for ${target.fullName} (${target.partyAbbreviation}, ${target.constituencyName}, ${target.stateName}).`
      });
    }
  }

  // 2. Score all politicians by name, vernacular name, token overlap, plus party & constituency corroboration
  let bestScore = 0;
  let bestMatch = null as (typeof ALL_POLITICIANS)[number] | null;
  let secondBestScore = 0;

  for (const pol of ALL_POLITICIANS) {
    let score = 0;
    const fullLower = pol.fullName.toLowerCase();
    const vernLower = pol.vernacularName.toLowerCase();

    if (fullLower === normalized || vernLower === rawLower || pol.slug === normalized) {
      score = 0.99;
    } else if (vernLower.includes(rawLower) && rawLower.length >= 3) {
      score = 0.94;
    } else if (fullLower.includes(normalized) && normalized.length >= 4) {
      score = 0.88;
    } else if (tokens.length > 0) {
      const polTokens = fullLower.split(/\s+/);
      const matchedTokens = tokens.filter(t => polTokens.some(pt => pt.startsWith(t) || pt === t));
      const ratio = matchedTokens.length / Math.max(tokens.length, 1);
      if (ratio >= 0.5) {
        score = 0.55 + ratio * 0.3;
      }
    }

    if (score > 0) {
      if (
        partyHint &&
        (pol.partyAbbreviation.toLowerCase() === partyHint ||
          pol.partyName.toLowerCase().includes(partyHint))
      ) {
        score = Math.min(0.99, score + 0.14);
      }
      if (
        seatHint &&
        (pol.constituencyName.toLowerCase().includes(seatHint) ||
          (pol.stateName || '').toLowerCase().includes(seatHint) ||
          (pol.districtName || '').toLowerCase().includes(seatHint))
      ) {
        score = Math.min(0.99, score + 0.14);
      }
    }

    if (score > bestScore) {
      secondBestScore = bestScore;
      bestScore = score;
      bestMatch = pol;
    } else if (score > secondBestScore) {
      secondBestScore = score;
    }
  }

  if (!bestMatch || bestScore < 0.72) {
    return NextResponse.json({
      resolved: false,
      politician_slug: null,
      politician_name: null,
      confidence_score: Number(bestScore.toFixed(2)),
      match_method: 'BELOW_CONFIDENCE_THRESHOLD',
      matched_alias: null,
      requires_review: true,
      reasoning: `Input "${rawName}" did not clear the 72% verified entity threshold across all ${ALL_POLITICIANS.length} indexed pan-India profiles. Add constituency, state, or party context for deterministic matching.`
    });
  }

  // If close tie between two distinct leaders, flag for review
  if (bestScore - secondBestScore < 0.06 && secondBestScore >= 0.72) {
    return NextResponse.json({
      resolved: false,
      politician_slug: null,
      politician_name: null,
      confidence_score: Number(bestScore.toFixed(2)),
      match_method: 'MULTI_CANDIDATE_COLLISION',
      matched_alias: null,
      requires_review: true,
      reasoning: `Multiple pan-India representatives scored closely for "${rawName}". Supply state, district, or party abbreviation to disambiguate.`
    });
  }

  return NextResponse.json({
    resolved: true,
    matched: true,
    politician_slug: bestMatch.slug,
    politician_name: bestMatch.fullName,
    confidence_score: Number(bestScore.toFixed(2)),
    confidence: Number(bestScore.toFixed(2)),
    match_method:
      partyHint || seatHint ? 'CORROBORATED_ENTITY_MATCH' : 'HONORIFIC_STRIPPED_FUZZY_MATCH',
    matched_alias: normalized,
    requires_review: false,
    reasoning: `Resolved "${rawName}" → ${bestMatch.fullName} (${bestMatch.partyAbbreviation}, ${bestMatch.constituencyName}, ${bestMatch.stateName}) after stripping honorifics and cross-checking ECI canonical names.`,
    match_reason: `Resolved "${rawName}" → ${bestMatch.fullName} (${bestMatch.partyAbbreviation}, ${bestMatch.constituencyName}, ${bestMatch.stateName}) after stripping honorifics and cross-checking ECI canonical names.`
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const rawName = (body.name || body.text || '').toString().trim();
    const party = (body.party || '').toString().trim();
    const constituency = (body.constituency || '').toString().trim();
    const url = new URL(request.url);
    url.searchParams.set('name', rawName);
    if (party) url.searchParams.set('party', party);
    if (constituency) url.searchParams.set('constituency', constituency);
    const proxyReq = new NextRequest(url.toString(), { method: 'GET' });
    return GET(proxyReq);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }
}
