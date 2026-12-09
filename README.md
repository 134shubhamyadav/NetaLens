# NetaLens (नेता लेंस)

> **"Don't just see the poster. Know the person."**  
> AI-powered civic-tech platform for Indian voters. Snap a campaign poster, identify the politician, and get a verified public report card based on official election affidavits and parliamentary records.

---

## 🏛️ Project Overview

In Indian elections, street corners and highways are covered with political banners. Ordinary voters often lack immediate, accessible context on the candidates' declared assets, educational background, pending criminal cases, and legislative attendance.

NetaLens solves this:
- **Scan Poster:** Upload or snap a photo of any political banner.
- **Identify Politician:** AI vision + OCR detects names, party symbols, and faces.
- **Verified Report Card:** Instantly browse verified data from ECI affidavits, ADR/MyNeta, and PRS records.
- **Candidate Comparison:** Compare two candidates side-by-side with zero political bias or voting recommendations.
- **Bilingual AI Explanations:** Understand complex legal sections in simple English and Hindi.

---

## 🚀 Quick Start (Phase 1 — Frontend Landing Page)

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or pnpm

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the landing page.

---

## 📁 Repository Structure

```
NetaLens/
├── PROJECT.md          # Complete project vision and master context
├── ROADMAP.md          # 8-phase execution roadmap and progress tracker
├── ARCHITECTURE.md     # System design, data flow, and tech stack
├── DATABASE.md         # Normalized PostgreSQL schema and ERD
├── DATA_SOURCES.md     # Verification protocols and official sources
├── README.md           # Setup and developer documentation
├── frontend/           # Next.js 14 App Router, TypeScript, Tailwind CSS
└── backend/            # Python FastAPI backend (Phase 2)
```

---

## ⚖️ Civic Neutrality & Legal Disclaimer

NetaLens is an independent, non-partisan civic-tech initiative. It does not endorse, favor, or oppose any political party, candidate, or coalition. All displayed metrics are sourced directly from publicly accessible documents submitted by candidates to the Election Commission of India (ECI) or published by official legislative secretariats.
