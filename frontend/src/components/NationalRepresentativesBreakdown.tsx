'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Info, Search, Users, X } from 'lucide-react';
import {
  NATIONAL_REPRESENTATIVES_2026,
  RepresentativeTierLevel
} from '@/data/nationalRepresentativesData';
import {
  ALL_POLITICIANS,
  getCanonicalDistrictKey,
  getCategoryCounts,
  getPoliticiansByCategory,
  matchesDistrictFilter,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';
import { RepresentativeCategory } from '@/types/politician';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { AnimatedCounter } from '@/components/MotionPrimitives';

export type BreakdownViewTab = 'totals' | 'persons' | 'breakdown' | 'methodology';

interface NationalRepresentativesBreakdownProps {
  defaultTab?: BreakdownViewTab;
  compact?: boolean;
  id?: string;
}

const LOG_MAX = Math.log10(NATIONAL_REPRESENTATIVES_2026.grandTotal);

function getLogScaleWidth(positions: number): string {
  if (positions <= 0) return '2%';
  const ratio = Math.log10(positions) / LOG_MAX;
  return `${Math.max(12, Math.min(100, Math.round(ratio * 100)))}%`;
}

export function NationalRepresentativesBreakdown({
  defaultTab = 'totals',
  compact = false,
  id
}: NationalRepresentativesBreakdownProps) {
  const data = NATIONAL_REPRESENTATIVES_2026;
  const [activeTab, setActiveTab] = useState<BreakdownViewTab>(defaultTab);
  const [selectedTier, setSelectedTier] = useState<RepresentativeTierLevel | 'ALL'>('ALL');
  const [activePersonCategory, setActivePersonCategory] =
    useState<RepresentativeCategory>('LOK_SABHA_MP');
  const [personSearchInput, setPersonSearchInput] = useState('');
  const [appliedPersonSearch, setAppliedPersonSearch] = useState('');
  const [personStateFilter, setPersonStateFilter] = useState('ALL');
  const [personDistrictFilter, setPersonDistrictFilter] = useState('ALL');
  const [personPage, setPersonPage] = useState(1);
  const PERSONS_PER_PAGE = 18;

  const categoryCounts = useMemo(() => getCategoryCounts(), []);

  const visibleCategories =
    selectedTier === 'ALL'
      ? data.categories
      : data.categories.filter(item => item.tierLevel === selectedTier);

  const visibleBreakdown =
    selectedTier === 'ALL'
      ? data.breakdownByCategory
      : data.breakdownByCategory.filter(item => item.tierLevel === selectedTier);

  const selectedCategoryMeta =
    data.categories.find(c => c.categoryKey === activePersonCategory) || data.categories[0];

  const baseCategoryPersons = useMemo(
    () => getPoliticiansByCategory(activePersonCategory),
    [activePersonCategory]
  );

  const availableStatesForCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of baseCategoryPersons) {
      const st = p.stateName || 'India';
      map.set(st, (map.get(st) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [baseCategoryPersons]);

  const availableDistrictsForState = useMemo(() => {
    if (personStateFilter === 'ALL') return [];
    const byKey = new Map<string, { label: string; count: number }>();
    for (const p of baseCategoryPersons) {
      if ((p.stateName || '') !== personStateFilter) continue;
      const rawDt = (p.districtName || personStateFilter).replace(/\s+District$/i, '').trim();
      const key = getCanonicalDistrictKey(rawDt, personStateFilter) || rawDt.toLowerCase();
      const existing = byKey.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        byKey.set(key, { label: rawDt, count: 1 });
      }
    }
    return Array.from(byKey.values())
      .map(entry => [entry.label, entry.count] as [string, number])
      .sort((a, b) => b[1] - a[1]);
  }, [baseCategoryPersons, personStateFilter]);

  const categoryPersons = useMemo(() => {
    const tokens = tokenizeSearchQuery(appliedPersonSearch);
    return baseCategoryPersons.filter(p => {
      if (personStateFilter !== 'ALL' && (p.stateName || '') !== personStateFilter) return false;
      if (personDistrictFilter !== 'ALL' && !matchesDistrictFilter(p, personDistrictFilter)) {
        return false;
      }
      if (tokens.length === 0) return true;
      return matchesPoliticianSearch(p, tokens);
    });
  }, [baseCategoryPersons, personStateFilter, personDistrictFilter, appliedPersonSearch]);

  const handleOpenCategoryPersons = (categoryKey: RepresentativeCategory) => {
    setActivePersonCategory(categoryKey);
    setPersonSearchInput('');
    setAppliedPersonSearch('');
    setPersonStateFilter('ALL');
    setPersonDistrictFilter('ALL');
    setPersonPage(1);
    setActiveTab('persons');
  };

  const totalPersonPages = Math.max(1, Math.ceil(categoryPersons.length / PERSONS_PER_PAGE));
  const clampedPersonPage = Math.min(personPage, totalPersonPages);
  const pagedCategoryPersons = categoryPersons.slice(
    (clampedPersonPage - 1) * PERSONS_PER_PAGE,
    clampedPersonPage * PERSONS_PER_PAGE
  );

  return (
    <section
      id={id}
      aria-labelledby="national-representatives-heading"
      className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs"
    >
      {/* Top Institutional Accent Line */}
      <div className="h-1 w-full bg-[var(--gov-navy)]" aria-hidden="true" />

      <div className="p-5 sm:p-6 lg:p-7 space-y-5">
        {/* Editorial Header & Grand Total Anchor */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-[var(--border)]">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
              <span className="font-semibold text-[var(--gov-navy)]">
                Consolidated 2026 Electoral Census
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>
                {ALL_POLITICIANS.length.toLocaleString('en-IN')} Indexed Records (All 5,325 MPs, MLAs &amp; MLCs + Local Bodies)
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono-data">ECI / Sansad / MoHUA / MoPR</span>
            </div>

            <h2
              id="national-representatives-heading"
              className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)] tracking-tight text-balance"
            >
              {data.title}
            </h2>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {data.subtitle} spanning directly and indirectly elected seats across Parliament, State and UT legislatures, urban municipal bodies, and three-tier Panchayati Raj institutions, paired with verified serving representatives in every category.
            </p>
          </div>

          <div className="lg:text-right shrink-0 space-y-1">
            <span className="text-xs text-[var(--muted)] block">
              Indicative Combined Grand Total
            </span>
            <div className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--gov-navy)] tabular-nums tracking-tight">
              <AnimatedCounter value={data.grandTotal} suffix=" approx." />
            </div>
            <p className="text-xs font-mono-data text-[var(--muted)]">
              6 constitutional &amp; local tiers &middot; Indicative seat &amp; headcount sum
            </p>
          </div>
        </div>

        {/* 4-Column Democratic Tier Rollup Strip (Interactive Filter) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.tierRollups.map(tier => {
            const isSelected = selectedTier === tier.id;
            const handleTierCardClick = () => {
              const nextTier = selectedTier === tier.id ? 'ALL' : tier.id;
              setSelectedTier(nextTier);
              if (activeTab === 'persons' && nextTier !== 'ALL') {
                const mapTierToCat: Record<RepresentativeTierLevel, RepresentativeCategory> = {
                  UNION_PARLIAMENT: 'LOK_SABHA_MP',
                  STATE_LEGISLATURE: 'MLA',
                  URBAN_LOCAL_BODY: 'NAGARSEVAK',
                  RURAL_LOCAL_BODY: 'PANCHAYAT_REP'
                };
                setActivePersonCategory(mapTierToCat[nextTier]);
                setPersonStateFilter('ALL');
                setPersonDistrictFilter('ALL');
                setPersonPage(1);
              } else if (activeTab === 'methodology' && nextTier !== 'ALL') {
                setActiveTab('totals');
              }
            };
            return (
              <button
                key={tier.id}
                type="button"
                onClick={handleTierCardClick}
                aria-pressed={isSelected}
                className={`text-left p-4 rounded-lg border transition-linear-fast cursor-pointer space-y-1.5 ${
                  isSelected
                    ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)] shadow-sm'
                    : 'bg-[var(--subtle)] text-[var(--ink)] border-[var(--border)] hover:border-[var(--gov-navy)] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-medium truncate ${
                      isSelected ? 'text-white/85' : 'text-[var(--muted)]'
                    }`}
                  >
                    {tier.label}
                  </span>
                  {isSelected && (
                    <span className="text-[11px] font-mono-data shrink-0 underline">Clear</span>
                  )}
                </div>
                <div className="text-xl sm:text-2xl font-serif-civic font-bold tabular-nums">
                  {tier.formattedTotal}
                </div>
                <p
                  className={`text-xs leading-snug ${
                    isSelected ? 'text-white/80' : 'text-[var(--muted)]'
                  }`}
                >
                  {tier.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Segmented View Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Representative data views"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--subtle)] border border-[var(--border)] rounded-lg w-fit"
          >
            {[
              { id: 'totals' as const, label: 'Category-wise Totals (6)' },
              {
                id: 'persons' as const,
                label: `Verified Persons (${ALL_POLITICIANS.length.toLocaleString('en-IN')})`
              },
              { id: 'breakdown' as const, label: 'Breakdown by Category (5)' },
              { id: 'methodology' as const, label: 'Notes & Exclusions' }
            ].map(tab => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-linear-fast whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--card)]/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono-data text-[var(--muted)]">
            {selectedTier !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedTier('ALL')}
                className="text-[var(--gov-navy)] font-semibold hover:underline cursor-pointer whitespace-nowrap"
              >
                Show all 6 categories
              </button>
            )}
            <span className="hidden sm:inline">Indian numbering format (Lakhs / Crores)</span>
          </div>
        </div>

        {/* TAB 1: CATEGORY-WISE TOTALS TABLE */}
        {activeTab === 'totals' && (
          <div
            key="totals-panel"
            className="overflow-x-auto border border-[var(--border)] rounded-lg animate-gov-panel"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-xs font-semibold text-[var(--ink-secondary)]">
                  <th scope="col" className="py-3.5 px-4 w-12">
                    No.
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    Category
                  </th>
                  <th scope="col" className="py-3.5 px-4 hidden md:table-cell">
                    Counting Basis
                  </th>
                  <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                    Verified Persons
                  </th>
                  <th scope="col" className="py-3.5 px-4 hidden xl:table-cell w-40">
                    Relative Scale
                  </th>
                  <th scope="col" className="py-3.5 px-4 text-right whitespace-nowrap">
                    Total Positions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-sm">
                {visibleCategories.map(row => {
                  const verifiedCount = categoryCounts[row.categoryKey] || 0;
                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-[var(--subtle)]/70 transition-colors align-top"
                    >
                      <td className="py-3 px-4 font-mono-data text-xs text-[var(--muted)] tabular-nums">
                        {row.rank}
                      </td>
                      <td className="py-3 px-4 space-y-1">
                        <div className="font-serif-civic font-bold text-[var(--ink)]">
                          {row.category}
                        </div>
                        <div className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                          {row.includedPositions}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)] pt-0.5">
                          <span>{row.tierLabel}</span>
                          <span aria-hidden="true">&middot;</span>
                          <a
                            href={row.officialPortalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1"
                          >
                            <span>{row.officialPortalLabel}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-[var(--ink-secondary)] hidden md:table-cell">
                        {row.countingBasis}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="text-xs font-mono-data font-semibold text-[var(--ink)] tabular-nums">
                            {verifiedCount.toLocaleString('en-IN')} / {row.formattedPositions}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => handleOpenCategoryPersons(row.categoryKey)}
                              className="text-[var(--gov-navy)] font-semibold hover:underline cursor-pointer"
                            >
                              View persons
                            </button>
                            <span aria-hidden="true" className="text-[var(--muted)]">
                              &middot;
                            </span>
                            {row.categoryKey === 'NAGARSEVAK' ? (
                              <Link
                                href="/urban-local-bodies"
                                className="text-[var(--gov-green)] font-semibold hover:underline inline-flex items-center gap-0.5"
                              >
                                <span>District Explorer</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <Link
                                href={row.exploreHref}
                                className="text-[var(--muted)] hover:text-[var(--ink)] inline-flex items-center gap-0.5"
                              >
                                <span>Directory</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 hidden xl:table-cell">
                        <div className="space-y-1.5 pt-1">
                          <div className="w-full h-1.5 bg-[var(--subtle)] rounded-full overflow-hidden border border-[var(--border)]">
                            <div
                              className={`h-full rounded-full animate-gov-bar ${
                                row.tierLevel === 'RURAL_LOCAL_BODY'
                                  ? 'bg-[var(--gov-green)]'
                                  : row.tierLevel === 'URBAN_LOCAL_BODY'
                                    ? 'bg-[var(--gov-saffron)]'
                                    : 'bg-[var(--gov-navy)]'
                              }`}
                              style={{ width: getLogScaleWidth(row.totalPositions) }}
                            />
                          </div>
                          <span className="text-[11px] font-mono-data text-[var(--muted)] tabular-nums block">
                            {row.shareOfGrandTotalPercent < 0.05
                              ? `${row.shareOfGrandTotalPercent.toFixed(3)}%`
                              : `${row.shareOfGrandTotalPercent}%`}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right font-mono-data font-semibold text-[var(--ink)] tabular-nums whitespace-nowrap">
                        {row.formattedPositions}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[var(--subtle)] border-t-2 border-[var(--border-strong)]">
                  <td className="py-4 px-4 font-mono-data text-xs text-[var(--muted)]">&mdash;</td>
                  <td colSpan={4} className="py-4 px-4">
                    <div className="font-serif-civic font-bold text-base text-[var(--ink)]">
                      Grand Total
                    </div>
                    <p className="text-xs text-[var(--muted)] mt-0.5">
                      Indicative combined total across all 6 categories ({ALL_POLITICIANS.length.toLocaleString('en-IN')} verified records indexed — including 100% of all 5,325 Parliament &amp; State Legislature seats)
                    </p>
                  </td>
                  <td className="py-4 px-4 text-right font-mono-data font-bold text-base sm:text-lg text-[var(--gov-navy)] tabular-nums whitespace-nowrap">
                    {data.formattedGrandTotal}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {/* TAB 2: VERIFIED PERSONS BY CATEGORY */}
        {activeTab === 'persons' && (
          <div key={`persons-${activePersonCategory}`} className="space-y-5 animate-gov-panel">
            {/* 6-Category Selector Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {data.categories.map(cat => {
                const count = categoryCounts[cat.categoryKey] || 0;
                const isActive = activePersonCategory === cat.categoryKey;
                return (
                  <button
                    key={cat.categoryKey}
                    type="button"
                    onClick={() => {
                      setActivePersonCategory(cat.categoryKey);
                      setPersonStateFilter('ALL');
                      setPersonDistrictFilter('ALL');
                      setPersonPage(1);
                    }}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-linear-fast cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-[var(--gov-navy)] text-white border-[var(--gov-navy)] font-semibold shadow-2xs'
                        : 'bg-[var(--subtle)] text-[var(--ink-secondary)] border-[var(--border)] hover:border-[var(--gov-navy)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {cat.shortLabel} ({count.toLocaleString('en-IN')})
                  </button>
                );
              })}
            </div>

            {/* Active Category Context + State/District/Search Bar */}
            <div className="space-y-3 p-4 bg-[var(--subtle)] border border-[var(--border)] rounded-lg">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[var(--ink)]">
                      {selectedCategoryMeta.category}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      &middot;
                    </span>
                    <span className="font-mono-data text-[var(--gov-navy)] font-semibold tabular-nums">
                      {(categoryCounts[activePersonCategory] || 0).toLocaleString('en-IN')} indexed of{' '}
                      {selectedCategoryMeta.formattedPositions} positions
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">
                    Primary official directory:{' '}
                    <a
                      href={selectedCategoryMeta.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      <span>{selectedCategoryMeta.officialPortalLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activePersonCategory === 'NAGARSEVAK' && (
                    <Link
                      href="/urban-local-bodies"
                      className="px-3.5 py-2 bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] text-white rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>District-by-District ULB Explorer</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <Link
                    href={selectedCategoryMeta.exploreHref}
                    className="px-3.5 py-2 bg-[var(--card)] hover:bg-[var(--gov-navy-soft)] border border-[var(--border)] hover:border-[var(--gov-navy)] rounded-md text-xs font-medium text-[var(--ink)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Users className="w-3.5 h-3.5 text-[var(--gov-navy)]" />
                    <span>Full Directory</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <select
                  aria-label="Filter by State or UT"
                  value={personStateFilter}
                  onChange={e => {
                    setPersonStateFilter(e.target.value);
                    setPersonDistrictFilter('ALL');
                    setPersonPage(1);
                  }}
                  className="px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                >
                  <option value="ALL">
                    All States &amp; UTs ({availableStatesForCategory.length})
                  </option>
                  {availableStatesForCategory.map(([st, cnt]) => (
                    <option key={st} value={st}>
                      {st} ({cnt.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by District"
                  value={personDistrictFilter}
                  disabled={personStateFilter === 'ALL'}
                  onChange={e => {
                    setPersonDistrictFilter(e.target.value);
                    setPersonPage(1);
                  }}
                  className="px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] disabled:opacity-50 focus:outline-hidden focus:border-[var(--gov-navy)]"
                >
                  <option value="ALL">
                    {personStateFilter === 'ALL'
                      ? 'Select a State to filter Districts'
                      : `All Districts in ${personStateFilter} (${availableDistrictsForState.length})`}
                  </option>
                  {availableDistrictsForState.map(([dt, cnt]) => (
                    <option key={dt} value={dt}>
                      {dt} ({cnt.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>

                <form
                  onSubmit={e => {
                    e.preventDefault();
                    const trimmed = personSearchInput.trim();
                    setPersonSearchInput(trimmed);
                    setAppliedPersonSearch(trimmed);
                    setPersonPage(1);
                  }}
                  className="flex items-stretch gap-1.5"
                >
                  <div className="relative flex-1 min-w-0">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                    <input
                      type="text"
                      value={personSearchInput}
                      onChange={e => {
                        const val = e.target.value;
                        setPersonSearchInput(val);
                        if (val.trim() === '' && appliedPersonSearch !== '') {
                          setAppliedPersonSearch('');
                          setPersonPage(1);
                        }
                      }}
                      placeholder="Filter by name, ward, ULB, seat..."
                      className="w-full pl-9 pr-8 py-2 bg-[var(--card)] border border-[var(--border)] rounded-md text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--gov-navy)]"
                    />
                    {personSearchInput && (
                      <button
                        type="button"
                        onClick={() => {
                          setPersonSearchInput('');
                          setAppliedPersonSearch('');
                          setPersonPage(1);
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
                    aria-label="Search representatives"
                    className="px-3 py-2 rounded-md bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-linear-fast"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Search</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Verified Persons Cards (Paginated) */}
            {pagedCategoryPersons.length === 0 ? (
              <div className="p-8 text-center border border-[var(--border)] rounded-lg text-sm text-[var(--muted)]">
                No verified representatives in this category match &ldquo;{appliedPersonSearch || personSearchInput}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pagedCategoryPersons.map(person => (
                  <div
                    key={person.slug}
                    className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg flex flex-col justify-between gap-3 gov-card-hover"
                  >
                    <div className="flex items-start gap-3">
                      <PoliticianAvatar
                        slug={person.slug}
                        fullName={person.fullName}
                        imageUrl={person.photoUrl}
                        partyColorHex={person.partyColorHex}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <Link
                          href={`/politicians/${person.slug}`}
                          className="font-serif-civic font-bold text-sm text-[var(--ink)] hover:text-[var(--gov-navy)] block truncate transition-colors"
                        >
                          {person.fullName}
                        </Link>
                        <div className="text-xs font-mono-data text-[var(--muted)] truncate">
                          {person.partyAbbreviation} &middot; {person.stateName || 'India'}
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 leading-snug pt-0.5">
                          {person.currentDesignation}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                      <span
                        className="text-[var(--muted)] font-mono-data truncate"
                        title={person.constituencyName}
                      >
                        {person.constituencyName}
                      </span>
                      <Link
                        href={`/politicians/${person.slug}`}
                        className="text-[var(--gov-navy)] hover:underline font-semibold inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
                      >
                        <span>Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {totalPersonPages > 1 && (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-data text-[var(--muted)]">
                <span>
                  Showing {((clampedPersonPage - 1) * PERSONS_PER_PAGE + 1).toLocaleString('en-IN')}
                  &ndash;
                  {Math.min(
                    clampedPersonPage * PERSONS_PER_PAGE,
                    categoryPersons.length
                  ).toLocaleString('en-IN')}{' '}
                  of {categoryPersons.length.toLocaleString('en-IN')} records
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={clampedPersonPage <= 1}
                    onClick={() => setPersonPage(p => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  <span className="tabular-nums text-[var(--ink)] font-semibold">
                    Page {clampedPersonPage} / {totalPersonPages}
                  </span>
                  <button
                    type="button"
                    disabled={clampedPersonPage >= totalPersonPages}
                    onClick={() => setPersonPage(p => Math.min(totalPersonPages, p + 1))}
                    className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gov-navy)] disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: BREAKDOWN BY CATEGORY TABLE */}
        {activeTab === 'breakdown' && (
          <div
            key="breakdown-panel"
            className="overflow-x-auto border border-[var(--border)] rounded-lg animate-gov-panel"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-xs font-semibold text-[var(--ink-secondary)]">
                  <th scope="col" className="py-3.5 px-4 w-48">
                    Category
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    Included Positions
                  </th>
                  <th scope="col" className="py-3.5 px-4 hidden md:table-cell">
                    Basis / Scope
                  </th>
                  <th scope="col" className="py-3.5 px-4 text-right whitespace-nowrap">
                    Combined Positions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-sm">
                {visibleBreakdown.map(item => (
                  <tr key={item.id} className="hover:bg-[var(--subtle)]/70 transition-colors">
                    <td className="py-4 px-4 font-serif-civic font-bold text-[var(--ink)]">
                      {item.category}
                    </td>
                    <td className="py-4 px-4 text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {item.includedPositions}
                    </td>
                    <td className="py-4 px-4 text-xs font-mono-data text-[var(--muted)] hidden md:table-cell">
                      {item.countingBasis}
                    </td>
                    <td className="py-4 px-4 text-right font-mono-data font-semibold text-[var(--ink)] tabular-nums whitespace-nowrap">
                      {item.formattedCombined}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[var(--subtle)] border-t-2 border-[var(--border-strong)]">
                  <td colSpan={3} className="py-4 px-4 font-serif-civic font-bold text-[var(--ink)]">
                    Combined Indicative Total (All 5 Groupings)
                  </td>
                  <td className="py-4 px-4 text-right font-mono-data font-bold text-base text-[var(--gov-navy)] tabular-nums whitespace-nowrap">
                    {data.formattedGrandTotal}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {/* TAB 4: FULL METHODOLOGY & EXCLUSIONS */}
        {activeTab === 'methodology' && (
          <div
            key="methodology-panel"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-gov-panel"
          >
            <div className="p-6 bg-[var(--subtle)] border border-[var(--border)] rounded-lg space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                  {data.importantNotice.headline}
                </h3>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {data.importantNotice.summary}
                </p>
              </div>

              <dl className="divide-y divide-[var(--border)] text-xs space-y-3">
                {data.importantNotice.caveats.map(caveat => (
                  <div key={caveat.category} className="pt-3 first:pt-0 space-y-1">
                    <dt className="font-semibold text-[var(--ink)]">
                      {caveat.category}{' '}
                      <span className="font-normal font-mono-data text-[var(--muted)]">
                        &middot; {caveat.basis}
                      </span>
                    </dt>
                    <dd className="text-[var(--ink-secondary)] leading-relaxed">{caveat.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-6 bg-[var(--subtle)] border border-[var(--border)] rounded-lg space-y-4">
              <div className="space-y-1">
                <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                  {data.notSeparatelyAdded.headline}
                </h3>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {data.notSeparatelyAdded.explanation}
                </p>
              </div>

              <dl className="divide-y divide-[var(--border)] text-xs space-y-3">
                {data.notSeparatelyAdded.offices.map(item => (
                  <div key={item.office} className="pt-3 first:pt-0 space-y-0.5">
                    <dt className="font-semibold text-[var(--ink)]">{item.office}</dt>
                    <dd className="text-[var(--muted)] leading-relaxed">{item.reason}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}

        {/* Always-Visible Important Caveat & Exclusions Summary (Clean Hairline Separation) */}
        {activeTab !== 'methodology' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-[var(--border)] text-xs">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                <Info className="w-3.5 h-3.5 text-[var(--gov-navy)] shrink-0" />
                <span>Important Methodological Note</span>
              </div>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                The Panchayat figure is an approximate reported headcount. The urban figure is a ward-position count, not a verified count of serving councillors. MLCs are sanctioned seats. Therefore,{' '}
                <strong className="text-[var(--ink)] font-mono-data tabular-nums">25,07,545</strong>{' '}
                is an indicative combined figure, not an exact count of currently serving individual leaders.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-[var(--ink)]">
                Not Separately Added (Avoiding Double Counting)
              </div>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                <strong className="text-[var(--ink)]">
                  Mayors, Deputy Mayors, Ministers, Chief Ministers, Prime Minister, Panchayat Presidents
                </strong>{' '}
                and other office-bearers are excluded from separate summation because these are additional offices held by people who may already be counted above.
              </p>
            </div>
          </div>
        )}

        {/* Authoritative Sources Footer */}
        {!compact && (
          <div className="pt-5 border-t border-[var(--border)] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-[var(--ink)]">Primary Sources:</span>
              {data.sources.map((src, idx) => (
                <React.Fragment key={src.shortName}>
                  {idx > 0 && <span aria-hidden="true">&middot;</span>}
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{src.name}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </React.Fragment>
              ))}
            </div>

            <Link
              href="/methodology"
              className="text-[var(--gov-navy)] font-semibold hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Data Integrity Rules</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
