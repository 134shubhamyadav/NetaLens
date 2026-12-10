'use client';

import React, { useState, useEffect, useMemo, useDeferredValue } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowUpRight, MapPin, Flag, Users, Compass } from 'lucide-react';
import {
  ALL_INDIA_CONSTITUENCIES,
  ALL_PARTIES,
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';
import { PoliticianProfile } from '@/types/politician';
import { PoliticianAvatar } from './PoliticianAvatar';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPolitician?: (politician: PoliticianProfile) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPolitician
}) => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const deferredQuery = useDeferredValue(query);
  const q = deferredQuery.trim().toLowerCase();

  const matchedPoliticians = useMemo(() => {
    const tokens = tokenizeSearchQuery(deferredQuery);
    if (tokens.length === 0) return ALL_POLITICIANS.slice(0, 8);
    const out: PoliticianProfile[] = [];
    for (let i = 0; i < ALL_POLITICIANS.length; i++) {
      if (matchesPoliticianSearch(ALL_POLITICIANS[i], tokens)) {
        out.push(ALL_POLITICIANS[i]);
        if (out.length >= 10) break;
      }
    }
    return out;
  }, [deferredQuery]);

  const matchedStates = useMemo(() => {
    if (!q) return ALL_STATES_UTS.slice(0, 4);
    return ALL_STATES_UTS.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.nativeName.toLowerCase().includes(q) ||
        s.capital.toLowerCase().includes(q) ||
        s.code.toLowerCase() === q ||
        s.districts.some(
          d =>
            d.name.toLowerCase().includes(q) ||
            d.headquarters.toLowerCase().includes(q) ||
            d.majorCitiesAndPlaces.some(place => place.toLowerCase().includes(q))
        )
    ).slice(0, 6);
  }, [q]);

  const matchedConstituencies = useMemo(() => {
    if (!q) return [];
    return ALL_INDIA_CONSTITUENCIES.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        (c.districtName || '').toLowerCase().includes(q) ||
        (c.cityOrPlace || '').toLowerCase().includes(q) ||
        c.keyAreas.some(a => a.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [q]);

  const matchedParties = useMemo(() => {
    if (!q) return [];
    return ALL_PARTIES.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.abbreviation.toLowerCase().includes(q) ||
        p.official_symbol_name.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [q]);

  if (!isOpen) return null;

  const hasAnyResults =
    matchedPoliticians.length > 0 ||
    matchedStates.length > 0 ||
    matchedConstituencies.length > 0 ||
    matchedParties.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search All-India Public Registry"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#091526]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-gov-modal"
        onClick={e => e.stopPropagation()}
      >
        <div className="gov-tricolor-bar" aria-hidden="true" />

        {/* Official Registry Search Input */}
        <form
          onSubmit={e => {
            e.preventDefault();
            const trimmed = query.trim();
            onClose();
            router.push(
              trimmed ? `/politicians?q=${encodeURIComponent(trimmed)}` : '/politicians'
            );
          }}
          className="px-4 py-3 border-b border-[var(--border)] flex items-center gap-2.5 bg-[var(--subtle)]"
        >
          <Search className="w-4 h-4 text-[var(--gov-navy)] shrink-0 pointer-events-none" />
          <input
            type="text"
            placeholder="Search MP, MLA, MLC, Mayor, Sarpanch, State, District, City, or Party..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full text-sm bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-md bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-linear-fast"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] rounded-md hover:bg-[var(--border)]/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {/* Results Panel */}
        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[var(--border)]">
          {!hasAnyResults ? (
            <div className="p-10 text-center text-sm text-[var(--muted)]">
              No indexed representatives, states, districts, constituencies, or parties match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <>
              {matchedPoliticians.length > 0 && (
                <div className="p-3">
                  <div className="px-2 py-1.5 text-xs font-semibold text-[var(--gov-navy)] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>Verified Representatives ({matchedPoliticians.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchedPoliticians.map(politician => (
                      <button
                        key={politician.id}
                        type="button"
                        onClick={() => {
                          if (onSelectPolitician) {
                            onSelectPolitician(politician);
                          } else {
                            router.push(`/politicians/${politician.slug}`);
                          }
                          onClose();
                        }}
                        className="w-full p-2.5 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <PoliticianAvatar
                            fullName={politician.fullName}
                            slug={politician.slug}
                            imageUrl={politician.photoUrl}
                            partyColorHex={politician.partyColorHex}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--gov-navy)] truncate">
                              {politician.fullName}
                            </div>
                            <div className="text-xs text-[var(--muted)] truncate">
                              {politician.partyAbbreviation} &middot; {politician.constituencyName}{' '}
                              &middot; {politician.stateName || 'India'}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 ml-3 font-mono-data">
                          <div className="text-xs font-semibold text-[var(--ink)] tabular-nums">
                            {politician.finances.totalAssets.formattedDisplay.split('(')[0]}
                          </div>
                          <div className="text-[11px] text-[var(--muted)] flex items-center justify-end gap-0.5 group-hover:text-[var(--gov-navy)]">
                            <span>Dossier</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedStates.length > 0 && (
                <div className="p-3">
                  <div className="px-2 py-1.5 text-xs font-semibold text-[var(--gov-navy)] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>States, Union Territories &amp; Districts</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {matchedStates.map(state => (
                      <button
                        key={state.code}
                        type="button"
                        onClick={() => {
                          router.push(`/constituencies?state=${encodeURIComponent(state.name)}`);
                          onClose();
                        }}
                        className="p-2.5 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--ink)] truncate">
                            {state.name}{' '}
                            <span className="text-xs font-mono-data font-normal text-[var(--muted)]">
                              ({state.code})
                            </span>
                          </div>
                          <div className="text-xs text-[var(--muted)] truncate">
                            {state.capital} &middot; {state.totalDistricts} Districts &middot;{' '}
                            {state.lokSabhaSeats} LS
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[var(--muted)] shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedConstituencies.length > 0 && (
                <div className="p-3">
                  <div className="px-2 py-1.5 text-xs font-semibold text-[var(--gov-navy)] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Constituencies &amp; Civic Bodies</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {matchedConstituencies.map(c => (
                      <button
                        key={c.slug || c.name}
                        type="button"
                        onClick={() => {
                          router.push(`/constituencies/${c.slug}`);
                          onClose();
                        }}
                        className="p-2.5 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--ink)] truncate">
                            {c.name}
                          </div>
                          <div className="text-xs text-[var(--muted)] truncate">
                            {c.type} &middot; {c.districtName}, {c.stateName}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[var(--muted)] shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedParties.length > 0 && (
                <div className="p-3">
                  <div className="px-2 py-1.5 text-xs font-semibold text-[var(--gov-navy)] flex items-center gap-1.5">
                    <Flag className="w-3.5 h-3.5" />
                    <span>Political Parties</span>
                  </div>
                  <div className="flex flex-wrap gap-2 px-1 py-1">
                    {matchedParties.map(party => (
                      <button
                        key={party.slug}
                        type="button"
                        onClick={() => {
                          router.push(`/parties/${party.slug}`);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--subtle)] hover:border-[var(--gov-navy)] text-xs flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span className="font-mono-data font-semibold text-[var(--ink)]">
                          {party.abbreviation}
                        </span>
                        <span className="text-[var(--muted)]">{party.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 bg-[var(--subtle)] border-t border-[var(--border)] text-xs font-mono-data text-[var(--muted)] flex items-center justify-between">
          <span>
            28 States &middot; 8 UTs &middot; {ALL_POLITICIANS.length} Verified Dossiers &middot;{' '}
            {ALL_INDIA_CONSTITUENCIES.length} Seats
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
