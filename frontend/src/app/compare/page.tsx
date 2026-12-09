'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PartySymbol } from '@/components/PartySymbol';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { GroqContextExplainer } from '@/components/GroqContextExplainer';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile, DataIntegrityState } from '@/types/politician';
import { Scale, ArrowLeftRight, ArrowUpRight, ShieldCheck, Landmark, Briefcase, GraduationCap, FileCheck2 } from 'lucide-react';

function CompareContent() {
  const searchParams = useSearchParams();
  const c1Param = searchParams?.get('c1');
  const c2Param = searchParams?.get('c2');

  const [candidate1Id, setCandidate1Id] = useState<string>(() => {
    return c1Param || SAMPLE_POLITICIANS[0].id;
  });
  const [candidate2Id, setCandidate2Id] = useState<string>(() => {
    return c2Param || (SAMPLE_POLITICIANS.find(p => p.id !== (c1Param || SAMPLE_POLITICIANS[0].id))?.id || SAMPLE_POLITICIANS[3].id);
  });

  const candidate1 = SAMPLE_POLITICIANS.find(p => p.id === candidate1Id || p.slug === candidate1Id) || SAMPLE_POLITICIANS[0];
  const candidate2 = SAMPLE_POLITICIANS.find(p => p.id === candidate2Id || p.slug === candidate2Id) || SAMPLE_POLITICIANS[3];

  const handleSwap = () => {
    setCandidate1Id(candidate2.id);
    setCandidate2Id(candidate1.id);
  };

  const getTierLabel = (tier: string) => {
    switch (tier) {
      case 'TIER_1_NATIONAL':
        return 'Tier 1 · National Official';
      case 'TIER_2_STATE_REGIONAL':
        return 'Tier 2 · State & Parliamentary';
      case 'TIER_3_LOCAL_GRASSROOTS':
        return 'Tier 3 · Legislative Assembly';
      default:
        return 'Representative';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Candidate Comparison Engine' }]} />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                ProPublica Comparative Standard · Objective Sworn Ledger
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Candidate Comparison Engine
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Side-by-side evaluation grounded in sworn financial declarations, judicial records, and parliamentary sessional participation.
            </p>
          </div>

          <GroqContextExplainer
            contextType="comparison"
            candidate1Slug={candidate1.slug}
            candidate2Slug={candidate2.slug}
            buttonLabel="Explain Differences with Groq AI"
          />
        </div>

        {/* Institutional Zero Winner Rule Banner */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-xs font-mono-data text-[var(--ink-secondary)] leading-relaxed shadow-xs flex items-start gap-3">
          <Scale className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold text-[var(--ink)] uppercase tracking-wide mr-2">Institutional Rule: Zero Winner Standard</strong>
            NetaLens never declares winners, calculates moral scores, or recommends votes. Objective sworn metrics are displayed side-by-side for independent civic assessment.
          </div>
        </div>

        {/* Candidate Selector Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)] mb-1.5">
              Candidate A
            </label>
            <select
              value={candidate1Id}
              onChange={(e) => setCandidate1Id(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              {SAMPLE_POLITICIANS.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === candidate2Id}>
                  {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 flex justify-center">
            <button
              onClick={handleSwap}
              aria-label="Swap candidates"
              className="p-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--subtle)] transition-linear-fast shadow-xs"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:col-span-5 bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)] mb-1.5">
              Candidate B
            </label>
            <select
              value={candidate2Id}
              onChange={(e) => setCandidate2Id(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded-lg p-2 font-mono-data focus:outline-hidden"
            >
              {SAMPLE_POLITICIANS.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === candidate1Id}>
                  {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <div className="min-w-[580px]">
              
              {/* Candidate Headers */}
              <div className="grid grid-cols-2 divide-x divide-[var(--border)] border-b border-[var(--border)] bg-[var(--subtle)]">
                <div className="p-6 text-center space-y-2">
                  <div className="flex justify-center">
                    <PoliticianAvatar 
                      fullName={candidate1.fullName} 
                      partyColorHex={candidate1.partyColorHex} 
                      imageUrl={candidate1.photoUrl}
                      slug={candidate1.slug}
                      size="lg" 
                    />
                  </div>
                  <span 
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold text-white font-mono-data shadow-2xs"
                    style={{ backgroundColor: candidate1.partyColorHex }}
                  >
                    <PartySymbol partyAbbreviation={candidate1.partyAbbreviation} size={12} className="text-white" />
                    <span>{candidate1.partyAbbreviation}</span>
                  </span>
                  <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                    {candidate1.fullName}
                  </h3>
                  <p className="text-xs text-[var(--muted)] font-serif-civic">
                    {candidate1.vernacularName}
                  </p>
                  <p className="text-xs font-mono-data text-[var(--ink-secondary)]">
                    {candidate1.constituencyName} ({candidate1.constituencyType})
                  </p>
                </div>

                <div className="p-6 text-center space-y-2">
                  <div className="flex justify-center">
                    <PoliticianAvatar 
                      fullName={candidate2.fullName} 
                      partyColorHex={candidate2.partyColorHex} 
                      imageUrl={candidate2.photoUrl}
                      slug={candidate2.slug}
                      size="lg" 
                    />
                  </div>
                  <span 
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-bold text-white font-mono-data shadow-2xs"
                    style={{ backgroundColor: candidate2.partyColorHex }}
                  >
                    <PartySymbol partyAbbreviation={candidate2.partyAbbreviation} size={12} className="text-white" />
                    <span>{candidate2.partyAbbreviation}</span>
                  </span>
                  <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                    {candidate2.fullName}
                  </h3>
                  <p className="text-xs text-[var(--muted)] font-serif-civic">
                    {candidate2.vernacularName}
                  </p>
                  <p className="text-xs font-mono-data text-[var(--ink-secondary)]">
                    {candidate2.constituencyName} ({candidate2.constituencyType})
                  </p>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[var(--border)] text-xs font-mono-data">

                {/* Tier & Jurisdiction */}
                <div className="p-4 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Governance Tier &amp; Jurisdiction
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 text-[var(--ink)] font-semibold">{getTierLabel(candidate1.governanceTier)}</div>
                    <div className="px-4 text-[var(--ink)] font-semibold">{getTierLabel(candidate2.governanceTier)}</div>
                  </div>
                </div>

                {/* Declared Total Assets */}
                <div className="p-5 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Total Declared Assets (Form 26 Item 7 &amp; 8)
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 space-y-1">
                      <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                        {candidate1.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </div>
                      <div className="text-[11px] text-[var(--muted)]">
                        Mov: {candidate1.finances.movableAssetsSelf.formattedDisplay}
                      </div>
                    </div>
                    <div className="px-4 space-y-1">
                      <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                        {candidate2.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </div>
                      <div className="text-[11px] text-[var(--muted)]">
                        Mov: {candidate2.finances.movableAssetsSelf.formattedDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Liabilities */}
                <div className="p-4 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Declared Liabilities (Self) · Schedule Item 8
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 font-bold text-[var(--ink)] tabular-nums">
                      {candidate1.finances.totalLiabilitiesSelf.formattedDisplay}
                    </div>
                    <div className="px-4 font-bold text-[var(--ink)] tabular-nums">
                      {candidate2.finances.totalLiabilitiesSelf.formattedDisplay}
                    </div>
                  </div>
                </div>

                {/* Criminal Disclosures */}
                <div className="p-5 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Legal Declarations (Pending vs Convictions) · Item 5 &amp; 6
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 space-y-1">
                      <div className="font-bold text-sm text-[var(--ink)] tabular-nums">
                        {candidate1.legal.pendingCases.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)]">
                        {candidate1.legal.convictions.formattedDisplay}
                      </div>
                    </div>
                    <div className="px-4 space-y-1">
                      <div className="font-bold text-sm text-[var(--ink)] tabular-nums">
                        {candidate2.legal.pendingCases.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)]">
                        {candidate2.legal.convictions.formattedDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Education */}
                <div className="p-4 bg-[var(--canvas)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Educational Qualifications (Item 10)
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4">
                      <div className="font-bold text-xs text-[var(--ink)] font-serif-civic">
                        {candidate1.education.degree.value}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        {candidate1.education.institution.value} ({candidate1.education.declaredYear.value})
                      </div>
                    </div>
                    <div className="px-4">
                      <div className="font-bold text-xs text-[var(--ink)] font-serif-civic">
                        {candidate2.education.degree.value}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        {candidate2.education.institution.value} ({candidate2.education.declaredYear.value})
                      </div>
                    </div>
                  </div>
                </div>

                {/* Attendance */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Parliamentary Attendance (PRS MP Track)
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-4 font-bold text-sm text-[var(--ink)] tabular-nums">
                      {candidate1.legislative ? candidate1.legislative.attendancePercentage.formattedDisplay : 'Ministerial Exemption'}
                    </div>
                    <div className="px-4 font-bold text-sm text-[var(--ink)] tabular-nums">
                      {candidate2.legislative ? candidate2.legislative.attendancePercentage.formattedDisplay : 'Ministerial Exemption'}
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-5 bg-[var(--subtle)] border-t border-[var(--border)] grid grid-cols-2 divide-x divide-[var(--border)] text-center font-mono-data text-xs">
                <Link
                  href={`/politicians/${candidate1.slug}`}
                  className="px-4 py-2 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center justify-center gap-1 transition-linear-fast"
                >
                  <span>Inspect {candidate1.fullName.split(' ')[0]}&apos;s Full Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={`/politicians/${candidate2.slug}`}
                  className="px-4 py-2 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center justify-center gap-1 transition-linear-fast"
                >
                  <span>Inspect {candidate2.fullName.split(' ')[0]}&apos;s Full Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default function ComparePoliticiansPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--canvas)] flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--accent-amber)]" />
      </div>
    }>
      <CompareContent />
    </Suspense>
  );
}
