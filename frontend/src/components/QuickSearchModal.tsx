'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { SAMPLE_POLITICIANS } from '@/data/mumbaiPoliticians';
import { PoliticianProfile } from '@/types/politician';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPolitician: (politician: PoliticianProfile) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({ isOpen, onClose, onSelectPolitician }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPoliticians = query.trim() === ''
    ? SAMPLE_POLITICIANS
    : SAMPLE_POLITICIANS.filter(p =>
        p.fullName.toLowerCase().includes(query.toLowerCase()) ||
        p.vernacularName.includes(query) ||
        p.constituencyName.toLowerCase().includes(query.toLowerCase()) ||
        p.partyName.toLowerCase().includes(query.toLowerCase()) ||
        p.partyAbbreviation.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-[var(--border)] flex items-center gap-2.5 bg-[var(--subtle)]">
          <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
          <input
            type="text"
            placeholder="Search candidate, party, or constituency... (ESC to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full text-xs font-mono-data bg-transparent text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-hidden"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded transition-linear-fast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border)] p-1">
          {filteredPoliticians.length > 0 ? (
            filteredPoliticians.map((politician) => (
              <button
                key={politician.id}
                onClick={() => {
                  onSelectPolitician(politician);
                  onClose();
                }}
                className="w-full p-2.5 text-left hover:bg-[var(--subtle)] rounded flex items-center justify-between transition-linear-fast font-mono-data text-xs group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[var(--subtle)] border border-[var(--border)] flex items-center justify-center font-bold text-[var(--ink)] font-serif-civic text-xs shrink-0">
                    {politician.fullName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--ink)] flex items-center gap-1.5">
                      <span>{politician.fullName}</span>
                      <span className="text-[var(--muted)] font-normal font-serif-civic">
                        ({politician.vernacularName})
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--muted)] mt-0.5">
                      <span>{politician.partyAbbreviation}</span>
                      <span className="mx-1">·</span>
                      <span>{politician.constituencyName} ({politician.constituencyType})</span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-3">
                  <div className="font-bold text-[var(--ink)] tabular-nums">
                    {politician.finances.totalAssets.formattedDisplay.split('(')[0]}
                  </div>
                  <div className="text-[10px] text-[var(--muted)] flex items-center justify-end gap-1 group-hover:text-[var(--ink)]">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-xs font-mono-data text-[var(--muted)]">
              No candidates matching &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-2.5 bg-[var(--subtle)] border-t border-[var(--border)] text-[10px] font-mono-data text-[var(--muted)] flex items-center justify-between">
          <span>Press ESC to exit</span>
          <span>Sourced from ECI Form 26</span>
        </div>

      </div>
    </div>
  );
};
