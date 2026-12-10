'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SourcingManifesto } from '@/components/SourcingManifesto';
import { ReportCardAnatomy } from '@/components/ReportCardAnatomy';
import { NationalRepresentativesBreakdown } from '@/components/NationalRepresentativesBreakdown';
import { Scale, ShieldCheck, Database, FileText, ExternalLink, Lock } from 'lucide-react';

export default function MethodologyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-12">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Data Sources & Methodology' }]} />

        {/* Supreme Court Precedent Header */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 mb-3 text-[var(--accent-amber)] font-mono-data text-xs font-semibold uppercase tracking-wider">
            <Scale className="w-4 h-4" />
            <span>Constitutional Mandate &middot; Article 19(1)(a)</span>
          </div>

          <blockquote className="text-xl sm:text-2xl font-serif-civic font-bold text-[var(--ink)] leading-snug">
            &ldquo;The voter has a fundamental right under Article 19(1)(a) to know the antecedents, assets, liabilities, educational qualifications and criminal convictions of candidates contesting elections.&rdquo;
          </blockquote>

          <p className="text-xs text-[var(--muted)] font-mono-data mt-3">
            — Supreme Court of India in <em>Union of India v. Association for Democratic Reforms</em> (2002) 5 SCC 294
          </p>
        </section>

        {/* 6-State Data Integrity Framework */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-serif-civic font-bold text-[var(--ink)]">
              The 6-State Data Integrity Architecture
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] mt-1 font-mono-data leading-relaxed">
              Standard data systems frequently coerce absent or non-applicable records into zero values. NetaLens forbids synthetic inference and classifies every civic metric into one of six explicit states:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono-data text-xs">
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">1. DECLARED_VALUE</span>
              <p className="text-[11px] text-[var(--muted)]">Strictly verified positive numerical amount stated under oath before an authorized magistrate.</p>
            </div>
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">2. DECLARED_ZERO</span>
              <p className="text-[11px] text-[var(--muted)]">Candidate explicitly swore &ldquo;Nil&rdquo; or zero for the schedule. Distinct from omission.</p>
            </div>
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--accent-amber)] block">3. NOT_DISCLOSED</span>
              <p className="text-[11px] text-[var(--muted)]">Schedule section left blank or omitted in candidate Form 26 filing.</p>
            </div>
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">4. NOT_APPLICABLE</span>
              <p className="text-[11px] text-[var(--muted)]">Legally inapplicable schedule (e.g. spouse assets for unmarried candidate).</p>
            </div>
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-[var(--ink)] block">5. NOT_REPORTED_BY_SOURCE</span>
              <p className="text-[11px] text-[var(--muted)]">Chamber average or benchmark not collected by authoritative source for specific role.</p>
            </div>
            <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
              <span className="font-bold text-rose-600 block">6. UNVERIFIED</span>
              <p className="text-[11px] text-[var(--muted)]">Under audit verification. Flagged to user until corroborated by primary record.</p>
            </div>
          </div>
        </section>

        {/* 2026 Consolidated National Representatives Scope & Anti-Double-Counting Standards */}
        <NationalRepresentativesBreakdown id="national-representatives-methodology" defaultTab="totals" />

        {/* Sourcing Manifesto Rules */}
        <SourcingManifesto />

        {/* Anatomy of Report Card */}
        <ReportCardAnatomy />

      </main>

      <Footer />
    </div>
  );
}
