'use client';

import React from 'react';
import { Camera, ArrowRight, ShieldCheck, Cpu, FileCheck } from 'lucide-react';

interface HowItWorksProps {
  onOpenScanner: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = ({ onOpenScanner }) => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-amber)]"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Verification Protocol
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            How NetaLens Works
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            From street campaign hoardings to sworn public records in three deterministic steps.
          </p>
        </div>

        {/* 3 Step Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Step 1 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-mono-data font-bold text-[var(--ink)]">
                  01
                </span>
                <Camera className="w-5 h-5 text-[var(--accent-navy)]" />
              </div>
              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic mb-2">
                Capture Campaign Poster
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Take a photograph of any political banner, hoarding, or pamphlet on your commute, or upload a photo from your device.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)] flex items-center justify-between">
              <span>Lighting &amp; angle tolerance</span>
              <span>Input Stage</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-mono-data font-bold text-[var(--ink)]">
                  02
                </span>
                <Cpu className="w-5 h-5 text-[var(--accent-amber)]" />
              </div>
              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic mb-2">
                Extract Visual &amp; Text Tokens
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                The optical model isolates candidate names, Devnagari and English party slogans, and registered symbols, querying the ECI candidate registry.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)] flex items-center justify-between">
              <span>Low-confidence guardrail (&lt;70%)</span>
              <span>OCR Pipeline</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-6 flex flex-col justify-between shadow-xs hover:border-[var(--border-strong)] transition-linear-fast">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-mono-data font-bold text-[var(--ink)]">
                  03
                </span>
                <FileCheck className="w-5 h-5 text-[var(--accent-emerald)]" />
              </div>
              <h3 className="text-lg font-bold text-[var(--ink)] font-serif-civic mb-2">
                Inspect Sworn Public Record
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Review verified assets, pending judicial cases vs convictions, educational credentials, and parliamentary sessional participation.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[var(--border)] text-[11px] font-mono-data text-[var(--muted)] flex items-center justify-between">
              <span>ECI Form 26 &amp; PRS Linked</span>
              <span>Dossier View</span>
            </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="mt-8">
          <button
            onClick={onOpenScanner}
            className="px-4 py-2 text-xs font-semibold font-mono-data bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 inline-flex items-center gap-2 transition-linear-fast shadow-xs"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Launch Poster Scanner</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
