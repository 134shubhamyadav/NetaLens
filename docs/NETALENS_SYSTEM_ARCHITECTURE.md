# NetaLens (नेता लेंस) — System Architecture & Data Flow Specification

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Client (Port 3028)"]
        UI["Next.js 16 App Router\nReact 19 / Tailwind CSS v4"]
        Explorer["Constituency Explorer\nTier Directory"]
        Scanner["AI Poster Scanner\nSimulator & Modal"]
        Compare["Candidate Comparison\n(Zero Winner Engine)"]
        Feed["Live Civic Feed\n& Entity Sandbox"]
        Modal["Politician Detail Modal\n(Ledger & Timeline)"]
    end

    subgraph Server["FastAPI Backend (Port 8000)"]
        Router["FastAPI APIRouter (/api/v1)"]
        PolSvc["Politician Service"]
        ActSvc["Activity Service"]
        ResSvc["Entity Resolution Engine"]
        CompSvc["Comparison Service"]
        ExplainSvc["Legal Explanation Service"]
        
        subgraph Workers["Ingestion Pipeline Workers"]
            PIB["PIB Worker (Cabinet / Press Releases)"]
            PRS["PRS Worker (MP Track / Lok Sabha Questions)"]
            NeVA["NeVA Worker (Maharashtra Assembly)"]
            News["Civic News Wire Worker"]
        end
    end

    subgraph Database["Persistence Layer (SQLite 3)"]
        DB["backend/netalens.db (520 KB)"]
        Tables["25 Relational Tables\n(Politicians, Affidavits, Finances,\nCriminal Cases, Activities, Aliases)"]
    end

    subgraph ExtSources["Authoritative Indian Data Sources"]
        ECI["ECI Form 26 Sworn Affidavits"]
        Sansad["Digital Sansad / Lok Sabha"]
        MhNeVA["Maharashtra Vidhan Sabha NeVA"]
        PIBGov["Press Information Bureau (pib.gov.in)"]
        MyNeta["ADR / MyNeta Archives"]
    end

    %% Client to Server interactions
    UI --> Router
    Scanner -->|"POST /scan/poster"| Router
    Feed -->|"GET /activities/recent"| Router
    Feed -->|"GET /activities/resolve-entity"| Router
    Feed -->|"GET /ingestion/status"| Router
    Modal -->|"GET /politicians/{slug}/activities"| Router
    Scanner -->|"GET /explain/legal"| Router
    Compare -.->|"GET /compare"| Router
    Explorer -.->|"GET /politicians"| Router

    %% Server internal routing
    Router --> PolSvc
    Router --> ActSvc
    Router --> ResSvc
    Router --> CompSvc
    Router --> ExplainSvc

    %% Service to DB
    PolSvc --> DB
    ActSvc --> DB
    ResSvc --> DB
    CompSvc --> DB
    Workers --> DB

    %% Ingestion from External Sources
    ECI -->|"Form 26 PDFs"| DB
    Sansad -->|"Questions / Debates"| PRS
    MhNeVA -->|"Assembly Business"| NeVA
    PIBGov -->|"Press Releases"| PIB
    MyNeta -->|"Digitized Audits"| DB
    Workers -->|"Entity Matching"| ResSvc
```

---

## 2. Relational Database Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    POLITICIANS ||--o{ POLITICIAN_ALIASES : "has multilingual aliases"
    POLITICIANS ||--o{ POLITICIAN_PARTY_AFFILIATIONS : "has party memberships"
    POLITICIANS ||--o{ ELECTION_CANDIDACIES : "contests in"
    POLITICIANS ||--o{ LEGISLATIVE_TENURES : "holds legislative terms"
    POLITICIANS ||--o{ EXECUTIVE_ROLES : "holds ministerial roles"
    POLITICIANS ||--o{ POLITICAL_ACTIVITIES : "performs public activities"
    
    POLITICAL_PARTIES ||--o{ POLITICIAN_PARTY_AFFILIATIONS : "associates with"
    POLITICAL_PARTIES ||--o{ ELECTION_CANDIDACIES : "nominates"
    
    ELECTIONS ||--o{ ELECTION_CANDIDACIES : "conducts contest in"
    REPRESENTATION_SEATS ||--o{ ELECTION_CANDIDACIES : "defines geography for"
    
    ELECTION_CANDIDACIES ||--o{ AFFIDAVITS : "files sworn affidavits"
    
    AFFIDAVITS ||--o{ FINANCIAL_DISCLOSURES : "contains financial filing"
    AFFIDAVITS ||--o{ CRIMINAL_CASES : "discloses criminal cases"
    AFFIDAVITS ||--o{ EDUCATION_CREDENTIALS : "declares educational degrees"
    
    FINANCIAL_DISCLOSURES ||--o{ FINANCIAL_METRICS : "itemizes assets/liabilities"
    FINANCIAL_METRICS ||--o{ FINANCIAL_METRIC_COMPONENTS : "calculates totals from"
    
    CRIMINAL_CASES ||--o{ CRIMINAL_CASE_EVENTS : "tracks judicial stages"
    
    LEGISLATIVE_TENURES ||--o{ LEGISLATIVE_METRICS : "tracks participation"
    LEGISLATIVE_BENCHMARKS ||--o{ LEGISLATIVE_METRICS : "benchmarks against"
    
    SOURCES ||--o{ METRIC_PROVENANCES : "publishes document"
    SOURCES ||--o{ POLITICAL_ACTIVITIES : "attributions"
    
    METRIC_PROVENANCES ||--o{ FINANCIAL_METRICS : "verifies schedule"
    METRIC_PROVENANCES ||--o{ CRIMINAL_CASES : "verifies court order"
    METRIC_PROVENANCES ||--o{ LEGISLATIVE_METRICS : "verifies journal"
```

---

## 3. End-to-End Application Flow 1: Poster Scan & Candidate Identification

```mermaid
sequenceDiagram
    autonumber
    actor User as Citizen / Voter
    participant Modal as ScannerModal.tsx
    participant API as FastAPI (/api/v1/scan/poster)
    participant Res as IdentityResolutionService
    participant DB as SQLite (netalens.db)
    participant Detail as PoliticianDetailModal.tsx

    User->>Modal: Uploads campaign poster image or clicks sample
    Modal->>API: POST /scan/poster (multipart/form-data)
    API->>DB: Query verified politicians list
    DB-->>API: Returns candidate list
    API->>Res: Match candidate text hint against aliases
    Res-->>API: Match confirmed (e.g. Arvind Sawant, 0.94 confidence)
    API-->>Modal: Returns PosterScanResponse (bounding boxes, candidate summary)
    Modal->>User: Displays interactive OCR bounding boxes
    User->>Modal: Clicks "View Full Civic Report Card"
    Modal->>Detail: Opens PoliticianDetailModal with candidate ledger
```

---

## 4. End-to-End Application Flow 2: Live Activity Ingestion & Ambiguity Safeguard

```mermaid
sequenceDiagram
    autonumber
    participant Worker as IngestionWorker (PIB / PRS / NeVA / News)
    participant Res as IdentityResolutionService
    participant DB as SQLite (netalens.db)
    participant Feed as LiveCivicFeed.tsx
    actor User as Citizen / Voter

    Worker->>Worker: Fetches incoming item (e.g. news headline "Patil visits ward")
    Worker->>Res: resolve_politician(raw_name="Patil")
    Res->>DB: Lookup politician_aliases & candidate names
    DB-->>Res: Returns candidates (Sanjay Dina Patil, Amin Patel)
    Res->>Res: Check score & ambiguity threshold
    Note over Res: Top score 0.77 < 0.80 threshold.<br/>Flagged as AMBIGUOUS.
    Res-->>Worker: Matched: False, requires_review: True
    Worker->>Worker: SAFEGUARD TRIGGERED: Rejects unverified item!
    
    Worker->>Worker: Fetches verified release ("Shri Narendra Modi approves scheme")
    Worker->>Res: resolve_politician(raw_name="Shri Narendra Modi")
    Res->>Res: Strips "Shri", exact alias match + party BJP
    Res-->>Worker: Matched: True, Confidence: 0.95
    Worker->>DB: Upserts into political_activities (dedup via external_reference_id)
    Worker->>DB: Updates ingestion_jobs log
    
    User->>Feed: Loads landing page section #live-intelligence
    Feed->>DB: GET /api/v1/activities/recent
    DB-->>Feed: Returns verified activities feed
    Feed->>User: Renders verified activities with publisher badges & source URLs
```

---

## 5. End-to-End Application Flow 3: Candidate Comparison (Zero Winner Rule)

```mermaid
sequenceDiagram
    autonumber
    actor User as Citizen / Voter
    participant UI as CandidateComparisonTeaser.tsx
    participant API as FastAPI (/api/v1/compare)
    participant CompSvc as comparison_service.py
    participant DB as SQLite (netalens.db)

    User->>UI: Selects Candidate 1 (Arvind Sawant) & Candidate 2 (Rahul Shewale)
    UI->>API: GET /api/v1/compare?c1=arvind-sawant&c2=rahul-shewale
    API->>CompSvc: compare_candidates(slug1, slug2)
    CompSvc->>DB: Fetch financial metrics, criminal cases, attendance for both candidates
    DB-->>CompSvc: Returns relational metric graphs
    CompSvc->>CompSvc: Normalizes comparative values with 5-state integrity
    Note over CompSvc: ZERO WINNER RULE:<br/>No subjective letter grades, scores, or winner badges calculated!
    CompSvc-->>API: Returns CandidateComparisonResponse
    API-->>UI: JSON with normalized side-by-side metric columns
    UI->>User: Renders comparative ledger with direct document citations
```
