'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ShieldCheck, Scale, Eye, HeartHandshake, Compass, ArrowUpRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-10">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'About NetaLens' }]} />

        {/* Hero */}
        <div className="space-y-3 pb-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse"></span>
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Civic Technology Initiative
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
            About NetaLens (नेता लेंस)
          </h1>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed font-sans">
            Transforming Indian street-level political banners and campaign hoardings into authenticated public report cards grounded in sworn Election Commission affidavits and parliamentary attendance logs.
          </p>
        </div>

        {/* Mission Manifesto Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono-data text-xs">
          
          <div className="bg-[var(--card)] p-6 rounded-2xl border border-[var(--border)] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[var(--accent-amber)]">
              <Eye className="w-5 h-5" />
              <h2 className="text-sm font-bold uppercase font-serif-civic text-[var(--ink)]">
                The Information Asymmetry
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] font-sans leading-relaxed">
              Every election cycle, Indian cities and villages are blanketed with millions of political posters, flex hoardings, and party slogans. Yet the average citizen on their daily commute has no instant way to connect a face on a hoarding with their sworn assets, pending judicial cases, or legislative attendance.
            </p>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-2xl border border-[var(--border)] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-[var(--accent-emerald)]">
              <Scale className="w-5 h-5" />
              <h2 className="text-sm font-bold uppercase font-serif-civic text-[var(--ink)]">
                The Non-Partisan Standard
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] font-sans leading-relaxed">
              NetaLens operates under a strict Zero Winner rule. We never compute subjective voter scores, award letter grades, or endorse candidates. Objective sworn legal metrics are presented transparently so that citizens make sovereign, independent voting choices.
            </p>
          </div>

        </div>

        {/* Core Principles */}
        <section className="bg-[var(--card)] p-6 sm:p-8 rounded-2xl border border-[var(--border)] shadow-xs space-y-6">
          <h2 className="text-xl font-serif-civic font-bold text-[var(--ink)]">
            Our Foundational Commitments
          </h2>

          <div className="space-y-4 text-xs font-mono-data">
            <div className="flex items-start gap-3 pb-3 border-b border-[var(--border)]">
              <span className="font-bold text-[var(--accent-amber)] shrink-0">01</span>
              <div>
                <strong className="text-[var(--ink)] block mb-0.5">Article 19(1)(a) Constitutional Compliance</strong>
                <p className="text-[var(--muted)] font-sans">
                  The right of voters to know the antecedents of election candidates was enshrined by the Supreme Court in 2002. NetaLens serves as digital infrastructure for this constitutional guarantee.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pb-3 border-b border-[var(--border)]">
              <span className="font-bold text-[var(--accent-navy)] shrink-0">02</span>
              <div>
                <strong className="text-[var(--ink)] block mb-0.5">Authoritative Source Grounding</strong>
                <p className="text-[var(--muted)] font-sans">
                  All profiles originate from verified government publications: ECI Form 26 oath affidavits, Digital Sansad parliamentary journals, Maharashtra NeVA proceedings, and PRS Legislative Research archives.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="font-bold text-[var(--accent-emerald)] shrink-0">03</span>
              <div>
                <strong className="text-[var(--ink)] block mb-0.5">Absolute Citizen Privacy</strong>
                <p className="text-[var(--muted)] font-sans">
                  Zero personal tracking. Photographs taken for poster scanning are processed ephemerally in-memory. No facial biometrics, device fingerprints, or voter GPS logs are collected or stored.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Action Hub */}
        <div className="bg-[var(--subtle)] p-6 rounded-2xl border border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-data text-xs">
          <div>
            <h3 className="font-bold text-sm text-[var(--ink)] font-serif-civic">
              Explore Monitored Public Records
            </h3>
            <p className="text-[var(--muted)] mt-0.5">
              Access 16 verified profiles across Union, State, and Local tiers
            </p>
          </div>
          <Link
            href="/politicians"
            className="px-4 py-2 bg-[var(--ink)] text-[var(--canvas)] rounded-lg font-semibold inline-flex items-center gap-1.5 transition-linear-fast shadow-xs"
          >
            <span>Open Directory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
