'use client';

import React from 'react';
import { Landmark, Briefcase, GraduationCap, FileCheck2 } from 'lucide-react';

export const ReportCardAnatomy: React.FC = () => {
  return (
    <section id="report-anatomy" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-navy)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Civic Transparency Architecture
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Anatomy of a Sworn Public Record
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            NetaLens avoids subjective scores or arbitrary ratings. Every profile is structured across four verified civic dimensions grounded in sworn affidavits and parliamentary records.
          </p>
        </div>

        {/* 4 Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Dimension 1 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                <span className="text-xs font-mono-data uppercase text-[var(--accent-amber)] font-semibold flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5" />
                  Dimension 01 · Sworn Wealth
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  ECI Form 26 Items 7 &amp; 8
                </span>
              </div>

              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic">
                Financial Ledger &amp; Asset Classification
              </h3>

              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Separates self-declared assets into movable holdings (bank deposits, shares, jewelry) and immovable property (agricultural, residential, commercial), while distinguishing candidate figures from family aggregates.
              </p>

              <div className="bg-[var(--subtle)] border border-[var(--border)] rounded-lg p-3 text-xs font-mono-data space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Movable Holdings:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">₹89.40 Crore</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Immovable Holdings:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">₹21.55 Crore</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Declared Liabilities:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">₹0 (Nil)</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
              Preserves exact declared values without coercive estimations.
            </div>
          </div>

          {/* Dimension 2 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                <span className="text-xs font-mono-data uppercase text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  Dimension 02 · Judicial Records
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  ECI Form 26 Items 5 &amp; 6
                </span>
              </div>

              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic">
                Legal Proceedings &amp; Penal Sections
              </h3>

              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Distinguishes pending charges from convictions under the Representation of the People Act. Outlines IPC sections, cognizability, and judicial stage without inferring guilt or innocence.
              </p>

              <div className="bg-[var(--subtle)] border border-[var(--border)] rounded-lg p-3 text-xs font-mono-data space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Court Convictions:</span>
                  <span className="font-semibold text-[var(--ink)]">0 Convictions</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Charges Framed by Court:</span>
                  <span className="font-semibold text-[var(--ink)]">0 Cases</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Cognizance / Pending Inquiries:</span>
                  <span className="font-semibold text-[var(--ink)]">1 Case (Section 188 IPC)</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
              Accompanied by plain-language legal definitions in English &amp; Hindi.
            </div>
          </div>

          {/* Dimension 3 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                <span className="text-xs font-mono-data uppercase text-[var(--accent-navy)] font-semibold flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Dimension 03 · Academic Credentials
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  ECI Form 26 Item 10
                </span>
              </div>

              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic">
                Educational Background &amp; Certifications
              </h3>

              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Full degree titles, awarding universities or boards, and graduation years sworn under oath. Discloses primary certificates directly from nomination schedules.
              </p>

              <div className="bg-[var(--subtle)] border border-[var(--border)] rounded-lg p-3 text-xs font-mono-data space-y-1">
                <p className="font-semibold text-[var(--ink)]">Bachelor of Science (B.Sc.)</p>
                <p className="text-[var(--muted)] text-[11px]">Bhavan&apos;s College, University of Mumbai (1971)</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
              Direct page reference cited for every academic claim.
            </div>
          </div>

          {/* Dimension 4 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                <span className="text-xs font-mono-data uppercase text-[var(--accent-emerald)] font-semibold flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Dimension 04 · Parliamentary Track
                </span>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  PRS Legislative Research
                </span>
              </div>

              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic">
                Legislative Activity &amp; Session Attendance
              </h3>

              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Official sessional metrics across Lok Sabha and Vidhan Sabha tenures: attendance percentages, debates participated, and questions raised compared against national averages.
              </p>

              <div className="bg-[var(--subtle)] border border-[var(--border)] rounded-lg p-3 text-xs font-mono-data space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Session Attendance:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">90.9% (Benchmark: 79%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Debates Participated:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">48 Debates</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Questions Posed:</span>
                  <span className="font-semibold text-[var(--ink)] tabular-nums">284 Questions</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)]">
              Ministers noted under constitutional convention exemptions.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
