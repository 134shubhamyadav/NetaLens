'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowUpRight, MapPin, Flag, Users, Compass } from 'lucide-react';
import {
  ALL_INDIA_CONSTITUENCIES,
  ALL_PARTIES,
  ALL_POLITICIANS,
  ALL_STATES_UTS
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

  const q = query.trim().toLowerCase();

  const matchedPoliticians = useMemo(() => {
    if (!q) return ALL_POLITICIANS.slice(0, 8);
    return ALL_POLITICIANS.filter(
      p =>
        p.fullName.toLowerCase().includes(q) ||
        p.vernacularName.toLowerCase().includes(q) ||
        p.constituencyName.toLowerCase().includes(q) ||
        p.partyName.toLowerCase().includes(q) ||
        p.partyAbbreviation.toLowerCase().includes(q) ||
        (p.stateName || '').toLowerCase().includes(q) ||
        (p.districtName || '').toLowerCase().includes(q) ||
        (p.cityOrPlace || '').toLowerCase().includes(q) ||
        (p.keyAreas || []).some(a => a.toLowerCase().includes(q))
    ).slice(0, 10);
  }, [q]);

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
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-[var(--border)] flex items-center gap-2.5 bg-[var(--subtle)]">
          <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
          <input
            type="text"
            placeholder="Search any leader, state, UT, district, city, place, seat, or party..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="w-full text-xs sm:text-sm font-mono-data bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded transition-linear-fast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[var(--border)]">
          {!hasAnyResults ? (
            <div className="p-10 text-center text-xs font-mono-data text-[var(--muted)]">
              No All-India leaders, states, districts, cities, or parties matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            <>
              {/* Politicians */}
              {matchedPoliticians.length > 0 && (
                <div className="p-2">
                  <div className="px-2 py-1 text-[10px] font-mono-data uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                    <Users className="w-3 h-3" />
                    <span>Elected Representatives ({matchedPoliticians.length})</span>
                  </div>
                  <div className="space-y-0.5">
                    {matchedPoliticians.map(politician => (
                      <button
                        key={politician.id}
                        onClick={() => {
                          if (onSelectPolitician) {
                            onSelectPolitician(politician);
                          } else {
                            router.push(`/politicians/${politician.slug}`);
                          }
                          onClose();
                        }}
                        className="w-full p-2 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between transition-linear-fast font-mono-data text-xs group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PoliticianAvatar
                            fullName={politician.fullName}
                            slug={politician.slug}
                            imageUrl={politician.photoUrl}
                            partyColorHex={politician.partyColorHex}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-[var(--ink)] truncate flex items-center gap-1.5">
                              <span>{politician.fullName}</span>
                              <span className="text-[var(--muted)] font-normal font-serif-civic truncate hidden sm:inline">
                                ({politician.vernacularName})
                              </span>
                            </div>
                            <div className="text-[11px] text-[var(--muted)] truncate">
                              {politician.partyAbbreviation} · {politician.constituencyName} ·{' '}
                              {politician.districtName ? `${politician.districtName}, ` : ''}
                              {politician.stateName || 'India'}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 ml-3">
                          <div className="font-bold text-[var(--ink)] tabular-nums">
                            {politician.finances.totalAssets.formattedDisplay.split('(')[0]}
                          </div>
                          <div className="text-[10px] text-[var(--muted)] flex items-center justify-end gap-1 group-hover:text-[var(--ink)]">
                            <span>Record</span>
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* States, UTs, Districts & Places */}
              {matchedStates.length > 0 && (
                <div className="p-2">
                  <div className="px-2 py-1 text-[10px] font-mono-data uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    <span>States, UTs, Districts &amp; Places</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {matchedStates.map(state => (
                      <button
                        key={state.code}
                        onClick={() => {
                          router.push(`/constituencies?state=${encodeURIComponent(state.name)}`);
                          onClose();
                        }}
                        className="p-2 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between text-xs font-mono-data transition-linear-fast"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-[var(--ink)] truncate">
                            {state.name}{' '}
                            <span className="font-normal text-[var(--muted)]">({state.code})</span>
                          </div>
                          <div className="text-[10px] text-[var(--muted)] truncate">
                            Capital: {state.capital} · {state.totalDistricts} Districts ·{' '}
                            {state.lokSabhaSeats} LS
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Constituencies */}
              {matchedConstituencies.length > 0 && (
                <div className="p-2">
                  <div className="px-2 py-1 text-[10px] font-mono-data uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                    <Compass className="w-3 h-3" />
                    <span>Constituencies &amp; Localities</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {matchedConstituencies.map(c => (
                      <button
                        key={c.slug || c.name}
                        onClick={() => {
                          router.push(`/constituencies/${c.slug}`);
                          onClose();
                        }}
                        className="p-2 text-left hover:bg-[var(--subtle)] rounded-lg flex items-center justify-between text-xs font-mono-data transition-linear-fast"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[var(--ink)] truncate">{c.name}</div>
                          <div className="text-[10px] text-[var(--muted)] truncate">
                            {c.type} · {c.districtName}, {c.stateName}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Political Parties */}
              {matchedParties.length > 0 && (
                <div className="p-2">
                  <div className="px-2 py-1 text-[10px] font-mono-data uppercase tracking-wider text-[var(--muted)] flex items-center gap-1.5">
                    <Flag className="w-3 h-3" />
                    <span>Political Parties</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-1 py-1">
                    {matchedParties.map(party => (
                      <button
                        key={party.slug}
                        onClick={() => {
                          router.push(`/parties/${party.slug}`);
                          onClose();
                        }}
                        className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--subtle)] hover:border-[var(--ink)] text-xs font-mono-data flex items-center gap-1.5"
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: party.color_hex }}
                        />
                        <span className="font-bold text-[var(--ink)]">{party.abbreviation}</span>
                        <span className="text-[var(--muted)] text-[10px]">{party.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-2.5 bg-[var(--subtle)] border-t border-[var(--border)] text-[10px] font-mono-data text-[var(--muted)] flex items-center justify-between">
          <span>28 States · 8 UTs · {ALL_POLITICIANS.length} Leaders · {ALL_INDIA_CONSTITUENCIES.length} Seats</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
