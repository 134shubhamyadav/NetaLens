'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { getPartyBySlug, getPoliticiansForParty } from '@/data/allIndiaRegistry';
import { ShieldCheck, Users, ArrowUpRight, MapPin } from 'lucide-react';

export default function PartyProfilePage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 36;

  const party = getPartyBySlug(slug);

  const associatedPoliticians = useMemo(
    () => (party ? getPoliticiansForParty(party) : []),
    [party]
  );

  const totalPages = Math.max(1, Math.ceil(associatedPoliticians.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedPoliticians = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return associatedPoliticians.slice(start, start + PAGE_SIZE);
  }, [associatedPoliticians, safePage]);

  if (!party) {
    return (
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col justify-between">
        <Header />
        <div className="max-w-xl mx-auto text-center py-24 px-4 font-mono-data">
          <h1 className="text-2xl font-bold font-serif-civic mb-2">Political Party Not Found</h1>
          <p className="text-sm text-[var(--muted)] mb-6">
            The party identifier &ldquo;{slug}&rdquo; was not found in the ECI recognized registry.
          </p>
          <Link
            href="/parties"
            className="px-4 py-2 bg-[var(--ink)] text-[var(--canvas)] rounded-lg text-xs font-semibold"
          >
            Return to All Parties
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const partyColor = party.color_hex || '#4B5563';

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Political Parties', href: '/parties' },
            { label: party.name }
          ]}
        />

        {/* Hero Identity Banner */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <PartySymbol
                partyAbbreviation={party.abbreviation}
                partySlug={party.slug}
                partyName={party.name}
                size={64}
                withFrame
              />

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                    style={{ backgroundColor: partyColor }}
                  >
                    {party.abbreviation}
                  </span>
                  <span className="text-xs font-mono-data text-[var(--muted)]">
                    {party.eci_recognized_status.replace(/_/g, ' ')} · Founded {party.founded_year}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif-civic font-bold text-[var(--ink)]">
                  {party.name}
                </h1>

                <p className="text-xs font-mono-data text-[var(--muted)]">
                  Official Election Symbol:{' '}
                  <strong className="text-[var(--ink)]">{party.official_symbol_name}</strong> · HQ:{' '}
                  {party.headquarters}
                </p>

                <p className="text-xs font-mono-data text-[var(--ink-secondary)] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" />
                  <span>Primary Presence: {party.primary_states.join(', ')}</span>
                </p>
              </div>
            </div>

            <div className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] font-mono-data text-xs space-y-1 shrink-0 min-w-[200px]">
              <span className="text-[10px] uppercase text-[var(--muted)] block">
                Registry Roster
              </span>
              <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                {associatedPoliticians.length.toLocaleString('en-IN')} Verified Leaders
              </div>
              <span className="text-[10px] text-[var(--accent-emerald)] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ECI Recognized Organization
              </span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono-data">
            <div className="bg-[var(--subtle)] p-3.5 rounded-lg border border-[var(--border)]">
              <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                Guiding Platform &amp; Ideology
              </span>
              <p className="text-[var(--ink)] font-sans leading-relaxed">{party.ideology}</p>
            </div>
            <div className="bg-[var(--subtle)] p-3.5 rounded-lg border border-[var(--border)]">
              <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">
                Key National / State Leadership
              </span>
              <p className="text-[var(--ink)] font-sans leading-relaxed">{party.leadership}</p>
            </div>
          </div>
        </section>

        {/* Associated Representatives */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[var(--accent-amber)]" />
              <h2 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                Associated Elected Representatives (
                {associatedPoliticians.length.toLocaleString('en-IN')})
              </h2>
            </div>
            <Link
              href={`/politicians?party=${encodeURIComponent(party.abbreviation)}`}
              className="text-xs font-mono-data font-semibold text-[var(--gov-navy)] hover:underline inline-flex items-center gap-1"
            >
              <span>Filter in Full Directory</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {paginatedPoliticians.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedPoliticians.map(p => (
                  <article
                    key={p.id}
                    className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            href={`/politicians/${p.slug}`}
                            className="font-bold text-base font-serif-civic text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast block"
                          >
                            {p.fullName}
                          </Link>
                          <p className="text-xs text-[var(--muted)] font-serif-civic">
                            {p.vernacularName}
                          </p>
                          <p className="text-xs font-mono-data text-[var(--ink-secondary)] mt-1">
                            {p.constituencyName} ({p.constituencyType})
                          </p>
                          <p className="text-[10px] font-mono-data text-[var(--muted)]">
                            {p.districtName ? `${p.districtName}, ` : ''}
                            {p.stateName}
                          </p>
                        </div>

                        <PoliticianAvatar
                          fullName={p.fullName}
                          slug={p.slug}
                          imageUrl={p.photoUrl}
                          partyColorHex={p.partyColorHex}
                          size="sm"
                        />
                      </div>

                      <div className="text-xs font-mono-data bg-[var(--subtle)] p-2 rounded-lg border border-[var(--border)] text-[var(--muted)] line-clamp-2">
                        {p.currentDesignation}
                      </div>

                      <dl className="grid grid-cols-2 gap-2 text-xs font-mono-data pt-2 border-t border-[var(--border)]">
                        <div>
                          <dt className="text-[10px] text-[var(--muted)] uppercase">Assets</dt>
                          <dd className="font-bold text-[var(--ink)] tabular-nums">
                            {p.finances.totalAssets.state === 'NOT_REPORTED_BY_SOURCE'
                              ? 'ECI Form 26'
                              : p.finances.totalAssets.formattedDisplay.split('(')[0]}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] text-[var(--muted)] uppercase">Cases</dt>
                          <dd className="font-bold text-[var(--ink)] tabular-nums">
                            {p.legal.totalCases.state === 'NOT_REPORTED_BY_SOURCE'
                              ? 'See Affidavit'
                              : p.legal.totalCases.formattedDisplay.split('(')[0]}
                          </dd>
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

              {totalPages > 1 && (
                <div className="flex items-center justify-between bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-xs font-mono-data">
                  <span className="text-[var(--muted)] tabular-nums">
                    Page <strong className="text-[var(--ink)]">{safePage}</strong> of{' '}
                    <strong className="text-[var(--ink)]">{totalPages}</strong> &middot;{' '}
                    {associatedPoliticians.length.toLocaleString('en-IN')} representatives
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--subtle)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--border)] cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      className="px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--gov-navy)] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 bg-[var(--card)] border border-[var(--border)] rounded-xl text-center text-xs font-mono-data text-[var(--muted)]">
              Party organization metadata is verified against ECI records. Individual representative filings are updated continuously.
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
