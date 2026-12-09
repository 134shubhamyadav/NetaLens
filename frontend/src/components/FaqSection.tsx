'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does NetaLens identify a candidate from a street poster?',
    answer: 'NetaLens analyzes candidate facial features, registered party symbols (e.g., Lotus, Torch, Hand, Bow and Arrow), and written Devnagari/English slogans, querying authenticated Election Commission records.'
  },
  {
    question: 'What occurs if a photograph is blurry, obstructed, or ambiguous?',
    answer: 'Under strict Data Integrity rules, NetaLens never associates a public record when match confidence falls below threshold. Instead, the system prompts for explicit candidate confirmation from local electoral roll records.'
  },
  {
    question: 'Where do financial declarations and legal proceedings originate?',
    answer: 'Data is aggregated strictly from sworn Form 26 oath affidavits submitted to the Election Commission of India (ECI), Association for Democratic Reforms (ADR / MyNeta) archives, and parliamentary attendance registers.'
  },
  {
    question: 'Does NetaLens recommend candidates or compute voter scores?',
    answer: 'Never. NetaLens is strictly non-partisan and non-judgmental. We never compute moral scores, declare winners, or provide voting advice. Verified public records are displayed side-by-side for independent civic assessment.'
  },
  {
    question: 'Is voter privacy preserved when uploading a photograph?',
    answer: 'Yes. Processing occurs strictly in-memory to transcribe visual tokens. No personal biometric identifiers, GPS trails, or device telemetries are retained or logged.'
  }
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-[var(--canvas)] border-b border-[var(--border)] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-4 h-4 text-[var(--accent-amber)]" />
            <p className="text-[11px] font-mono-data uppercase tracking-wider text-[var(--muted)]">
              Documentation &amp; Methodology
            </p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] font-serif-civic">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
            Methodology, verification protocols, and citizen privacy standards.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[var(--card)] rounded-lg border border-[var(--border)] overflow-hidden shadow-xs hover:border-[var(--border-strong)] transition-linear-fast"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[var(--ink)] text-sm hover:bg-[var(--subtle)] transition-linear-fast"
                >
                  <span className="font-serif-civic">{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--muted)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--ink)]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[var(--ink-secondary)] leading-relaxed border-t border-[var(--border)] font-sans">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
