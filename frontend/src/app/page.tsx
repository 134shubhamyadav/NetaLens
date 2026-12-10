'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { QuickSearchModal } from '@/components/QuickSearchModal';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { NationalRepresentativesBreakdown } from '@/components/NationalRepresentativesBreakdown';
import { AnimatedCounter, Reveal } from '@/components/MotionPrimitives';
import { explainWithGroq } from '@/lib/api';
import {
  ALL_ACTIVITIES,
  ALL_PARTIES,
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  getAllIndiaStats
} from '@/data/allIndiaRegistry';
import {
  Search,
  Camera,
  ArrowUpRight,
  Scale,
  Users,
  Activity,
  AlertTriangle,
  ArrowRight,
  MapPin,
  Landmark
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const stats = useMemo(() => getAllIndiaStats(), []);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');
  const [activeLeaderSlug, setActiveLeaderSlug] = useState('narendra-modi');
  const [activeRegion, setActiveRegion] = useState<string>('ALL');
  const [parliamentImgFailed, setParliamentImgFailed] = useState(false);
  const [courtImgFailed, setCourtImgFailed] = useState(false);

  // Interactive Civic Legal Explainer state
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<{
    headline: string;
    explanation: string;
    citations: string[];
  } | null>({
    headline: 'Section 8 RPA 1951 & Form 26 Sworn Disclosures',
    explanation:
      'Every candidate contesting Lok Sabha, Rajya Sabha, or State Assembly elections across India must file a sworn ECI Form 26 affidavit detailing assets, liabilities, education, and criminal cases. Disqualification under Section 8 of the Representation of the People Act, 1951 applies upon judicial conviction, not mere pending allegations.',
    citations: [
      'ECI Form 26 Sworn Affidavit Rules',
      'Representation of the People Act, 1951 § 8'
    ]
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

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroSearch.trim();
    if (trimmed) {
      router.push(`/politicians?q=${encodeURIComponent(trimmed)}`);
    } else {
      setIsSearchOpen(true);
    }
  };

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
          citations: res.grounded_citations || ['Election Commission of India']
        });
      } else {
        setAiError(res?.error || 'Civic explainer is temporarily unavailable.');
      }
    } catch {
      setAiError('Unable to reach the statutory explainer service. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const currentLeader =
    ALL_POLITICIANS.find(p => p.slug === activeLeaderSlug) || ALL_POLITICIANS[0];

  const featuredLeaders = [
    { slug: 'narendra-modi', label: 'Narendra Modi', place: 'Varanasi, UP', party: 'BJP' },
    { slug: 'rahul-gandhi', label: 'Rahul Gandhi', place: 'Rae Bareli, UP', party: 'INC' },
    { slug: 'c-joseph-vijay', label: 'C. Joseph Vijay', place: 'Perambur, TN', party: 'TVK' },
    { slug: 'rekha-gupta', label: 'Rekha Gupta', place: 'Shalimar Bagh, DL', party: 'BJP' },
    { slug: 'samrat-choudhary', label: 'Samrat Choudhary', place: 'Tarapur, BR', party: 'BJP' },
    { slug: 'suvendu-adhikari', label: 'Suvendu Adhikari', place: 'Nandigram, WB', party: 'BJP' }
  ].filter(item => ALL_POLITICIANS.some(p => p.slug === item.slug));

  const filteredStates = useMemo(() => {
    if (activeRegion === 'ALL') return ALL_STATES_UTS;
    if (activeRegion === 'UT') return ALL_STATES_UTS.filter(s => s.type === 'Union Territory');
    return ALL_STATES_UTS.filter(s => s.region === activeRegion && s.type === 'State');
  }, [activeRegion]);

  const stateLeaderCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of ALL_POLITICIANS) {
      const key = (p.stateName || '').toLowerCase();
      if (key) counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, []);

  const highlightParties = useMemo(() => ALL_PARTIES.slice(0, 12), []);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header onOpenSearch={() => setIsSearchOpen(true)} />

      <main id="main-content" className="flex-1 w-full">
        {/* SECTION 1: INSTITUTIONAL HERO MARQUEE (2-Column Balanced Split + Full-Width 4-Col National Strip) */}
        <section className="bg-[var(--card)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              {/* Left Column: Official Civic Title, Search & Primary Actions */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4 animate-gov-fade-up">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                  <span className="font-semibold text-[var(--gov-navy)]">
                    All-India Public Accountability Portal
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    {stats.totalStates} States &amp; {stats.totalUTs} Union Territories
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="font-mono-data">2026 Verified Edition</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif-civic font-bold tracking-tight text-[var(--ink)] leading-[1.15] text-balance max-w-2xl">
                  Public Representatives Registry &amp; Sworn Affidavit Archive
                </h1>

                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                  Inspect verified Election Commission of India Form 26 affidavits, declared assets, judicial disclosures, and parliamentary participation across Lok Sabha MPs, Rajya Sabha MPs, State MLAs, MLCs, Municipal Councillors, and Gram Panchayats.
                </p>

                {/* Instant Registry Search Form */}
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="max-w-2xl flex flex-col sm:flex-row items-stretch gap-2.5 pt-1"
                >
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={heroSearch}
                      onChange={e => setHeroSearch(e.target.value)}
                      placeholder="Search by representative, state, district, constituency, or party..."
                      aria-label="Search representatives, states, districts, or constituencies"
                      className="w-full pl-10 pr-4 py-3 text-sm bg-[var(--subtle)] border border-[var(--border)] rounded-md text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:bg-[var(--card)] focus:border-[var(--gov-navy)] transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] rounded-md inline-flex items-center justify-center gap-2 transition-linear-fast cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
                  >
                    <span>Search Records</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Direct Citizen Service Actions */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1 text-sm">
                  <Link
                    href="/politicians"
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--gov-navy)] hover:underline whitespace-nowrap"
                  >
                    <Users className="w-4 h-4 shrink-0" />
                    <span>
                      Browse {stats.totalPoliticians.toLocaleString('en-IN')} Verified Representatives
                    </span>
                  </Link>
                  <Link
                    href="/constituencies"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--gov-navy)] transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>States &amp; Districts</span>
                  </Link>
                  <Link
                    href="/compare"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--gov-navy)] transition-colors whitespace-nowrap"
                  >
                    <Scale className="w-4 h-4 shrink-0" />
                    <span>Compare Leaders</span>
                  </Link>
                  <Link
                    href="/scanner"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--gov-navy)] transition-colors whitespace-nowrap"
                  >
                    <Camera className="w-4 h-4 shrink-0" />
                    <span>Poster Scanner</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Dignified Architectural Visual of Parliament of India */}
              <div className="lg:col-span-5 animate-gov-fade-up" style={{ animationDelay: '90ms' }}>
                <figure className="relative h-64 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[var(--border)] bg-[#0B223F] shadow-xs group">
                  {!parliamentImgFailed ? (
                    <img
                      src="/images/civic/parliament-hero.jpg"
                      alt="Sandstone colonnade of the historic Parliament of India in New Delhi"
                      referrerPolicy="no-referrer"
                      onError={() => setParliamentImgFailed(true)}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white/90 space-y-3">
                      <Landmark className="w-10 h-10 text-white/80" />
                      <p className="font-serif-civic text-lg font-bold">
                        Parliament &amp; State Legislatures of India
                      </p>
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#081526]/90 via-[#081526]/55 to-transparent text-white space-y-1">
                    <div className="text-xs font-mono-data text-slate-200">
                      Samvidhan Sadan &middot; New Delhi
                    </div>
                    <p className="text-sm font-serif-civic font-bold leading-snug">
                      Constitutional Transparency under Article 19(1)(a)
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-Width 4-Column National Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--border)] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] bg-[var(--subtle)] overflow-hidden">
              <a
                href="#national-representatives"
                className="p-4 hover:bg-[var(--card)] transition-colors space-y-1 group"
              >
                <span className="text-xs text-[var(--muted)] block">
                  National Elected Positions (2026)
                </span>
                <span className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--gov-navy)] block tabular-nums group-hover:underline">
                  <AnimatedCounter value={2507545} suffix="*" />
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)] block">
                  6 Constitutional &amp; Local Categories
                </span>
              </a>

              <Link
                href="/constituencies"
                className="p-4 hover:bg-[var(--card)] transition-colors space-y-1 group"
              >
                <span className="text-xs text-[var(--muted)] block">
                  Indian Union Jurisdictions
                </span>
                <span className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] block tabular-nums group-hover:text-[var(--gov-navy)]">
                  {stats.totalStates} States &amp; {stats.totalUTs} UTs
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)] block">
                  {stats.totalDistrictsAllIndia}+ Districts Mapped Nationwide
                </span>
              </Link>

              <Link
                href="/politicians"
                className="p-4 hover:bg-[var(--card)] transition-colors space-y-1 group"
              >
                <span className="text-xs text-[var(--muted)] block">
                  Parliament &amp; State Legislatures
                </span>
                <span className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] block tabular-nums group-hover:text-[var(--gov-navy)]">
                  <AnimatedCounter value={stats.constitutionalRosterTotal} />
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)] block">
                  543 LS &middot; 233 RS &middot; 4,123 MLAs &middot; 426 MLCs
                </span>
              </Link>

              <Link
                href="/parties"
                className="p-4 hover:bg-[var(--card)] transition-colors space-y-1 group"
              >
                <span className="text-xs text-[var(--muted)] block">
                  Indexed Seats &amp; Parties
                </span>
                <span className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--gov-green)] block tabular-nums group-hover:underline">
                  {stats.totalConstituenciesIndexed} / {stats.totalParties}
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)] block">
                  Constituencies &amp; Recognized ECI Parties
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT SECTIONS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-10 lg:space-y-12">
          {/* SECTION 2: INDIA CATEGORY-WISE TOTAL POLITICAL REPRESENTATIVES (2026) */}
          <NationalRepresentativesBreakdown id="national-representatives" />

          {/* SECTION 3: ALL 28 STATES & 8 UNION TERRITORIES DIRECTORY */}
          <section className="space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[var(--border)]">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-semibold text-[var(--gov-navy)]">
                    Complete Indian Union Directory
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] tracking-tight text-balance">
                    Explore All 28 States &amp; 8 Union Territories
                  </h2>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    Select any jurisdiction to inspect districts, major cities, parliamentary and assembly constituencies, and serving representatives.
                  </p>
                </div>

                {/* Regional Segmented Filter */}
                <div
                  role="tablist"
                  aria-label="Filter States and Union Territories by region"
                  className="flex flex-wrap gap-1.5"
                >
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
                      type="button"
                      role="tab"
                      aria-selected={activeRegion === tab.id}
                      onClick={() => setActiveRegion(tab.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-linear-fast cursor-pointer whitespace-nowrap shrink-0 border ${
                        activeRegion === tab.id
                          ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)] font-semibold'
                          : 'bg-[var(--card)] border-[var(--border)] text-[var(--ink-secondary)] hover:border-[var(--gov-navy)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                key={activeRegion}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 animate-gov-panel"
              >
                {filteredStates.map(state => {
                  const leaderCount = stateLeaderCounts[state.name.toLowerCase()] || 0;
                  return (
                    <Link
                      key={state.code}
                      href={`/constituencies?state=${encodeURIComponent(state.name)}`}
                      className="p-3 bg-[var(--card)] border border-[var(--border)] rounded-lg gov-card-hover group flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-data text-[var(--muted)]">
                          <span className="font-semibold text-[var(--gov-navy)]">{state.code}</span>
                          <span>{state.type === 'Union Territory' ? 'UT' : state.region}</span>
                        </div>
                        <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)] group-hover:text-[var(--gov-navy)] truncate transition-colors">
                          {state.name}
                        </h3>
                        <p className="text-xs text-[var(--muted)] truncate">{state.capital}</p>
                      </div>

                      <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)] tabular-nums">
                        <span>{state.totalDistricts} Dist.</span>
                        <span className="text-[var(--ink)] font-semibold">
                          {leaderCount.toLocaleString('en-IN')} Indexed
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

          {/* SECTION 3B: RECOGNIZED POLITICAL PARTIES WITH OFFICIAL WIKIPEDIA SYMBOLS */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--gov-navy)]">
                  Election Commission of India Recognized Organizations
                </p>
                <h2 className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
                  Recognized National &amp; State Political Parties
                </h2>
              </div>
              <Link
                href="/parties"
                className="text-xs font-semibold text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>View All {ALL_PARTIES.length} ECI Parties</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {highlightParties.map(party => (
                <Link
                  key={party.id}
                  href={`/parties/${party.slug}`}
                  className="p-3 bg-[var(--card)] border border-[var(--border)] rounded-lg gov-card-hover flex items-center gap-3 group"
                >
                  <PartySymbol
                    partyAbbreviation={party.abbreviation}
                    partySlug={party.slug}
                    partyName={party.name}
                    size={36}
                    withFrame
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--gov-navy)] truncate">
                      {party.abbreviation}
                    </div>
                    <div className="text-[11px] text-[var(--muted)] truncate">
                      {party.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* SECTION 4: CITIZEN VERIFICATION WORKBENCH (DOSSIER PREVIEW + STATUTORY EXPLAINER + QUICK UTILITIES) */}
          <Reveal>
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[var(--border)]">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--gov-navy)]">
                    Citizen Verification Services
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
                    Inspect Dossiers &amp; Statutory Disclosures
                  </h2>
                </div>
                <p className="text-xs font-mono-data text-[var(--muted)]">
                  Sworn Form 26 Affidavits &middot; Digital Sansad &middot; Zero-Winner Standard
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left 7 Cols: Interactive Featured Dossier Inspector */}
                <div className="lg:col-span-7 bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-[var(--gov-navy)]">
                          Featured Serving Representatives
                        </p>
                        <h3 className="text-lg font-serif-civic font-bold text-[var(--ink)]">
                          Quick Form 26 Dossier Preview
                        </h3>
                      </div>
                      <Link
                        href={`/politicians/${currentLeader.slug}`}
                        className="text-xs font-semibold text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                      >
                        <span>Open Full Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Leader Selector Tabs with Verified Portraits */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {featuredLeaders.map(lead => {
                        const active = activeLeaderSlug === lead.slug;
                        return (
                          <button
                            key={lead.slug}
                            type="button"
                            onClick={() => setActiveLeaderSlug(lead.slug)}
                            className={`p-2 rounded-md text-left border transition-linear-fast cursor-pointer flex items-center gap-2.5 ${
                              active
                                ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)] shadow-2xs'
                                : 'bg-[var(--subtle)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--gov-navy)]'
                            }`}
                          >
                            <PoliticianAvatar
                              fullName={lead.label}
                              slug={lead.slug}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <span className="block truncate text-xs font-semibold">
                                {lead.label}
                              </span>
                              <span
                                className={`text-[11px] font-mono-data block truncate ${
                                  active ? 'text-white/80' : 'text-[var(--muted)]'
                                }`}
                              >
                                {lead.party} &middot; {lead.place}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Leader Clean Institutional Summary (No Nested Cards-in-Cards) */}
                    <div
                      key={currentLeader.slug}
                      className="pt-5 border-t border-[var(--border)] space-y-5 animate-gov-panel"
                    >
                      <div className="flex items-start gap-4">
                        <PoliticianAvatar
                          fullName={currentLeader.fullName}
                          slug={currentLeader.slug}
                          imageUrl={currentLeader.photoUrl}
                          partyColorHex={currentLeader.partyColorHex}
                          size="lg"
                        />
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="text-xs font-mono-data text-[var(--muted)]">
                            {currentLeader.partyAbbreviation} &middot;{' '}
                            {currentLeader.stateName || 'India'}
                          </div>
                          <h4 className="text-xl font-bold font-serif-civic text-[var(--ink)] truncate">
                            {currentLeader.fullName}
                          </h4>
                          <p className="text-xs text-[var(--ink-secondary)]">
                            {currentLeader.currentDesignation}
                          </p>
                          <p className="text-xs font-mono-data text-[var(--muted)] truncate">
                            {currentLeader.constituencyName} ({currentLeader.constituencyType})
                          </p>
                        </div>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--border)] font-mono-data">
                        <div className="space-y-1">
                          <dt className="text-xs text-[var(--muted)] font-sans">
                            Declared Total Assets
                          </dt>
                          <dd className="text-base font-bold text-[var(--ink)] tabular-nums">
                            {currentLeader.finances.totalAssets.formattedDisplay.split('(')[0]}
                          </dd>
                        </div>

                        <div className="space-y-1">
                          <dt className="text-xs text-[var(--muted)] font-sans">
                            Legal Disclosures
                          </dt>
                          <dd className="text-base font-bold text-[var(--ink)] tabular-nums">
                            {currentLeader.legal.totalCases.formattedDisplay.split('(')[0]}
                          </dd>
                        </div>

                        <div className="space-y-1">
                          <dt className="text-xs text-[var(--muted)] font-sans">
                            House Attendance
                          </dt>
                          <dd className="text-base font-bold text-[var(--ink)] tabular-nums truncate">
                            {currentLeader.legislative
                              ? currentLeader.legislative.attendancePercentage.formattedDisplay.split(
                                  '('
                                )[0]
                              : 'Not Indexed'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>Source: {currentLeader.primaryAffidavitDocTitle}</span>
                    <Link
                      href={`/compare?c1=${currentLeader.slug}`}
                      className="text-[var(--gov-navy)] font-semibold hover:underline"
                    >
                      Compare Side-by-Side
                    </Link>
                  </div>
                </div>

                {/* Right 5 Cols: Statutory & Affidavit Law Explainer */}
                <div className="lg:col-span-5 bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[var(--gov-navy)]">
                        Electoral Law &amp; Filing Reference
                      </p>
                      <h3 className="text-lg font-serif-civic font-bold text-[var(--ink)]">
                        Statutory &amp; Affidavit Explainer
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        Query Indian election rules, Representation of the People Act sections, or Form 26 definitions in plain, non-partisan language.
                      </p>
                    </div>

                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        if (aiQuery.trim()) handleAskAI(aiQuery);
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={aiQuery}
                        onChange={e => setAiQuery(e.target.value)}
                        placeholder="Ask about Form 26, RPA Section 8, or state seats..."
                        aria-label="Ask about Indian electoral law or affidavits"
                        className="flex-1 px-3 py-2 text-xs bg-[var(--subtle)] border border-[var(--border)] rounded-md text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                      />
                      <button
                        type="submit"
                        disabled={aiLoading || !aiQuery.trim()}
                        className="px-3.5 py-2 bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] text-white text-xs font-semibold rounded-md transition-colors disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {aiLoading ? 'Checking...' : 'Explain'}
                      </button>
                    </form>

                    {/* Statutory Response Output */}
                    <div className="pt-3.5 border-t border-[var(--border)] space-y-2.5 min-h-[115px]">
                      {aiLoading ? (
                        <div className="py-8 text-center space-y-2">
                          <div className="mx-auto h-5 w-5 rounded-full border-2 border-[var(--border)] border-t-[var(--gov-navy)] animate-spin" />
                          <p className="text-xs text-[var(--muted)]">
                            Checking statutory reference...
                          </p>
                        </div>
                      ) : aiError ? (
                        <div className="space-y-1.5 text-rose-700 dark:text-rose-300 text-xs">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                            <span>Reference Unavailable</span>
                          </div>
                          <p className="leading-relaxed">{aiError}</p>
                        </div>
                      ) : aiResult ? (
                        <div className="space-y-2.5 animate-gov-panel">
                          <h4 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                            {aiResult.headline}
                          </h4>
                          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                            {aiResult.explanation}
                          </p>
                          <p className="text-[11px] font-mono-data text-[var(--muted)] pt-1">
                            Citation: {aiResult.citations[0]}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Quick Statutory Prompts */}
                  <div className="pt-4 border-t border-[var(--border)] space-y-2">
                    <p className="text-[11px] font-semibold text-[var(--muted)]">
                      Common Citizen Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        {
                          label: 'Pending cases vs convictions',
                          prompt:
                            'What is the difference between pending criminal cases, charges framed, and convictions on ECI Form 26?'
                        },
                        {
                          label: 'Why ministers lack PRS attendance',
                          prompt:
                            'Why do Union and State Ministers show Not Tracked in PRS attendance?'
                        },
                        {
                          label: '25.07L representatives breakdown',
                          prompt:
                            'Break down India’s 25,07,545 approx. political representatives across all 6 tiers and explain why PM, CMs, and Mayors are not counted separately'
                        }
                      ].map(item => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleAskAI(item.prompt)}
                          className="px-2.5 py-1 text-xs rounded-md bg-[var(--subtle)] hover:bg-[var(--gov-navy-soft)] border border-[var(--border)] hover:border-[var(--gov-navy)] text-[var(--ink-secondary)] hover:text-[var(--gov-navy)] transition-colors cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Column Citizen Utility Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link
                  href="/scanner"
                  className="p-6 bg-[var(--card)] border border-[var(--border)] rounded-xl gov-card-hover flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--gov-navy)] font-semibold">
                      <span>01. Multilingual OCR Verification</span>
                      <Camera className="w-4 h-4 shrink-0" />
                    </div>
                    <h3 className="text-lg font-serif-civic font-bold text-[var(--ink)] group-hover:text-[var(--gov-navy)] transition-colors">
                      Campaign Poster Scanner
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      Upload political hoardings in Hindi, Marathi, Tamil, Bengali, Telugu, Kannada, or English to pull verified Form 26 dossiers with ephemeral in-memory processing.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--gov-navy)] inline-flex items-center gap-1">
                    <span>Open Scanner</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <Link
                  href="/compare?c1=narendra-modi&c2=rahul-gandhi"
                  className="p-6 bg-[var(--card)] border border-[var(--border)] rounded-xl gov-card-hover flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--gov-navy)] font-semibold">
                      <span>02. Neutral Side-by-Side Ledger</span>
                      <Scale className="w-4 h-4 shrink-0" />
                    </div>
                    <h3 className="text-lg font-serif-civic font-bold text-[var(--ink)] group-hover:text-[var(--gov-navy)] transition-colors">
                      Candidate Comparison Ledger
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      Compare any two serving representatives across declared assets, liabilities, education, legal status, and legislative attendance under the Zero-Winner Rule.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--gov-navy)] inline-flex items-center gap-1">
                    <span>Compare Leaders</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <Link
                  href="/news"
                  className="p-6 bg-[var(--card)] border border-[var(--border)] rounded-xl gov-card-hover flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--gov-navy)] font-semibold">
                      <span>03. Digital Sansad &amp; PIB Wire</span>
                      <Activity className="w-4 h-4 shrink-0" />
                    </div>
                    <h3 className="text-lg font-serif-civic font-bold text-[var(--ink)] group-hover:text-[var(--gov-navy)] transition-colors">
                      Parliament &amp; Assembly Proceedings
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      Inspect {ALL_ACTIVITIES.length} verified parliamentary debates, Press Information Bureau bulletins, and official State Vidhan Sabha legislative records.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--gov-navy)] inline-flex items-center gap-1">
                    <span>Read Official Wire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </section>
          </Reveal>

          {/* SECTION 5: CONSTITUTIONAL GOVERNANCE STANDARDS & JUDICIAL FOUNDATION */}
          <Reveal>
            <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] bg-[#0B223F] overflow-hidden">
                {!courtImgFailed ? (
                  <img
                    src="/images/civic/supreme-court.jpg"
                    alt="Classical sandstone dome and courtyard of the Supreme Court of India in New Delhi"
                    referrerPolicy="no-referrer"
                    onError={() => setCourtImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-white font-serif-civic font-bold text-lg text-center">
                    Supreme Court of India &middot; Article 19(1)(a)
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#081526]/90 via-[#081526]/45 to-transparent text-white">
                  <p className="text-xs font-mono-data text-slate-200">
                    Union of India v. ADR (2002)
                  </p>
                  <p className="text-sm font-serif-civic font-bold">
                    Voter&apos;s Constitutional Right to Know
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 p-5 sm:p-6 lg:p-8 space-y-5 flex flex-col justify-center">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[var(--gov-navy)]">
                    Institutional Data Standards
                  </p>
                  <h2 className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
                    Three Non-Negotiable Public Integrity Rules
                  </h2>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  <div className="py-4 first:pt-0 space-y-1">
                    <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                      01. Form 26 Sworn Provenance
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      Every published rupee figure and judicial disclosure traces directly to official Election Commission affidavits sworn before a magistrate, or is explicitly marked unverified with a direct official portal link.
                    </p>
                  </div>

                  <div className="py-4 space-y-1">
                    <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                      02. The Zero-Winner Doctrine
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      NetaLens never assigns partisan ratings, victory badges, or subjective grades. Citizens examine primary facts side by side and form independent judgements.
                    </p>
                  </div>

                  <div className="py-4 last:pb-0 space-y-1">
                    <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                      03. Article 19(1)(a) &amp; Privacy Protection
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      Built for zero voter telemetry or profiling, grounded in the Supreme Court&apos;s constitutional mandate for transparent public disclosure across every tier of Indian democracy.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/politicians"
                    className="px-5 py-2.5 bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] text-white text-sm font-semibold rounded-md transition-colors"
                  >
                    Browse All {stats.totalPoliticians.toLocaleString('en-IN')} Representatives
                  </Link>
                  <Link
                    href="/methodology"
                    className="px-5 py-2.5 bg-[var(--subtle)] hover:bg-[var(--border)]/60 text-[var(--ink)] border border-[var(--border)] text-sm font-medium rounded-md transition-colors"
                  >
                    Read Verification Methodology
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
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
