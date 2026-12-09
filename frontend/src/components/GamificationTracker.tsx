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
    <div className={`bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 shadow-xs ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[var(--accent-amber)]" />
          <h4 className="text-xs font-bold uppercase tracking-wider font-mono-data text-[var(--ink)]">
            Civic Discovery Progress
          </h4>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono-data text-[var(--muted)]">
          <span className="flex items-center gap-1">
            <Bookmark className="w-3.5 h-3.5 text-[var(--accent-navy)]" />
            <span>{bookmarkedCount} Saved</span>
          </span>
          <span>•</span>
          <span className="font-semibold text-[var(--ink)]">
            {viewedCount} / {totalCount} Profiles Audited ({progressPercent}%)
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[var(--subtle)] h-2 rounded-full overflow-hidden mt-3 border border-[var(--border)]">
        <div 
          className="bg-[var(--accent-amber)] h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.max(6, progressPercent)}%` }}
        />
      </div>

      <div className="flex items-center justify-between pt-2.5 text-[11px] font-mono-data text-[var(--muted)]">
        <span>Article 19(1)(a) Civic Literacy Milestone</span>
        <Link 
          href="/politicians"
          className="text-[var(--ink)] hover:text-[var(--accent-amber)] inline-flex items-center gap-0.5 font-semibold transition-linear-fast"
        >
          <span>Explore Directory</span>
          <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};

export function recordProfileView(slug: string) {
  if (typeof window === 'undefined') return;
  try {
    const existing = JSON.parse(localStorage.getItem('netalens-viewed-profiles') || '[]');
    if (!existing.includes(slug)) {
      existing.push(slug);
      localStorage.setItem('netalens-viewed-profiles', JSON.stringify(existing));
    }
  } catch {}
}

export function toggleBookmark(slug: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const existing: string[] = JSON.parse(localStorage.getItem('netalens-bookmarks') || '[]');
    const index = existing.indexOf(slug);
    let bookmarked = false;
    if (index >= 0) {
      existing.splice(index, 1);
      bookmarked = false;
    } else {
      existing.push(slug);
      bookmarked = true;
    }
    localStorage.setItem('netalens-bookmarks', JSON.stringify(existing));
    return bookmarked;
  } catch {
    return false;
  }
}

export function isBookmarked(slug: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const existing: string[] = JSON.parse(localStorage.getItem('netalens-bookmarks') || '[]');
    return existing.includes(slug);
  } catch {
    return false;
  }
}
