'use client';

import React, { useState, useEffect } from 'react';
import { PoliticianProfile, DataIntegrityState, PoliticalActivity } from '@/types/politician';
import { fetchPoliticianActivities } from '@/lib/api';
import { 
  X, 
  ExternalLink, 
  ShieldCheck, 
  AlertTriangle, 
  Landmark, 
  Briefcase, 
  GraduationCap, 
  FileCheck2, 
  CheckCircle, 
  Info,
  Activity
} from 'lucide-react';

interface PoliticianDetailModalProps {
  politician: PoliticianProfile | null;
  onClose: () => void;
}

export const PoliticianDetailModal: React.FC<PoliticianDetailModalProps> = ({ politician, onClose }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'finances' | 'legal' | 'legislative' | 'education' | 'activities'>('all');
  const [activities, setActivities] = useState<PoliticalActivity[]>([]);
  const [loadingActivities, setLoadingActivities] = useState(false);

  useEffect(() => {
    if (!politician) {
      setActivities([]);
      return;
    }
    let isMounted = true;
    setLoadingActivities(true);
    fetchPoliticianActivities(politician.slug)
      .then((data) => {
        if (isMounted) {
          setActivities(data || []);
        }
      })
      .catch(() => {
        if (isMounted) setActivities([]);
      })
      .finally(() => {
        if (isMounted) setLoadingActivities(false);
      });

    return () => {
      isMounted = false;
    };
  }, [politician]);

  if (!politician) return null;

  const renderStateBadge = (state: DataIntegrityState) => {
    switch (state) {
      case 'DECLARED_ZERO':
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)] font-mono-data">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)]"></span>
            Declared Nil / Zero
          </span>
        );
      case 'NOT_APPLICABLE':
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)] font-mono-data">
            <Info className="w-3 h-3" />
            Not Applicable
          </span>
        );
      case 'NOT_REPORTED_BY_SOURCE':
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)] font-mono-data">
            <Info className="w-3 h-3" />
            Not Tracked by Source
          </span>
        );
      case 'NOT_DISCLOSED':
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20 font-mono-data">
            <AlertTriangle className="w-3 h-3" />
            Not Disclosed in Affidavit
          </span>
        );
      case 'UNVERIFIED':
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-mono-data">
            Under Review / Unverified
          </span>
        );
      case 'DECLARED_VALUE':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20 font-mono-data">
            <CheckCircle className="w-3 h-3" />
            Verified Sourced
          </span>
        );
    }
  };

  const renderProvenanceFooter = (doc: string, item?: string, declDate?: string, verDate?: string, url?: string) => (
    <div className="pt-2 mt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)] space-y-0.5 font-mono-data">
      <div className="flex flex-wrap items-center justify-between gap-1">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-secondary)] truncate max-w-xs font-medium hover:text-[var(--ink)] hover:underline inline-flex items-center gap-1"
          >
            <span>📄 {doc}</span>
            <ExternalLink className="w-2.5 h-2.5 inline shrink-0" />
          </a>
        ) : (
          <span className="text-[var(--ink-secondary)] truncate max-w-xs font-medium">📄 {doc}</span>
        )}
        {item && <span className="bg-[var(--subtle)] px-1.5 py-0.5 rounded text-[var(--ink-secondary)] border border-[var(--border)]">{item}</span>}
      </div>
      <div className="flex items-center justify-between text-[var(--muted)]">
        <span>Declared: {declDate || '2024'}</span>
        <span>Audited: {verDate || '2024-11-13'}</span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-[var(--card)] text-[var(--ink)] rounded-xl border border-[var(--border)] shadow-2xl w-full max-w-4xl my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Top Ribbon & Close */}
        <div className="bg-[var(--subtle)] p-6 border-b border-[var(--border)]">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span 
                  className="px-2.5 py-0.5 rounded text-xs font-bold text-white font-mono-data"
                  style={{ backgroundColor: politician.partyColorHex }}
                >
                  {politician.partyAbbreviation}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono-data bg-[var(--card)] text-[var(--ink)] border border-[var(--border)]">
                  {politician.governanceTier === 'TIER_1_NATIONAL' ? 'Tier 1 · National Official' : politician.governanceTier === 'TIER_2_STATE_REGIONAL' ? 'Tier 2 · State & Parliamentary' : 'Tier 3 · Legislative Assembly'}
                </span>
                <span className="text-xs text-[var(--muted)]">
                  {politician.partyName}
                </span>
                <span className="text-[var(--muted)]">•</span>
                <span className="text-xs text-[var(--accent-amber)] font-mono-data">
                  {politician.constituencyName} ({politician.constituencyType} #{politician.constituencyNumber})
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-serif-civic text-[var(--ink)]">
                {politician.fullName}
              </h2>
              <p className="text-sm text-[var(--muted)] font-serif-civic">
                {politician.vernacularName} • {politician.currentDesignation}
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--card)] rounded-lg transition-linear-fast border border-transparent hover:border-[var(--border)]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Metrics Bar in Header */}
          <div className="mt-6 pt-4 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono-data">
            <div>
              <span className="text-[var(--muted)] block text-[11px]">Declared Total Assets</span>
              <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                {politician.finances.totalAssets.formattedDisplay}
              </span>
            </div>
            <div>
              <span className="text-[var(--muted)] block text-[11px]">Criminal Cases</span>
              <span className="text-base font-bold text-[var(--ink)] tabular-nums">
                {politician.legal.totalCases.formattedDisplay}
              </span>
            </div>
            <div>
              <span className="text-[var(--muted)] block text-[11px]">Legislative Chamber</span>
              <span className="text-base font-bold text-[var(--accent-navy)] truncate block">
                {politician.legislative ? politician.legislative.chamberDisplayName.split('(')[0] : 'N/A'}
              </span>
            </div>
            <div>
              <span className="text-[var(--muted)] block text-[11px]">Audit Classification</span>
              {politician.profileVerificationStatus === 'VERIFIED' ? (
                <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)] font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  VERIFIED RECORD
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[var(--accent-amber)] font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  PARTIALLY VERIFIED
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[var(--border)] bg-[var(--canvas)] text-xs font-semibold font-mono-data overflow-x-auto">
          {[
            { id: 'all', label: 'Complete Ledger' },
            { id: 'activities', label: `Live Timeline & Proceedings (${activities.length})` },
            { id: 'finances', label: 'Financial Assets & Liabilities' },
            { id: 'legal', label: 'Legal Scrutiny & Cases' },
            { id: 'legislative', label: 'Legislative Record' },
            { id: 'education', label: 'Education & Affiliations' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-4 whitespace-nowrap border-b-2 transition-linear-fast ${
                activeTab === tab.id
                  ? 'border-[var(--ink)] text-[var(--ink)] bg-[var(--card)] font-bold'
                  : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-8 bg-[var(--card)]">
          
          {/* Section: Financial Breakdown */}
          {(activeTab === 'all' || activeTab === 'finances') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[var(--accent-amber)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    Sworn Financial Declaration (Form 26 Item 7 &amp; 8)
                  </h3>
                </div>
                <span className="text-xs text-[var(--muted)] font-mono-data">
                  Declared: {politician.finances.totalAssets.declarationDate}
                </span>
              </div>

              {/* Grid of assets with full provenance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* Movable Self */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Movable Assets (Self)</span>
                      {renderStateBadge(politician.finances.movableAssetsSelf.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.movableAssetsSelf.formattedDisplay}
                    </div>
                    <p className="text-[11px] text-[var(--muted)] mt-1">Bank deposits, shares, cash, vehicles, jewelry</p>
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.movableAssetsSelf.sourceDocTitle,
                    politician.finances.movableAssetsSelf.sourcePageOrItem,
                    politician.finances.movableAssetsSelf.declarationDate,
                    politician.finances.movableAssetsSelf.lastVerifiedDate
                  )}
                </div>

                {/* Movable Spouse */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Movable Assets (Spouse)</span>
                      {renderStateBadge(politician.finances.movableAssetsSpouse.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.movableAssetsSpouse.formattedDisplay}
                    </div>
                    {politician.finances.movableAssetsSpouse.notes && (
                      <p className="text-[11px] text-[var(--muted)] mt-1">{politician.finances.movableAssetsSpouse.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.movableAssetsSpouse.sourceDocTitle,
                    politician.finances.movableAssetsSpouse.sourcePageOrItem,
                    politician.finances.movableAssetsSpouse.declarationDate,
                    politician.finances.movableAssetsSpouse.lastVerifiedDate
                  )}
                </div>

                {/* Immovable Self */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Immovable Assets (Self)</span>
                      {renderStateBadge(politician.finances.immovableAssetsSelf.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.immovableAssetsSelf.formattedDisplay}
                    </div>
                    <p className="text-[11px] text-[var(--muted)] mt-1">Residential, commercial &amp; agricultural real estate</p>
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.immovableAssetsSelf.sourceDocTitle,
                    politician.finances.immovableAssetsSelf.sourcePageOrItem,
                    politician.finances.immovableAssetsSelf.declarationDate,
                    politician.finances.immovableAssetsSelf.lastVerifiedDate
                  )}
                </div>

                {/* Immovable Spouse */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Immovable Assets (Spouse)</span>
                      {renderStateBadge(politician.finances.immovableAssetsSpouse.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.immovableAssetsSpouse.formattedDisplay}
                    </div>
                    {politician.finances.immovableAssetsSpouse.notes && (
                      <p className="text-[11px] text-[var(--muted)] mt-1">{politician.finances.immovableAssetsSpouse.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.immovableAssetsSpouse.sourceDocTitle,
                    politician.finances.immovableAssetsSpouse.sourcePageOrItem,
                    politician.finances.immovableAssetsSpouse.declarationDate,
                    politician.finances.immovableAssetsSpouse.lastVerifiedDate
                  )}
                </div>

                {/* Liabilities Self */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Total Liabilities (Self)</span>
                      {renderStateBadge(politician.finances.totalLiabilitiesSelf.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.totalLiabilitiesSelf.formattedDisplay}
                    </div>
                    {politician.finances.totalLiabilitiesSelf.notes && (
                      <p className="text-[11px] text-[var(--muted)] mt-1">{politician.finances.totalLiabilitiesSelf.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.totalLiabilitiesSelf.sourceDocTitle,
                    politician.finances.totalLiabilitiesSelf.sourcePageOrItem,
                    politician.finances.totalLiabilitiesSelf.declarationDate,
                    politician.finances.totalLiabilitiesSelf.lastVerifiedDate
                  )}
                </div>

                {/* Liabilities Spouse */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Total Liabilities (Spouse)</span>
                      {renderStateBadge(politician.finances.totalLiabilitiesSpouse.state)}
                    </div>
                    <div className="text-xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.finances.totalLiabilitiesSpouse.formattedDisplay}
                    </div>
                  </div>
                  {renderProvenanceFooter(
                    politician.finances.totalLiabilitiesSpouse.sourceDocTitle,
                    politician.finances.totalLiabilitiesSpouse.sourcePageOrItem,
                    politician.finances.totalLiabilitiesSpouse.declarationDate,
                    politician.finances.totalLiabilitiesSpouse.lastVerifiedDate
                  )}
                </div>

              </div>

              {/* Primary Income Source */}
              <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[var(--muted)] block">Declared Primary Income Source:</span>
                  <span className="font-semibold text-[var(--ink)] text-sm">{politician.finances.primaryIncomeSource.value}</span>
                </div>
                <div className="text-[11px] text-[var(--muted)] font-mono-data">
                  {politician.finances.primaryIncomeSource.sourcePageOrItem}
                </div>
              </div>
            </div>
          )}

          {/* Section: Legal Records */}
          {(activeTab === 'all' || activeTab === 'legal') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    Legal Records &amp; Judicial Proceedings (Form 26 Item 5 &amp; 6)
                  </h3>
                </div>
                <span className="text-xs text-[var(--muted)] font-mono-data">
                  {politician.legal.sourcePageOrItem}
                </span>
              </div>

              {politician.legal.cases.length === 0 ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-5 flex items-start gap-3 text-[var(--ink)]">
                  <CheckCircle className="w-5 h-5 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-[var(--accent-emerald)]">
                      Zero Criminal Cases Declared (Item 5 &amp; 6)
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      The candidate has explicitly declared <strong>zero pending criminal cases</strong> and <strong>zero convictions</strong> under oath before a judicial magistrate in Form 26 Item 5 &amp; 6.
                    </p>
                    <div className="text-[10px] text-[var(--muted)] font-mono-data pt-1">
                      Citation: {politician.legal.sourceDocTitle} ({politician.legal.sourcePageOrItem})
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-3 py-1 rounded bg-[var(--subtle)] font-mono-data font-bold text-[var(--ink)] border border-[var(--border)]">
                      {politician.legal.pendingCases.formattedDisplay}
                    </span>
                    <span className="px-3 py-1 rounded bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20 font-mono-data font-bold">
                      {politician.legal.convictions.formattedDisplay}
                    </span>
                    <span className="px-3 py-1 rounded bg-[var(--subtle)] text-[var(--muted)] border border-[var(--border)] font-mono-data">
                      {politician.legal.chargesFramed.formattedDisplay}
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-lg overflow-hidden bg-[var(--card)]">
                    {politician.legal.cases.map((c, i) => (
                      <div key={i} className="p-4 space-y-2 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[var(--ink)] text-sm font-mono-data">
                            {c.section} ({c.act})
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20 font-mono-data">
                            {c.isConviction ? 'Convicted' : 'Pending (No Conviction Pronounced)'}
                          </span>
                        </div>
                        <p className="text-[var(--ink-secondary)] font-medium">{c.description}</p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[var(--muted)] bg-[var(--subtle)] p-2.5 rounded border border-[var(--border)] font-mono-data">
                          {c.caseNumber && <div>Case No: <strong className="text-[var(--ink)]">{c.caseNumber}</strong></div>}
                          {c.courtDetails && <div>Court: <strong className="text-[var(--ink)]">{c.courtDetails}</strong></div>}
                          {c.firNumber && <div>FIR: <strong className="text-[var(--ink)]">{c.firNumber}</strong></div>}
                          {c.policeStation && <div>Police Station: <strong className="text-[var(--ink)]">{c.policeStation}</strong></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section: Legislative Performance */}
          {(activeTab === 'all' || activeTab === 'legislative') && politician.legislative && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-[var(--border)] gap-1">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[var(--accent-emerald)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    Legislative Participation: {politician.legislative.chamberDisplayName}
                  </h3>
                </div>
                <span className="text-xs text-[var(--muted)] font-mono-data">
                  Period: {politician.legislative.reportingPeriod}
                </span>
              </div>

              {/* Chamber Context Notice */}
              <div className="p-3 bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-xs text-[var(--ink-secondary)] flex items-start gap-2">
                <Info className="w-4 h-4 text-[var(--muted)] shrink-0 mt-0.5" />
                <div>
                  <strong>Legislative Body Context:</strong> Metrics reflect service in{' '}
                  <span className="font-semibold text-[var(--ink)]">{politician.legislative.chamberDisplayName}</span> ({politician.legislative.term}).{' '}
                  {politician.legislative.notes || 'Percentages are benchmarked against the relevant chamber sessional averages.'}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Attendance */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Attendance</span>
                      {renderStateBadge(politician.legislative.attendancePercentage.state)}
                    </div>
                    <span className="text-2xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.legislative.attendancePercentage.formattedDisplay}
                    </span>
                    {politician.legislative.chamberAverageAttendance !== null ? (
                      <p className="text-[11px] text-[var(--muted)] mt-1">
                        Chamber Avg: {politician.legislative.chamberAverageAttendance}%
                        {politician.legislative.stateAverageAttendance && ` • State: ${politician.legislative.stateAverageAttendance}%`}
                      </p>
                    ) : (
                      <p className="text-[11px] text-[var(--muted)] mt-1 italic">
                        Chamber benchmark not reported for ministerial tenure
                      </p>
                    )}
                    {politician.legislative.attendancePercentage.notes && (
                      <p className="text-[10px] text-[var(--muted)] mt-1 italic">{politician.legislative.attendancePercentage.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.legislative.attendancePercentage.sourceDocTitle,
                    politician.legislative.attendancePercentage.sourcePageOrItem,
                    politician.legislative.attendancePercentage.declarationDate,
                    politician.legislative.attendancePercentage.lastVerifiedDate,
                    politician.legislative.attendancePercentage.sourceUrl
                  )}
                </div>

                {/* Debates */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Debates Participated</span>
                      {renderStateBadge(politician.legislative.debatesCount.state)}
                    </div>
                    <span className="text-2xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.legislative.debatesCount.formattedDisplay}
                    </span>
                    {politician.legislative.chamberAverageDebates !== null ? (
                      <p className="text-[11px] text-[var(--muted)] mt-1">
                        Chamber Benchmark: {politician.legislative.chamberAverageDebates}
                      </p>
                    ) : (
                      <p className="text-[11px] text-[var(--muted)] mt-1 italic">
                        Chamber benchmark not tracked for executive role
                      </p>
                    )}
                    {politician.legislative.debatesCount.notes && (
                      <p className="text-[10px] text-[var(--muted)] mt-1 italic">{politician.legislative.debatesCount.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.legislative.debatesCount.sourceDocTitle,
                    politician.legislative.debatesCount.sourcePageOrItem,
                    politician.legislative.debatesCount.declarationDate,
                    politician.legislative.debatesCount.lastVerifiedDate,
                    politician.legislative.debatesCount.sourceUrl
                  )}
                </div>

                {/* Questions */}
                <div className="bg-[var(--subtle)] p-4 rounded-lg border border-[var(--border)] flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[var(--muted)] font-mono-data">Questions Asked</span>
                      {renderStateBadge(politician.legislative.questionsAsked.state)}
                    </div>
                    <span className="text-2xl font-bold text-[var(--ink)] font-mono-data tabular-nums">
                      {politician.legislative.questionsAsked.formattedDisplay}
                    </span>
                    {politician.legislative.questionsAsked.state === 'NOT_REPORTED_BY_SOURCE' || politician.legislative.questionsAsked.state === 'NOT_APPLICABLE' ? (
                      <p className="text-[11px] text-[var(--muted)] mt-1">
                        Ministers answer questions rather than table questions to government.
                      </p>
                    ) : politician.legislative.chamberAverageQuestions !== null ? (
                      <p className="text-[11px] text-[var(--muted)] mt-1">
                        Chamber Benchmark: {politician.legislative.chamberAverageQuestions}
                      </p>
                    ) : (
                      <p className="text-[11px] text-[var(--muted)] mt-1 italic">
                        State legislature questions not benchmarked
                      </p>
                    )}
                    {politician.legislative.questionsAsked.notes && (
                      <p className="text-[10px] text-[var(--muted)] mt-1 italic">{politician.legislative.questionsAsked.notes}</p>
                    )}
                  </div>
                  {renderProvenanceFooter(
                    politician.legislative.questionsAsked.sourceDocTitle,
                    politician.legislative.questionsAsked.sourcePageOrItem,
                    politician.legislative.questionsAsked.declarationDate,
                    politician.legislative.questionsAsked.lastVerifiedDate,
                    politician.legislative.questionsAsked.sourceUrl
                  )}
                </div>

              </div>
            </div>
          )}

          {/* Section: Education & Background */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[var(--accent-navy)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    Educational Qualifications (Form 26 Item 10)
                  </h3>
                </div>
                <span className="text-xs text-[var(--muted)] font-mono-data">
                  {politician.education.degree.sourcePageOrItem}
                </span>
              </div>

              <div className="bg-[var(--subtle)] p-5 rounded-lg border border-[var(--border)] space-y-2 shadow-xs">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-[var(--ink)]">
                    {politician.education.degree.value}
                  </h4>
                  {renderStateBadge(politician.education.degree.state)}
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {politician.education.institution.value} ({politician.education.declaredYear.value})
                </p>
                {politician.education.degree.notes && (
                  <p className="text-xs text-[var(--muted)] italic">{politician.education.degree.notes}</p>
                )}
                {renderProvenanceFooter(
                  politician.education.degree.sourceDocTitle,
                  politician.education.degree.sourcePageOrItem,
                  politician.education.degree.declarationDate,
                  politician.education.degree.lastVerifiedDate
                )}
              </div>
            </div>
          )}

          {/* Section: Live Activities & Parliamentary Proceedings */}
          {(activeTab === 'all' || activeTab === 'activities') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[var(--accent-navy)]" />
                  <h3 className="text-base font-bold text-[var(--ink)] font-serif-civic">
                    Live Timeline &amp; Proceedings
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono-data text-[var(--muted)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-pulse"></span>
                  <span>{activities.length} Official Records Ingested</span>
                </div>
              </div>

              {loadingActivities ? (
                <div className="p-8 text-center text-xs font-mono-data text-[var(--muted)] border border-dashed border-[var(--border)] rounded-lg">
                  Loading verified public activity records from PIB &amp; Sansad feeds...
                </div>
              ) : activities.length === 0 ? (
                <div className="p-6 bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-center text-xs text-[var(--muted)] font-mono-data">
                  No public proceedings or gazetted announcements currently logged for this profile in active sync cycle.
                </div>
              ) : (
                <div className="space-y-3">
                  {activities.map((act) => (
                    <div
                      key={act.id}
                      className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:border-[var(--border-strong)] transition-linear-fast space-y-2 text-left shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)] font-mono-data">
                            {act.activity_type.replace(/_/g, ' ')}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)] font-mono-data">
                            {act.category}
                          </span>
                          {act.is_official_record && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20 font-mono-data">
                              Official Record
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[var(--muted)] font-mono-data">
                          {new Date(act.published_at).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-[var(--ink)] font-serif-civic leading-snug">
                        {act.title}
                      </h4>

                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {act.summary}
                      </p>

                      <div className="pt-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--muted)] font-mono-data">
                        <span className="text-[var(--ink)] font-medium">
                          Source: {act.source_publisher}
                        </span>
                        {act.source_url && (
                          <a
                            href={act.source_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] font-medium hover:underline"
                          >
                            <span>Inspect Source Record</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Affidavit Verification Citation Box */}
        <div className="mx-6 mb-4 p-3.5 bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-xs text-[var(--ink-secondary)] flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[var(--ink)]">Independent Data Audit Trail:</span>
            <p className="text-[var(--ink-secondary)]">{politician.verificationAuditSummary}</p>
            <div className="text-[10px] text-[var(--muted)] font-mono-data pt-0.5">
              Primary Document: {politician.primaryAffidavitDocTitle}
            </div>
          </div>
        </div>

        {/* Modal Footer with Direct Source Links */}
        <div className="bg-[var(--subtle)] p-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[var(--muted)] font-mono-data">
            <span className={`w-2 h-2 rounded-full ${politician.profileVerificationStatus === 'VERIFIED' ? 'bg-[var(--accent-emerald)]' : 'bg-[var(--accent-amber)]'}`}></span>
            <span>
              {politician.profileVerificationStatus === 'VERIFIED'
                ? 'All figures verified against sworn affidavits & parliamentary records'
                : 'Affidavit records verified; legislative metrics reflect official reporting scope'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={politician.primaryAffidavitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] rounded-lg hover:border-[var(--border-strong)] transition-linear-fast shadow-xs"
            >
              <span>View Candidate Affidavit Record</span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--muted)]" />
            </a>

            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-semibold bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 transition-linear-fast shadow-xs"
            >
              Close Ledger
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
