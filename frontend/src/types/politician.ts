export type DataIntegrityState = 
  | 'DECLARED_VALUE'              // Sourced, non-zero verified value
  | 'DECLARED_ZERO'               // Explicitly declared as Nil / Zero in official sworn affidavit
  | 'NOT_DISCLOSED'               // Field omitted or not provided in affidavit schedule
  | 'NOT_APPLICABLE'              // Field genuinely does not apply (e.g. spouse for unmarried candidate)
  | 'NOT_REPORTED_BY_SOURCE'      // Platform (e.g. PRS) explicitly does not track or report this metric
  | 'UNVERIFIED';                 // Data point unconfirmed or awaiting primary record proof

export type VerificationStatus = 
  | 'VERIFIED'            // Audited against primary PDF affidavit / official gazette / authenticated PRS record
  | 'PARTIALLY_VERIFIED'  // Roster/seat verified or cross-referenced via secondary aggregator awaiting specific schedule audit
  | 'OUTDATED'            // Verified for a prior election cycle whose statutory term has ended (historical record)
  | 'UNVERIFIED';         // Unconfirmed claim / not published by authoritative tracker

export type FactVerificationStatus =
  | 'verified'
  | 'unverified'
  | 'disputed'
  | 'outdated'
  | 'unavailable';

export type SourceType = 'primary' | 'secondary';

export type RecordLifecycleStatus =
  | 'ACTIVE'
  | 'VACANT'
  | 'HISTORICAL_TERM_ENDED'
  | 'PLACEHOLDER_UNVERIFIED';

export interface SourceRegistryEntry {
  id: string;
  name: string;
  publisher: string;
  url: string;
  sourceType: SourceType;
  license: string;
  commercialUseAllowed: boolean;
  retrievalDate: string;
  coverageScope: string;
  notes: string;
}

export interface VerifiedFact<T = string | number> {
  field: string;
  value: T | null;
  formattedDisplay: string;
  unit?: string;
  asOfDate: string | null;
  sourceName: string;
  sourceType: SourceType;
  sourceUrl: string | null;
  documentReference: string | null;
  retrievedAt: string;
  verificationStatus: FactVerificationStatus;
  notes?: string;
}

export type LegislativeChamber = 
  | 'LOK_SABHA'
  | 'RAJYA_SABHA'
  | 'STATE_VIDHAN_SABHA'
  | 'MAHARASHTRA_VIDHAN_SABHA'
  | 'VIDHAN_PARISHAD'
  | 'MUNICIPAL_CORPORATION'
  | 'GRAM_PANCHAYAT';

export type RepresentativeCategory =
  | 'LOK_SABHA_MP'
  | 'RAJYA_SABHA_MP'
  | 'MLA'
  | 'MLC'
  | 'NAGARSEVAK'
  | 'PANCHAYAT_REP';

export type GovernanceTier = 
  | 'TIER_1_NATIONAL'             // Higher Officials: Prime Minister, Union Cabinet Ministers, Opposition Leaders
  | 'TIER_2_STATE_REGIONAL'        // Medium Level: Chief Ministers, State Ministers, Members of Parliament (MPs)
  | 'TIER_3_LOCAL_GRASSROOTS'     // Lower Level: Members of Legislative Assembly (MLAs), MLCs, Municipal Corporators, Panchayat Reps
  | 'TIER_3_LOCAL_CIVIC';         // Alias for Local & Civic Assembly representatives

export interface TraceableMetric<T = string | number> {
  value: T | null;
  formattedDisplay: string;
  state: DataIntegrityState;
  sourceDocTitle: string;
  sourceUrl: string;
  sourcePageOrItem: string; // e.g. "Part A, Item 7(i), Page 12"
  declarationDate: string;  // Original declaration or sessional publication date
  lastVerifiedDate: string; // Date checked by NetaLens research audit
  verificationStatus: VerificationStatus;
  reportingPeriod?: string; // Period covered (e.g. "June 2019 – February 2024")
  notes?: string;
}

export interface EducationRecord {
  degree: TraceableMetric<string>;
  institution: TraceableMetric<string>;
  declaredYear: TraceableMetric<number>;
}

export interface FinancialRecord {
  totalAssets: TraceableMetric<number>;
  movableAssetsSelf: TraceableMetric<number>;
  movableAssetsSpouse: TraceableMetric<number>;
  immovableAssetsSelf: TraceableMetric<number>;
  immovableAssetsSpouse: TraceableMetric<number>;
  totalAssetsSpouse?: TraceableMetric<number>;
  totalLiabilitiesSelf: TraceableMetric<number>;
  totalLiabilitiesSpouse: TraceableMetric<number>;
  primaryIncomeSource: TraceableMetric<string>;
}

export interface LegalCharge {
  section: string;
  act: string;
  description: string;
  isCognizable: boolean;
  isConviction: boolean;
  courtDetails?: string;
  caseNumber?: string;
  policeStation?: string;
  firNumber?: string;
}

export interface LegalRecord {
  totalCases: TraceableMetric<number>;
  pendingCases: TraceableMetric<number>;
  convictions: TraceableMetric<number>;
  chargesFramed: TraceableMetric<number>;
  cases: LegalCharge[];
  sourceDocTitle: string;
  sourceUrl: string;
  sourcePageOrItem: string;
  declarationDate: string;
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
}

export interface LegislativeMetric {
  chamber: LegislativeChamber;
  chamberDisplayName: string; // e.g. "17th Lok Sabha" or "Maharashtra Vidhan Sabha"
  term: string; // e.g. "June 2019 - February 2024"
  reportingPeriod: string;
  attendancePercentage: TraceableMetric<number>;
  chamberAverageAttendance: number | null;
  stateAverageAttendance?: number | null;
  debatesCount: TraceableMetric<number>;
  chamberAverageDebates: number | null;
  questionsAsked: TraceableMetric<number>;
  chamberAverageQuestions: number | null;
  privateMemberBills: TraceableMetric<number>;
  sourceDocTitle: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  notes?: string;
}

export interface PoliticianProfile {
  id: string;
  slug: string;
  fullName: string;
  vernacularName: string; // Native Indian script (Hindi, Marathi, Tamil, Telugu, Kannada, Bengali, etc.)
  photoUrl: string;
  partyName: string;
  partyAbbreviation: string;
  partySymbolName: string;
  partyColorHex: string;
  constituencyName: string;
  constituencyType:
    | 'Lok Sabha'
    | 'Vidhan Sabha'
    | 'Rajya Sabha'
    | 'Vidhan Parishad'
    | 'Municipal Body'
    | 'Gram Panchayat';
  constituencyNumber: number;
  representativeCategory?: RepresentativeCategory;
  stateName?: string;
  districtName?: string;
  cityOrPlace?: string;
  keyAreas?: string[];
  governanceTier: GovernanceTier;
  currentDesignation: string;
  age: number;
  gender: string;
  education: EducationRecord;
  finances: FinancialRecord;
  legal: LegalRecord;
  legislative?: LegislativeMetric;
  primaryAffidavitUrl: string;
  primaryAffidavitDocTitle: string;
  affidavitFilingDate: string;
  lastAuditedDate: string;
  profileVerificationStatus: VerificationStatus;
  recordStatus?: RecordLifecycleStatus;
  termCycleNote?: string;
  isDemonstrationPilotRecord: boolean;
  verificationAuditSummary: string;
}

export interface ConstituencySummary {
  id?: string;
  slug?: string;
  name: string;
  type:
    | 'Lok Sabha'
    | 'Vidhan Sabha'
    | 'Rajya Sabha'
    | 'Vidhan Parishad'
    | 'Municipal Body'
    | 'Gram Panchayat';
  seatNumber?: number;
  stateName?: string;
  districtName?: string;
  cityOrPlace?: string;
  reservationStatus?: 'GENERAL' | 'General' | 'SC' | 'ST';
  keyAreas: string[];
  voterCountEstimate: string;
  electorateSize?: number;
  candidatesCount: number;
  prominentCandidates: string[];
}

export interface DistrictEntry {
  name: string;
  headquarters: string;
  majorCitiesAndPlaces: string[];
  lokSabhaSeats: string[];
  assemblySeatsSample: string[];
}

export interface IndiaStateUT {
  code: string;
  slug: string;
  name: string;
  nativeName: string;
  type: 'State' | 'Union Territory';
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast' | 'Islands';
  capital: string;
  lokSabhaSeats: number;
  vidhanSabhaSeats: number;
  rajyaSabhaSeats: number;
  totalDistricts: number;
  electorateEstimate: string;
  majorLanguages: string[];
  districts: DistrictEntry[];
}

export interface PoliticalPartyRecord {
  id: string;
  slug: string;
  name: string;
  abbreviation: string;
  eci_recognized_status: 'NATIONAL_PARTY' | 'STATE_PARTY' | 'REGISTERED_UNRECOGNIZED';
  official_symbol_name: string;
  color_hex: string;
  founded_year: number;
  headquarters: string;
  primary_states: string[];
  ideology: string;
  leadership: string;
}

export interface PoliticalActivity {
  id: string;
  politician_id: string;
  politician_name?: string;
  politician_slug?: string;
  activity_type: string;
  title: string;
  summary: string;
  category: string;
  source_id?: string;
  source_url: string;
  source_publisher: string;
  published_at: string;
  discovered_at: string;
  last_verified_at: string;
  verification_status: string;
  is_official_record: boolean;
  external_reference_id?: string;
  metadata_json?: string;
}

export interface IngestionJobRecord {
  id: string;
  worker_name: string;
  status: string;
  started_at: string;
  completed_at?: string;
  records_ingested: number;
  records_updated: number;
  errors_count: number;
  last_successful_sync?: string;
  error_summary?: string;
}

export interface IngestionPipelineStatus {
  jobs: IngestionJobRecord[];
  total_activities: number;
  active_workers: string[];
  last_sync_time?: string;
}

export interface EntityMatchResult {
  matched: boolean;
  politician_id?: string;
  politician_slug?: string;
  politician_name?: string;
  confidence: number;
  match_reason: string;
  requires_review: boolean;
}

