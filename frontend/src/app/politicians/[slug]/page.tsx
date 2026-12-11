'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { GroqContextExplainer } from '@/components/GroqContextExplainer';
import {
  toggleBookmark,
  isBookmarked,
  recordProfileView
} from '@/components/GamificationTracker';
import {
  getPoliticianBySlug,
  getPartyBySlug,
  slugifyName
} from '@/data/allIndiaRegistry';
import { PoliticianProfile, PoliticalActivity } from '@/types/politician';
import { fetchPoliticianActivities } from '@/lib/api';
import {
  Landmark,
  Briefcase,
  GraduationCap,
  FileCheck2,
  ExternalLink,
  ShieldCheck,
  CheckCircle,
  Bookmark,
  Scale,
  Activity,
  Share2,
  MapPin
} from 'lucide-react';

export default function PoliticianProfilePage() {
  const params = useParams();
  const slug = (params?.slug as string) || '';

  const [politician, setPolitician] = useState<PoliticianProfile | null>(() =>
    getPoliticianBySlug(slug) || null
  );
  const [activities, setActivities] = useState<PoliticalActivity[]>([]);
  const [activeTab, setActiveTab] = useState<
    'timeline' | 'finances' | 'legal' | 'legislative' | 'education' | 'news'
  >('timeline');
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const found = getPoliticianBySlug(slug) || null;
    setPolitician(found);
    setActiveTab('timeline');
    setActivities([]);
    recordProfileView(slug);
    setBookmarked(isBookmarked(slug));

    fetchPoliticianActivities(slug)
      .then(acts => {
        if (acts && Array.isArray(acts)) {
          setActivities(acts);
        }
      })
      .catch(() => {});
  }, [slug]);

  if (!politician) {
    return (
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col justify-between">
        <Header />
        <div className="max-w-xl mx-auto text-center py-24 px-4 font-mono-data">
          <h1 className="text-2xl font-bold font-serif-civic mb-2">
            Representative Record Not Found
          </h1>
          <p className="text-sm text-[var(--muted)] mb-6">
            The candidate identifier &ldquo;{slug}&rdquo; was not found in the All-India verified registry.
          </p>
          <Link
            href="/politicians"
            className="px-4 py-2 bg-[var(--ink)] text-[var(--canvas)] rounded-lg text-xs font-semibold"
          >
            Return to All-India Directory
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const pol = politician;
  const partyRecord = getPartyBySlug(pol.partyAbbreviation) || getPartyBySlug(pol.partyName);
  const seatSlug = slugifyName(pol.constituencyName);

  const handleBookmarkToggle = () => {
    const newState = toggleBookmark(pol.slug);
    setBookmarked(newState);
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Still show confirmation state gracefully if clipboard is fully locked
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const isVacant = pol.partyAbbreviation === 'VAC' || pol.fullName.toLowerCase().includes('vacant');
  const currentPeriodLabel = isVacant
    ? 'Currently Vacant'
    : pol.constituencyType === 'Municipal Body'
      ? pol.affidavitFilingDate && /^\d{4}/.test(pol.affidavitFilingDate)
        ? `${pol.affidavitFilingDate} Term`
        : 'Current Municipal Term'
      : pol.constituencyType === 'Lok Sabha'
        ? '18th Lok Sabha (2024 — Present)'
        : pol.constituencyType === 'Rajya Sabha'
          ? 'Serving Elected Term'
          : pol.constituencyType === 'Vidhan Parishad'
            ? 'Serving Council Term'
            : pol.constituencyType === 'Gram Panchayat'
              ? 'Current Panchayat Term'
              : 'Current Assembly Term';

  const careerTimeline = [
    {
      period: currentPeriodLabel,
      role: pol.currentDesignation,
      body: pol.legislative?.chamberDisplayName || pol.constituencyType,
      jurisdiction: [pol.constituencyName, pol.districtName, pol.stateName]
        .filter(Boolean)
        .join(', '),
      isCurrent: true
    },
    {
      period: 'Constitutional / Local Body',
      role:
        pol.constituencyType === 'Lok Sabha'
          ? 'House of the People — Union Parliament'
          : pol.constituencyType === 'Rajya Sabha'
            ? 'Council of States — Union Parliament (Elected)'
            : pol.constituencyType === 'Vidhan Parishad'
              ? `${pol.stateName || 'State'} Legislative Council (Vidhan Parishad)`
              : pol.constituencyType === 'Municipal Body'
                ? `Urban Local Body — ${pol.cityOrPlace || pol.districtName || 'Municipal Governance'}`
                : pol.constituencyType === 'Gram Panchayat'
                  ? 'Three-Tier Panchayati Raj Institution (Rural Local Body)'
                  : `${pol.stateName || 'State'} Legislative Assembly (Vidhan Sabha)`,
      body: pol.partyName,
      jurisdiction: `${pol.constituencyName}${pol.constituencyNumber ? ` (#${pol.constituencyNumber})` : ''}, ${pol.stateName || 'India'}`,
      isCurrent: false
    },
    {
      period: 'Affidavit Audit',
      role: pol.primaryAffidavitDocTitle,
      body: `Cycle: ${pol.affidavitFilingDate} · Last Audited ${pol.lastAuditedDate}`,
      jurisdiction: pol.verificationAuditSummary,
      isCurrent: false
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 animate-gov-fade-up"
      >
        {/* Breadcrumbs & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: 'Representatives Directory', href: '/politicians' },
              ...(pol.stateName
                ? [
                    {
                      label: pol.stateName,
                      href: `/politicians?state=${encodeURIComponent(pol.stateName)}`
                    }
                  ]
                : []),
              { label: pol.fullName }
            ]}
          />

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <Link
              href={`/compare?c1=${pol.slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-xs font-medium text-[var(--ink)] hover:border-[var(--gov-navy)] hover:text-[var(--gov-navy)] transition-linear-fast"
            >
              <Scale className="w-3.5 h-3.5 text-[var(--gov-navy)]" />
              <span>Compare Leader</span>
            </Link>

            <button
              type="button"
              onClick={handleBookmarkToggle}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border text-xs font-medium transition-linear-fast cursor-pointer ${
                bookmarked
                  ? 'bg-[var(--gov-navy-soft)] border-[var(--gov-navy)] text-[var(--gov-navy)] font-semibold'
                  : 'bg-[var(--card)] border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-[var(--gov-navy)]' : ''}`} />
              <span>{bookmarked ? 'Saved' : 'Save Dossier'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--card)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-linear-fast cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Hero Identity Official Dossier Header */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xs relative">
          <div className="h-1 w-full bg-[var(--gov-navy)]" aria-hidden="true" />
          <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start justify-between gap-6 relative z-10">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <PoliticianAvatar
                fullName={pol.fullName}
                partyColorHex={pol.partyColorHex}
                imageUrl={pol.photoUrl}
                slug={pol.slug}
                size="xl"
                className="shadow-sm ring-1 ring-[var(--border)]"
              />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {partyRecord ? (
                    <Link
                      href={`/parties/${partyRecord.slug}`}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs hover:opacity-90"
                      style={{ backgroundColor: pol.partyColorHex }}
                    >
                      <PartySymbol partyAbbreviation={pol.partyAbbreviation} size={11} />
                      <span>{pol.partyAbbreviation}</span>
                    </Link>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                      style={{ backgroundColor: pol.partyColorHex }}
                    >
                      <PartySymbol partyAbbreviation={pol.partyAbbreviation} size={11} />
                      <span>{pol.partyAbbreviation}</span>
                    </span>
                  )}

                  <span className="text-xs font-mono-data text-[var(--muted)]">{pol.partyName}</span>
                  <span className="text-[var(--muted)]">•</span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono-data bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                    {pol.governanceTier === 'TIER_1_NATIONAL'
                      ? 'Tier 1 · Union & National'
                      : pol.governanceTier === 'TIER_2_STATE_REGIONAL'
                        ? 'Tier 2 · CM, State & MP'
                        : 'Tier 3 · MLA & Local'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] leading-tight">
                  {pol.fullName}
                </h1>

                <p className="text-sm font-serif-civic text-[var(--muted)]">
                  {pol.vernacularName} • {pol.currentDesignation}
                </p>

                {/* Full Geography Strip */}
                <div className="text-xs font-mono-data text-[var(--ink-secondary)] flex flex-wrap items-center gap-2 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" />
                  <Link
                    href={`/constituencies/${seatSlug}`}
                    className="font-bold text-[var(--ink)] hover:text-[var(--accent-amber)] underline decoration-dotted"
                  >
                    {pol.constituencyName} ({pol.constituencyType})
                  </Link>
                  {pol.cityOrPlace && (
                    <>
                      <span>·</span>
                      <span>Place: {pol.cityOrPlace}</span>
                    </>
                  )}
                  {pol.districtName && (
                    <>
                      <span>·</span>
                      <span>District: {pol.districtName}</span>
                    </>
                  )}
                  {pol.stateName && (
                    <>
                      <span>·</span>
                      <Link
                        href={`/constituencies?state=${encodeURIComponent(pol.stateName)}`}
                        className="font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] hover:underline"
                      >
                        {pol.stateName}
                      </Link>
                    </>
                  )}
                </div>

                {pol.keyAreas && pol.keyAreas.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-mono-data uppercase text-[var(--muted)]">
                      Key Areas:
                    </span>
                    {pol.keyAreas.map(area => (
                      <span
                        key={area}
                        className="px-2 py-0.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[10px] font-mono-data text-[var(--ink-secondary)]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Audit Summary */}
            <div className="w-full md:w-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 shrink-0 min-w-[200px]">
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Declared Total Assets
                </span>
                <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.totalAssets.formattedDisplay.split('(')[0]}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Declared Legal Cases
                </span>
                <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.legal.totalCases.formattedDisplay.split('(')[0]}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Audit Verification
                </span>
                <span className="text-xs font-bold text-[var(--accent-emerald)] flex items-center gap-1 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Form 26 ({pol.affidavitFilingDate})
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section Tabs */}
        <div className="flex border-b border-[var(--border)] bg-[var(--card)] rounded-t-xl px-2 text-xs font-medium overflow-x-auto shadow-2xs">
          {[
            { id: 'timeline', label: 'Career & Jurisdiction' },
            { id: 'finances', label: 'Finances (Self & Spouse)' },
            { id: 'legal', label: 'Judicial Proceedings (Item 5 & 6)' },
            { id: 'legislative', label: 'Legislative Record' },
            { id: 'education', label: 'Education (Item 10)' },
            { id: 'news', label: `Verified Activities (${activities.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveTab(
                  tab.id as 'timeline' | 'finances' | 'legal' | 'legislative' | 'education' | 'news'
                )
              }
              className={`py-3.5 px-4 whitespace-nowrap border-b-2 transition-linear-fast cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[var(--gov-navy)] text-[var(--gov-navy)] bg-[var(--gov-navy-soft)]/50 font-semibold'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-2xs space-y-6 animate-gov-panel">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div>
                <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                  Public Office Timeline &amp; Audit Provenance
                </h3>
                <p className="text-xs text-[var(--muted)] font-mono-data mt-0.5">
                  {pol.age > 0 ? `Age: ${pol.age}` : 'Official Registry Record'} · Gender: {pol.gender} · Party Symbol: {pol.partySymbolName}
                </p>
              </div>
              <GroqContextExplainer
                contextType="profile"
                targetSlug={pol.slug}
                buttonLabel="Explain Profile with AI"
              />
            </div>

            <div className="relative pl-6 space-y-6 border-l-2 border-[var(--border)]">
              {careerTimeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <div
                    className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--card)] ${
                      item.isCurrent ? 'bg-[var(--accent-amber)]' : 'bg-[var(--muted)]'
                    }`}
                  />
                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono-data font-bold text-[var(--ink)]">
                        {item.role}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-[var(--card)] text-[var(--muted)] border border-[var(--border)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      <strong>Chamber / Body:</strong> {item.body}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] font-mono-data">
                      {item.jurisdiction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: FINANCES (SELF & SPOUSE) */}
        {activeTab === 'finances' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Landmark className="w-5 h-5 text-[var(--accent-amber)]" />
                <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                  Sworn Financial Ledger (Form 26 Item 7, 8 &amp; 9)
                </h3>
              </div>
              <GroqContextExplainer
                contextType="affidavit"
                targetSlug={pol.slug}
                buttonLabel="Explain Finances with AI"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono-data text-xs">
              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Movable Assets (Self)
                </span>
                <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.movableAssetsSelf.formattedDisplay}
                </div>
                <p className="text-[11px] text-[var(--muted)]">
                  Deposits, securities, bonds, gold, vehicles
                </p>
              </div>

              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Immovable Assets (Self)
                </span>
                <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.immovableAssetsSelf.formattedDisplay}
                </div>
                <p className="text-[11px] text-[var(--muted)]">
                  Agricultural, commercial &amp; residential property
                </p>
              </div>

              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Total Liabilities (Self)
                </span>
                <div className="text-xl font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.totalLiabilitiesSelf.formattedDisplay}
                </div>
                <p className="text-[11px] text-[var(--muted)]">
                  Bank loans, dues &amp; financial obligations
                </p>
              </div>

              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Movable Assets (Spouse)
                </span>
                <div className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.movableAssetsSpouse.formattedDisplay}
                </div>
                <span className="text-[10px] text-[var(--muted)] block">
                  State: {pol.finances.movableAssetsSpouse.state}
                </span>
              </div>

              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Immovable Assets (Spouse)
                </span>
                <div className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.immovableAssetsSpouse.formattedDisplay}
                </div>
                <span className="text-[10px] text-[var(--muted)] block">
                  State: {pol.finances.immovableAssetsSpouse.state}
                </span>
              </div>

              <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                <span className="text-[10px] uppercase text-[var(--muted)] block">
                  Declared Primary Income Source
                </span>
                <div className="text-sm font-bold text-[var(--ink)] font-sans">
                  {pol.finances.primaryIncomeSource.formattedDisplay}
                </div>
                <span className="text-[10px] text-[var(--muted)] block">
                  Spouse Liabilities: {pol.finances.totalLiabilitiesSpouse.formattedDisplay.split('(')[0]}
                </span>
              </div>
            </div>

            <div className="p-4 bg-[var(--subtle)] rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
              <div>
                <strong>Primary Legal Audit Trail:</strong> Figures sworn before a judicial magistrate in {pol.primaryAffidavitDocTitle}.
                <a
                  href={pol.primaryAffidavitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-[var(--ink)] underline font-mono-data font-semibold inline-flex items-center gap-1"
                >
                  <span>Inspect ECI Affidavit Source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LEGAL */}
        {activeTab === 'legal' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                  Legal Declarations &amp; Judicial Proceedings (Item 5 &amp; 6)
                </h3>
              </div>
              <GroqContextExplainer
                contextType="legal"
                targetSlug={pol.slug}
                buttonLabel="Explain Legal Record with AI"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-data text-xs">
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Total Cases</span>
                <span className="text-lg font-bold text-[var(--ink)]">
                  {pol.legal.totalCases.value !== null ? pol.legal.totalCases.value : 'Unverified'}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Pending</span>
                <span className="text-lg font-bold text-[var(--ink)]">
                  {pol.legal.pendingCases.value !== null ? pol.legal.pendingCases.value : 'Unverified'}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Charges Framed</span>
                <span className="text-lg font-bold text-[var(--ink)]">
                  {pol.legal.chargesFramed.value !== null ? pol.legal.chargesFramed.value : 'Unverified'}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)]">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Convictions</span>
                <span className="text-lg font-bold text-[var(--accent-emerald)]">
                  {pol.legal.convictions.value !== null ? pol.legal.convictions.value : 'Unverified'}
                </span>
              </div>
            </div>

            {pol.legal.cases.length === 0 ? (
              <div
                className={`p-6 rounded-xl flex items-start gap-3 border ${
                  pol.legal.totalCases.value === null
                    ? 'bg-[var(--subtle)] border-[var(--border)]'
                    : 'bg-emerald-500/10 border-emerald-500/20'
                }`}
              >
                {pol.legal.totalCases.value === null ? (
                  <ShieldCheck className="w-5 h-5 text-[var(--accent-amber)] shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                )}
                <div>
                  <h4
                    className={`font-bold text-sm font-mono-data ${
                      pol.legal.totalCases.value === null
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--accent-emerald)]'
                    }`}
                  >
                    {pol.legal.totalCases.value === null
                      ? pol.legal.totalCases.formattedDisplay
                      : pol.legal.totalCases.value === 0
                        ? 'Zero Criminal Cases Declared (Item 5 & 6)'
                        : `${pol.legal.totalCases.value} Pending Case(s) Declared · ${pol.legal.convictions.value ?? 0} Convictions`}
                  </h4>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {pol.legal.totalCases.value === null
                      ? 'Centralized ECI Form 26 court schedules are not uniformly digitized for this tier or recent filing cycle. Inspect the primary State Election Commission, ECI, or official portal directly for certified nomination affidavits.'
                      : "Under Indian constitutional jurisprudence, pending criminal allegations are distinct from framed charges and judicial convictions. Refer to the candidate's sworn ECI Form 26 filing for full court docket numbers."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {pol.legal.cases.map((c, i) => (
                  <div
                    key={i}
                    className="p-5 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3 text-xs font-mono-data"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[var(--ink)]">
                        {c.section} ({c.act})
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20">
                        {c.isConviction ? 'Convicted' : 'Pending / Pre-Trial Stage'}
                      </span>
                    </div>
                    <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                      {c.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[var(--muted)] pt-2 border-t border-[var(--border)]">
                      <div>
                        Court: <strong>{c.courtDetails || 'Competent Magistrate Court'}</strong>
                      </div>
                      <div>
                        Case No.: <strong>{c.caseNumber || 'Declared in Form 26'}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LEGISLATIVE */}
        {activeTab === 'legislative' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[var(--accent-emerald)]" />
                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Legislative Participation ({pol.legislative?.chamberDisplayName || pol.constituencyType})
                  </h3>
                  <p className="text-xs font-mono-data text-[var(--muted)]">
                    Term: {pol.legislative?.term || 'Current Term'} · Period:{' '}
                    {pol.legislative?.reportingPeriod || 'Active Legislative Session'}
                  </p>
                </div>
              </div>
              <GroqContextExplainer
                contextType="legislative"
                targetSlug={pol.slug}
                buttonLabel="Explain Legislative Track"
              />
            </div>

            {pol.legislative ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono-data text-xs">
                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1.5">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">
                      Sessional Attendance
                    </span>
                    <div className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.attendancePercentage.formattedDisplay}
                    </div>
                    {pol.legislative.chamberAverageAttendance && (
                      <p className="text-[10px] text-[var(--muted)]">
                        Chamber Avg: {pol.legislative.chamberAverageAttendance}%
                      </p>
                    )}
                  </div>

                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1.5">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">
                      Debates Participated
                    </span>
                    <div className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.debatesCount.formattedDisplay}
                    </div>
                    {pol.legislative.chamberAverageDebates && (
                      <p className="text-[10px] text-[var(--muted)]">
                        National Avg: {pol.legislative.chamberAverageDebates}
                      </p>
                    )}
                  </div>

                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1.5">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">
                      Questions Tabled
                    </span>
                    <div className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.questionsAsked.formattedDisplay}
                    </div>
                    {pol.legislative.chamberAverageQuestions && (
                      <p className="text-[10px] text-[var(--muted)]">
                        National Avg: {pol.legislative.chamberAverageQuestions}
                      </p>
                    )}
                  </div>

                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-1.5">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">
                      Private Member Bills
                    </span>
                    <div className="text-lg font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.privateMemberBills.formattedDisplay}
                    </div>
                  </div>
                </div>

                {pol.legislative.notes && (
                  <div className="p-4 bg-[var(--subtle)] rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] font-sans leading-relaxed">
                    <strong>Source Note:</strong> {pol.legislative.notes}
                  </div>
                )}
              </>
            ) : (
              <div className="p-4 bg-[var(--subtle)] rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] font-sans leading-relaxed">
                <strong>Source Transparency Notice:</strong> Standardized sessional attendance and debate registers are not uniformly digitized by PRS Legislative Research for this state assembly or civic body. Verified ECI Form 26 financial and legal schedules remain fully accessible in the tabs above.
              </div>
            )}
          </div>
        )}

        {/* TAB 5: EDUCATION */}
        {activeTab === 'education' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[var(--border)]">
              <GraduationCap className="w-5 h-5 text-[var(--accent-navy)]" />
              <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                Educational Background (Form 26 Item 10)
              </h3>
            </div>

            <div className="bg-[var(--subtle)] p-5 rounded-xl border border-[var(--border)] space-y-2">
              <h4 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                {pol.education.degree.value || pol.education.degree.formattedDisplay}
              </h4>
              <p className="text-xs text-[var(--ink-secondary)]">
                {pol.education.institution.value || pol.education.institution.formattedDisplay} (
                {pol.education.declaredYear.formattedDisplay})
              </p>
              <div className="pt-2 border-t border-[var(--border)] text-[10px] font-mono-data text-[var(--muted)]">
                Sworn Citation: {pol.education.degree.sourceDocTitle} (
                {pol.education.degree.sourcePageOrItem})
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ACTIVITIES */}
        {activeTab === 'news' && (
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-[var(--accent-amber)]" />
                <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                  Verified Public Activities &amp; Records ({activities.length})
                </h3>
              </div>
              <span className="text-xs font-mono-data text-[var(--muted)]">
                ECI · PIB · Digital Sansad · NeVA
              </span>
            </div>

            {activities.length === 0 ? (
              <div className="p-6 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3 text-xs">
                <p className="font-serif-civic font-bold text-sm text-[var(--ink)]">
                  No standalone press or debate briefings are indexed yet for {pol.fullName}
                </p>
                <p className="text-[var(--ink-secondary)] leading-relaxed">
                  NetaLens only attaches verified primary records from Digital Sansad, PIB, ECI, State Assemblies (NeVA), and State Election Commissions—never unverified social media posts. You can inspect official filings directly via the links below:
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1 font-mono-data">
                  <a
                    href={pol.primaryAffidavitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-md bg-[var(--gov-navy)] text-white font-semibold inline-flex items-center gap-1.5 hover:opacity-90"
                  >
                    <span>Open Official Portal Record</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/activity"
                    className="px-3.5 py-2 rounded-md bg-[var(--card)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--gov-navy)] font-medium"
                  >
                    Browse All-India Activity Timeline
                  </Link>
                  <Link
                    href="/news"
                    className="px-3.5 py-2 rounded-md bg-[var(--card)] border border-[var(--border)] text-[var(--ink)] hover:border-[var(--gov-navy)] font-medium"
                  >
                    Parliamentary &amp; Civic Updates
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {activities.map(act => (
                  <article
                    key={act.id}
                    className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-2 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono-data text-[10px]">
                        <span className="px-2 py-0.5 rounded font-bold uppercase bg-[var(--card)] text-[var(--ink)] border border-[var(--border)]">
                          {act.activity_type.replace(/_/g, ' ')}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[var(--card)] text-[var(--ink-secondary)] border border-[var(--border)]">
                          {act.category}
                        </span>
                      </div>
                      <time className="text-[11px] font-mono-data text-[var(--muted)]">
                        {new Date(act.published_at).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </time>
                    </div>

                    <h4 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                      {act.title}
                    </h4>

                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      {act.summary}
                    </p>

                    <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-data text-[var(--muted)]">
                      <span>Source: {act.source_publisher}</span>
                      {act.source_url && (
                        <a
                          href={act.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ink)] font-semibold hover:underline"
                        >
                          <span>Official Record</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
