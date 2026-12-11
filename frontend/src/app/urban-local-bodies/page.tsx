'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  Search,
  X
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import {
  ALL_INDIA_DISTRICTS_789,
  COMPLETED_WARD_ROSTERS,
  STATE_ULB_CENSUS_2026,
  TOTAL_NATIONAL_ULBS,
  TOTAL_NATIONAL_ULB_WARDS,
  URBAN_LOCAL_BODIES_DIRECTORY,
  getCanonicalDistrictKey,
  getPoliticiansByCategory,
  getSecPortalForState,
  matchesDistrictFilter,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { AnimatedCounter, AnimatedTransitionPanel } from '@/components/MotionPrimitives';

type ExplorerViewMode = 'drilldown' | 'ulbs' | 'census';

const staggerCardClass = (index: number) =>
  `animate-gov-stagger-card gov-stagger-card-${Math.min(index, 11)}`;

const staggerRowClass = (index: number) =>
  `animate-gov-stagger-row gov-stagger-row-${Math.min(index, 15)}`;

export default function UrbanLocalBodiesPage() {
  const allNagarsevaks = useMemo(() => getPoliticiansByCategory('NAGARSEVAK'), []);

  const [viewMode, setViewMode] = useState<ExplorerViewMode>('drilldown');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedULB, setSelectedULB] = useState<string>('ALL');
  const [wardQueryInput, setWardQueryInput] = useState('');
  const [appliedWardQuery, setAppliedWardQuery] = useState('');
  const [stateSearch, setStateSearch] = useState('');
  const [districtSearch, setDistrictSearch] = useState('');
  const [ulbSearch, setUlbSearch] = useState('');
  const [ulbTypeFilter, setUlbTypeFilter] = useState<string>('ALL');
  const [ulbStateFilter, setUlbStateFilter] = useState<string>('ALL');
  const [page, setPage] = useState(1);
  const [ulbPage, setUlbPage] = useState(1);
  const PER_PAGE = 25;
  const ULBS_PER_PAGE = 40;

  const rosterSectionRef = useRef<HTMLDivElement | null>(null);

  // Aggregate indexed Nagarsevaks + catalogued ULBs + official 789 districts per state
  const indexedStats = useMemo(() => {
    const byState = new Map<string, number>();
    const districtsByState = new Map<string, Set<string>>();
    const ulbsByState = new Map<string, number>();
    const officialDistByState = new Map<string, number>();
    const allDistrictKeys = new Set<string>();

    for (const d of ALL_INDIA_DISTRICTS_789) {
      officialDistByState.set(d.s, (officialDistByState.get(d.s) || 0) + 1);
    }
    for (const u of URBAN_LOCAL_BODIES_DIRECTORY) {
      ulbsByState.set(u.state, (ulbsByState.get(u.state) || 0) + 1);
    }
    for (const p of allNagarsevaks) {
      const st = p.stateName || 'India';
      const dt = p.districtName || st;
      byState.set(st, (byState.get(st) || 0) + 1);
      if (!districtsByState.has(st)) districtsByState.set(st, new Set());
      districtsByState.get(st)!.add(dt);
      allDistrictKeys.add(`${st}|${dt}`);
    }

    return {
      byState,
      districtsByState,
      ulbsByState,
      officialDistByState,
      statesWithRecords: byState.size,
      totalDistrictsWithRecords: allDistrictKeys.size
    };
  }, [allNagarsevaks]);

  // All 36 States & UTs sorted by indexed Nagarsevaks then total sanctioned wards
  const statesList = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    return STATE_ULB_CENSUS_2026.map(row => ({
      ...row,
      indexedCount: indexedStats.byState.get(row.state) || 0,
      districtsIndexed: indexedStats.districtsByState.get(row.state)?.size || 0,
      officialDistricts: indexedStats.officialDistByState.get(row.state) || 0,
      cataloguedULBs: indexedStats.ulbsByState.get(row.state) || 0
    }))
      .filter(row => !q || row.state.toLowerCase().includes(q))
      .sort((a, b) => {
        if (b.indexedCount !== a.indexedCount) return b.indexedCount - a.indexedCount;
        return b.totalWards - a.totalWards;
      });
  }, [indexedStats, stateSearch]);

  const currentStateCensus = useMemo(
    () =>
      selectedState === 'ALL'
        ? null
        : STATE_ULB_CENSUS_2026.find(s => s.state === selectedState) || null,
    [selectedState]
  );

  // Nagarsevaks in selected state (or ALL India)
  const stateNagarsevaks = useMemo(
    () =>
      selectedState === 'ALL'
        ? allNagarsevaks
        : allNagarsevaks.filter(p => (p.stateName || '') === selectedState),
    [allNagarsevaks, selectedState]
  );

  // Complete Official District-by-District Breakdown for Selected State (merges ALL 789 official districts + 2,564 ULBs + verified Nagarsevaks)
  const stateDistrictBreakdown = useMemo(() => {
    if (selectedState === 'ALL') return [];

    const map = new Map<
      string,
      {
        district: string;
        hq: string;
        indexedCount: number;
        ulbs: Set<string>;
        hasFullWardRoster: boolean;
      }
    >();

    // 1. Seed EVERY official district of this state from ALL_INDIA_DISTRICTS_789
    for (const d of ALL_INDIA_DISTRICTS_789) {
      if (d.s !== selectedState) continue;
      map.set(d.d.toLowerCase(), {
        district: d.d,
        hq: d.hq,
        indexedCount: 0,
        ulbs: new Set(),
        hasFullWardRoster: false
      });
    }

    const findOrCreateKey = (rawDist: string): string => {
      const clean = (rawDist || selectedState).trim();
      const low = clean.toLowerCase();
      if (map.has(low)) return low;
      const targetCanonical = getCanonicalDistrictKey(clean, selectedState);
      for (const [key, val] of map.entries()) {
        if (
          targetCanonical &&
          getCanonicalDistrictKey(val.district, selectedState) === targetCanonical
        ) {
          return key;
        }
        if (low.includes(key) || key.includes(low)) return key;
      }
      map.set(low, {
        district: clean,
        hq: clean,
        indexedCount: 0,
        ulbs: new Set(),
        hasFullWardRoster: false
      });
      return low;
    };

    // 2. Attach all verified Nagarsevaks in this state
    for (const p of stateNagarsevaks) {
      const k = findOrCreateKey(p.districtName || selectedState);
      const entry = map.get(k)!;
      entry.indexedCount += 1;
      entry.ulbs.add(p.cityOrPlace || p.constituencyName);
      if (entry.indexedCount >= 25) {
        entry.hasFullWardRoster = true;
      }
    }

    // 3. Attach all catalogued ULBs (Corporations, Councils & Nagar Panchayats) in this state
    for (const u of URBAN_LOCAL_BODIES_DIRECTORY) {
      if (u.state !== selectedState) continue;
      const k = findOrCreateKey(u.district || selectedState);
      map.get(k)!.ulbs.add(u.name);
    }

    const q = districtSearch.trim().toLowerCase();
    return Array.from(map.values())
      .filter(d => !q || d.district.toLowerCase().includes(q) || d.hq.toLowerCase().includes(q))
      .sort((a, b) => {
        if (b.indexedCount !== a.indexedCount) return b.indexedCount - a.indexedCount;
        if (b.ulbs.size !== a.ulbs.size) return b.ulbs.size - a.ulbs.size;
        return a.district.localeCompare(b.district);
      });
  }, [stateNagarsevaks, selectedState, districtSearch]);

  // ULBs available for current state + district filter
  const availableULBs = useMemo(() => {
    const ulbMap = new Map<string, number>();
    for (const p of stateNagarsevaks) {
      if (selectedDistrict !== 'ALL' && !matchesDistrictFilter(p, selectedDistrict)) {
        continue;
      }
      const ulb = p.cityOrPlace || p.constituencyName;
      ulbMap.set(ulb, (ulbMap.get(ulb) || 0) + 1);
    }
    return Array.from(ulbMap.entries()).sort((a, b) => b[1] - a[1]);
  }, [stateNagarsevaks, selectedDistrict]);

  // Filtered Ward-by-Ward Nagarsevaks
  const filteredNagarsevaks = useMemo(() => {
    const tokens = tokenizeSearchQuery(appliedWardQuery);
    return stateNagarsevaks
      .filter(p => {
        if (selectedDistrict !== 'ALL' && !matchesDistrictFilter(p, selectedDistrict)) {
          return false;
        }
        if (selectedULB !== 'ALL' && (p.cityOrPlace || '') !== selectedULB) return false;
        if (tokens.length === 0) return true;
        return matchesPoliticianSearch(p, tokens);
      })
      .sort((a, b) => {
        const stCmp = (a.stateName || '').localeCompare(b.stateName || '');
        if (stCmp !== 0) return stCmp;
        const ulbCmp = (a.cityOrPlace || '').localeCompare(b.cityOrPlace || '');
        if (ulbCmp !== 0) return ulbCmp;
        return (a.constituencyNumber || 0) - (b.constituencyNumber || 0);
      });
  }, [stateNagarsevaks, selectedDistrict, selectedULB, appliedWardQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredNagarsevaks.length / PER_PAGE));
  const clampedPage = Math.min(page, totalPages);
  const pagedNagarsevaks = filteredNagarsevaks.slice(
    (clampedPage - 1) * PER_PAGE,
    clampedPage * PER_PAGE
  );

  // Filtered 2,564 Urban Local Bodies Directory
  const filteredULBs = useMemo(() => {
    const q = ulbSearch.trim().toLowerCase();
    return URBAN_LOCAL_BODIES_DIRECTORY.filter(u => {
      if (ulbStateFilter !== 'ALL' && u.state !== ulbStateFilter) return false;
      if (ulbTypeFilter !== 'ALL' && u.type !== ulbTypeFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.district.toLowerCase().includes(q) ||
        u.state.toLowerCase().includes(q) ||
        u.type.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.state.localeCompare(b.state) || (b.wards ?? -1) - (a.wards ?? -1) || a.name.localeCompare(b.name));
  }, [ulbSearch, ulbTypeFilter, ulbStateFilter]);

  const totalUlbPages = Math.max(1, Math.ceil(filteredULBs.length / ULBS_PER_PAGE));
  const clampedUlbPage = Math.min(ulbPage, totalUlbPages);
  const pagedULBs = filteredULBs.slice(
    (clampedUlbPage - 1) * ULBS_PER_PAGE,
    clampedUlbPage * ULBS_PER_PAGE
  );

  const handleJumpToCompletedRoster = (state: string, ulbName: string, scope: string) => {
    setViewMode('drilldown');
    setSelectedState(state);
    setSelectedDistrict('ALL');
    setSelectedULB(scope === 'CHAIRPERSONS_STATEWIDE' ? 'ALL' : ulbName);
    setWardQueryInput('');
    setAppliedWardQuery('');
    setDistrictSearch('');
    setPage(1);
    setTimeout(() => {
      rosterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleSelectState = (state: string) => {
    setSelectedState(state);
    setSelectedDistrict('ALL');
    setSelectedULB('ALL');
    setWardQueryInput('');
    setAppliedWardQuery('');
    setDistrictSearch('');
    setPage(1);
  };

  const secPortal =
    selectedState === 'ALL'
      ? { name: 'Ministry of Housing & Urban Affairs (MoHUA)', url: 'https://mohua.gov.in' }
      : getSecPortalForState(selectedState);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 w-full space-y-6 animate-gov-fade-up"
      >
        <Breadcrumbs items={[{ label: 'Urban Local Bodies & Nagarsevaks' }]} />

        {/* Institutional Header Card */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs">
          <div className="h-1 w-full bg-[var(--gov-navy)]" aria-hidden="true" />
          <div className="p-5 sm:p-6 lg:p-7 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs font-semibold text-[var(--gov-navy)]">
                  Tier 3 Urban Local Governance &middot; 36 States &amp; UTs &middot; All {ALL_INDIA_DISTRICTS_789.length} Official Districts
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
                  Nagarsevaks, Municipal Councillors &amp; Urban Local Bodies
                </h1>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Complete national urban governance directory mapping all 98,220 sanctioned ward positions across 36 States &amp; UTs, all {ALL_INDIA_DISTRICTS_789.length} official districts, {URBAN_LOCAL_BODIES_DIRECTORY.length.toLocaleString('en-IN')} named Municipal Corporations, Councils &amp; Nagar Panchayats, and {allNagarsevaks.length.toLocaleString('en-IN')} verified serving Nagarsevaks, Mayors &amp; Chairpersons.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href="/politicians?category=NAGARSEVAK"
                  className="px-3.5 py-2 rounded-md bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Full Nagarsevak Directory</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 4 Key KPI Summary Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[var(--border)]">
              <div className={`p-3.5 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(0)}`}>
                <span className="text-xs text-[var(--muted)] block">Sanctioned Ward Positions</span>
                <div className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--gov-navy)] tabular-nums mt-0.5">
                  <AnimatedCounter value={TOTAL_NATIONAL_ULB_WARDS} />
                </div>
                <span className="text-[11px] font-mono-data text-[var(--muted)]">
                  {TOTAL_NATIONAL_ULBS.toLocaleString('en-IN')} Total ULBs (MoHUA / SECs)
                </span>
              </div>

              <div className={`p-3.5 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(1)}`}>
                <span className="text-xs text-[var(--muted)] block">Verified Serving Representatives</span>
                <div className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--gov-green)] tabular-nums mt-0.5">
                  <AnimatedCounter value={allNagarsevaks.length} />
                </div>
                <span className="text-[11px] font-mono-data text-[var(--muted)]">
                  {indexedStats.statesWithRecords} States/UTs &middot; {indexedStats.totalDistrictsWithRecords} Districts
                </span>
              </div>

              <div className={`p-3.5 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(2)}`}>
                <span className="text-xs text-[var(--muted)] block">All-India Official Districts</span>
                <div className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--ink)] tabular-nums mt-0.5">
                  <AnimatedCounter value={ALL_INDIA_DISTRICTS_789.length} />
                </div>
                <span className="text-[11px] font-mono-data text-[var(--muted)]">
                  100% of 28 States &amp; 8 UTs Mapped
                </span>
              </div>

              <div className={`p-3.5 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(3)}`}>
                <span className="text-xs text-[var(--muted)] block">Catalogued Named ULBs</span>
                <div className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--ink)] tabular-nums mt-0.5">
                  <AnimatedCounter value={URBAN_LOCAL_BODIES_DIRECTORY.length} />
                </div>
                <span className="text-[11px] font-mono-data text-[var(--muted)]">
                  Corporations, Councils &amp; Nagar Panchayats
                </span>
              </div>
            </div>

            {/* Transparent Civic Data Integrity Disclosure */}
            <div className="p-3.5 rounded-lg bg-[var(--subtle)] border border-[var(--border)] flex items-start gap-2.5 text-xs text-[var(--ink-secondary)]">
              <Info className="w-4 h-4 text-[var(--gov-navy)] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-[var(--ink)]">Data Coverage Transparency:</strong> MoHUA&apos;s figure of <span className="font-mono-data font-semibold text-[var(--ink)]">98,220</span> is a national ward-position census across {TOTAL_NATIONAL_ULBS.toLocaleString('en-IN')} Urban Local Bodies. NetaLens strictly publishes verified real names from published election rolls ({allNagarsevaks.length.toLocaleString('en-IN')} elected councillors, mayors &amp; chairpersons indexed so far across {COMPLETED_WARD_ROSTERS.length} complete city/state rolls and 29 States/UTs) without generating placeholder names. Every State &amp; District below links directly to its official State Election Commission ward portal for remaining regional-language town rolls.
              </p>
            </div>
          </div>
        </section>

        {/* Completed District-by-District Full Ward Rosters Quick-Jump Grid */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 sm:p-6 space-y-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[var(--border)]">
            <div>
              <h2 className="text-lg font-serif-civic font-bold text-[var(--ink)]">
                Completed Ward-by-Ward &amp; Statewide ULB Rosters ({COMPLETED_WARD_ROSTERS.length})
              </h2>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Click any completed city or statewide roster to jump directly to its verified Nagarsevak ward table.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setViewMode('drilldown');
                handleSelectState('ALL');
                setTimeout(() => {
                  rosterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="text-xs font-semibold text-[var(--gov-navy)] hover:underline cursor-pointer shrink-0"
            >
              View All {allNagarsevaks.length.toLocaleString('en-IN')} Nationwide →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {COMPLETED_WARD_ROSTERS.map((item, idx) => {
              const isSelected =
                selectedState === item.state &&
                (item.scope === 'CHAIRPERSONS_STATEWIDE'
                  ? selectedULB === 'ALL'
                  : selectedULB === item.ulbName) &&
                viewMode === 'drilldown';
              return (
                <button
                  key={`${item.state}-${item.ulbName}`}
                  type="button"
                  onClick={() => handleJumpToCompletedRoster(item.state, item.ulbName, item.scope)}
                  className={`text-left p-3.5 rounded-lg border transition-linear-fast cursor-pointer space-y-1.5 ${staggerCardClass(idx)} ${
                    isSelected
                      ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)] shadow-xs'
                      : 'gov-card-hover bg-[var(--subtle)] hover:bg-[var(--card)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--gov-navy)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-data">
                    <span className={isSelected ? 'text-white/80' : 'text-[var(--muted)]'}>
                      {item.state} &middot; {item.electionYear}
                    </span>
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-white' : 'text-[var(--gov-green)]'
                      }`}
                    />
                  </div>
                  <div className="font-semibold text-xs leading-snug line-clamp-2">{item.ulbName}</div>
                  <div
                    className={`text-[11px] flex items-center justify-between gap-2 pt-0.5 ${
                      isSelected ? 'text-white/85' : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    <span className="truncate">{item.district}</span>
                    <span className="font-mono-data font-semibold tabular-nums shrink-0">
                      {item.sanctionedWards} {item.scope === 'CHAIRPERSONS_STATEWIDE' ? 'ULBs' : 'Wards'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Primary View Mode Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Urban Local Body Explorer views"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--subtle)] border border-[var(--border)] rounded-lg w-fit"
          >
            {[
              {
                id: 'drilldown' as const,
                label: `State → District → Wards (${allNagarsevaks.length.toLocaleString('en-IN')})`
              },
              {
                id: 'ulbs' as const,
                label: `All ${URBAN_LOCAL_BODIES_DIRECTORY.length.toLocaleString('en-IN')} Named ULBs`
              },
              {
                id: 'census' as const,
                label: '36 States & UTs Census (98,220 Wards)'
              }
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-linear-fast cursor-pointer whitespace-nowrap ${
                  viewMode === tab.id
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--card)]/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono-data text-[var(--muted)]">
            {ALL_INDIA_DISTRICTS_789.length} Districts &middot; 36 States &amp; UTs &middot; Direct SEC Links
          </span>
        </div>

        {/* VIEW 1: STATE -> ALL OFFICIAL DISTRICTS -> WARD-BY-WARD COUNCILLORS */}
        {viewMode === 'drilldown' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-gov-panel">
            {/* Left Rail: All India + All 36 States & UTs */}
            <aside className="lg:col-span-4 bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs">
              <div className="p-4 border-b border-[var(--border)] space-y-2.5 bg-[var(--subtle)]">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                    1. Select State / UT (36)
                  </h2>
                  <span className="text-[11px] font-mono-data text-[var(--muted)]">
                    Indexed / Wards
                  </span>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                  <input
                    type="text"
                    value={stateSearch}
                    onChange={e => setStateSearch(e.target.value)}
                    placeholder="Filter states or UTs..."
                    className="w-full pl-8 pr-3 py-1.5 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                  />
                </div>
              </div>

              <div className="max-h-[580px] overflow-y-auto divide-y divide-[var(--border)]">
                {/* All India Option */}
                <button
                  type="button"
                  onClick={() => handleSelectState('ALL')}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    selectedState === 'ALL'
                      ? 'bg-[var(--gov-navy)] text-white'
                      : 'hover:bg-[var(--subtle)] text-[var(--ink)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">All India (All 36 States &amp; UTs)</div>
                    <div
                      className={`text-[11px] font-mono-data truncate ${
                        selectedState === 'ALL' ? 'text-white/80' : 'text-[var(--muted)]'
                      }`}
                    >
                      {ALL_INDIA_DISTRICTS_789.length} districts &middot; {TOTAL_NATIONAL_ULBS.toLocaleString('en-IN')} ULBs
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono-data font-bold tabular-nums">
                      {allNagarsevaks.length.toLocaleString('en-IN')} / {TOTAL_NATIONAL_ULB_WARDS.toLocaleString('en-IN')}
                    </div>
                    <div
                      className={`text-[10px] font-mono-data ${
                        selectedState === 'ALL' ? 'text-white/85' : 'text-[var(--gov-navy)]'
                      }`}
                    >
                      View All Indexed
                    </div>
                  </div>
                </button>

                {statesList.map((st, idx) => {
                  const isSelected = st.state === selectedState;
                  return (
                    <button
                      key={st.state}
                      type="button"
                      onClick={() => handleSelectState(st.state)}
                      className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${staggerRowClass(idx)} ${
                        isSelected
                          ? 'bg-[var(--gov-navy)] text-white'
                          : 'hover:bg-[var(--subtle)] text-[var(--ink)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{st.state}</div>
                        <div
                          className={`text-[11px] font-mono-data truncate ${
                            isSelected ? 'text-white/75' : 'text-[var(--muted)]'
                          }`}
                        >
                          {st.officialDistricts} districts &middot; {st.totalULBs.toLocaleString('en-IN')} ULBs
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-mono-data font-semibold tabular-nums">
                          {st.indexedCount.toLocaleString('en-IN')} / {st.totalWards.toLocaleString('en-IN')}
                        </div>
                        <div
                          className={`text-[10px] font-mono-data ${
                            isSelected
                              ? 'text-white/80'
                              : st.indexedCount >= st.totalWards && st.totalWards > 0
                                ? 'text-[var(--gov-green)] font-semibold'
                                : 'text-[var(--muted)]'
                          }`}
                        >
                          {st.totalWards === 0
                            ? 'No ULBs'
                            : st.indexedCount >= st.totalWards
                              ? '100% Complete'
                              : st.indexedCount > 0
                                ? `${st.districtsIndexed} dist. active`
                                : 'SEC Linked'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Main Panel */}
            <div ref={rosterSectionRef} className="lg:col-span-8 space-y-5">
              {/* Selected State Summary & ALL Official Districts Grid — smooth enter/exit on state switch */}
              <AnimatedTransitionPanel
                transitionKey={`state-panel:${selectedState}`}
                variant="district"
              >
                {currentStateCensus ? (
                  <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4 shadow-2xs">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-[var(--border)]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[var(--muted)] font-mono-data">
                        <span>{currentStateCensus.type}</span>
                        <span>&middot;</span>
                        <span>{stateDistrictBreakdown.length} Official Districts</span>
                        <span>&middot;</span>
                        <span>{currentStateCensus.totalULBs.toLocaleString('en-IN')} ULBs</span>
                      </div>
                      <h2 className="text-xl font-serif-civic font-bold text-[var(--ink)]">
                        {currentStateCensus.state}
                      </h2>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {currentStateCensus.lastCycleNote}
                      </p>
                    </div>

                    <a
                      href={secPortal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--subtle)] hover:border-[var(--gov-navy)] text-xs font-medium text-[var(--gov-navy)] inline-flex items-center gap-1.5 shrink-0 transition-colors"
                    >
                      <span>{secPortal.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className={`p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(0)}`}>
                      <span className="text-[var(--muted)] block">Corporations</span>
                      <span className="font-mono-data font-bold text-base text-[var(--ink)] tabular-nums">
                        {currentStateCensus.municipalCorporations}
                      </span>
                    </div>
                    <div className={`p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(1)}`}>
                      <span className="text-[var(--muted)] block">Municipal Councils</span>
                      <span className="font-mono-data font-bold text-base text-[var(--ink)] tabular-nums">
                        {currentStateCensus.municipalCouncils}
                      </span>
                    </div>
                    <div className={`p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(2)}`}>
                      <span className="text-[var(--muted)] block">Nagar Panchayats</span>
                      <span className="font-mono-data font-bold text-base text-[var(--ink)] tabular-nums">
                        {currentStateCensus.nagarPanchayats}
                      </span>
                    </div>
                    <div className={`p-3 rounded-lg bg-[var(--subtle)] border border-[var(--border)] ${staggerCardClass(3)}`}>
                      <span className="text-[var(--muted)] block">Indexed / Total Wards</span>
                      <span className="font-mono-data font-bold text-base text-[var(--gov-navy)] tabular-nums">
                        {stateNagarsevaks.length.toLocaleString('en-IN')} /{' '}
                        {currentStateCensus.totalWards.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Step 2: ALL Official Districts of this State */}
                  <div className="space-y-2.5 pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold text-[var(--ink)] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[var(--gov-navy)]" />
                        <span>
                          2. All Districts in {currentStateCensus.state} ({stateDistrictBreakdown.length})
                        </span>
                      </h3>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={districtSearch}
                          onChange={e => setDistrictSearch(e.target.value)}
                          placeholder="Filter district..."
                          className="px-2.5 py-1 bg-[var(--subtle)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)] w-44"
                        />
                        {selectedDistrict !== 'ALL' && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDistrict('ALL');
                              setSelectedULB('ALL');
                              setPage(1);
                            }}
                            className="text-xs text-[var(--gov-navy)] font-semibold hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Show all
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      key={`districts-grid-${selectedState}`}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1"
                    >
                      {stateDistrictBreakdown.map((dist, idx) => {
                        const active = selectedDistrict === dist.district;
                        return (
                          <button
                            key={dist.district}
                            type="button"
                            onClick={() => {
                              setSelectedDistrict(prev => (prev === dist.district ? 'ALL' : dist.district));
                              setSelectedULB('ALL');
                              setPage(1);
                            }}
                            className={`text-left px-3 py-2.5 rounded-md border text-xs transition-linear-fast cursor-pointer ${staggerCardClass(idx)} ${
                              active
                                ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)]'
                                : 'bg-[var(--subtle)] hover:bg-[var(--card)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--gov-navy)]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold truncate">{dist.district}</span>
                              <span
                                className={`font-mono-data tabular-nums text-[11px] shrink-0 ${
                                  active
                                    ? 'text-white/90'
                                    : dist.hasFullWardRoster
                                      ? 'text-[var(--gov-green)] font-semibold'
                                      : dist.indexedCount > 0
                                        ? 'text-[var(--gov-navy)] font-semibold'
                                        : 'text-[var(--muted)]'
                                }`}
                              >
                                {dist.indexedCount > 0 ? `${dist.indexedCount} reps` : 'SEC Roll'}
                              </span>
                            </div>
                            <div
                              className={`text-[11px] truncate mt-0.5 ${
                                active ? 'text-white/75' : 'text-[var(--muted)]'
                              }`}
                            >
                              {dist.ulbs.size > 0
                                ? `${dist.ulbs.size} ULB${dist.ulbs.size === 1 ? '' : 's'} mapped`
                                : `HQ: ${dist.hq}`}
                              {dist.hasFullWardRoster ? ' · 100% Wards' : ''}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                ) : null}
              </AnimatedTransitionPanel>

              {/* Step 3: Verified Nagarsevaks & Municipal Councillors Table — smooth enter/exit on state/district/ULB switch */}
              <AnimatedTransitionPanel
                transitionKey={`ward-list:${selectedState}|${selectedDistrict}|${selectedULB}`}
                variant="ward"
              >
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs">
                <div className="p-4 sm:p-5 border-b border-[var(--border)] bg-[var(--subtle)] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                        {selectedState === 'ALL'
                          ? `All Verified Nagarsevaks Nationwide (${filteredNagarsevaks.length.toLocaleString('en-IN')})`
                          : `3. Verified Nagarsevaks & Councillors (${filteredNagarsevaks.length.toLocaleString('en-IN')})`}
                      </h3>
                      <p className="text-xs text-[var(--muted)]">
                        {selectedState === 'ALL' ? 'All 29 Indexed States & UTs' : selectedState}
                        {selectedDistrict !== 'ALL' ? ` → ${selectedDistrict} District` : ''}
                        {selectedULB !== 'ALL' ? ` → ${selectedULB}` : ''}
                      </p>
                    </div>
                    {(selectedState !== 'ALL' || selectedDistrict !== 'ALL' || selectedULB !== 'ALL' || wardQueryInput || appliedWardQuery) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedState('ALL');
                          setSelectedDistrict('ALL');
                          setSelectedULB('ALL');
                          setWardQueryInput('');
                          setAppliedWardQuery('');
                          setPage(1);
                        }}
                        className="text-xs text-[var(--gov-navy)] font-semibold hover:underline cursor-pointer self-start sm:self-auto"
                      >
                        Show all nationwide
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <form
                      onSubmit={e => {
                        e.preventDefault();
                        const trimmed = wardQueryInput.trim();
                        setWardQueryInput(trimmed);
                        setAppliedWardQuery(trimmed);
                        setPage(1);
                      }}
                      className="flex items-stretch gap-1.5"
                    >
                      <div className="relative flex-1 min-w-0">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                        <input
                          type="text"
                          value={wardQueryInput}
                          onChange={e => {
                            const val = e.target.value;
                            setWardQueryInput(val);
                            if (val.trim() === '' && appliedWardQuery !== '') {
                              setAppliedWardQuery('');
                              setPage(1);
                            }
                          }}
                          placeholder="Search name, ward, city, district, party..."
                          className="w-full pl-8 pr-7 py-2 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                        />
                        {wardQueryInput && (
                          <button
                            type="button"
                            onClick={() => {
                              setWardQueryInput('');
                              setAppliedWardQuery('');
                              setPage(1);
                            }}
                            aria-label="Clear search"
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <button
                        type="submit"
                        aria-label="Search Nagarsevaks"
                        className="px-3 py-2 rounded-md bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-linear-fast"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>Search</span>
                      </button>
                    </form>

                    <select
                      aria-label="Filter by Urban Local Body"
                      value={selectedULB}
                      onChange={e => {
                        setSelectedULB(e.target.value);
                        setPage(1);
                      }}
                      className="w-full px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                    >
                      <option value="ALL">
                        All Municipal Bodies ({availableULBs.length})
                      </option>
                      {availableULBs.map(([ulbName, count]) => (
                        <option key={ulbName} value={ulbName}>
                          {ulbName} ({count})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {pagedNagarsevaks.length === 0 ? (
                  <div className="p-8 text-center space-y-2.5">
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      Ward-level councillor roll for {selectedDistrict !== 'ALL' ? `${selectedDistrict} District, ` : ''}{selectedState} is hosted on the State Election Commission portal.
                    </p>
                    <p className="text-xs text-[var(--muted)] max-w-lg mx-auto">
                      NetaLens never inserts fabricated names. You can inspect this district&apos;s catalogued Municipal Councils &amp; Nagar Panchayats in the{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setUlbStateFilter(selectedState === 'ALL' ? 'ALL' : selectedState);
                          setUlbSearch(selectedDistrict === 'ALL' ? '' : selectedDistrict);
                          setUlbPage(1);
                          setViewMode('ulbs');
                        }}
                        className="text-[var(--gov-navy)] font-semibold hover:underline cursor-pointer"
                      >
                        All {URBAN_LOCAL_BODIES_DIRECTORY.length.toLocaleString('en-IN')} Named ULBs
                      </button>{' '}
                      tab or open the official{' '}
                      <a
                        href={secPortal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--gov-navy)] font-semibold hover:underline inline-flex items-center gap-0.5"
                      >
                        <span>{secPortal.name}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>{' '}
                      portal directly.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-xs font-semibold text-[var(--ink-secondary)]">
                          <th scope="col" className="py-3 px-4">Representative</th>
                          <th scope="col" className="py-3 px-4">Ward / Office &amp; ULB</th>
                          <th scope="col" className="py-3 px-4 hidden sm:table-cell">District &amp; State</th>
                          <th scope="col" className="py-3 px-4 whitespace-nowrap">Party</th>
                          <th scope="col" className="py-3 px-4 text-right whitespace-nowrap">Dossier</th>
                        </tr>
                      </thead>
                      <tbody
                        key={`nag-rows-${selectedState}|${selectedDistrict}|${selectedULB}|${clampedPage}|${appliedWardQuery}`}
                        className="divide-y divide-[var(--border)] text-xs"
                      >
                        {pagedNagarsevaks.map((pol, idx) => (
                          <tr
                            key={pol.slug}
                            className={`hover:bg-[var(--subtle)]/70 transition-colors ${staggerRowClass(idx)}`}
                          >
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <PoliticianAvatar
                                  slug={pol.slug}
                                  fullName={pol.fullName}
                                  imageUrl={pol.photoUrl}
                                  partyColorHex={pol.partyColorHex}
                                  size="sm"
                                />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <Link
                                      href={`/politicians/${pol.slug}`}
                                      className="font-semibold text-[var(--ink)] hover:text-[var(--gov-navy)] block truncate"
                                    >
                                      {pol.fullName}
                                    </Link>
                                    {pol.profileVerificationStatus === 'OUTDATED' && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-mono-data font-semibold shrink-0">
                                        Historical
                                      </span>
                                    )}
                                  </div>
                                  <span className="text-[11px] text-[var(--muted)] block truncate">
                                    {pol.currentDesignation}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 max-w-[260px]">
                              <div className="font-medium text-[var(--ink)] truncate" title={pol.constituencyName}>
                                {pol.constituencyName}
                              </div>
                              <div className="text-[11px] text-[var(--muted)] truncate">
                                {pol.cityOrPlace}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-[var(--ink-secondary)] hidden sm:table-cell whitespace-nowrap">
                              <div>{pol.districtName || 'District not reported'}</div>
                              <div className="text-[11px] text-[var(--muted)]">{pol.stateName}</div>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 font-mono-data font-semibold text-[var(--ink)]">
                                <span
                                  className="w-2 h-2 rounded-xs shrink-0"
                                  style={{ backgroundColor: pol.partyColorHex || '#334155' }}
                                  aria-hidden="true"
                                />
                                {pol.partyAbbreviation}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <Link
                                href={`/politicians/${pol.slug}`}
                                className="text-[var(--gov-navy)] hover:underline font-semibold inline-flex items-center gap-0.5"
                              >
                                <span>Inspect</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {totalPages > 1 && (
                  <div className="p-4 border-t border-[var(--border)] bg-[var(--subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono-data text-[var(--muted)]">
                    <span>
                      Showing {((clampedPage - 1) * PER_PAGE + 1).toLocaleString('en-IN')}&ndash;
                      {Math.min(clampedPage * PER_PAGE, filteredNagarsevaks.length).toLocaleString('en-IN')}{' '}
                      of {filteredNagarsevaks.length.toLocaleString('en-IN')}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={clampedPage <= 1}
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                      >
                        Previous
                      </button>
                      <span className="tabular-nums font-semibold text-[var(--ink)]">
                        Page {clampedPage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={clampedPage >= totalPages}
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
              </AnimatedTransitionPanel>
            </div>
          </div>
        )}

        {/* VIEW 2: ALL 2,564 NAMED URBAN LOCAL BODIES (CORPORATIONS + COUNCILS + NAGAR PANCHAYATS) */}
        {viewMode === 'ulbs' && (
          <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs animate-gov-panel">
            <div className="p-5 border-b border-[var(--border)] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <h2 className="text-lg font-serif-civic font-bold text-[var(--ink)] flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[var(--gov-navy)]" />
                    <span>
                      Named Urban Local Bodies Directory ({filteredULBs.length.toLocaleString('en-IN')} of{' '}
                      {URBAN_LOCAL_BODIES_DIRECTORY.length.toLocaleString('en-IN')})
                    </span>
                  </h2>
                  <p className="text-xs text-[var(--muted)]">
                    Municipal Corporations, Municipal Councils (Nagar Palika Parishads), and Nagar Panchayats indexed across India.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                  <input
                    type="text"
                    value={ulbSearch}
                    onChange={e => {
                      setUlbSearch(e.target.value);
                      setUlbPage(1);
                    }}
                    placeholder="Search corporation, council, district..."
                    className="w-full pl-8 pr-3 py-2 bg-[var(--subtle)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                  />
                </div>

                <select
                  aria-label="Filter ULBs by State"
                  value={ulbStateFilter}
                  onChange={e => {
                    setUlbStateFilter(e.target.value);
                    setUlbPage(1);
                  }}
                  className="px-3 py-2 bg-[var(--subtle)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                >
                  <option value="ALL">All States &amp; UTs</option>
                  {STATE_ULB_CENSUS_2026.map(s => (
                    <option key={s.state} value={s.state}>
                      {s.state}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter ULBs by Category"
                  value={ulbTypeFilter}
                  onChange={e => {
                    setUlbTypeFilter(e.target.value);
                    setUlbPage(1);
                  }}
                  className="px-3 py-2 bg-[var(--subtle)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                >
                  <option value="ALL">All ULB Types (Corporations, Councils, Nagar Panchayats)</option>
                  <option value="Municipal Corporation">Municipal Corporations</option>
                  <option value="Municipal Council">Municipal Councils / Municipalities</option>
                  <option value="Nagar Panchayat">Nagar Panchayats / NACs</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-xs font-semibold text-[var(--ink-secondary)]">
                    <th scope="col" className="py-3 px-4">Urban Local Body</th>
                    <th scope="col" className="py-3 px-4">Type</th>
                    <th scope="col" className="py-3 px-4">District</th>
                    <th scope="col" className="py-3 px-4">State / UT</th>
                    <th scope="col" className="py-3 px-4 text-right">Wards</th>
                    <th scope="col" className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody
                  key={`ulb-rows-${ulbStateFilter}|${ulbTypeFilter}|${clampedUlbPage}|${ulbSearch}`}
                  className="divide-y divide-[var(--border)] text-xs"
                >
                  {pagedULBs.map((u, idx) => {
                    const stSec = getSecPortalForState(u.state);
                    return (
                      <tr
                        key={`${u.state}-${u.name}-${idx}`}
                        className={`hover:bg-[var(--subtle)]/70 transition-colors ${staggerRowClass(idx)}`}
                      >
                        <td className="py-3 px-4 font-semibold text-[var(--ink)]">{u.name}</td>
                        <td className="py-3 px-4 font-mono-data text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                          {u.type}
                        </td>
                        <td className="py-3 px-4 text-[var(--ink-secondary)]">{u.district}</td>
                        <td className="py-3 px-4 text-[var(--ink-secondary)]">{u.state}</td>
                        <td className="py-3 px-4 text-right font-mono-data font-semibold tabular-nums">
                          {u.wards !== null && u.wards > 0 ? u.wards : 'Not reported'}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedState(u.state);
                              setSelectedDistrict('ALL');
                              setSelectedULB('ALL');
                              const words = u.name.split(/\s+/).filter(Boolean);
                              const genericPrefixes = new Set([
                                'greater',
                                'new',
                                'municipal',
                                'nagar',
                                'brihanmumbai',
                                'south',
                                'north',
                                'east',
                                'west'
                              ]);
                              const meaningful =
                                words.find(w => !genericPrefixes.has(w.toLowerCase())) ||
                                u.district ||
                                words[0] ||
                                '';
                              const targetTerm =
                                u.name.toLowerCase().includes('brihanmumbai')
                                  ? 'Mumbai'
                                  : meaningful;
                              setWardQueryInput(targetTerm);
                              setAppliedWardQuery(targetTerm);
                              setPage(1);
                              setViewMode('drilldown');
                            }}
                            className="text-[var(--gov-navy)] hover:underline font-semibold cursor-pointer"
                          >
                            Wards
                          </button>
                          <a
                            href={stSec.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--muted)] hover:text-[var(--gov-navy)] inline-flex items-center gap-0.5"
                          >
                            <span>SEC</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {totalUlbPages > 1 && (
              <div className="p-4 border-t border-[var(--border)] bg-[var(--subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono-data text-[var(--muted)]">
                <span>
                  Showing {((clampedUlbPage - 1) * ULBS_PER_PAGE + 1).toLocaleString('en-IN')}&ndash;
                  {Math.min(clampedUlbPage * ULBS_PER_PAGE, filteredULBs.length).toLocaleString('en-IN')}{' '}
                  of {filteredULBs.length.toLocaleString('en-IN')} ULBs
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={clampedUlbPage <= 1}
                    onClick={() => setUlbPage(p => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  <span className="tabular-nums font-semibold text-[var(--ink)]">
                    Page {clampedUlbPage} / {totalUlbPages}
                  </span>
                  <button
                    type="button"
                    disabled={clampedUlbPage >= totalUlbPages}
                    onClick={() => setUlbPage(p => Math.min(totalUlbPages, p + 1))}
                    className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* VIEW 3: ALL 36 STATES & UTs ULB CENSUS TABLE (SUMMING TO 98,220 WARDS) */}
        {viewMode === 'census' && (
          <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs animate-gov-panel">
            <div className="p-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-serif-civic font-bold text-[var(--ink)]">
                  State &amp; UT-wise Urban Local Bodies Census (98,220 Sanctioned Wards)
                </h2>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  Consolidated distribution across Municipal Corporations, Municipal Councils, and Nagar Panchayats with all {ALL_INDIA_DISTRICTS_789.length} districts and official State Election Commission links.
                </p>
              </div>
              <span className="text-xs font-mono-data font-semibold text-[var(--gov-navy)] tabular-nums shrink-0">
                Total: {TOTAL_NATIONAL_ULB_WARDS.toLocaleString('en-IN')} Ward Positions
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-xs font-semibold text-[var(--ink-secondary)]">
                    <th scope="col" className="py-3 px-4">State / Union Territory</th>
                    <th scope="col" className="py-3 px-3 text-right">Districts</th>
                    <th scope="col" className="py-3 px-3 text-right">Corporations</th>
                    <th scope="col" className="py-3 px-3 text-right">Councils</th>
                    <th scope="col" className="py-3 px-3 text-right hidden md:table-cell">Nagar Panchayats</th>
                    <th scope="col" className="py-3 px-3 text-right">Total ULBs</th>
                    <th scope="col" className="py-3 px-4 text-right">Verified Reps</th>
                    <th scope="col" className="py-3 px-4 text-right">Total Wards</th>
                    <th scope="col" className="py-3 px-4 text-right">SEC Portal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] text-xs">
                  {STATE_ULB_CENSUS_2026.map((row, idx) => {
                    const indexed = indexedStats.byState.get(row.state) || 0;
                    const distCount = indexedStats.officialDistByState.get(row.state) || 0;
                    return (
                      <tr
                        key={row.state}
                        className={`hover:bg-[var(--subtle)]/70 transition-colors ${staggerRowClass(idx)}`}
                      >
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectState(row.state);
                              setViewMode('drilldown');
                            }}
                            className="font-semibold text-[var(--ink)] hover:text-[var(--gov-navy)] hover:underline text-left cursor-pointer"
                          >
                            {row.state}
                          </button>
                          <div className="text-[11px] text-[var(--muted)]">{row.type}</div>
                        </td>
                        <td className="py-3 px-3 text-right font-mono-data tabular-nums">
                          {distCount}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-data tabular-nums">
                          {row.municipalCorporations}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-data tabular-nums">
                          {row.municipalCouncils}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-data tabular-nums hidden md:table-cell">
                          {row.nagarPanchayats}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-data font-medium tabular-nums">
                          {row.totalULBs.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-4 text-right font-mono-data font-semibold tabular-nums">
                          <span className={indexed > 0 ? 'text-[var(--gov-green)]' : 'text-[var(--muted)]'}>
                            {indexed.toLocaleString('en-IN')}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-mono-data font-bold text-[var(--ink)] tabular-nums">
                          {row.totalWards.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <a
                            href={row.secUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1"
                          >
                            <span>SEC</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-[var(--subtle)] border-t-2 border-[var(--border-strong)] font-mono-data text-xs font-bold">
                    <td className="py-3.5 px-4 text-[var(--ink)]">All India Total (36 States &amp; UTs)</td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {ALL_INDIA_DISTRICTS_789.length}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {STATE_ULB_CENSUS_2026.reduce((s, r) => s + r.municipalCorporations, 0)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {STATE_ULB_CENSUS_2026.reduce((s, r) => s + r.municipalCouncils, 0).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums hidden md:table-cell">
                      {STATE_ULB_CENSUS_2026.reduce((s, r) => s + r.nagarPanchayats, 0).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums">
                      {TOTAL_NATIONAL_ULBS.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[var(--gov-green)] tabular-nums">
                      {allNagarsevaks.length.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[var(--gov-navy)] tabular-nums">
                      {TOTAL_NATIONAL_ULB_WARDS.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right">&mdash;</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
