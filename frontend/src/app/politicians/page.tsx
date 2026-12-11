'use client';

import React, { useState, useMemo, useEffect, useDeferredValue, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { GamificationTracker } from '@/components/GamificationTracker';
import { NationalRepresentativesBreakdown } from '@/components/NationalRepresentativesBreakdown';
import {
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  NATIONAL_REPRESENTATIVES_2026,
  getAllIndiaStats,
  getDistrictOptionsForState,
  getRepresentativeCategory,
  matchesDistrictFilter,
  matchesPartyFilter,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';
import { GovernanceTier } from '@/types/politician';
import {
  Search,
  X,
  Table as TableIcon,
  LayoutGrid,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

function PoliticiansDirectoryInner() {
  const searchParams = useSearchParams();
  const stats = useMemo(() => getAllIndiaStats(), []);

  const initialQ = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(initialQ);
  const [appliedSearchQuery, setAppliedSearchQuery] = useState(initialQ);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>(searchParams.get('tier') || 'ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'ALL'
  );
  const [selectedParty, setSelectedParty] = useState<string>(searchParams.get('party') || 'ALL');
  const [selectedState, setSelectedState] = useState<string>(searchParams.get('state') || 'ALL');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(
    searchParams.get('district') || 'ALL'
  );
  const [selectedChamber, setSelectedChamber] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'assets_desc' | 'attendance_desc' | 'cases_asc'>(
    'name'
  );
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [showNationalCensus, setShowNationalCensus] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 50;

  useEffect(() => {
    const tier = searchParams.get('tier');
    const cat = searchParams.get('category');
    const st = searchParams.get('state');
    const dist = searchParams.get('district');
    const pt = searchParams.get('party');
    const ch = searchParams.get('chamber');
    const q = searchParams.get('q') || '';
    setSelectedTier(tier || 'ALL');
    setSelectedCategory(cat ? cat.toUpperCase() : 'ALL');
    setSelectedState(st || 'ALL');
    setSelectedDistrict(dist || 'ALL');
    setSelectedParty(pt || 'ALL');
    setSelectedChamber(ch || 'ALL');
    setSearchInput(q);
    setAppliedSearchQuery(q);
  }, [searchParams]);

  const partiesList = useMemo(() => {
    const set = new Set(ALL_POLITICIANS.map(p => p.partyAbbreviation));
    return Array.from(set).sort();
  }, []);

  const statesList = useMemo(() => {
    return ALL_STATES_UTS.map(s => s.name).sort();
  }, []);

  const resultsSectionRef = useRef<HTMLDivElement | null>(null);
  const searchBoxRef = useRef<HTMLFormElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const deferredSuggestionInput = useDeferredValue(searchInput);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Pre-sort once alphabetically so default A–Z filtering never re-runs 7,276 localeCompare calls
  const politiciansAlphaSorted = useMemo(() => {
    return [...ALL_POLITICIANS].sort((a, b) => a.fullName.localeCompare(b.fullName));
  }, []);

  // Fast top-6 preview suggestions while typing (stops immediately after 6 matches, < 1ms)
  const quickSuggestions = useMemo(() => {
    const tokens = tokenizeSearchQuery(deferredSuggestionInput);
    if (tokens.length === 0) return [];
    const results: typeof ALL_POLITICIANS = [];
    for (let i = 0; i < politiciansAlphaSorted.length; i++) {
      if (matchesPoliticianSearch(politiciansAlphaSorted[i], tokens)) {
        results.push(politiciansAlphaSorted[i]);
        if (results.length >= 6) break;
      }
    }
    return results;
  }, [deferredSuggestionInput, politiciansAlphaSorted]);

  const districtsForSelectedState = useMemo(() => {
    const rawOptions = getDistrictOptionsForState(selectedState);
    const mergedMap = new Map<string, { label: string; count: number }>();
    for (const opt of rawOptions) {
      const key = opt.label.toLowerCase();
      const existing = mergedMap.get(key);
      if (existing) {
        existing.count += opt.count;
      } else {
        mergedMap.set(key, { label: opt.label, count: opt.count });
      }
    }
    const baseOptions = Array.from(mergedMap.values());
    if (
      selectedDistrict !== 'ALL' &&
      !baseOptions.some(o => o.label.toLowerCase() === selectedDistrict.toLowerCase())
    ) {
      const relevantPols =
        selectedState === 'ALL'
          ? ALL_POLITICIANS
          : ALL_POLITICIANS.filter(
              p => (p.stateName || '').toLowerCase() === selectedState.toLowerCase()
            );
      const customCount = relevantPols.filter(p => matchesDistrictFilter(p, selectedDistrict)).length;
      return [{ label: selectedDistrict, count: customCount }, ...baseOptions];
    }
    return baseOptions;
  }, [selectedState, selectedDistrict]);

  const filteredCandidates = useMemo(() => {
    const queryTokens = tokenizeSearchQuery(appliedSearchQuery);
    const stateLower = selectedState !== 'ALL' ? selectedState.toLowerCase() : '';

    const matched = politiciansAlphaSorted.filter(p => {
      if (selectedTier !== 'ALL') {
        if (selectedTier === 'TIER_3_LOCAL_GRASSROOTS') {
          if (
            p.governanceTier !== 'TIER_3_LOCAL_GRASSROOTS' &&
            p.governanceTier !== 'TIER_3_LOCAL_CIVIC'
          ) {
            return false;
          }
        } else if (p.governanceTier !== selectedTier) {
          return false;
        }
      }
      if (selectedCategory !== 'ALL' && getRepresentativeCategory(p) !== selectedCategory) {
        return false;
      }
      if (selectedParty !== 'ALL' && !matchesPartyFilter(p, selectedParty)) return false;
      if (stateLower && (p.stateName || '').toLowerCase() !== stateLower) {
        return false;
      }
      if (selectedDistrict !== 'ALL' && !matchesDistrictFilter(p, selectedDistrict)) {
        return false;
      }
      if (selectedChamber !== 'ALL' && p.constituencyType !== selectedChamber) return false;

      if (queryTokens.length > 0 && !matchesPoliticianSearch(p, queryTokens)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'name') {
      return matched;
    }

    return [...matched].sort((a, b) => {
      if (sortBy === 'assets_desc') {
        const aVal = a.finances.totalAssets.value ?? -1;
        const bVal = b.finances.totalAssets.value ?? -1;
        return bVal - aVal;
      }
      if (sortBy === 'attendance_desc') {
        const aVal = a.legislative?.attendancePercentage?.value ?? -1;
        const bVal = b.legislative?.attendancePercentage?.value ?? -1;
        return bVal - aVal;
      }
      if (sortBy === 'cases_asc') {
        const aVal = a.legal.totalCases.value ?? Number.MAX_SAFE_INTEGER;
        const bVal = b.legal.totalCases.value ?? Number.MAX_SAFE_INTEGER;
        if (aVal !== bVal) return aVal - bVal;
        return a.fullName.localeCompare(b.fullName);
      }
      return 0;
    });
  }, [
    politiciansAlphaSorted,
    selectedTier,
    selectedCategory,
    selectedParty,
    selectedState,
    selectedDistrict,
    selectedChamber,
    appliedSearchQuery,
    sortBy
  ]);

  // If a committed search yields 0 results only because other dropdown filters are narrowing it, count nationwide matches
  const nationwideMatchesForQuery = useMemo(() => {
    const tokens = tokenizeSearchQuery(appliedSearchQuery);
    if (tokens.length === 0 || filteredCandidates.length > 0) return 0;
    let count = 0;
    for (let i = 0; i < ALL_POLITICIANS.length; i++) {
      if (matchesPoliticianSearch(ALL_POLITICIANS[i], tokens)) count += 1;
    }
    return count;
  }, [appliedSearchQuery, filteredCandidates.length]);

  const syncQueryToUrl = (qVal: string) => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (qVal) {
        url.searchParams.set('q', qVal);
      } else {
        url.searchParams.delete('q');
      }
      window.history.replaceState({}, '', url.pathname + url.search);
    } catch {
      // Ignore history API restrictions in sandboxed iframes
    }
  };

  const executeSearch = (rawTerm?: string) => {
    const candidateTerm =
      rawTerm !== undefined ? rawTerm : (searchInputRef.current?.value ?? searchInput);
    const trimmed = candidateTerm.trim();
    setSearchInput(trimmed);
    setAppliedSearchQuery(trimmed);
    setShowSuggestions(false);
    setCurrentPage(1);
    syncQueryToUrl(trimmed);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch();
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedTier,
    selectedCategory,
    selectedParty,
    selectedState,
    selectedDistrict,
    selectedChamber,
    appliedSearchQuery,
    sortBy
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredCandidates.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCandidates = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCandidates.slice(start, start + PAGE_SIZE);
  }, [filteredCandidates, safePage]);
  const pageStartIndex = filteredCandidates.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const pageEndIndex = Math.min(safePage * PAGE_SIZE, filteredCandidates.length);

  const getTierBadge = (tier: GovernanceTier) => {
    switch (tier) {
      case 'TIER_1_NATIONAL':
        return 'Tier 1 · Union & National';
      case 'TIER_2_STATE_REGIONAL':
        return 'Tier 2 · CM, State & MP';
      case 'TIER_3_LOCAL_GRASSROOTS':
      case 'TIER_3_LOCAL_CIVIC':
        return 'Tier 3 · MLA & Local Civic';
      default:
        return 'Representative';
    }
  };

  const hasActiveFilters =
    selectedTier !== 'ALL' ||
    selectedCategory !== 'ALL' ||
    selectedParty !== 'ALL' ||
    selectedState !== 'ALL' ||
    selectedDistrict !== 'ALL' ||
    selectedChamber !== 'ALL' ||
    Boolean(appliedSearchQuery) ||
    Boolean(searchInput);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6 animate-gov-fade-up"
      >
        <Breadcrumbs items={[{ label: 'Representatives Directory' }]} />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[var(--gov-navy)]">
              All-India Civic Registry &middot; {stats.totalStates} States &amp; {stats.totalUTs} Union Territories
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Verified Representatives Directory
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
              Audited ECI Form 26 profiles and official legislative rolls across Lok Sabha MPs, Rajya Sabha MPs, State MLAs, MLCs, Municipal Councillors, and Gram Panchayats.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-xs text-[var(--muted)] mr-1">
              Display:
            </span>
            <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--card)] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="High-Density Table View"
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-linear-fast cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Card Grid View"
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-linear-fast cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
            </div>
          </div>
        </div>

        <GamificationTracker totalCount={ALL_POLITICIANS.length} />

        {/* 2026 National Representative Scale Reference Bar */}
        <div className="space-y-4">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data">
                <span className="font-semibold text-[var(--ink)]">
                  India Total Political Representatives (2026 Data):
                </span>
                <span className="font-bold text-[var(--accent-amber)] tabular-nums">
                  {NATIONAL_REPRESENTATIVES_2026.formattedGrandTotal}
                </span>
                <span className="text-[var(--muted)] hidden sm:inline">
                  &middot; Indicative combined figure
                </span>
              </div>
              <p className="text-[11px] font-mono-data text-[var(--muted)] tabular-nums">
                543 Lok Sabha &middot; 233 Elected Rajya Sabha &middot; 4,123 MLAs &middot; 426 MLCs &middot; 98,220 Nagarsevaks &middot; 24,04,000 approx. Panchayat reps
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNationalCensus(prev => !prev)}
              aria-expanded={showNationalCensus}
              className="px-3.5 py-2 bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded-lg text-xs font-mono-data font-medium text-[var(--ink)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer transition-colors"
            >
              <span>{showNationalCensus ? 'Hide 2026 Breakdown' : 'View Full 2026 Breakdown'}</span>
              {showNationalCensus ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {showNationalCensus && <NationalRepresentativesBreakdown compact />}
        </div>

        {/* Multi-Dimensional Filter Suite */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          {/* Row 1: Official 6-Category Representative Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[var(--border)]">
            <span className="text-[11px] font-mono-data uppercase text-[var(--muted)] mr-2">
              Category (6):
            </span>
            {[
              { id: 'ALL', label: `All (${stats.totalPoliticians.toLocaleString('en-IN')})` },
              {
                id: 'LOK_SABHA_MP',
                label: `Lok Sabha MPs (${stats.categoryCounts.LOK_SABHA_MP.toLocaleString('en-IN')})`
              },
              {
                id: 'RAJYA_SABHA_MP',
                label: `Rajya Sabha MPs (${stats.categoryCounts.RAJYA_SABHA_MP.toLocaleString('en-IN')})`
              },
              {
                id: 'MLA',
                label: `MLAs (${stats.categoryCounts.MLA.toLocaleString('en-IN')})`
              },
              {
                id: 'MLC',
                label: `MLCs (${stats.categoryCounts.MLC.toLocaleString('en-IN')})`
              },
              {
                id: 'NAGARSEVAK',
                label: `Nagarsevaks (${stats.categoryCounts.NAGARSEVAK.toLocaleString('en-IN')})`
              },
              {
                id: 'PANCHAYAT_REP',
                label: `Gram Panchayats (${stats.categoryCounts.PANCHAYAT_REP.toLocaleString('en-IN')})`
              }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedChamber('ALL');
                  setSelectedTier('ALL');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-linear-fast cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'bg-[var(--subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--border)]/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Row 1B: Dynamic Tier Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[var(--border)]">
            <span className="text-xs text-[var(--muted)] mr-2">
              Governance Tier:
            </span>
            {[
              { id: 'ALL', label: `All Tiers (${stats.totalPoliticians.toLocaleString('en-IN')})` },
              {
                id: 'TIER_1_NATIONAL',
                label: `Tier 1: Union & National (${stats.tier1Count.toLocaleString('en-IN')})`
              },
              {
                id: 'TIER_2_STATE_REGIONAL',
                label: `Tier 2: CMs, State, MPs & MLCs (${stats.tier2Count.toLocaleString('en-IN')})`
              },
              {
                id: 'TIER_3_LOCAL_GRASSROOTS',
                label: `Tier 3: MLAs, Municipal & Panchayat (${stats.tier3Count.toLocaleString('en-IN')})`
              }
            ].map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTier(t.id);
                  if (t.id !== 'ALL') {
                    setSelectedCategory('ALL');
                    setSelectedChamber('ALL');
                  }
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-linear-fast cursor-pointer ${
                  selectedTier === t.id
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'bg-[var(--subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--border)]/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Row 2: Search + Cascading State -> District + Party + Chamber + Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs font-mono-data">
            <form
              ref={searchBoxRef}
              onSubmit={handleSearchSubmit}
              className="relative sm:col-span-2 flex items-stretch gap-1.5"
            >
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search leader, state, district, seat, party..."
                  value={searchInput}
                  onFocus={() => {
                    if (searchInput.trim().length > 0) setShowSuggestions(true);
                  }}
                  onChange={e => {
                    const val = e.target.value;
                    setSearchInput(val);
                    setShowSuggestions(val.trim().length > 0);
                    if (val.trim() === '' && appliedSearchQuery !== '') {
                      setAppliedSearchQuery('');
                      syncQueryToUrl('');
                    }
                  }}
                  aria-label="Search representatives by name, state, district, seat, or party"
                  className="w-full pl-9 pr-8 py-2 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:bg-[var(--card)] focus:border-[var(--gov-navy)] transition-colors"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => executeSearch('')}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)]/60 cursor-pointer transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                aria-label="Search representatives"
                title="Search representatives"
                className="px-3.5 py-2 rounded-lg bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] active:scale-[0.98] text-white text-xs font-sans font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-linear-fast shadow-2xs"
              >
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Search</span>
              </button>

              {/* Fast Instant Suggestions Dropdown while typing */}
              {showSuggestions && searchInput.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-[var(--card)] border border-[var(--border-strong)] rounded-lg shadow-xl overflow-hidden font-sans">
                  {quickSuggestions.length > 0 ? (
                    <>
                      <div className="divide-y divide-[var(--border)]">
                        {quickSuggestions.map(pol => (
                          <button
                            key={pol.id}
                            type="button"
                            onMouseDown={e => {
                              e.preventDefault();
                            }}
                            onClick={() => executeSearch(pol.fullName)}
                            className="w-full text-left px-3 py-2 hover:bg-[var(--subtle)] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-xs text-[var(--ink)] truncate">
                                {pol.fullName}
                              </div>
                              <div className="text-[11px] text-[var(--muted)] truncate">
                                {pol.partyAbbreviation} &middot; {pol.constituencyName} &middot;{' '}
                                {pol.stateName}
                              </div>
                            </div>
                            <span className="text-[10px] font-mono-data text-[var(--gov-navy)] shrink-0">
                              Select
                            </span>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onMouseDown={e => {
                          e.preventDefault();
                        }}
                        onClick={() => executeSearch(searchInput)}
                        className="w-full px-3 py-2 bg-[var(--subtle)] hover:bg-[var(--border)]/60 border-t border-[var(--border)] text-[11px] font-semibold text-[var(--gov-navy)] flex items-center justify-between cursor-pointer"
                      >
                        <span>Search all records for &ldquo;{searchInput.trim()}&rdquo;</span>
                        <Search className="w-3 h-3" />
                      </button>
                    </>
                  ) : (
                    <div className="px-3 py-2.5 text-xs text-[var(--muted)]">
                      No matches for &ldquo;{searchInput.trim()}&rdquo;. Press Enter or Search to check.
                    </div>
                  )}
                </div>
              )}
            </form>

            <select
              value={selectedState}
              onChange={e => {
                setSelectedState(e.target.value);
                setSelectedDistrict('ALL');
              }}
              aria-label="Filter by State or Union Territory"
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              <option value="ALL">All 28 States &amp; 8 UTs</option>
              {statesList.map(s => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={selectedDistrict}
              onChange={e => setSelectedDistrict(e.target.value)}
              aria-label="Filter by District"
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              <option value="ALL">
                {selectedState === 'ALL'
                  ? `All Districts (${districtsForSelectedState.length})`
                  : `All Districts in ${selectedState} (${districtsForSelectedState.length})`}
              </option>
              {districtsForSelectedState.map(d => (
                <option key={d.label} value={d.label}>
                  {d.label} ({d.count.toLocaleString('en-IN')})
                </option>
              ))}
            </select>

            <select
              value={selectedParty}
              onChange={e => setSelectedParty(e.target.value)}
              aria-label="Filter by Political Party"
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              <option value="ALL">All Parties ({partiesList.length})</option>
              {partiesList.map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <select
              value={selectedChamber}
              onChange={e => setSelectedChamber(e.target.value)}
              aria-label="Filter by Legislative Chamber"
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              <option value="ALL">All Chambers / Bodies</option>
              <option value="Lok Sabha">Lok Sabha (MP)</option>
              <option value="Rajya Sabha">Rajya Sabha (MP)</option>
              <option value="Vidhan Sabha">Vidhan Sabha (MLA)</option>
              <option value="Vidhan Parishad">Vidhan Parishad (MLC)</option>
              <option value="Municipal Body">Municipal Body (Nagarsevak)</option>
              <option value="Gram Panchayat">Gram Panchayat (Sarpanch / PRI)</option>
            </select>
          </div>

          {/* Filter Status & Sort Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span>
                Showing{' '}
                <strong className="text-[var(--ink)] tabular-nums">
                  {pageStartIndex.toLocaleString('en-IN')}–{pageEndIndex.toLocaleString('en-IN')}
                </strong>{' '}
                of{' '}
                <strong className="text-[var(--ink)] tabular-nums">
                  {filteredCandidates.length.toLocaleString('en-IN')}
                </strong>{' '}
                matching ({ALL_POLITICIANS.length.toLocaleString('en-IN')} total verified records)
              </span>
              {appliedSearchQuery && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[var(--gov-navy-soft)] border border-[var(--gov-navy)]/30 text-[var(--gov-navy)] font-semibold">
                  <span>Query: &ldquo;{appliedSearchQuery}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => executeSearch('')}
                    aria-label="Remove active search query"
                    className="hover:opacity-75 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {searchInput.trim() !== appliedSearchQuery && searchInput.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => executeSearch()}
                  className="text-[var(--gov-navy)] font-semibold underline cursor-pointer"
                >
                  Press Search for &ldquo;{searchInput.trim()}&rdquo;
                </button>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTier('ALL');
                    setSelectedCategory('ALL');
                    setSelectedParty('ALL');
                    setSelectedState('ALL');
                    setSelectedDistrict('ALL');
                    setSelectedChamber('ALL');
                    setSearchInput('');
                    setAppliedSearchQuery('');
                    setShowSuggestions(false);
                    setSortBy('name');
                    syncQueryToUrl('');
                  }}
                  className="text-[var(--accent-amber)] hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={e =>
                  setSortBy(
                    e.target.value as 'name' | 'assets_desc' | 'attendance_desc' | 'cases_asc'
                  )
                }
                className="bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded px-2 py-1 font-mono-data"
              >
                <option value="name">Alphabetical (A–Z)</option>
                <option value="assets_desc">Assets (High to Low)</option>
                <option value="attendance_desc">Attendance (High to Low)</option>
                <option value="cases_asc">Criminal Cases (Low to High)</option>
              </select>
            </div>
          </div>
        </div>

        {/* VIEW 1: HIGH-DENSITY TABLE VIEW */}
        <div ref={resultsSectionRef}>
        {viewMode === 'table' ? (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono-data">
                <thead>
                  <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-[var(--muted)] text-[11px] uppercase tracking-wider">
                    <th scope="col" className="py-3 px-4 font-semibold">
                      Representative
                    </th>
                    <th scope="col" className="py-3 px-3 font-semibold">
                      Party
                    </th>
                    <th scope="col" className="py-3 px-3 font-semibold">
                      Constituency · District · State
                    </th>
                    <th scope="col" className="py-3 px-4 font-semibold text-right">
                      Declared Assets
                    </th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">
                      Cases
                    </th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">
                      Attendance
                    </th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">
                      Audit
                    </th>
                    <th scope="col" className="py-3 px-4 font-semibold text-right">
                      Dossier
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {paginatedCandidates.length > 0 ? (
                    paginatedCandidates.map(politician => {
                      const totalAssetsClean =
                        politician.finances.totalAssets.state === 'NOT_REPORTED_BY_SOURCE'
                          ? 'ECI Form 26'
                          : politician.finances.totalAssets.formattedDisplay.split('(')[0].trim();
                      const casesClean =
                        politician.legal.totalCases.state === 'NOT_REPORTED_BY_SOURCE'
                          ? 'See Affidavit'
                          : politician.legal.totalCases.formattedDisplay.split('(')[0].trim();
                      const attendance = politician.legislative
                        ? politician.legislative.attendancePercentage.formattedDisplay.split('(')[0]
                        : '—';

                      return (
                        <tr
                          key={politician.id}
                          className="hover:bg-[var(--subtle)] transition-linear-fast group"
                        >
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <PoliticianAvatar
                                fullName={politician.fullName}
                                partyColorHex={politician.partyColorHex}
                                imageUrl={politician.photoUrl}
                                slug={politician.slug}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <Link
                                  href={`/politicians/${politician.slug}`}
                                  className="font-bold text-[var(--ink)] font-serif-civic text-sm leading-tight hover:text-[var(--accent-amber)] transition-linear-fast flex items-center gap-1.5"
                                >
                                  <span>{politician.fullName}</span>
                                  <span className="text-[11px] text-[var(--muted)] font-normal font-serif-civic hidden xl:inline">
                                    ({politician.vernacularName})
                                  </span>
                                </Link>
                                <div className="text-[11px] text-[var(--muted)] truncate max-w-xs mt-0.5">
                                  {politician.currentDesignation}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-3">
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold text-white tracking-wide shadow-2xs whitespace-nowrap"
                              style={{ backgroundColor: politician.partyColorHex }}
                            >
                              <PartySymbol
                                partyAbbreviation={politician.partyAbbreviation}
                                size={10}
                              />
                              <span>{politician.partyAbbreviation}</span>
                            </span>
                          </td>

                          <td className="py-3 px-3 text-[var(--ink-secondary)]">
                            <div className="font-medium text-[var(--ink)]">
                              {politician.constituencyName}{' '}
                              <span className="text-[10px] text-[var(--muted)]">
                                ({politician.constituencyType})
                              </span>
                            </div>
                            <div className="text-[10px] text-[var(--muted)] flex items-center gap-1 mt-0.5">
                              <MapPin className="w-2.5 h-2.5 text-[var(--accent-amber)] shrink-0" />
                              <span>
                                {politician.cityOrPlace ? `${politician.cityOrPlace} · ` : ''}
                                {politician.districtName ? `${politician.districtName}, ` : ''}
                                {politician.stateName || 'India'}
                              </span>
                            </div>
                          </td>

                          <td className="py-3 px-4 text-right">
                            <span
                              className={`tabular-nums ${
                                politician.finances.totalAssets.state === 'NOT_REPORTED_BY_SOURCE'
                                  ? 'text-xs font-medium text-[var(--muted)]'
                                  : 'font-bold text-[var(--ink)] text-sm'
                              }`}
                            >
                              {totalAssetsClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)]">
                              {politician.finances.totalLiabilitiesSelf.state ===
                              'NOT_REPORTED_BY_SOURCE'
                                ? 'Official Portal Linked'
                                : `Liab: ${politician.finances.totalLiabilitiesSelf.formattedDisplay.split('(')[0]}`}
                            </div>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold tabular-nums ${
                                politician.legal.totalCases.state === 'DECLARED_ZERO'
                                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : politician.legal.totalCases.state === 'NOT_REPORTED_BY_SOURCE'
                                    ? 'bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)] font-medium'
                                    : 'bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                              }`}
                            >
                              {casesClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)] mt-0.5">
                              {politician.legal.convictions.value !== null
                                ? `${politician.legal.convictions.value} conv.`
                                : 'Form 26 pending'}
                            </div>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span className="font-semibold text-[var(--ink)] tabular-nums text-[11px]">
                              {attendance}
                            </span>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)]">
                              <CheckCircle2 className="w-3 h-3 text-[var(--accent-emerald)]" />
                              <span>Verified</span>
                            </span>
                          </td>

                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <Link
                              href={`/politicians/${politician.slug}`}
                              className="px-2.5 py-1 rounded bg-[var(--subtle)] hover:bg-[var(--border)] text-[var(--ink)] text-xs font-semibold inline-flex items-center gap-1 transition-linear-fast shadow-2xs"
                            >
                              <span>Dossier</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-xs text-[var(--muted)] space-y-3">
                        <p>
                          No representatives found matching your current filters
                          {appliedSearchQuery ? ` for "${appliedSearchQuery}"` : ''}.
                        </p>
                        {nationwideMatchesForQuery > 0 && (
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedTier('ALL');
                                setSelectedCategory('ALL');
                                setSelectedParty('ALL');
                                setSelectedState('ALL');
                                setSelectedDistrict('ALL');
                                setSelectedChamber('ALL');
                              }}
                              className="px-3.5 py-1.5 rounded-md bg-[var(--gov-navy)] text-white font-sans font-semibold cursor-pointer"
                            >
                              Show {nationwideMatchesForQuery.toLocaleString('en-IN')} matching{' '}
                              {nationwideMatchesForQuery === 1 ? 'record' : 'records'} across all States &amp; Parties
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : paginatedCandidates.length === 0 ? (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-10 text-center space-y-3 font-mono-data text-xs">
            <p className="text-sm font-serif-civic font-bold text-[var(--ink)]">
              No representatives match the current filters
            </p>
            <p className="text-[var(--muted)]">
              Try clearing one filter or searching by another state, district, party, or constituency.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {nationwideMatchesForQuery > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTier('ALL');
                    setSelectedCategory('ALL');
                    setSelectedParty('ALL');
                    setSelectedState('ALL');
                    setSelectedDistrict('ALL');
                    setSelectedChamber('ALL');
                  }}
                  className="px-4 py-2 bg-[var(--gov-navy)] text-white rounded-md font-sans font-semibold cursor-pointer"
                >
                  Show {nationwideMatchesForQuery.toLocaleString('en-IN')} Nationwide{' '}
                  {nationwideMatchesForQuery === 1 ? 'Match' : 'Matches'}
                </button>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTier('ALL');
                    setSelectedCategory('ALL');
                    setSelectedParty('ALL');
                    setSelectedState('ALL');
                    setSelectedDistrict('ALL');
                    setSelectedChamber('ALL');
                    setSearchInput('');
                    setAppliedSearchQuery('');
                    setShowSuggestions(false);
                    setSortBy('name');
                    syncQueryToUrl('');
                  }}
                  className="px-4 py-2 bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] rounded-md font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          /* VIEW 2: CARD GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-gov-panel">
            {paginatedCandidates.map(politician => (
              <article
                key={politician.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex flex-col justify-between gov-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold text-white tracking-wide font-mono-data"
                      style={{ backgroundColor: politician.partyColorHex }}
                    >
                      <PartySymbol partyAbbreviation={politician.partyAbbreviation} size={10} />
                      <span>{politician.partyAbbreviation}</span>
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">
                      {getTierBadge(politician.governanceTier)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <Link
                        href={`/politicians/${politician.slug}`}
                        className="text-lg font-bold text-[var(--ink)] font-serif-civic leading-snug hover:text-[var(--accent-amber)] transition-linear-fast block"
                      >
                        {politician.fullName}
                      </Link>
                      <p className="text-xs text-[var(--muted)] font-serif-civic">
                        {politician.vernacularName}
                      </p>
                      <p className="text-xs font-mono-data text-[var(--ink-secondary)] mt-1">
                        {politician.constituencyName} ({politician.constituencyType})
                      </p>
                      <p className="text-[10px] font-mono-data text-[var(--muted)] flex items-center gap-1 mt-0.5">
                        <MapPin className="w-2.5 h-2.5 text-[var(--accent-amber)] shrink-0" />
                        <span className="truncate">
                          {politician.districtName ? `${politician.districtName}, ` : ''}
                          {politician.stateName || 'India'}
                        </span>
                      </p>
                    </div>

                    <PoliticianAvatar
                      fullName={politician.fullName}
                      partyColorHex={politician.partyColorHex}
                      imageUrl={politician.photoUrl}
                      slug={politician.slug}
                      size="md"
                    />
                  </div>

                  <div className="text-xs text-[var(--ink-secondary)] line-clamp-2 mb-4 font-mono-data bg-[var(--subtle)] p-2 rounded-lg border border-[var(--border)]">
                    {politician.currentDesignation}
                  </div>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs border-t border-[var(--border)] pt-3 font-mono-data">
                    <div>
                      <dt className="text-[var(--muted)] text-[10px] uppercase">Declared Assets</dt>
                      <dd className="font-semibold text-[var(--ink)] tabular-nums">
                        {politician.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[var(--muted)] text-[10px] uppercase">Criminal Cases</dt>
                      <dd className="font-semibold text-[var(--ink)] tabular-nums">
                        {politician.legal.totalCases.formattedDisplay.split('(')[0]}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[var(--muted)] text-[10px] uppercase">Education</dt>
                      <dd className="text-[var(--ink-secondary)] truncate">
                        {politician.education.degree.formattedDisplay}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[var(--muted)] text-[10px] uppercase">Attendance</dt>
                      <dd className="text-[var(--ink-secondary)] tabular-nums truncate">
                        {politician.legislative
                          ? politician.legislative.attendancePercentage.formattedDisplay.split('(')[0]
                          : 'Not Indexed'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between">
                  <Link
                    href={`/politicians/${politician.slug}`}
                    className="text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center gap-1 font-mono-data transition-linear-fast"
                  >
                    <span>Inspect Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/compare?c1=${politician.slug}`}
                    className="text-xs text-[var(--muted)] hover:text-[var(--ink)] font-mono-data transition-linear-fast"
                  >
                    Compare
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Directory pagination"
            className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-xs font-mono-data"
          >
            <div className="text-[var(--muted)] tabular-nums">
              Page <strong className="text-[var(--ink)]">{safePage.toLocaleString('en-IN')}</strong>{' '}
              of <strong className="text-[var(--ink)]">{totalPages.toLocaleString('en-IN')}</strong>{' '}
              &middot; {filteredCandidates.length.toLocaleString('en-IN')} records
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage(1);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--subtle)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--border)] cursor-pointer transition-colors"
              >
                First
              </button>
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage(p => Math.max(1, p - 1));
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--subtle)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--border)] cursor-pointer transition-colors"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage(p => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--gov-navy)] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 cursor-pointer transition-colors"
              >
                Next
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage(totalPages);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className="px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--subtle)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--border)] cursor-pointer transition-colors"
              >
                Last
              </button>
            </div>
          </nav>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function PoliticiansDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex items-center justify-center font-mono-data text-xs">
          Loading All-India Representatives Directory...
        </div>
      }
    >
      <PoliticiansDirectoryInner />
    </Suspense>
  );
}
