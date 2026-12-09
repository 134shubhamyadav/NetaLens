import { PoliticianProfile, ConstituencySummary } from '@/types/politician';
import { TIERED_POLITICIANS } from './tieredPoliticians';

export const MUMBAI_CONSTITUENCIES: ConstituencySummary[] = [
  {
    name: 'Mumbai South',
    type: 'Lok Sabha',
    seatNumber: 31,
    keyAreas: ['Colaba', 'Nariman Point', 'Marine Drive', 'Malabar Hill', 'Byculla', 'Worli', 'Sewri'],
    voterCountEstimate: '15.2 Lakhs',
    candidatesCount: 14,
    prominentCandidates: ['Arvind Sawant (SS-UBT)', 'Yamini Jadhav (SHS)']
  },
  {
    name: 'Mumbai South Central',
    type: 'Lok Sabha',
    seatNumber: 30,
    keyAreas: ['Dharavi', 'Sion Koliwada', 'Wadala', 'Mahim', 'Chembur', 'Anushakti Nagar'],
    voterCountEstimate: '14.8 Lakhs',
    candidatesCount: 15,
    prominentCandidates: ['Anil Desai (SS-UBT)', 'Rahul Shewale (SHS)']
  },
  {
    name: 'Mumbai North Central',
    type: 'Lok Sabha',
    seatNumber: 29,
    keyAreas: ['Bandra West', 'Bandra East', 'Chandivali', 'Kurla', 'Kalina', 'Vile Parle'],
    voterCountEstimate: '17.3 Lakhs',
    candidatesCount: 22,
    prominentCandidates: ['Varsha Gaikwad (INC)', 'Ujjwal Nikam (BJP)']
  },
  {
    name: 'Mumbai North West',
    type: 'Lok Sabha',
    seatNumber: 27,
    keyAreas: ['Jogeshwari East', 'Dindoshi', 'Goregaon', 'Versova', 'Andheri West', 'Andheri East'],
    voterCountEstimate: '16.9 Lakhs',
    candidatesCount: 21,
    prominentCandidates: ['Amol Kirtikar (SS-UBT)', 'Ravindra Waikar (SHS)']
  },
  {
    name: 'Mumbai North East',
    type: 'Lok Sabha',
    seatNumber: 28,
    keyAreas: ['Mulund', 'Vikhroli', 'Bhandup West', 'Ghatkopar West', 'Ghatkopar East', 'Mankhurd Shivaji Nagar'],
    voterCountEstimate: '15.9 Lakhs',
    candidatesCount: 19,
    prominentCandidates: ['Sanjay Dina Patil (SHS)', 'Mihir Kotecha (BJP)']
  },
  {
    name: 'Mumbai North',
    type: 'Lok Sabha',
    seatNumber: 26,
    keyAreas: ['Borivali', 'Dahisar', 'Magathane', 'Kandivali East', 'Charkop', 'Malad West'],
    voterCountEstimate: '18.1 Lakhs',
    candidatesCount: 16,
    prominentCandidates: ['Piyush Goyal (BJP)', 'Bhushan Patil (INC)']
  }
];

const PILOT_MUMBAI_POLITICIANS: PoliticianProfile[] = [
  {
    id: 'mumbai-south-arvind-sawant',
    slug: 'arvind-sawant',
    fullName: 'Arvind Ganpat Sawant',
    vernacularName: 'अरविंद गणपत सावंत',
    photoUrl: '/images/politicians/arvind-sawant.jpg',
    partyName: 'Shiv Sena (Uddhav Balasaheb Thackeray)',
    partyAbbreviation: 'SS (UBT)',
    partySymbolName: 'Flaming Torch (मशाल)',
    partyColorHex: '#E11D48',
    constituencyName: 'Mumbai South',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 31,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Member of Parliament (16th, 17th & 18th Lok Sabha)',
    age: 72,
    gender: 'Male',
    primaryAffidavitUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 31-Mumbai South)',
    affidavitFilingDate: '2024-05-02',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: true,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 02-05-2024 (MyNeta ID 6395) and PRS India 17th Lok Sabha MP Track.',
    education: {
      degree: {
        value: 'Bachelor of Science (B.Sc.)',
        formattedDisplay: 'B.Sc. (Bachelor of Science)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 10, Page 19',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Bhavan’s Hazarimal Somani College, Chowpatty (University of Mumbai)',
        formattedDisplay: 'Bhavan’s College, University of Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 10, Page 19',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1971,
        formattedDisplay: '1971',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 10, Page 19',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 50485191,
        formattedDisplay: '₹5.05 Crore (₹5,04,85,191)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 7 & 8 (Summary), Page 17',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Combined movable (₹4.40 Cr) and immovable (₹65.00 Lakh) assets sworn in Form 26'
      },
      movableAssetsSelf: {
        value: 21319322,
        formattedDisplay: '₹2.13 Crore (₹2,13,19,322)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 7(i), Page 12',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 22665869,
        formattedDisplay: '₹2.27 Crore (₹2,26,65,869)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 7(ii), Page 13',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 6500000,
        formattedDisplay: '₹65.00 Lakh (₹65,00,000)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 8(i), Page 15',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Residential flat in Mumbai'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Declared Nil in Affidavit)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 8(ii), Page 16',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 0,
        formattedDisplay: '₹0 (Declared Nil in Affidavit)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 9(i), Page 17',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Declared Nil in Affidavit)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 9(ii), Page 17',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Pension & MP Salary / Trade Union Leader',
        formattedDisplay: 'Pension & MP Salary',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 9A, Page 18',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 1,
        formattedDisplay: '1 Declared Case',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 1,
        formattedDisplay: '1 Case Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions Pronounced',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 6, Page 7',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed by Court',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
        sourcePageOrItem: 'Part A, Item 5(ii), Page 4',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'IPC 188 / Bombay Police Act 37(3)/135',
          act: 'Indian Penal Code & Bombay Police Act',
          description: 'Allegation of unlawful assembly / disobedience to order promulgated by public servant during public demonstration in 2018. Cognizance taken; no charges framed, no moral turpitude.',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Esplanade Court, Mumbai',
          caseNumber: 'CC No. 341/PS/2018',
          policeStation: 'MRA Marg Police Station',
          firNumber: 'FIR No. 89/2018'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6395',
      sourcePageOrItem: 'Part A, Item 5 & 6, Page 3-7',
      declarationDate: '2024-05-02',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'LOK_SABHA',
      chamberDisplayName: '17th Lok Sabha (Lower House)',
      term: '2019–2024',
      reportingPeriod: 'June 2019 – February 2024 (15 Sessions)',
      attendancePercentage: {
        value: 91,
        formattedDisplay: '91%',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track — 17th Lok Sabha',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant',
        sourcePageOrItem: 'MP Track Attendance Register',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'Chamber National Avg: 79%; Maharashtra State Avg: 74%.'
      },
      chamberAverageAttendance: 79,
      stateAverageAttendance: 74,
      debatesCount: {
        value: 109,
        formattedDisplay: '109 Debates',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant',
        sourcePageOrItem: 'Debates Archive',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'National MP average: 39 debates; Maharashtra state average: 49.6 debates.'
      },
      chamberAverageDebates: 39,
      questionsAsked: {
        value: 245,
        formattedDisplay: '245 Questions',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant',
        sourcePageOrItem: 'Questions Archive',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'National MP average: 192 questions; Maharashtra state average: 342 questions.'
      },
      chamberAverageQuestions: 192,
      privateMemberBills: {
        value: 1,
        formattedDisplay: '1 Bill Introduced',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant',
        sourcePageOrItem: 'Private Member Bills Register',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024'
      },
      sourceDocTitle: 'PRS Legislative Research MP Track — 17th Lok Sabha',
      sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/arvind-sawant',
      verificationStatus: 'VERIFIED',
      notes: 'Served as Union Cabinet Minister for Heavy Industries from May 2019 to November 2019. PRS notes ministers do not sign attendance registers or table questions; metrics cover his active participation after returning to the backbenches.'
    }
  },
  {
    id: 'mumbai-north-piyush-goyal',
    slug: 'piyush-goyal',
    fullName: 'Piyush Vedprakash Goyal',
    vernacularName: 'पीयूष वेदप्रकाश गोयल',
    photoUrl: '/images/politicians/piyush-goyal.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Mumbai North',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 26,
    governanceTier: 'TIER_1_NATIONAL',
    currentDesignation: 'Union Cabinet Minister & Member of Parliament (18th Lok Sabha)',
    age: 59,
    gender: 'Male',
    primaryAffidavitUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 26-Mumbai North)',
    affidavitFilingDate: '2024-04-29',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'PARTIALLY_VERIFIED',
    isDemonstrationPilotRecord: true,
    verificationAuditSummary: 'Form 26 affidavit verified against primary filing (MyNeta ID 6458). Legislative participation not reported by PRS India due to continuous Union Cabinet Minister status (2014–2024).',
    education: {
      degree: {
        value: 'B.Com, LL.B., Chartered Accountant (FCA)',
        formattedDisplay: 'B.Com, LL.B., Chartered Accountant',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 10, Page 23',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Rank holder (2nd Rank All-India) in ICAI CA Final Examination (1987)'
      },
      institution: {
        value: 'University of Mumbai & Institute of Chartered Accountants of India (ICAI)',
        formattedDisplay: 'University of Mumbai & ICAI',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 10, Page 23',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1987,
        formattedDisplay: '1987',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 10, Page 23',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 1109514447,
        formattedDisplay: '₹110.95 Crore (₹1,10,95,14,447)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 7 & 8 (Summary), Page 20',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Self assets: ₹43.35 Cr; Spouse assets: ₹66.99 Cr; HUF/Dependents: ₹60.75 Lakh'
      },
      movableAssetsSelf: {
        value: 356480651,
        formattedDisplay: '₹35.65 Crore (₹35,64,80,651)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 7(i), Page 14',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 536100136,
        formattedDisplay: '₹53.61 Crore (₹53,61,00,136)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 7(ii), Page 15',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 77028000,
        formattedDisplay: '₹7.70 Crore (₹7,70,28,000)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 8(i), Page 18',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 133830000,
        formattedDisplay: '₹13.38 Crore (₹13,38,30,000)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 8(ii), Page 19',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 0,
        formattedDisplay: '₹0 (Declared Nil in Affidavit)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 9(i), Page 21',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 142265061,
        formattedDisplay: '₹14.23 Crore (₹14,22,65,061)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 9(ii), Page 21',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Includes unsecured loan of ₹14,12,30,061 from candidate and ₹10,35,000 advance rent'
      },
      primaryIncomeSource: {
        value: 'Investments, Professional Services & Union Minister Salary',
        formattedDisplay: 'Investments & Minister Salary',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 9A, Page 22',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 0,
        formattedDisplay: '0 Declared Cases',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 0,
        formattedDisplay: '0 Cases Pending',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions Pronounced',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 6, Page 5',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed by Court',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
        sourcePageOrItem: 'Part A, Item 5(ii), Page 4',
        declarationDate: '2024-04-29',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6458',
      sourcePageOrItem: 'Part A, Item 5 & 6, Page 4-5',
      declarationDate: '2024-04-29',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'RAJYA_SABHA',
      chamberDisplayName: 'Rajya Sabha (Upper House)',
      term: '2019–2024 (Union Cabinet Minister)',
      reportingPeriod: 'July 2019 – February 2024',
      attendancePercentage: {
        value: null,
        formattedDisplay: 'Not Tracked by Source (Union Minister)',
        state: 'NOT_REPORTED_BY_SOURCE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/rajya-sabha/piyush-goyal',
        sourcePageOrItem: 'MP Profile Disclaimer',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'July 2019 – February 2024',
        notes: 'PRS policy: "This MP is a minister. Ministers represent the government in debates, so we do not report their participation. They do not sign the attendance register, ask questions, or introduce private member bills."'
      },
      chamberAverageAttendance: null,
      debatesCount: {
        value: null,
        formattedDisplay: 'Not Tracked by Source (Union Minister)',
        state: 'NOT_REPORTED_BY_SOURCE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/rajya-sabha/piyush-goyal',
        sourcePageOrItem: 'MP Profile Disclaimer',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'July 2019 – February 2024',
        notes: 'Debates and ministerial statements represent executive business; PRS does not record debate statistics for sitting ministers.'
      },
      chamberAverageDebates: null,
      questionsAsked: {
        value: null,
        formattedDisplay: 'Not Tracked by Source (Union Minister)',
        state: 'NOT_REPORTED_BY_SOURCE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/rajya-sabha/piyush-goyal',
        sourcePageOrItem: 'MP Profile Disclaimer',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'July 2019 – February 2024',
        notes: 'Under parliamentary procedure, ministers answer questions on behalf of ministries rather than tabling questions to the government. PRS does not track questions for ministers.'
      },
      chamberAverageQuestions: null,
      privateMemberBills: {
        value: null,
        formattedDisplay: 'Not Tracked by Source (Union Minister)',
        state: 'NOT_REPORTED_BY_SOURCE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/rajya-sabha/piyush-goyal',
        sourcePageOrItem: 'MP Profile Disclaimer',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'July 2019 – February 2024',
        notes: 'Ministers sponsor government bills, not private member bills.'
      },
      sourceDocTitle: 'PRS Legislative Research MP Track',
      sourceUrl: 'https://prsindia.org/mptrack/rajya-sabha/piyush-goyal',
      verificationStatus: 'VERIFIED',
      notes: 'Served as Leader of the House in Rajya Sabha (July 2021 – February 2024) and held Union Cabinet portfolios including Commerce & Industry, Consumer Affairs, Food & Public Distribution, and Textiles.'
    }
  },
  {
    id: 'mumbai-north-central-varsha-gaikwad',
    slug: 'varsha-gaikwad',
    fullName: 'Varsha Eknath Gaikwad',
    vernacularName: 'वर्षा एकनाथ गायकवाड',
    photoUrl: '/images/politicians/varsha-gaikwad.jpg',
    partyName: 'Indian National Congress',
    partyAbbreviation: 'INC',
    partySymbolName: 'Hand (हाथ)',
    partyColorHex: '#2563EB',
    constituencyName: 'Mumbai North Central',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 29,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Member of Parliament (18th Lok Sabha) & Former Maharashtra Cabinet Minister',
    age: 49,
    gender: 'Female',
    primaryAffidavitUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 29-Mumbai North Central)',
    affidavitFilingDate: '2024-05-01',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'PARTIALLY_VERIFIED',
    isDemonstrationPilotRecord: true,
    verificationAuditSummary: 'Form 26 affidavit verified against primary filing (MyNeta ID 6459). Spouse fields marked NOT_APPLICABLE (Unmarried). State legislative assembly performance metrics unverified due to lack of standardized state tracker.',
    education: {
      degree: {
        value: 'Post Graduate (M.Sc. Mathematics, B.Ed.)',
        formattedDisplay: 'M.Sc. (Mathematics), B.Ed.',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 10, Page 18',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'University of Mumbai',
        formattedDisplay: 'University of Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 10, Page 18',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 2001,
        formattedDisplay: '2001 (M.Sc.) / 2002 (B.Ed.)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 10, Page 18',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 76848656,
        formattedDisplay: '₹7.68 Crore (₹7,68,48,656)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 7 & 8 (Summary), Page 16',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Movable: ₹3.98 Cr; Immovable: ₹3.71 Cr'
      },
      movableAssetsSelf: {
        value: 39760568,
        formattedDisplay: '₹3.98 Crore (₹3,97,60,568)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 7(i), Page 11',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable (Unmarried)',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 7(ii), Page 12',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Candidate is unmarried; spouse schedule is legally not applicable'
      },
      immovableAssetsSelf: {
        value: 37088088,
        formattedDisplay: '₹3.71 Crore (₹3,70,88,088)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 8(i), Page 14',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable (Unmarried)',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 8(ii), Page 15',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Candidate is unmarried; spouse schedule is legally not applicable'
      },
      totalLiabilitiesSelf: {
        value: 10160000,
        formattedDisplay: '₹1.02 Crore (₹1,01,60,000)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 9(i), Page 16',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Bank loans for housing property'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable (Unmarried)',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 9(ii), Page 16',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Candidate is unmarried'
      },
      primaryIncomeSource: {
        value: 'Salary as MLA & Social Work',
        formattedDisplay: 'MLA Salary & Social Work',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 9A, Page 17',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 7,
        formattedDisplay: '7 Declared Cases',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 7,
        formattedDisplay: '7 Cases Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions Pronounced',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 6, Page 5',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed by Court',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
        sourcePageOrItem: 'Part A, Item 5(ii), Page 4',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'IPC 143 / 145 / 149 / 188 / Police Act 37(3)/135',
          act: 'Indian Penal Code & Maharashtra Police Act',
          description: 'Allegations relating to participation in public political demonstrations, sloganeering, and unlawful assembly during party protests. No court convictions, 0 charges framed.',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Esplanade Court / Metropolitan Magistrate Court, Mumbai',
          caseNumber: 'FIR No. 104/2024',
          policeStation: 'Azad Maidan Police Station',
          firNumber: 'FIR No. 104/2024'
        },
        {
          section: 'IPC 143 / 145 / Police Act 37(3)/135',
          act: 'Indian Penal Code & Maharashtra Police Act',
          description: 'Allegations concerning party protest and demonstration regarding civic issues in Mumbai. 0 charges framed, 0 convictions.',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Esplanade Court, Mumbai',
          caseNumber: 'FIR No. 160/2023',
          policeStation: 'Azad Maidan Police Station',
          firNumber: 'FIR No. 160/2023'
        },
        {
          section: 'IPC 188 / 269 / 341',
          act: 'Indian Penal Code',
          description: 'Allegations relating to public demonstration regarding student and citizen relief during pandemic movement restrictions. 0 charges framed, 0 convictions.',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Metropolitan Magistrate Court, Bandra',
          caseNumber: 'FIR No. 222/2020',
          policeStation: 'Dharavi Police Station',
          firNumber: 'FIR No. 222/2020'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6459',
      sourcePageOrItem: 'Part A, Item 5 & 6, Page 3-5',
      declarationDate: '2024-05-01',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'MAHARASHTRA_VIDHAN_SABHA',
      chamberDisplayName: 'Maharashtra Legislative Assembly (Vidhan Sabha)',
      term: '2019–2024 (14th Assembly)',
      reportingPeriod: 'November 2019 – May 2024',
      attendancePercentage: {
        value: null,
        formattedDisplay: 'Unverified (No Centralized Registry)',
        state: 'UNVERIFIED',
        sourceDocTitle: 'Maharashtra Legislative Secretariat Archive',
        sourceUrl: 'http://mls.org.in/',
        sourcePageOrItem: 'Assembly Session Rolls',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'UNVERIFIED',
        reportingPeriod: 'November 2019 – May 2024',
        notes: 'State legislative attendance registers are not systematically indexed with standardized comparative benchmarks by PRS India. Served as Maharashtra Cabinet Minister for School Education (2019–2022).'
      },
      chamberAverageAttendance: null,
      debatesCount: {
        value: null,
        formattedDisplay: 'Unverified (State Legislature)',
        state: 'UNVERIFIED',
        sourceDocTitle: 'Maharashtra Legislative Secretariat Archive',
        sourceUrl: 'http://mls.org.in/',
        sourcePageOrItem: 'Debates Archive',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'UNVERIFIED',
        reportingPeriod: 'November 2019 – May 2024'
      },
      chamberAverageDebates: null,
      questionsAsked: {
        value: null,
        formattedDisplay: 'Unverified (State Legislature)',
        state: 'UNVERIFIED',
        sourceDocTitle: 'Maharashtra Legislative Secretariat Archive',
        sourceUrl: 'http://mls.org.in/',
        sourcePageOrItem: 'Questions Archive',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'UNVERIFIED',
        reportingPeriod: 'November 2019 – May 2024'
      },
      chamberAverageQuestions: null,
      privateMemberBills: {
        value: null,
        formattedDisplay: 'Unverified',
        state: 'UNVERIFIED',
        sourceDocTitle: 'Maharashtra Legislative Secretariat Archive',
        sourceUrl: 'http://mls.org.in/',
        sourcePageOrItem: 'Bills Archive',
        declarationDate: '2024-05-01',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'UNVERIFIED',
        reportingPeriod: 'November 2019 – May 2024'
      },
      sourceDocTitle: 'Maharashtra Legislative Secretariat Archive',
      sourceUrl: 'http://mls.org.in/',
      verificationStatus: 'UNVERIFIED',
      notes: 'State legislative attendance registers and debate records are not indexed with comparative benchmarks by PRS India. Served as Maharashtra School Education Minister (2019–2022).'
    }
  },
  {
    id: 'mumbai-south-central-rahul-shewale',
    slug: 'rahul-shewale',
    fullName: 'Rahul Ramesh Shewale',
    vernacularName: 'राहुल रमेश शेवाळे',
    photoUrl: '/images/politicians/rahul-shewale.jpg',
    partyName: 'Shiv Sena',
    partyAbbreviation: 'SHS',
    partySymbolName: 'Bow and Arrow (धनुष्यबाण)',
    partyColorHex: '#F97316',
    constituencyName: 'Mumbai South Central',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 30,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Former Member of Parliament (16th & 17th Lok Sabha)',
    age: 51,
    gender: 'Male',
    primaryAffidavitUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 30-Mumbai South Central)',
    affidavitFilingDate: '2024-05-03',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: true,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 03-05-2024 (MyNeta ID 6384) and PRS India 17th Lok Sabha MP Track.',
    education: {
      degree: {
        value: 'Diploma in Civil Engineering',
        formattedDisplay: 'Diploma in Civil Engineering',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 10, Page 22',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Government Polytechnic, Bandra (E), Mumbai (MSBTE)',
        formattedDisplay: 'Govt. Polytechnic Bandra, Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 10, Page 22',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1994,
        formattedDisplay: '1994',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 10, Page 22',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 133994854,
        formattedDisplay: '₹13.40 Crore (₹13,39,94,854)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 7 & 8 (Summary), Page 18',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Movable: ₹3.47 Cr; Immovable: ₹9.93 Cr'
      },
      movableAssetsSelf: {
        value: 34694854,
        formattedDisplay: '₹3.47 Crore (₹3,46,94,854)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 7, Page 12',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Included in Combined Family Declaration',
        state: 'NOT_DISCLOSED',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 7, Page 13',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'MyNeta aggregates family total; itemized spouse breakdown reported in schedule'
      },
      immovableAssetsSelf: {
        value: 99300000,
        formattedDisplay: '₹9.93 Crore (₹9,93,00,000)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 8, Page 16',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Included in Combined Family Declaration',
        state: 'NOT_DISCLOSED',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 8, Page 17',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 43532608,
        formattedDisplay: '₹4.35 Crore (₹4,35,32,608)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 9, Page 19',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Bank loans and financial liabilities'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Included in Combined Family Declaration',
        state: 'NOT_DISCLOSED',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 9, Page 20',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'MP Salary & Business',
        formattedDisplay: 'MP Salary & Business',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 9A, Page 20',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 0,
        formattedDisplay: '0 Declared Cases',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 0,
        formattedDisplay: '0 Cases Pending',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions Pronounced',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 6, Page 6',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed by Court',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
        sourcePageOrItem: 'Part A, Item 5(ii), Page 4',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://myneta.info/LokSabha2024/candidate.php?candidate_id=6384',
      sourcePageOrItem: 'Part A, Item 5 & 6, Page 4-6',
      declarationDate: '2024-05-03',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'LOK_SABHA',
      chamberDisplayName: '17th Lok Sabha (Lower House)',
      term: '2019–2024',
      reportingPeriod: 'June 2019 – February 2024 (15 Sessions)',
      attendancePercentage: {
        value: 94,
        formattedDisplay: '94%',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track — 17th Lok Sabha',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-ramesh-shewale',
        sourcePageOrItem: 'MP Track Attendance Register',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'Chamber National Avg: 79%; Maharashtra State Avg: 74%.'
      },
      chamberAverageAttendance: 79,
      stateAverageAttendance: 74,
      debatesCount: {
        value: 143,
        formattedDisplay: '143 Debates',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-ramesh-shewale',
        sourcePageOrItem: 'Debates Archive',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'National MP average: 39 debates; Maharashtra state average: 49.6 debates.'
      },
      chamberAverageDebates: 39,
      questionsAsked: {
        value: 531,
        formattedDisplay: '531 Questions',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-ramesh-shewale',
        sourcePageOrItem: 'Questions Archive',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024',
        notes: 'National MP average: 192 questions; Maharashtra state average: 342 questions.'
      },
      chamberAverageQuestions: 192,
      privateMemberBills: {
        value: 3,
        formattedDisplay: '3 Bills Introduced',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-ramesh-shewale',
        sourcePageOrItem: 'Private Member Bills Register',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        reportingPeriod: 'June 2019 – February 2024'
      },
      sourceDocTitle: 'PRS Legislative Research MP Track — 17th Lok Sabha',
      sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-ramesh-shewale',
      verificationStatus: 'VERIFIED'
    }
  }
];

export const SAMPLE_POLITICIANS: PoliticianProfile[] = [
  ...PILOT_MUMBAI_POLITICIANS,
  ...TIERED_POLITICIANS
];

export interface SamplePoster {
  id: string;
  title: string;
  matchedSlug: string;
  candidateName: string;
  party: string;
  symbol: string;
  area: string;
  confidenceScore: number;
  extractedSlogans: string[];
  ocrTokens: string[];
}

export const SAMPLE_POSTERS: SamplePoster[] = [
  {
    id: 'poster-1',
    title: 'Mumbai South — Campaign Hoarding (Colaba Causeway)',
    matchedSlug: 'arvind-sawant',
    candidateName: 'Arvind Ganpat Sawant',
    party: 'Shiv Sena (UBT)',
    symbol: 'Flaming Torch (मशाल)',
    area: 'Colaba / Churchgate, Mumbai South',
    confidenceScore: 94,
    extractedSlogans: ['दक्षिण मुंबईचा विश्वासू आवाज', 'मशाल चिन्हावर शिक्का मारा'],
    ocrTokens: ['अरविंद सावंत', 'शिवसेना उद्धव बाळासाहेब ठाकरे', 'मशाल', 'लोकसभा निवडणूक २०२४', 'दक्षिण मुंबई']
  },
  {
    id: 'poster-2',
    title: 'Mumbai North — Roadway Gantry Banner (Western Express Hwy)',
    matchedSlug: 'piyush-goyal',
    candidateName: 'Piyush Vedprakash Goyal',
    party: 'Bharatiya Janata Party (BJP)',
    symbol: 'Lotus (कमल)',
    area: 'Borivali / Kandivali East, Mumbai North',
    confidenceScore: 97,
    extractedSlogans: ['विकसित भारतासाठी मुंबई उत्तरेचा संकल्प', 'कमल चिन्हासमोरील बटण दाबा'],
    ocrTokens: ['पीयूष गोयल', 'भारतीय जनता पार्टी', 'कमल फूल', 'उत्तर मुंबई', 'लोकसभा २०२४']
  },
  {
    id: 'poster-3',
    title: 'Mumbai North Central — Street Banner (Bandra Kurla Complex)',
    matchedSlug: 'varsha-gaikwad',
    candidateName: 'Varsha Eknath Gaikwad',
    party: 'Indian National Congress (INC)',
    symbol: 'Hand (हाथ)',
    area: 'BKC / Dharavi / Bandra, Mumbai North Central',
    confidenceScore: 91,
    extractedSlogans: ['न्याय आणि समतेची लढाई', 'हात चिन्हासमोरील बटण दाबा'],
    ocrTokens: ['वर्षा गायकवाड', 'काँग्रेस', 'हात चिन्ह', 'मुंबई उत्तर मध्य', '२०२४']
  }
];

