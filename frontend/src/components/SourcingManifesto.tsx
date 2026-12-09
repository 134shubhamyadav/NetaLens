'use client';

import React from 'react';
import { ShieldCheck, FileCheck, Scale, Database, Lock, EyeOff } from 'lucide-react';

export const SourcingManifesto: React.FC = () => {
  return (
    <section id="sourcing" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Data Provenance Protocol
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Data Accuracy, Sources &amp; Neutrality
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            NetaLens operates under strict civic integrity rules. Primary legal records supersede algorithmic inference.
          </p>
        </div>

        {/* 6 Core Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">01</span>
              <FileCheck className="w-4 h-4 text-[var(--accent-emerald)]" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Constitutional Primary Sources Only
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Every data point originates from official sworn Form 26 affidavits submitted to the Election Commission of India (ECI), digitized ADR/MyNeta archives, or parliamentary secretariat registers.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">02</span>
              <Database className="w-4 h-4 text-[var(--accent-navy)]" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Immutable Citation &amp; Timestamps
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              Every record retains its audit trail: the exact affidavit filing date, the official ECI document URL, schedule page number, and the timestamp when last verified.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">03</span>
              <ShieldCheck className="w-4 h-4 text-[var(--accent-amber)]" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Missing Data is Never Coerced
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              If an affidavit schedule is omitted or legally exempt, it is explicitly classified as &quot;Not Disclosed in Affidavit&quot; or &quot;Not Applicable&quot;. Coercing missing records to zero is strictly prohibited.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">04</span>
              <Scale className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Strict Legal Precision
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              We categorically separate ongoing police FIRs, framed charges, and final judicial convictions. Under Indian jurisprudence, every individual is presumed innocent until proven guilty by a court of law.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">05</span>
              <Lock className="w-4 h-4 text-[var(--accent-navy)]" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Zero Subjective Scoring
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              NetaLens never awards letter grades, stars, or moral scores to candidates. All comparisons remain strictly objective so citizens make independent decisions.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-lg border border-[var(--border)] shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono-data font-bold text-[var(--ink)]">06</span>
              <EyeOff className="w-4 h-4 text-[var(--accent-emerald)]" />
            </div>
            <h3 className="font-bold text-[var(--ink)] text-base font-serif-civic mb-1">
              Zero Voter Telemetry
            </h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              No voter locations, search histories, or device identifiers are retained or tracked. Visual scans are processed ephemerally in-memory.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
