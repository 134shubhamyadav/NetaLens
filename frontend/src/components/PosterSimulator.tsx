'use client';

import React, { useState } from 'react';
import { SAMPLE_POSTERS, SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile } from '@/types/politician';
import { 
  AlertTriangle, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  ScanLine
} from 'lucide-react';

interface PosterSimulatorProps {
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

export const PosterSimulator: React.FC<PosterSimulatorProps> = ({ onSelectPolitician }) => {
  const [selectedPosterId, setSelectedPosterId] = useState<string>('poster-1');
  const [simulatedConfidenceMode, setSimulatedConfidenceMode] = useState<'high' | 'uncertain'>('high');

  const currentPoster = SAMPLE_POSTERS.find(p => p.id === selectedPosterId) || SAMPLE_POSTERS[0];
  const matchedPolitician = SAMPLE_POLITICIANS.find(p => p.slug === currentPoster.matchedSlug) || SAMPLE_POLITICIANS[0];

  return (
    <section id="simulator" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Computer Vision &amp; Entity Resolution Pipeline
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Campaign Poster to Sworn Record
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            Multimodal feature extraction: candidate facial features, party symbols, and slogans mapped directly to authenticated Election Commission Form 26 records.
          </p>

          {/* Poster Selector */}
          <div className="pt-4 flex flex-wrap gap-2">
            {SAMPLE_POSTERS.map((poster) => (
              <button
                key={poster.id}
                onClick={() => setSelectedPosterId(poster.id)}
                className={`px-3 py-1.5 rounded text-xs font-mono-data transition-linear-fast ${
                  selectedPosterId === poster.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold shadow-xs'
                    : 'bg-[var(--card)] border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                }`}
              >
                {poster.candidateName.split(' ')[0]} ({poster.party.split(' ')[0]})
              </button>
            ))}

            <button
              onClick={() => setSimulatedConfidenceMode(simulatedConfidenceMode === 'high' ? 'uncertain' : 'high')}
              className={`px-3 py-1.5 rounded text-xs font-mono-data border transition-linear-fast inline-flex items-center gap-1.5 ${
                simulatedConfidenceMode === 'uncertain'
                  ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-amber)] font-medium'
                  : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{simulatedConfidenceMode === 'uncertain' ? 'Mode: Ambiguous Detection (<70%)' : 'Test Ambiguous Guardrail'}</span>
            </button>
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Poster Canvas (5 cols) */}
          <div className="lg:col-span-5 bg-[var(--card)] rounded-lg p-5 text-[var(--ink)] border border-[var(--border)] shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] text-xs font-mono-data text-[var(--muted)]">
              <span className="flex items-center gap-1.5 text-[var(--ink)] font-semibold">
                <ScanLine className="w-3.5 h-3.5 text-[var(--accent-navy)]" />
                Feature Extraction Canvas
              </span>
              <span>{currentPoster.area}</span>
            </div>

            {/* Poster Graphic Representation */}
            <div className="relative mt-4 aspect-4/5 rounded bg-[var(--subtle)] border border-[var(--border)] flex flex-col justify-between p-5 overflow-hidden">
              
              {/* Top Context */}
              <div className="relative z-10 space-y-1">
                <span className="inline-block px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[10px] text-[var(--ink)] font-mono-data">
                  {currentPoster.title}
                </span>
                <p className="text-xs text-[var(--ink-secondary)] italic">
                  &ldquo;{currentPoster.extractedSlogans[0]}&rdquo;
                </p>
              </div>

              {/* Bounding Box 1: Face Detection */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-44 h-44 border border-[var(--accent-amber)] rounded bg-[var(--accent-amber)]/5 flex flex-col justify-between p-2 pointer-events-none z-10">
                <div className="flex items-center justify-between text-[10px] bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] px-1.5 py-0.5 rounded font-mono-data">
                  <span>TARGET_FACE</span>
                  <span className="tabular-nums font-semibold">{simulatedConfidenceMode === 'uncertain' ? '64% (Review)' : `${currentPoster.confidenceScore}% (Match)`}</span>
                </div>
                <div className="text-[10px] text-center text-[var(--ink)] bg-[var(--card)]/90 border border-[var(--border)] rounded py-0.5 font-serif-civic">
                  {currentPoster.candidateName}
                </div>
              </div>

              {/* Bounding Box 2: Symbol Detection */}
              <div className="absolute bottom-16 right-4 w-32 h-16 border border-[var(--accent-navy)] rounded bg-[var(--accent-navy)]/5 p-1 flex flex-col justify-between pointer-events-none z-10">
                <span className="text-[9px] bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] px-1 py-0.5 rounded font-mono-data">
                  SYMBOL: {currentPoster.symbol.split(' ')[0]}
                </span>
                <span className="text-[9px] text-[var(--muted)] text-right px-1 font-mono-data">
                  ECI Registered
                </span>
              </div>

              {/* Bounding Box 3: Slogan OCR */}
              <div className="relative z-10 mt-auto pt-3 border-t border-[var(--border)]">
                <span className="inline-block text-[9px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
                  Transcribed Optical Tokens
                </span>
                <p className="text-xs text-[var(--ink)] bg-[var(--card)] p-2 rounded border border-[var(--border)] font-mono-data text-[11px] leading-relaxed">
                  {currentPoster.ocrTokens.join(' · ')}
                </p>
              </div>
            </div>

            {/* Canvas Footer */}
            <div className="mt-3 text-[11px] text-[var(--muted)] font-mono-data flex items-center justify-between">
              <span>Token Recognition Pipeline</span>
              <span className="text-[var(--accent-emerald)] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                ECI Roll Grounded
              </span>
            </div>
          </div>

          {/* Right Column: Matched Report Card (7 cols) */}
          <div className="lg:col-span-7">
            {simulatedConfidenceMode === 'uncertain' ? (
              <div className="bg-[var(--card)] border border-amber-500/30 rounded-lg p-6 space-y-4 shadow-xs">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-[var(--accent-amber)]" />
                    <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                      Ambiguous Match Guardrail (Confidence: 64%)
                    </h3>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                    Under NetaLens <strong>Data Integrity Rule #2</strong>, records are never automatically associated when confidence falls below the 70% threshold. Please confirm the intended candidate:
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-mono-data uppercase text-[var(--muted)] tracking-wide">
                    Potential Matches from ECI Electoral Roll:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SAMPLE_POLITICIANS.slice(0, 2).map((pol) => (
                      <div
                        key={pol.id}
                        className="bg-[var(--subtle)] p-3 rounded border border-[var(--border)] flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-[var(--ink)] font-serif-civic">{pol.fullName}</div>
                          <div className="text-[11px] text-[var(--muted)] font-mono-data">{pol.partyAbbreviation} · {pol.constituencyName}</div>
                        </div>
                        <button
                          onClick={() => {
                            setSimulatedConfidenceMode('high');
                            onSelectPolitician(pol);
                          }}
                          className="px-2.5 py-1 text-xs font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded font-semibold transition-linear-fast hover:opacity-90"
                        >
                          Confirm
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg overflow-hidden shadow-xs">
                {/* Header */}
                <div className="bg-[var(--subtle)] p-5 border-b border-[var(--border)]">
                  <div className="flex items-center justify-between text-xs font-mono-data text-[var(--muted)] mb-3">
                    <span className="text-[var(--ink)] font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                      ECI Form 26 Sworn Match
                    </span>
                    <span>Affidavit Filing: 2024</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)]">
                        {matchedPolitician.fullName}
                      </h3>
                      <p className="text-xs text-[var(--muted)] font-serif-civic mt-0.5">
                        {matchedPolitician.vernacularName} · {matchedPolitician.currentDesignation}
                      </p>
                      <div className="flex items-center gap-2 mt-2 font-mono-data text-xs">
                        <span 
                          className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                          style={{ backgroundColor: matchedPolitician.partyColorHex }}
                        >
                          {matchedPolitician.partyAbbreviation}
                        </span>
                        <span className="text-[var(--muted)]">·</span>
                        <span className="text-[var(--ink-secondary)]">
                          {matchedPolitician.constituencyName} ({matchedPolitician.constituencyType})
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectPolitician(matchedPolitician)}
                      className="px-3.5 py-1.5 text-xs font-semibold font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded hover:opacity-90 inline-flex items-center gap-1 shrink-0 transition-linear-fast shadow-xs"
                    >
                      <span>Full Record</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-data">
                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">Declared Assets</span>
                    <span className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {matchedPolitician.finances.totalAssets.formattedDisplay.split('(')[0]}
                    </span>
                    <div className="text-[11px] text-[var(--muted)] mt-2 space-y-0.5 border-t border-[var(--border)] pt-2">
                      <div className="flex justify-between">
                        <span>Movable:</span>
                        <span className="tabular-nums text-[var(--ink)]">{matchedPolitician.finances.movableAssetsSelf.formattedDisplay}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Immovable:</span>
                        <span className="tabular-nums text-[var(--ink)]">{matchedPolitician.finances.immovableAssetsSelf.formattedDisplay}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Liabilities:</span>
                        <span className="tabular-nums text-[var(--ink)]">{matchedPolitician.finances.totalLiabilitiesSelf.formattedDisplay}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">Criminal Cases</span>
                    <span className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {matchedPolitician.legal.totalCases.formattedDisplay.split('(')[0]}
                    </span>
                    <div className="text-[11px] text-[var(--muted)] mt-2 space-y-0.5 border-t border-[var(--border)] pt-2">
                      <div className="flex justify-between">
                        <span>Convictions:</span>
                        <span className="font-semibold text-[var(--ink)] tabular-nums">
                          {matchedPolitician.legal.convictions.formattedDisplay}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Charges:</span>
                        <span className="font-semibold text-[var(--ink)] tabular-nums">
                          {matchedPolitician.legal.pendingCases.formattedDisplay}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)] font-sans">
                    <span className="text-[10px] uppercase font-mono-data text-[var(--muted)] block mb-1">Education</span>
                    <p className="font-semibold text-[var(--ink)] text-xs">
                      {matchedPolitician.education.degree.value || matchedPolitician.education.degree.formattedDisplay}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] mt-0.5">
                      {matchedPolitician.education.institution.value} ({matchedPolitician.education.declaredYear.formattedDisplay})
                    </p>
                  </div>

                  <div className="p-3.5 rounded bg-[var(--subtle)] border border-[var(--border)]">
                    <span className="text-[10px] uppercase text-[var(--muted)] block mb-1">Parliamentary Performance</span>
                    {matchedPolitician.legislative ? (
                      <div>
                        <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                          {matchedPolitician.legislative.attendancePercentage.formattedDisplay} Attendance
                        </span>
                        <p className="text-[11px] text-[var(--muted)] mt-0.5">
                          {matchedPolitician.legislative.chamberDisplayName}
                        </p>
                      </div>
                    ) : (
                      <span className="text-[var(--muted)] text-xs">
                        {matchedPolitician.constituencyType === 'Vidhan Sabha' ? 'State Assembly Track' : 'Ministerial Exemption'}
                      </span>
                    )}
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
