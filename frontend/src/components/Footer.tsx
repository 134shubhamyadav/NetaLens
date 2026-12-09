'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, ShieldCheck, Scale } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--card)] text-[var(--ink-secondary)] border-t border-[var(--border)] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Supreme Court Judicial Citation Banner */}
        <div className="bg-[var(--subtle)] rounded-lg p-6 border border-[var(--border)] max-w-3xl shadow-xs">
          <div className="flex items-center gap-2 mb-2 text-[var(--accent-amber)]">
            <Scale className="w-4 h-4" />
            <span className="text-[11px] font-mono-data uppercase tracking-wider font-semibold">
              Constitutional Foundation
            </span>
          </div>
          <blockquote className="text-sm text-[var(--ink)] font-serif-civic italic leading-relaxed">
            &ldquo;The voter has a fundamental right under Article 19(1)(a) to know the antecedents, assets, liabilities, educational qualifications and criminal convictions of candidates contesting elections.&rdquo;
          </blockquote>
          <p className="text-xs text-[var(--muted)] font-mono-data tracking-wide pt-2">
            — Supreme Court of India (Union of India v. Association for Democratic Reforms, 2002)
          </p>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-4 text-xs font-mono-data">
          
          {/* Brand Info with Official Logo */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-7 rounded-md overflow-hidden bg-stone-900 border border-[var(--border)] shrink-0">
                <Image src="/logo.png" alt="NetaLens Logo" width={28} height={28} className="object-contain" />
              </div>
              <span className="font-bold text-base text-[var(--ink)] font-serif-civic">
                NetaLens (नेता लेंस)
              </span>
              <span className="text-[11px] text-[var(--muted)] font-mono-data hidden sm:inline">
                Civic Intelligence Directory
              </span>
            </div>

            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed font-sans max-w-sm">
              Converting street-level political posters into authenticated public records. Sourced directly from sworn Election Commission of India affidavits, MyNeta archives, and PRS parliamentary attendance records.
            </p>

            <p className="text-[11px] text-[var(--muted)]">
              All-India Coverage: 28 States, 8 Union Territories, 780+ Districts, Major Cities &amp; Constituencies
            </p>
          </div>

          {/* Sourced Authorities */}
          <div className="space-y-2">
            <p className="font-bold text-[var(--ink)] uppercase tracking-wider text-[11px]">
              Authoritative Sources
            </p>
            <ul className="space-y-1.5 text-[var(--ink-secondary)]">
              <li>
                <a
                  href="https://affidavit.eci.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] transition-linear-fast inline-flex items-center gap-1"
                >
                  <span>ECI Affidavits Portal</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[var(--muted)]" />
                </a>
              </li>
              <li>
                <a
                  href="https://myneta.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] transition-linear-fast inline-flex items-center gap-1"
                >
                  <span>ADR / MyNeta Archive</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[var(--muted)]" />
                </a>
              </li>
              <li>
                <a
                  href="https://prsindia.org/mptrack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] transition-linear-fast inline-flex items-center gap-1"
                >
                  <span>PRS Legislative Research</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[var(--muted)]" />
                </a>
              </li>
              <li>
                <a
                  href="https://sansad.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ink)] transition-linear-fast inline-flex items-center gap-1"
                >
                  <span>Digital Sansad Portal</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[var(--muted)]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Standards */}
          <div className="space-y-2">
            <p className="font-bold text-[var(--ink)] uppercase tracking-wider text-[11px]">
              Institutional Rules
            </p>
            <ul className="space-y-1.5 text-[var(--muted)]">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[var(--accent-emerald)]"></span>
                <span>Article 19(1)(a) Compliance</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[var(--accent-emerald)]"></span>
                <span>Six-State Data Integrity Model</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[var(--accent-emerald)]"></span>
                <span>The Zero-Winner Rule</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[var(--accent-emerald)]"></span>
                <span>Strict Ephemeral In-Memory OCR</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono-data text-[var(--muted)]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            NetaLens · Non-Partisan Civic Transparency Utility
          </span>
          <span>Zero voter telemetry collected or monetized</span>
        </div>

      </div>
    </footer>
  );
};
