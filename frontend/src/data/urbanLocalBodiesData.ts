import municipalCorporationsRaw from './municipalCorporationsIndia.json';
import urbanLocalBodiesRaw from './urbanLocalBodiesDirectory.json';
import allIndiaDistrictsRaw from './allIndiaDistricts.json';

export interface MunicipalCorporationRecord {
  name: string;
  city: string;
  district: string;
  state: string;
  wards: number | null;
  population: string | null;
  lastElection: string | null;
  scheduledElection?: string;
  rulingParty: string | null;
  dataStatus?: 'COMPLETE' | 'INCOMPLETE';
}

export interface UrbanLocalBodyRecord {
  name: string;
  type: 'Municipal Corporation' | 'Municipal Council' | 'Nagar Panchayat' | string;
  district: string;
  state: string;
  wards: number | null;
  lastElection: string | null;
  scheduledElection?: string;
  rulingParty: string | null;
  dataStatus?: 'COMPLETE' | 'INCOMPLETE';
}

export interface OfficialDistrictRecord {
  d: string;
  s: string;
  hq: string;
  pop: string;
}

export interface StateULBCensusRecord {
  state: string;
  type: 'State' | 'Union Territory';
  municipalCorporations: number;
  municipalCouncils: number;
  nagarPanchayats: number;
  totalULBs: number;
  totalWards: number;
  secName: string;
  secUrl: string;
  lastCycleNote: string;
}

export interface CompletedWardRosterMeta {
  state: string;
  district: string;
  ulbName: string;
  ulbType: 'Municipal Corporation' | 'Municipal Council / NAC' | 'Municipal Council' | 'Nagar Panchayat';
  sanctionedWards: number;
  electionYear: string;
  scope: 'FULL_WARD_ROSTER' | 'CHAIRPERSONS_STATEWIDE';
}

export const MUNICIPAL_CORPORATIONS_INDIA: MunicipalCorporationRecord[] =
  municipalCorporationsRaw as MunicipalCorporationRecord[];

export const URBAN_LOCAL_BODIES_DIRECTORY: UrbanLocalBodyRecord[] =
  urbanLocalBodiesRaw as UrbanLocalBodyRecord[];

export const ALL_INDIA_DISTRICTS_789: OfficialDistrictRecord[] =
  allIndiaDistrictsRaw as OfficialDistrictRecord[];

/**
 * District-wise & ULB-wise 100% Completed Ward Rosters currently verified in the database.
 * Organized strictly District-by-District -> State-by-State per MoHUA & SEC records.
 */
export const COMPLETED_WARD_ROSTERS: CompletedWardRosterMeta[] = [
  {
    state: 'Maharashtra',
    district: 'Mumbai City & Mumbai Suburban',
    ulbName: 'Brihanmumbai Municipal Corporation (BMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 227,
    electionYear: '2026',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Maharashtra',
    district: 'Pune',
    ulbName: 'Pune Municipal Corporation (PMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 165,
    electionYear: '2026',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Maharashtra',
    district: 'Ahilyanagar',
    ulbName: 'Ahilyanagar Municipal Corporation',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 68,
    electionYear: '2026',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Delhi (NCT)',
    district: 'All 11 Revenue Districts',
    ulbName: 'Municipal Corporation of Delhi (MCD)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 250,
    electionYear: '2022',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'West Bengal',
    district: 'Kolkata',
    ulbName: 'Kolkata Municipal Corporation (KMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 144,
    electionYear: '2021',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'West Bengal',
    district: 'Darjeeling',
    ulbName: 'Siliguri Municipal Corporation (SMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 47,
    electionYear: '2022',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'West Bengal',
    district: 'Hooghly',
    ulbName: 'Chandernagore Municipal Corporation',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 33,
    electionYear: '2022',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Andhra Pradesh',
    district: 'Visakhapatnam',
    ulbName: 'Greater Visakhapatnam Municipal Corporation (GVMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 98,
    electionYear: '2021',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Andhra Pradesh',
    district: 'NTR (Vijayawada)',
    ulbName: 'Vijayawada Municipal Corporation (VMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 64,
    electionYear: '2021',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Telangana',
    district: 'Hyderabad, Rangareddy & Medchal-Malkajgiri',
    ulbName: 'Greater Hyderabad Municipal Corporation (GHMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 150,
    electionYear: '2020',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    ulbName: 'Lucknow Municipal Corporation (LMC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 110,
    electionYear: '2023',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Kerala',
    district: 'Kollam',
    ulbName: 'Kollam Municipal Corporation',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 56,
    electionYear: '2020',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Chandigarh',
    district: 'Chandigarh',
    ulbName: 'Municipal Corporation Chandigarh (MCC)',
    ulbType: 'Municipal Corporation',
    sanctionedWards: 35,
    electionYear: '2021',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Odisha',
    district: 'All 30 Districts',
    ulbName: 'Odisha Municipalities & NACs (Chairpersons)',
    ulbType: 'Municipal Council / NAC',
    sanctionedWards: 108,
    electionYear: '2022',
    scope: 'CHAIRPERSONS_STATEWIDE'
  },
  {
    state: 'Uttarakhand',
    district: 'All 13 Districts',
    ulbName: 'Uttarakhand Municipal Councils & Nagar Panchayats',
    ulbType: 'Municipal Council / NAC',
    sanctionedWards: 89,
    electionYear: '2025',
    scope: 'CHAIRPERSONS_STATEWIDE'
  },
  {
    state: 'Telangana',
    district: 'Sangareddy',
    ulbName: 'Sangareddy Municipal Council',
    ulbType: 'Municipal Council',
    sanctionedWards: 38,
    electionYear: '2020',
    scope: 'FULL_WARD_ROSTER'
  },
  {
    state: 'Kerala',
    district: 'Kollam',
    ulbName: 'Paravur Municipal Council',
    ulbType: 'Municipal Council',
    sanctionedWards: 32,
    electionYear: '2020',
    scope: 'FULL_WARD_ROSTER'
  }
];

/**
 * Consolidated 36-State & Union Territory Urban Local Bodies (ULB) Ward-Position Census
 * Source Basis: Ministry of Housing & Urban Affairs (MoHUA) & State Election Commissions (2026)
 * Exact Combined National Ward Positions Sum: 98,220
 */
export const STATE_ULB_CENSUS_2026: StateULBCensusRecord[] = [
  {
    state: 'Uttar Pradesh',
    type: 'State',
    municipalCorporations: 17,
    municipalCouncils: 200,
    nagarPanchayats: 545,
    totalULBs: 762,
    totalWards: 13655,
    secName: 'State Election Commission, Uttar Pradesh',
    secUrl: 'https://sec.up.nic.in',
    lastCycleNote: '2023 Statewide ULB Polls (Lucknow 110/110 wards + all 17 Mayors indexed)'
  },
  {
    state: 'Tamil Nadu',
    type: 'State',
    municipalCorporations: 25,
    municipalCouncils: 138,
    nagarPanchayats: 489,
    totalULBs: 652,
    totalWards: 12838,
    secName: 'Tamil Nadu State Election Commission',
    secUrl: 'https://tnsec.tn.nic.in',
    lastCycleNote: '2022 Urban Local Body Polls (All serving Corporation Mayors indexed)'
  },
  {
    state: 'Maharashtra',
    type: 'State',
    municipalCorporations: 29,
    municipalCouncils: 241,
    nagarPanchayats: 147,
    totalULBs: 417,
    totalWards: 9250,
    secName: 'State Election Commission, Maharashtra',
    secUrl: 'https://mahasec.maharashtra.gov.in',
    lastCycleNote: '2026 Municipal Polls (Mumbai BMC 227/227, Pune PMC 165/165, Ahilyanagar 68/68 + Mayors)'
  },
  {
    state: 'Madhya Pradesh',
    type: 'State',
    municipalCorporations: 16,
    municipalCouncils: 99,
    nagarPanchayats: 298,
    totalULBs: 413,
    totalWards: 7600,
    secName: 'Madhya Pradesh State Election Commission',
    secUrl: 'https://mplocalelection.gov.in',
    lastCycleNote: '2022–2023 Urban Body Elections (All 16 Corporation Mayors indexed)'
  },
  {
    state: 'Rajasthan',
    type: 'State',
    municipalCorporations: 10,
    municipalCouncils: 36,
    nagarPanchayats: 194,
    totalULBs: 240,
    totalWards: 7450,
    secName: 'State Election Commission, Rajasthan',
    secUrl: 'https://sec.rajasthan.gov.in',
    lastCycleNote: '2020–2025 Municipal Elections (All 10 Corporation Mayors indexed)'
  },
  {
    state: 'Karnataka',
    type: 'State',
    municipalCorporations: 18,
    municipalCouncils: 179,
    nagarPanchayats: 118,
    totalULBs: 315,
    totalWards: 6850,
    secName: 'Karnataka State Election Commission',
    secUrl: 'https://karsec.gov.in',
    lastCycleNote: 'City Corporations & Town Municipalities (Serving Mayors indexed)'
  },
  {
    state: 'Gujarat',
    type: 'State',
    municipalCorporations: 17,
    municipalCouncils: 156,
    nagarPanchayats: 0,
    totalULBs: 173,
    totalWards: 4850,
    secName: 'State Election Commission, Gujarat',
    secUrl: 'https://sec.gujarat.gov.in',
    lastCycleNote: '2021–2026 Corporation & Nagarpalika Elections (All serving Mayors indexed)'
  },
  {
    state: 'Bihar',
    type: 'State',
    municipalCorporations: 19,
    municipalCouncils: 88,
    nagarPanchayats: 154,
    totalULBs: 261,
    totalWards: 4600,
    secName: 'State Election Commission, Bihar',
    secUrl: 'https://sec.bihar.gov.in',
    lastCycleNote: '2022–2023 Direct Municipal Polls (All 19 Corporation Mayors indexed)'
  },
  {
    state: 'Kerala',
    type: 'State',
    municipalCorporations: 6,
    municipalCouncils: 87,
    nagarPanchayats: 0,
    totalULBs: 93,
    totalWards: 3510,
    secName: 'State Election Commission, Kerala',
    secUrl: 'https://sec.kerala.gov.in',
    lastCycleNote: 'Kollam Corporation 56/56 divisions + all 6 Corporation Mayors indexed'
  },
  {
    state: 'Andhra Pradesh',
    type: 'State',
    municipalCorporations: 17,
    municipalCouncils: 77,
    nagarPanchayats: 29,
    totalULBs: 123,
    totalWards: 3450,
    secName: 'Andhra Pradesh State Election Commission',
    secUrl: 'https://sec.ap.gov.in',
    lastCycleNote: 'GVMC 98/98 & Vijayawada 64/64 wards + all 17 Corporation Mayors indexed'
  },
  {
    state: 'Telangana',
    type: 'State',
    municipalCorporations: 12,
    municipalCouncils: 129,
    nagarPanchayats: 0,
    totalULBs: 141,
    totalWards: 3350,
    secName: 'Telangana State Election Commission',
    secUrl: 'https://tsec.gov.in',
    lastCycleNote: 'GHMC Hyderabad 150/150 wards + serving Corporation Mayors indexed'
  },
  {
    state: 'Punjab',
    type: 'State',
    municipalCorporations: 14,
    municipalCouncils: 109,
    nagarPanchayats: 44,
    totalULBs: 167,
    totalWards: 3250,
    secName: 'State Election Commission, Punjab',
    secUrl: 'https://sec.punjab.gov.in',
    lastCycleNote: '2021–2025 Municipal Elections (All serving Corporation Mayors indexed)'
  },
  {
    state: 'Chhattisgarh',
    type: 'State',
    municipalCorporations: 14,
    municipalCouncils: 44,
    nagarPanchayats: 112,
    totalULBs: 170,
    totalWards: 3220,
    secName: 'Chhattisgarh State Election Commission',
    secUrl: 'https://cgsec.gov.in',
    lastCycleNote: '2025 Statewide Nikay Elections (All 14 Corporation Mayors indexed)'
  },
  {
    state: 'West Bengal',
    type: 'State',
    municipalCorporations: 7,
    municipalCouncils: 121,
    nagarPanchayats: 0,
    totalULBs: 128,
    totalWards: 3150,
    secName: 'West Bengal State Election Commission',
    secUrl: 'https://wbsec.org',
    lastCycleNote: 'Kolkata KMC 144/144, Siliguri 47/47, Chandernagore 33/33 + Mayors indexed'
  },
  {
    state: 'Odisha',
    type: 'State',
    municipalCorporations: 6,
    municipalCouncils: 48,
    nagarPanchayats: 61,
    totalULBs: 115,
    totalWards: 2050,
    secName: 'State Election Commission, Odisha',
    secUrl: 'https://sec.odisha.gov.in',
    lastCycleNote: '2022 Polls (108 Municipality & NAC Chairpersons across 30 districts + Mayors)'
  },
  {
    state: 'Haryana',
    type: 'State',
    municipalCorporations: 11,
    municipalCouncils: 23,
    nagarPanchayats: 56,
    totalULBs: 90,
    totalWards: 1650,
    secName: 'State Election Commission, Haryana',
    secUrl: 'https://secharyana.gov.in',
    lastCycleNote: '2025 Municipal Corporation Elections (All 11 Corporation Mayors indexed)'
  },
  {
    state: 'Assam',
    type: 'State',
    municipalCorporations: 3,
    municipalCouncils: 80,
    nagarPanchayats: 22,
    totalULBs: 105,
    totalWards: 1320,
    secName: 'Assam State Election Commission',
    secUrl: 'https://sec.assam.gov.in',
    lastCycleNote: '2022–2024 ULB Polls (Guwahati, Dibrugarh & Silchar Mayors indexed)'
  },
  {
    state: 'Jammu and Kashmir',
    type: 'Union Territory',
    municipalCorporations: 2,
    municipalCouncils: 19,
    nagarPanchayats: 57,
    totalULBs: 78,
    totalWards: 1145,
    secName: 'State Election Commission, Jammu & Kashmir',
    secUrl: 'https://secjk.nic.in',
    lastCycleNote: 'Srinagar & Jammu Corporations + 76 Municipal Councils/Committees'
  },
  {
    state: 'Uttarakhand',
    type: 'State',
    municipalCorporations: 11,
    municipalCouncils: 43,
    nagarPanchayats: 46,
    totalULBs: 100,
    totalWards: 1120,
    secName: 'State Election Commission, Uttarakhand',
    secUrl: 'https://sec.uk.gov.in',
    lastCycleNote: '2025 Urban Local Body Polls (All 11 Corporation Mayors indexed)'
  },
  {
    state: 'Jharkhand',
    type: 'State',
    municipalCorporations: 9,
    municipalCouncils: 20,
    nagarPanchayats: 21,
    totalULBs: 50,
    totalWards: 1020,
    secName: 'State Election Commission, Jharkhand',
    secUrl: 'https://sec.jharkhand.gov.in',
    lastCycleNote: '9 Municipal Corporations & 41 Councils/Nagar Panchayats (Mayors indexed)'
  },
  {
    state: 'Himachal Pradesh',
    type: 'State',
    municipalCorporations: 8,
    municipalCouncils: 29,
    nagarPanchayats: 24,
    totalULBs: 61,
    totalWards: 540,
    secName: 'State Election Commission, Himachal Pradesh',
    secUrl: 'https://sechimachal.nic.in',
    lastCycleNote: 'Shimla, Dharamshala, Solan, Mandi, Palampur & newer Corporations indexed'
  },
  {
    state: 'Nagaland',
    type: 'State',
    municipalCorporations: 0,
    municipalCouncils: 3,
    nagarPanchayats: 36,
    totalULBs: 39,
    totalWards: 418,
    secName: 'Nagaland State Election Commission',
    secUrl: 'https://sec.nagaland.gov.in',
    lastCycleNote: '2024 Historic ULB Elections across Kohima, Dimapur, Mokokchung & 36 Town Councils'
  },
  {
    state: 'Tripura',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 13,
    nagarPanchayats: 6,
    totalULBs: 20,
    totalWards: 334,
    secName: 'State Election Commission, Tripura',
    secUrl: 'https://sec.tripura.gov.in',
    lastCycleNote: 'Agartala Municipal Corporation Mayor + 19 Municipal Councils & Nagar Panchayats'
  },
  {
    state: 'Manipur',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 9,
    nagarPanchayats: 17,
    totalULBs: 27,
    totalWards: 310,
    secName: 'Manipur State Election Commission',
    secUrl: 'https://secmanipur.nic.in',
    lastCycleNote: 'Imphal Municipal Corporation + 26 Councils & Nagar Panchayats'
  },
  {
    state: 'Mizoram',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 1,
    nagarPanchayats: 0,
    totalULBs: 2,
    totalWards: 264,
    secName: 'Mizoram State Election Commission',
    secUrl: 'https://sec.mizoram.gov.in',
    lastCycleNote: 'Aizawl Municipal Corporation Mayor + Lunglei Municipal Council & Local Councils'
  },
  {
    state: 'Delhi (NCT)',
    type: 'Union Territory',
    municipalCorporations: 1,
    municipalCouncils: 0,
    nagarPanchayats: 0,
    totalULBs: 1,
    totalWards: 250,
    secName: 'State Election Commission, NCT of Delhi',
    secUrl: 'https://sec.delhi.gov.in',
    lastCycleNote: '100% Complete — All 250 / 250 MCD Wards indexed across 11 Revenue Districts'
  },
  {
    state: 'Goa',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 13,
    nagarPanchayats: 0,
    totalULBs: 14,
    totalWards: 212,
    secName: 'Goa State Election Commission',
    secUrl: 'https://sec.goa.gov.in',
    lastCycleNote: 'Corporation of the City of Panaji (CCP) Mayor + 13 Municipal Councils'
  },
  {
    state: 'Meghalaya',
    type: 'State',
    municipalCorporations: 0,
    municipalCouncils: 6,
    nagarPanchayats: 0,
    totalULBs: 6,
    totalWards: 175,
    secName: 'Meghalaya Urban Affairs & Municipal Boards',
    secUrl: 'https://megurban.gov.in',
    lastCycleNote: 'Shillong, Tura, Jowai, Williamnagar, Baghmara & Resubelpara Municipal Boards'
  },
  {
    state: 'Puducherry',
    type: 'Union Territory',
    municipalCorporations: 0,
    municipalCouncils: 5,
    nagarPanchayats: 0,
    totalULBs: 5,
    totalWards: 122,
    secName: 'State Election Commission, Puducherry',
    secUrl: 'https://sec.py.gov.in',
    lastCycleNote: 'Puducherry, Oulgaret, Karaikal, Mahe & Yanam Municipalities'
  },
  {
    state: 'Arunachal Pradesh',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 1,
    nagarPanchayats: 0,
    totalULBs: 2,
    totalWards: 84,
    secName: 'State Election Commission, Arunachal Pradesh',
    secUrl: 'https://sec.arunachal.gov.in',
    lastCycleNote: 'Itanagar Municipal Corporation Mayor + Pasighat Municipal Council'
  },
  {
    state: 'Sikkim',
    type: 'State',
    municipalCorporations: 1,
    municipalCouncils: 1,
    nagarPanchayats: 5,
    totalULBs: 7,
    totalWards: 53,
    secName: 'Sikkim State Election Commission',
    secUrl: 'https://secsikkim.in',
    lastCycleNote: 'Gangtok Municipal Corporation Mayor + Namchi Council & 5 Nagar Panchayats'
  },
  {
    state: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'Union Territory',
    municipalCorporations: 0,
    municipalCouncils: 3,
    nagarPanchayats: 0,
    totalULBs: 3,
    totalWards: 45,
    secName: 'Election Commission for UTs (DNH & DD)',
    secUrl: 'https://ddd.gov.in',
    lastCycleNote: 'Silvassa, Daman & Diu Municipal Councils'
  },
  {
    state: 'Chandigarh',
    type: 'Union Territory',
    municipalCorporations: 1,
    municipalCouncils: 0,
    nagarPanchayats: 0,
    totalULBs: 1,
    totalWards: 35,
    secName: 'State Election Commission, UT Chandigarh',
    secUrl: 'https://secchd.gov.in',
    lastCycleNote: '100% Complete — All 35 / 35 MCC Wards indexed'
  },
  {
    state: 'Ladakh',
    type: 'Union Territory',
    municipalCorporations: 0,
    municipalCouncils: 2,
    nagarPanchayats: 0,
    totalULBs: 2,
    totalWards: 26,
    secName: 'Election Authority, UT of Ladakh',
    secUrl: 'https://ladakh.nic.in',
    lastCycleNote: 'Leh & Kargil Municipal Committees'
  },
  {
    state: 'Andaman and Nicobar Islands',
    type: 'Union Territory',
    municipalCorporations: 0,
    municipalCouncils: 1,
    nagarPanchayats: 0,
    totalULBs: 1,
    totalWards: 24,
    secName: 'Election Commission for UTs (A&N Islands)',
    secUrl: 'https://andaman.gov.in',
    lastCycleNote: 'Sri Vijaya Puram (Port Blair) Municipal Council — 24 Wards'
  },
  {
    state: 'Lakshadweep',
    type: 'Union Territory',
    municipalCorporations: 0,
    municipalCouncils: 0,
    nagarPanchayats: 0,
    totalULBs: 0,
    totalWards: 0,
    secName: 'Election Commission for UTs (Lakshadweep)',
    secUrl: 'https://lakshadweep.gov.in',
    lastCycleNote: 'No statutory Urban Local Bodies (governed via Island Village Dweep Panchayats)'
  }
];

export const TOTAL_NATIONAL_ULB_WARDS = STATE_ULB_CENSUS_2026.reduce(
  (sum, row) => sum + row.totalWards,
  0
);

export const TOTAL_NATIONAL_ULBS = STATE_ULB_CENSUS_2026.reduce(
  (sum, row) => sum + row.totalULBs,
  0
);

const secByStateMap = new Map<string, { name: string; url: string }>();
for (const row of STATE_ULB_CENSUS_2026) {
  secByStateMap.set(row.state.toLowerCase(), { name: row.secName, url: row.secUrl });
}

export function getSecPortalForState(stateName: string): { name: string; url: string } {
  const key = (stateName || '').toLowerCase().trim();
  return (
    secByStateMap.get(key) || {
      name: 'Ministry of Housing & Urban Affairs / State Election Commission',
      url: 'https://mohua.gov.in'
    }
  );
}
