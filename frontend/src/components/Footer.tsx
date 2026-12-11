'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { AshokaWheelEmblem } from './MotionPrimitives';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--card)] text-[var(--ink-secondary)] border-t border-[var(--border)] mt-8">
      <div className="gov-tricolor-bar" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
        {/* Constitutional Precedent Pull Quote (Clean Top/Bottom Hairlines, No Thick Left Bar) */}
        <div className="py-4 border-y border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-3 space-y-0.5">
            <p className="text-xs font-semibold text-[var(--gov-navy)] tracking-wide">
              Constitutional Mandate
            </p>
            <p className="text-xs text-[var(--muted)] font-mono-data">
              Article 19(1)(a) &middot; Supreme Court of India
            </p>
          </div>
          <div className="lg:col-span-9 space-y-1.5">
            <blockquote className="text-sm sm:text-base text-[var(--ink)] font-serif-civic italic leading-relaxed">
              &ldquo;The voter has a fundamental right under Article 19(1)(a) to know the antecedents, assets, liabilities, educational qualifications and criminal convictions of candidates contesting elections.&rdquo;
            </blockquote>
            <p className="text-xs text-[var(--muted)]">
              Union of India v. Association for Democratic Reforms (2002) &middot; Public Accountability Standard
            </p>
          </div>
        </div>

        {/* 4-Column Government Portal Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-sm">
          {/* Identity Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-[var(--ink)]">
              <AshokaWheelEmblem size={24} className="text-[var(--gov-navy)] shrink-0" />
              <span className="font-bold text-lg font-serif-civic">
                NetaLens
              </span>
              <span className="text-xs text-[var(--muted)] font-serif-civic">
                नेता लेंस
              </span>
            </div>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-sm">
              An independent, non-partisan All-India civic registry providing direct access to sworn Election Commission of India Form 26 affidavits, Digital Sansad parliamentary records, and verified local-body data across 28 States and 8 Union Territories.
            </p>

            <p className="text-xs text-[var(--muted)] font-mono-data">
              Zero-Winner Rule &middot; Zero Voter Tracking &middot; Open Public Citations
            </p>
          </div>

          {/* Citizen Portal Sections */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-[var(--ink)] tracking-wide">
              Citizen Services
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              <li>
                <Link href="/politicians" className="hover:text-[var(--gov-navy)] transition-colors">
                  Representatives Directory
                </Link>
              </li>
              <li>
                <Link href="/constituencies" className="hover:text-[var(--gov-navy)] transition-colors">
                  States, UTs &amp; Districts
                </Link>
              </li>
              <li>
                <Link href="/urban-local-bodies" className="hover:text-[var(--gov-navy)] transition-colors">
                  Nagarsevaks &amp; ULB Wards
                </Link>
              </li>
              <li>
                <Link href="/parties" className="hover:text-[var(--gov-navy)] transition-colors">
                  Recognized Parties
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-[var(--gov-navy)] transition-colors">
                  Side-by-Side Comparison
                </Link>
              </li>
              <li>
                <Link href="/scanner" className="hover:text-[var(--gov-navy)] transition-colors">
                  Campaign Poster Scanner
                </Link>
              </li>
            </ul>
          </div>

          {/* Legislative & Governance Archive */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[var(--ink)] tracking-wide">
              Civic Archives &amp; Standards
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              <li>
                <Link href="/news" className="hover:text-[var(--gov-navy)] transition-colors">
                  Parliament &amp; Assembly Debates
                </Link>
              </li>
              <li>
                <Link href="/activity" className="hover:text-[var(--gov-navy)] transition-colors">
                  Verified Activity Wire
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="hover:text-[var(--gov-navy)] transition-colors">
                  Methodology &amp; Data Integrity
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--gov-navy)] transition-colors">
                  About NetaLens Registry
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Government Portals */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[var(--ink)] tracking-wide">
              Primary Official Portals
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-secondary)]">
              {[
                { label: 'Election Commission of India (ECI)', url: 'https://www.eci.gov.in/' },
                { label: 'ECI Affidavit Portal (Form 26)', url: 'https://affidavit.eci.gov.in/' },
                { label: 'Digital Sansad (Parliament of India)', url: 'https://sansad.in/' },
                { label: 'eGramSwaraj (Panchayati Raj)', url: 'https://egramswaraj.gov.in/' },
                { label: 'PRS Legislative Research', url: 'https://prsindia.org/mptrack' }
              ].map(src => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--gov-navy)] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3 h-3 text-[var(--muted)] shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quiet Institutional Colophon & Independent Disclaimer */}
        <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <span>
            NetaLens Public Civic Registry &middot; Independent civic-information platform; not an official website of the Government of India or Election Commission of India.
          </span>
          <span className="font-mono-data">
            Sourced from ECI, Digital Sansad, State Legislatures, SECs &amp; MoPR
          </span>
        </div>
      </div>
    </footer>
  );
};
