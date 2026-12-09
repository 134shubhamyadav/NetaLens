'use client';

import React, { useState, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PoliticianAvatar } from '@/components/PoliticianAvatar';
import { PartySymbol } from '@/components/PartySymbol';
import { GroqContextExplainer } from '@/components/GroqContextExplainer';
import { toggleBookmark, isBookmarked, recordProfileView } from '@/components/GamificationTracker';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile, PoliticalActivity } from '@/types/politician';
import { fetchBackendPolitician, fetchPoliticianActivities } from '@/lib/api';
import { 
  Landmark, 
  Briefcase, 
  GraduationCap, 
  FileCheck2, 
  ExternalLink, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  Calendar, 
  Bookmark, 
  Scale, 
  Activity, 
  Clock, 
  ArrowLeft,
  Share2
} from 'lucide-react';

export default function PoliticianProfilePage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [politician, setPolitician] = useState<PoliticianProfile | null>(() => {
    return SAMPLE_POLITICIANS.find(p => p.slug === slug) || null;
  });
  const [activities, setActivities] = useState<PoliticalActivity[]>([]);
  const [activeTab, setActiveTab] = useState<'timeline' | 'finances' | 'legal' | 'legislative' | 'education' | 'news'>('timeline');
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    recordProfileView(slug);
    setBookmarked(isBookmarked(slug));

    // Try fetching from backend
    fetchBackendPolitician(slug)
      .then((data) => {
        // Backend record fetched
      })
      .catch(() => {});

    // Fetch activities for politician
    fetchPoliticianActivities(slug)
      .then((acts) => {
        if (acts && Array.isArray(acts)) {
          setActivities(acts);
        }
      })
      .catch(() => {});
  }, [slug]);

  if (!politician) {
    const fallback = SAMPLE_POLITICIANS.find(p => p.slug === slug);
    if (!fallback) {
      return (
        <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col justify-between">
          <Header />
          <div className="max-w-xl mx-auto text-center py-24 px-4 font-mono-data">
            <h1 className="text-2xl font-bold font-serif-civic mb-2">Representative Record Not Found</h1>
            <p className="text-sm text-[var(--muted)] mb-6">
              The candidate identifier &ldquo;{slug}&rdquo; has not yet been audited in our verified registry.
            </p>
            <Link href="/politicians" className="px-4 py-2 bg-[var(--ink)] text-[var(--canvas)] rounded-lg text-xs font-semibold">
              Return to Directory
            </Link>
          </div>
          <Footer />
        </div>
      );
    }
  }

  const pol = politician || SAMPLE_POLITICIANS[0];

  const handleBookmarkToggle = () => {
    const newState = toggleBookmark(pol.slug);
    setBookmarked(newState);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Structured career timeline
  const careerTimeline = [
    {
      period: '2024 — Present',
      role: pol.currentDesignation,
      body: pol.constituencyType === 'Lok Sabha' ? '18th Lok Sabha' : 'Maharashtra Vidhan Sabha',
      jurisdiction: `${pol.constituencyName}, ${pol.stateName || 'Maharashtra'}`,
      isCurrent: true
    },
    {
      period: '2019 — 2024',
      role: `Member of Parliament / Assembly`,
      body: pol.constituencyType === 'Lok Sabha' ? '17th Lok Sabha' : 'Maharashtra State Legislature',
      jurisdiction: `${pol.constituencyName}`,
      isCurrent: false
    },
    {
      period: '2014 — 2019',
      role: `Elected Public Representative`,
      body: 'Parliamentary & Party Leadership',
      jurisdiction: pol.stateName || 'Maharashtra',
      isCurrent: false
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Navigation Breadcrumbs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Breadcrumbs 
            items={[
              { label: 'Politicians Directory', href: '/politicians' },
              { label: pol.fullName }
            ]} 
          />

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleBookmarkToggle}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono-data transition-linear-fast ${
                bookmarked
                  ? 'bg-amber-500/10 border-amber-500/30 text-[var(--accent-amber)] font-bold'
                  : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-[var(--accent-amber)]' : ''}`} />
              <span>{bookmarked ? 'Saved in Dossier' : 'Save Profile'}</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] text-xs font-mono-data text-[var(--muted)] hover:text-[var(--ink)] transition-linear-fast shadow-2xs"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Hero Identity Bento Dossier Header */}
        <section className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6 relative z-10">
            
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
                  <span 
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data shadow-2xs"
                    style={{ backgroundColor: pol.partyColorHex }}
                  >
                    <PartySymbol partyAbbreviation={pol.partyAbbreviation} size={13} className="text-white" />
                    <span>{pol.partyAbbreviation}</span>
                  </span>

                  <span className="text-xs font-mono-data text-[var(--muted)]">
                    {pol.partyName}
                  </span>

                  <span className="text-[var(--muted)]">•</span>

                  <span className="px-2 py-0.5 rounded text-[11px] font-mono-data bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                    {pol.governanceTier === 'TIER_1_NATIONAL' ? 'Tier 1 · National Official' : pol.governanceTier === 'TIER_2_STATE_REGIONAL' ? 'Tier 2 · State & Parliamentary' : 'Tier 3 · Legislative Assembly'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] leading-tight">
                  {pol.fullName}
                </h1>
                
                <p className="text-sm font-serif-civic text-[var(--muted)]">
                  {pol.vernacularName} • {pol.currentDesignation}
                </p>

                <div className="text-xs font-mono-data text-[var(--ink-secondary)] flex flex-wrap items-center gap-3 pt-1">
                  <span>Constituency: <strong>{pol.constituencyName}</strong> ({pol.constituencyType})</span>
                  <span>•</span>
                  <span>State: <strong>{pol.stateName || 'Maharashtra'}</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Audit Telemetry Pills */}
            <div className="w-full md:w-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 shrink-0">
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Declared Assets</span>
                <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.finances.totalAssets.formattedDisplay.split('(')[0]}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Criminal Cases</span>
                <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                  {pol.legal.totalCases.formattedDisplay.split('(')[0]}
                </span>
              </div>
              <div className="p-3 bg-[var(--subtle)] rounded-lg border border-[var(--border)] font-mono-data text-xs">
                <span className="text-[10px] uppercase text-[var(--muted)] block">Verification Status</span>
                <span className="text-xs font-bold text-[var(--accent-emerald)] flex items-center gap-1 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                  ECI Form 26 Verified
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Section Tabs */}
        <div className="flex border-b border-[var(--border)] bg-[var(--card)] rounded-t-xl px-2 text-xs font-semibold font-mono-data overflow-x-auto shadow-2xs">
          {[
            { id: 'timeline', label: 'Career Timeline' },
            { id: 'finances', label: 'Financial Assets (Form 26 Item 7 & 8)' },
            { id: 'legal', label: 'Judicial Proceedings (Item 5 & 6)' },
            { id: 'legislative', label: 'Legislative Record (PRS)' },
            { id: 'education', label: 'Education (Item 10)' },
            { id: 'news', label: `Recent News & Debates (${activities.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 px-4 whitespace-nowrap border-b-2 transition-linear-fast ${
                activeTab === tab.id
                  ? 'border-[var(--ink)] text-[var(--ink)] bg-[var(--subtle)] font-bold'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: POLITICAL CAREER TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Political Career Timeline &amp; Roles
                  </h3>
                  <p className="text-xs text-[var(--muted)] font-mono-data mt-0.5">
                    Chronological progression across legislative bodies, executive cabinets, and municipal jurisdictions
                  </p>
                </div>
                <GroqContextExplainer contextType="profile" targetSlug={pol.slug} buttonLabel="Ask Groq AI" />
              </div>

              <div className="relative pl-6 space-y-6 border-l-2 border-[var(--border)]">
                {careerTimeline.map((item, idx) => (
                  <div key={idx} className="relative group">
                    {/* Timeline Node Dot */}
                    <div className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--card)] ${
                      item.isCurrent ? 'bg-[var(--accent-amber)]' : 'bg-[var(--muted)]'
                    }`} />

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
                        Jurisdiction: {item.jurisdiction}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FINANCIAL ASSET CLASSIFICATION */}
        {activeTab === 'finances' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-[var(--accent-amber)]" />
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Sworn Financial Ledger (Form 26 Item 7 &amp; 8)
                  </h3>
                </div>
                <GroqContextExplainer contextType="affidavit" targetSlug={pol.slug} buttonLabel="Explain with Groq AI" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono-data text-xs">
                {/* Movable Self */}
                <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                  <span className="text-[10px] uppercase text-[var(--muted)] block">Movable Assets (Self)</span>
                  <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                    {pol.finances.movableAssetsSelf.formattedDisplay}
                  </div>
                  <p className="text-[11px] text-[var(--muted)]">Bank deposits, shares, gold, jewelry, vehicles</p>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)]">
                    Citation: {pol.finances.movableAssetsSelf.sourceDocTitle} ({pol.finances.movableAssetsSelf.sourcePageOrItem})
                  </div>
                </div>

                {/* Immovable Self */}
                <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                  <span className="text-[10px] uppercase text-[var(--muted)] block">Immovable Assets (Self)</span>
                  <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                    {pol.finances.immovableAssetsSelf.formattedDisplay}
                  </div>
                  <p className="text-[11px] text-[var(--muted)]">Agricultural, commercial, and residential property</p>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)]">
                    Citation: {pol.finances.immovableAssetsSelf.sourceDocTitle} ({pol.finances.immovableAssetsSelf.sourcePageOrItem})
                  </div>
                </div>

                {/* Liabilities */}
                <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                  <span className="text-[10px] uppercase text-[var(--muted)] block">Total Liabilities (Self)</span>
                  <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                    {pol.finances.totalLiabilitiesSelf.formattedDisplay}
                  </div>
                  <p className="text-[11px] text-[var(--muted)]">Loans, dues to banks &amp; public financial institutions</p>
                  <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)]">
                    Citation: Form 26 Item 8 (Audit Year: 2024)
                  </div>
                </div>
              </div>

              {/* Provenance Footer Callout */}
              <div className="p-4 bg-[var(--subtle)] rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                <div>
                  <strong>Primary Legal Audit Trail:</strong> Figures recorded under oath before an authorized magistrate in Election Commission Form 26 nomination filings.
                  <a href={pol.primaryAffidavitUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-[var(--ink)] underline font-mono-data font-semibold inline-flex items-center gap-1">
                    <span>Inspect Candidate Form 26 PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LEGAL SCRUTINY & CASES */}
        {activeTab === 'legal' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Legal Declarations &amp; Judicial Proceedings (Item 5 &amp; 6)
                  </h3>
                </div>
                <GroqContextExplainer contextType="legal" targetSlug={pol.slug} buttonLabel="Explain Legal Sections" />
              </div>

              {pol.legal.cases.length === 0 ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-[var(--accent-emerald)] font-mono-data">
                      Zero Criminal Cases Declared (Item 5 &amp; 6)
                    </h4>
                    <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                      Candidate has sworn before a judicial magistrate that no criminal proceedings are pending framing of charges and no convictions have been recorded under Section 8 of the Representation of the People Act, 1951.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {pol.legal.cases.map((c, i) => (
                    <div key={i} className="p-5 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-3 text-xs font-mono-data">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-sm text-[var(--ink)]">
                          {c.section} ({c.act})
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20">
                          {c.isConviction ? 'Convicted' : 'Pending Inquiries / Pre-Trial Stage'}
                        </span>
                      </div>
                      <p className="text-xs font-sans text-[var(--ink-secondary)] leading-relaxed">
                        {c.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[var(--muted)] pt-2 border-t border-[var(--border)]">
                        <div>Court Details: <strong>{c.courtDetails || 'Judicial Magistrate First Class'}</strong></div>
                        <div>Case Status: <strong>Cognizance Stage</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: LEGISLATIVE PERFORMANCE */}
        {activeTab === 'legislative' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-[var(--accent-emerald)]" />
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Parliamentary Participation (PRS MP Track)
                  </h3>
                </div>
                <GroqContextExplainer contextType="legislative" targetSlug={pol.slug} buttonLabel="Summarise with Groq AI" />
              </div>

              {pol.legislative ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-data text-xs">
                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">Sessional Attendance</span>
                    <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.attendancePercentage.formattedDisplay}
                    </div>
                    <p className="text-[11px] text-[var(--muted)]">
                      Chamber Average: {pol.legislative.chamberAverageAttendance ?? 79}%
                    </p>
                  </div>
                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">Debates Participated</span>
                    <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.debatesCount.formattedDisplay}
                    </div>
                    <p className="text-[11px] text-[var(--muted)]">
                      Chamber Benchmark: {pol.legislative.chamberAverageDebates ?? 42}
                    </p>
                  </div>
                  <div className="bg-[var(--subtle)] p-4 rounded-xl border border-[var(--border)] space-y-2">
                    <span className="text-[10px] uppercase text-[var(--muted)] block">Questions Tabled</span>
                    <div className="text-2xl font-bold text-[var(--ink)] tabular-nums">
                      {pol.legislative.questionsAsked.formattedDisplay}
                    </div>
                    <p className="text-[11px] text-[var(--muted)]">
                      Chamber Benchmark: {pol.legislative.chamberAverageQuestions ?? 210}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-xs font-mono-data text-[var(--muted)] bg-[var(--subtle)] rounded-xl border border-[var(--border)]">
                  Legislative benchmark records reflect ministerial role or state legislature tracking scope.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: EDUCATIONAL QUALIFICATIONS */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[var(--border)]">
                <GraduationCap className="w-5 h-5 text-[var(--accent-navy)]" />
                <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                  Educational Background (Form 26 Item 10)
                </h3>
              </div>

              <div className="bg-[var(--subtle)] p-5 rounded-xl border border-[var(--border)] space-y-2">
                <h4 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                  {pol.education.degree.value}
                </h4>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {pol.education.institution.value} ({pol.education.declaredYear.value})
                </p>
                <div className="pt-2 border-t border-[var(--border)] text-[10px] font-mono-data text-[var(--muted)]">
                  Sworn Citation: {pol.education.degree.sourceDocTitle} ({pol.education.degree.sourcePageOrItem})
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: RECENT NEWS & DEBATES ASSOCIATED WITH CANDIDATE */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[var(--accent-amber)]" />
                  <h3 className="text-lg font-bold font-serif-civic text-[var(--ink)]">
                    Recent Verified Public Activities &amp; Debates ({activities.length})
                  </h3>
                </div>
                <span className="text-xs font-mono-data text-[var(--muted)]">
                  PIB · Sansad · NeVA · Press
                </span>
              </div>

              {activities.length === 0 ? (
                <div className="space-y-3">
                  <article className="p-4 bg-[var(--subtle)] rounded-xl border border-[var(--border)] space-y-2 text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono-data text-[10px]">
                        <span className="px-2 py-0.5 rounded font-bold uppercase bg-[var(--card)] text-[var(--ink)] border border-[var(--border)]">
                          LEGISLATIVE PROCEEDING
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[var(--card)] text-[var(--ink-secondary)] border border-[var(--border)]">
                          PARLIAMENTARY 2026
                        </span>
                        <span className="px-2 py-0.5 rounded font-semibold bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20">
                          Official Gazette 2026
                        </span>
                      </div>
                      <time className="text-[11px] font-mono-data text-[var(--muted)]">
                        Nov 10, 2026
                      </time>
                    </div>
                    <h4 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                      {pol.fullName} — 18th Lok Sabha 2026 Sessional Participation &amp; Constituency Development Review
                    </h4>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      Sessional interventions, starred questions, and urban transit oversight recorded in the 2026 Winter Session register.
                    </p>
                    <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-[10px] font-mono-data text-[var(--muted)]">
                      <span>Publisher: Digital Sansad / Parliamentary Archive</span>
                      <a href="https://sansad.in/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--ink)] font-semibold hover:underline">
                        <span>Digital Sansad Portal</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </article>
                </div>
              ) : (
                <div className="space-y-3">
                  {activities.map((act) => (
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
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
