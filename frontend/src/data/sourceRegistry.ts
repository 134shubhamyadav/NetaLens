import {
  FactVerificationStatus,
  PoliticianProfile,
  SourceRegistryEntry,
  SourceType,
  TraceableMetric,
  VerifiedFact
} from '@/types/politician';

/**
 * NetaLens Canonical Source Registry
 * ----------------------------------
 * Distinguishes primary statutory government records from secondary research
 * and civic trackers, with explicit licensing and retrieval metadata.
 * NetaLens never invents document URLs or claims primary verification where only
 * a generic portal index or secondary dataset exists.
 */
export const SOURCE_REGISTRY: Record<string, SourceRegistryEntry> = {
  ECI_AFFIDAVIT_PORTAL: {
    id: 'ECI_AFFIDAVIT_PORTAL',
    name: 'Election Commission of India — Candidate Affidavit Portal (Form 26)',
    publisher: 'Election Commission of India (ECI)',
    url: 'https://affidavit.eci.gov.in/',
    sourceType: 'primary',
    license: 'Public Statutory Disclosure (Government of India — Rule 4A, Conduct of Elections Rules, 1961)',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: 'Lok Sabha, Rajya Sabha, and State/UT Vidhan Sabha candidate sworn affidavits',
    notes:
      'Portal-level URL confirms the authoritative repository; individual PDF document URLs are required for field-level primary verification.'
  },
  DIGITAL_SANSAD_LS: {
    id: 'DIGITAL_SANSAD_LS',
    name: 'Digital Sansad — 18th Lok Sabha Member Directory',
    publisher: 'Lok Sabha Secretariat, Parliament of India',
    url: 'https://sansad.in/ls',
    sourceType: 'primary',
    license: 'Public Parliamentary Record (Government of India)',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: '543 Lok Sabha parliamentary constituencies and serving MPs',
    notes: 'Primary constitutional roster for House of the People membership and parliamentary proceedings.'
  },
  DIGITAL_SANSAD_RS: {
    id: 'DIGITAL_SANSAD_RS',
    name: 'Digital Sansad — Rajya Sabha Member Directory',
    publisher: 'Rajya Sabha Secretariat, Parliament of India',
    url: 'https://sansad.in/rs',
    sourceType: 'primary',
    license: 'Public Parliamentary Record (Government of India)',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: '233 elected Rajya Sabha seats (excludes 12 nominated members in elected totals)',
    notes: 'Primary constitutional roster for Council of States membership.'
  },
  NEVA_LEGISLATURES: {
    id: 'NEVA_LEGISLATURES',
    name: 'National e-Vidhan Application (NeVA) & State Legislature Portals',
    publisher: 'Ministry of Parliamentary Affairs / Respective State Legislatures',
    url: 'https://neva.gov.in/',
    sourceType: 'primary',
    license: 'Public Government Portal',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: '4,123 State/UT Vidhan Sabha seats and 426 Vidhan Parishad (MLC) seats across 6 bicameral states',
    notes: 'Coverage of individual proceedings and attendance varies significantly across State Assemblies.'
  },
  MOHUA_SEC_ULB: {
    id: 'MOHUA_SEC_ULB',
    name: 'Ministry of Housing & Urban Affairs (MoHUA) & State Election Commissions (SECs)',
    publisher: 'MoHUA & Respective State/UT Election Commissions',
    url: 'https://mohua.gov.in/',
    sourceType: 'primary',
    license: 'Public Government Records (State-specific SEC publication terms)',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: 'Urban Local Bodies (Municipal Corporations, Councils, Nagar Panchayats) and ward election rolls',
    notes:
      'National ward-position census (98,220) is an indicative position count, not a verified live headcount of currently serving councillors.'
  },
  MOPR_EGRAMSWARAJ: {
    id: 'MOPR_EGRAMSWARAJ',
    name: 'eGramSwaraj — Ministry of Panchayati Raj Directory',
    publisher: 'Ministry of Panchayati Raj, Government of India',
    url: 'https://egramswaraj.gov.in/',
    sourceType: 'primary',
    license: 'Public Government Portal',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: 'Indicative ~24,04,000 three-tier Panchayati Raj representatives nationwide',
    notes: 'Approximate reported headcount; NetaLens indexes only named verified sample entries.'
  },
  PRS_MP_TRACK: {
    id: 'PRS_MP_TRACK',
    name: 'PRS Legislative Research — MP Track',
    publisher: 'PRS Legislative Research (Institute for Policy Research Studies)',
    url: 'https://prsindia.org/mptrack',
    sourceType: 'secondary',
    license: 'Secondary Non-Profit Research Compilation (Attribution Required; verify commercial reuse terms with PRS)',
    commercialUseAllowed: false,
    retrievalDate: '2026-12-08',
    coverageScope: 'Lok Sabha & Rajya Sabha sessional attendance, debates, questions, and Private Member Bills',
    notes:
      'PRS explicitly excludes Prime Minister, Ministers, and Presiding Officers from daily attendance/questions metrics.'
  },
  PIB_GOV_IN: {
    id: 'PIB_GOV_IN',
    name: 'Press Information Bureau (PIB)',
    publisher: 'Ministry of Information & Broadcasting, Government of India',
    url: 'https://pib.gov.in/',
    sourceType: 'primary',
    license: 'Public Government Press Releases',
    commercialUseAllowed: true,
    retrievalDate: '2026-12-08',
    coverageScope: 'Union Cabinet decisions and ministerial policy announcements',
    notes: 'Individual release URLs (PRID) are required to mark an activity record as primary-verified.'
  }
};

const GENERIC_PORTAL_URLS = new Set([
  'https://affidavit.eci.gov.in',
  'https://affidavit.eci.gov.in/',
  'https://sansad.in/ls',
  'https://sansad.in/rs',
  'https://neva.gov.in',
  'https://neva.gov.in/',
  'https://prsindia.org/mptrack',
  'https://pib.gov.in',
  'https://pib.gov.in/',
  'https://mohua.gov.in',
  'https://mohua.gov.in/',
  'https://egramswaraj.gov.in',
  'https://egramswaraj.gov.in/'
]);

export function isGenericPortalUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const trimmed = url.trim().toLowerCase();
  return GENERIC_PORTAL_URLS.has(trimmed);
}

export function inferSourceType(url: string | null | undefined, title?: string): SourceType {
  const combined = `${url || ''} ${title || ''}`.toLowerCase();
  if (
    combined.includes('prsindia.org') ||
    combined.includes('myneta.info') ||
    combined.includes('adrindia.org') ||
    combined.includes('wikipedia.org')
  ) {
    return 'secondary';
  }
  return 'primary';
}

export function mapMetricToFactStatus(metric: TraceableMetric<unknown>): FactVerificationStatus {
  if (
    metric.value === null &&
    metric.state !== 'DECLARED_ZERO' &&
    metric.state !== 'NOT_APPLICABLE'
  ) {
    return 'unavailable';
  }
  if (metric.state === 'UNVERIFIED' || metric.verificationStatus === 'UNVERIFIED') {
    return 'unverified';
  }
  if (metric.verificationStatus === 'OUTDATED') {
    return 'outdated';
  }
  if (metric.verificationStatus === 'VERIFIED' && !isGenericPortalUrl(metric.sourceUrl)) {
    return 'verified';
  }
  return 'unverified';
}

export function metricToVerifiedFact<T>(
  field: string,
  metric: TraceableMetric<T>,
  unit?: string
): VerifiedFact<T> {
  const hasSpecificDoc = !isGenericPortalUrl(metric.sourceUrl);
  return {
    field,
    value: metric.value,
    formattedDisplay: metric.formattedDisplay,
    unit,
    asOfDate: metric.declarationDate || null,
    sourceName: metric.sourceDocTitle,
    sourceType: inferSourceType(metric.sourceUrl, metric.sourceDocTitle),
    sourceUrl: metric.sourceUrl || null,
    documentReference: hasSpecificDoc
      ? metric.sourcePageOrItem
      : `${metric.sourcePageOrItem} (portal-level reference — individual PDF link pending)`,
    retrievedAt: metric.lastVerifiedDate,
    verificationStatus: mapMetricToFactStatus(metric),
    notes: metric.notes
  };
}

/**
 * Extracts structured, field-level VerifiedFact provenance records for a representative.
 */
export function extractVerifiedFacts(profile: PoliticianProfile): VerifiedFact<string | number>[] {
  const facts: VerifiedFact<string | number>[] = [
    metricToVerifiedFact('finances.totalAssets', profile.finances.totalAssets, 'INR'),
    metricToVerifiedFact('finances.movableAssetsSelf', profile.finances.movableAssetsSelf, 'INR'),
    metricToVerifiedFact('finances.immovableAssetsSelf', profile.finances.immovableAssetsSelf, 'INR'),
    metricToVerifiedFact('finances.movableAssetsSpouse', profile.finances.movableAssetsSpouse, 'INR'),
    metricToVerifiedFact('finances.immovableAssetsSpouse', profile.finances.immovableAssetsSpouse, 'INR'),
    metricToVerifiedFact('finances.totalLiabilitiesSelf', profile.finances.totalLiabilitiesSelf, 'INR'),
    metricToVerifiedFact('finances.totalLiabilitiesSpouse', profile.finances.totalLiabilitiesSpouse, 'INR'),
    metricToVerifiedFact('legal.totalCases', profile.legal.totalCases, 'cases'),
    metricToVerifiedFact('legal.pendingCases', profile.legal.pendingCases, 'cases'),
    metricToVerifiedFact('legal.chargesFramed', profile.legal.chargesFramed, 'cases'),
    metricToVerifiedFact('legal.convictions', profile.legal.convictions, 'cases'),
    metricToVerifiedFact('education.degree', profile.education.degree),
    metricToVerifiedFact('education.institution', profile.education.institution)
  ];

  if (profile.legislative) {
    facts.push(
      metricToVerifiedFact('legislative.attendancePercentage', profile.legislative.attendancePercentage, '%'),
      metricToVerifiedFact('legislative.debatesCount', profile.legislative.debatesCount, 'debates'),
      metricToVerifiedFact('legislative.questionsAsked', profile.legislative.questionsAsked, 'questions'),
      metricToVerifiedFact('legislative.privateMemberBills', profile.legislative.privateMemberBills, 'bills')
    );
  }

  return facts;
}
