'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { GamificationTracker } from '@/components/GamificationTracker';
import { ALL_POLITICIANS, ALL_STATES_UTS, getAllIndiaStats } from '@/data/allIndiaRegistry';
import { GovernanceTier } from '@/types/politician';
import {
  Search,
  Table as TableIcon,
  LayoutGrid,
  ArrowUpRight,
  CheckCircle2,
  MapPin
} from 'lucide-react';

function PoliticiansDirectoryInner() {
  const searchParams = useSearchParams();
  const stats = useMemo(() => getAllIndiaStats(), []);

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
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

  useEffect(() => {
    const st = searchParams.get('state');
    const dist = searchParams.get('district');
    const pt = searchParams.get('party');
    const q = searchParams.get('q');
    if (st) setSelectedState(st);
    if (dist) setSelectedDistrict(dist);
    if (pt) setSelectedParty(pt);
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const partiesList = useMemo(() => {
    const set = new Set(ALL_POLITICIANS.map(p => p.partyAbbreviation));
    return Array.from(set).sort();
  }, []);

  const statesList = useMemo(() => {
    return ALL_STATES_UTS.map(s => s.name).sort();
  }, []);

  const districtsForSelectedState = useMemo(() => {
    if (selectedState === 'ALL') {
      const set = new Set(ALL_POLITICIANS.map(p => p.districtName).filter(Boolean) as string[]);
      return Array.from(set).sort();
    }
    const stateObj = ALL_STATES_UTS.find(s => s.name.toLowerCase() === selectedState.toLowerCase());
    const fromState = stateObj ? stateObj.districts.map(d => d.name) : [];
    const fromPols = ALL_POLITICIANS.filter(
      p => (p.stateName || '').toLowerCase() === selectedState.toLowerCase()
    )
      .map(p => p.districtName)
      .filter(Boolean) as string[];
    return Array.from(new Set([...fromState, ...fromPols])).sort();
  }, [selectedState]);

  const filteredCandidates = useMemo(() => {
    return ALL_POLITICIANS.filter(p => {
      if (selectedTier !== 'ALL' && p.governanceTier !== selectedTier) return false;
      if (selectedParty !== 'ALL' && p.partyAbbreviation !== selectedParty) return false;
      if (
        selectedState !== 'ALL' &&
        (p.stateName || '').toLowerCase() !== selectedState.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedDistrict !== 'ALL' &&
        (p.districtName || '').toLowerCase() !== selectedDistrict.toLowerCase()
      ) {
        return false;
      }
      if (selectedChamber !== 'ALL' && p.constituencyType !== selectedChamber) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          p.fullName.toLowerCase().includes(q) ||
          p.vernacularName.toLowerCase().includes(q) ||
          p.constituencyName.toLowerCase().includes(q) ||
          p.partyName.toLowerCase().includes(q) ||
          p.partyAbbreviation.toLowerCase().includes(q) ||
          p.currentDesignation.toLowerCase().includes(q) ||
          (p.stateName || '').toLowerCase().includes(q) ||
          (p.districtName || '').toLowerCase().includes(q) ||
          (p.cityOrPlace || '').toLowerCase().includes(q) ||
          (p.keyAreas || []).some(a => a.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'name') return a.fullName.localeCompare(b.fullName);
      if (sortBy === 'assets_desc') {
        return (b.finances.totalAssets.value || 0) - (a.finances.totalAssets.value || 0);
      }
      if (sortBy === 'attendance_desc') {
        return (
          (b.legislative?.attendancePercentage?.value || 0) -
          (a.legislative?.attendancePercentage?.value || 0)
        );
      }
      if (sortBy === 'cases_asc') {
        return (a.legal.totalCases.value || 0) - (b.legal.totalCases.value || 0);
      }
      return 0;
    });
  }, [
    selectedTier,
    selectedParty,
    selectedState,
    selectedDistrict,
    selectedChamber,
    searchQuery,
    sortBy
  ]);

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
    selectedParty !== 'ALL' ||
    selectedState !== 'ALL' ||
    selectedDistrict !== 'ALL' ||
    selectedChamber !== 'ALL' ||
    Boolean(searchQuery);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        <Breadcrumbs items={[{ label: 'All-India Leaders Directory' }]} />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                All-India Civil Registry · {stats.totalStates} States &amp; {stats.totalUTs} Union Territories
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Verified Representatives Directory
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Audited ECI Form 26 profiles across Union Ministers, Chief Ministers, Lok Sabha &amp; Rajya Sabha MPs, and State MLAs across every Indian State and Union Territory.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mr-1">
              Display:
            </span>
            <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--card)] p-0.5">
              <button
                onClick={() => setViewMode('table')}
                aria-label="High-Density Table View"
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono-data rounded transition-linear-fast cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Card Grid View"
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono-data rounded transition-linear-fast cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold shadow-xs'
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

        {/* Multi-Dimensional Filter Suite */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          {/* Row 1: Dynamic Tier Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[var(--border)]">
            <span className="text-[11px] font-mono-data uppercase text-[var(--muted)] mr-2">
              Governance Tier:
            </span>
            {[
              { id: 'ALL', label: `All Tiers (${stats.totalPoliticians})` },
              { id: 'TIER_1_NATIONAL', label: `Tier 1: Union & National (${stats.tier1Count})` },
              {
                id: 'TIER_2_STATE_REGIONAL',
                label: `Tier 2: CMs, State & MPs (${stats.tier2Count})`
              },
              {
                id: 'TIER_3_LOCAL_GRASSROOTS',
                label: `Tier 3: MLAs & Local (${
                  ALL_POLITICIANS.filter(
                    p =>
                      p.governanceTier === 'TIER_3_LOCAL_GRASSROOTS' ||
                      p.governanceTier === 'TIER_3_LOCAL_CIVIC'
                  ).length
                })`
              }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTier(t.id)}
                className={`px-3 py-1.5 rounded text-xs font-mono-data transition-linear-fast cursor-pointer ${
                  selectedTier === t.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold shadow-xs'
                    : 'bg-[var(--subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--border)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Row 2: Search + Cascading State -> District + Party + Chamber + Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs font-mono-data">
            <div className="relative sm:col-span-2">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Search name, state, district, city, place, seat..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-12 py-2 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--border-active)]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  Clear
                </button>
              )}
            </div>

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
                {selectedState === 'ALL' ? 'All Districts' : `All Districts in ${selectedState}`}
              </option>
              {districtsForSelectedState.map(d => (
                <option key={d} value={d}>
                  {d}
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
              <option value="ALL">All Chambers</option>
              <option value="Lok Sabha">Lok Sabha (MP)</option>
              <option value="Rajya Sabha">Rajya Sabha (MP)</option>
              <option value="Vidhan Sabha">Vidhan Sabha (MLA)</option>
            </select>
          </div>

          {/* Filter Status & Sort Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
            <div className="flex items-center gap-3">
              <span>
                Showing <strong className="text-[var(--ink)]">{filteredCandidates.length}</strong>{' '}
                of {ALL_POLITICIANS.length} verified records
              </span>
              {hasActiveFilters && (
                <button
                  onClick={() => {
                    setSelectedTier('ALL');
                    setSelectedParty('ALL');
                    setSelectedState('ALL');
                    setSelectedDistrict('ALL');
                    setSelectedChamber('ALL');
                    setSearchQuery('');
                    setSortBy('name');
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
                  {filteredCandidates.length > 0 ? (
                    filteredCandidates.map(politician => {
                      const totalAssetsClean = politician.finances.totalAssets.formattedDisplay
                        .split('(')[0]
                        .trim();
                      const casesClean = politician.legal.totalCases.formattedDisplay
                        .split('(')[0]
                        .trim();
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
                            <span className="font-bold text-[var(--ink)] tabular-nums text-sm">
                              {totalAssetsClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)]">
                              Liab: {politician.finances.totalLiabilitiesSelf.formattedDisplay.split('(')[0]}
                            </div>
                          </td>

                          <td className="py-3 px-3 text-center">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold tabular-nums ${
                                politician.legal.totalCases.state === 'DECLARED_ZERO'
                                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                              }`}
                            >
                              {casesClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)] mt-0.5">
                              {politician.legal.convictions.value} conv.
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
                      <td colSpan={8} className="py-12 text-center text-xs text-[var(--muted)]">
                        No representatives found matching your filters. Try clearing one filter or searching another state/district.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* VIEW 2: CARD GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCandidates.map(politician => (
              <article
                key={politician.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-linear-fast shadow-xs"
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
