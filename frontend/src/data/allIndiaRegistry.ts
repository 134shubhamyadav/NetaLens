import {
  ConstituencySummary,
  IndiaStateUT,
  PoliticalActivity,
  PoliticalPartyRecord,
  PoliticianProfile,
  RepresentativeCategory,
  TraceableMetric
} from '@/types/politician';
import { MUMBAI_CONSTITUENCIES, SAMPLE_POLITICIANS, SAMPLE_POSTERS } from './mumbaiPoliticians';
import { VERIFIED_SIX_CATEGORY_REPRESENTATIVES } from './verifiedSixCategoryRepresentatives';
import constitutionalRosterRaw from './constitutionalRoster5325.json';
import verifiedNagarsevaksRaw from './verifiedNagarsevaksRoster.json';
import {
  getSecPortalForState,
  STATE_ULB_CENSUS_2026,
  MUNICIPAL_CORPORATIONS_INDIA,
  URBAN_LOCAL_BODIES_DIRECTORY,
  ALL_INDIA_DISTRICTS_789,
  COMPLETED_WARD_ROSTERS,
  TOTAL_NATIONAL_ULB_WARDS,
  TOTAL_NATIONAL_ULBS
} from './urbanLocalBodiesData';
import {
  INDIA_STATES_UTS,
  TOTAL_INDIA_STATES,
  TOTAL_INDIA_UTS,
  findStateByNameOrSlug,
  getAllDistrictsCount,
  getIndexedPlacesCount
} from './indiaGeography';
import { ALL_INDIA_PARTIES, getPartyColorByAbbreviation } from './allIndiaParties';
import { ALL_INDIA_ACTIVITIES } from './allIndiaActivities';
import {
  NATIONAL_REPRESENTATIVES_2026,
  GRAND_TOTAL_REPRESENTATIVES_2026,
  formatIndianNumber
} from './nationalRepresentativesData';

interface CompactConstitutionalRow {
  c: 'LS' | 'RS' | 'MLA' | 'MLC';
  n: string;
  p: string;
  pf: string;
  s: string;
  d: string;
  cn: string;
  no: string;
}

interface CompactNagarsevakRow {
  n: string;
  p: string;
  pf: string;
  s: string;
  d: string;
  ulb: string;
  ut: string;
  w: string;
  no: string;
  r: string;
  yr: string;
}

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeLookupKey(str: string): string {
  return (str || '')
    .toLowerCase()
    .replace(/\((sc|st)\)/gi, '')
    .replace(/\b(dr|shri|smt|kumari|prof|adv|capt|col|gen|er)\b\.?/gi, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function getRepresentativeCategory(p: PoliticianProfile): RepresentativeCategory {
  if (p.representativeCategory) return p.representativeCategory;
  switch (p.constituencyType) {
    case 'Lok Sabha':
      return 'LOK_SABHA_MP';
    case 'Rajya Sabha':
      return 'RAJYA_SABHA_MP';
    case 'Vidhan Parishad':
      return 'MLC';
    case 'Municipal Body':
      return 'NAGARSEVAK';
    case 'Gram Panchayat':
      return 'PANCHAYAT_REP';
    case 'Vidhan Sabha':
    default:
      return 'MLA';
  }
}

function makeUnverifiedField<T>(
  label: string,
  sourceTitle: string,
  sourceUrl: string
): TraceableMetric<T> {
  return {
    value: null,
    formattedDisplay: label,
    state: 'NOT_REPORTED_BY_SOURCE',
    sourceDocTitle: sourceTitle,
    sourceUrl,
    sourcePageOrItem: 'Official Portal Verification',
    declarationDate: '2024–2026 Cycle',
    lastVerifiedDate: '2026-12-08',
    verificationStatus: 'PARTIALLY_VERIFIED',
    notes:
      'Individual Form 26 financial/legal schedules are hosted directly on the Election Commission of India Affidavit Portal.'
  };
}

function getOfficialPortalForCategory(
  code: 'LS' | 'RS' | 'MLA' | 'MLC'
): { url: string; title: string; chamber: PoliticianProfile['constituencyType']; designation: string } {
  switch (code) {
    case 'LS':
      return {
        url: 'https://sansad.in/ls/members',
        title: '18th Lok Sabha Official Member Roll & ECI Form 26',
        chamber: 'Lok Sabha',
        designation: 'Member of Parliament, 18th Lok Sabha'
      };
    case 'RS':
      return {
        url: 'https://sansad.in/rs/members',
        title: 'Rajya Sabha (Elected) Official Member Roll & ECI Form 26',
        chamber: 'Rajya Sabha',
        designation: 'Member of Parliament, Rajya Sabha (Elected)'
      };
    case 'MLC':
      return {
        url: 'https://affidavit.eci.gov.in/',
        title: 'State Legislative Council (Vidhan Parishad) Official Roll',
        chamber: 'Vidhan Parishad',
        designation: 'Member of Legislative Council (MLC)'
      };
    case 'MLA':
    default:
      return {
        url: 'https://affidavit.eci.gov.in/',
        title: 'State / UT Legislative Assembly Official Member Roll & ECI Form 26',
        chamber: 'Vidhan Sabha',
        designation: 'Member of Legislative Assembly (MLA)'
      };
  }
}

function mapCodeToCategory(code: 'LS' | 'RS' | 'MLA' | 'MLC'): RepresentativeCategory {
  switch (code) {
    case 'LS':
      return 'LOK_SABHA_MP';
    case 'RS':
      return 'RAJYA_SABHA_MP';
    case 'MLC':
      return 'MLC';
    case 'MLA':
    default:
      return 'MLA';
  }
}

// 1. Index all deeply-audited Form 26 profiles first for rich merging & zero-404 slug preservation
const deepProfilesMap = new Map<string, PoliticianProfile>();
for (const p of SAMPLE_POLITICIANS) {
  deepProfilesMap.set(p.slug, {
    ...p,
    representativeCategory: getRepresentativeCategory(p)
  });
}
for (const p of VERIFIED_SIX_CATEGORY_REPRESENTATIVES) {
  deepProfilesMap.set(p.slug, {
    ...p,
    representativeCategory: getRepresentativeCategory(p)
  });
}

export const DEEP_AUDITED_POLITICIANS: PoliticianProfile[] = Array.from(deepProfilesMap.values());

// Build fast matching lookups for deep audited profiles by (category + constituency) and (category + name)
const deepByCatConst = new Map<string, PoliticianProfile>();
const deepByCatName = new Map<string, PoliticianProfile>();

for (const dp of DEEP_AUDITED_POLITICIANS) {
  const cat = getRepresentativeCategory(dp);
  const st = normalizeLookupKey(dp.stateName || '');
  const cn = normalizeLookupKey(dp.constituencyName);
  const nm = normalizeLookupKey(dp.fullName);
  if (cn) deepByCatConst.set(`${cat}|${st}|${cn}`, dp);
  if (nm) deepByCatName.set(`${cat}|${nm}`, dp);
}

// 2. Hydrate ALL 5,325 constitutional seats (543 LS + 233 Elected RS + 4,123 MLAs + 426 MLCs)
//    preserving exact constitutional seat totals while upgrading matches with deep Form 26 dossiers
const rosterRows = constitutionalRosterRaw as CompactConstitutionalRow[];
const usedSlugs = new Set<string>();
const usedDeepSlugs = new Set<string>();
const assembledPoliticians: PoliticianProfile[] = [];

for (let i = 0; i < rosterRows.length; i++) {
  const row = rosterRows[i];
  const cat = mapCodeToCategory(row.c);
  const normState = normalizeLookupKey(row.s);
  const normConst = normalizeLookupKey(row.cn);
  const normName = normalizeLookupKey(row.n);

  // Match against deeply audited dossier (avoiding duplicate deep usage)
  let matchedDeep: PoliticianProfile | undefined;
  const byName = deepByCatName.get(`${cat}|${normName}`);
  if (byName && !usedDeepSlugs.has(byName.slug)) {
    matchedDeep = byName;
  } else {
    const byConst = deepByCatConst.get(`${cat}|${normState}|${normConst}`);
    if (byConst && !usedDeepSlugs.has(byConst.slug)) {
      // Only attach by constituency if the incumbent matches (same last name or name overlap)
      const dpTokens = normalizeLookupKey(byConst.fullName).split(' ');
      const rowTokens = normName.split(' ');
      const overlap = rowTokens.some(t => t.length > 2 && dpTokens.includes(t));
      if (overlap) {
        matchedDeep = byConst;
      }
    }
  }

  if (matchedDeep) {
    usedDeepSlugs.add(matchedDeep.slug);
    usedSlugs.add(matchedDeep.slug);
    assembledPoliticians.push({
      ...matchedDeep,
      representativeCategory: cat
    });
    continue;
  }

  // Hydrate verified constitutional roster record cleanly (zero fabricated assets/cases!)
  const portal = getOfficialPortalForCategory(row.c);
  const isVacant = row.p === 'VAC' || row.n.toLowerCase().includes('vacant');
  const baseSlug = isVacant
    ? slugifyName(`${row.c}-${row.s}-${row.cn}-${row.no}`)
    : slugifyName(row.n);
  let slug = baseSlug || slugifyName(`${row.c}-${row.s}-${i + 1}`);
  if (usedSlugs.has(slug)) {
    slug = `${slug}-${slugifyName(row.cn || row.s || String(i + 1))}`;
  }
  if (usedSlugs.has(slug)) {
    slug = `${slug}-${i + 1}`;
  }
  usedSlugs.add(slug);

  const partyAbbr = row.p || (isVacant ? 'VAC' : 'IND');
  const partyFull = row.pf || (isVacant ? 'Vacant Seat' : 'Independent');
  const partyColor =
    partyAbbr === 'VAC'
      ? '#64748B'
      : getPartyColorByAbbreviation(partyAbbr) || '#334155';

  const governanceTier: PoliticianProfile['governanceTier'] =
    row.c === 'LS' || row.c === 'RS' ? 'TIER_1_NATIONAL' : 'TIER_2_STATE_REGIONAL';

  const seatNum = parseInt(row.no, 10);
  const canonicalState = row.s === 'Delhi' ? 'Delhi (NCT)' : row.s;
  const isPlaceholderSeat = /\bAssembly Seat \d+\b/i.test(row.cn) || /\bSeat \d+\b/i.test(row.n);
  const recordStatus = isPlaceholderSeat
    ? ('PLACEHOLDER_UNVERIFIED' as const)
    : isVacant
    ? ('VACANT' as const)
    : ('ACTIVE' as const);
  const profileStatus = isPlaceholderSeat
    ? ('UNVERIFIED' as const)
    : ('PARTIALLY_VERIFIED' as const);

  assembledPoliticians.push({
    id: `const-${row.c.toLowerCase()}-${i + 1}`,
    slug,
    fullName: row.n,
    vernacularName: row.n,
    photoUrl: '',
    partyName: partyFull,
    partyAbbreviation: partyAbbr,
    partySymbolName: partyFull,
    partyColorHex: partyColor,
    governanceTier,
    representativeCategory: cat,
    constituencyName: row.cn,
    constituencyType: portal.chamber,
    constituencyNumber: Number.isFinite(seatNum) ? seatNum : 0,
    stateName: canonicalState,
    districtName: (row.d || '').trim(),
    cityOrPlace: row.cn,
    currentDesignation: isVacant
      ? `Vacant Seat · ${portal.chamber} (${canonicalState})`
      : isPlaceholderSeat
      ? `Unindexed Seat Placeholder · ${portal.chamber} (${canonicalState})`
      : `${portal.designation} · ${canonicalState}`,
    age: 0,
    gender: 'Not Disclosed',
    profileVerificationStatus: profileStatus,
    recordStatus,
    isDemonstrationPilotRecord: false,
    primaryAffidavitUrl: portal.url,
    primaryAffidavitDocTitle: portal.title,
    affidavitFilingDate: '2024–2026 Cycle',
    lastAuditedDate: '2026-12-08',
    verificationAuditSummary: isVacant
      ? `Sanctioned ${portal.chamber} seat in ${row.s} currently vacant or awaiting by-election notification.`
      : isPlaceholderSeat
      ? `Placeholder assembly seat entry in ${row.s} awaiting individual MLA roster & ECI Form 26 indexing.`
      : `Roster entry for ${portal.chamber} seat ${row.cn}, ${row.s}. Individual ECI Form 26 financial and legal schedules are not yet indexed in NetaLens; inspect linked primary portal.`,
    education: {
      degree: makeUnverifiedField<string>(
        'Inspect ECI Form 26 (Item 10)',
        portal.title,
        portal.url
      ),
      institution: makeUnverifiedField<string>('Official Affidavit Portal', portal.title, portal.url),
      declaredYear: makeUnverifiedField<number>('See Form 26', portal.title, portal.url)
    },
    finances: {
      totalAssets: makeUnverifiedField<number>('ECI Form 26 Portal', portal.title, portal.url),
      movableAssetsSelf: makeUnverifiedField<number>('See ECI Form 26', portal.title, portal.url),
      movableAssetsSpouse: makeUnverifiedField<number>('See ECI Form 26', portal.title, portal.url),
      immovableAssetsSelf: makeUnverifiedField<number>('See ECI Form 26', portal.title, portal.url),
      immovableAssetsSpouse: makeUnverifiedField<number>('See ECI Form 26', portal.title, portal.url),
      totalLiabilitiesSelf: makeUnverifiedField<number>('See Form 26', portal.title, portal.url),
      totalLiabilitiesSpouse: makeUnverifiedField<number>('See Form 26', portal.title, portal.url),
      primaryIncomeSource: makeUnverifiedField<string>(
        'Inspect ECI Form 26 Affidavit',
        portal.title,
        portal.url
      )
    },
    legal: {
      totalCases: makeUnverifiedField<number>('ECI Affidavit Portal', portal.title, portal.url),
      pendingCases: makeUnverifiedField<number>('ECI Affidavit Portal', portal.title, portal.url),
      chargesFramed: makeUnverifiedField<number>('ECI Affidavit Portal', portal.title, portal.url),
      convictions: makeUnverifiedField<number>('ECI Affidavit Portal', portal.title, portal.url),
      cases: [],
      sourceDocTitle: portal.title,
      sourceUrl: portal.url,
      sourcePageOrItem: 'Form 26 Item 5 & 6 (ECI Affidavit Portal)',
      declarationDate: '2024–2026 Cycle',
      lastVerifiedDate: '2026-12-08',
      verificationStatus: 'PARTIALLY_VERIFIED'
    }
  });
}

// 3. Append verified Tier 3 Local Bodies (Deep-Audited Nagarsevaks & Gram Panchayat records first)
const deepLocalNameStateKeys = new Set<string>();
for (const p of VERIFIED_SIX_CATEGORY_REPRESENTATIVES) {
  const cat = getRepresentativeCategory(p);
  if (cat === 'NAGARSEVAK' || cat === 'PANCHAYAT_REP') {
    if (!usedSlugs.has(p.slug)) {
      usedSlugs.add(p.slug);
      deepLocalNameStateKeys.add(
        `${normalizeLookupKey(p.fullName)}|${normalizeLookupKey(p.stateName || '')}`
      );
      assembledPoliticians.push({ ...p, representativeCategory: cat });
    }
  }
}

// 3b. Hydrate all District-by-District -> State-by-State verified Nagarsevaks / Municipal Councillors
const nagarsevakRows = verifiedNagarsevaksRaw as CompactNagarsevakRow[];
for (let i = 0; i < nagarsevakRows.length; i++) {
  const row = nagarsevakRows[i];
  const canonicalState = row.s === 'Delhi' ? 'Delhi (NCT)' : row.s;
  const dedupeKey = `${normalizeLookupKey(row.n)}|${normalizeLookupKey(canonicalState)}`;
  if (deepLocalNameStateKeys.has(dedupeKey)) {
    continue;
  }
  deepLocalNameStateKeys.add(dedupeKey);

  const sec = getSecPortalForState(canonicalState);
  const wardNum = parseInt(row.no, 10);
  const baseSlug = slugifyName(row.n);
  let slug = baseSlug || slugifyName(`nagarsevak-${canonicalState}-${i + 1}`);
  if (usedSlugs.has(slug)) {
    slug = `${slug}-${slugifyName(row.d || row.ulb || canonicalState)}`;
  }
  if (usedSlugs.has(slug)) {
    slug = `${slug}-w${Number.isFinite(wardNum) ? wardNum : i + 1}`;
  }
  if (usedSlugs.has(slug)) {
    slug = `${slug}-${i + 1}`;
  }
  usedSlugs.add(slug);

  const partyAbbr = row.p || 'IND';
  const partyFull = row.pf || 'Independent';
  const partyColor = getPartyColorByAbbreviation(partyAbbr) || '#334155';
  const constituencyDisplay = row.w.toLowerCase().includes(row.ulb.toLowerCase())
    ? row.w
    : `${row.ulb} · ${row.w}`;
  const cycleStr = (row.yr || '').trim();
  const cycleMatch = cycleStr.match(/(\d{4})\s*[–-]\s*(\d{4})/);
  const termEndYear = cycleMatch ? parseInt(cycleMatch[2], 10) : null;
  const isHistoricalExpired = termEndYear !== null && termEndYear < 2026;
  const docTitle = `${sec.name} — Municipal Roll (${cycleStr || 'Cycle not specified'})`;

  assembledPoliticians.push({
    id: `ulb-nagarsevak-${i + 1}`,
    slug,
    fullName: row.n,
    vernacularName: row.n,
    photoUrl: '',
    partyName: partyFull,
    partyAbbreviation: partyAbbr,
    partySymbolName: partyFull,
    partyColorHex: partyColor,
    governanceTier: 'TIER_3_LOCAL_GRASSROOTS',
    representativeCategory: 'NAGARSEVAK',
    constituencyName: constituencyDisplay,
    constituencyType: 'Municipal Body',
    constituencyNumber: Number.isFinite(wardNum) ? wardNum : 0,
    stateName: canonicalState,
    districtName: (row.d || '').trim(),
    cityOrPlace: row.ulb,
    keyAreas: [row.w, row.ulb, row.d].filter(Boolean),
    currentDesignation: isHistoricalExpired
      ? `${row.r} (${cycleStr} Term Ended) · ${canonicalState}`
      : `${row.r} · ${canonicalState}`,
    age: 0,
    gender: 'Not Disclosed',
    profileVerificationStatus: isHistoricalExpired ? 'OUTDATED' : 'PARTIALLY_VERIFIED',
    recordStatus: isHistoricalExpired ? 'HISTORICAL_TERM_ENDED' : 'ACTIVE',
    termCycleNote: isHistoricalExpired
      ? `Elected for municipal cycle ${cycleStr}. Statutory term ended prior to 2026; retained as historical SEC roll pending fresh election indexing.`
      : undefined,
    isDemonstrationPilotRecord: false,
    primaryAffidavitUrl: sec.url,
    primaryAffidavitDocTitle: docTitle,
    affidavitFilingDate: cycleStr || 'Cycle not specified',
    lastAuditedDate: '2026-12-08',
    verificationAuditSummary: isHistoricalExpired
      ? `Historical Urban Local Body roll entry (${row.r}, cycle ${cycleStr}) in ${row.ulb}${row.d ? `, ${row.d} district` : ''}, ${canonicalState}. Statutory term has ended; inspect ${sec.name} for current ward status.`
      : `Municipal roll entry (${row.r}, cycle ${cycleStr || 'unspecified'}) in ${row.ulb}${row.d ? `, ${row.d} district` : ''}, ${canonicalState}. Individual ward financial/legal affidavits are not yet indexed; consult ${sec.name}.`,
    education: {
      degree: makeUnverifiedField<string>('Inspect SEC Municipal Affidavit', docTitle, sec.url),
      institution: makeUnverifiedField<string>(sec.name, docTitle, sec.url),
      declaredYear: makeUnverifiedField<number>('See SEC Portal', docTitle, sec.url)
    },
    finances: {
      totalAssets: makeUnverifiedField<number>('State Election Commission Portal', docTitle, sec.url),
      movableAssetsSelf: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      movableAssetsSpouse: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      immovableAssetsSelf: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      immovableAssetsSpouse: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      totalLiabilitiesSelf: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      totalLiabilitiesSpouse: makeUnverifiedField<number>('See SEC Filing', docTitle, sec.url),
      primaryIncomeSource: makeUnverifiedField<string>('Inspect SEC Municipal Affidavit', docTitle, sec.url)
    },
    legal: {
      totalCases: makeUnverifiedField<number>('SEC Affidavit Portal', docTitle, sec.url),
      pendingCases: makeUnverifiedField<number>('SEC Affidavit Portal', docTitle, sec.url),
      chargesFramed: makeUnverifiedField<number>('SEC Affidavit Portal', docTitle, sec.url),
      convictions: makeUnverifiedField<number>('SEC Affidavit Portal', docTitle, sec.url),
      cases: [],
      sourceDocTitle: docTitle,
      sourceUrl: sec.url,
      sourcePageOrItem: `${sec.name} Candidate Disclosure Roll`,
      declarationDate: row.yr || '2021–2026 Cycle',
      lastVerifiedDate: '2026-12-08',
      verificationStatus: 'PARTIALLY_VERIFIED'
    }
  });
}

export const ALL_POLITICIANS: PoliticianProfile[] = assembledPoliticians;
export const ALL_POSTERS = SAMPLE_POSTERS;
export const ALL_STATES_UTS: IndiaStateUT[] = INDIA_STATES_UTS;
export const ALL_PARTIES: PoliticalPartyRecord[] = ALL_INDIA_PARTIES;
export const ALL_ACTIVITIES: PoliticalActivity[] = ALL_INDIA_ACTIVITIES;

// Fast O(1) lookup map by slug & id (includes any extra historical/former-CM deep dossiers too)
const politicianBySlugMap = new Map<string, PoliticianProfile>();
for (const p of ALL_POLITICIANS) {
  politicianBySlugMap.set(p.slug.toLowerCase(), p);
  politicianBySlugMap.set(p.id.toLowerCase(), p);
}
for (const dp of DEEP_AUDITED_POLITICIANS) {
  if (!politicianBySlugMap.has(dp.slug.toLowerCase())) {
    politicianBySlugMap.set(dp.slug.toLowerCase(), dp);
  }
}

/**
 * Assemble a crisp, deduplicated All-India Constituencies Registry covering:
 * - All 543 Lok Sabha seats
 * - All deeply audited Vidhan Sabha / Rajya Sabha / Vidhan Parishad / Municipal / Gram Panchayat seats
 * - All catalogued district Lok Sabha seats across 28 States & 8 UTs
 */
function buildAllIndiaConstituencies(): ConstituencySummary[] {
  const bySlug = new Map<string, ConstituencySummary>();

  // 1. Seed Mumbai pilot seats
  for (const mc of MUMBAI_CONSTITUENCIES) {
    const slug = slugifyName(mc.name);
    const matchingPols = DEEP_AUDITED_POLITICIANS.filter(
      p => p.constituencyName.toLowerCase() === mc.name.toLowerCase()
    );
    bySlug.set(slug, {
      ...mc,
      slug,
      stateName: 'Maharashtra',
      districtName: mc.name.includes('South') ? 'Mumbai City' : 'Mumbai Suburban',
      cityOrPlace: 'Mumbai',
      reservationStatus: 'GENERAL',
      prominentCandidates:
        matchingPols.length > 0
          ? Array.from(
              new Set([
                ...matchingPols.map(p => `${p.fullName} (${p.partyAbbreviation})`),
                ...mc.prominentCandidates
              ])
            )
          : mc.prominentCandidates
    });
  }

  // 2. Include all 543 Lok Sabha seats + all deeply audited constituencies
  const constituencySourcePols = ALL_POLITICIANS.filter(
    p => p.constituencyType === 'Lok Sabha' || deepProfilesMap.has(p.slug)
  );

  for (const pol of constituencySourcePols) {
    const seatSlug = slugifyName(pol.constituencyName);
    const existing = bySlug.get(seatSlug);
    const label = `${pol.fullName} (${pol.partyAbbreviation})`;

    if (existing) {
      if (!existing.prominentCandidates.includes(label)) {
        existing.prominentCandidates.push(label);
      }
      if (pol.keyAreas && pol.keyAreas.length > 0) {
        const merged = new Set([...existing.keyAreas, ...pol.keyAreas]);
        existing.keyAreas = Array.from(merged);
      }
      continue;
    }

    const stateObj = pol.stateName ? findStateByNameOrSlug(pol.stateName) : undefined;
    const matchedDistrict = stateObj?.districts.find(
      d =>
        d.name.toLowerCase() === (pol.districtName || '').toLowerCase() ||
        d.lokSabhaSeats.some(s => s.toLowerCase() === pol.constituencyName.toLowerCase()) ||
        d.assemblySeatsSample.some(s => s.toLowerCase() === pol.constituencyName.toLowerCase())
    );

    const areas =
      pol.keyAreas && pol.keyAreas.length > 0
        ? pol.keyAreas
        : matchedDistrict
          ? matchedDistrict.majorCitiesAndPlaces
          : [pol.cityOrPlace || pol.constituencyName, pol.districtName || pol.stateName || 'India'];

    const isVidhan = pol.constituencyType === 'Vidhan Sabha';
    const isRajya = pol.constituencyType === 'Rajya Sabha';
    const isParishad = pol.constituencyType === 'Vidhan Parishad';
    const isMunicipal = pol.constituencyType === 'Municipal Body';
    const isPanchayat = pol.constituencyType === 'Gram Panchayat';

    bySlug.set(seatSlug, {
      slug: seatSlug,
      name: pol.constituencyName,
      type: pol.constituencyType,
      seatNumber: pol.constituencyNumber,
      stateName: pol.stateName || stateObj?.name || 'India',
      districtName: pol.districtName || matchedDistrict?.name || pol.constituencyName,
      cityOrPlace: pol.cityOrPlace || matchedDistrict?.headquarters || pol.constituencyName,
      reservationStatus: pol.constituencyName.includes('(SC)')
        ? 'SC'
        : pol.constituencyName.includes('(ST)')
          ? 'ST'
          : 'GENERAL',
      keyAreas: areas,
      voterCountEstimate: isRajya
        ? `${stateObj?.vidhanSabhaSeats || 200} Elected MLAs (Electoral College)`
        : isParishad
          ? 'MLAs / Local Authorities / Graduates / Teachers Electoral College'
          : isMunicipal
            ? 'Municipal Corporation Wards (Urban Electorate)'
            : isPanchayat
              ? 'Gram Sabha Rural Electorate'
              : isVidhan
                ? '2.6 – 3.4 Lakhs'
                : '16.5 – 21.0 Lakhs',
      candidatesCount: isRajya || isParishad ? 3 : isMunicipal || isPanchayat ? 8 : isVidhan ? 12 : 16,
      prominentCandidates: [label]
    });
  }

  // 3. Ensure every Lok Sabha seat listed across all 36 States & UTs in INDIA_STATES_UTS is also browsable
  for (const state of INDIA_STATES_UTS) {
    for (const district of state.districts) {
      for (const lsSeat of district.lokSabhaSeats) {
        const seatSlug = slugifyName(lsSeat);
        if (bySlug.has(seatSlug)) continue;

        bySlug.set(seatSlug, {
          slug: seatSlug,
          name: lsSeat,
          type: 'Lok Sabha',
          stateName: state.name,
          districtName: district.name,
          cityOrPlace: district.headquarters,
          reservationStatus: lsSeat.includes('(SC)')
            ? 'SC'
            : lsSeat.includes('(ST)')
              ? 'ST'
              : 'GENERAL',
          keyAreas: district.majorCitiesAndPlaces,
          voterCountEstimate:
            state.type === 'Union Territory' && state.lokSabhaSeats === 1
              ? state.electorateEstimate
              : '15.8 – 19.5 Lakhs',
          candidatesCount: 14,
          prominentCandidates: []
        });
      }
    }
  }

  return Array.from(bySlug.values()).sort((a, b) => {
    const stateCmp = (a.stateName || '').localeCompare(b.stateName || '');
    if (stateCmp !== 0) return stateCmp;
    return a.name.localeCompare(b.name);
  });
}

export const ALL_INDIA_CONSTITUENCIES: ConstituencySummary[] = buildAllIndiaConstituencies();

export function getPoliticianBySlug(slug: string): PoliticianProfile | undefined {
  const clean = slug.toLowerCase().trim();
  return politicianBySlugMap.get(clean);
}

function buildDynamicConstituencyFromPoliticians(
  seatSlug: string,
  matches: PoliticianProfile[]
): ConstituencySummary {
  const primary = matches[0];
  const stateObj = primary.stateName ? findStateByNameOrSlug(primary.stateName) : undefined;
  const matchedDistrict = stateObj?.districts.find(
    d =>
      d.name.toLowerCase() === (primary.districtName || '').toLowerCase() ||
      d.lokSabhaSeats.some(s => s.toLowerCase() === primary.constituencyName.toLowerCase()) ||
      d.assemblySeatsSample.some(s => s.toLowerCase() === primary.constituencyName.toLowerCase())
  );

  const isVidhan = primary.constituencyType === 'Vidhan Sabha';
  const isRajya = primary.constituencyType === 'Rajya Sabha';
  const isParishad = primary.constituencyType === 'Vidhan Parishad';
  const isMunicipal = primary.constituencyType === 'Municipal Body';
  const isPanchayat = primary.constituencyType === 'Gram Panchayat';

  const keyAreas = Array.from(
    new Set(
      [
        ...(primary.keyAreas || []),
        ...(matchedDistrict?.majorCitiesAndPlaces || []),
        primary.cityOrPlace || '',
        primary.districtName || '',
        primary.stateName || ''
      ].filter(Boolean)
    )
  ).slice(0, 8);

  return {
    slug: seatSlug,
    name: primary.constituencyName,
    type: primary.constituencyType,
    seatNumber: primary.constituencyNumber || undefined,
    stateName: primary.stateName || stateObj?.name || 'India',
    districtName: primary.districtName || matchedDistrict?.name || primary.constituencyName,
    cityOrPlace: primary.cityOrPlace || matchedDistrict?.headquarters || primary.constituencyName,
    reservationStatus: primary.constituencyName.includes('(SC)')
      ? 'SC'
      : primary.constituencyName.includes('(ST)')
        ? 'ST'
        : 'GENERAL',
    keyAreas: keyAreas.length > 0 ? keyAreas : [primary.constituencyName],
    voterCountEstimate: isRajya
      ? `${stateObj?.vidhanSabhaSeats || 200} Elected MLAs (Electoral College)`
      : isParishad
        ? 'MLAs / Local Authorities / Graduates / Teachers Electoral College'
        : isMunicipal
          ? 'Urban Local Body Ward Electorate'
          : isPanchayat
            ? 'Gram Sabha Rural Electorate'
            : isVidhan
              ? '2.5 – 3.5 Lakhs'
              : '16.5 – 21.0 Lakhs',
    candidatesCount: Math.max(matches.length, isRajya || isParishad ? 2 : isMunicipal ? 6 : 10),
    prominentCandidates: Array.from(
      new Set(matches.map(m => `${m.fullName} (${m.partyAbbreviation})`))
    )
  };
}

// Fast lookup index from constituency slug -> politicians representing that constituency
const politiciansByConstituencySlug = new Map<string, PoliticianProfile[]>();
for (const p of ALL_POLITICIANS) {
  const seatSlug = slugifyName(p.constituencyName);
  if (!seatSlug) continue;
  const arr = politiciansByConstituencySlug.get(seatSlug);
  if (arr) {
    arr.push(p);
  } else {
    politiciansByConstituencySlug.set(seatSlug, [p]);
  }
}

export function getConstituencyBySlug(slug: string): ConstituencySummary | undefined {
  const clean = slug.toLowerCase().trim();
  const indexed = ALL_INDIA_CONSTITUENCIES.find(
    c => (c.slug || slugifyName(c.name)) === clean || slugifyName(c.name) === clean
  );
  if (indexed) return indexed;

  // Dynamic fallback for ALL 4,123 Vidhan Sabha seats, 426 MLC seats, 1,941 Municipal Wards & Gram Panchayats
  const directMatches = politiciansByConstituencySlug.get(clean);
  if (directMatches && directMatches.length > 0) {
    return buildDynamicConstituencyFromPoliticians(clean, directMatches);
  }

  return undefined;
}

export function getPoliticiansForConstituency(constituency: ConstituencySummary): PoliticianProfile[] {
  const seatSlug = constituency.slug || slugifyName(constituency.name);
  const bySlug = politiciansByConstituencySlug.get(seatSlug);
  if (bySlug && bySlug.length > 0) {
    return bySlug;
  }
  return ALL_POLITICIANS.filter(p => {
    const pSeatSlug = slugifyName(p.constituencyName);
    return (
      pSeatSlug === seatSlug ||
      p.constituencyName.toLowerCase() === constituency.name.toLowerCase()
    );
  });
}

const CANONICAL_PARTY_ALIAS_GROUPS: string[][] = [
  ['tmc', 'aitc', 'allindiatrinamoolcongress'],
  ['ssubt', 'shsubt', 'shivsenauddhavbalasahebthackeray'],
  ['shs', 'ss', 'shivsena'],
  ['ncpsp', 'nationalistcongresspartysharadchandrapawar'],
  ['ncp', 'nationalistcongressparty'],
  ['cpim', 'cpm', 'communistpartyofindiamarxist'],
  ['cpi', 'communistpartyofindia'],
  ['jdu', 'janatadalunited'],
  ['jds', 'janatadalsecular'],
  ['ljprv', 'lokjanshakthipartyramvilas', 'lokjanshaktipartyramvilas'],
  ['jknc', 'nc', 'jammukashmirnationalconference'],
  ['jkpdp', 'pdp', 'jammuandkashmirpeoplesdemocraticparty'],
  ['aiadmk', 'admk', 'allindiaannadravidamunnetrakazhagam'],
  ['brs', 'trs', 'bharatrashtrasamithi'],
  ['npp', 'npep', 'nationalpeoplesparty'],
  ['aspkr', 'aspa', 'aazadsamajpartykanshiram'],
  ['rpia', 'republicanpartyofindiaathawale'],
  ['ind', 'independent', 'independentrepresentatives']
];

export function normalizePartyToken(raw: string): string {
  return (raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function getCanonicalPartyKey(raw: string): string {
  const norm = normalizePartyToken(raw);
  for (const group of CANONICAL_PARTY_ALIAS_GROUPS) {
    if (group.includes(norm)) return group[0];
  }
  return norm;
}

export function matchesPartyFilter(politician: PoliticianProfile, partyQuery: string): boolean {
  if (!partyQuery || partyQuery === 'ALL') return true;
  const targetKey = getCanonicalPartyKey(partyQuery);
  const pAbbrKey = getCanonicalPartyKey(politician.partyAbbreviation);
  const pNameKey = getCanonicalPartyKey(politician.partyName);
  return pAbbrKey === targetKey || pNameKey === targetKey;
}

export function getPartyBySlug(slug: string): PoliticalPartyRecord | undefined {
  const clean = slug.toLowerCase().trim();
  const cleanKey = getCanonicalPartyKey(clean);
  return ALL_PARTIES.find(
    p =>
      p.slug.toLowerCase() === clean ||
      getCanonicalPartyKey(p.abbreviation) === cleanKey ||
      slugifyName(p.name) === clean
  );
}

export function getPoliticiansForParty(party: PoliticalPartyRecord): PoliticianProfile[] {
  const targetAbbrKey = getCanonicalPartyKey(party.abbreviation);
  const targetNameKey = getCanonicalPartyKey(party.name);
  return ALL_POLITICIANS.filter(p => {
    const pAbbrKey = getCanonicalPartyKey(p.partyAbbreviation);
    const pNameKey = getCanonicalPartyKey(p.partyName);
    return pAbbrKey === targetAbbrKey || pNameKey === targetNameKey;
  });
}

const cachedPoliticiansByState = new Map<string, PoliticianProfile[]>();

export function getPoliticiansByState(stateNameOrSlug: string): PoliticianProfile[] {
  const stateObj = findStateByNameOrSlug(stateNameOrSlug);
  const targetName = (stateObj?.name || stateNameOrSlug).toLowerCase();
  const cached = cachedPoliticiansByState.get(targetName);
  if (cached) return cached;
  const list = ALL_POLITICIANS.filter(p => (p.stateName || '').toLowerCase() === targetName);
  cachedPoliticiansByState.set(targetName, list);
  return list;
}

const politicianSearchBlobCache = new WeakMap<PoliticianProfile, string>();

function getPoliticianSearchBlob(p: PoliticianProfile): string {
  const existing = politicianSearchBlobCache.get(p);
  if (existing !== undefined) return existing;
  const blob = [
    p.fullName,
    p.slug.replace(/-/g, ' '),
    p.vernacularName,
    p.constituencyName,
    p.partyName,
    p.partyAbbreviation,
    p.currentDesignation,
    p.stateName || '',
    p.districtName || '',
    p.cityOrPlace || '',
    ...(p.keyAreas || [])
  ]
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  politicianSearchBlobCache.set(p, blob);
  return blob;
}

export function tokenizeSearchQuery(query: string): string[] {
  return (query || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function matchesPoliticianSearch(
  politician: PoliticianProfile,
  queryOrTokens: string | string[]
): boolean {
  const tokens = Array.isArray(queryOrTokens)
    ? queryOrTokens
    : tokenizeSearchQuery(queryOrTokens);
  if (tokens.length === 0) return true;
  const blob = getPoliticianSearchBlob(politician);
  for (let i = 0; i < tokens.length; i++) {
    if (!blob.includes(tokens[i])) return false;
  }
  return true;
}

const CANONICAL_DISTRICT_ALIAS_GROUPS: string[][] = [
  ['ahilyanagar', 'ahmednagar', 'ahmadnagar'],
  ['chhatrapati sambhajinagar', 'chhatrapati sambhaji nagar'],
  ['dharashiv', 'osmanabad'],
  ['buldhana', 'buldana'],
  ['devbhumi dwarka', 'devbhoomi dwarka'],
  ['junagadh', 'junagarh'],
  ['ananthapuramu', 'anantapur'],
  ['dr b r ambedkar konaseema', 'dr br ambedkar konaseema', 'konaseema'],
  ['ysr kadapa', 'y s r kadapa', 'kadapa', 'cuddapah'],
  ['sri potti sriramulu nellore', 'spsr nellore', 'nellore'],
  ['ntr', 'ntr vijayawada', 'vijayawada'],
  ['sribhumi', 'karimganj'],
  ['sivasagar', 'sibsagar'],
  ['gaurela pendra marwahi', 'gaurella pendra marwahi'],
  ['korea', 'koriya'],
  ['bandipora', 'bandipore'],
  ['hazaribagh', 'hazaribag'],
  ['sahibganj', 'sahebganj'],
  ['seraikela kharsawan', 'saraikela kharsawan'],
  ['bengaluru urban', 'bangalore urban'],
  ['bengaluru rural', 'bangalore rural'],
  ['bengaluru south', 'ramanagara'],
  ['chikkaballapura', 'chikkaballapur'],
  ['gadag', 'gadaga'],
  ['mysuru', 'mysore'],
  ['shivamogga', 'shimoga'],
  ['kalaburagi', 'gulbarga'],
  ['belagavi', 'belgaum'],
  ['ballari', 'bellary'],
  ['tumakuru', 'tumkur'],
  ['dharwad', 'hubballi dharwad'],
  ['deogarh', 'debagarh'],
  ['kendujhar', 'keonjhar'],
  ['balangir', 'bolangir'],
  ['sundargarh', 'sundergarh'],
  ['khordha', 'khurda'],
  ['subarnapur', 'sonepur'],
  ['boudh', 'baudh'],
  ['jagatsinghpur', 'jagatsinghapur'],
  ['jajpur', 'jajapur'],
  ['nabarangpur', 'nabarangapur'],
  ['balasore', 'baleswar', 'baleshwar'],
  ['firozpur', 'ferozpur', 'ferozepur'],
  ['sahibzada ajit singh nagar', 'sas nagar', 'mohali', 'sas nagar mohali'],
  ['shaheed bhagat singh nagar', 'shahid bhagat singh nagar', 'nawanshahr'],
  ['tirupattur', 'tirupathur'],
  ['thoothukkudi', 'thoothukudi', 'tuticorin'],
  ['tiruchirappalli', 'trichy'],
  ['tiruvallur', 'thiruvallur'],
  ['viluppuram', 'villupuram'],
  ['jagtial', 'jagital'],
  ['jangaon', 'jangoan'],
  ['jayashankar bhupalpally', 'jayashankar bhupalpalle'],
  ['mahbubnagar', 'mahabubnagar'],
  ['medchal malkajgiri', 'medchal'],
  ['mulugu', 'mulug'],
  ['rangareddy', 'ranga reddy'],
  ['warangal', 'warangal rural', 'warangal urban'],
  ['hanamkonda', 'hanumakonda'],
  ['gautam buddha nagar', 'gautam buddh nagar', 'noida'],
  ['raebareli', 'rae bareli'],
  ['baghpat', 'bagpat'],
  ['prayagraj', 'allahabad'],
  ['ayodhya', 'faizabad'],
  ['sant ravidas nagar', 'bhadohi'],
  ['malda', 'maldah'],
  ['purba bardhaman', 'bardhaman', 'burdwan'],
  ['cooch behar', 'koch bihar'],
  ['darjeeling', 'darjiling'],
  ['hooghly', 'hugli'],
  ['howrah', 'haora'],
  ['purulia', 'puruliya'],
  ['chumoukedima', 'chumukedima'],
  ['dholpur', 'dhaulpur'],
  ['jhunjhunu', 'jhunjhunun'],
  ['jalore', 'jalor'],
  ['sri ganganagar', 'ganganagar'],
  ['kaimur', 'kaimur bhabua'],
  ['west champaran', 'pashchim champaran'],
  ['east champaran', 'purbi champaran']
];

const DISTRICT_ALIAS_LOOKUP = new Map<string, string>();
for (const group of CANONICAL_DISTRICT_ALIAS_GROUPS) {
  const canonical = group[0];
  for (const alias of group) {
    DISTRICT_ALIAS_LOOKUP.set(alias, canonical);
  }
}

const STATE_SPECIFIC_DISTRICT_ALIASES: Record<string, Record<string, string>> = {
  maharashtra: {
    aurangabad: 'chhatrapati sambhajinagar'
  },
  karnataka: {
    bijapur: 'vijayapura'
  },
  chhattisgarh: {
    balrampur: 'balrampur ramanujganj'
  }
};

const COMPOUND_DISTRICT_EXPANSIONS: Record<string, string[]> = {
  'mumbai city & suburban': ['Mumbai City', 'Mumbai Suburban'],
  'south & south east delhi': ['South Delhi', 'South East Delhi'],
  'north east & east delhi': ['North East Delhi', 'East Delhi'],
  'north west & north delhi': ['North West Delhi', 'North Delhi'],
  'central & south delhi': ['Central Delhi', 'South Delhi'],
  'warangal & hanamkonda': ['Warangal', 'Warangal Rural', 'Hanamkonda']
};

export function normalizeDistrictToken(raw: string): string {
  return (raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\bdistrict\b/g, ' ')
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getCanonicalDistrictKey(raw: string, stateName?: string): string {
  const norm = normalizeDistrictToken(raw);
  if (!norm) return '';
  if (stateName) {
    const stNorm = normalizeDistrictToken(stateName);
    const stateMap = STATE_SPECIFIC_DISTRICT_ALIASES[stNorm];
    if (stateMap && stateMap[norm]) {
      return stateMap[norm];
    }
  }
  return DISTRICT_ALIAS_LOOKUP.get(norm) || norm;
}

function expandRawDistrictToCanonicalKeys(raw: string, stateName?: string): string[] {
  if (!raw) return [];
  const trimmed = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
  if (!trimmed) return [];

  const lowerClean = trimmed.toLowerCase().replace(/\s+/g, ' ');
  const keys = new Set<string>();

  const explicitCompound = COMPOUND_DISTRICT_EXPANSIONS[lowerClean];
  if (explicitCompound) {
    for (const part of explicitCompound) {
      const k = getCanonicalDistrictKey(part, stateName);
      if (k) keys.add(k);
    }
    return Array.from(keys);
  }

  // Handle parenthetical aliases e.g. "Chhatrapati Sambhajinagar (Aurangabad)", "NTR (Vijayawada)", "SAS Nagar (Mohali)"
  const parenMatch = trimmed.match(/^([^(]+)\(([^)]+)\)$/);
  if (parenMatch) {
    const mainPart = parenMatch[1].trim();
    const altPart = parenMatch[2].trim();
    const kMain = getCanonicalDistrictKey(mainPart, stateName);
    const kAlt = getCanonicalDistrictKey(altPart, stateName);
    if (kMain) keys.add(kMain);
    if (kAlt) keys.add(kAlt);
    return Array.from(keys);
  }

  // Handle compound "A & B" (e.g. "Gautam Buddha Nagar & Ghaziabad", "Banaskantha& Vav-Tharad", "Howrah & Hooghly")
  if (trimmed.includes('&')) {
    const parts = trimmed
      .split('&')
      .map(s => s.trim())
      .filter(Boolean);
    for (const part of parts) {
      const k = getCanonicalDistrictKey(part, stateName);
      if (k) keys.add(k);
    }
    if (keys.size > 0) return Array.from(keys);
  }

  const singleKey = getCanonicalDistrictKey(trimmed, stateName);
  if (singleKey) keys.add(singleKey);
  return Array.from(keys);
}

const SINGLE_MP_UT_DISTRICT_GROUPS: Record<string, string[]> = {
  ladakh: ['leh', 'kargil', 'ladakh'],
  'andaman and nicobar islands': [
    'south andaman',
    'north and middle andaman',
    'nicobar',
    'andaman and nicobar islands'
  ]
};

const expandedQueryKeysCache = new Map<string, string[]>();

function getExpandedQueryKeysCached(raw: string, stateName?: string): string[] {
  const cacheKey = `${(stateName || '').toLowerCase()}|${raw}`;
  const cached = expandedQueryKeysCache.get(cacheKey);
  if (cached) return cached;
  const keys = expandRawDistrictToCanonicalKeys(raw, stateName);
  if (expandedQueryKeysCache.size < 4000) {
    expandedQueryKeysCache.set(cacheKey, keys);
  }
  return keys;
}

const politicianDistrictKeysCache = new WeakMap<PoliticianProfile, Set<string>>();

function getPoliticianDistrictKeySet(politician: PoliticianProfile): Set<string> {
  const cached = politicianDistrictKeysCache.get(politician);
  if (cached) return cached;

  const stateName = politician.stateName || '';
  const keySet = new Set<string>(
    expandRawDistrictToCanonicalKeys(politician.districtName || '', stateName)
  );

  // For Lok Sabha MPs / MLCs whose roster row defaulted districtName to stateName (no single-district field),
  // match when their constituencyName canonically equals the requested district (e.g. Nagpur, Pune, Warangal, Hyderabad)
  const normPolDist = normalizeDistrictToken(politician.districtName || '');
  const normPolState = normalizeDistrictToken(stateName);
  if (!normPolDist || normPolDist === normPolState) {
    const constKey = getCanonicalDistrictKey(
      politician.constituencyName.replace(/\((sc|st)\)/gi, ''),
      stateName
    );
    if (constKey) {
      keySet.add(constKey);
    }
  }

  // Single-MP Union Territories cover all districts of that UT
  const utDistricts = SINGLE_MP_UT_DISTRICT_GROUPS[normPolState];
  if (utDistricts && politician.constituencyType === 'Lok Sabha') {
    for (const utd of utDistricts) {
      keySet.add(utd);
    }
  }
  if (
    normPolState === 'dadra and nagar haveli and daman and diu' &&
    politician.constituencyName.toLowerCase().includes('daman and diu')
  ) {
    keySet.add('daman');
    keySet.add('diu');
  }

  politicianDistrictKeysCache.set(politician, keySet);
  return keySet;
}

export function matchesDistrictFilter(
  politician: PoliticianProfile,
  districtQuery: string
): boolean {
  if (!districtQuery || districtQuery === 'ALL') return true;
  const queryKeys = getExpandedQueryKeysCached(districtQuery, politician.stateName || '');
  if (queryKeys.length === 0) return true;

  const polKeySet = getPoliticianDistrictKeySet(politician);
  for (let i = 0; i < queryKeys.length; i++) {
    if (polKeySet.has(queryKeys[i])) return true;
  }
  return false;
}

export function buildDistrictCounterForState(
  stateName: string
): (districtLabel: string) => number {
  const relevantPols = getPoliticiansByState(stateName);
  const polIndicesByKey = new Map<string, number[]>();
  for (let i = 0; i < relevantPols.length; i++) {
    const keySet = getPoliticianDistrictKeySet(relevantPols[i]);
    for (const k of keySet) {
      const arr = polIndicesByKey.get(k);
      if (arr) {
        arr.push(i);
      } else {
        polIndicesByKey.set(k, [i]);
      }
    }
  }

  return (districtLabel: string): number => {
    const queryKeys = getExpandedQueryKeysCached(districtLabel, stateName);
    if (queryKeys.length === 0) return 0;
    if (queryKeys.length === 1) {
      return polIndicesByKey.get(queryKeys[0])?.length || 0;
    }
    const matched = new Set<number>();
    for (const qk of queryKeys) {
      const arr = polIndicesByKey.get(qk);
      if (arr) {
        for (const idx of arr) matched.add(idx);
      }
    }
    return matched.size;
  };
}

export interface DistrictOption {
  label: string;
  count: number;
}

const cachedDistrictOptionsByState = new Map<string, DistrictOption[]>();

export function getDistrictOptionsForState(stateName: string): DistrictOption[] {
  const cacheKey = (stateName || 'ALL').toLowerCase();
  const cached = cachedDistrictOptionsByState.get(cacheKey);
  if (cached) return cached;

  const isAllStates = !stateName || stateName === 'ALL';
  const relevantPols = isAllStates ? ALL_POLITICIANS : getPoliticiansByState(stateName);
  const officialDistricts = isAllStates
    ? ALL_INDIA_DISTRICTS_789
    : ALL_INDIA_DISTRICTS_789.filter(d => d.s.toLowerCase() === cacheKey);

  // Single O(N) pass: count politicians per canonical district key
  const countByCanonicalKey = new Map<string, number>();
  for (let i = 0; i < relevantPols.length; i++) {
    const keySet = getPoliticianDistrictKeySet(relevantPols[i]);
    for (const k of keySet) {
      countByCanonicalKey.set(k, (countByCanonicalKey.get(k) || 0) + 1);
    }
  }

  // Pick one clean canonical label per canonicalKey preferring ALL_INDIA_DISTRICTS_789 official names
  const labelByKey = new Map<string, string>();
  for (const od of officialDistricts) {
    const ck = getCanonicalDistrictKey(od.d, od.s);
    if (!ck) continue;
    if (!labelByKey.has(ck)) {
      labelByKey.set(ck, od.d);
    }
  }

  // Add any clean non-compound, non-state-name district present in live politician records
  for (let i = 0; i < relevantPols.length; i++) {
    const p = relevantPols[i];
    const raw = (p.districtName || '').trim();
    if (!raw) continue;
    if (raw.includes('&') || raw.includes('(')) continue;
    const stNorm = normalizeDistrictToken(p.stateName || '');
    if (normalizeDistrictToken(raw) === stNorm) {
      if (stNorm !== 'chandigarh' && stNorm !== 'lakshadweep' && stNorm !== 'puducherry') {
        continue;
      }
    }
    const cleanLabel = raw.replace(/\s+District$/i, '').trim();
    const ck = getCanonicalDistrictKey(cleanLabel, p.stateName);
    if (!ck) continue;
    if (!labelByKey.has(ck)) {
      labelByKey.set(ck, cleanLabel);
    }
  }

  const options: DistrictOption[] = [];
  for (const [ck, label] of labelByKey.entries()) {
    const count = countByCanonicalKey.get(ck) || 0;
    if (count > 0) {
      options.push({ label, count });
    }
  }

  options.sort((a, b) => a.label.localeCompare(b.label));
  cachedDistrictOptionsByState.set(cacheKey, options);
  return options;
}

export function getActivitiesForPolitician(slug: string): PoliticalActivity[] {
  const clean = slug.toLowerCase().trim();
  return ALL_ACTIVITIES.filter(a => (a.politician_slug || '').toLowerCase() === clean);
}

const cachedPoliticiansByCategory = new Map<RepresentativeCategory, PoliticianProfile[]>();

export function getPoliticiansByCategory(category: RepresentativeCategory): PoliticianProfile[] {
  const cached = cachedPoliticiansByCategory.get(category);
  if (cached) return cached;
  const list = ALL_POLITICIANS.filter(p => getRepresentativeCategory(p) === category);
  cachedPoliticiansByCategory.set(category, list);
  return list;
}

let cachedCategoryCounts: Record<RepresentativeCategory, number> | null = null;
export function getCategoryCounts(): Record<RepresentativeCategory, number> {
  if (cachedCategoryCounts) return cachedCategoryCounts;
  const counts: Record<RepresentativeCategory, number> = {
    LOK_SABHA_MP: 0,
    RAJYA_SABHA_MP: 0,
    MLA: 0,
    MLC: 0,
    NAGARSEVAK: 0,
    PANCHAYAT_REP: 0
  };
  for (const p of ALL_POLITICIANS) {
    counts[getRepresentativeCategory(p)] += 1;
  }
  cachedCategoryCounts = counts;
  return counts;
}

let cachedAllIndiaStats: ReturnType<typeof computeAllIndiaStats> | null = null;

function computeAllIndiaStats() {
  let tier1Count = 0;
  let tier2Count = 0;
  let tier3Count = 0;
  const statesSet = new Set<string>();
  for (const p of ALL_POLITICIANS) {
    if (p.governanceTier === 'TIER_1_NATIONAL') tier1Count += 1;
    else if (p.governanceTier === 'TIER_2_STATE_REGIONAL') tier2Count += 1;
    else if (
      p.governanceTier === 'TIER_3_LOCAL_GRASSROOTS' ||
      p.governanceTier === 'TIER_3_LOCAL_CIVIC'
    ) {
      tier3Count += 1;
    }
    if (p.stateName) statesSet.add(p.stateName);
  }
  const statesCovered = statesSet.size;
  const categoryCounts = getCategoryCounts();
  const constitutionalRosterTotal =
    categoryCounts.LOK_SABHA_MP +
    categoryCounts.RAJYA_SABHA_MP +
    categoryCounts.MLA +
    categoryCounts.MLC;

  return {
    totalPoliticians: ALL_POLITICIANS.length,
    deepAuditedCount: DEEP_AUDITED_POLITICIANS.length,
    constitutionalRosterTotal,
    tier1Count,
    tier2Count,
    tier3Count,
    categoryCounts,
    totalStates: TOTAL_INDIA_STATES,
    totalUTs: TOTAL_INDIA_UTS,
    totalJurisdictions: INDIA_STATES_UTS.length,
    statesCovered,
    totalDistrictsAllIndia: getAllDistrictsCount(),
    indexedDistrictsDetail: INDIA_STATES_UTS.reduce((sum, s) => sum + s.districts.length, 0),
    indexedPlacesCount: getIndexedPlacesCount(),
    totalConstituenciesIndexed: ALL_INDIA_CONSTITUENCIES.length,
    totalParties: ALL_PARTIES.length,
    totalActivities: ALL_ACTIVITIES.length,
    totalLokSabhaSeatsNational: 543,
    totalRajyaSabhaSeatsNational: 245,
    totalRajyaSabhaElectedNational: 233,
    totalMLAsNational: 4123,
    totalMLCsNational: 426,
    totalNagarsevaksNational: 98220,
    totalPanchayatRepsNational: 2404000,
    nationalRepresentativesTotal: GRAND_TOTAL_REPRESENTATIVES_2026,
    nationalRepresentativesFormatted: NATIONAL_REPRESENTATIVES_2026.formattedGrandTotal
  };
}

export function getAllIndiaStats() {
  if (!cachedAllIndiaStats) {
    cachedAllIndiaStats = computeAllIndiaStats();
  }
  return cachedAllIndiaStats;
}

export {
  INDIA_STATES_UTS,
  ALL_INDIA_PARTIES,
  ALL_INDIA_ACTIVITIES,
  NATIONAL_REPRESENTATIVES_2026,
  GRAND_TOTAL_REPRESENTATIVES_2026,
  STATE_ULB_CENSUS_2026,
  MUNICIPAL_CORPORATIONS_INDIA,
  URBAN_LOCAL_BODIES_DIRECTORY,
  ALL_INDIA_DISTRICTS_789,
  COMPLETED_WARD_ROSTERS,
  TOTAL_NATIONAL_ULB_WARDS,
  TOTAL_NATIONAL_ULBS,
  getSecPortalForState,
  formatIndianNumber,
  getPartyColorByAbbreviation,
  findStateByNameOrSlug,
  getAllDistrictsCount,
  getIndexedPlacesCount
};
