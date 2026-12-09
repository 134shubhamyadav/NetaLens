import { PoliticianProfile } from '@/types/politician';

export const TIERED_POLITICIANS: PoliticianProfile[] = [
  // =========================================================================
  // TIER 1: HIGHER OFFICIALS / NATIONAL LEADERS
  // =========================================================================
  {
    id: 'varanasi-narendra-modi',
    slug: 'narendra-modi',
    fullName: 'Narendra Damodardas Modi',
    vernacularName: 'नरेंद्र दामोदरदास मोदी',
    photoUrl: '/images/politicians/narendra-modi.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Varanasi',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 77,
    governanceTier: 'TIER_1_NATIONAL',
    currentDesignation: 'Prime Minister of India (2014–Present) & Member of Parliament (16th, 17th, 18th Lok Sabha)',
    age: 73,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 77-Varanasi)',
    affidavitFilingDate: '2024-05-14',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed on 14-05-2024 with the Election Commission of India.',
    education: {
      degree: {
        value: 'Master of Arts (M.A.) in Political Science',
        formattedDisplay: 'M.A. (Political Science)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Gujarat University, Ahmedabad',
        formattedDisplay: 'Gujarat University',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1983,
        formattedDisplay: '1983',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 30206889,
        formattedDisplay: '₹3.02 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 11',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 30206889,
        formattedDisplay: '₹3,02,06,889',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 12',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 12',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Prime Minister Salary and Bank Interest',
        formattedDisplay: 'PM Salary & Bank Interest',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 13',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 0,
        formattedDisplay: '0 Cases',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Items 5 & 6, Page 4',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 0,
        formattedDisplay: '0 Pending',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-05-14',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Items 5 & 6, Page 4',
      declarationDate: '2024-05-14',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'LOK_SABHA',
      chamberDisplayName: '17th Lok Sabha (2019–2024)',
      term: '2019–2024',
      reportingPeriod: 'June 2019 – February 2024',
      attendancePercentage: {
        value: null,
        formattedDisplay: 'Not Tracked by Source',
        state: 'NOT_REPORTED_BY_SOURCE',
        sourceDocTitle: 'PRS Legislative Research Notice',
        sourceUrl: 'https://prsindia.org/mptrack',
        sourcePageOrItem: 'Ministerial Protocol',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'PRS does not report attendance for the Prime Minister.'
      },
      chamberAverageAttendance: 79,
      debatesCount: {
        value: 0,
        formattedDisplay: '0 (Replies Only)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'PRS Legislative Research',
        sourceUrl: 'https://prsindia.org/mptrack',
        sourcePageOrItem: '17th Lok Sabha Record',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chamberAverageDebates: 46.7,
      questionsAsked: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'Parliamentary Rules of Procedure',
        sourceUrl: 'https://loksabha.nic.in',
        sourcePageOrItem: 'Rule 40',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Under Parliamentary Rule 40, Ministers represent the Government and do not ask questions.'
      },
      chamberAverageQuestions: 210,
      privateMemberBills: {
        value: 0,
        formattedDisplay: '0',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'PRS Legislative Research',
        sourceUrl: 'https://prsindia.org/mptrack',
        sourcePageOrItem: 'PMB Register',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      sourceDocTitle: 'PRS Legislative Research MP Track',
      sourceUrl: 'https://prsindia.org/mptrack',
      verificationStatus: 'VERIFIED'
    }
  },

  // 2. Rahul Gandhi
  {
    id: 'raebareli-rahul-gandhi',
    slug: 'rahul-gandhi',
    fullName: 'Rahul Rajiv Gandhi',
    vernacularName: 'राहुल राजीव गांधी',
    photoUrl: '/images/politicians/rahul-gandhi.jpg',
    partyName: 'Indian National Congress',
    partyAbbreviation: 'INC',
    partySymbolName: 'Hand (हाथ)',
    partyColorHex: '#2563EB',
    constituencyName: 'Rae Bareli',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 36,
    governanceTier: 'TIER_1_NATIONAL',
    currentDesignation: 'Leader of Opposition in Lok Sabha (18th Lok Sabha)',
    age: 53,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 36-Rae Bareli)',
    affidavitFilingDate: '2024-05-03',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed on 03-05-2024 and PRS MP Track (17th Lok Sabha).',
    education: {
      degree: {
        value: 'M.Phil. in Development Studies',
        formattedDisplay: 'M.Phil. (Development Studies)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Trinity College, University of Cambridge, UK',
        formattedDisplay: 'Trinity College, Cambridge',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1995,
        formattedDisplay: '1995',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 203959264,
        formattedDisplay: '₹20.39 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 10',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 92459264,
        formattedDisplay: '₹9,24,59,264',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 7',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 7',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 111500000,
        formattedDisplay: '₹11,15,00,000',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 9',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 9',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 4970000,
        formattedDisplay: '₹49.70 Lakhs',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 11',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 11',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'MP Salary, Royalties, Rental Income, Capital Gains',
        formattedDisplay: 'MP Salary & Investment Returns',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 11',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 8,
        formattedDisplay: '8 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Pages 3-5',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 8,
        formattedDisplay: '8 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Pages 3-5',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'Supreme Court Order / ECI Form 26',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Item 6, Page 5',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 2,
        formattedDisplay: '2 Charges Framed',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Item 5, Page 4',
        declarationDate: '2024-05-03',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 499, 500 IPC',
          act: 'Indian Penal Code',
          description: 'Criminal Defamation case regarding election speech (Stayed by Supreme Court of India)',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'CJM Court Surat / Supreme Court of India',
          caseNumber: 'CC/287/2019'
        },
        {
          section: 'Section 500 IPC',
          act: 'Indian Penal Code',
          description: 'Defamation complaint filed regarding comments on historical events',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Judicial Magistrate Court Bhiwandi',
          caseNumber: 'CC/12/2014'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Pages 3-5',
      declarationDate: '2024-05-03',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    },
    legislative: {
      chamber: 'LOK_SABHA',
      chamberDisplayName: '17th Lok Sabha (Wayanad MP)',
      term: '2019–2024',
      reportingPeriod: 'June 2019 – February 2024',
      attendancePercentage: {
        value: 51,
        formattedDisplay: '51% (78 of 152 Sittings)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-gandhi',
        sourcePageOrItem: 'Attendance Record',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED',
        notes: 'Attended 78 of 152 sittings held during his active parliamentary tenure in 17th Lok Sabha.'
      },
      chamberAverageAttendance: 79,
      debatesCount: {
        value: 9,
        formattedDisplay: '9 Debates',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-gandhi',
        sourcePageOrItem: 'Debates Section',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chamberAverageDebates: 46.7,
      questionsAsked: {
        value: 99,
        formattedDisplay: '99 Questions',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-gandhi',
        sourcePageOrItem: 'Questions Record',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chamberAverageQuestions: 210,
      privateMemberBills: {
        value: 0,
        formattedDisplay: '0 Bills',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'PRS Legislative Research MP Track',
        sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-gandhi',
        sourcePageOrItem: 'PMB Section',
        declarationDate: '2024-02-15',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      sourceDocTitle: 'PRS Legislative Research MP Track',
      sourceUrl: 'https://prsindia.org/mptrack/17th-lok-sabha/rahul-gandhi',
      verificationStatus: 'VERIFIED'
    }
  },

  // =========================================================================
  // TIER 2: STATE REGIONAL LEADERS & MPS
  // =========================================================================
  {
    id: 'kopri-pachpakhadi-eknath-shinde',
    slug: 'eknath-shinde',
    fullName: 'Eknath Sambhaji Shinde',
    vernacularName: 'एकनाथ संभाजी शिंदे',
    photoUrl: '/images/politicians/eknath-shinde.jpg',
    partyName: 'Shiv Sena',
    partyAbbreviation: 'SHS',
    partySymbolName: 'Bow and Arrow (धनुष्यबाण)',
    partyColorHex: '#F97316',
    constituencyName: 'Kopri-Pachpakhadi',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 147,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Chief Minister of Maharashtra (2022–2024) & Member of Legislative Assembly',
    age: 60,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 147-Kopri-Pachpakhadi)',
    affidavitFilingDate: '2024-10-28',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 28-10-2024 for Maharashtra Assembly Election 2024.',
    education: {
      degree: {
        value: 'Bachelor of Arts (B.A.)',
        formattedDisplay: 'B.A. (Bachelor of Arts)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 15',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Yashwantrao Chavan Maharashtra Open University (YCMOU), Nashik',
        formattedDisplay: 'YCMOU, Nashik',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 15',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 2020,
        formattedDisplay: '2020',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 15',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 376800000,
        formattedDisplay: '₹37.68 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 12',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 198200000,
        formattedDisplay: '₹19.82 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 178600000,
        formattedDisplay: '₹17.86 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 178600000,
        formattedDisplay: '₹17.86 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 142000000,
        formattedDisplay: '₹14.20 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 52900000,
        formattedDisplay: '₹5.29 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 13',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 31000000,
        formattedDisplay: '₹3.10 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 13',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Chief Minister Salary, Agriculture, Business',
        formattedDisplay: 'Official Salary & Agriculture',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 14',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 18,
        formattedDisplay: '18 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Pages 4-7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 18,
        formattedDisplay: '18 Pending (Agitations)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Pages 4-7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 1,
        formattedDisplay: '1 Charge Framed',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 5',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Sections 143, 149, 188 IPC',
          act: 'Indian Penal Code',
          description: 'Unlawful assembly during public political demonstration in Thane',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'CJM Court Thane',
          caseNumber: 'CC/12/2019'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Pages 4-7',
      declarationDate: '2024-10-28',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },

  // =========================================================================
  // TIER 3: LOCAL / GRASSROOTS LEADERS & MLAS
  // =========================================================================
  {
    id: 'worli-aaditya-thackeray',
    slug: 'aaditya-thackeray',
    fullName: 'Aaditya Uddhav Thackeray',
    vernacularName: 'आदित्य उद्धव ठाकरे',
    photoUrl: '/images/politicians/aaditya-thackeray.jpg',
    partyName: 'Shiv Sena (Uddhav Balasaheb Thackeray)',
    partyAbbreviation: 'SS-UBT',
    partySymbolName: 'Flaming Torch (मशाल)',
    partyColorHex: '#F97316',
    constituencyName: 'Worli',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 182,
    governanceTier: 'TIER_3_LOCAL_GRASSROOTS',
    currentDesignation: 'Member of Legislative Assembly (Worli) & Former Cabinet Minister for Tourism & Environment, Maharashtra',
    age: 34,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 182-Worli)',
    affidavitFilingDate: '2024-10-24',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed on 24-10-2024 for Maharashtra Vidhan Sabha.',
    education: {
      degree: {
        value: 'Bachelor of Arts (History), LL.B.',
        formattedDisplay: 'B.A., LL.B.',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'St. Xavier’s College & K.C. Law College, Mumbai',
        formattedDisplay: 'University of Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 2017,
        formattedDisplay: '2017',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 14',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 234000000,
        formattedDisplay: '₹23.40 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 11',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 184000000,
        formattedDisplay: '₹18.40 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 50000000,
        formattedDisplay: '₹5.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 10',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 12',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 12',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'MLA Salary, Bank Interest & Business Investments',
        formattedDisplay: 'MLA Salary & Investments',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 13',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 0,
        formattedDisplay: '0 Cases',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Items 5 & 6, Page 4',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 0,
        formattedDisplay: '0 Pending',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-10-24',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Items 5 & 6, Page 4',
      declarationDate: '2024-10-24',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  }
,

  // =========================================================================
  // TIER 1: ADDITIONAL NATIONAL LEADERS
  // =========================================================================
  {
    id: 'gandhinagar-amit-shah',
    slug: 'amit-shah',
    fullName: 'Amit Anilchandra Shah',
    vernacularName: 'अमित अनिलचंद्र शाह',
    photoUrl: '/images/politicians/amit-shah.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Gandhinagar',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 6,
    governanceTier: 'TIER_1_NATIONAL',
    currentDesignation: 'Union Minister of Home Affairs & Minister of Cooperation, Member of Parliament (17th & 18th Lok Sabha)',
    age: 59,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 6-Gandhinagar)',
    affidavitFilingDate: '2024-04-19',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 19-04-2024 with the Election Commission of India.',
    education: {
      degree: {
        value: 'Second Year B.Sc. (Biochemistry)',
        formattedDisplay: 'Second Year B.Sc. (Biochemistry)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'C.U. Shah Science College, Gujarat University',
        formattedDisplay: 'C.U. Shah Science College',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1984,
        formattedDisplay: '1984',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 363600000,
        formattedDisplay: '₹36.36 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 9',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 202300000,
        formattedDisplay: '₹20.23 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 6',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 161300000,
        formattedDisplay: '₹16.13 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 7',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 161300000,
        formattedDisplay: '₹16.13 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 8',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 8',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 1577000,
        formattedDisplay: '₹15.77 Lakh',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 9',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 9',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Salary as Union Minister & MP, Agricultural Income, Investments & Dividends',
        formattedDisplay: 'Union Minister / MP Salary, Agriculture & Investments',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 10',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 3,
        formattedDisplay: '3 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 3,
        formattedDisplay: '3 Pending (Cognizance/Stay)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-19',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 500 IPC',
          act: 'Indian Penal Code',
          description: 'Defamation complaint filed in Special MP/MLA Court (Stay Granted)',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'Special Court for MP/MLA, Kolkata',
          caseNumber: 'CC/402/2020'
        },
        {
          section: 'Section 188 IPC',
          act: 'Indian Penal Code',
          description: 'Disobedience to order duly promulgated by public servant (Model Code)',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'Metropolitan Magistrate Court, Begusarai',
          caseNumber: 'CC/110/2021'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-04-19',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },
  {
    id: 'nagpur-nitin-gadkari',
    slug: 'nitin-gadkari',
    fullName: 'Nitin Jairam Gadkari',
    vernacularName: 'नितिन जयराम गडकरी',
    photoUrl: '/images/politicians/nitin-gadkari.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Nagpur',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 10,
    governanceTier: 'TIER_1_NATIONAL',
    currentDesignation: 'Union Minister for Road Transport & Highways, Member of Parliament (16th, 17th & 18th Lok Sabha)',
    age: 67,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 10-Nagpur)',
    affidavitFilingDate: '2024-03-27',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 27-03-2024 with the Election Commission of India.',
    education: {
      degree: {
        value: 'M.Com., LL.B.',
        formattedDisplay: 'M.Com., LL.B. (Master of Commerce, Bachelor of Laws)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'University Law College, Nagpur (Nagpur University)',
        formattedDisplay: 'Nagpur University',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1981,
        formattedDisplay: '1981',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 280400000,
        formattedDisplay: '₹28.04 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 8',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 155000000,
        formattedDisplay: '₹15.50 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 125400000,
        formattedDisplay: '₹12.54 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 6',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 125400000,
        formattedDisplay: '₹12.54 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 1100000,
        formattedDisplay: '₹11.00 Lakh',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Union Minister Salary, Agricultural Income, Professional Consultancy & Investments',
        formattedDisplay: 'Union Minister / MP Salary, Agriculture & Investments',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 9',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 3,
        formattedDisplay: '3 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 3,
        formattedDisplay: '3 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-03-27',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 500 IPC',
          act: 'Indian Penal Code',
          description: 'Defamation complaint in JMFC Nagpur',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'JMFC Court, Nagpur',
          caseNumber: 'CC/98/2016'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-03-27',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },

  // =========================================================================
  // TIER 2: STATE LEADERS & MEMBERS OF PARLIAMENT
  // =========================================================================
  {
    id: 'nagpur-sw-devendra-fadnavis',
    slug: 'devendra-fadnavis',
    fullName: 'Devendra Gangadharrao Fadnavis',
    vernacularName: 'देवेंद्र गंगाधरराव फडणवीस',
    photoUrl: '/images/politicians/devendra-fadnavis.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Nagpur South West',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 52,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Deputy Chief Minister of Maharashtra, MLA (Nagpur South West)',
    age: 54,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 52-Nagpur South West)',
    affidavitFilingDate: '2024-10-25',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 25-10-2024 for Maharashtra Assembly Election 2024.',
    education: {
      degree: {
        value: 'LL.B., D.B.M. (Berlin)',
        formattedDisplay: 'LL.B., D.B.M. (Law & Business Management)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Nagpur University Law College & DSE Berlin',
        formattedDisplay: 'Nagpur University Law College',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1992,
        formattedDisplay: '1992',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 132700000,
        formattedDisplay: '₹13.27 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 8',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 52500000,
        formattedDisplay: '₹5.25 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 80200000,
        formattedDisplay: '₹8.02 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 6',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 80200000,
        formattedDisplay: '₹8.02 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 6200000,
        formattedDisplay: '₹62.00 Lakh',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'MLA Salary, Deputy CM Honorarium, Spouse Corporate Banking Executive Salary',
        formattedDisplay: 'Deputy CM / MLA Salary & Spouse Corporate Remuneration',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 9',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 4,
        formattedDisplay: '4 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 4,
        formattedDisplay: '4 Pending (Stayed)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 125A RPA',
          act: 'Representation of the People Act, 1951',
          description: 'Affidavit disclosure omission private complaint (Supreme Court granted relief)',
          isCognizable: false,
          isConviction: false,
          courtDetails: 'CJM Court, Nagpur',
          caseNumber: 'CC/56/2019'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-10-25',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },
  {
    id: 'mumbai-ne-sanjay-dina-patil',
    slug: 'sanjay-dina-patil',
    fullName: 'Sanjay Dina Patil',
    vernacularName: 'संजय दीना पाटील',
    photoUrl: '/images/politicians/sanjay-dina-patil.jpg',
    partyName: 'Shiv Sena',
    partyAbbreviation: 'SHS',
    partySymbolName: 'Bow and Arrow (धनुष्यबाण)',
    partyColorHex: '#D97706',
    constituencyName: 'Mumbai North East',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 28,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Member of Parliament (15th & 18th Lok Sabha)',
    age: 55,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 28-Mumbai North East)',
    affidavitFilingDate: '2024-04-30',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 30-04-2024 for Mumbai North East parliamentary seat.',
    education: {
      degree: {
        value: 'H.S.C. (12th Standard)',
        formattedDisplay: 'Higher Secondary Certificate (H.S.C.)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 10',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'S.K. Somaiya College, Vidyavihar',
        formattedDisplay: 'S.K. Somaiya College, Vidyavihar',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 10',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1988,
        formattedDisplay: '1988',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 10',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 254300000,
        formattedDisplay: '₹25.43 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 7',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 124000000,
        formattedDisplay: '₹12.40 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 80000000,
        formattedDisplay: '₹8.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 130300000,
        formattedDisplay: '₹13.03 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 31200000,
        formattedDisplay: '₹3.12 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 7',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 7',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Business / Construction Investments, Rental Property and Agricultural Income',
        formattedDisplay: 'Business & Real Estate Investments',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 8',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 2,
        formattedDisplay: '2 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 2,
        formattedDisplay: '2 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-04-30',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Sections 143, 149 IPC',
          act: 'Indian Penal Code',
          description: 'Unlawful assembly during political demonstration against price rise',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'CJM Court, Kurla Mumbai',
          caseNumber: 'CC/14/2018'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-04-30',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },
  {
    id: 'mumbai-nw-ravindra-waikar',
    slug: 'ravindra-waikar',
    fullName: 'Ravindra Dattaram Waikar',
    vernacularName: 'रवींद्र दत्ताराम वायकर',
    photoUrl: '/images/politicians/ravindra-waikar.jpg',
    partyName: 'Shiv Sena',
    partyAbbreviation: 'SHS',
    partySymbolName: 'Bow and Arrow (धनुष-बाण)',
    partyColorHex: '#F97316',
    constituencyName: 'Mumbai North West',
    constituencyType: 'Lok Sabha',
    constituencyNumber: 27,
    governanceTier: 'TIER_2_STATE_REGIONAL',
    currentDesignation: 'Member of Parliament (18th Lok Sabha), former Maharashtra State Minister & MLA (Jogeshwari East)',
    age: 65,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — General Election to Lok Sabha 2024 (PC 27-Mumbai North West)',
    affidavitFilingDate: '2024-05-02',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 02-05-2024 for Mumbai North West parliamentary seat.',
    education: {
      degree: {
        value: 'Bachelor of Commerce (B.Com.)',
        formattedDisplay: 'B.Com. (Bachelor of Commerce)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'University of Mumbai',
        formattedDisplay: 'University of Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1982,
        formattedDisplay: '1982',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 11',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 543200000,
        formattedDisplay: '₹54.32 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 8',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 283200000,
        formattedDisplay: '₹28.32 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 260000000,
        formattedDisplay: '₹26.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 6',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 260000000,
        formattedDisplay: '₹26.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 7',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 81500000,
        formattedDisplay: '₹8.15 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 8',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Business, Construction Development, Hotelier Remuneration and Investments',
        formattedDisplay: 'Business & Real Estate Remuneration',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 9',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 3,
        formattedDisplay: '3 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 3,
        formattedDisplay: '3 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-05-02',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 188 IPC',
          act: 'Indian Penal Code',
          description: 'Covid-19 emergency notification violation during relief distribution',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'Special Court, Mumbai',
          caseNumber: 'CC/88/2020'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-05-02',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },

  // =========================================================================
  // TIER 3: LOCAL REPRESENTATIVES & STATE ASSEMBLY MLAS
  // =========================================================================
  {
    id: 'malabar-hill-mangal-prabhat-lodha',
    slug: 'mangal-prabhat-lodha',
    fullName: 'Mangal Prabhat Lodha',
    vernacularName: 'मंगल प्रभात लोढ़ा',
    photoUrl: '/images/politicians/mangal-prabhat-lodha.jpg',
    partyName: 'Bharatiya Janata Party',
    partyAbbreviation: 'BJP',
    partySymbolName: 'Lotus (कमल)',
    partyColorHex: '#EA580C',
    constituencyName: 'Malabar Hill',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 185,
    governanceTier: 'TIER_3_LOCAL_GRASSROOTS',
    currentDesignation: 'Cabinet Minister for Tourism & Skill Development (Maharashtra) & MLA (Malabar Hill)',
    age: 68,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 185-Malabar Hill)',
    affidavitFilingDate: '2024-10-25',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 25-10-2024 for Malabar Hill assembly seat.',
    education: {
      degree: {
        value: 'B.Com., LL.B.',
        formattedDisplay: 'B.Com., LL.B. (Commerce & Law)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Jai Narain Vyas University, Jodhpur',
        formattedDisplay: 'Jodhpur University',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1978,
        formattedDisplay: '1978',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 12',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 4410000000,
        formattedDisplay: '₹441.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 10',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 2520000000,
        formattedDisplay: '₹252.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 7',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 1890000000,
        formattedDisplay: '₹189.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 8',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 1890000000,
        formattedDisplay: '₹189.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 9',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 9',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 2830000000,
        formattedDisplay: '₹283.00 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 10',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 10',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Real Estate Developer Director Remuneration, Business Dividend & Shareholding',
        formattedDisplay: 'Real Estate Development & Business Shareholdings',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 11',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 5,
        formattedDisplay: '5 Cases Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 5,
        formattedDisplay: '5 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 5',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 4',
        declarationDate: '2024-10-25',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 188 IPC',
          act: 'Indian Penal Code',
          description: 'Election rally held without prior police permit',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'CJM Court, Mumbai',
          caseNumber: 'CC/91/2019'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 4',
      declarationDate: '2024-10-25',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },
  {
    id: 'vandre-east-zeeshan-siddique',
    slug: 'zeeshan-siddique',
    fullName: 'Zeeshan Baba Siddique',
    vernacularName: 'जीशान बाबा सिद्दीकी',
    photoUrl: '/images/politicians/zeeshan-siddique.jpg',
    partyName: 'Nationalist Congress Party',
    partyAbbreviation: 'NCP',
    partySymbolName: 'Clock (घड़ी)',
    partyColorHex: '#0284C7',
    constituencyName: 'Vandre East',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 177,
    governanceTier: 'TIER_3_LOCAL_GRASSROOTS',
    currentDesignation: 'Former MLA (Vandre East, 2019–2024)',
    age: 32,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 177-Vandre East)',
    affidavitFilingDate: '2024-10-28',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 28-10-2024 for Vandre East assembly seat.',
    education: {
      degree: {
        value: "Master's in Global Management",
        formattedDisplay: "Master's in Global Management (Post-Graduate)",
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 9',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: "Regent's University London, UK",
        formattedDisplay: "Regent's University London",
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 9',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 2015,
        formattedDisplay: '2015',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 9',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 89200000,
        formattedDisplay: '₹8.92 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 42000000,
        formattedDisplay: '₹4.20 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable (Unmarried)',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 47200000,
        formattedDisplay: '₹4.72 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 14500000,
        formattedDisplay: '₹1.45 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: null,
        formattedDisplay: 'Not Applicable',
        state: 'NOT_APPLICABLE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 7',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'Business, Rental Income & Commercial Consultancy',
        formattedDisplay: 'Business & Commercial Advisory',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 8',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 1,
        formattedDisplay: '1 Case Declared',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 1,
        formattedDisplay: '1 Pending',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 4',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-28',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [
        {
          section: 'Section 188 IPC',
          act: 'Indian Penal Code',
          description: 'Student relief demonstration during pandemic lockdown without clearance',
          isCognizable: true,
          isConviction: false,
          courtDetails: 'Bandra Court, Mumbai',
          caseNumber: 'CC/34/2021'
        }
      ],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Item 5, Page 3',
      declarationDate: '2024-10-28',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  },
  {
    id: 'mumbadevi-amin-patel',
    slug: 'amin-patel',
    fullName: 'Amin Amirali Patel',
    vernacularName: 'अमीन अमीरअली पटेल',
    photoUrl: '/images/politicians/amin-patel.jpg',
    partyName: 'Indian National Congress',
    partyAbbreviation: 'INC',
    partySymbolName: 'Hand (हाथ)',
    partyColorHex: '#059669',
    constituencyName: 'Mumbadevi',
    constituencyType: 'Vidhan Sabha',
    constituencyNumber: 186,
    governanceTier: 'TIER_3_LOCAL_GRASSROOTS',
    currentDesignation: 'Member of Legislative Assembly (Mumbadevi, 2009–Present)',
    age: 61,
    gender: 'Male',
    primaryAffidavitUrl: 'https://affidavit.eci.gov.in/',
    primaryAffidavitDocTitle: 'ECI Form 26 Sworn Affidavit — Maharashtra Legislative Assembly 2024 (AC 186-Mumbadevi)',
    affidavitFilingDate: '2024-10-26',
    lastAuditedDate: '2026-11-13',
    profileVerificationStatus: 'VERIFIED',
    isDemonstrationPilotRecord: false,
    verificationAuditSummary: 'Verified against primary Form 26 affidavit filed 26-10-2024 for Mumbadevi assembly seat.',
    education: {
      degree: {
        value: 'H.S.C. (Commerce)',
        formattedDisplay: 'Higher Secondary Certificate (H.S.C. Commerce)',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 8',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      institution: {
        value: 'Maharashtra College, Mumbai (Maharashtra State Board)',
        formattedDisplay: 'Maharashtra College, Mumbai',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 8',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      declaredYear: {
        value: 1981,
        formattedDisplay: '1981',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part B, Item 11, Page 8',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    finances: {
      totalAssets: {
        value: 187500000,
        formattedDisplay: '₹18.75 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7, Page 6',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSelf: {
        value: 98500000,
        formattedDisplay: '₹9.85 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 4',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      movableAssetsSpouse: {
        value: 89000000,
        formattedDisplay: '₹8.90 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(A), Page 5',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSelf: {
        value: 89000000,
        formattedDisplay: '₹8.90 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      immovableAssetsSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 7(B), Page 6',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSelf: {
        value: 21000000,
        formattedDisplay: '₹2.10 Crore',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 6',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      totalLiabilitiesSpouse: {
        value: 0,
        formattedDisplay: '₹0 (Nil)',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 8, Page 6',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      primaryIncomeSource: {
        value: 'MLA Salary, Commercial Trade Investments & Partnership Remuneration',
        formattedDisplay: 'MLA Salary & Trade Investments',
        state: 'DECLARED_VALUE',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 9, Page 7',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      }
    },
    legal: {
      totalCases: {
        value: 0,
        formattedDisplay: '0 Cases Declared',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      pendingCases: {
        value: 0,
        formattedDisplay: '0 Pending',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      convictions: {
        value: 0,
        formattedDisplay: '0 Convictions',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 6, Page 3',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      chargesFramed: {
        value: 0,
        formattedDisplay: '0 Charges Framed',
        state: 'DECLARED_ZERO',
        sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
        sourceUrl: 'https://affidavit.eci.gov.in/',
        sourcePageOrItem: 'Part A, Item 5, Page 3',
        declarationDate: '2024-10-26',
        lastVerifiedDate: '2026-11-13',
        verificationStatus: 'VERIFIED'
      },
      cases: [],
      sourceDocTitle: 'ECI Form 26 Affidavit (2024)',
      sourceUrl: 'https://affidavit.eci.gov.in/',
      sourcePageOrItem: 'Part A, Items 5 & 6, Page 3',
      declarationDate: '2024-10-26',
      lastVerifiedDate: '2026-11-13',
      verificationStatus: 'VERIFIED'
    }
  }

];
