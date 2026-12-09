'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { ALL_PARTIES, getPoliticiansForParty } from '@/data/allIndiaRegistry';
import { ArrowUpRight, Users, Search, MapPin } from 'lucide-react';

export default function PartiesDirectoryPage() {
  const [filterType, setFilterType] = useState<'ALL' | 'NATIONAL' | 'STATE'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const partiesWithCounts = useMemo(() => {
    return ALL_PARTIES.map(party => {
      const members = getPoliticiansForParty(party);
      return {
        ...party,
        politician_count: members.length
      };
    });
  }, []);

  const filtered = useMemo(() => {
    return partiesWithCounts.filter(p => {
      if (filterType === 'NATIONAL' && p.eci_recognized_status !== 'NATIONAL_PARTY') return false;
      if (filterType === 'STATE' && p.eci_recognized_status === 'NATIONAL_PARTY') return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        return (
          p.name.toLowerCase().includes(q) ||
          p.abbreviation.toLowerCase().includes(q) ||
          p.official_symbol_name.toLowerCase().includes(q) ||
          p.primary_states.some(st => st.toLowerCase().includes(q)) ||
          p.leadership.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [partiesWithCounts, filterType, searchQuery]);

  const nationalCount = partiesWithCounts.filter(
    p => p.eci_recognized_status === 'NATIONAL_PARTY'
  ).length;
  const stateCount = partiesWithCounts.length - nationalCount;

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        <Breadcrumbs items={[{ label: 'All-India Political Parties' }]} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                Election Commission of India Recognized Organizations Registry
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              All-India Political Parties Directory
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              All {nationalCount} ECI-recognized National Parties and {stateCount} major State &amp; Regional Parties across India with official election symbols, headquarters, primary states, and audited representatives.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start md:self-end bg-[var(--card)] p-1 rounded-lg border border-[var(--border)] font-mono-data text-xs">
            {[
              { id: 'ALL', label: `All (${partiesWithCounts.length})` },
              { id: 'NATIONAL', label: `National (${nationalCount})` },
              { id: 'STATE', label: `State & Regional (${stateCount})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id as 'ALL' | 'NATIONAL' | 'STATE')}
                className={`px-3 py-1 rounded transition-linear-fast cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold shadow-xs'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-96">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              placeholder="Search party name, symbol, state, or leader..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
            />
          </div>
          <div className="text-xs font-mono-data text-[var(--muted)]">
            Displaying <strong className="text-[var(--ink)]">{filtered.length}</strong> ECI parties
          </div>
        </div>

        {/* Parties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(party => {
            const color = party.color_hex || '#4B5563';

            return (
              <article
                key={party.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center border shadow-2xs"
                        style={{ backgroundColor: `${color}15`, borderColor: `${color}30` }}
                      >
                        <PartySymbol partyAbbreviation={party.abbreviation} size={14} />
                      </div>
                      <span
                        className="px-2 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                        style={{ backgroundColor: color }}
                      >
                        {party.abbreviation}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono-data uppercase px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)]">
                      {party.eci_recognized_status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)] group-hover:text-[var(--accent-amber)] transition-linear-fast leading-snug">
                      {party.name}
                    </h3>
                    <p className="text-xs text-[var(--muted)] font-mono-data mt-1">
                      Symbol: <strong className="text-[var(--ink)]">{party.official_symbol_name}</strong> · Est. {party.founded_year}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] font-mono-data mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[var(--accent-amber)] shrink-0" />
                      <span className="truncate">{party.primary_states.join(', ')}</span>
                    </p>
                  </div>

                  <div className="bg-[var(--subtle)] p-3 rounded-lg border border-[var(--border)] font-mono-data text-xs flex items-center justify-between">
                    <span className="text-[var(--muted)] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Audited Leaders:
                    </span>
                    <span className="font-bold text-[var(--ink)] tabular-nums">
                      {party.politician_count} Indexed
                    </span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                  <span className="text-[10px] text-[var(--muted)] truncate max-w-[50%]">
                    {party.headquarters.split(',')[0]}
                  </span>
                  <Link
                    href={`/parties/${party.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast shrink-0"
                  >
                    <span>Party Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
