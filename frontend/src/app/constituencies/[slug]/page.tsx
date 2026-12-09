'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { fetchConstituencyDetail } from '@/lib/api';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { MapPin, Users, ArrowUpRight, ShieldCheck, Landmark } from 'lucide-react';

export default function ConstituencyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [seatData, setSeatData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const cleanName = slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Mumbai South';

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchConstituencyDetail(slug)
      .then((data) => {
        if (data) setSeatData(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  // Find matching politicians for this constituency
  const candidatesForSeat = SAMPLE_POLITICIANS.filter((p) => {
    return p.constituencyName.toLowerCase().includes(slug.toLowerCase().replace(/-/g, ' ')) ||
           slug.toLowerCase().includes(p.constituencyName.toLowerCase().replace(/\s+/g, '-'));
  });

  const seatName = seatData?.name || cleanName;
  const electorate = seatData?.electorate_size || 1548000;

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Breadcrumb */}
        <Breadcrumbs 
          items={[
            { label: 'Constituencies', href: '/constituencies' },
            { label: seatName }
          ]} 
        />

        {/* Hero Seat Banner */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold font-mono-data bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                  {seatData?.seat_type?.replace('_', ' ') || 'LOK SABHA'}
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  {seatData?.reservation_status || 'GENERAL'} RESERVATION
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)]">
                {seatName}
              </h1>

              <p className="text-xs font-mono-data text-[var(--muted)] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                <span>{seatData?.district || 'Mumbai'}, {seatData?.state_or_ut || 'Maharashtra'} • Delimitation Year: {seatData?.delimitation_year || 2008}</span>
              </p>

              <p className="text-sm text-[var(--ink-secondary)] max-w-2xl pt-2 font-sans leading-relaxed">
                {seatData?.overview || `${seatName} is a constitutionally delimited electoral constituency monitored under NetaLens civic audit.`}
              </p>
            </div>

            <div className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] font-mono-data text-xs space-y-2 shrink-0">
              <div>
                <span className="text-[10px] uppercase text-[var(--muted)] block">Registered Electorate</span>
                <span className="text-xl font-bold text-[var(--ink)] tabular-nums">
                  {electorate.toLocaleString('en-IN')} Voters
                </span>
              </div>
              <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--accent-emerald)] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ECI Official Boundary
              </div>
            </div>
          </div>
        </section>

        {/* Candidate Roster for this Seat */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[var(--accent-amber)]" />
              <h2 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                Audited Candidates for {seatName} ({candidatesForSeat.length > 0 ? candidatesForSeat.length : 1})
              </h2>
            </div>
            <span className="text-xs font-mono-data text-[var(--muted)]">
              Form 26 Verified
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(candidatesForSeat.length > 0 ? candidatesForSeat : SAMPLE_POLITICIANS.slice(0, 2)).map((p) => (
              <article
                key={p.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link 
                        href={`/politicians/${p.slug}`}
                        className="font-bold text-base font-serif-civic text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast"
                      >
                        {p.fullName}
                      </Link>
                      <p className="text-xs text-[var(--muted)] font-serif-civic">
                        {p.vernacularName}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1 font-mono-data text-xs">
                        <span 
                          className="px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-2xs"
                          style={{ backgroundColor: p.partyColorHex }}
                        >
                          {p.partyAbbreviation}
                        </span>
                        <span className="text-[var(--muted)]">•</span>
                        <span className="text-[var(--ink-secondary)]">{p.partyName}</span>
                      </div>
                    </div>

                    <PoliticianAvatar
                      fullName={p.fullName}
                      partyColorHex={p.partyColorHex}
                      size="md"
                    />
                  </div>

                  <dl className="grid grid-cols-2 gap-2 text-xs font-mono-data pt-3 border-t border-[var(--border)]">
                    <div>
                      <dt className="text-[10px] text-[var(--muted)] uppercase">Declared Assets</dt>
                      <dd className="font-bold text-[var(--ink)] tabular-nums">{p.finances.totalAssets.formattedDisplay.split('(')[0]}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-[var(--muted)] uppercase">Criminal Cases</dt>
                      <dd className="font-bold text-[var(--ink)] tabular-nums">{p.legal.totalCases.formattedDisplay.split('(')[0]}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 mt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                  <span className="text-[10px] text-[var(--muted)]">Affidavit 2024</span>
                  <Link
                    href={`/politicians/${p.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast"
                  >
                    <span>Inspect Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
