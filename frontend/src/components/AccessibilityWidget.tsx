'use client';

import React, { useState, useEffect } from 'react';
import { Eye, Type, Contrast, Sparkles, X, Check, HelpCircle } from 'lucide-react';

export const AccessibilityWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Load persisted accessibility settings safely under iframe storage restrictions
    try {
      const savedSize = window.localStorage.getItem('netalens-a11y-size');
      const savedContrast = window.localStorage.getItem('netalens-a11y-contrast');
      const savedMotion = window.localStorage.getItem('netalens-a11y-motion');

      if (savedSize === 'large' || savedSize === 'xlarge') {
        applyFontSize(savedSize);
      }
      if (savedContrast === 'true') {
        applyHighContrast(true);
      }
      if (savedMotion === 'true') {
        applyReducedMotion(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const applyFontSize = (size: 'normal' | 'large' | 'xlarge') => {
    setFontSize(size);
    try {
      window.localStorage.setItem('netalens-a11y-size', size);
    } catch {
      // Ignore storage errors
    }
    const root = document.documentElement;
    if (size === 'large') {
      root.style.fontSize = '112.5%';
    } else if (size === 'xlarge') {
      root.style.fontSize = '125%';
    } else {
      root.style.fontSize = '100%';
    }
  };

  const applyHighContrast = (enable: boolean) => {
    setIsHighContrast(enable);
    try {
      window.localStorage.setItem('netalens-a11y-contrast', enable ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
    if (enable) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  const applyReducedMotion = (enable: boolean) => {
    setIsReducedMotion(enable);
    try {
      window.localStorage.setItem('netalens-a11y-motion', enable ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
    if (enable) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  };

  return (
    <>
      {/* Floating Accessibility Trigger Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="UX4G Accessibility Settings"
          title="Accessibility Settings (Font size, contrast, motion)"
          className="p-2.5 rounded-full bg-[var(--ink)] text-[var(--canvas)] hover:opacity-90 transition-linear-fast shadow-lg border border-[var(--border)] flex items-center gap-1.5 text-xs font-mono-data group cursor-pointer"
        >
          <Eye className="w-4 h-4 text-[var(--accent-amber)] group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline font-semibold pr-1">Accessibility</span>
        </button>
      </div>

      {/* Accessibility Settings Panel Popover */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 z-50 w-80 bg-[var(--card)] text-[var(--ink)] rounded-xl border border-[var(--border)] shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-[var(--accent-amber)]" />
              <h3 className="text-xs font-bold uppercase tracking-wider font-mono-data">
                UX4G Accessibility 3.0
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close accessibility options"
              className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4 pt-3 text-xs">
            {/* Text Resizing Control */}
            <div>
              <label className="text-[11px] font-mono-data text-[var(--muted)] uppercase tracking-wide block mb-1.5">
                Text Sizing (Article 19 Accessible)
              </label>
              <div className="grid grid-cols-3 gap-1.5 bg-[var(--subtle)] p-1 rounded-lg border border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => applyFontSize('normal')}
                  className={`py-1 rounded font-mono-data text-xs transition-linear-fast cursor-pointer ${
                    fontSize === 'normal'
                      ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-2xs'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  A (100%)
                </button>
                <button
                  type="button"
                  onClick={() => applyFontSize('large')}
                  className={`py-1 rounded font-mono-data text-xs transition-linear-fast cursor-pointer ${
                    fontSize === 'large'
                      ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-2xs'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  A+ (115%)
                </button>
                <button
                  type="button"
                  onClick={() => applyFontSize('xlarge')}
                  className={`py-1 rounded font-mono-data text-xs transition-linear-fast cursor-pointer ${
                    fontSize === 'xlarge'
                      ? 'bg-[var(--card)] text-[var(--ink)] font-bold shadow-2xs'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  A++ (125%)
                </button>
              </div>
            </div>

            {/* High Contrast Mode Toggle */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-semibold block font-mono-data text-xs">High Contrast Mode</span>
                <span className="text-[10px] text-[var(--muted)]">WCAG AAA contrast borders</span>
              </div>
              <button
                type="button"
                aria-label="Toggle High Contrast Mode"
                aria-pressed={isHighContrast}
                onClick={() => applyHighContrast(!isHighContrast)}
                className={`w-10 h-5 rounded-full transition-colors relative p-0.5 border cursor-pointer ${
                  isHighContrast
                    ? 'bg-[var(--accent-emerald)] border-[var(--accent-emerald)]'
                    : 'bg-[var(--subtle)] border-[var(--border)]'
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                    isHighContrast ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Reduced Motion Toggle */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-semibold block font-mono-data text-xs">Reduced Motion</span>
                <span className="text-[10px] text-[var(--muted)]">Minimizes smooth animations</span>
              </div>
              <button
                type="button"
                aria-label="Toggle Reduced Motion"
                aria-pressed={isReducedMotion}
                onClick={() => applyReducedMotion(!isReducedMotion)}
                className={`w-10 h-5 rounded-full transition-colors relative p-0.5 border cursor-pointer ${
                  isReducedMotion
                    ? 'bg-[var(--accent-emerald)] border-[var(--accent-emerald)]'
                    : 'bg-[var(--subtle)] border-[var(--border)]'
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                    isReducedMotion ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Keyboard Shortcuts Notice */}
            <div className="pt-2 border-t border-[var(--border)] text-[10px] text-[var(--muted)] font-mono-data space-y-1">
              <div className="flex justify-between">
                <span>Quick Search:</span>
                <kbd className="px-1 py-0.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)]">⌘K / Ctrl+K</kbd>
              </div>
              <div className="flex justify-between">
                <span>Close Dialogs:</span>
                <kbd className="px-1 py-0.5 rounded bg-[var(--subtle)] border border-[var(--border)] text-[var(--ink)]">Esc</kbd>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
