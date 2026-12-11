'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import {
  ALL_INDIA_CONSTITUENCIES,
  ALL_INDIA_DISTRICTS_789,
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  buildDistrictCounterForState,
  getAllIndiaStats,
  getPoliticiansByState,
  slugifyName
} from '@/data/allIndiaRegistry';
import {
  MapPin,
  ArrowUpRight,
  Search,
  X,
  Landmark,
  Users,
  Building2,
  Compass,
  ChevronRight
} from 'lucide-react';

function ConstituenciesExplorerInner() {
  const searchParams = useSearchParams();
  const stats = useMemo(() => getAllIndiaStats(), []);

  const initialStateParam = searchParams.get('state') || 'ALL';
  const [activeMode, setActiveMode] = useState<'states' | 'seats'>('states');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [selectedStateName, setSelectedStateName] = useState<string>(initialStateParam);
  const [chamberFilter, setChamberFilter] = useState<
    'ALL' | 'Lok Sabha' | 'Vidhan Sabha' | 'Rajya Sabha' | 'Vidhan Parishad' | 'Municipal Body' | 'Gram Panchayat'
  >('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');
  const [seatsPage, setSeatsPage] = useState(1);
  const SEATS_PAGE_SIZE = 48;

  const stateLeaderCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of ALL_POLITICIANS) {
      const key = (p.stateName || '').toLowerCase();
      if (key) counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    const st = searchParams.get('state');
    if (st) {
      setSelectedStateName(st);
      setActiveMode('states');
    }
  }, [searchParams]);

  const filteredStates = useMemo(() => {
    const q = appliedSearchQuery.toLowerCase().trim();
    return ALL_STATES_UTS.filter(s => {
      if (selectedRegion === 'UT' && s.type !== 'Union Territory') return false;
      if (
        selectedRegion !== 'ALL' &&
        selectedRegion !== 'UT' &&
        (s.region !== selectedRegion || s.type !== 'State')
      ) {
        return false;
      }
      if (q !== '') {
        return (
          s.name.toLowerCase().includes(q) ||
          s.nativeName.toLowerCase().includes(q) ||
          s.capital.toLowerCase().includes(q) ||
          s.code.toLowerCase() === q ||
          s.districts.some(
            d =>
              d.name.toLowerCase().includes(q) ||
              d.headquarters.toLowerCase().includes(q) ||
              d.majorCitiesAndPlaces.some(p => p.toLowerCase().includes(q)) ||
              d.lokSabhaSeats.some(seat => seat.toLowerCase().includes(q)) ||
              d.assemblySeatsSample.some(seat => seat.toLowerCase().includes(q))
          )
        );
      }
      return true;
    });
  }, [selectedRegion, appliedSearchQuery]);

  const focusedState = useMemo(() => {
    if (selectedStateName === 'ALL') return null;
    return (
      ALL_STATES_UTS.find(s => s.name.toLowerCase() === selectedStateName.toLowerCase()) || null
    );
  }, [selectedStateName]);

  const focusedDistrictCounter = useMemo(() => {
    if (!focusedState) return null;
    return buildDistrictCounterForState(focusedState.name);
  }, [focusedState]);

  const filteredSeats = useMemo(() => {
    const q = appliedSearchQuery.toLowerCase().trim();
    return ALL_INDIA_CONSTITUENCIES.filter(c => {
      if (
        selectedStateName !== 'ALL' &&
        (c.stateName || '').toLowerCase() !== selectedStateName.toLowerCase()
      ) {
        return false;
      }
      if (chamberFilter !== 'ALL' && c.type !== chamberFilter) return false;
      if (q !== '') {
        return (
          c.name.toLowerCase().includes(q) ||
          (c.stateName || '').toLowerCase().includes(q) ||
          (c.districtName || '').toLowerCase().includes(q) ||
          (c.cityOrPlace || '').toLowerCase().includes(q) ||
          c.keyAreas.some(a => a.toLowerCase().includes(q)) ||
          c.prominentCandidates.some(p => p.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [selectedStateName, chamberFilter, appliedSearchQuery]);

  useEffect(() => {
    setSeatsPage(1);
  }, [selectedStateName, chamberFilter, appliedSearchQuery, activeMode]);

  const totalSeatPages = Math.max(1, Math.ceil(filteredSeats.length / SEATS_PAGE_SIZE));
  const safeSeatsPage = Math.min(seatsPage, totalSeatPages);
  const paginatedSeats = useMemo(() => {
    const start = (safeSeatsPage - 1) * SEATS_PAGE_SIZE;
    return filteredSeats.slice(start, start + SEATS_PAGE_SIZE);
  }, [filteredSeats, safeSeatsPage]);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6 animate-gov-fade-up"
      >
        <Breadcrumbs items={[{ label: 'States, Districts & Constituencies' }]} />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[var(--gov-navy)]">
              Delimitation Commission &amp; Indian Geography Registry
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              All 28 States, 8 UTs, Districts &amp; Constituencies
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
              Drill down from any Indian State or Union Territory into its {stats.totalDistrictsAllIndia}+ administrative districts, {stats.indexedPlacesCount}+ major cities, towns &amp; localities, {stats.totalConstituenciesIndexed} indexed seats, and elected representatives.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="flex items-center gap-1.5 self-start lg:self-end bg-[var(--card)] p-1 rounded-lg border border-[var(--border)] text-xs shrink-0">
            <button
              type="button"
              onClick={() => setActiveMode('states')}
              className={`px-3 py-1.5 rounded-md transition-linear-fast cursor-pointer inline-flex items-center gap-1.5 font-medium ${
                activeMode === 'states'
                  ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>States, Districts &amp; Places (36)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('seats')}
              className={`px-3 py-1.5 rounded-md transition-linear-fast cursor-pointer inline-flex items-center gap-1.5 font-medium ${
                activeMode === 'seats'
                  ? 'bg-[var(--gov-navy)] text-white font-semibold shadow-2xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>All Seats ({ALL_INDIA_CONSTITUENCIES.length})</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Control Bar */}
        <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs font-mono-data">
            <form
              onSubmit={e => {
                e.preventDefault();
                const trimmed = searchInput.trim();
                setSearchInput(trimmed);
                setAppliedSearchQuery(trimmed);
                setSeatsPage(1);
              }}
              className="md:col-span-5 flex items-stretch gap-1.5"
            >
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search any state, UT, district, city, town, locality, or seat..."
                  value={searchInput}
                  onChange={e => {
                    const val = e.target.value;
                    setSearchInput(val);
                    if (val.trim() === '' && appliedSearchQuery !== '') {
                      setAppliedSearchQuery('');
                      setSeatsPage(1);
                    }
                  }}
                  className="w-full pl-9 pr-8 py-2 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden focus:bg-[var(--card)] focus:border-[var(--gov-navy)]"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      setAppliedSearchQuery('');
                      setSeatsPage(1);
                    }}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                aria-label="Search constituencies and states"
                className="px-3.5 py-2 rounded-lg bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] active:scale-[0.98] text-white text-xs font-sans font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-linear-fast"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </form>

            <div className="md:col-span-4">
              <select
                value={selectedStateName}
                onChange={e => setSelectedStateName(e.target.value)}
                aria-label="Jump to State or Union Territory"
                className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data"
              >
                <option value="ALL">All 28 States &amp; 8 Union Territories</option>
                {ALL_STATES_UTS.map(s => (
                  <option key={s.code} value={s.name}>
                    {s.name} ({s.code}) — {s.totalDistricts} Districts
                  </option>
                ))}
              </select>
            </div>

            {activeMode === 'seats' ? (
              <div className="md:col-span-3">
                <select
                  value={chamberFilter}
                  onChange={e =>
                    setChamberFilter(
                      e.target.value as
                        | 'ALL'
                        | 'Lok Sabha'
                        | 'Vidhan Sabha'
                        | 'Rajya Sabha'
                        | 'Vidhan Parishad'
                        | 'Municipal Body'
                        | 'Gram Panchayat'
                    )
                  }
                  className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data"
                >
                  <option value="ALL">All Chambers &amp; Bodies</option>
                  <option value="Lok Sabha">Lok Sabha (Parliament)</option>
                  <option value="Rajya Sabha">Rajya Sabha (Upper House)</option>
                  <option value="Vidhan Sabha">Vidhan Sabha (Assembly)</option>
                  <option value="Vidhan Parishad">Vidhan Parishad (Legislative Council)</option>
                  <option value="Municipal Body">Municipal Body (Urban Local Body)</option>
                  <option value="Gram Panchayat">Gram Panchayat (Rural PRI)</option>
                </select>
              </div>
            ) : (
              <div className="md:col-span-3">
                <select
                  value={selectedRegion}
                  onChange={e => {
                    setSelectedRegion(e.target.value);
                    setSelectedStateName('ALL');
                  }}
                  className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data"
                >
                  <option value="ALL">All Regions of India</option>
                  <option value="North">North India</option>
                  <option value="South">South India</option>
                  <option value="West">West India</option>
                  <option value="East">East India</option>
                  <option value="Central">Central India</option>
                  <option value="Northeast">Northeast India (8 States)</option>
                  <option value="UT">8 Union Territories</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* FOCUSED STATE / UT DEEP-DIVE PANEL */}
        {focusedState && activeMode === 'states' && (
          <section className="bg-[var(--card)] border-2 border-[var(--accent-amber)]/50 rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono-data text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-[var(--ink)] text-[var(--canvas)] font-bold">
                    {focusedState.code}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)]">
                    {focusedState.type} · {focusedState.region} India
                  </span>
                  <span className="text-[var(--muted)]">
                    Languages: {focusedState.majorLanguages.join(', ')}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                  {focusedState.name}{' '}
                  <span className="text-lg font-normal text-[var(--muted)]">
                    ({focusedState.nativeName})
                  </span>
                </h2>
                <p className="text-xs font-mono-data text-[var(--ink-secondary)]">
                  Capital: <strong>{focusedState.capital}</strong> · Electorate:{' '}
                  <strong>{focusedState.electorateEstimate}</strong> · Total Districts:{' '}
                  <strong>{focusedState.totalDistricts}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/politicians?state=${encodeURIComponent(focusedState.name)}`}
                  className="px-3.5 py-2 rounded-lg bg-[var(--ink)] text-[var(--canvas)] font-mono-data text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Filter Leaders in {focusedState.code}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedStateName('ALL')}
                  className="px-3 py-2 rounded-lg bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] font-mono-data text-xs cursor-pointer"
                >
                  All 36 States/UTs
                </button>
              </div>
            </div>

            {/* Seat Allocation Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-data text-xs">
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Lok Sabha Seats
                </span>
                <span className="text-xl font-bold text-[var(--ink)]">
                  {focusedState.lokSabhaSeats}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Vidhan Sabha Seats
                </span>
                <span className="text-xl font-bold text-[var(--ink)]">
                  {focusedState.vidhanSabhaSeats > 0 ? focusedState.vidhanSabhaSeats : 'UT Admin'}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Rajya Sabha Seats
                </span>
                <span className="text-xl font-bold text-[var(--ink)]">
                  {focusedState.rajyaSabhaSeats}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Administrative Districts
                </span>
                <span className="text-xl font-bold text-[var(--ink)]">
                  {focusedState.totalDistricts}
                </span>
              </div>
            </div>

            {/* Leaders in this State/UT */}
            {(() => {
              const stateLeaders = getPoliticiansByState(focusedState.name);
              const previewLeaders = stateLeaders.slice(0, 24);
              return (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)] flex items-center gap-2">
                      <Users className="w-4 h-4 text-[var(--accent-amber)]" />
                      <span>
                        Verified Elected Leaders in {focusedState.name} (
                        {stateLeaders.length.toLocaleString('en-IN')})
                      </span>
                    </h3>
                    {stateLeaders.length > 24 && (
                      <Link
                        href={`/politicians?state=${encodeURIComponent(focusedState.name)}`}
                        className="text-xs font-mono-data font-semibold text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1"
                      >
                        <span>
                          Browse all {stateLeaders.length.toLocaleString('en-IN')} leaders in{' '}
                          {focusedState.name}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {previewLeaders.map(pol => (
                      <Link
                        key={pol.slug}
                        href={`/politicians/${pol.slug}`}
                        className="p-3 bg-[var(--subtle)] hover:bg-[var(--border)]/40 border border-[var(--border)] rounded-xl flex items-center justify-between gap-3 transition-linear-fast"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PoliticianAvatar
                            fullName={pol.fullName}
                            slug={pol.slug}
                            imageUrl={pol.photoUrl}
                            partyColorHex={pol.partyColorHex}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="font-serif-civic font-bold text-xs text-[var(--ink)] truncate">
                              {pol.fullName}
                            </div>
                            <div className="text-[10px] font-mono-data text-[var(--muted)] truncate">
                              {pol.partyAbbreviation} · {pol.constituencyName}
                              {pol.districtName ? ` (${pol.districtName})` : ''}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Complete Official Districts Directory (Detailed Highlights + All Remaining Official Districts) */}
            {(() => {
              const detailedNames = new Set(
                focusedState.districts.map(d => d.name.toLowerCase())
              );
              const allOfficialStateDistricts = ALL_INDIA_DISTRICTS_789.filter(
                d => d.s.toLowerCase() === focusedState.name.toLowerCase()
              );
              const remainingOfficialDistricts = allOfficialStateDistricts.filter(
                d => !detailedNames.has(d.d.toLowerCase())
              );
              const countForDistrict = (districtLabel: string) =>
                focusedDistrictCounter ? focusedDistrictCounter(districtLabel) : 0;

              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[var(--accent-emerald)]" />
                      <span>
                        All {Math.max(allOfficialStateDistricts.length, focusedState.districts.length)}{' '}
                        Official Districts, Cities &amp; Constituencies in {focusedState.name}
                      </span>
                    </h3>
                    <Link
                      href="/urban-local-bodies"
                      className="text-xs font-mono-data text-[var(--gov-navy)] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Municipal Wards &amp; ULB Explorer</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Detailed District Profiles */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {focusedState.districts.map(dist => (
                      <div
                        key={dist.name}
                        className="p-4 bg-[var(--subtle)] border border-[var(--border)] rounded-xl space-y-2.5 text-xs font-mono-data"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
                          <div>
                            <h4 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                              {dist.name} District
                            </h4>
                            <span className="text-[10px] text-[var(--muted)]">
                              HQ: {dist.headquarters}
                            </span>
                          </div>
                          <Link
                            href={`/politicians?state=${encodeURIComponent(focusedState.name)}&district=${encodeURIComponent(dist.name)}`}
                            className="text-[10px] text-[var(--accent-amber)] font-semibold hover:underline"
                          >
                            {(() => {
                              const cnt = countForDistrict(dist.name);
                              return `Leaders (${cnt > 0 ? cnt.toLocaleString('en-IN') : 'Browse'}) →`;
                            })()}
                          </Link>
                        </div>

                        <div>
                          <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                            Major Cities, Towns &amp; Places:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {dist.majorCitiesAndPlaces.map(place => (
                              <span
                                key={place}
                                className="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[10px] text-[var(--ink-secondary)]"
                              >
                                {place}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          <div>
                            <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                              Lok Sabha Seats:
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {dist.lokSabhaSeats.map(ls => (
                                <Link
                                  key={ls}
                                  href={`/constituencies/${slugifyName(ls)}`}
                                  className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[10px] text-[var(--ink)] hover:border-[var(--accent-amber)]"
                                >
                                  {ls}
                                </Link>
                              ))}
                            </div>
                          </div>
                          {dist.assemblySeatsSample.length > 0 && (
                            <div>
                              <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                                Assembly / Civic Seats:
                              </span>
                              <p className="text-[10px] text-[var(--ink-secondary)] leading-relaxed">
                                {dist.assemblySeatsSample.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* All Remaining Official Administrative Districts in This State */}
                  {remainingOfficialDistricts.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      <p className="text-[11px] font-mono-data uppercase text-[var(--muted)]">
                        Additional Official Administrative Districts in {focusedState.name} (
                        {remainingOfficialDistricts.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                        {remainingOfficialDistricts.map(d => {
                          const cnt = countForDistrict(d.d);
                          return (
                            <Link
                              key={`${d.s}-${d.d}`}
                              href={`/politicians?state=${encodeURIComponent(focusedState.name)}&district=${encodeURIComponent(d.d)}`}
                              className="p-3 bg-[var(--subtle)] hover:border-[var(--gov-navy)] border border-[var(--border)] rounded-lg flex items-center justify-between gap-2 transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="font-serif-civic font-bold text-xs text-[var(--ink)] truncate">
                                  {d.d}
                                </div>
                                <div className="text-[10px] font-mono-data text-[var(--muted)] truncate">
                                  HQ: {d.hq}
                                </div>
                              </div>
                              <span className="text-[10px] font-mono-data font-semibold text-[var(--gov-navy)] shrink-0">
                                {cnt > 0 ? `${cnt} Reps` : 'View →'}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </section>
        )}

        {/* VIEW A: ALL 36 STATES & UTs GRID */}
        {activeMode === 'states' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStates.map(state => {
              const stateLeaderCount = stateLeaderCounts[state.name.toLowerCase()] || 0;
              const isSelected = focusedState?.code === state.code;
              return (
                <article
                  key={state.code}
                  className={`bg-[var(--card)] border rounded-xl p-5 shadow-xs transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-[var(--accent-amber)] ring-1 ring-amber-500/30'
                      : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border)] font-mono-data">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                        {state.code} · {state.type === 'Union Territory' ? 'UT' : state.region}
                      </span>
                      <span className="text-[10px] text-[var(--muted)]">
                        {state.totalDistricts} Districts
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                        {state.name}
                      </h3>
                      <p className="text-xs text-[var(--muted)] font-serif-civic">
                        {state.nativeName} · Capital: {state.capital}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center font-mono-data text-[11px] bg-[var(--subtle)] p-2.5 rounded-lg border border-[var(--border)]">
                      <div>
                        <span className="font-bold text-[var(--ink)] block">{state.lokSabhaSeats}</span>
                        <span className="text-[9px] text-[var(--muted)]">Lok Sabha</span>
                      </div>
                      <div>
                        <span className="font-bold text-[var(--ink)] block">
                          {state.vidhanSabhaSeats || '—'}
                        </span>
                        <span className="text-[9px] text-[var(--muted)]">Assembly</span>
                      </div>
                      <div>
                        <span className="font-bold text-[var(--accent-emerald)] block tabular-nums">
                          {stateLeaderCount.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[9px] text-[var(--muted)]">Leaders</span>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono-data text-[var(--muted)]">
                      <span className="uppercase text-[9px] block mb-1">Key Districts &amp; Places:</span>
                      <p className="text-[var(--ink-secondary)] line-clamp-2 font-sans">
                        {state.districts
                          .map(d => `${d.name} (${d.majorCitiesAndPlaces.slice(0, 2).join(', ')})`)
                          .join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStateName(state.name);
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Explore Districts &amp; Places</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href={`/politicians?state=${encodeURIComponent(state.name)}`}
                      className="text-[11px] text-[var(--muted)] hover:text-[var(--ink)] tabular-nums"
                    >
                      {stateLeaderCount.toLocaleString('en-IN')} Leaders
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* VIEW B: ALL INDEXED CONSTITUENCIES GRID */
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-data text-[var(--muted)]">
              <span>
                Showing{' '}
                <strong className="text-[var(--ink)] tabular-nums">
                  {filteredSeats.length === 0 ? 0 : (safeSeatsPage - 1) * SEATS_PAGE_SIZE + 1}–
                  {Math.min(safeSeatsPage * SEATS_PAGE_SIZE, filteredSeats.length)}
                </strong>{' '}
                of{' '}
                <strong className="text-[var(--ink)] tabular-nums">
                  {filteredSeats.length.toLocaleString('en-IN')}
                </strong>{' '}
                delimited constituencies across India
              </span>
              {totalSeatPages > 1 && (
                <span className="tabular-nums">
                  Page {safeSeatsPage} of {totalSeatPages}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginatedSeats.map(seat => (
                <article
                  key={seat.slug || seat.name}
                  className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border)] font-mono-data">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                        {seat.type} {seat.seatNumber ? `#${seat.seatNumber}` : ''}
                      </span>
                      <span className="text-[10px] text-[var(--muted)]">
                        {seat.reservationStatus || 'General'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)] group-hover:text-[var(--accent-amber)] transition-linear-fast">
                        {seat.name}
                      </h3>
                      <p className="text-xs text-[var(--muted)] font-mono-data mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[var(--accent-amber)] shrink-0" />
                        <span className="truncate">
                          {seat.districtName}, {seat.stateName}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {seat.keyAreas.slice(0, 5).map(area => (
                        <span
                          key={area}
                          className="px-1.5 py-0.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[10px] font-mono-data text-[var(--ink-secondary)]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <div className="bg-[var(--subtle)] p-2.5 rounded-lg border border-[var(--border)] font-mono-data text-[11px] flex justify-between">
                      <span className="text-[var(--muted)]">Electorate:</span>
                      <span className="font-semibold text-[var(--ink)]">
                        {seat.voterCountEstimate}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3.5 mt-3.5 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                    <span className="text-[10px] text-[var(--muted)] truncate max-w-[55%]">
                      {seat.prominentCandidates[0] || seat.cityOrPlace}
                    </span>
                    <Link
                      href={`/constituencies/${seat.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast shrink-0"
                    >
                      <span>Seat Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {totalSeatPages > 1 && (
              <div className="flex items-center justify-between bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-xs font-mono-data">
                <span className="text-[var(--muted)] tabular-nums">
                  Page <strong className="text-[var(--ink)]">{safeSeatsPage}</strong> of{' '}
                  <strong className="text-[var(--ink)]">{totalSeatPages}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeSeatsPage <= 1}
                    onClick={() => {
                      setSeatsPage(p => Math.max(1, p - 1));
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--subtle)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--border)] cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={safeSeatsPage >= totalSeatPages}
                    onClick={() => {
                      setSeatsPage(p => Math.min(totalSeatPages, p + 1));
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--gov-navy)] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function ConstituenciesDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex items-center justify-center font-mono-data text-xs">
          Loading All-India States, Districts &amp; Constituencies...
        </div>
      }
    >
      <ConstituenciesExplorerInner />
    </Suspense>
  );
}
