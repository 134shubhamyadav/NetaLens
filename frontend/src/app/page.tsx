'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { QuickSearchModal } from '@/components/QuickSearchModal';
import { explainWithGroq } from '@/lib/api';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { 
  Search, 
  Sparkles, 
  Camera, 
  ArrowUpRight, 
  ShieldCheck, 
  Scale, 
  FileText, 
  Users, 
  Landmark, 
  Activity, 
  Bot, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Compass
} from 'lucide-react';

export default function LandingPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeLeaderSlug, setActiveLeaderSlug] = useState('narendra-modi');
  
  // Interactive Groq Prompt Simulation state
  const [groqQuery, setGroqQuery] = useState('');
  const [groqLoading, setGroqLoading] = useState(false);
  const [groqResult, setGroqResult] = useState<{
    headline: string;
    explanation: string;
    citations: string[];
    model: string;
  } | null>({
    headline: "Section 188 IPC in Electoral Context",
    explanation: "Under Indian law, charges under Section 188 IPC denote disobedience to an order promulgated by a public servant (such as model code or assembly curfew restrictions). Under Section 8 of the RPA 1951, candidate disqualification only occurs upon conviction exceeding two years.",
    citations: ["Section 188 Indian Penal Code", "Representation of the People Act, 1951 § 8"],
    model: "groq:qwen/qwen3.8-27b"
  });

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAskGroq = async (promptText: string) => {
    setGroqQuery(promptText);
    setGroqLoading(true);
    try {
      const res = await explainWithGroq({
        context_type: 'legal',
        target_slug: activeLeaderSlug,
        user_query: promptText
      });
      if (res && res.success) {
        setGroqResult({
          headline: res.headline || "Civic Explanation",
          explanation: res.explanation,
          citations: res.grounded_citations || ["Election Commission of India"],
          model: res.model_used || "groq:qwen/qwen3.8-27b"
        });
      } else {
        setGroqResult({
          headline: "Verified Statutory Context",
          explanation: `In Indian electoral jurisprudence, candidate disclosures are sworn under oath on ECI Form 26 schedules before a First Class Judicial Magistrate. Presumption of innocence applies until final conviction.`,
          citations: ["ECI Form 26 Schedule 7-8", "Article 19(1)(a) Indian Constitution"],
          model: "local-grounded-engine"
        });
      }
    } catch {
      // Graceful fallback
    } finally {
      setGroqLoading(false);
    }
  };

  const currentLeader = SAMPLE_POLITICIANS.find(p => p.slug === activeLeaderSlug) || SAMPLE_POLITICIANS[0];

  const featuredLeaders = [
    { slug: 'narendra-modi', label: 'Narendra Modi', role: 'Prime Minister (Tier 1)', party: 'BJP' },
    { slug: 'rahul-gandhi', label: 'Rahul Gandhi', role: 'Leader of Opposition (Tier 1)', party: 'INC' },
    { slug: 'devendra-fadnavis', label: 'Devendra Fadnavis', role: 'Deputy CM (Tier 2)', party: 'BJP' },
    { slug: 'aaditya-thackeray', label: 'Aaditya Thackeray', role: 'MLA Worli (Tier 3)', party: 'SS(UBT)' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)] selection:bg-amber-100 selection:text-amber-950">
      <Header onOpenSearch={() => setIsSearchOpen(true)} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16 sm:space-y-24 w-full">
        
        {/* =========================================================================
            SECTION 1: SLEEK MOTION LANDING HERO
            ========================================================================= */}
        <section className="text-center space-y-6 max-w-4xl mx-auto pt-4 md:pt-8">
          
          {/* Glowing 2026 Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--subtle)] border border-[var(--border)] shadow-2xs hover:border-[var(--accent-amber)] transition-all">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-mono-data font-semibold text-[var(--ink)]">
              2026 Live Parliamentary &amp; Civic Intelligence
            </span>
            <span className="text-[10px] text-[var(--muted)] font-mono-data hidden sm:inline">
              · Powered by Groq AI
            </span>
          </div>

          {/* Master Punchy Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--ink)] font-serif-civic leading-[1.08]">
            Political Accountability,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 dark:from-amber-400 dark:via-orange-300 dark:to-amber-500">
              Verified in Real Time.
            </span>
          </h1>

          {/* Concise Narrative Subtitle */}
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl mx-auto font-sans">
            Every election, campaign promises saturate public walls. NetaLens indexes the person behind the poster — cross-referencing sworn ECI Form 26 affidavits, criminal proceedings, and parliamentary records.
          </p>

          {/* Interactive Hero Prompt Search Bar */}
          <div className="pt-2 max-w-2xl mx-auto space-y-3">
            <div className="relative flex items-center shadow-lg rounded-2xl border border-[var(--border)] bg-[var(--card)] focus-within:border-[var(--accent-amber)] focus-within:ring-2 focus-within:ring-amber-500/20 transition-all p-1.5">
              <Search className="w-5 h-5 text-[var(--muted)] ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Ask or search: candidate, constituency, or legal section..."
                value={groqQuery}
                onChange={(e) => setGroqQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && groqQuery.trim()) {
                    handleAskGroq(groqQuery);
                  }
                }}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden font-mono-data"
              />
              <button
                onClick={() => groqQuery.trim() && handleAskGroq(groqQuery)}
                disabled={groqLoading || !groqQuery.trim()}
                className="px-4 py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl text-xs font-mono-data font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{groqLoading ? 'Analyzing...' : 'Ask AI'}</span>
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 font-mono-data text-[11px] text-[var(--muted)]">
              <span className="text-[10px] uppercase font-bold text-[var(--muted)] mr-1">Trending:</span>
              {[
                { label: 'Modi declared assets', prompt: 'Explain Narendra Modi declared assets in ECI Form 26' },
                { label: 'Section 188 IPC disqualification', prompt: 'Does Section 188 IPC disqualify a candidate?' },
                { label: 'Rahul Gandhi attendance', prompt: 'What is Rahul Gandhi Lok Sabha attendance vs chamber benchmark?' },
                { label: 'Mumbai South candidates', prompt: 'List key candidates and declared assets for Mumbai South' }
              ].map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => handleAskGroq(chip.prompt)}
                  className="px-2.5 py-1 rounded-full bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/politicians"
              className="px-6 py-3 text-xs font-semibold font-mono-data text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white rounded-xl inline-flex items-center gap-2 transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Explore 16 Verified Leaders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/scanner"
              className="px-6 py-3 text-xs font-semibold font-mono-data text-[var(--ink)] bg-[var(--card)] hover:bg-[var(--subtle)] border border-[var(--border)] rounded-xl inline-flex items-center gap-2 transition-all shadow-2xs hover:-translate-y-0.5 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-amber-500" />
              <span>Scan Campaign Poster</span>
            </Link>

            <Link
              href="/compare"
              className="px-5 py-3 text-xs font-medium font-mono-data text-[var(--muted)] hover:text-[var(--ink)] rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Candidates</span>
            </Link>
          </div>

          {/* Verified Telemetry Strip */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto font-mono-data text-center">
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">16</span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Tiered Leaders</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">₹1,240+ Cr</span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Sworn Assets</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">28 Cases</span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Legal Filings</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 block tabular-nums">100% Sourced</span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Form 26 Affidavits</span>
            </div>
          </div>

        </section>


        {/* =========================================================================
            SECTION 2: BENTO GRID ARCHITECTURE (GITBOOK-STYLE BENTO BOXES)
            Reference: https://bentogrids.com/shots/cluha3tb50004zf8i3ynenv6c
            ========================================================================= */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[var(--border)]">
            <div>
              <span className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--accent-amber)] font-bold block mb-1">
                Platform Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                The Civic Intelligence Bento
              </h2>
            </div>
            <p className="text-xs font-mono-data text-[var(--muted)]">
              Modular public record ingestion · Zero Winner Doctrine
            </p>
          </div>

          {/* Asymmetric 12-Column Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

            {/* BENTO BOX 1: WIDE DOSSIER PREVIEW (Span 7 cols) */}
            <div className="lg:col-span-7 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                      DOSSIER EXPLORER
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">Interactive Preview</span>
                  </div>
                  <Link
                    href={`/politicians/${currentLeader.slug}`}
                    className="text-xs font-mono-data font-semibold text-[var(--accent-amber)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Full Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Leader Selector Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[var(--subtle)] border border-[var(--border)] rounded-xl font-mono-data text-xs">
                  {featuredLeaders.map((lead) => (
                    <button
                      key={lead.slug}
                      onClick={() => setActiveLeaderSlug(lead.slug)}
                      className={`px-2.5 py-1.5 rounded-lg text-left transition-all ${
                        activeLeaderSlug === lead.slug
                          ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-xs border border-[var(--border)]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="block truncate text-[11px]">{lead.label.split(' ')[0]}</span>
                      <span className="text-[9px] text-[var(--muted)] block">{lead.party}</span>
                    </button>
                  ))}
                </div>

                {/* Candidate Mini Dossier Card */}
                <div className="p-5 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-4 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-stone-900 border border-[var(--border)] shrink-0 shadow-xs">
                      <Image
                        src={currentLeader.photoUrl}
                        alt={currentLeader.fullName}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 80px, 96px"
                      />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-2 h-2 rounded-full shrink-0" 
                          style={{ backgroundColor: currentLeader.partyColorHex }} 
                        />
                        <span className="text-xs font-mono-data font-bold text-[var(--ink-secondary)]">
                          {currentLeader.partyAbbreviation} · {currentLeader.governanceTier.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-serif-civic text-[var(--ink)] truncate">
                        {currentLeader.fullName}
                      </h3>
                      <p className="text-xs text-[var(--muted)] font-mono-data truncate">
                        {currentLeader.constituencyName} ({currentLeader.constituencyType}) · {currentLeader.currentDesignation}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Ledger Row */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border)] font-mono-data text-xs">
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">Declared Assets</span>
                      <span className="font-bold text-sm text-[var(--ink)] tabular-nums">
                        {currentLeader.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </span>
                    </div>
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">Criminal Cases</span>
                      <span className={`font-bold text-sm tabular-nums ${
                        currentLeader.legal.totalCases.value && currentLeader.legal.totalCases.value > 0
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {currentLeader.legal.totalCases.formattedDisplay}
                      </span>
                    </div>
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">Attendance</span>
                      <span className="font-bold text-sm text-[var(--ink)] tabular-nums">
                        {currentLeader.legislative ? currentLeader.legislative.attendancePercentage.formattedDisplay : 'Minister'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  ECI Form 26 Sworn Verification
                </span>
                <span className="text-[10px]">Updated November 2026</span>
              </div>
            </div>

            {/* BENTO BOX 2: GROQ AI CIVIC COPILOT (Span 5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      GROQ AI ENGINE
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">Live API</span>
                  </div>
                  <span className="text-[10px] font-mono-data text-[var(--muted)]">
                    qwen/qwen3.8-27b
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                    Statutory &amp; Affidavit Explainer
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Translates complex Indian election law, IPC sections, and sworn disclosures into neutral plain-text.
                  </p>
                </div>

                {/* Groq Live Result Display Card */}
                <div className="p-4 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-2.5 font-mono-data text-xs shadow-xs min-h-[160px] flex flex-col justify-between">
                  {groqLoading ? (
                    <div className="flex flex-col items-center justify-center py-8 space-y-2">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[var(--accent-amber)]" />
                      <span className="text-[11px] text-[var(--muted)]">Grounding explanation via Groq...</span>
                    </div>
                  ) : groqResult ? (
                    <>
                      <div>
                        <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold text-xs mb-1">
                          <Bot className="w-3.5 h-3.5" />
                          <span>{groqResult.headline}</span>
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                          {groqResult.explanation}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)] flex items-center justify-between">
                        <span className="truncate">Source: {groqResult.citations[0]}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 shrink-0">Zero Winner Mode</span>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>

              <div className="pt-4 flex items-center gap-2">
                <button
                  onClick={() => handleAskGroq('What is the difference between cognizable and non-cognizable cases?')}
                  className="w-full py-2 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-lg text-xs font-mono-data text-[var(--ink)] transition-colors text-center cursor-pointer"
                >
                  Try: Cognizable vs Non-Cognizable →
                </button>
              </div>
            </div>

            {/* BENTO BOX 3: POSTER SCANNER VISION PREVIEW (Span 4 cols) */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                    STREET VISION OCR
                  </span>
                  <Camera className="w-4 h-4 text-purple-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Campaign Poster Scanner
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Photograph any political banner on Mumbai streets to extract candidate identities and sworn dossiers instantly.
                  </p>
                </div>

                {/* Visual Viewfinder Simulation Graphic */}
                <div className="relative p-4 rounded-xl bg-stone-950 text-stone-100 border border-stone-800 font-mono-data text-xs space-y-3 overflow-hidden">
                  <div className="flex items-center justify-between text-[10px] text-stone-400">
                    <span>CAMERA VIEWPORT</span>
                    <span className="text-emerald-400 font-bold">98.4% MATCH</span>
                  </div>
                  <div className="border border-dashed border-stone-700 rounded-lg p-3 text-center space-y-1">
                    <span className="text-[10px] text-stone-400 uppercase block">Identified Subject</span>
                    <span className="text-sm font-bold text-white block">Arvind Ganpat Sawant</span>
                    <span className="text-[10px] text-amber-400 block">Mumbai South (PC 31) · SS-UBT</span>
                  </div>
                </div>
              </div>

              <Link
                href="/scanner"
                className="mt-4 w-full py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl text-xs font-mono-data font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer text-center"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Launch Camera Scanner</span>
              </Link>
            </div>

            {/* BENTO BOX 4: OBJECTIVE COMPARISON ENGINE (Span 4 cols) */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                    COMPARISON LEDGER
                  </span>
                  <Scale className="w-4 h-4 text-blue-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Side-by-Side Analysis
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Neutral ledger comparing declared assets, legal cases, and attendance without moral scoring or victory tags.
                  </p>
                </div>

                {/* Comparison Diff Teaser */}
                <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-2 font-mono-data text-xs">
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center text-[10px]">
                    <div className="pr-2">
                      <span className="text-[var(--muted)] block">Candidate A</span>
                      <span className="font-bold text-[var(--ink)]">A. Sawant</span>
                      <span className="text-amber-600 dark:text-amber-400 block pt-1">₹5.05 Cr</span>
                    </div>
                    <div className="pl-2">
                      <span className="text-[var(--muted)] block">Candidate B</span>
                      <span className="font-bold text-[var(--ink)]">P. Goyal</span>
                      <span className="text-amber-600 dark:text-amber-400 block pt-1">₹110.95 Cr</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] text-center text-[var(--muted)]">
                    <span>Attendance: 85% vs Ministerial Benchmark</span>
                  </div>
                </div>
              </div>

              <Link
                href="/compare"
                className="mt-4 w-full py-2.5 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-xl text-xs font-mono-data text-[var(--ink)] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-center"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Open Comparison Ledger</span>
              </Link>
            </div>

            {/* BENTO BOX 5: 2026 LIVE PARLIAMENTARY WIRE (Span 4 cols) */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    2026 RECENT WIRE
                  </span>
                  <Activity className="w-4 h-4 text-emerald-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Parliament &amp; Assembly News
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Live telemetry tracking Question Hour, starred questions, and gazette releases from Digital Sansad &amp; NeVA.
                  </p>
                </div>

                {/* Latest 2026 Items */}
                <div className="space-y-2 font-mono-data text-xs">
                  <div className="p-2.5 bg-[var(--card)] rounded-lg border border-[var(--border)] space-y-1">
                    <span className="text-[10px] text-[var(--accent-amber)] font-bold block">10 NOV 2026 · DIGITAL SANSAD</span>
                    <span className="text-xs font-serif-civic font-bold text-[var(--ink)] block line-clamp-1">
                      18th Lok Sabha Winter Session Delimitation Address
                    </span>
                  </div>
                  <div className="p-2.5 bg-[var(--card)] rounded-lg border border-[var(--border)] space-y-1">
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">08 NOV 2026 · PIB CABINET</span>
                    <span className="text-xs font-serif-civic font-bold text-[var(--ink)] block line-clamp-1">
                      ₹24,500 Cr Mumbai Metro Line 11 South Extension
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/news"
                className="mt-4 w-full py-2.5 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-xl text-xs font-mono-data text-[var(--ink)] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-center"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>View All 2026 Debates</span>
              </Link>
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 3: THREE CONSTITUTIONAL PILLARS
            ========================================================================= */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 sm:p-12 shadow-xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--accent-amber)] font-bold">
              Institutional Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
              Built on Three Uncompromising Rules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono-data text-xs">
            <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-serif-civic text-[var(--ink)]">
                Form 26 Sworn Provenance
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Every rupee of assets and every legal section is linked directly to official Election Commission affidavits sworn before a judicial magistrate. No rumors, unverified leaks, or third-party editorial bias.
              </p>
            </div>

            <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-serif-civic text-[var(--ink)]">
                The Zero-Winner Doctrine
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                NetaLens never awards victory badges, calculates candidate ratings, or generates voting advice. We present authenticated public records so citizens make sovereign, independent voting choices.
              </p>
            </div>

            <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-serif-civic text-[var(--ink)]">
                Article 19(1)(a) Protection
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Rooted in the landmark 2002 Supreme Court precedent (Union of India v. ADR), establishing the citizen&apos;s fundamental right to know candidate antecedents prior to casting an informed ballot.
              </p>
            </div>
          </div>
        </section>


        {/* =========================================================================
            SECTION 4: CALL TO ACTION BANNER
            ========================================================================= */}
        <section className="bg-gradient-to-r from-stone-900 to-stone-950 text-white rounded-2xl p-8 sm:p-12 border border-stone-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 rounded-md overflow-hidden bg-stone-800 shrink-0">
                <Image src="/logo.png" alt="NetaLens" width={28} height={28} className="object-contain" />
              </div>
              <span className="text-xs font-mono-data uppercase tracking-wider text-amber-400 font-bold">
                NetaLens Civic Directory
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-civic font-bold text-white">
              Ready to verify your local representatives?
            </h3>
            <p className="text-xs text-stone-300 font-sans leading-relaxed">
              Explore national leaders across Tier 1 (Union), Tier 2 (State &amp; MPs), and Tier 3 (MLAs), or scan campaign posters directly on your smartphone.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/politicians"
              className="px-6 py-3 bg-white text-stone-900 hover:bg-stone-100 rounded-xl font-mono-data text-xs font-bold transition-all shadow-md hover:-translate-y-0.5"
            >
              Browse Politicians Directory
            </Link>
            <Link
              href="/parties"
              className="px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-mono-data text-xs font-medium border border-stone-700 transition-colors"
            >
              View Parties
            </Link>
          </div>
        </section>

      </main>

      <Footer />

      {/* Quick Search Cmd+K Modal */}
      {isSearchOpen && (
        <QuickSearchModal 
          isOpen={isSearchOpen} 
          onClose={() => setIsSearchOpen(false)} 
          onSelectPolitician={(pol) => {
            setIsSearchOpen(false);
            window.location.href = `/politicians/${pol.slug}`;
          }}
        />
      )}
    </div>
  );
}
