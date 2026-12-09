# NetaLens (नेता लेंस) — Product Overview & Capability Baseline

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. Executive Product Definition

**NetaLens (नेता लेंस)** is an open-access Indian political intelligence and public accountability platform. Its core premise is:
> *"Don't just see the campaign poster. Know the person behind the promises."*

The application bridges street-level political visibility (election hoardings, banners, wall paintings, social media posters) and authenticated constitutional records. It provides citizens, journalists, and civic researchers with structured, verifiable, side-by-side public report cards for candidates contesting Indian democratic elections.

```
+----------------------------------------------------------------------------------------------------+
|                                    NetaLens Core Value Proposition                                 |
+----------------------------------------------------------------------------------------------------+
|   Street Visibility / Campaign Imagery        -->   Verified Constitutional Public Intelligence     |
|   - Candidate Portraits                       -->   - Sworn Form 26 Assets & Liabilities           |
|   - Registered Party Symbols (Lotus, Bow)     -->   - Itemized Criminal Proceedings & Charges      |
|   - Vernacular Slogans & Promises             -->   - Parliamentary & Assembly Questions/Debates   |
+----------------------------------------------------------------------------------------------------+
```

---

## 2. Constitutional and Legal Foundation

NetaLens is engineered around the fundamental constitutional right of Indian voters under **Article 19(1)(a)** of the Constitution of India (Freedom of Speech and Expression, including the Right to Know):

1. ***Union of India v. Association for Democratic Reforms (2002) 5 SCC 294:***
   The Supreme Court of India held that citizens have a fundamental right to know the educational qualifications, assets, liabilities, and criminal background of candidates seeking election to Parliament or State Legislatures.
2. ***People's Union for Civil Liberties (PUCL) v. Union of India (2003) 4 SCC 399:***
   Affirmed that candidate transparency is a foundational prerequisite for free and fair elections.
3. ***Representation of the People Act, 1951 (Section 33A):***
   Mandates the filing of **ECI Form 26 (Sworn Affidavit)** before the Returning Officer, subject to perjury and rejection of nomination for fraudulent suppression.

---

## 3. Core Editorial & Non-Partisan Architectural Principles

NetaLens enforces three structural integrity guardrails across its frontend and backend:

### A. The "Zero Winner" Comparison Rule
In the candidate comparison engine (`CandidateComparisonTeaser.tsx` and `/api/v1/compare`), the system **never awards subjective winner badges, overall scores, or letter grades** (e.g., "Candidate A is 85% better than Candidate B"). 
- Performance scores in politics are inherently partisan because different voters weight legal scrutiny, wealth accumulation, education, and attendance differently.
- NetaLens presents raw, mathematically normalized metrics with direct document citations, leaving evaluation entirely to the sovereign voter.

### B. Five-State Explicit Nullability Integrity Model
Indian candidate disclosures contain structural nuances (e.g., unmarried candidates have no spouse assets; unconvicted candidates have no conviction dates; ministers do not ask parliamentary questions). Converting `NULL` to `0` or manufacturing defaults corrupts public records.
NetaLens enforces six explicit integrity states (`DataIntegrityState`):
1. `DECLARED_VALUE`: Sourced, non-zero verified value confirmed against affidavit schedules.
2. `DECLARED_ZERO`: Candidate explicitly swore *Nil* or *Zero* in the affidavit schedule.
3. `NOT_DISCLOSED`: Candidate left the schedule blank or omitted required data.
4. `NOT_APPLICABLE`: Field does not legally apply (e.g. spouse assets for unmarried candidate).
5. `NOT_REPORTED_BY_SOURCE`: The tracking agency (e.g. PRS) does not track or publish this metric.
6. `UNVERIFIED`: Data point is under review or secondary transcription awaiting primary verification.

### C. The "Unslop" Institutional Design Standard
Adhering to `heydamir/unslop`:
- **Typography:** Georgia serif headlines (`font-serif-civic`), monospace tabular numbers (`font-mono-data` with `tnum` and `lnum` enabled).
- **Color Palette:** Warm neutral stone canvas (`#FAFAF9`), institutional slate/stone borders (`border-stone-200`), dark ink (`#0C0A09`).
- **Zero AI Slop:** Stripped of all emojis (👑, 🏛️, 📍), floating glowing orbs, pulsating rings, and marketing hype ("Instant 500ms AI scan!").

---

## 4. Current Geographic and Governance Scope

The platform currently models 16 political figures across three governance tiers:

| Governance Tier | Representation Level | Monitored Leaders in Database |
|---|---|---|
| **Tier 1: National Higher Officials** | Union Cabinet, Opposition Leadership, Multi-state Leaders | Narendra Modi, Amit Shah, Nitin Gadkari, Piyush Goyal, Rahul Gandhi |
| **Tier 2: State & Regional MPs** | Members of Parliament (Lok Sabha), State Ministers | Arvind Sawant, Devendra Fadnavis, Eknath Shinde, Rahul Shewale, Ravindra Waikar, Sanjay Dina Patil, Varsha Gaikwad |
| **Tier 3: Local Grassroots MLAs** | Members of Maharashtra Legislative Assembly (Vidhan Sabha) | Aaditya Thackeray, Amin Patel, Mangal Prabhat Lodha, Zeeshan Siddique |

### Regional Pilot Focus:
The initial geographic pilot focuses on the **6 Parliamentary Constituencies of Mumbai Metropolitan Region**:
1. Mumbai South (PC-31)
2. Mumbai South Central (PC-30)
3. Mumbai North Central (PC-29)
4. Mumbai North West (PC-27)
5. Mumbai North East (PC-28)
6. Mumbai North (PC-26)

---

## 5. High-Level System Architecture Summary

```
+--------------------------------------------------------------------------------------------------+
|                                  NetaLens Product Runtime                                        |
+--------------------------------------------------------------------------------------------------+
|  CLIENT (Browser)                                                                                |
|  Next.js 16.4.6 · React 19 · Tailwind CSS v4 · TypeScript                                        |
|  Port: 3028                                                                                      |
|  - Landing Page & Directory (`app/page.tsx`, `ConstituencyExplorer.tsx`)                         |
|  - Interactive Poster Scanner Simulator (`PosterSimulator.tsx`, `ScannerModal.tsx`)             |
|  - Candidate Comparison Engine (`CandidateComparisonTeaser.tsx`)                                 |
|  - Live Intelligence Feed & Telemetry (`LiveCivicFeed.tsx`)                                      |
|  - Full Politician Ledger Modal (`PoliticianDetailModal.tsx`)                                    |
|                                                                                                  |
|                               ^                         |                                        |
|                               | (HTTP REST JSON)        | (Multipart FormData)                   |
|                               v                         v                                        |
|                                                                                                  |
|  SERVER (Backend Daemon)                                                                         |
|  FastAPI 0.162.6 · Python 3.11 · SQLAlchemy 2.0 (Async) · Pydantic V2                            |
|  Port: 8000                                                                                      |
|  - Core Endpoints: `/api/v1/politicians`, `/api/v1/compare`, `/api/v1/activities/recent`         |
|  - Services: `politician_service`, `activity_service`, `identity_resolution`, `comparison_serv` |
|  - Ingestion Workers: `PIBWorker`, `PRSWorker`, `SansadNevaWorker`, `CivicNewsWorker`            |
|                                                                                                  |
|                               ^                                                                  |
|                               | (Async SQLite via aiosqlite)                                     |
|                               v                                                                  |
|                                                                                                  |
|  PERSISTENCE                                                                                     |
|  SQLite 3 (`backend/netalens.db` - 520 KB)                                                       |
|  25 Relational Tables · Strict UUID Foreign Keys · Multi-language Alias Lookups                  |
+--------------------------------------------------------------------------------------------------+
```
