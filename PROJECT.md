# PROJECT MASTER CONTEXT — NETALENS

**Tagline:** *"Don't just see the poster. Know the person."*  
**Core concept:** *One photo → One politician → Complete public report card.*

---

## 1. Project Vision

India spends enormous amounts on political campaigning and advertising. Political posters, banners, and campaign advertisements are visible everywhere, but ordinary voters often don't know much about the politicians featured in them.

NetaLens aims to turn these political advertisements into an entry point for political awareness and democratic accountability.

A user can:
1. **Snap or upload** a picture of a political banner, poster, or campaign advertisement.
2. **Identify** the politician appearing in it using computer vision and OCR.
3. **Access** that politician's authentic, publicly available records.
4. **Understand** their educational, financial, legal, and legislative background in plain language (English & Hindi).
5. **Compare** two candidates side-by-side using objective metrics.
6. **Make** more informed voting decisions without bias or recommendation algorithms.

---

## 2. Initial Project Scope (MVP)

* **Pilot Geography:** Mumbai, Maharashtra, India.
* **Constituency Coverage:**
  * Mumbai's 6 Lok Sabha Constituencies:
    1. Mumbai North
    2. Mumbai North West
    3. Mumbai North East
    4. Mumbai North Central
    5. Mumbai South Central
    6. Mumbai South
  * Relevant Mumbai Vidhan Sabha (Assembly) constituencies.
* **Database Target:** 50–100 politicians (current MPs/MLAs and prominent candidates with reliable public records).
* **Future Extension:** Modular schema designed to expand across Maharashtra and pan-India.

---

## 3. Core Features

### A. Landing Page
* Visual, editorial civic-tech presentation.
* One-click "Scan Poster" primary action.
* Instant politician & constituency search.
* Interactive visual explanation of the "Poster → Report Card" pipeline.
* Transparency principles and source verification details.
* Responsive mobile-first UI.

### B. AI Poster Scanner
* Camera capture on mobile / photo file upload on desktop.
* Optical Character Recognition (OCR) for name, slogan, and party symbol detection.
* Facial and contextual matching against the verified politician database.
* Confidence ratings with an explicit human confirmation fallback whenever an identification is ambiguous.
* Direct routing to the verified politician profile.

### C. Politician Report Card
* **Basic Profile:** Full name, verified photo, political party, constituency, current/past positions, tenure timeline.
* **Educational Background:** Declared degrees, institutions, declaration year, and source affidavit.
* **Financial Ledger:** Self-declared total assets, movable vs. immovable breakdown, liabilities, spouse/dependent assets, historical asset growth.
* **Legal Records:** Declared criminal cases under IPC / BNS sections, explicit distinction between allegations/pending charges and convictions, case status, court jurisdiction.
* **Legislative Performance:** Attendance records, parliamentary questions asked, participation in debates, committee memberships, private member bills.
* **Audit Trail:** Every single metric displays its declaration date, primary source URL, and last verification timestamp.

### D. Candidate Comparison
* Objective, side-by-side metric comparison between two candidates in a constituency.
* Categories: Education, Assets, Liabilities, Criminal Cases, Attendance, Questions.
* Visual contrast charts and clean tabular layouts.
* **Strict Non-Partisanship Rule:** NetaLens *never* declares a winner, scores a candidate, or recommends how to vote.

### E. Plain-Language AI Explanations
* Complex legal sections (e.g., Section 420 IPC, Section 138 NI Act) explained in simple language.
* Available in English and Hindi.
* Grounded strictly in stored, official records — zero hallucination, zero speculative commentary.

### F. Multi-Facet Search
* Instant search by politician name, party, constituency (Lok Sabha/Assembly), and state.

---

## 4. Technology Stack

* **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui component patterns, Lucide icons.
* **Backend:** Python, FastAPI, Pydantic, Uvicorn.
* **Database:** PostgreSQL on Supabase (relational schema with historical versioning).
* **AI & Vision:** Vision-capable AI models, Tesseract / Cloud OCR, Gemini/GPT APIs for structured extraction and bilingual explanations.
* **Deployment:** Vercel (Frontend), Render / Railway (Backend), Supabase (Database).

---

## 5. Civic Integrity & Trust Rules

1. **Authentic Primary Sources Only:** Election Commission of India (ECI Form 26 affidavits), Association for Democratic Reforms (ADR / MyNeta), PRS Legislative Research, and Lok Sabha/Rajya Sabha/Vidhan Sabha official secretariats.
2. **Five-State Data Integrity Rule:**
   Every field must strictly adhere to one of five distinct states:
   - `DECLARED_VALUE`: Explicit non-zero disclosure stated in the source affidavit or official record.
   - `DECLARED_ZERO`: Explicitly declared as Nil or 0 in the source affidavit (e.g. 0 court convictions, Nil liabilities).
   - `NOT_DISCLOSED`: The field or schedule is present in the form but was omitted, left blank, or withheld by the candidate. The underlying numeric value is strictly `null`.
   - `NOT_APPLICABLE`: The field genuinely does not apply due to legal, marital, or constitutional status (e.g., spouse assets for an unmarried candidate). The underlying numeric value is strictly `null`.
   - `NOT_REPORTED_BY_SOURCE`: The metric is not tracked or published by the primary source (e.g. PRS Legislative Research does not report parliamentary attendance, questions, or private member bills for sitting Union Cabinet Ministers). The underlying numeric value is strictly `null`.
   - `UNVERIFIED`: Information claims that have not been substantiated against an official primary document or where centralized chamber benchmark records are absent (e.g. state assembly metrics lacking an official central registry). The underlying numeric value is strictly `null`.
   *Never convert missing, omitted, non-applicable, or unverified information into ₹0 or 0%. Missing or non-applicable values must never enter financial totals or candidate comparisons as zero.*
3. **Metric-by-Metric Traceability & Audit Standard:**
   - Whole-profile verification by default is strictly prohibited. An entire profile is never marked `VERIFIED` merely because some fields have been checked; every displayed metric carries its own individual verification status (`VERIFIED`, `PARTIALLY_VERIFIED`, or `UNVERIFIED`).
   - Every displayed metric must carry full provenance:
     - Exact value & unit (or `null`)
     - Source document title (e.g. ECI Form 26 Affidavit 2024)
     - Source document page / schedule / item citation (e.g. Part A, Item 7(i), Page 14)
     - Primary source URL (direct candidate link or archived PDF, never just a generic homepage)
     - Original declaration / reporting date
     - Actual last verified date (independent audit timestamp, e.g. 2026-11-13)
     - Verification status (`VERIFIED` | `PARTIALLY_VERIFIED` | `UNVERIFIED`)
4. **Legislative Chamber Segmentation & Executive Accountability:**
   - Legislative attendance, questions asked, and debates must be strictly segregated by chamber (`LOK_SABHA`, `RAJYA_SABHA`, `MAHARASHTRA_VIDHAN_SABHA`, `MAHARASHTRA_VIDHAN_PARISHAD`).
   - Reporting periods (e.g. 17th Lok Sabha: Jun 2019 – Feb 2024) must accompany every legislative metric.
   - **Executive / Ministerial Tracking Policy:** Under constitutional practice and PRS Legislative Research methodology, Union Ministers represent the government in parliamentary debates; they do not sign the member attendance register, do not ask questions of ministries, and do not introduce private member bills. PRS does not report participation for sitting ministers during their ministerial tenure. NetaLens records these metrics as `NOT_REPORTED_BY_SOURCE` with `value: null` and transparent contextual notes. We never fabricate attendance or question counts, nor misrepresent procedural rules (such as Rule 40) as legal prohibitions.
   - Cross-chamber comparisons (e.g. Lok Sabha MP vs. State MLA) are strictly flagged with institutional context disclaimers to prevent false equivalences.
5. **Legal Precision:**
   - Clearly segregate pending trials/FIRs, framed charges, and final convictions.
   - Accusations or charges framed by a court do not constitute guilt; convictions and acquittals are explicitly labeled.
6. **Self-Declaration Transparency:** All financial numbers must be designated as *"Self-declared in official candidate affidavit"*, not as independently audited wealth.
7. **Strict Political Neutrality:** Equal visual weight, identical metrics, neutral colorways, and zero promotional editorializing. No candidate ratings, endorsements, or AI voting advice.
