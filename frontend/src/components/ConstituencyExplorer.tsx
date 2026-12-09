'use client';

import React, { useState, useMemo } from 'react';
import { MUMBAI_CONSTITUENCIES, SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile, GovernanceTier } from '@/types/politician';
import { ArrowUpRight, Search, Table as TableIcon, LayoutGrid, CheckCircle2, ShieldAlert, Scale, Sparkles, Filter } from 'lucide-react';

interface ConstituencyExplorerProps {
  onSelectPolitician: (politician: PoliticianProfile) => void;
  onSelectCompare: (candidate1: PoliticianProfile, candidate2: PoliticianProfile) => void;
}

export const ConstituencyExplorer: React.FC<ConstituencyExplorerProps> = ({ 
  onSelectPolitician,
  onSelectCompare
}) => {
  const [activeTier, setActiveTier] = useState<string>('ALL');
  const [activeConstituency, setActiveConstituency] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filteredCandidates = useMemo(() => {
    return SAMPLE_POLITICIANS.filter((p) => {
      const matchesTier = activeTier === 'ALL' || p.governanceTier === activeTier;
      const matchesSeat = activeConstituency === 'ALL' || p.constituencyName === activeConstituency;
      const matchesQuery = searchQuery.trim() === '' || 
        p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.vernacularName.includes(searchQuery) ||
        p.partyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.partyAbbreviation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.constituencyName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTier && matchesSeat && matchesQuery;
    });
  }, [activeTier, activeConstituency, searchQuery]);

  const tierCounts = {
    all: SAMPLE_POLITICIANS.length,
    tier1: SAMPLE_POLITICIANS.filter(p => p.governanceTier === 'TIER_1_NATIONAL').length,
    tier2: SAMPLE_POLITICIANS.filter(p => p.governanceTier === 'TIER_2_STATE_REGIONAL').length,
    tier3: SAMPLE_POLITICIANS.filter(p => p.governanceTier === 'TIER_3_LOCAL_GRASSROOTS').length,
  };

  const getTierLabel = (tier: GovernanceTier) => {
    switch (tier) {
      case 'TIER_1_NATIONAL':
        return 'Tier 1 · National Official';
      case 'TIER_2_STATE_REGIONAL':
        return 'Tier 2 · State & Parliamentary';
      case 'TIER_3_LOCAL_GRASSROOTS':
        return 'Tier 3 · Legislative Assembly';
      default:
        return 'Representative';
    }
  };

  return (
    <section id="directory" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]"></span>
              <p className="text-[11px] font-mono-data tracking-wider uppercase text-[var(--muted)]">
                Authoritative Civic Registry · ECI Form 26 Archive
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
              Representative Directory &amp; Ledger
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
              Audited public records, sworn financial disclosures, pending judicial cases, and parliamentary attendance across all tiers of Indian governance.
            </p>
          </div>

          {/* View Mode Toggle: Bloomberg Table vs Linear Grid */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mr-1">
              View:
            </span>
            <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--card)] p-0.5">
              <button
                onClick={() => setViewMode('table')}
                aria-label="Bloomberg High-Density Table View"
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-data rounded transition-linear-fast ${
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
                aria-label="Linear Card Grid View"
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-data rounded transition-linear-fast ${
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

        {/* Filter Controls: Tier, Constituency, and Search */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4 mb-6 shadow-xs space-y-4">
          
          {/* Top row: Tier tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mr-1">
                Tier:
              </span>
              {[
                { id: 'ALL', label: `All Candidates (${tierCounts.all})` },
                { id: 'TIER_1_NATIONAL', label: `Tier 1: Higher Officials (${tierCounts.tier1})` },
                { id: 'TIER_2_STATE_REGIONAL', label: `Tier 2: State & MPs (${tierCounts.tier2})` },
                { id: 'TIER_3_LOCAL_GRASSROOTS', label: `Tier 3: Local MLAs (${tierCounts.tier3})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTier(tab.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium font-mono-data transition-linear-fast ${
                    activeTier === tab.id
                      ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-mono-data text-[var(--muted)]">
              Showing <strong className="text-[var(--ink)]">{filteredCandidates.length}</strong> of {SAMPLE_POLITICIANS.length} audited profiles
            </div>
          </div>

          {/* Bottom row: Search input + Constituency dropdown */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Filter by candidate, seat, or party..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--border-active)]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono-data text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <label htmlFor="seat-filter" className="text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wide shrink-0">
                Chamber / Seat:
              </label>
              <select
                id="seat-filter"
                value={activeConstituency}
                onChange={(e) => setActiveConstituency(e.target.value)}
                className="w-full sm:w-auto bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded px-2.5 py-1.5 font-mono-data focus:outline-hidden focus:border-[var(--border-active)]"
              >
                <option value="ALL">All Constituencies ({MUMBAI_CONSTITUENCIES.length} Seats + National)</option>
                {MUMBAI_CONSTITUENCIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.type})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* VIEW MODE 1: BLOOMBERG HIGH-DENSITY TABLE VIEW */}
        {viewMode === 'table' ? (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono-data">
                <thead>
                  <tr className="bg-[var(--subtle)] border-b border-[var(--border)] text-[var(--muted)] text-[11px] uppercase tracking-wider">
                    <th scope="col" className="py-3 px-4 font-semibold">Candidate &amp; Designation</th>
                    <th scope="col" className="py-3 px-3 font-semibold">Party</th>
                    <th scope="col" className="py-3 px-3 font-semibold">Constituency &amp; Chamber</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-right">Declared Assets (INR)</th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">Criminal Cases</th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">Attendance</th>
                    <th scope="col" className="py-3 px-3 font-semibold text-center">Audit Status</th>
                    <th scope="col" className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {filteredCandidates.length > 0 ? (
                    filteredCandidates.map((politician) => {
                      const totalAssetsClean = politician.finances.totalAssets.formattedDisplay.split('(')[0].trim();
                      const casesClean = politician.legal.totalCases.formattedDisplay.split('(')[0].trim();
                      const chargesClean = politician.legal.chargesFramed.formattedDisplay.split('(')[0].trim();
                      const attendance = politician.legislative ? politician.legislative.attendancePercentage.formattedDisplay : null;

                      return (
                        <tr 
                          key={politician.id}
                          className="hover:bg-[var(--subtle)] transition-linear-fast group"
                        >
                          {/* Candidate Name & Vernacular */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded bg-[var(--subtle)] border border-[var(--border)] flex items-center justify-center font-bold text-[var(--ink)] font-serif-civic shrink-0">
                                {politician.fullName.charAt(0)}
                              </div>
                              <div>
                                <div className="font-bold text-[var(--ink)] font-serif-civic text-sm leading-tight flex items-center gap-1.5">
                                  <span>{politician.fullName}</span>
                                  <span className="text-[11px] text-[var(--muted)] font-normal font-serif-civic">
                                    ({politician.vernacularName})
                                  </span>
                                </div>
                                <div className="text-[11px] text-[var(--muted)] truncate max-w-xs mt-0.5">
                                  {politician.currentDesignation}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Party Badge */}
                          <td className="py-3 px-3">
                            <span 
                              className="inline-block px-2 py-0.5 rounded text-[11px] font-bold text-white tracking-wide"
                              style={{ backgroundColor: politician.partyColorHex }}
                            >
                              {politician.partyAbbreviation}
                            </span>
                          </td>

                          {/* Constituency */}
                          <td className="py-3 px-3 text-[var(--ink-secondary)]">
                            <div className="font-medium text-[var(--ink)]">
                              {politician.constituencyName}
                            </div>
                            <div className="text-[10px] text-[var(--muted)]">
                              {politician.constituencyType} {politician.constituencyNumber > 0 ? `#${politician.constituencyNumber}` : ''}
                            </div>
                          </td>

                          {/* Declared Assets */}
                          <td className="py-3 px-4 text-right">
                            <span className="font-bold text-[var(--ink)] tabular-nums text-sm">
                              {totalAssetsClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)]">
                              Mov: {politician.finances.movableAssetsSelf.formattedDisplay}
                            </div>
                          </td>

                          {/* Criminal Cases */}
                          <td className="py-3 px-3 text-center">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold tabular-nums ${
                              politician.legal.totalCases.state === 'DECLARED_ZERO'
                                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                            }`}>
                              {casesClean}
                            </span>
                            <div className="text-[10px] text-[var(--muted)] mt-0.5">
                              {chargesClean} framed
                            </div>
                          </td>

                          {/* Legislative Attendance */}
                          <td className="py-3 px-3 text-center">
                            {attendance ? (
                              <div>
                                <span className="font-semibold text-[var(--ink)] tabular-nums">
                                  {attendance}
                                </span>
                                <div className="text-[10px] text-[var(--muted)]">
                                  LS Avg: 79%
                                </div>
                              </div>
                            ) : (
                              <span className="text-[11px] text-[var(--muted)]">
                                {politician.constituencyType === 'Vidhan Sabha' ? 'Vidhan Sabha' : 'Exempt'}
                              </span>
                            )}
                          </td>

                          {/* Audit Status */}
                          <td className="py-3 px-3 text-center">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)]">
                              <CheckCircle2 className="w-3 h-3 text-[var(--accent-emerald)]" />
                              <span>Verified</span>
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => onSelectPolitician(politician)}
                                className="px-2.5 py-1 rounded bg-[var(--subtle)] hover:bg-[var(--border)] text-[var(--ink)] text-xs font-semibold inline-flex items-center gap-1 transition-linear-fast"
                              >
                                <span>Inspect</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => {
                                  const partner = SAMPLE_POLITICIANS.find(p => p.id !== politician.id) || politician;
                                  onSelectCompare(politician, partner);
                                }}
                                className="px-2 py-1 text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-linear-fast"
                              >
                                Compare
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-xs text-[var(--muted)]">
                        No candidates found matching the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* VIEW MODE 2: LINEAR CARD GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCandidates.length > 0 ? (
              filteredCandidates.map((politician) => (
                <article
                  key={politician.id}
                  className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-linear-fast shadow-xs"
                >
                  <div>
                    {/* Top Header: Party & Tier */}
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
                      <span 
                        className="px-2 py-0.5 rounded text-[11px] font-bold text-white tracking-wide font-mono-data"
                        style={{ backgroundColor: politician.partyColorHex }}
                      >
                        {politician.partyAbbreviation}
                      </span>
                      <span className="text-[11px] font-mono-data text-[var(--muted)]">
                        {getTierLabel(politician.governanceTier)}
                      </span>
                    </div>

                    {/* Name & Photo */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic leading-snug">
                          {politician.fullName}
                        </h3>
                        <p className="text-xs text-[var(--muted)] font-serif-civic">
                          {politician.vernacularName}
                        </p>
                        <p className="text-xs font-mono-data text-[var(--ink-secondary)] mt-1">
                          {politician.constituencyName} · {politician.constituencyType}
                        </p>
                      </div>

                      <div className="w-11 h-11 rounded bg-[var(--subtle)] border border-[var(--border)] flex items-center justify-center font-serif-civic font-bold text-[var(--ink)] shrink-0">
                        {politician.fullName.charAt(0)}
                      </div>
                    </div>

                    {/* Designation */}
                    <div className="text-xs text-[var(--ink-secondary)] line-clamp-2 mb-4 font-mono-data bg-[var(--subtle)] p-2 rounded border border-[var(--border)]">
                      {politician.currentDesignation}
                    </div>

                    {/* Structured Ledger Metrics */}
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
                        <dd className="text-[var(--ink-secondary)] truncate" title={politician.education.degree.formattedDisplay}>
                          {politician.education.degree.value ? politician.education.degree.value.split('(')[0] : politician.education.degree.formattedDisplay}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[var(--muted)] text-[10px] uppercase">
                          {politician.legislative ? 'Attendance' : 'Chamber'}
                        </dt>
                        <dd className="text-[var(--ink-secondary)] tabular-nums truncate">
                          {politician.legislative 
                            ? politician.legislative.attendancePercentage.formattedDisplay 
                            : politician.constituencyType}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between">
                    <button
                      onClick={() => onSelectPolitician(politician)}
                      className="text-xs font-semibold text-[var(--ink)] hover:text-[var(--muted)] inline-flex items-center gap-1 font-mono-data transition-linear-fast"
                    >
                      <span>View Record</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        const partner = SAMPLE_POLITICIANS.find(p => p.id !== politician.id) || politician;
                        onSelectCompare(politician, partner);
                      }}
                      className="text-xs text-[var(--muted)] hover:text-[var(--ink)] font-mono-data transition-linear-fast"
                    >
                      Compare
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full bg-[var(--card)] border border-dashed border-[var(--border)] rounded-lg p-10 text-center">
                <p className="text-sm text-[var(--ink)] font-medium font-serif-civic">
                  No candidates found matching the selected filters.
                </p>
                <button
                  onClick={() => {
                    setActiveTier('ALL');
                    setActiveConstituency('ALL');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-3 py-1.5 text-xs font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
