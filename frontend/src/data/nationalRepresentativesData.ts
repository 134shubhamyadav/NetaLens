import { RepresentativeCategory } from '@/types/politician';

export type RepresentativeTierLevel =
  | 'UNION_PARLIAMENT'
  | 'STATE_LEGISLATURE'
  | 'URBAN_LOCAL_BODY'
  | 'RURAL_LOCAL_BODY';

export interface RepresentativeCategoryRecord {
  rank: number;
  id: string;
  categoryKey: RepresentativeCategory;
  category: string;
  shortLabel: string;
  tierLevel: RepresentativeTierLevel;
  tierLabel: string;
  totalPositions: number;
  formattedPositions: string;
  isApproximate: boolean;
  countingBasis: string;
  includedPositions: string;
  shareOfGrandTotalPercent: number;
  sourceLabel: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  exploreHref: string;
  exploreLabel: string;
  notes?: string;
}

export interface CategoryBreakdownEntry {
  id: string;
  category: string;
  includedPositions: string;
  combinedPositions: number;
  formattedCombined: string;
  isApproximate: boolean;
  countingBasis: string;
  tierLevel: RepresentativeTierLevel;
}

export interface ExcludedOfficeEntry {
  office: string;
  reason: string;
}

export interface RepresentativeDataSource {
  name: string;
  shortName: string;
  url: string;
  scope: string;
}

export interface NationalRepresentativesDataset {
  title: string;
  subtitle: string;
  asOfYear: number;
  grandTotal: number;
  formattedGrandTotal: string;
  isIndicativeCombined: boolean;
  categories: RepresentativeCategoryRecord[];
  breakdownByCategory: CategoryBreakdownEntry[];
  tierRollups: {
    id: RepresentativeTierLevel;
    label: string;
    total: number;
    formattedTotal: string;
    isApproximate: boolean;
    summary: string;
  }[];
  importantNotice: {
    headline: string;
    summary: string;
    caveats: {
      category: string;
      basis: string;
      detail: string;
    }[];
  };
  notSeparatelyAdded: {
    headline: string;
    explanation: string;
    offices: ExcludedOfficeEntry[];
  };
  sources: RepresentativeDataSource[];
}

export function formatIndianNumber(value: number): string {
  return value.toLocaleString('en-IN');
}

export const GRAND_TOTAL_REPRESENTATIVES_2026 = 2507545;

export const NATIONAL_REPRESENTATIVES_2026: NationalRepresentativesDataset = {
  title: 'India: Category-wise Total Political Representatives',
  subtitle: 'Consolidated figures based on available 2026 data',
  asOfYear: 2026,
  grandTotal: GRAND_TOTAL_REPRESENTATIVES_2026,
  formattedGrandTotal: '25,07,545 approx.',
  isIndicativeCombined: true,
  categories: [
    {
      rank: 1,
      id: 'lok-sabha-mps',
      categoryKey: 'LOK_SABHA_MP',
      category: 'Lok Sabha MPs',
      shortLabel: 'Lok Sabha MPs',
      tierLevel: 'UNION_PARLIAMENT',
      tierLabel: 'Union Parliament',
      totalPositions: 543,
      formattedPositions: '543',
      isApproximate: false,
      countingBasis: 'Directly elected constitutional seats',
      includedPositions: 'Directly elected Members of the House of the People across 28 States & 8 UTs',
      shareOfGrandTotalPercent: Number(((543 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(4)),
      sourceLabel: 'Election Commission of India / Lok Sabha Secretariat',
      officialPortalUrl: 'https://sansad.in/ls',
      officialPortalLabel: 'Digital Sansad (Lok Sabha)',
      exploreHref: '/politicians?category=LOK_SABHA_MP',
      exploreLabel: 'Inspect Lok Sabha MPs'
    },
    {
      rank: 2,
      id: 'rajya-sabha-mps-elected',
      categoryKey: 'RAJYA_SABHA_MP',
      category: 'Rajya Sabha MPs (elected)',
      shortLabel: 'Rajya Sabha MPs',
      tierLevel: 'UNION_PARLIAMENT',
      tierLabel: 'Union Parliament',
      totalPositions: 233,
      formattedPositions: '233',
      isApproximate: false,
      countingBasis: 'Elected seats (excludes 12 nominated)',
      includedPositions: 'Indirectly elected Members of the Council of States chosen by State & UT MLAs',
      shareOfGrandTotalPercent: Number(((233 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(4)),
      sourceLabel: 'Election Commission of India / Rajya Sabha Secretariat',
      officialPortalUrl: 'https://sansad.in/rs',
      officialPortalLabel: 'Digital Sansad (Rajya Sabha)',
      exploreHref: '/politicians?category=RAJYA_SABHA_MP',
      exploreLabel: 'Inspect Rajya Sabha MPs',
      notes: '12 Presidentially nominated seats are not included in the elected Rajya Sabha count (total chamber strength: 245).'
    },
    {
      rank: 3,
      id: 'mlas',
      categoryKey: 'MLA',
      category: 'MLAs',
      shortLabel: 'MLAs (Assemblies)',
      tierLevel: 'STATE_LEGISLATURE',
      tierLabel: 'State & UT Legislatures',
      totalPositions: 4123,
      formattedPositions: '4,123',
      isApproximate: false,
      countingBasis: 'Sanctioned Assembly constituencies',
      includedPositions: 'Members of Legislative Assemblies across 28 States and 3 Union Territories with legislatures (Delhi, Puducherry, Jammu & Kashmir)',
      shareOfGrandTotalPercent: Number(((4123 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(4)),
      sourceLabel: 'Election Commission of India / State Assemblies',
      officialPortalUrl: 'https://affidavit.eci.gov.in/',
      officialPortalLabel: 'ECI Affidavit Portal',
      exploreHref: '/politicians?category=MLA',
      exploreLabel: 'Inspect Verified MLAs'
    },
    {
      rank: 4,
      id: 'mlcs',
      categoryKey: 'MLC',
      category: 'MLCs',
      shortLabel: 'MLCs (6 States)',
      tierLevel: 'STATE_LEGISLATURE',
      tierLabel: 'State & UT Legislatures',
      totalPositions: 426,
      formattedPositions: '426',
      isApproximate: false,
      countingBasis: 'Sanctioned seats (6 bicameral states)',
      includedPositions: 'Members of State Legislative Councils in Uttar Pradesh (100), Maharashtra (78), Bihar (75), Karnataka (75), Andhra Pradesh (58), and Telangana (40)',
      shareOfGrandTotalPercent: Number(((426 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(4)),
      sourceLabel: 'Election Commission of India / State Legislative Councils',
      officialPortalUrl: 'https://www.vidhanparishad.up.gov.in',
      officialPortalLabel: 'State Legislative Council Portals',
      exploreHref: '/politicians?category=MLC',
      exploreLabel: 'Inspect Serving MLCs',
      notes: 'Represents sanctioned Legislative Council seat strength across India’s 6 bicameral states.'
    },
    {
      rank: 5,
      id: 'nagarsevaks-municipal-councillors',
      categoryKey: 'NAGARSEVAK',
      category: 'Nagarsevaks / Municipal Councillors',
      shortLabel: 'Nagarsevaks',
      tierLevel: 'URBAN_LOCAL_BODY',
      tierLabel: 'Urban Local Bodies',
      totalPositions: 98220,
      formattedPositions: '98,220',
      isApproximate: false,
      countingBasis: 'Ward-position count (not verified serving headcount)',
      includedPositions: 'Ward positions across Municipal Corporations, Municipal Councils, and Nagar Panchayats',
      shareOfGrandTotalPercent: Number(((98220 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(2)),
      sourceLabel: 'State Election Commissions / Ministry of Housing & Urban Affairs',
      officialPortalUrl: 'https://mohua.gov.in',
      officialPortalLabel: 'MoHUA & State Election Commissions',
      exploreHref: '/politicians?category=NAGARSEVAK',
      exploreLabel: 'Inspect Municipal Councillors',
      notes: 'Urban local body figure reflects sanctioned ward-position counts rather than a real-time verified count of currently serving councillors.'
    },
    {
      rank: 6,
      id: 'gram-panchayat-representatives',
      categoryKey: 'PANCHAYAT_REP',
      category: 'Gram Panchayat representatives (including Sarpanch / Pradhan)',
      shortLabel: 'Gram Panchayats',
      tierLevel: 'RURAL_LOCAL_BODY',
      tierLabel: 'Rural Local Bodies (PRI)',
      totalPositions: 2404000,
      formattedPositions: '24,04,000 approx.',
      isApproximate: true,
      countingBasis: 'Approximate reported headcount',
      includedPositions: 'Gram Panchayat members, Sarpanch/Pradhan, Block Panchayat, and Zilla Parishad members',
      shareOfGrandTotalPercent: Number(((2404000 / GRAND_TOTAL_REPRESENTATIVES_2026) * 100).toFixed(2)),
      sourceLabel: 'Ministry of Panchayati Raj / State Election Commissions',
      officialPortalUrl: 'https://egramswaraj.gov.in',
      officialPortalLabel: 'eGramSwaraj Live GP Directory',
      exploreHref: '/politicians?category=PANCHAYAT_REP',
      exploreLabel: 'Inspect Panchayat Leaders',
      notes: 'Approximate reported three-tier Panchayati Raj headcount across India’s rural local bodies.'
    }
  ],
  breakdownByCategory: [
    {
      id: 'mps',
      category: 'MPs',
      includedPositions: 'Lok Sabha + elected Rajya Sabha',
      combinedPositions: 776,
      formattedCombined: '776',
      isApproximate: false,
      countingBasis: '543 Lok Sabha + 233 elected Rajya Sabha seats',
      tierLevel: 'UNION_PARLIAMENT'
    },
    {
      id: 'mlas',
      category: 'MLAs',
      includedPositions: 'State and UT Legislative Assemblies',
      combinedPositions: 4123,
      formattedCombined: '4,123',
      isApproximate: false,
      countingBasis: 'Elected Vidhan Sabha constituencies',
      tierLevel: 'STATE_LEGISLATURE'
    },
    {
      id: 'mlcs',
      category: 'MLCs',
      includedPositions: 'State Legislative Councils',
      combinedPositions: 426,
      formattedCombined: '426',
      isApproximate: false,
      countingBasis: 'Sanctioned Vidhan Parishad seats',
      tierLevel: 'STATE_LEGISLATURE'
    },
    {
      id: 'nagarsevaks',
      category: 'Nagarsevaks',
      includedPositions: 'Municipal Corporations, Municipal Councils and Nagar Panchayats',
      combinedPositions: 98220,
      formattedCombined: '98,220',
      isApproximate: false,
      countingBasis: 'Ward-position count (not verified serving councillors)',
      tierLevel: 'URBAN_LOCAL_BODY'
    },
    {
      id: 'panchayat-representatives',
      category: 'Panchayat representatives',
      includedPositions: 'Gram Panchayat members, Sarpanch/Pradhan, Block Panchayat and Zilla Parishad members',
      combinedPositions: 2404000,
      formattedCombined: '24,04,000 approx.',
      isApproximate: true,
      countingBasis: 'Approximate reported headcount',
      tierLevel: 'RURAL_LOCAL_BODY'
    }
  ],
  tierRollups: [
    {
      id: 'UNION_PARLIAMENT',
      label: 'Union Parliament (MPs)',
      total: 776,
      formattedTotal: '776',
      isApproximate: false,
      summary: '543 Lok Sabha + 233 elected Rajya Sabha'
    },
    {
      id: 'STATE_LEGISLATURE',
      label: 'State & UT Legislatures',
      total: 4549,
      formattedTotal: '4,549',
      isApproximate: false,
      summary: '4,123 MLAs + 426 sanctioned MLC seats'
    },
    {
      id: 'URBAN_LOCAL_BODY',
      label: 'Urban Local Bodies',
      total: 98220,
      formattedTotal: '98,220',
      isApproximate: false,
      summary: 'Municipal Corporations, Councils & Nagar Panchayats'
    },
    {
      id: 'RURAL_LOCAL_BODY',
      label: 'Panchayati Raj (Rural)',
      total: 2404000,
      formattedTotal: '24,04,000 approx.',
      isApproximate: true,
      summary: 'Gram, Block Panchayat & Zilla Parishad reps'
    }
  ],
  importantNotice: {
    headline: 'Important Counting Methodology & Caveats',
    summary:
      '25,07,545 is an indicative combined figure, not an exact count of currently serving individual leaders.',
    caveats: [
      {
        category: 'Panchayat Representatives (24,04,000 approx.)',
        basis: 'Approximate reported headcount',
        detail:
          'The Panchayat figure is an approximate reported headcount across Gram Panchayat members, Sarpanch/Pradhan, Block Panchayat, and Zilla Parishad members.'
      },
      {
        category: 'Nagarsevaks / Municipal Councillors (98,220)',
        basis: 'Ward-position count',
        detail:
          'The urban figure is a ward-position count across Municipal Corporations, Municipal Councils, and Nagar Panchayats — not a verified count of currently serving councillors.'
      },
      {
        category: 'MLCs (426)',
        basis: 'Sanctioned seats',
        detail:
          'MLC figures represent sanctioned State Legislative Council seats across India’s six bicameral states, regardless of temporary vacancies.'
      }
    ]
  },
  notSeparatelyAdded: {
    headline: 'Not Separately Added (Anti-Double-Counting Rule)',
    explanation:
      'These executive and presiding positions are not added separately because they are additional offices held by people who may already be counted in the legislative or local-body categories above.',
    offices: [
      { office: 'Prime Minister', reason: 'Typically holds an elected Lok Sabha or Rajya Sabha MP seat.' },
      { office: 'Chief Ministers', reason: 'Typically holds an elected State/UT MLA or MLC seat.' },
      { office: 'Union & State Ministers', reason: 'Drawn from serving MPs, MLAs, or MLCs.' },
      { office: 'Mayors & Deputy Mayors', reason: 'Elected from among Municipal Councillors / Nagarsevaks.' },
      { office: 'Panchayat Presidents & Other Office-Bearers', reason: 'Already counted within Panchayat & local body representatives.' }
    ]
  },
  sources: [
    {
      name: 'Election Commission of India (ECI)',
      shortName: 'ECI',
      url: 'https://www.eci.gov.in',
      scope: 'Lok Sabha, Rajya Sabha, State/UT Legislative Assembly & Council seat structures'
    },
    {
      name: 'Digital Sansad — Parliament of India',
      shortName: 'Sansad',
      url: 'https://sansad.in',
      scope: 'Lok Sabha (543) & elected Rajya Sabha (233) parliamentary membership records'
    },
    {
      name: 'Ministry of Housing & Urban Affairs (MoHUA) & State Election Commissions',
      shortName: 'MoHUA / SECs',
      url: 'https://mohua.gov.in',
      scope: 'Urban local body ward counts (Municipal Corporations, Councils & Nagar Panchayats)'
    },
    {
      name: 'Ministry of Panchayati Raj (eGramSwaraj)',
      shortName: 'MoPR',
      url: 'https://egramswaraj.gov.in',
      scope: 'Three-tier Panchayati Raj Institutions (Gram, Block & Zilla Parishad) representative estimates'
    }
  ]
};
