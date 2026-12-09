# NETALENS VISUAL DESIGN SYSTEM — "CIVIC LEDGER" (अशोक एडिटोरियल)

**Design System Version:** 1.0.0  
**Design Lead:** Antigravity Senior Product Designer & Architect  
**Classification:** Public Civic-Tech Architecture  
**Core Tone:** Authoritative, Neutral, High-Legibility, Editorial, Dignified.

---

## 1. Design Philosophy & Guiding Principles

NetaLens exists in the public interest. It is not an entertainment portal, a political fan site, or a venture-backed SaaS dashboard. It must convey the seriousness and credibility of constitutional documents (like the Gazette of India) combined with the polished clarity of modern investigative data journalism (such as *The Hindu Data Stories*, *PRS India*, and *The New York Times Graphics*).

### The Four Pillars
1. **Dignity over Spectacle:** Avoid gratuitous 3D blobs, neon glows, purple-to-pink gradient cards, and playful gamification badges. The UI treats electoral data with sober respect.
2. **Strict Political Color Neutrality:** Indian political parties have strong color associations (saffron, green, blue, red). NetaLens' foundational palette does not adopt any party's primary hue as its background or main branding. Accent colors are used strictly semantically (e.g., emerald for high attendance, muted crimson for criminal records).
3. **Data Legibility as an Accessibility Imperative:** Citizens of all age groups and visual abilities browse voter info on affordable smartphones under bright outdoor sunlight. High contrast (WCAG AAA), crisp typographic hierarchy, and clear touch targets (minimum 44x44px) are mandatory.
4. **Honest Information Representation:** Missing data is never hidden or represented as zero. Null states are styled with an intentional "Not Disclosed" badge.

---

## 2. Color Palette & Semantic Tokens

### Ground & Structural Surfaces
| Token | Hex Value | Role | Usage |
| :--- | :--- | :--- | :--- |
| `surface-canvas` | `#FBFBFA` | Warm Editorial Linen | Page background; eliminates clinical harshness of `#FFFFFF`. |
| `surface-card` | `#FFFFFF` | Pure White | Elevated content cards, tables, search dialogs. |
| `surface-subtle` | `#F4F4F1` | Warm Stone | Table alternating rows, code blocks, quote containers. |
| `surface-dark` | `#0B132B` | Deep Midnight Ink | Primary CTAs, high-impact banners, footer. |
| `border-subtle` | `#E5E7EB` | Hairline Muted | Standard card outlines, table dividers. |
| `border-strong` | `#D1D5DB` | Definition Border | Input borders, active tabs, prominent dividers. |

### Brand & Civic Accent Colors
| Token | Hex Value | Meaning / Context |
| :--- | :--- | :--- |
| `brand-navy` | `#0F172A` / `#1E293B` | **Governance & Gravitas.** Represents the rule of law and constitutional permanence. |
| `brand-ochre` | `#C2410C` / `#B45309` | **Civic Warmth & Energy.** A restrained terracotta/ochre inspired by Indian soil and architecture. Used sparingly for highlights and active state rings. |
| `brand-cobalt` | `#2563EB` | **Action & Scan.** Camera trigger, upload borders, active link anchors. |

### Semantic Metric Colors
| Metric Domain | Token | Hex Value | Usage Example |
| :--- | :--- | :--- | :--- |
| **Clean / Positive** | `status-clean` | `#065F46` (Text) / `#ECFDF5` (Bg) | Zero criminal cases, >85% parliamentary attendance. |
| **Caution / Scrutiny** | `status-scrutiny` | `#991B1B` (Text) / `#FEF2F2` (Bg) | Declared IPC charges, pending court proceedings, heavy liabilities. |
| **Conviction / Severe** | `status-alert` | `#7F1D1D` (Text) / `#FEE2E2` (Bg) | Formal court convictions (with explicit court citations). |
| **Informational** | `status-neutral` | `#334155` (Text) / `#F1F5F9` (Bg) | Educational qualifications, constituency types. |
| **Not Disclosed** | `status-missing` | `#6B7280` (Text) / `#F3F4F6` (Bg) | Unspecified affidavit sections (clearly distinct from zero). |

---

## 3. Typography System

The typographic system pairs an **authoritative editorial serif** (for civic headers, investigative quotes, and official document motifs) with a **high-clarity neo-grotesque sans** (for dense data tables, microcopy, and UI controls) and a **tabular monospace** (for currency figures, IPC section codes, and attendance percentages).

```
Display & Section Headers: 
  "Newsreader", "Playfair Display", "Merriweather", Georgia, serif
  - Weights: 600 (SemiBold), 700 (Bold)
  - Characteristics: Elegant proportions, journalistic authority.

Body, UI & Navigation:
  "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
  - Weights: 400 (Regular), 500 (Medium), 600 (SemiBold)
  - Characteristics: High x-height, clear numerals, exceptional legibility at 12–14px.

Data, Metrics & Section Codes:
  "JetBrains Mono", "Geist Mono", "Fira Code", monospace
  - Weights: 500 (Medium), 700 (Bold)
  - Characteristics: Tabular numbers (equal width) preventing jitter during scans and comparisons.
```

### Typographic Scale
* **Display 1 (Hero Title):** `text-4xl sm:text-5xl lg:text-6xl` (Line-height: 1.1, tracking: -0.02em)
* **Heading 1 (Section Title):** `text-3xl sm:text-4xl` (Line-height: 1.2, tracking: -0.015em)
* **Heading 2 (Card Title):** `text-xl sm:text-2xl` (Line-height: 1.3, font-weight: 600)
* **Heading 3 (Sub-header):** `text-lg sm:text-xl` (Line-height: 1.4, font-weight: 600)
* **Body Large (Hero Subtitle):** `text-lg sm:text-xl` (Line-height: 1.6, text-slate-600)
* **Body Base (Standard Text):** `text-sm sm:text-base` (Line-height: 1.6, text-slate-700)
* **Microcopy & Metadata:** `text-xs sm:text-sm` (Line-height: 1.4, text-slate-500, uppercase tracking: 0.05em)
* **Metric Value:** `text-2xl sm:text-3xl font-mono font-bold tracking-tight`

---

## 4. Spacing, Grid & Layout Containers

Built on an 8-point spatial rhythm:
* **Micro-spacing:** 4px (`p-1`), 8px (`p-2`), 12px (`p-3`), 16px (`p-4`), 24px (`p-6`)
* **Macro-spacing:** 32px (`py-8`), 48px (`py-12`), 64px (`py-16`), 96px (`py-24`)

### Layout Grids
* **Container Max Widths:**
  * Global Page Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (1280px)
  * Editorial / Reading Container: `max-w-4xl mx-auto px-4` (896px)
  * Report Card Ledger: `max-w-5xl mx-auto px-4 sm:px-6` (1024px)
* **Borders & Radii:**
  * Cards & Containers: `rounded-xl` (12px) or `rounded-2xl` (16px) — never pill-shaped for large structural blocks.
  * Badges & Tags: `rounded-md` (6px) or `rounded-full` for status dots.
  * Inputs & Buttons: `rounded-lg` (8px).
* **Elevation / Shadows:**
  * Base: Subtle 1px borders (`border border-slate-200`) with zero heavy drop shadows (`shadow-sm` at most).
  * Hover / Focus: Delicate elevation lift (`shadow-md` with `border-slate-300`).
  * Modal / Scanner Dropdown: `shadow-xl shadow-slate-900/10`.

---

## 5. Navigation & Header System

1. **Top Notice Bar (Civic Status):**
   * Sits above the main nav.
   * Informs user: `"📍 Mumbai Pilot: Covering 6 Lok Sabha & Assembly Constituencies • Sourced from Official ECI Affidavits & MyNeta"`.
2. **Sticky Navigation Bar:**
   * Glassmorphism background: `bg-[#FBFBFA]/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50`.
   * **Left:** Brand Identity — NetaLens emblem (stylized optical aperture with Ashoka chakra spoke motif) + Wordmark **NetaLens** + Hindi subtitle *(नेता लेंस)*.
   * **Center (Desktop):**
     * *How It Works*
     * *Mumbai Pilot (6 LS)*
     * *Report Card Anatomy*
     * *Candidate Compare*
     * *Data Sources & Integrity*
   * **Right:**
     * Search button / input trigger (`Cmd+K` / `Ctrl+K` styled).
     * Primary CTA: **"Scan Poster"** (`bg-slate-900 text-white hover:bg-slate-800` with Lucide `Camera` icon).
3. **Mobile Navigation:**
   * Clean slide-out drawer or intuitive bottom app-bar with instant camera trigger, search shortcut, and constituency selector.

---

## 6. Comprehensive Page Sections (Landing Page Blueprint)

### Section 1: Top Institutional Header & Pilot Announcement
* Displays official pilot boundaries (Mumbai's 6 Lok Sabha constituencies: Mumbai South, South Central, North Central, North East, North West, North).
* Instant language toggle indicator (English / हिन्दी).

### Section 2: Hero Section ("The Civic Lens")
* **Tagline Pill:** `"Civic Awareness Powered by AI & Official Records"`
* **Headline:** `"Don't just see the poster."`  
  `"Know the person."`
* **Lead Paragraph:**  
  *Every street in Mumbai is covered with political banners. Behind the slogans are official records of declared wealth, educational degrees, criminal cases, and parliamentary attendance. NetaLens turns any campaign poster into an instant, verified public report card.*
* **Action Center:**
  * **Path 1 (Vision):** Prominent **"Scan a Campaign Poster"** CTA button with camera capture dialog trigger, drag-and-drop zone, and sample poster picker.
  * **Path 2 (Search):** Instant search bar for politician name, constituency, or political party with live autocomplete and Mumbai constituency pills.
* **Trust Badges:** Sourced from Election Commission of India (Form 26), ADR / MyNeta, and PRS India. 100% Non-Partisan.

### Section 3: Interactive "Poster to Report Card" Visual Simulator
* A side-by-side interactive demo showcasing what happens when a user snaps a poster:
  * **Left (Raw Poster View):** An illustrative Mumbai campaign poster with active AI bounding boxes highlighting the candidate's face, party symbol, and name slogan.
  * **Center (Processing Pipeline):** Visual indicators: `OCR Extraction` ➔ `ECI Record Match (94% confidence)` ➔ `Affidavit Verification`.
  * **Right (Extracted Public Report Card):** The live verified profile card showing Total Assets, Criminal Cases breakdown (with pending vs. conviction tags), Parliamentary Attendance, and direct links to original ECI Form 26 PDF.
  * **Interactive Feature:** Users can toggle between 3 sample posters (e.g., South Mumbai, North East Mumbai, North Mumbai) to see live simulated extractions.

### Section 4: Live Mumbai Constituency Explorer
* Tabs or interactive grid covering Mumbai's 6 Parliamentary seats:
  1. **Mumbai South (Colaba, Malabar Hill, Byculla, etc.)**
  2. **Mumbai South Central (Dadar, Mahim, Sion, Chembur, etc.)**
  3. **Mumbai North Central (Bandra, Kurla, Kalina, Vile Parle, etc.)**
  4. **Mumbai North East (Ghatkopar, Mulund, Bhandup, Vikhroli, etc.)**
  5. **Mumbai North West (Andheri, Versova, Goregaon, Jogeshwari, etc.)**
  6. **Mumbai North (Borivali, Dahisar, Kandivali, Malad, etc.)**
* Each card previews verified candidate data points with direct "View Report Card" links.

### Section 5: The Anatomy of a Report Card (Core Pillars)
Four structured ledger blocks illustrating the depth and rigor of the data:
1. **Financial Transparency:** Movable vs. immovable assets, liabilities, spouse & dependent declarations, historical wealth progression.
2. **Legal Ledger & Scrutiny:** Clear differentiation between FIR allegations, charges framed by courts, and convictions. IPC/BNS section descriptions in plain language.
3. **Legislative Performance:** Lok Sabha / Vidhan Sabha attendance %, questions tabled, debates joined, private member bills.
4. **Educational & Political Background:** Highest declared qualification, conferring university, party history, and tenure timeline.

### Section 6: Candidate Comparison Preview (Side-by-Side)
* An illustrative comparison module demonstrating how two candidates in a Mumbai constituency can be evaluated side-by-side.
* Demonstrates comparative metric cards (Assets, Liabilities, Criminal Cases, Attendance).
* Prominently highlights the **Zero Winner Rule**: *NetaLens never calculates a "score" or declares a winner. We present objective public facts so voters can decide for themselves.*

### Section 7: Sourcing & Neutrality Manifesto
* Highlighting our data integrity commitments:
  * Rule 1: Sourced directly from official ECI Form 26 oath affidavits and legislative secretariats.
  * Rule 2: Timestamped records with immutable source links to original PDFs.
  * Rule 3: Missing data is strictly labeled as "Not Disclosed", never coerced to zero.
  * Rule 4: Presumption of innocence and legal distinction between pending allegations and convictions.
  * Rule 5: 100% Non-partisan — no corporate or political party funding.

### Section 8: Frequently Asked Questions (FAQ)
* Accordion addressing key citizen questions:
  * *How accurate is the poster recognition?*
  * *What if the AI makes a mistake on a poster? (Fallback to manual confirmation)*
  * *Where do you get the financial and criminal record data?*
  * *Is NetaLens affiliated with any political party?*
  * *When will NetaLens expand outside of Mumbai?*

### Section 9: Poster Upload & Camera Capture Modal
* Reusable modal dialog for camera stream or image file drop.
* Includes sample test images for immediate testing without leaving desktop.
* Previews OCR extraction status and confidence scores.

### Section 10: Institutional Footer
* Links to ECI portal, ADR MyNeta, PRS Legislative Research.
* Constitutional quotation: *"The voter has a fundamental right to know the antecedents of the candidates contesting elections." — Supreme Court of India (2002)*.
* Open-source repository links, license, and disclaimer.

---

## 7. Responsive Breakpoint Strategy

* **Mobile Small (`< 640px`):** Single-column stacked cards, full-width touch buttons, sticky bottom navigation pill for scanner, compact tabular views.
* **Tablet (`640px - 1023px`):** 2-column grid for constituency cards, scrollable comparison tables, responsive navigation drawer.
* **Desktop (`>= 1024px`):** Full 3-column / 4-column feature grids, side-by-side interactive simulator, persistent search shortcuts (`Cmd+K`).
