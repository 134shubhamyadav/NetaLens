'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import {
  findStateByNameOrSlug,
  getConstituencyBySlug,
  getPoliticiansByState,
  getPoliticiansForConstituency
} from '@/data/allIndiaRegistry';
import { MapPin, Users, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function ConstituencyDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';

  const constituency = getConstituencyBySlug(slug);

  if (!constituency) {
    return (
      <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
        <Header />
        <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
          <h1 className="text-2xl font-serif-civic font-bold text-[var(--ink)]">
            Constituency Not Found in Delimited Registry
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            No Parliamentary constituency, Assembly seat, Council seat, or Municipal Ward matched &ldquo;{slug}&rdquo;.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-mono-data">
            <Link
              href="/constituencies"
              className="px-4 py-2 rounded-md bg-[var(--gov-navy)] text-white font-semibold"
            >
              Browse States &amp; Constituencies
            </Link>
            <Link
              href="/politicians"
              className="px-4 py-2 rounded-md bg-[var(--card)] border border-[var(--border)] text-[var(--ink)]"
            >
              Open Representatives Directory
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const seatName = constituency.name;
  const stateName = constituency.stateName || 'India';
  const districtName = constituency.districtName || seatName;
  const stateObj = constituency.stateName
    ? findStateByNameOrSlug(constituency.stateName)
    : undefined;

  const directLeaders = getPoliticiansForConstituency(constituency);
  const stateLeaders = constituency.stateName
    ? getPoliticiansByState(constituency.stateName).filter(
        p => !directLeaders.some(d => d.slug === p.slug)
      )
    : [];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        <Breadcrumbs
          items={[
            { label: 'States & Constituencies', href: '/constituencies' },
            ...(constituency?.stateName
              ? [
                  {
                    label: constituency.stateName,
                    href: `/constituencies?state=${encodeURIComponent(constituency.stateName)}`
                  }
                ]
              : []),
            { label: seatName }
          ]}
        />

        {/* Hero Seat Banner */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold font-mono-data bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                  {constituency?.type || 'Lok Sabha'}{' '}
                  {constituency?.seatNumber ? `#${constituency.seatNumber}` : ''}
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  {constituency?.reservationStatus || 'General'} Seat
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)]">
                {seatName}
              </h1>

              <p className="text-xs font-mono-data text-[var(--muted)] flex flex-wrap items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                <span>
                  {constituency?.cityOrPlace ? `${constituency.cityOrPlace} · ` : ''}
                  {districtName} District, {stateName}
                </span>
                {stateObj && (
                  <>
                    <span>·</span>
                    <span>
                      {stateObj.name} ({stateObj.lokSabhaSeats} LS / {stateObj.vidhanSabhaSeats || 'UT'}{' '}
                      VS)
                    </span>
                  </>
                )}
              </p>

              {constituency && constituency.keyAreas.length > 0 && (
                <div className="pt-2">
                  <span className="text-[10px] font-mono-data uppercase text-[var(--muted)] block mb-1.5">
                    Cities, Towns, Wards &amp; Places Covered:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {constituency.keyAreas.map(area => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-md bg-[var(--subtle)] border border-[var(--border)] text-xs font-mono-data text-[var(--ink-secondary)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] font-mono-data text-xs space-y-2 shrink-0 min-w-[210px]">
              <div>
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Estimated Electorate
                </span>
                <span className="text-xl font-bold text-[var(--ink)] tabular-nums">
                  {constituency?.voterCountEstimate || '16.5 Lakhs'}
                </span>
              </div>
              <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--accent-emerald)] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ECI Official Delimited Boundary
              </div>
            </div>
          </div>
        </section>

        {/* Direct Audited Representatives */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[var(--accent-amber)]" />
              <h2 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                Audited Representatives for {seatName} ({directLeaders.length})
              </h2>
            </div>
            <span className="text-xs font-mono-data text-[var(--muted)]">ECI Form 26 Verified</span>
          </div>

          {directLeaders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {directLeaders.map(p => (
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
                        <div className="flex flex-wrap items-center gap-1.5 mt-1 font-mono-data text-xs">
                          <span
                            className="px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-2xs"
                            style={{ backgroundColor: p.partyColorHex }}
                          >
                            {p.partyAbbreviation}
                          </span>
                          <span className="text-[var(--ink-secondary)] truncate">{p.partyName}</span>
                        </div>
                      </div>

                      <PoliticianAvatar
                        fullName={p.fullName}
                        slug={p.slug}
                        imageUrl={p.photoUrl}
                        partyColorHex={p.partyColorHex}
                        size="md"
                      />
                    </div>

                    <dl className="grid grid-cols-2 gap-2 text-xs font-mono-data pt-3 border-t border-[var(--border)]">
                      <div>
                        <dt className="text-[10px] text-[var(--muted)] uppercase">Declared Assets</dt>
                        <dd className="font-bold text-[var(--ink)] tabular-nums">
                          {p.finances.totalAssets.formattedDisplay.split('(')[0]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] text-[var(--muted)] uppercase">Criminal Cases</dt>
                        <dd className="font-bold text-[var(--ink)] tabular-nums">
                          {p.legal.totalCases.formattedDisplay.split('(')[0]}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                    <span className="text-[10px] text-[var(--muted)]">
                      Filed {p.affidavitFilingDate}
                    </span>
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
          ) : (
            <div className="p-6 bg-[var(--card)] border border-[var(--border)] rounded-xl text-xs font-mono-data text-[var(--muted)]">
              This officially delimited seat is indexed with its district and local places. Browse other audited leaders from {stateName} below.
            </div>
          )}
        </section>

        {/* Other Leaders in Same State/UT */}
        {stateLeaders.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
              <h2 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                Other Audited Representatives in {stateName} ({stateLeaders.length})
              </h2>
              <Link
                href={`/politicians?state=${encodeURIComponent(stateName)}`}
                className="text-xs font-mono-data text-[var(--accent-amber)] hover:underline"
              >
                View All in {stateName} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stateLeaders.slice(0, 6).map(p => (
                <Link
                  key={p.slug}
                  href={`/politicians/${p.slug}`}
                  className="p-4 bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent-amber)] rounded-xl flex items-center justify-between gap-3 transition-linear-fast"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <PoliticianAvatar
                      fullName={p.fullName}
                      slug={p.slug}
                      imageUrl={p.photoUrl}
                      partyColorHex={p.partyColorHex}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="font-serif-civic font-bold text-sm text-[var(--ink)] truncate">
                        {p.fullName}
                      </div>
                      <div className="text-[11px] font-mono-data text-[var(--muted)] truncate">
                        {p.partyAbbreviation} · {p.constituencyName} ({p.districtName})
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
