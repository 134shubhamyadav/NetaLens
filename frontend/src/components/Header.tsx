'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { QuickSearchModal } from './QuickSearchModal';
import { AshokaWheelEmblem, ReadingProgressBar } from './MotionPrimitives';

interface HeaderProps {
  onOpenScanner?: () => void;
  onOpenSearch?: () => void;
}

type FontScale = 'sm' | 'md' | 'lg';

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalSearchOpen, setInternalSearchOpen] = useState(false);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [isScrolled, setIsScrolled] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const triggerSearch = () => {
    if (onOpenSearch) {
      onOpenSearch();
    } else {
      setInternalSearchOpen(true);
    }
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('netalens-font-scale') as FontScale | null;
      if (saved === 'sm' || saved === 'md' || saved === 'lg') {
        applyFontScale(saved);
      }
    } catch {
      // Ignore storage failures in restricted iframes
    }
  }, []);

  const applyFontScale = (scale: FontScale) => {
    setFontScale(scale);
    const root = document.documentElement;
    root.classList.remove('gov-text-sm', 'gov-text-lg');
    if (scale === 'sm') root.classList.add('gov-text-sm');
    if (scale === 'lg') root.classList.add('gov-text-lg');
    try {
      localStorage.setItem('netalens-font-scale', scale);
    } catch {
      // Ignore storage failures
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (onOpenSearch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setInternalSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const primaryNavLinks = [
    { href: '/politicians', label: 'Representatives' },
    { href: '/constituencies', label: 'States & Seats' },
    { href: '/parties', label: 'Parties' },
    { href: '/compare', label: 'Compare' },
    { href: '/methodology', label: 'Methodology' }
  ];

  const mobileDrawerLinks = [
    { href: '/', label: 'Home' },
    { href: '/politicians', label: 'Representatives Directory' },
    { href: '/urban-local-bodies', label: 'Nagarsevaks & Urban Local Bodies' },
    { href: '/constituencies', label: 'States, UTs & Districts' },
    { href: '/parties', label: 'Political Parties' },
    { href: '/compare', label: 'Compare Leaders' },
    { href: '/scanner', label: 'Poster Scanner' },
    { href: '/news', label: 'Parliament & Debates' },
    { href: '/activity', label: 'Public Activity Feed' },
    { href: '/methodology', label: 'Methodology & Standards' },
    { href: '/about', label: 'About NetaLens' }
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Official GIGW 3.0 Top Tricolor Hairline & Accessibility Ribbon (Non-Sticky for clean mobile budget) */}
      <div className="gov-tricolor-bar" aria-hidden="true" />
      <div className="bg-[#0B223F] dark:bg-[#060D1A] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 min-w-0 truncate">
            <span className="font-semibold text-white whitespace-nowrap">
              Bharat Civic Public Registry
            </span>
            <span aria-hidden="true" className="text-slate-500 hidden sm:inline">
              |
            </span>
            <span className="text-slate-300 hidden sm:inline truncate">
              28 States &amp; 8 Union Territories &middot; ECI Form 26 &amp; Digital Sansad Records
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#main-content"
              className="hidden md:inline text-slate-300 hover:text-white transition-colors whitespace-nowrap"
            >
              Skip to Main Content
            </a>

            <span aria-hidden="true" className="hidden md:inline text-slate-600">
              |
            </span>

            {/* GIGW Text Size Adjuster */}
            <div
              className="inline-flex items-center gap-1"
              role="group"
              aria-label="Adjust text size"
            >
              {(
                [
                  { id: 'sm', label: 'A-' },
                  { id: 'md', label: 'A' },
                  { id: 'lg', label: 'A+' }
                ] as const
              ).map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => applyFontScale(opt.id)}
                  aria-pressed={fontScale === opt.id}
                  className={`px-1.5 py-0.5 text-[11px] font-mono-data rounded transition-colors cursor-pointer ${
                    fontScale === opt.id
                      ? 'bg-white text-[#0B223F] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span aria-hidden="true" className="text-slate-600">
              |
            </span>

            {/* Contrast / Theme Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {resolvedTheme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky 3-Zone Institutional Header */}
      <header
        className={`sticky top-0 z-40 w-full bg-[var(--card)]/95 backdrop-blur-md border-b border-[var(--border)] transition-shadow duration-200 ${
          isScrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[var(--ink)] hover:text-[var(--gov-navy)] transition-colors whitespace-nowrap shrink-0 group"
          >
            <AshokaWheelEmblem
              size={26}
              className="text-[var(--gov-navy)] transition-transform duration-300 group-hover:rotate-15 shrink-0"
            />
            <span className="text-xl font-bold tracking-tight font-serif-civic whitespace-nowrap">
              NetaLens
            </span>
          </Link>

          {/* Zone 2: 5 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--ink-secondary)]"
          >
            {primaryNavLinks.map(link => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-active={active ? 'true' : 'false'}
                  className={`gov-nav-link py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--gov-navy)] font-semibold'
                      : 'hover:text-[var(--ink)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={triggerSearch}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[var(--gov-navy)] hover:bg-[var(--gov-navy-hover)] rounded-md inline-flex items-center gap-2 transition-linear-fast cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
              title="Search All-India leaders, states, districts & seats (Ctrl+K / Cmd+K)"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Search Registry</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden p-2 text-[var(--ink-secondary)] hover:text-[var(--ink)] rounded-md border border-[var(--border)] bg-[var(--subtle)] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Reading Depth Progress Indicator */}
        <ReadingProgressBar />

        {/* Smooth Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--card)] border-t border-[var(--border)] animate-gov-drawer shadow-lg">
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm"
            >
              {mobileDrawerLinks.map(link => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-md transition-colors ${
                      active
                        ? 'bg-[var(--gov-navy-soft)] text-[var(--gov-navy)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {!onOpenSearch && (
        <QuickSearchModal
          isOpen={internalSearchOpen}
          onClose={() => setInternalSearchOpen(false)}
        />
      )}
    </>
  );
};
