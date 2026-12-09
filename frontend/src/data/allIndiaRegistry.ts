import {
  ConstituencySummary,
  IndiaStateUT,
  PoliticalActivity,
  PoliticalPartyRecord,
  PoliticianProfile
} from '@/types/politician';
import { MUMBAI_CONSTITUENCIES, SAMPLE_POLITICIANS, SAMPLE_POSTERS } from './mumbaiPoliticians';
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

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const ALL_POLITICIANS: PoliticianProfile[] = SAMPLE_POLITICIANS;
export const ALL_POSTERS = SAMPLE_POSTERS;
export const ALL_STATES_UTS: IndiaStateUT[] = INDIA_STATES_UTS;
export const ALL_PARTIES: PoliticalPartyRecord[] = ALL_INDIA_PARTIES;
export const ALL_ACTIVITIES: PoliticalActivity[] = ALL_INDIA_ACTIVITIES;

/**
 * Dynamically assemble a rich All-India Constituencies Registry combining:
 * 1) Detailed Mumbai pilot Lok Sabha constituencies
 * 2) Every constituency represented by any leader in ALL_POLITICIANS (Lok Sabha, Vidhan Sabha, Rajya Sabha)
 * 3) Every Lok Sabha seat catalogued across all 28 States & 8 Union Territories in INDIA_STATES_UTS
 */
function buildAllIndiaConstituencies(): ConstituencySummary[] {
  const bySlug = new Map<string, ConstituencySummary>();

  // 1. Seed Mumbai pilot seats first
  for (const mc of MUMBAI_CONSTITUENCIES) {
    const slug = slugifyName(mc.name);
    const matchingPols = ALL_POLITICIANS.filter(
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

  // 2. Add constituencies from all indexed politicians across 28 States + 8 UTs
  for (const pol of ALL_POLITICIANS) {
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
        : isVidhan
          ? '2.6 – 3.4 Lakhs'
          : '16.5 – 21.0 Lakhs',
      candidatesCount: isRajya ? 3 : isVidhan ? 12 : 16,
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
  return ALL_POLITICIANS.find(p => p.slug.toLowerCase() === clean || p.id.toLowerCase() === clean);
}

export function getConstituencyBySlug(slug: string): ConstituencySummary | undefined {
  const clean = slug.toLowerCase().trim();
  return ALL_INDIA_CONSTITUENCIES.find(
    c => (c.slug || slugifyName(c.name)) === clean || slugifyName(c.name) === clean
  );
}

export function getPoliticiansForConstituency(constituency: ConstituencySummary): PoliticianProfile[] {
  const seatSlug = constituency.slug || slugifyName(constituency.name);
  return ALL_POLITICIANS.filter(p => {
    const pSeatSlug = slugifyName(p.constituencyName);
    return (
      pSeatSlug === seatSlug ||
      p.constituencyName.toLowerCase() === constituency.name.toLowerCase()
    );
  });
}

export function getPartyBySlug(slug: string): PoliticalPartyRecord | undefined {
  const clean = slug.toLowerCase().trim();
  return ALL_PARTIES.find(
    p =>
      p.slug.toLowerCase() === clean ||
      p.abbreviation.toLowerCase().replace(/[^a-z0-9]/g, '') === clean.replace(/[^a-z0-9]/g, '') ||
      slugifyName(p.name) === clean
  );
}

export function getPoliticiansForParty(party: PoliticalPartyRecord): PoliticianProfile[] {
  const normAbbr = party.abbreviation.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normName = party.name.toLowerCase();
  return ALL_POLITICIANS.filter(p => {
    const pAbbr = p.partyAbbreviation.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pName = p.partyName.toLowerCase();
    return pAbbr === normAbbr || pName === normName || pName.includes(normName);
  });
}

export function getPoliticiansByState(stateNameOrSlug: string): PoliticianProfile[] {
  const stateObj = findStateByNameOrSlug(stateNameOrSlug);
  const targetName = (stateObj?.name || stateNameOrSlug).toLowerCase();
  return ALL_POLITICIANS.filter(p => (p.stateName || '').toLowerCase() === targetName);
}

export function getActivitiesForPolitician(slug: string): PoliticalActivity[] {
  const clean = slug.toLowerCase().trim();
  return ALL_ACTIVITIES.filter(a => (a.politician_slug || '').toLowerCase() === clean);
}

export function getAllIndiaStats() {
  const tier1Count = ALL_POLITICIANS.filter(p => p.governanceTier === 'TIER_1_NATIONAL').length;
  const tier2Count = ALL_POLITICIANS.filter(p => p.governanceTier === 'TIER_2_STATE_REGIONAL').length;
  const tier3Count = ALL_POLITICIANS.filter(
    p => p.governanceTier === 'TIER_3_LOCAL_GRASSROOTS' || p.governanceTier === 'TIER_3_LOCAL_CIVIC'
  ).length;
  const statesCovered = new Set(ALL_POLITICIANS.map(p => p.stateName).filter(Boolean)).size;

  return {
    totalPoliticians: ALL_POLITICIANS.length,
    tier1Count,
    tier2Count,
    tier3Count,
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
    totalRajyaSabhaSeatsNational: 245
  };
}

export {
  INDIA_STATES_UTS,
  ALL_INDIA_PARTIES,
  ALL_INDIA_ACTIVITIES,
  getPartyColorByAbbreviation,
  findStateByNameOrSlug,
  getAllDistrictsCount,
  getIndexedPlacesCount
};
