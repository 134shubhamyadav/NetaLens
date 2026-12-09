'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { fetchPartyDetail } from '@/lib/api';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { ShieldCheck, Users, Landmark, ExternalLink, ArrowUpRight, Calendar, Activity } from 'lucide-react';

export default function PartyProfilePage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [partyData, setPartyData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Normalize slug to party abbreviation
  const abbr = slug ? slug.toUpperCase().replace(/-/g, '') : 'BJP';

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchPartyDetail(slug)
      .then((data) => {
        if (data) {
          setPartyData(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  // Fallback associated politicians from sample data
  const associatedPoliticians = SAMPLE_POLITICIANS.filter((p) => {
    const pAbbr = p.partyAbbreviation.toUpperCase().replace(/[^A-Z]/g, '');
    const targetAbbr = abbr.replace(/[^A-Z]/g, '');
    return pAbbr.includes(targetAbbr) || targetAbbr.includes(pAbbr);
  });

  const partyName = partyData?.name || (abbr === 'BJP' ? 'Bharatiya Janata Party' : abbr.includes('INC') ? 'Indian National Congress' : abbr.includes('SS') ? 'Shiv Sena (Uddhav Balasaheb Thackeray)' : 'Political Party');
  const partyColor = partyData?.color_hex || (abbr === 'BJP' ? '#E06D14' : abbr.includes('INC') ? '#0078D4' : '#E65100');

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Breadcrumb */}
        <Breadcrumbs 
          items={[
            { label: 'Political Parties', href: '/parties' },
            { label: partyName }
          ]} 
        />

        {/* Hero Identity Banner */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div 
                className="w-16 h-16 rounded-xl flex items-center justify-center border shadow-sm shrink-0"
                style={{ backgroundColor: `${partyColor}15`, borderColor: `${partyColor}30` }}
              >
                <PartySymbol partyAbbreviation={abbr} size={36} />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span 
                    className="px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                    style={{ backgroundColor: partyColor }}
                  >
                    {partyData?.abbreviation || abbr}
                  </span>
                  <span className="text-xs font-mono-data text-[var(--muted)]">
                    ECI Recognized Status: <strong>{partyData?.eci_recognized_status || 'RECOGNIZED_PARTY'}</strong>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                  {partyName}
                </h1>

                <p className="text-xs font-mono-data text-[var(--muted)]">
                  Official Election Symbol: <strong>{partyData?.official_symbol_name || 'Lotus / Hand / Bow / Torch'}</strong>
                </p>
              </div>
            </div>

            <div className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] font-mono-data text-xs space-y-1 shrink-0">
              <span className="text-[10px] uppercase text-[var(--muted)] block">Electoral Strength</span>
              <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                {associatedPoliticians.length} Audited Candidates
              </div>
              <span className="text-[10px] text-[var(--accent-emerald)] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ECI Certified Party
              </span>
            </div>
          </div>

          {/* Ideology & Leadership Details */}
          <div className="mt-6 pt-6 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono-data">
            <div className="bg-[var(--subtle)] p-3.5 rounded-lg border border-[var(--border)]">
              <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">Guiding Political Ideology</span>
              <p className="text-[var(--ink)] font-sans">
                {partyData?.ideology || 'Constitutional democracy, public interest representation, and state federalism.'}
              </p>
            </div>
            <div className="bg-[var(--subtle)] p-3.5 rounded-lg border border-[var(--border)]">
              <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">Key Leadership</span>
              <p className="text-[var(--ink)] font-sans">
                {partyData?.leadership || 'President, Parliamentary Board, and Central Working Committee.'}
              </p>
            </div>
          </div>
        </section>

        {/* Section: Associated Representatives */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[var(--accent-amber)]" />
              <h2 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                Associated Elected Representatives ({associatedPoliticians.length})
              </h2>
            </div>
            <span className="text-xs font-mono-data text-[var(--muted)]">
              Sworn Form 26 Profiles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {associatedPoliticians.map((p) => (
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
                      <p className="text-xs font-mono-data text-[var(--ink-secondary)] mt-1">
                        {p.constituencyName} · {p.constituencyType}
                      </p>
                    </div>

                    <PoliticianAvatar
                      fullName={p.fullName}
                      partyColorHex={p.partyColorHex}
                      size="sm"
                    />
                  </div>

                  <div className="text-xs font-mono-data bg-[var(--subtle)] p-2 rounded-lg border border-[var(--border)] text-[var(--muted)]">
                    {p.currentDesignation}
                  </div>

                  <dl className="grid grid-cols-2 gap-2 text-xs font-mono-data pt-2 border-t border-[var(--border)]">
                    <div>
                      <dt className="text-[10px] text-[var(--muted)] uppercase">Assets</dt>
                      <dd className="font-bold text-[var(--ink)] tabular-nums">{p.finances.totalAssets.formattedDisplay.split('(')[0]}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-[var(--muted)] uppercase">Cases</dt>
                      <dd className="font-bold text-[var(--ink)] tabular-nums">{p.legal.totalCases.formattedDisplay.split('(')[0]}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 mt-3 border-t border-[var(--border)] flex justify-end">
                  <Link
                    href={`/politicians/${p.slug}`}
                    className="text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center gap-1 font-mono-data transition-linear-fast"
                  >
                    <span>View Dossier</span>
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
