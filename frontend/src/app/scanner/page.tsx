'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PosterSimulator } from '@/components/PosterSimulator';
import { ScanLine, ShieldCheck, Camera, Cpu, FileCheck } from 'lucide-react';

export default function PosterScannerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Poster Scanner & Computer Vision Pipeline' }]} />

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ScanLine className="w-4 h-4 text-[var(--accent-amber)]" />
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                Multimodal Optical Transcription &amp; Entity Grounding
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Campaign Poster Scanner
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Scan or upload street campaign banners, hoardings, or pamphlets. Isolates candidate faces, party symbols, and multilingual slogans, mapping them to sworn Election Commission records.
            </p>
          </div>

          <div className="text-xs font-mono-data text-[var(--muted)] bg-[var(--card)] p-3 rounded-lg border border-[var(--border)] shadow-xs">
            <span className="text-[var(--accent-emerald)] font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Ephemeral In-Memory OCR
            </span>
            <span className="text-[10px] block mt-0.5">Zero voter telemetry retained</span>
          </div>
        </div>

        {/* Poster Simulator Engine */}
        <PosterSimulator onSelectPolitician={(pol) => {
          if (typeof window !== 'undefined') {
            window.location.href = `/politicians/${pol.slug}`;
          }
        }} />

      </main>

      <Footer />
    </div>
  );
}
