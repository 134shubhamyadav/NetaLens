'use client';

import React, { useState } from 'react';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile, DataIntegrityState } from '@/types/politician';
import { Scale, ArrowUpRight, ArrowLeftRight, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface CandidateComparisonTeaserProps {
  onSelectPolitician: (politician: PoliticianProfile) => void;
  externalCandidate1Id?: string;
  externalCandidate2Id?: string;
}

export const CandidateComparisonTeaser: React.FC<CandidateComparisonTeaserProps> = ({ 
  onSelectPolitician,
  externalCandidate1Id,
  externalCandidate2Id
}) => {
  const [candidate1Id, setCandidate1Id] = useState<string>(SAMPLE_POLITICIANS[0].id);
  const [candidate2Id, setCandidate2Id] = useState<string>(SAMPLE_POLITICIANS[3].id);

  React.useEffect(() => {
    if (externalCandidate1Id) {
      setCandidate1Id(externalCandidate1Id);
    }
    if (externalCandidate2Id) {
      setCandidate2Id(externalCandidate2Id);
    }
  }, [externalCandidate1Id, externalCandidate2Id]);

  const candidate1 = SAMPLE_POLITICIANS.find(p => p.id === candidate1Id) || SAMPLE_POLITICIANS[0];
  const candidate2 = SAMPLE_POLITICIANS.find(p => p.id === candidate2Id) || SAMPLE_POLITICIANS[3];

  const handleSwap = () => {
    setCandidate1Id(candidate2.id);
    setCandidate2Id(candidate1.id);
  };

  const renderStateBadge = (state: DataIntegrityState) => {
    switch (state) {
      case 'DECLARED_ZERO':
        return (
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono-data bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)]">
            Declared Nil
          </span>
        );
      case 'NOT_APPLICABLE':
        return (
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono-data bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)]">
            Not Applicable
          </span>
        );
      case 'NOT_DISCLOSED':
        return (
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono-data bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20">
            Not Disclosed
          </span>
        );
      case 'NOT_REPORTED_BY_SOURCE':
        return (
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono-data bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)]">
            Not Tracked
          </span>
        );
      case 'UNVERIFIED':
        return (
          <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono-data bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            Unverified
          </span>
        );
      default:
        return null;
    }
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
    <section id="candidate-compare" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-navy)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Comparative Civic Ledger · Sourced Verification
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Candidate Comparison Engine
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            Side-by-side evaluation grounded in sworn financial declarations, judicial records, and parliamentary sessional logs.
          </p>
        </div>

        {/* The Institutional Zero Winner Rule Callout */}
        <div className="max-w-4xl mb-8 bg-[var(--card)] border border-[var(--border)] rounded-lg p-4 text-xs text-[var(--ink-secondary)] leading-relaxed font-mono-data shadow-xs flex items-start gap-3">
          <Scale className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold text-[var(--ink)] uppercase tracking-wide mr-2">Institutional Rule: Zero Winner Philosophy</strong>
            NetaLens never declares winners, calculates moral scores, or recommends votes. Objective sworn metrics are displayed side-by-side for independent civic assessment.
          </div>
        </div>

        {/* Candidate Selector Bar */}
        <div className="max-w-4xl mb-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 bg-[var(--card)] p-3.5 rounded-lg border border-[var(--border)] shadow-xs">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)] mb-1.5">
              Candidate A
            </label>
            <select
              value={candidate1Id}
              onChange={(e) => setCandidate1Id(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded p-2 font-mono-data focus:outline-hidden focus:border-[var(--border-active)]"
            >
              {SAMPLE_POLITICIANS.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === candidate2Id}>
                  {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="sm:col-span-2 flex justify-center">
            <button
              onClick={handleSwap}
              aria-label="Swap Candidates"
              className="p-2 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)] transition-linear-fast shadow-xs"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:col-span-5 bg-[var(--card)] p-3.5 rounded-lg border border-[var(--border)] shadow-xs">
            <label className="block text-[11px] font-mono-data uppercase text-[var(--muted)] mb-1.5">
              Candidate B
            </label>
            <select
              value={candidate2Id}
              onChange={(e) => setCandidate2Id(e.target.value)}
              className="w-full bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)] text-xs rounded p-2 font-mono-data focus:outline-hidden focus:border-[var(--border-active)]"
            >
              {SAMPLE_POLITICIANS.map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === candidate1Id}>
                  {p.fullName} ({p.partyAbbreviation} · {p.constituencyName})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="max-w-4xl bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <div className="min-w-[540px]">
              
              {/* Header row: Candidate names & parties */}
              <div className="grid grid-cols-2 divide-x divide-[var(--border)] border-b border-[var(--border)] bg-[var(--card)]">
                <div className="p-5 text-center">
                  <span 
                    className="inline-block px-2 py-0.5 rounded text-[11px] font-bold text-white font-mono-data mb-2"
                    style={{ backgroundColor: candidate1.partyColorHex }}
                  >
                    {candidate1.partyAbbreviation}
                  </span>
                  <h4 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    {candidate1.fullName}
                  </h4>
                  <p className="text-xs text-[var(--muted)] font-serif-civic mt-0.5">
                    {candidate1.vernacularName}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] font-mono-data mt-1">
                    {candidate1.constituencyName} ({candidate1.constituencyType})
                  </p>
                </div>

                <div className="p-5 text-center">
                  <span 
                    className="inline-block px-2 py-0.5 rounded text-[11px] font-bold text-white font-mono-data mb-2"
                    style={{ backgroundColor: candidate2.partyColorHex }}
                  >
                    {candidate2.partyAbbreviation}
                  </span>
                  <h4 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    {candidate2.fullName}
                  </h4>
                  <p className="text-xs text-[var(--muted)] font-serif-civic mt-0.5">
                    {candidate2.vernacularName}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] font-mono-data mt-1">
                    {candidate2.constituencyName} ({candidate2.constituencyType})
                  </p>
                </div>
              </div>

              {/* Metric Comparison Rows */}
              <div className="divide-y divide-[var(--border)] text-xs font-mono-data">

                {/* Metric: Governance Tier */}
                <div className="p-4 bg-[var(--subtle)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Governance Tier &amp; Jurisdiction
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3 text-[var(--ink)]">
                      {getTierLabel(candidate1.governanceTier)}
                    </div>
                    <div className="px-3 text-[var(--ink)]">
                      {getTierLabel(candidate2.governanceTier)}
                    </div>
                  </div>
                </div>

                {/* Metric: Total Assets */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Declared Assets (Self + Spouse + Dependents) · ECI Form 26
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3">
                      <div className="text-base font-bold text-[var(--ink)] tabular-nums">
                        {candidate1.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        Movable: {candidate1.finances.movableAssetsSelf.formattedDisplay}
                      </div>
                    </div>
                    <div className="px-3">
                      <div className="text-base font-bold text-[var(--ink)] tabular-nums">
                        {candidate2.finances.totalAssets.formattedDisplay.split('(')[0]}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        Movable: {candidate2.finances.movableAssetsSelf.formattedDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metric: Liabilities */}
                <div className="p-4 bg-[var(--subtle)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Declared Liabilities (Self) · Schedule Item 8
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3 space-y-1">
                      <div className="font-semibold text-[var(--ink)] tabular-nums">
                        {candidate1.finances.totalLiabilitiesSelf.formattedDisplay}
                      </div>
                      {renderStateBadge(candidate1.finances.totalLiabilitiesSelf.state)}
                    </div>
                    <div className="px-3 space-y-1">
                      <div className="font-semibold text-[var(--ink)] tabular-nums">
                        {candidate2.finances.totalLiabilitiesSelf.formattedDisplay}
                      </div>
                      {renderStateBadge(candidate2.finances.totalLiabilitiesSelf.state)}
                    </div>
                  </div>
                </div>

                {/* Metric: Criminal Cases */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Legal Declarations (Pending Charges vs Convictions) · Form 26 Item 5 &amp; 6
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3 space-y-1">
                      <div className="font-bold text-[var(--ink)] tabular-nums">
                        {candidate1.legal.pendingCases.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)]">
                        {candidate1.legal.convictions.formattedDisplay}
                      </div>
                    </div>
                    <div className="px-3 space-y-1">
                      <div className="font-bold text-[var(--ink)] tabular-nums">
                        {candidate2.legal.pendingCases.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--ink-secondary)]">
                        {candidate2.legal.convictions.formattedDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metric: Education */}
                <div className="p-4 bg-[var(--subtle)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Educational Qualifications · Schedule Item 10
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3">
                      <div className="font-semibold text-[var(--ink)] text-xs">
                        {candidate1.education.degree.value || candidate1.education.degree.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        {candidate1.education.institution.value} ({candidate1.education.declaredYear.formattedDisplay})
                      </div>
                    </div>
                    <div className="px-3">
                      <div className="font-semibold text-[var(--ink)] text-xs">
                        {candidate2.education.degree.value || candidate2.education.degree.formattedDisplay}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] mt-0.5">
                        {candidate2.education.institution.value} ({candidate2.education.declaredYear.formattedDisplay})
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metric: Legislative Track Record */}
                <div className="p-4 bg-[var(--card)]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Legislative Attendance &amp; Activity · PRS MP Track
                  </p>
                  <div className="grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                    <div className="px-3">
                      {candidate1.legislative ? (
                        <div>
                          <div className="text-sm font-bold text-[var(--ink)] tabular-nums">
                            {candidate1.legislative.attendancePercentage.formattedDisplay}
                          </div>
                          <div className="text-[10px] text-[var(--muted)] mt-0.5">
                            {candidate1.legislative.chamberDisplayName} (LS Avg: 79%)
                          </div>
                        </div>
                      ) : (
                        <span className="text-[var(--muted)] text-xs">
                          {candidate1.constituencyType === 'Vidhan Sabha' ? 'State Assembly Track' : 'Ministerial Exemption'}
                        </span>
                      )}
                    </div>
                    <div className="px-3">
                      {candidate2.legislative ? (
                        <div>
                          <div className="text-sm font-bold text-[var(--ink)] tabular-nums">
                            {candidate2.legislative.attendancePercentage.formattedDisplay}
                          </div>
                          <div className="text-[10px] text-[var(--muted)] mt-0.5">
                            {candidate2.legislative.chamberDisplayName} (LS Avg: 79%)
                          </div>
                        </div>
                      ) : (
                        <span className="text-[var(--muted)] text-xs">
                          {candidate2.constituencyType === 'Vidhan Sabha' ? 'State Assembly Track' : 'Ministerial Exemption'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Actions */}
              <div className="p-4 border-t border-[var(--border)] bg-[var(--subtle)] grid grid-cols-2 divide-x divide-[var(--border)] text-center">
                <button
                  onClick={() => onSelectPolitician(candidate1)}
                  className="px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:text-[var(--muted)] inline-flex items-center justify-center gap-1 font-mono-data transition-linear-fast"
                >
                  <span>Inspect {candidate1.fullName.split(' ')[0]}&apos;s Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onSelectPolitician(candidate2)}
                  className="px-3 py-1.5 text-xs font-semibold text-[var(--ink)] hover:text-[var(--muted)] inline-flex items-center justify-center gap-1 font-mono-data transition-linear-fast"
                >
                  <span>Inspect {candidate2.fullName.split(' ')[0]}&apos;s Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
