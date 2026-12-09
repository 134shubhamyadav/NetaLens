# NetaLens (नेता लेंस) — Frontend & UI/UX Audit

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  
**Design Standard:** Unslop Institutional Civic Design (`heydamir/unslop`)  

---

## 1. Overall Layout & Visual Experience

The application is structured as an editorial civic publication. It dispenses with consumer web app tropes (bright gradients, bouncing badges, animated avatars) in favor of high-density government gazette typography and restrained stone borders.

```
+--------------------------------------------------------------------------------------------------+
| Top Gazette Bar: NETALENS CIVIC ARCHIVE · VERIFIED VIA ECI FORM 26 SWORN AFFIDAVITS              |
+--------------------------------------------------------------------------------------------------+
| Main Navigation: NetaLens (नेता लेंस) | Directory | Live Feed | Comparison | Scanner | [⌘K Search]|
+--------------------------------------------------------------------------------------------------+
| Section 1: Hero — Institutional Thesis & Direct Proof Citations                                  |
| Section 2: How It Works — 3-Step Verification Ledger                                             |
| Section 3: Poster Simulator — Street Hoarding Multimodal OCR Decomposition                       |
| Section 4: Representative Directory — Tier 1 / Tier 2 / Tier 3 & Mumbai 6 PC Seat Tabs           |
| Section 5: Report Card Anatomy — 4 Accountability Dimensions Visualized                          |
| Section 6: Candidate Comparison Engine — Side-by-Side Dual Selectors (Zero Winner Rule)          |
| Section 7: Live Intelligence Feed — PIB / Sansad / NeVA Stream & Entity Resolution Sandbox       |
| Section 8: Sourcing Manifesto — 6 Non-Negotiable Data Integrity Pillars                          |
| Section 9: Citizen Knowledge Base — Accordion FAQ on Legal Protections & Form 26                 |
| Section 10: Institutional Footer — Supreme Court Article 19(1)(a) Constitutional Citation        |
+--------------------------------------------------------------------------------------------------+
```

---

## 2. Typography & Color System

### A. Typography
1. **Headlines & Editorial Callouts:** Georgia serif (`font-serif-civic`).
   - Used for leader names, section headers, and formal constitutional quotations.
   - Conveys institutional permanence and legal credibility.
2. **Numeric Values & Metadata:** Monospace (`font-mono-data`).
   - Uses `font-feature-settings: "tnum" on, "lnum" on` for tabular alignment of financial figures (`₹ 18,52,41,890`) and percentages.
   - Prevents column jitter in comparative tables.
3. **Body Text:** Clean system sans-serif (`-apple-system, BlinkMacSystemFont, Segoe UI, Roboto`).

### B. Color Tokens (`frontend/src/app/globals.css`)
- **Canvas (`--canvas`):** `#FAFAF9` (Warm neutral stone paper background)
- **Card Background (`--card`):** `#FFFFFF` (Pure white for raised ledger cards)
- **Ink (`--ink`):** `#0C0A09` (High-contrast deep stone black)
- **Muted (`--muted`):** `#57534E` (Subdued stone gray for provenance labels)
- **Border (`--border`):** `#E7E5E4` (1px subtle border)
- **Border Strong (`--border-strong`):** `#D6D3D1` (Active tab & card focus borders)

---

## 3. Component-by-Component UX Audit

### 1. `Header.tsx`
- **Strengths:** Clean gazette top bar, clear brand emblem (`N NetaLens`), instant `⌘K` keyboard pill.
- **Responsive Behavior:** Navigation links collapse into an accessible drawer on screens `< 768px`.
- **Friction Point:** The `⌘K` shortcut trigger is hidden on small screens (`hidden sm:flex`). Mobile users must rely on the mobile drawer menu or hero button.

### 2. `Hero.tsx`
- **Strengths:** Removed hype text ("Instant 500ms AI scan!"); replaced with constitutional mission statement. Proof bar cites official ECI Form 26 PDFs and PRS attendance journals.
- **Interaction:** Offers inline search with dropdown recommendations.

### 3. `PosterSimulator.tsx`
- **Strengths:** Features bounding-box inspection tags (`[CANDIDATE_NAME]`, `[PARTY_SYMBOL]`, `[CAMPAIGN_SLOGAN]`). Zero neon glow or futuristic AI scanning laser animations.
- **Friction Point:** On mobile screens (`< 640px`), the bounding boxes overlay a scaled poster image, requiring horizontal panning if viewport is constrained.

### 4. `ConstituencyExplorer.tsx`
- **Strengths:** Clean segmented tabs: `All Leaders`, `Tier 1: Higher Officials`, `Tier 2: State & MPs`, `Tier 3: Local MLAs`. Constituency pills allow selecting Mumbai South, South Central, etc. Monospace asset totals and case counts provide instant scanning.
- **Visuals:** Replaced tier emojis with restrained badges: `Tier 1 · National Official`, `Tier 2 · State & Parliamentary`, `Tier 3 · Legislative Assembly`.

### 5. `PoliticianDetailModal.tsx`
- **Strengths:** 
  - Comprehensive tab navigation: Complete Ledger, Live Timeline & Proceedings (3), Finances, Legal, Legislative, Education.
  - Granular provenance footers on every metric showing Document Title, Page/Schedule number, Declaration Date, and Audit Date with direct links.
  - Live timeline dynamically fetches real parliamentary questions and cabinet announcements.
- **Friction Point:** On mobile viewports, the modal scrollable body can feel tall; tab bar horizontally scrolls nicely but could benefit from a floating back-to-top button.

### 6. `CandidateComparisonTeaser.tsx`
- **Strengths:** Enforces the "Zero Winner" rule. Side-by-side tabular comparison shows raw declared amounts and percentages without assigning synthetic scores or victory badges.
- **Responsive Behavior:** Stacks vertically on screens `< 640px` and arranges side-by-side on `>= 640px`.

### 7. `LiveCivicFeed.tsx`
- **Strengths:**
  - Ingestion worker telemetry displays active worker counts (4), indexed records (24), and multilingual aliases (91).
  - Category filter pills update the feed without reloading.
  - Interactive Entity Resolution Sandbox allows testing any name variant (e.g. `NaMo`, `Shri Narendra Modi`, `Patil`) and explains the exact match verdict and audit reason.

### 8. `ScannerModal.tsx`
- **Strengths:** Allows image drag-and-drop or selecting sample posters. Shows parsed bounding box tokens with confidence percentages. Includes plain-language legal explanation modals when clicking on IPC sections.

---

## 4. Accessibility & UI Inconsistencies

1. **Light / Dark Mode:**
   - Currently, the application is strictly designed for a light stone theme (`#FAFAF9`).
   - There is no dark-mode toggle; some modal headers use dark slate (`bg-slate-900`) for visual hierarchy while the rest of the application uses warm stone (`#FAFAF9`). Harmonizing these into unified stone tokens (`bg-stone-900`) will ensure 100% aesthetic consistency.
2. **Tabular Figures:**
   - Most financial numbers use `font-mono-data`. A few badges in older components still use standard sans numbers; these should be normalized to `font-mono-data` for uniform column alignment.
3. **Keyboard Accessibility:**
   - Modals support `Escape` key closing and `⌘K` opening. All interactive elements have focus indicators (`focus:outline-hidden` / `focus:ring-1`).
