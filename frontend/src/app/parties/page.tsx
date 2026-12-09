'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { fetchParties } from '@/lib/api';
import { ShieldCheck, ArrowUpRight, Users, Landmark } from 'lucide-react';

interface PartyItem {
  id: string;
  name: string;
  abbreviation: string;
  eci_recognized_status: string;
  official_symbol_name: string;
  color_hex?: string;
  politician_count: number;
}

const FALLBACK_PARTIES: PartyItem[] = [
  {
    id: 'bjp',
    name: 'Bharatiya Janata Party',
    abbreviation: 'BJP',
    eci_recognized_status: 'NATIONAL_PARTY',
    official_symbol_name: 'Lotus',
    color_hex: '#E06D14',
    politician_count: 6
  },
  {
    id: 'inc',
    name: 'Indian National Congress',
    abbreviation: 'INC',
    eci_recognized_status: 'NATIONAL_PARTY',
    official_symbol_name: 'Hand',
    color_hex: '#0078D4',
    politician_count: 3
  },
  {
    id: 'ss-ubt',
    name: 'Shiv Sena (Uddhav Balasaheb Thackeray)',
    abbreviation: 'SS(UBT)',
    eci_recognized_status: 'STATE_PARTY',
    official_symbol_name: 'Flaming Torch (Mashal)',
    color_hex: '#E65100',
    politician_count: 3
  },
  {
    id: 'shs',
    name: 'Shiv Sena',
    abbreviation: 'SHS',
    eci_recognized_status: 'STATE_PARTY',
    official_symbol_name: 'Bow and Arrow',
    color_hex: '#F97316',
    politician_count: 3
  },
  {
    id: 'ncp',
    name: 'Nationalist Congress Party',
    abbreviation: 'NCP',
    eci_recognized_status: 'STATE_PARTY',
    official_symbol_name: 'Clock',
    color_hex: '#0047AB',
    politician_count: 1
  }
];

export default function PartiesDirectoryPage() {
  const [parties, setParties] = useState<PartyItem[]>(FALLBACK_PARTIES);
  const [filterType, setFilterType] = useState<string>('ALL');

  useEffect(() => {
    fetchParties()
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setParties(data);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = parties.filter((p) => {
    if (filterType === 'NATIONAL') return p.eci_recognized_status.includes('NATIONAL');
    if (filterType === 'STATE') return p.eci_recognized_status.includes('STATE');
    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Political Parties' }]} />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                ECI Recognized Organizations Registry
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Political Parties Directory
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Official recognized political parties, election symbols, recognized state/national status, and affiliated elected representatives.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 self-start md:self-end bg-[var(--card)] p-1 rounded-lg border border-[var(--border)] font-mono-data text-xs">
            {['ALL', 'NATIONAL', 'STATE'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded transition-linear-fast ${
                  filterType === type
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold shadow-xs'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {type === 'ALL' ? 'All Parties' : `${type.charAt(0) + type.slice(1).toLowerCase()} Parties`}
              </button>
            ))}
          </div>
        </div>

        {/* Parties Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((party) => {
            const slug = party.abbreviation.toLowerCase().replace(/[^a-z0-9]/g, '-');
            const color = party.color_hex || '#4B5563';

            return (
              <article
                key={party.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Top Bar: Symbol & Recognition Badge */}
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center border shadow-2xs"
                        style={{ backgroundColor: `${color}15`, borderColor: `${color}30` }}
                      >
                        <PartySymbol partyAbbreviation={party.abbreviation} size={18} />
                      </div>
                      <span 
                        className="px-2 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                        style={{ backgroundColor: color }}
                      >
                        {party.abbreviation}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono-data uppercase px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)]">
                      {party.eci_recognized_status.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Party Name */}
                  <div>
                    <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)] group-hover:text-[var(--accent-amber)] transition-linear-fast leading-snug">
                      {party.name}
                    </h3>
                    <p className="text-xs text-[var(--muted)] font-mono-data mt-1">
                      ECI Registered Symbol: <strong>{party.official_symbol_name}</strong>
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="bg-[var(--subtle)] p-3 rounded-lg border border-[var(--border)] font-mono-data text-xs flex items-center justify-between">
                    <span className="text-[var(--muted)] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Audited Representatives:
                    </span>
                    <span className="font-bold text-[var(--ink)] tabular-nums">
                      {party.politician_count} Monitored
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                  <span className="text-[10px] text-[var(--muted)]">ECI Validated</span>
                  <Link
                    href={`/parties/${slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast"
                  >
                    <span>Inspect Party Dossier</span>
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
