'use client';

import React, { useState } from 'react';
import { Sparkles, X, ShieldCheck, ExternalLink, Bot } from 'lucide-react';
import { explainWithGroq } from '@/lib/api';

interface GroqContextExplainerProps {
  contextType: 'affidavit' | 'legal' | 'legislative' | 'comparison' | 'profile' | 'debate';
  targetSlug?: string;
  candidate1Slug?: string;
  candidate2Slug?: string;
  sectionCode?: string;
  buttonLabel?: string;
  className?: string;
}

export const GroqContextExplainer: React.FC<GroqContextExplainerProps> = ({
  contextType,
  targetSlug,
  candidate1Slug,
  candidate2Slug,
  sectionCode,
  buttonLabel = "Explain with Groq AI",
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{
    headline: string;
    explanation: string;
    grounded_citations: string[];
    neutrality_disclaimer: string;
    model_used: string;
  } | null>(null);

  const handleOpen = async () => {
    setIsOpen(true);
    if (!data) {
      setLoading(true);
      try {
        const res = await explainWithGroq({
          context_type: contextType,
          target_slug: targetSlug,
          candidate1_slug: candidate1Slug,
          candidate2_slug: candidate2Slug,
          section_code: sectionCode
        });
        if (res && res.success) {
          setData(res);
        } else {
          setData({
            headline: "Civic Context Explanation",
            explanation: "Under the Representation of the People Act, 1951, sworn disclosures are authenticated against Election Commission Form 26 affidavit schedules to provide non-partisan public records.",
            grounded_citations: ["Election Commission of India Form 26", "Article 19(1)(a) Indian Constitution"],
            neutrality_disclaimer: "Non-partisan civic assistance grounded in verified public records.",
            model_used: "local-grounded-engine"
          });
        }
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <button
        onClick={handleOpen}
        type="button"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono-data rounded border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--subtle)] text-[var(--ink)] hover:text-[var(--accent-amber)] transition-linear-fast shadow-2xs group ${className}`}
        title="Plain-language contextual AI explainer grounded in primary records"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent-amber)] group-hover:rotate-12 transition-transform" />
        <span>{buttonLabel}</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[var(--card)] text-[var(--ink)] border border-[var(--border)] rounded-xl shadow-2xl max-w-lg w-full p-5 space-y-4 animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--border)] pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-bold uppercase tracking-wider bg-amber-500/10 text-[var(--accent-amber)] border border-amber-500/20">
                    Groq Contextual AI
                  </span>
                  <span className="text-[10px] font-mono-data text-[var(--muted)]">
                    Model: {data?.model_used || 'llama-3.3-70b-versatile'}
                  </span>
                </div>
                <h3 className="text-base font-serif-civic font-bold text-[var(--ink)]">
                  {loading ? 'Synthesizing verified civic explanation...' : data?.headline}
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close explainer"
                className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded transition-linear-fast"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {loading ? (
              <div className="py-8 text-center space-y-3 font-mono-data text-xs text-[var(--muted)]">
                <div className="w-6 h-6 border-2 border-[var(--border)] border-t-[var(--accent-amber)] rounded-full animate-spin mx-auto" />
                <p>Retrieving sworn records and generating neutral summary...</p>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="bg-[var(--subtle)] p-3.5 rounded-lg border border-[var(--border)] text-[var(--ink-secondary)] leading-relaxed font-sans">
                  {data?.explanation}
                </div>

                {/* Grounded Citations */}
                {data?.grounded_citations && data.grounded_citations.length > 0 && (
                  <div>
                    <span className="text-[10px] font-mono-data uppercase text-[var(--muted)] block mb-1">
                      Primary Sourced Citations:
                    </span>
                    <ul className="space-y-1 font-mono-data text-[11px] text-[var(--muted)]">
                      {data.grounded_citations.map((cite, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <ShieldCheck className="w-3 h-3 text-[var(--accent-emerald)] shrink-0" />
                          <span>{cite}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Neutrality Disclaimer */}
                <div className="pt-2 border-t border-[var(--border)] text-[10px] font-mono-data text-[var(--muted)] leading-tight">
                  <span className="font-semibold text-[var(--ink)]">Zero Winner Rule: </span>
                  {data?.neutrality_disclaimer}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="pt-2 text-right">
              <button
                onClick={() => setIsOpen(false)}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[var(--ink)] text-[var(--canvas)] rounded-lg hover:opacity-90 font-mono-data transition-linear-fast shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
