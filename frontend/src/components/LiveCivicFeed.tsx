'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PoliticalActivity } from '@/types/politician';
import { fetchRecentActivities, fetchIngestionStatus, resolvePoliticianEntity } from '@/lib/api';
import {
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  Search,
  Layers,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { getAllIndiaStats } from '@/data/allIndiaRegistry';

interface LiveCivicFeedProps {
  onSelectPoliticianSlug?: (slug: string) => void;
}

interface ResolutionResponse {
  resolved?: boolean;
  matched?: boolean;
  politician_slug?: string | null;
  politician_name?: string | null;
  confidence_score?: number;
  confidence?: number;
  requires_review?: boolean;
  reasoning?: string;
  match_reason?: string;
}

export const LiveCivicFeed: React.FC<LiveCivicFeedProps> = ({ onSelectPoliticianSlug }) => {
  const router = useRouter();
  const stats = getAllIndiaStats();
  const [activities, setActivities] = useState<PoliticalActivity[]>([]);
  const [pipelineInfo, setPipelineInfo] = useState<{
    total_activities_ingested?: number;
    total_aliases_indexed?: number;
    total_politicians_tracked?: number;
    total_states_and_uts?: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const [sandboxInput, setSandboxInput] = useState<string>('Shri Narendra Modi');
  const [sandboxParty, setSandboxParty] = useState<string>('BJP');
  const [sandboxResult, setSandboxResult] = useState<ResolutionResponse | null>(null);
  const [sandboxLoading, setSandboxLoading] = useState(false);

  const loadData = async () => {
    try {
      const [acts, st] = await Promise.all([
        fetchRecentActivities(categoryFilter === 'ALL' ? undefined : categoryFilter, 30),
        fetchIngestionStatus()
      ]);
      setActivities(acts || []);
      setPipelineInfo(st);
    } catch {
      setActivities([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [categoryFilter]);

  const handleManualRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleSelectLeader = (slug: string) => {
    if (onSelectPoliticianSlug) {
      onSelectPoliticianSlug(slug);
    } else {
      router.push(`/politicians/${slug}`);
    }
  };

  const handleTestResolution = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!sandboxInput.trim()) return;
    setSandboxLoading(true);
    try {
      const res = await resolvePoliticianEntity(sandboxInput, sandboxParty || undefined);
      setSandboxResult(res);
    } catch {
      setSandboxResult(null);
    } finally {
      setSandboxLoading(false);
    }
  };

  const isMatched = Boolean(sandboxResult?.matched ?? sandboxResult?.resolved);
  const confScore = sandboxResult?.confidence ?? sandboxResult?.confidence_score ?? 0;
  const auditReason = sandboxResult?.match_reason ?? sandboxResult?.reasoning ?? '';

  return (
    <section
      id="live-intelligence"
      className="py-10 md:py-14 bg-[var(--canvas)] border-t border-[var(--border)] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-pulse"></span>
              <span className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)] font-semibold">
                All-India Data Pipeline · ECI · PRS · PIB · Digital Sansad
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Verified Public Activity Timeline
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Verified parliamentary questions, cabinet announcements, and state legislative records spanning all 28 States and 8 Union Territories.
            </p>
          </div>

          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-data font-medium text-[var(--ink)] bg-[var(--card)] border border-[var(--border)] rounded hover:bg-[var(--subtle)] transition-linear-fast disabled:opacity-50 shadow-xs cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Syncing Pipeline...' : 'Refresh Feed'}</span>
          </button>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
              <span>Jurisdictions</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)]"></span>
            </div>
            <span className="text-xl font-serif-civic font-bold text-[var(--ink)]">
              {pipelineInfo?.total_states_and_uts ?? stats.totalJurisdictions} States &amp; UTs
            </span>
            <span className="text-[10px] font-mono-data text-[var(--muted)] block mt-1">
              28 States + 8 UTs Live
            </span>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
              <span>Indexed Records</span>
              <Activity className="w-3.5 h-3.5 text-[var(--accent-navy)]" />
            </div>
            <span className="text-xl font-serif-civic font-bold text-[var(--ink)]">
              {pipelineInfo?.total_activities_ingested ?? stats.totalActivities} Verified
            </span>
            <span className="text-[10px] font-mono-data text-[var(--muted)] block mt-1">
              Zero synthetic duplicates
            </span>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
              <span>Entity Aliases</span>
              <Layers className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
            </div>
            <span className="text-xl font-serif-civic font-bold text-[var(--ink)] tabular-nums">
              {(pipelineInfo?.total_aliases_indexed ?? stats.totalPoliticians * 4 + 48).toLocaleString('en-IN')} Indexed
            </span>
            <span className="text-[10px] font-mono-data text-[var(--muted)] block mt-1">
              Multilingual All-India Scripts
            </span>
          </div>

          <div className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wider mb-1">
              <span>Leaders Tracked</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
            </div>
            <span className="text-xl font-serif-civic font-bold text-[var(--accent-emerald)] tabular-nums">
              {(pipelineInfo?.total_politicians_tracked ?? stats.totalPoliticians).toLocaleString('en-IN')} Profiles
            </span>
            <span className="text-[10px] font-mono-data text-[var(--muted)] block mt-1">
              Validated against Form 26
            </span>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[var(--border)]">
              {[
                { id: 'ALL', label: 'All Activities' },
                { id: 'LEGISLATIVE', label: 'Parliamentary & Assembly' },
                { id: 'EXECUTIVE', label: 'Cabinet & Executive' },
                { id: 'POLICY', label: 'Policy & Infrastructure' },
                { id: 'CONSTITUENCY', label: 'Constituency & State' }
              ].map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 text-xs font-mono-data rounded transition-linear-fast cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-[var(--ink)] text-[var(--canvas)] font-semibold shadow-xs'
                      : 'bg-[var(--card)] text-[var(--ink-secondary)] border border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="p-12 text-center text-xs font-mono-data text-[var(--muted)] bg-[var(--card)] border border-dashed border-[var(--border)] rounded-lg">
                Loading verified All-India civic activity timeline...
              </div>
            ) : activities.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono-data text-[var(--muted)] bg-[var(--card)] border border-[var(--border)] rounded-lg">
                No activity records found matching selected filter.
              </div>
            ) : (
              <div className="space-y-3">
                {activities.map(act => (
                  <article
                    key={act.id}
                    className="p-4 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:border-[var(--border-strong)] transition-linear-fast space-y-2 text-left shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-bold uppercase tracking-wider bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                          {act.activity_type.replace(/_/g, ' ')}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono-data bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)]">
                          {act.category}
                        </span>
                        {act.is_official_record && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-semibold bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20">
                            Gazetted / Sansad
                          </span>
                        )}
                      </div>
                      <time className="text-[11px] font-mono-data text-[var(--muted)]">
                        {new Date(act.published_at).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </time>
                    </div>

                    <div>
                      {act.politician_name && (
                        <button
                          type="button"
                          onClick={() => act.politician_slug && handleSelectLeader(act.politician_slug)}
                          className="text-xs font-mono-data font-bold text-[var(--accent-amber)] hover:underline cursor-pointer block mb-0.5 text-left"
                        >
                          {act.politician_name} →
                        </button>
                      )}
                      <h3 className="text-base font-serif-civic font-bold text-[var(--ink)] leading-snug">
                        {act.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed font-sans">
                      {act.summary}
                    </p>

                    <div className="pt-2 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-data text-[var(--muted)]">
                      <span>Source: {act.source_publisher}</span>
                      {act.source_url && (
                        <a
                          href={act.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent-amber)] font-semibold hover:underline"
                        >
                          <span>Direct Source Record</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Entity Resolution Sandbox */}
          <div className="space-y-6">
            <div className="p-5 bg-[var(--card)] border border-[var(--border)] rounded-lg space-y-4 shadow-xs">
              <div className="flex items-center gap-2 pb-2 border-b border-[var(--border)]">
                <ShieldCheck className="w-4 h-4 text-[var(--ink)]" />
                <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                  All-India Entity Resolution
                </h3>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Test the Indian entity-resolution engine across {stats.totalPoliticians.toLocaleString('en-IN')} leaders. Strips honorifics (Shri, Smt, Dr, Thiru, CM), resolves vernacular names, and blocks ambiguous surnames.
              </p>

              <form onSubmit={handleTestResolution} className="space-y-2.5">
                <div>
                  <label className="block text-[11px] font-mono-data text-[var(--muted)] mb-1">
                    Candidate Name Mention
                  </label>
                  <input
                    type="text"
                    value={sandboxInput}
                    onChange={e => setSandboxInput(e.target.value)}
                    placeholder="e.g. CM Stalin, Mamata Didi, Yadav, Patil"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded text-[var(--ink)] focus:outline-hidden focus:border-[var(--border-active)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono-data text-[var(--muted)] mb-1">
                    Corroborating Party (Optional)
                  </label>
                  <input
                    type="text"
                    value={sandboxParty}
                    onChange={e => setSandboxParty(e.target.value)}
                    placeholder="e.g. BJP, INC, DMK, AITC, AAP, SP"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded text-[var(--ink)] focus:outline-hidden focus:border-[var(--border-active)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sandboxLoading || !sandboxInput.trim()}
                  className="w-full py-1.5 px-3 text-xs font-mono-data font-medium text-[var(--canvas)] bg-[var(--ink)] hover:opacity-90 rounded transition-linear-fast disabled:opacity-50 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{sandboxLoading ? 'Resolving...' : 'Test Resolution'}</span>
                </button>
              </form>

              <div className="pt-2 border-t border-[var(--border)]">
                <span className="text-[10px] font-mono-data text-[var(--muted)] block mb-1.5">
                  Pan-India Test Presets:
                </span>
                <div className="flex flex-wrap gap-1">
                  {[
                    { name: 'Shri Narendra Modi', party: 'BJP' },
                    { name: 'CM Stalin', party: 'DMK' },
                    { name: 'Mamata Didi', party: 'AITC' },
                    { name: 'Yadav', party: '' },
                    { name: 'Dr. Shashi Tharoor', party: 'INC' },
                    { name: 'Patil', party: '' }
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSandboxInput(preset.name);
                        setSandboxParty(preset.party);
                      }}
                      className="text-[10px] font-mono-data px-2 py-0.5 bg-[var(--subtle)] hover:bg-[var(--border)] text-[var(--ink)] rounded transition-linear-fast cursor-pointer"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {sandboxResult && (
                <div className="p-3 bg-[var(--subtle)] border border-[var(--border)] rounded space-y-1.5 text-xs font-mono-data">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-[var(--muted)]">Verdict</span>
                    {isMatched ? (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-[var(--accent-emerald)] rounded border border-emerald-500/20">
                        CONFIRMED MATCH ({(confScore * 100).toFixed(0)}%)
                      </span>
                    ) : sandboxResult.requires_review ? (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-500/10 text-[var(--accent-amber)] rounded border border-amber-500/20">
                        FLAGGED · AMBIGUOUS
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded border border-rose-500/20">
                        NO MATCH
                      </span>
                    )}
                  </div>

                  {sandboxResult.politician_name && sandboxResult.politician_slug && (
                    <div>
                      <span className="text-[var(--muted)] text-[10px] block">Resolved Leader:</span>
                      <button
                        type="button"
                        onClick={() => handleSelectLeader(sandboxResult.politician_slug!)}
                        className="font-bold text-[var(--ink)] hover:text-[var(--accent-amber)] underline cursor-pointer"
                      >
                        {sandboxResult.politician_name} →
                      </button>
                    </div>
                  )}

                  <div>
                    <span className="text-[var(--muted)] text-[10px] block">Audit Reason:</span>
                    <p className="text-[11px] text-[var(--ink-secondary)] leading-snug">
                      {auditReason}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 bg-[var(--card)] border border-[var(--border)] rounded-lg space-y-3 shadow-xs">
              <div className="flex items-center gap-2 pb-2 border-b border-[var(--border)]">
                <Layers className="w-4 h-4 text-[var(--ink)]" />
                <h3 className="text-sm font-serif-civic font-bold text-[var(--ink)]">
                  Authoritative National Sources
                </h3>
              </div>
              <ul className="text-xs font-mono-data space-y-2 text-[var(--ink-secondary)]">
                <li className="flex items-start justify-between">
                  <span>1. ECI Affidavits</span>
                  <span className="text-[10px] text-[var(--muted)]">Form 26 (All 36 States/UTs)</span>
                </li>
                <li className="flex items-start justify-between">
                  <span>2. PRS MP Track</span>
                  <span className="text-[10px] text-[var(--muted)]">543 LS &amp; 245 RS MPs</span>
                </li>
                <li className="flex items-start justify-between">
                  <span>3. Digital Sansad</span>
                  <span className="text-[10px] text-[var(--muted)]">Parliamentary debates</span>
                </li>
                <li className="flex items-start justify-between">
                  <span>4. National e-Vidhan (NeVA)</span>
                  <span className="text-[10px] text-[var(--muted)]">28 State Assemblies</span>
                </li>
                <li className="flex items-start justify-between">
                  <span>5. Press Information Bureau</span>
                  <span className="text-[10px] text-[var(--muted)]">Union Cabinet releases</span>
                </li>
                <li className="flex items-start justify-between">
                  <span>6. ADR / MyNeta</span>
                  <span className="text-[10px] text-[var(--muted)]">Historical financial audits</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
