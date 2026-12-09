'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { fetchRecentActivities } from '@/lib/api';
import { ALL_ACTIVITIES } from '@/data/allIndiaRegistry';
import { PoliticalActivity } from '@/types/politician';
import { ExternalLink, RefreshCw, Search, Calendar } from 'lucide-react';

export default function NewsAndDebatesPage() {
  const [activities, setActivities] = useState<PoliticalActivity[]>(ALL_ACTIVITIES);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const loadActivities = () => {
    setLoading(true);
    fetchRecentActivities(selectedCategory === 'ALL' ? undefined : selectedCategory, 50)
      .then(data => {
        if (data && Array.isArray(data) && data.length > 0) {
          setActivities(data);
        } else {
          setActivities(
            selectedCategory === 'ALL'
              ? ALL_ACTIVITIES
              : ALL_ACTIVITIES.filter(a => a.category.toUpperCase() === selectedCategory)
          );
        }
      })
      .catch(() => {
        setActivities(ALL_ACTIVITIES);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadActivities();
  }, [selectedCategory]);

  const filteredActivities = useMemo(() => {
    if (!searchQuery.trim()) return activities;
    const q = searchQuery.toLowerCase();
    return activities.filter(
      act =>
        act.title.toLowerCase().includes(q) ||
        act.summary.toLowerCase().includes(q) ||
        (act.politician_name && act.politician_name.toLowerCase().includes(q)) ||
        act.source_publisher.toLowerCase().includes(q)
    );
  }, [activities, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        <Breadcrumbs items={[{ label: 'All-India News & Parliamentary Debates' }]} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                All-India Public Record Wire · Digital Sansad · PIB · State Assemblies
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Political News &amp; Parliamentary Debates
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Verified parliamentary questions, legislative debates, cabinet releases, and state assembly records across India.
            </p>
          </div>

          <button
            onClick={loadActivities}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono-data font-medium text-[var(--ink)] bg-[var(--card)] border border-[var(--border)] rounded-lg hover:bg-[var(--subtle)] transition-linear-fast shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Refreshing...' : 'Refresh Wire'}</span>
          </button>
        </div>

        {/* Filters Bar */}
        <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-1.5 pb-3 border-b border-[var(--border)]">
            <span className="text-[11px] font-mono-data uppercase text-[var(--muted)] mr-2">
              Category:
            </span>
            {[
              { id: 'ALL', label: 'All Records' },
              { id: 'LEGISLATIVE', label: 'Parliament & Assemblies' },
              { id: 'EXECUTIVE', label: 'Cabinet & Executive' },
              { id: 'POLICY', label: 'Policy & Governance' },
              { id: 'CONSTITUENCY', label: 'Constituency & States' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-data transition-linear-fast cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold shadow-xs'
                    : 'bg-[var(--subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-data">
            <div className="relative w-full sm:w-96">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder="Search headline, leader, state, or topic..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
              />
            </div>

            <div className="text-[11px] text-[var(--muted)]">
              Showing <strong className="text-[var(--ink)]">{filteredActivities.length}</strong>{' '}
              verified pan-India records
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        {filteredActivities.length === 0 ? (
          <div className="p-12 text-center text-xs font-mono-data text-[var(--muted)] bg-[var(--card)] border border-[var(--border)] rounded-xl">
            No public records matching the selected criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredActivities.map(act => (
              <article
                key={act.id}
                className="p-5 bg-[var(--card)] border border-[var(--border)] rounded-xl hover:border-[var(--border-strong)] transition-linear-fast space-y-3 shadow-xs text-left"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono-data text-[10px]">
                    <span className="px-2 py-0.5 rounded font-bold uppercase tracking-wider bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                      {act.activity_type.replace(/_/g, ' ')}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--ink-secondary)] border border-[var(--border)]">
                      {act.category}
                    </span>
                    {act.is_official_record && (
                      <span className="px-2 py-0.5 rounded font-semibold bg-emerald-500/10 text-[var(--accent-emerald)] border border-emerald-500/20">
                        Gazetted Official Record
                      </span>
                    )}
                  </div>

                  <time className="text-[11px] font-mono-data text-[var(--muted)] flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[var(--muted)]" />
                    <span>
                      {new Date(act.published_at).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </time>
                </div>

                <div>
                  {act.politician_name && (
                    <Link
                      href={act.politician_slug ? `/politicians/${act.politician_slug}` : '/politicians'}
                      className="text-xs font-mono-data font-bold text-[var(--accent-amber)] hover:underline block mb-1"
                    >
                      Associated Representative: {act.politician_name} →
                    </Link>
                  )}

                  <h2 className="text-lg font-serif-civic font-bold text-[var(--ink)] leading-snug">
                    {act.title}
                  </h2>
                </div>

                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed font-sans">
                  {act.summary}
                </p>

                <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-data text-[var(--muted)]">
                  <span>
                    Source Publisher: <strong>{act.source_publisher}</strong>
                  </span>
                  {act.source_url && (
                    <a
                      href={act.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink)] hover:text-[var(--accent-amber)] font-semibold hover:underline"
                    >
                      <span>Direct Official Document</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
