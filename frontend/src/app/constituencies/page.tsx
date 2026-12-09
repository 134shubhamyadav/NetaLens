'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { fetchConstituencies } from '@/lib/api';
import { MUMBAI_CONSTITUENCIES } from '@/data/mumbaiPoliticians';
import { MapPin, ArrowUpRight, Search, Landmark, ShieldCheck, Users } from 'lucide-react';

interface SeatItem {
  id: string;
  name: string;
  seat_type: string;
  state_or_ut: string;
  district?: string;
  constituency_number?: number;
  reservation_status: string;
  electorate_size?: number;
  candidate_count: number;
}

export default function ConstituenciesDirectoryPage() {
  const [seats, setSeats] = useState<SeatItem[]>([]);
  const [chamberFilter, setChamberFilter] = useState<'ALL' | 'LOK_SABHA' | 'VIDHAN_SABHA'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchConstituencies()
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setSeats(data);
        } else {
          // Fallback to local Mumbai seats
          const local = MUMBAI_CONSTITUENCIES.map((c, i) => ({
            id: `seat-${i}`,
            name: c.name,
            seat_type: c.type === 'Lok Sabha' ? 'LOK_SABHA' : 'VIDHAN_SABHA',
            state_or_ut: 'Maharashtra',
            district: 'Mumbai',
            constituency_number: c.seatNumber,
            reservation_status: 'GENERAL',
            electorate_size: parseInt(c.voterCountEstimate.replace(/[^0-9]/g, '')) * 100000 || 1500000,
            candidate_count: c.candidatesCount || 2
          }));
          setSeats(local);
        }
      })
      .catch(() => {
        const local = MUMBAI_CONSTITUENCIES.map((c, i) => ({
          id: `seat-${i}`,
          name: c.name,
          seat_type: c.type === 'Lok Sabha' ? 'LOK_SABHA' : 'VIDHAN_SABHA',
          state_or_ut: 'Maharashtra',
          district: 'Mumbai',
          constituency_number: c.seatNumber,
          reservation_status: 'GENERAL',
          electorate_size: parseInt(c.voterCountEstimate.replace(/[^0-9]/g, '')) * 100000 || 1500000,
          candidate_count: c.candidatesCount || 2
        }));
        setSeats(local);
      });
  }, []);

  const filteredSeats = useMemo(() => {
    return seats.filter((s) => {
      if (chamberFilter !== 'ALL' && s.seat_type !== chamberFilter) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return s.name.toLowerCase().includes(q) || (s.district && s.district.toLowerCase().includes(q));
      }
      return true;
    });
  }, [seats, chamberFilter, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Constituencies Directory' }]} />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-navy)] animate-pulse"></span>
              <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
                Delimitation Commission of India Boundary Registry
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-civic font-bold text-[var(--ink)] tracking-tight">
              Electoral Constituencies Directory
            </h1>
            <p className="text-sm text-[var(--ink-secondary)] max-w-2xl mt-1 leading-relaxed">
              Monitored parliamentary seats and legislative assembly constituencies across Mumbai, Maharashtra, and National focus zones.
            </p>
          </div>

          {/* Chamber Tabs */}
          <div className="flex items-center gap-1.5 self-start md:self-end bg-[var(--card)] p-1 rounded-lg border border-[var(--border)] font-mono-data text-xs">
            {[
              { id: 'ALL', label: 'All Seats' },
              { id: 'LOK_SABHA', label: 'Lok Sabha (Parliament)' },
              { id: 'VIDHAN_SABHA', label: 'Vidhan Sabha (Assembly)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setChamberFilter(tab.id as any)}
                className={`px-3 py-1 rounded transition-linear-fast ${
                  chamberFilter === tab.id
                    ? 'bg-[var(--ink)] text-[var(--canvas)] font-bold shadow-xs'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Input Bar */}
        <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              placeholder="Search seat by name or district..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs font-mono-data bg-[var(--subtle)] border border-[var(--border)] rounded-lg text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
            />
          </div>

          <div className="text-xs font-mono-data text-[var(--muted)]">
            Displaying <strong className="text-[var(--ink)]">{filteredSeats.length}</strong> official electoral seats
          </div>
        </div>

        {/* Constituencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSeats.map((seat) => {
            const slug = seat.name.toLowerCase().replace(/[^a-z0-9]/g, '-');

            return (
              <article
                key={seat.id}
                className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 shadow-xs hover:border-[var(--border-strong)] transition-linear-fast flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                    <span className="text-[11px] font-mono-data font-bold px-2 py-0.5 rounded bg-[var(--subtle)] text-[var(--ink)] border border-[var(--border)]">
                      {seat.seat_type.replace('_', ' ')} {seat.constituency_number ? `#${seat.constituency_number}` : ''}
                    </span>
                    <span className="text-[10px] font-mono-data text-[var(--muted)]">
                      {seat.reservation_status} SEAT
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-serif-civic text-[var(--ink)] group-hover:text-[var(--accent-amber)] transition-linear-fast">
                      {seat.name}
                    </h3>
                    <p className="text-xs text-[var(--muted)] font-mono-data mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[var(--accent-amber)]" />
                      <span>{seat.district || seat.state_or_ut}, {seat.state_or_ut}</span>
                    </p>
                  </div>

                  <div className="bg-[var(--subtle)] p-3 rounded-lg border border-[var(--border)] font-mono-data text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Electorate:</span>
                      <span className="font-semibold text-[var(--ink)] tabular-nums">
                        {seat.electorate_size ? seat.electorate_size.toLocaleString('en-IN') : '15,00,000+'} voters
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">Audited Candidates:</span>
                      <span className="font-semibold text-[var(--ink)] tabular-nums">
                        {seat.candidate_count || 1} Audited
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-data">
                  <span className="text-[10px] text-[var(--muted)]">Delimited 2008</span>
                  <Link
                    href={`/constituencies/${slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast"
                  >
                    <span>Inspect Seat Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

      </main>

      <Footer />
    </div>
  );
}
