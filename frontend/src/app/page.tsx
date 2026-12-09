'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { QuickSearchModal } from '@/components/QuickSearchModal';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { explainWithGroq } from '@/lib/api';
import {
  ALL_ACTIVITIES,
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  getAllIndiaStats
} from '@/data/allIndiaRegistry';
import {
  Search,
  Sparkles,
  Camera,
  ArrowUpRight,
  ShieldCheck,
  Scale,
  FileText,
  Users,
  Activity,
  Bot,
  AlertTriangle,
  ArrowRight,
  MapPin
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const stats = useMemo(() => getAllIndiaStats(), []);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeLeaderSlug, setActiveLeaderSlug] = useState('narendra-modi');
  const [activeRegion, setActiveRegion] = useState<string>('ALL');

  // Interactive Civic AI Prompt state
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<{
    headline: string;
    explanation: string;
    citations: string[];
    model: string;
  } | null>({
    headline: 'Section 8 RPA 1951 & Form 26 Sworn Disclosures',
    explanation:
      'Every candidate contesting Lok Sabha, Rajya Sabha, or State Assembly elections across India must file a sworn ECI Form 26 affidavit detailing assets, liabilities, education, and criminal cases. Disqualification under Section 8 of the Representation of the People Act, 1951 applies upon judicial conviction, not mere pending allegations.',
    citations: [
      'ECI Form 26 Sworn Affidavit Rules',
      'Representation of the People Act, 1951 § 8'
    ],
    model: 'gemini-4-hydrogen'
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAskAI = async (promptText: string) => {
    setAiQuery(promptText);
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await explainWithGroq({
        context_type: 'GENERAL_QUERY',
        target_slug: activeLeaderSlug,
        user_query: promptText
      });
      if (res && res.success) {
        setAiResult({
          headline: res.headline || 'Verified Civic Explanation',
          explanation: res.explanation,
          citations: res.grounded_citations || ['Election Commission of India'],
          model: res.model_used || 'gemini-4-hydrogen'
        });
      } else {
        setAiError(res?.error || 'Live Civic AI explanation is temporarily unavailable.');
      }
    } catch {
      setAiError('Unable to reach the NetaLens AI endpoint. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const currentLeader =
    ALL_POLITICIANS.find(p => p.slug === activeLeaderSlug) || ALL_POLITICIANS[0];

  const featuredLeaders = [
    { slug: 'narendra-modi', label: 'Narendra Modi', place: 'Varanasi, UP', party: 'BJP' },
    { slug: 'rahul-gandhi', label: 'Rahul Gandhi', place: 'Rae Bareli, UP', party: 'INC' },
    { slug: 'mk-stalin', label: 'M.K. Stalin', place: 'Chennai, TN', party: 'DMK' },
    { slug: 'mamata-banerjee', label: 'Mamata Banerjee', place: 'Kolkata, WB', party: 'AITC' },
    { slug: 'n-chandrababu-naidu', label: 'Chandrababu Naidu', place: 'Kuppam, AP', party: 'TDP' },
    { slug: 'arvind-kejriwal', label: 'Arvind Kejriwal', place: 'New Delhi, DL', party: 'AAP' }
  ].filter(item => ALL_POLITICIANS.some(p => p.slug === item.slug));

  const filteredStates = useMemo(() => {
    if (activeRegion === 'ALL') return ALL_STATES_UTS;
    if (activeRegion === 'UT') return ALL_STATES_UTS.filter(s => s.type === 'Union Territory');
    return ALL_STATES_UTS.filter(s => s.region === activeRegion && s.type === 'State');
  }, [activeRegion]);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)] selection:bg-amber-100 selection:text-amber-950">
      <Header onOpenSearch={() => setIsSearchOpen(true)} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16 sm:space-y-20 w-full">
        {/* SECTION 1: HERO */}
        <section className="text-center space-y-6 max-w-4xl mx-auto pt-2 md:pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--subtle)] border border-[var(--border)] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-mono-data font-semibold text-[var(--ink)]">
              All-India Civic Intelligence · {stats.totalStates} States &amp; {stats.totalUTs} Union Territories
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--ink)] font-serif-civic leading-[1.08]">
            Political Accountability,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 dark:from-amber-400 dark:via-orange-300 dark:to-amber-500">
              Every State. Every District.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl mx-auto font-sans">
            Inspect sworn ECI Form 26 affidavits, declared assets, legal filings, and parliamentary records for elected representatives across all 28 Indian States, 8 Union Territories, {stats.totalDistrictsAllIndia}+ districts, cities, and constituencies.
          </p>

          {/* Interactive Hero AI Prompt Bar */}
          <div className="pt-2 max-w-2xl mx-auto space-y-3">
            <div className="relative flex items-center shadow-lg rounded-2xl border border-[var(--border)] bg-[var(--card)] focus-within:border-[var(--accent-amber)] focus-within:ring-2 focus-within:ring-amber-500/20 transition-all p-1.5">
              <Search className="w-5 h-5 text-[var(--muted)] ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Ask Civic AI about any Indian leader, state, affidavit, or IPC/BNS law..."
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && aiQuery.trim()) {
                    handleAskAI(aiQuery);
                  }
                }}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--muted)] focus:outline-hidden font-mono-data"
              />
              <button
                onClick={() => aiQuery.trim() && handleAskAI(aiQuery)}
                disabled={aiLoading || !aiQuery.trim()}
                className="px-4 py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl text-xs font-mono-data font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading ? 'Analyzing...' : 'Ask AI'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 font-mono-data text-[11px] text-[var(--muted)]">
              <span className="text-[10px] uppercase font-bold text-[var(--muted)] mr-1">
                Try asking:
              </span>
              {[
                {
                  label: 'Narendra Modi vs Rahul Gandhi assets',
                  prompt: 'Compare Narendra Modi and Rahul Gandhi sworn Form 26 assets neutrally'
                },
                {
                  label: 'Tamil Nadu seats & leaders',
                  prompt: 'Summarize Tamil Nadu Lok Sabha & Vidhan Sabha seats and key leaders'
                },
                {
                  label: 'Why ministers lack PRS attendance',
                  prompt: 'Why do Union and State Ministers show Not Tracked in PRS attendance?'
                },
                {
                  label: 'Section 8 RPA disqualification',
                  prompt: 'When does a criminal case disqualify a candidate under Section 8 RPA 1951?'
                }
              ].map(chip => (
                <button
                  key={chip.label}
                  onClick={() => handleAskAI(chip.prompt)}
                  className="px-2.5 py-1 rounded-full bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/politicians"
              className="px-6 py-3 text-xs font-semibold font-mono-data text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white rounded-xl inline-flex items-center gap-2 transition-all shadow-md hover:-translate-y-0.5"
            >
              <Users className="w-4 h-4" />
              <span>Explore {stats.totalPoliticians} All-India Leaders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/constituencies"
              className="px-6 py-3 text-xs font-semibold font-mono-data text-[var(--ink)] bg-[var(--card)] hover:bg-[var(--subtle)] border border-[var(--border)] rounded-xl inline-flex items-center gap-2 transition-all shadow-2xs hover:-translate-y-0.5"
            >
              <MapPin className="w-4 h-4 text-[var(--accent-emerald)]" />
              <span>Browse 28 States, 8 UTs &amp; Districts</span>
            </Link>

            <Link
              href="/scanner"
              className="px-5 py-3 text-xs font-semibold font-mono-data text-[var(--ink)] bg-[var(--card)] hover:bg-[var(--subtle)] border border-[var(--border)] rounded-xl inline-flex items-center gap-2 transition-all shadow-2xs"
            >
              <Camera className="w-4 h-4 text-amber-500" />
              <span>Scan Poster</span>
            </Link>
          </div>

          {/* All-India Verified Metrics Strip */}
          <div className="pt-5 grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-4xl mx-auto font-mono-data text-center">
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">
                {stats.totalStates} + {stats.totalUTs}
              </span>
              <span className="text-[10px] uppercase text-[var(--muted)]">States &amp; UTs</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">
                {stats.totalDistrictsAllIndia}+
              </span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Districts Mapped</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">
                {stats.totalPoliticians}
              </span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Verified Leaders</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs">
              <span className="text-xl sm:text-2xl font-bold text-[var(--ink)] block tabular-nums">
                {stats.totalConstituenciesIndexed}
              </span>
              <span className="text-[10px] uppercase text-[var(--muted)]">Indexed Seats</span>
            </div>
            <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] shadow-2xs col-span-2 sm:col-span-1">
              <span className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 block tabular-nums">
                {stats.totalParties}
              </span>
              <span className="text-[10px] uppercase text-[var(--muted)]">ECI Parties</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: ALL-INDIA STATES, UTs & DISTRICTS QUICK EXPLORER */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-[var(--border)]">
            <div>
              <span className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--accent-emerald)] font-bold block mb-1">
                Complete Indian Union Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                Explore All 28 States &amp; 8 Union Territories
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                Select any State or Union Territory to inspect its districts, major cities, towns, localities, Lok Sabha / Vidhan Sabha seats, and elected leaders.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono-data text-[11px]">
              {[
                { id: 'ALL', label: 'All (36)' },
                { id: 'North', label: 'North' },
                { id: 'South', label: 'South' },
                { id: 'West', label: 'West' },
                { id: 'East', label: 'East' },
                { id: 'Central', label: 'Central' },
                { id: 'Northeast', label: 'Northeast' },
                { id: 'UT', label: '8 UTs' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveRegion(tab.id)}
                  className={`px-2.5 py-1 rounded-lg transition-linear-fast cursor-pointer ${
                    activeRegion === tab.id
                      ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold'
                      : 'bg-[var(--card)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {filteredStates.map(state => {
              const leaderCount = ALL_POLITICIANS.filter(
                p => (p.stateName || '').toLowerCase() === state.name.toLowerCase()
              ).length;
              return (
                <Link
                  key={state.code}
                  href={`/constituencies?state=${encodeURIComponent(state.name)}`}
                  className="p-3 bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent-amber)] rounded-xl transition-all group flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-mono-data font-bold px-1.5 py-0.5 rounded bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                        {state.code}
                      </span>
                      <span className="text-[9px] font-mono-data text-[var(--muted)]">
                        {state.type === 'Union Territory' ? 'UT' : state.region}
                      </span>
                    </div>
                    <h3 className="text-xs font-serif-civic font-bold text-[var(--ink)] group-hover:text-[var(--accent-amber)] truncate">
                      {state.name}
                    </h3>
                    <p className="text-[10px] text-[var(--muted)] font-mono-data truncate">
                      {state.capital}
                    </p>
                  </div>
                  <div className="pt-2 mt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-data text-[var(--muted)]">
                    <span>{state.totalDistricts} Dist</span>
                    <span className="text-[var(--ink)] font-semibold">{leaderCount} Leaders</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: BENTO GRID ARCHITECTURE */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[var(--border)]">
            <div>
              <span className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--accent-amber)] font-bold block mb-1">
                Platform Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                The All-India Civic Intelligence Bento
              </h2>
            </div>
            <p className="text-xs font-mono-data text-[var(--muted)]">
              Sworn Form 26 Affidavits · Digital Sansad · Zero Winner Doctrine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* BENTO BOX 1: DOSSIER PREVIEW */}
            <div className="lg:col-span-7 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                      DOSSIER EXPLORER
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">
                      Pan-India Preview
                    </span>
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
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1 bg-[var(--subtle)] border border-[var(--border)] rounded-xl font-mono-data text-xs">
                  {featuredLeaders.map(lead => (
                    <button
                      key={lead.slug}
                      onClick={() => setActiveLeaderSlug(lead.slug)}
                      className={`px-2.5 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                        activeLeaderSlug === lead.slug
                          ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-xs border border-[var(--border)]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="block truncate text-[11px]">{lead.label}</span>
                      <span className="text-[9px] text-[var(--muted)] block truncate">
                        {lead.party} · {lead.place}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Candidate Mini Dossier Card */}
                <div className="p-5 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-4 shadow-xs">
                  <div className="flex items-start gap-4">
                    <PoliticianAvatar
                      fullName={currentLeader.fullName}
                      slug={currentLeader.slug}
                      imageUrl={currentLeader.photoUrl}
                      partyColorHex={currentLeader.partyColorHex}
                      size="lg"
                    />
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: currentLeader.partyColorHex }}
                        />
                        <span className="text-xs font-mono-data font-bold text-[var(--ink-secondary)]">
                          {currentLeader.partyAbbreviation} · {currentLeader.stateName || 'India'}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-serif-civic text-[var(--ink)] truncate">
                        {currentLeader.fullName}
                      </h3>
                      <p className="text-xs text-[var(--muted)] font-mono-data truncate">
                        {currentLeader.constituencyName} ({currentLeader.constituencyType}) ·{' '}
                        {currentLeader.districtName ? `${currentLeader.districtName}, ` : ''}
                        {currentLeader.stateName}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border)] font-mono-data text-xs">
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">
                        Declared Assets
                      </span>
                      <span className="font-bold text-sm text-[var(--ink)] tabular-nums">
                        {currentLeader.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </span>
                    </div>
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">
                        Criminal Cases
                      </span>
                      <span
                        className={`font-bold text-sm tabular-nums ${
                          currentLeader.legal.totalCases.value &&
                          currentLeader.legal.totalCases.value > 0
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {currentLeader.legal.totalCases.formattedDisplay.split('(')[0]}
                      </span>
                    </div>
                    <div className="p-2.5 bg-[var(--subtle)] rounded-lg">
                      <span className="text-[9px] uppercase text-[var(--muted)] block">
                        Attendance
                      </span>
                      <span className="font-bold text-xs sm:text-sm text-[var(--ink)] tabular-nums block truncate">
                        {currentLeader.legislative
                          ? currentLeader.legislative.attendancePercentage.formattedDisplay.split('(')[0]
                          : 'Not Indexed'}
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
                <span className="text-[10px]">All 28 States &amp; 8 UTs</span>
              </div>
            </div>

            {/* BENTO BOX 2: CIVIC AI COPILOT */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      CIVIC AI ENGINE
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">
                      Server-Grounded
                    </span>
                  </div>
                  <span className="text-[10px] font-mono-data text-[var(--muted)]">
                    {aiResult?.model || 'gemini-4-hydrogen'}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                    Statutory &amp; Affidavit Explainer
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Translates Indian election law, IPC/BNS sections, state seat distributions, and sworn Form 26 filings into neutral plain language.
                  </p>
                </div>

                <div className="p-4 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-2.5 font-mono-data text-xs shadow-xs min-h-[175px] flex flex-col justify-between">
                  {aiLoading ? (
                    <div className="flex flex-col items-center justify-center py-8 space-y-2">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[var(--accent-amber)]" />
                      <span className="text-[11px] text-[var(--muted)]">
                        Grounding explanation against ECI &amp; Sansad records...
                      </span>
                    </div>
                  ) : aiError ? (
                    <div className="space-y-2 text-rose-700 dark:text-rose-300">
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>AI Explanation Error</span>
                      </div>
                      <p className="text-xs font-sans leading-relaxed">{aiError}</p>
                    </div>
                  ) : aiResult ? (
                    <>
                      <div>
                        <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold text-xs mb-1">
                          <Bot className="w-3.5 h-3.5 shrink-0" />
                          <span>{aiResult.headline}</span>
                        </div>
                        <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                          {aiResult.explanation}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)] flex items-center justify-between gap-2">
                        <span className="truncate">Source: {aiResult.citations[0]}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 shrink-0">
                          Zero Winner Mode
                        </span>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() =>
                    handleAskAI(
                      'What is the difference between pending criminal cases, charges framed, and convictions on ECI Form 26?'
                    )
                  }
                  className="w-full py-2 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-lg text-xs font-mono-data text-[var(--ink)] transition-colors text-center cursor-pointer"
                >
                  Try: Pending Cases vs Charges Framed vs Convictions →
                </button>
              </div>
            </div>

            {/* BENTO BOX 3: POSTER SCANNER */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                    MULTIMODAL OCR
                  </span>
                  <Camera className="w-4 h-4 text-purple-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Pan-India Poster Scanner
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Upload or photograph political hoardings in Hindi, Marathi, Tamil, Bengali, Kannada, Telugu, or English to pull sworn dossiers.
                  </p>
                </div>

                <div className="relative p-4 rounded-xl bg-stone-950 text-stone-100 border border-stone-800 font-mono-data text-xs space-y-3 overflow-hidden">
                  <div className="flex items-center justify-between text-[10px] text-stone-400">
                    <span>ALL-INDIA VISION OCR</span>
                    <span className="text-emerald-400 font-bold">70% GUARDRAIL</span>
                  </div>
                  <div className="border border-dashed border-stone-700 rounded-lg p-3 text-center space-y-1">
                    <span className="text-[10px] text-stone-400 uppercase block">
                      Instant Form 26 Lookup
                    </span>
                    <span className="text-sm font-bold text-white block">
                      Mumbai · Varanasi · Chennai · Kolkata
                    </span>
                    <span className="text-[10px] text-amber-400 block">
                      Ephemeral In-Memory Processing
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/scanner"
                className="mt-4 w-full py-2.5 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-xl text-xs font-mono-data font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity text-center"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Launch Poster Scanner</span>
              </Link>
            </div>

            {/* BENTO BOX 4: COMPARISON LEDGER */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm">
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
                    Compare any two leaders from any Indian state side by side across declared assets, liabilities, cases, education, and parliamentary track.
                  </p>
                </div>

                <div className="p-3 bg-[var(--card)] rounded-xl border border-[var(--border)] space-y-2 font-mono-data text-xs">
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center text-[10px]">
                    <div className="pr-2">
                      <span className="text-[var(--muted)] block">Varanasi (UP)</span>
                      <span className="font-bold text-[var(--ink)]">Narendra Modi</span>
                      <span className="text-amber-600 dark:text-amber-400 block pt-1">₹3.02 Cr</span>
                    </div>
                    <div className="pl-2">
                      <span className="text-[var(--muted)] block">Rae Bareli (UP)</span>
                      <span className="font-bold text-[var(--ink)]">Rahul Gandhi</span>
                      <span className="text-amber-600 dark:text-amber-400 block pt-1">₹20.40 Cr</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] text-center text-[var(--muted)]">
                    <span>Zero Winner Rule · Objective Metrics Only</span>
                  </div>
                </div>
              </div>

              <Link
                href="/compare?c1=narendra-modi&c2=rahul-gandhi"
                className="mt-4 w-full py-2.5 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-xl text-xs font-mono-data text-[var(--ink)] font-semibold flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Open Comparison Ledger</span>
              </Link>
            </div>

            {/* BENTO BOX 5: LIVE PARLIAMENTARY WIRE */}
            <div className="lg:col-span-4 bg-gradient-to-b from-[var(--card)] to-[var(--subtle)] border border-[var(--border)] hover:border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono-data bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    PAN-INDIA WIRE
                  </span>
                  <Activity className="w-4 h-4 text-emerald-500" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Parliament &amp; State Assemblies
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    Verified records from Digital Sansad, PIB, and State Vidhan Sabhas nationwide.
                  </p>
                </div>

                <div className="space-y-2 font-mono-data text-xs">
                  {ALL_ACTIVITIES.slice(0, 2).map(item => (
                    <div
                      key={item.id}
                      className="p-2.5 bg-[var(--card)] rounded-lg border border-[var(--border)] space-y-1"
                    >
                      <span className="text-[10px] text-[var(--accent-amber)] font-bold block truncate">
                        {item.source_publisher}
                      </span>
                      <span className="text-xs font-serif-civic font-bold text-[var(--ink)] block line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/news"
                className="mt-4 w-full py-2.5 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-xl text-xs font-mono-data text-[var(--ink)] font-semibold flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>View All {ALL_ACTIVITIES.length} Debates &amp; Records</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 4: THREE CONSTITUTIONAL PILLARS */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 sm:p-10 shadow-xs space-y-8">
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
              <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                Every rupee of declared assets and every legal disclosure traces directly to official Election Commission affidavits sworn before a judicial magistrate.
              </p>
            </div>

            <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-serif-civic text-[var(--ink)]">
                The Zero-Winner Doctrine
              </h3>
              <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                NetaLens never awards victory badges, calculates subjective grades, or endorses any candidate. Citizens inspect objective public records and decide freely.
              </p>
            </div>

            <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold font-serif-civic text-[var(--ink)]">
                Article 19(1)(a) Protection
              </h3>
              <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                Grounded in the landmark 2002 Supreme Court precedent (Union of India v. ADR), upholding every Indian citizen&apos;s fundamental right to know candidate antecedents.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: CTA BANNER */}
        <section className="bg-gradient-to-r from-stone-900 to-stone-950 text-white rounded-2xl p-8 sm:p-10 border border-stone-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 rounded-md overflow-hidden bg-stone-800 shrink-0">
                <Image src="/logo.png" alt="NetaLens" width={28} height={28} className="object-contain" />
              </div>
              <span className="text-xs font-mono-data uppercase tracking-wider text-amber-400 font-bold">
                NetaLens All-India Civic Directory
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-civic font-bold text-white">
              Verify your MP, MLA, Chief Minister &amp; District Seats
            </h3>
            <p className="text-xs text-stone-300 font-sans leading-relaxed">
              Filter by State, Union Territory, District, City, Locality, Party, or Governance Tier across all {stats.totalPoliticians} indexed leaders and {stats.totalParties} political parties.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/politicians"
              className="px-6 py-3 bg-white text-stone-900 hover:bg-stone-100 rounded-xl font-mono-data text-xs font-bold transition-all shadow-md"
            >
              Browse All Leaders
            </Link>
            <Link
              href="/parties"
              className="px-5 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-mono-data text-xs font-medium border border-stone-700 transition-colors"
            >
              View {stats.totalParties} Parties
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      {isSearchOpen && (
        <QuickSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectPolitician={pol => {
            setIsSearchOpen(false);
            router.push(`/politicians/${pol.slug}`);
          }}
        />
      )}
    </div>
  );
}
