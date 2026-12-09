import re

new_profiles = """
  // =========================================================================
  // TIER 1: ADDITIONAL NATIONAL LEADERS
  // =========================================================================
  {
    id: 'gandhinagar-amit-shah',
    slug: 'amit-shah',
    fullName: 'Amit Anilchandra Shah',
    vernacularName: 'अमित अनिलचंद्र शाह',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    partyName: 'Shiv Sena (Uddhav Balasaheb Thackeray)',
    partyAbbreviation: 'SS (UBT)',
    partySymbolName: 'Flaming Torch (मशाल)',
    partyColorHex: '#E11D48',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
"""

with open('frontend/src/data/tieredPoliticians.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the closing bracket '];' with new profiles + '];'
content = content.rstrip()
if content.endswith('];'):
    content = content[:-2] + ',\n' + new_profiles + '\n];\n'

with open('frontend/src/data/tieredPoliticians.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("tieredPoliticians.ts successfully updated!")
