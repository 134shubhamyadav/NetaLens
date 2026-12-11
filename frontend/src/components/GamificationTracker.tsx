'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, Compass, History, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { PoliticianProfile } from '@/types/politician';

interface GamificationTrackerProps {
  totalCount?: number;
  className?: string;
}

export const GamificationTracker: React.FC<GamificationTrackerProps> = ({
  totalCount = 16,
  className = ""
}) => {
  const [viewedCount, setViewedCount] = useState<number>(0);
  const [bookmarkedCount, setBookmarkedCount] = useState<number>(0);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const viewed = JSON.parse(localStorage.getItem('netalens-viewed-profiles') || '[]');
      const bookmarks = JSON.parse(localStorage.getItem('netalens-bookmarks') || '[]');
      setViewedCount(Array.isArray(viewed) ? viewed.length : 0);
      setBookmarkedCount(Array.isArray(bookmarks) ? bookmarks.length : 0);
      setRecentSlugs(Array.isArray(viewed) ? viewed.slice(-3).reverse() : []);
    } catch {
      // Fallback
    }
  }, []);

  const progressPercent = Math.min(100, Math.round((viewedCount / totalCount) * 100));

  return (
    <div className={`bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 shadow-2xs ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[var(--gov-navy)]" />
          <h4 className="text-xs font-semibold text-[var(--ink)]">
            Citizen Dossier Review Progress
          </h4>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono-data text-[var(--muted)]">
          <span className="flex items-center gap-1">
            <Bookmark className="w-3.5 h-3.5 text-[var(--gov-navy)]" />
            <span>{bookmarkedCount} Saved</span>
          </span>
          <span aria-hidden="true">&middot;</span>
          <span className="font-semibold text-[var(--ink)] tabular-nums">
            {viewedCount} / {totalCount} Profiles Inspected ({progressPercent}%)
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[var(--subtle)] h-2 rounded-full overflow-hidden mt-3 border border-[var(--border)]">
        <div
          className="bg-[var(--gov-navy)] h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.max(4, progressPercent)}%` }}
        />
      </div>

      <div className="flex items-center justify-between pt-2.5 text-xs text-[var(--muted)]">
        <span>Article 19(1)(a) Voter Verification Progress</span>
        <Link
          href="/politicians"
          className="text-[var(--gov-navy)] hover:underline inline-flex items-center gap-0.5 font-semibold transition-colors"
        >
          <span>Explore Directory</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

const memoryViewedProfiles = new Set<string>();
const memoryBookmarks = new Set<string>();

export function recordProfileView(slug: string) {
  memoryViewedProfiles.add(slug);
  if (typeof window === 'undefined') return;
  try {
    const existing = JSON.parse(window.localStorage.getItem('netalens-viewed-profiles') || '[]');
    if (Array.isArray(existing) && !existing.includes(slug)) {
      existing.push(slug);
      window.localStorage.setItem('netalens-viewed-profiles', JSON.stringify(existing));
    }
  } catch {
    // Fallback to in-memory set in restricted iframes
  }
}

export function toggleBookmark(slug: string): boolean {
  if (typeof window !== 'undefined') {
    try {
      const existing: string[] = JSON.parse(window.localStorage.getItem('netalens-bookmarks') || '[]');
      const index = existing.indexOf(slug);
      let bookmarked = false;
      if (index >= 0) {
        existing.splice(index, 1);
        memoryBookmarks.delete(slug);
        bookmarked = false;
      } else {
        existing.push(slug);
        memoryBookmarks.add(slug);
        bookmarked = true;
      }
      window.localStorage.setItem('netalens-bookmarks', JSON.stringify(existing));
      return bookmarked;
    } catch {
      // Fallback to in-memory bookmark state when storage is blocked
    }
  }
  if (memoryBookmarks.has(slug)) {
    memoryBookmarks.delete(slug);
    return false;
  }
  memoryBookmarks.add(slug);
  return true;
}

export function isBookmarked(slug: string): boolean {
  if (typeof window !== 'undefined') {
    try {
      const existing: string[] = JSON.parse(window.localStorage.getItem('netalens-bookmarks') || '[]');
      return Array.isArray(existing) && existing.includes(slug);
    } catch {
      // Fallback to in-memory bookmark state
    }
  }
  return memoryBookmarks.has(slug);
}
