'use client';

import React, { useState } from 'react';
import { Camera, Search, ArrowUpRight, ShieldCheck, Scale, FileText, Database } from 'lucide-react';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile } from '@/types/politician';

interface HeroProps {
  onOpenScanner: () => void;
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenScanner, onSelectPolitician }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredPoliticians = searchQuery.trim() === ''
    ? []
    : SAMPLE_POLITICIANS.filter(p =>
        p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.constituencyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.partyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.partyAbbreviation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.vernacularName.includes(searchQuery)
      );

  return (
    <section className="pt-10 pb-14 md:pt-16 md:pb-20 border-b border-[var(--border)] bg-[var(--card)] transition-linear-fast">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Headline & Value Proposition on Left, Live Executive Strip on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Mission, Headline & Action Center (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Constitutional Legal Eyebrow */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[var(--subtle)] border border-[var(--border)] text-[10px] sm:text-[11px] font-mono-data text-[var(--muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              <span className="uppercase tracking-wider font-semibold text-[var(--ink)]">Supreme Court Precedent</span>
              <span className="text-[var(--border-strong)]">·</span>
              <span>Article 19(1)(a) Voter Right to Know</span>
            </div>

            {/* Master Headline (Financial Times Serif Authority) */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ink)] font-serif-civic leading-[1.18]">
              Turning election campaign posters into verified public records.
            </h1>

            {/* Subtitle / Investigation Thesis */}
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed font-sans max-w-2xl">
              Every election, billions of rupees in campaign promises saturate public walls. NetaLens indexes the person behind the promises—cross-referencing sworn ECI Form 26 affidavits, criminal proceedings, and parliamentary performance.
            </p>

            {/* Quick Action Cluster */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
              <button
                onClick={onOpenScanner}
                className="px-5 py-2.5 text-xs font-semibold font-mono-data text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white rounded inline-flex items-center justify-center gap-2 transition-linear-fast shadow-xs cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Scan Campaign Poster</span>
              </button>

              <a
                href="#directory"
                className="px-5 py-2.5 text-xs font-medium font-mono-data text-[var(--ink)] bg-[var(--subtle)] hover:bg-[var(--border)] border border-[var(--border)] rounded inline-flex items-center justify-center gap-1.5 transition-linear-fast cursor-pointer"
              >
                <span>Browse 16-Leader Directory</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
              </a>

              <a
                href="#candidate-compare"
                className="px-4 py-2.5 text-xs font-medium font-mono-data text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)] rounded inline-flex items-center justify-center gap-1 transition-linear-fast cursor-pointer"
              >
                <span>Candidate Comparison</span>
              </a>
            </div>

            {/* Interactive Candidate Quick Search */}
            <div className="relative text-left pt-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by candidate, constituency, or party (e.g., Arvind Sawant, Mumbai South, BJP)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-9 pr-4 py-2 bg-[var(--subtle)] text-xs font-mono-data text-[var(--ink)] border border-[var(--border)] rounded focus:outline-hidden focus:bg-[var(--card)] focus:border-[var(--border-strong)] transition-linear-fast placeholder:text-[var(--muted)]"
                />
              </div>

              {/* Autocomplete Dropdown */}
              {isSearchFocused && filteredPoliticians.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--card)] border border-[var(--border)] rounded shadow-lg z-30 max-h-60 overflow-y-auto divide-y divide-[var(--border)]">
                  {filteredPoliticians.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectPolitician(p);
                        setIsSearchFocused(false);
                        setSearchQuery('');
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[var(--subtle)] flex items-center justify-between transition-linear-fast font-mono-data text-xs cursor-pointer"
                    >
                      <div>
                        <span className="font-semibold text-[var(--ink)]">
                          {p.fullName}
                        </span>
                        <span className="text-[var(--muted)] ml-2">
                          ({p.partyAbbreviation} · {p.constituencyName})
                        </span>
                      </div>
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold uppercase">
                        {p.governanceTier.replace(/_/g, ' ')}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Leader Jump Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono-data text-[var(--muted)]">
              <span>Quick inspect:</span>
              {[
                { name: 'Arvind Sawant', slug: 'arvind-sawant' },
                { name: 'Narendra Modi', slug: 'narendra-modi' },
                { name: 'Rahul Gandhi', slug: 'rahul-gandhi' },
                { name: 'Aaditya Thackeray', slug: 'aaditya-thackeray' },
                { name: 'Varsha Gaikwad', slug: 'varsha-gaikwad' },
              ].map((leader) => (
                <button
                  key={leader.slug}
                  onClick={() => {
                    const match = SAMPLE_POLITICIANS.find(p => p.slug === leader.slug);
                    if (match) onSelectPolitician(match);
                  }}
                  className="px-2 py-0.5 rounded bg-[var(--subtle)] hover:bg-[var(--border)] text-[var(--ink)] border border-[var(--border)] transition-linear-fast cursor-pointer"
                >
                  {leader.name}
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Bloomberg / Palantir Executive Intelligence Strip (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 sm:p-5 bg-[var(--subtle)] border border-[var(--border)] rounded-lg space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)] font-mono-data text-xs">
                <span className="font-semibold text-[var(--ink)] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-stone-700 dark:text-stone-300" />
                  Electoral Audit Telemetry
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Live & Synced
                </span>
              </div>

              {/* 4 Density Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[var(--card)] border border-[var(--border)] rounded space-y-0.5">
                  <span className="text-[10px] font-mono-data text-[var(--muted)] uppercase tracking-wider block">
                    Monitored Leaders
                  </span>
                  <span className="text-xl font-bold font-serif-civic text-[var(--ink)] block">
                    16 Profiles
                  </span>
                  <span className="text-[10px] font-mono-data text-[var(--muted)] block">
                    3 Tiers (National / MP / MLA)
                  </span>
                </div>

                <div className="p-3 bg-[var(--card)] border border-[var(--border)] rounded space-y-0.5">
                  <span className="text-[10px] font-mono-data text-[var(--muted)] uppercase tracking-wider block">
                    Audited Assets
                  </span>
                  <span className="text-xl font-bold font-serif-civic text-[var(--accent-amber)] block">
                    ₹1,240+ Cr
                  </span>
                  <span className="text-[10px] font-mono-data text-[var(--muted)] block">
                    Exact INR declared under oath
                  </span>
                </div>

                <div className="p-3 bg-[var(--card)] border border-[var(--border)] rounded space-y-0.5">
                  <span className="text-[10px] font-mono-data text-[var(--muted)] uppercase tracking-wider block">
                    Criminal Disclosures
                  </span>
                  <span className="text-xl font-bold font-serif-civic text-[var(--ink)] block">
                    28 Cases
                  </span>
                  <span className="text-[10px] font-mono-data text-[var(--muted)] block">
                    Itemized FIRs & trial stages
                  </span>
                </div>

                <div className="p-3 bg-[var(--card)] border border-[var(--border)] rounded space-y-0.5">
                  <span className="text-[10px] font-mono-data text-[var(--muted)] uppercase tracking-wider block">
                    Source Provenance
                  </span>
                  <span className="text-xl font-bold font-serif-civic text-emerald-600 dark:text-emerald-400 block">
                    100% Sourced
                  </span>
                  <span className="text-[10px] font-mono-data text-[var(--muted)] block">
                    Direct ECI Form 26 PDF URLs
                  </span>
                </div>
              </div>

              {/* Pilot Geographic Focus Ledger */}
              <div className="pt-2 border-t border-[var(--border)] space-y-2 text-xs font-mono-data">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[var(--muted)]">Active Regional Pilot:</span>
                  <span className="font-semibold text-[var(--ink)]">Mumbai Metropolitan Region</span>
                </div>
                <div className="flex flex-wrap gap-1 text-[10px]">
                  {['PC 31 South', 'PC 30 South Central', 'PC 29 North Central', 'PC 28 North East', 'PC 27 North West', 'PC 26 North'].map((pc, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 bg-[var(--card)] border border-[var(--border)] rounded text-[var(--ink-secondary)]">
                      {pc}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
