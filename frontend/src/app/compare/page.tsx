'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { GroqContextExplainer } from '@/components/GroqContextExplainer';
import {
  ALL_POLITICIANS,
  DEEP_AUDITED_POLITICIANS,
  getPoliticianBySlug
} from '@/data/allIndiaRegistry';
import { Scale, ArrowLeftRight, ArrowUpRight, Search } from 'lucide-react';

function CompareContent() {
  const searchParams = useSearchParams();
  const c1Param = searchParams?.get('c1');
  const c2Param = searchParams?.get('c2');

  const defaultFeatured = useMemo(() => {
    return [...DEEP_AUDITED_POLITICIANS].sort((a, b) => {
      const s = (a.stateName || '').localeCompare(b.stateName || '');
      if (s !== 0) return s;
      return a.fullName.localeCompare(b.fullName);
    });
  }, []);

  const defaultC1 =
    (c1Param ? getPoliticianBySlug(c1Param)?.slug : undefined) || 'narendra-modi';
  const defaultC2 =
    (c2Param ? getPoliticianBySlug(c2Param)?.slug : undefined) ||
    (defaultC1 === 'rahul-gandhi' ? 'narendra-modi' : 'rahul-gandhi');

  const [candidate1Slug, setCandidate1Slug] = useState<string>(defaultC1);
  const [candidate2Slug, setCandidate2Slug] = useState<string>(defaultC2);
  const [searchA, setSearchA] = useState('');
  const [searchB, setSearchB] = useState('');

  useEffect(() => {
    const resolved1 = c1Param ? getPoliticianBySlug(c1Param)?.slug : undefined;
    const resolved2 = c2Param ? getPoliticianBySlug(c2Param)?.slug : undefined;
    if (resolved1) {
      setCandidate1Slug(resolved1);
      if (!resolved2 && resolved1 === candidate2Slug) {
        setCandidate2Slug(resolved1 === 'rahul-gandhi' ? 'narendra-modi' : 'rahul-gandhi');
      }
    }
    if (resolved2) {
      setCandidate2Slug(resolved2);
    }
  }, [c1Param, c2Param]);

  const candidate1 = getPoliticianBySlug(candidate1Slug) || ALL_POLITICIANS[0];
  const candidate2 = getPoliticianBySlug(candidate2Slug) || ALL_POLITICIANS[1];

  const matchInfoA = useMemo(() => {
    const q = searchA.trim().toLowerCase();
    const matched = q
      ? ALL_POLITICIANS.filter(
          p =>
            p.fullName.toLowerCase().includes(q) ||
            p.constituencyName.toLowerCase().includes(q) ||
            (p.stateName || '').toLowerCase().includes(q) ||
            (p.districtName || '').toLowerCase().includes(q) ||
            p.partyAbbreviation.toLowerCase().includes(q)
        )
      : defaultFeatured;
    const sliced = matched.slice(0, 80);
    const options = sliced.some(p => p.slug === candidate1.slug)
      ? sliced
      : [candidate1, ...sliced];
    return { options, matchCount: matched.length, isSearching: Boolean(q) };
  }, [searchA, defaultFeatured, candidate1]);

  const matchInfoB = useMemo(() => {
    const q = searchB.trim().toLowerCase();
    const matched = q
      ? ALL_POLITICIANS.filter(
          p =>
            p.fullName.toLowerCase().includes(q) ||
            p.constituencyName.toLowerCase().includes(q) ||
            (p.stateName || '').toLowerCase().includes(q) ||
            (p.districtName || '').toLowerCase().includes(q) ||
            p.partyAbbreviation.toLowerCase().includes(q)
        )
      : defaultFeatured;
    const sliced = matched.slice(0, 80);
    const options = sliced.some(p => p.slug === candidate2.slug)
      ? sliced
      : [candidate2, ...sliced];
    return { options, matchCount: matched.length, isSearching: Boolean(q) };
  }, [searchB, defaultFeatured, candidate2]);

  const optionsA = matchInfoA.options;
  const optionsB = matchInfoB.options;

  const handleSwap = () => {
    setCandidate1Slug(candidate2.slug);
    setCandidate2Slug(candidate1.slug);
  };

  const getTierLabel = (tier: string) => {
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

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6 animate-gov-fade-up"
      >
        <Breadcrumbs items={[{ label: 'Candidate Comparison Ledger' }]} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[var(--gov-navy)]">
              Objective Sworn Ledger &middot; Zero-Winner Comparison Standard
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Candidate Comparison Ledger
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
              Side-by-side comparison across all {ALL_POLITICIANS.length.toLocaleString('en-IN')} verified elected representatives (543 Lok Sabha MPs, 233 Rajya Sabha MPs, 4,123 MLAs, 426 MLCs &amp; local civic leaders) from all 28 States and 8 Union Territories.
            </p>
          </div>

          <GroqContextExplainer
            contextType="comparison"
            candidate1Slug={candidate1.slug}
            candidate2Slug={candidate2.slug}
            buttonLabel="Explain Differences"
          />
        </div>

        {/* Zero Winner Banner */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-xs font-mono-data text-[var(--ink-secondary)] leading-relaxed shadow-xs flex items-start gap-3">
          <Scale className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold text-[var(--ink)] uppercase tracking-wide mr-2">
              Zero Winner Standard:
            </strong>
            NetaLens never declares winners, computes subjective ratings, or endorses candidates. Sworn ECI Form 26 figures and parliamentary metrics are displayed objectively side by side.
          </div>
        </div>

        {/* Candidate Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs space-y-2">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)]">
              Leader A ({ALL_POLITICIANS.length.toLocaleString('en-IN')} Searchable)
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={searchA}
                onChange={e => setSearchA(e.target.value)}
                placeholder={`Filter all ${ALL_POLITICIANS.length.toLocaleString('en-IN')} MPs, MLAs, MLCs & Nagarsevaks...`}
                className="w-full pl-8 pr-2.5 py-1.5 bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg font-mono-data placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--border-active)]"
              />
            </div>
            <select
              value={candidate1.slug}
              onChange={e => setCandidate1Slug(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              {optionsA.map(p => (
                <option key={p.slug} value={p.slug} disabled={p.slug === candidate2.slug}>
                  [{p.stateName}] {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
            {matchInfoA.isSearching && (
              <p className="text-[10px] font-mono-data text-[var(--muted)]">
                {matchInfoA.matchCount === 0
                  ? `No leaders matched "${searchA}" — try a state, party, or partial name.`
                  : `${matchInfoA.matchCount.toLocaleString('en-IN')} matching leaders found (select above).`}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap candidates"
              className="p-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--subtle)] transition-linear-fast shadow-xs cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:col-span-5 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs space-y-2">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)]">
              Leader B ({ALL_POLITICIANS.length.toLocaleString('en-IN')} Searchable)
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={searchB}
                onChange={e => setSearchB(e.target.value)}
                placeholder={`Filter all ${ALL_POLITICIANS.length.toLocaleString('en-IN')} MPs, MLAs, MLCs & Nagarsevaks...`}
                className="w-full pl-8 pr-2.5 py-1.5 bg-[var(--canvas)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg font-mono-data placeholder:text-[var(--muted)] focus:outline-hidden focus:border-[var(--border-active)]"
              />
            </div>
            <select
              value={candidate2.slug}
              onChange={e => setCandidate2Slug(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              {optionsB.map(p => (
                <option key={p.slug} value={p.slug} disabled={p.slug === candidate1.slug}>
                  [{p.stateName}] {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
            {matchInfoB.isSearching && (
              <p className="text-[10px] font-mono-data text-[var(--muted)]">
                {matchInfoB.matchCount === 0
                  ? `No leaders matched "${searchB}" — try a state, party, or partial name.`
                  : `${matchInfoB.matchCount.toLocaleString('en-IN')} matching leaders found (select above).`}
              </p>
            )}
          </div>
        </div>

        {/* Comparison Matrix */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <div className="min-w-[580px]">
              {/* Headers */}
              <div className="grid grid-cols-2 divide-x divide-[var(--border)] border-b border-[var(--border)] bg-[var(--subtle)]">
                {[candidate1, candidate2].map(c => (
                  <div key={c.slug} className="p-6 text-center space-y-2">
                    <div className="flex justify-center">
                      <PoliticianAvatar
                        fullName={c.fullName}
                        partyColorHex={c.partyColorHex}
                        imageUrl={c.photoUrl}
                        slug={c.slug}
                        size="lg"
                      />
                    </div>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold text-white font-mono-data shadow-2xs"
                      style={{ backgroundColor: c.partyColorHex }}
                    >
                      <PartySymbol partyAbbreviation={c.partyAbbreviation} size={10} />
                      <span>{c.partyAbbreviation}</span>
                    </span>
                    <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                      {c.fullName}
                    </h3>
                    <p className="text-xs text-[var(--muted)] font-serif-civic">
                      {c.vernacularName}
                    </p>
                    <p className="text-xs font-mono-data text-[var(--ink-secondary)]">
                      {c.constituencyName} ({c.constituencyType})
                    </p>
                  </div>
                ))}
              </div>

              {/* Rows */}
              <div className="divide-y divide-[var(--border)] text-xs font-mono-data">
                {/* Geography */}
                <div className="p-4 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    State / UT, District &amp; City / Place
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 text-[var(--ink)] font-semibold">
                      {[candidate1.cityOrPlace, candidate1.districtName, candidate1.stateName]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                    <div className="px-4 text-[var(--ink)] font-semibold">
                      {[candidate2.cityOrPlace, candidate2.districtName, candidate2.stateName]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Tier */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Governance Tier &amp; Current Designation
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 space-y-0.5">
                      <div className="text-[var(--ink)] font-semibold">
                        {getTierLabel(candidate1.governanceTier)}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] font-sans">
                        {candidate1.currentDesignation}
                      </div>
                    </div>
                    <div className="px-4 space-y-0.5">
                      <div className="text-[var(--ink)] font-semibold">
                        {getTierLabel(candidate2.governanceTier)}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] font-sans">
                        {candidate2.currentDesignation}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Assets */}
                <div className="p-5 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Total Declared Assets (Form 26 Item 7 &amp; 8)
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    {[candidate1, candidate2].map(c => (
                      <div key={c.slug} className="px-4 space-y-1">
                        <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                          {c.finances.totalAssets.formattedDisplay.split('(')[0]}
                        </div>
                        <div className="text-[11px] text-[var(--muted)]">
                          Movable (Self): {c.finances.movableAssetsSelf.formattedDisplay.split('(')[0]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Liabilities */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Declared Liabilities (Self) · Item 9
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 font-bold text-[var(--ink)] tabular-nums">
                      {candidate1.finances.totalLiabilitiesSelf.formattedDisplay}
                    </div>
                    <div className="px-4 font-bold text-[var(--ink)] tabular-nums">
                      {candidate2.finances.totalLiabilitiesSelf.formattedDisplay}
                    </div>
                  </div>
                </div>

                {/* Legal */}
                <div className="p-5 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Legal Declarations (Pending vs Convictions) · Item 5 &amp; 6
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    {[candidate1, candidate2].map(c => (
                      <div key={c.slug} className="px-4 space-y-1">
                        <div className="font-bold text-sm text-[var(--ink)] tabular-nums">
                          {c.legal.pendingCases.formattedDisplay}
                        </div>
                        <div className="text-[11px] text-[var(--ink-secondary)]">
                          {c.legal.convictions.formattedDisplay}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Educational Qualifications (Item 10)
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    {[candidate1, candidate2].map(c => (
                      <div key={c.slug} className="px-4">
                        <div className="font-bold text-xs text-[var(--ink)] font-serif-civic">
                          {c.education.degree.formattedDisplay}
                        </div>
                        <div className="text-[11px] text-[var(--muted)] mt-0.5">
                          {c.education.institution.formattedDisplay} (
                          {c.education.declaredYear.formattedDisplay})
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attendance */}
                <div className="p-4 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Legislative Attendance &amp; Chamber Track
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    {[candidate1, candidate2].map(c => (
                      <div key={c.slug} className="px-4 space-y-0.5">
                        <div className="font-bold text-sm text-[var(--ink)] tabular-nums">
                          {c.legislative?.attendancePercentage.formattedDisplay || 'Not Indexed'}
                        </div>
                        <div className="text-[10px] text-[var(--muted)]">
                          {c.legislative?.chamberDisplayName || c.constituencyType}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="p-5 bg-[var(--subtle)] border-t border-[var(--border)] grid grid-cols-2 divide-x divide-[var(--border)] text-center font-mono-data text-xs">
                {[candidate1, candidate2].map(c => (
                  <Link
                    key={c.slug}
                    href={`/politicians/${c.slug}`}
                    className="px-4 py-2 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center justify-center gap-1 transition-linear-fast"
                  >
                    <span>Inspect {c.fullName.split(' ')[0]}&apos;s Full Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ComparePoliticiansPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--canvas)] flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--accent-amber)]" />
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
