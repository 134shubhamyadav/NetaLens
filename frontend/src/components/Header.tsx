'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Camera, Search, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { QuickSearchModal } from './QuickSearchModal';

interface HeaderProps {
  onOpenScanner?: () => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalSearchOpen, setInternalSearchOpen] = useState(false);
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

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/politicians', label: 'Leaders' },
    { href: '/constituencies', label: 'States & Seats' },
    { href: '/parties', label: 'Parties' },
    { href: '/compare', label: 'Compare' },
    { href: '/news', label: 'News & Debates' },
    { href: '/activity', label: 'Activity Feed' },
    { href: '/scanner', label: 'Scanner' },
    { href: '/methodology', label: 'Methodology' },
    { href: '/about', label: 'About' }
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--card)] border-b border-[var(--border)] transition-linear-fast shadow-2xs">
        {/* Top Gazette Status Bar */}
        <div className="bg-stone-950 text-stone-300 text-[10px] sm:text-[11px] py-1 px-4 font-mono-data border-b border-stone-800">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-stone-300 font-semibold uppercase tracking-wider">
                NetaLens All-India Civic Archive
              </span>
              <span className="text-stone-700 hidden sm:inline">·</span>
              <span className="text-stone-300 hidden sm:inline">
                28 States &amp; 8 Union Territories
              </span>
              <span className="text-stone-700">·</span>
              <span className="text-stone-400">ECI Form 26 &amp; Digital Sansad</span>
            </div>
            <div className="hidden md:flex items-center gap-3 text-stone-400 text-[10px]">
              <span>Article 19(1)(a)</span>
              <span>·</span>
              <span>Zero Winner Rule</span>
              <span>·</span>
              <span className="text-emerald-400 font-medium">All-India Registry Live</span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 focus:outline-hidden group shrink-0">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-stone-900 border border-[var(--border)] group-hover:scale-105 transition-transform duration-150">
              <Image
                src="/logo.png"
                alt="NetaLens Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold tracking-tight text-[var(--ink)] font-serif-civic">
                NetaLens
              </span>
              <span className="text-xs text-[var(--muted)] font-serif-civic hidden sm:inline">
                (नेता लेंस)
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-xs font-mono-data text-[var(--muted)] overflow-x-auto">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 py-1 rounded transition-linear-fast whitespace-nowrap ${
                  isActive(link.href)
                    ? 'text-[var(--ink)] font-bold bg-[var(--subtle)] border border-[var(--border)]'
                    : 'hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Action Cluster */}
          <div className="flex items-center gap-2">
            {/* Global Quick Search Trigger (always available on every page) */}
            <button
              onClick={triggerSearch}
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-[var(--muted)] bg-[var(--subtle)] border border-[var(--border)] rounded hover:border-[var(--border-strong)] hover:text-[var(--ink)] transition-linear-fast font-mono-data cursor-pointer shadow-2xs"
              title="Search All-India leaders, states, districts & places (Cmd+K / Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search India...</span>
              <kbd className="px-1 text-[10px] bg-[var(--border)] text-[var(--ink-secondary)] rounded font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--subtle)] border border-[var(--border)] hover:border-[var(--border-strong)] rounded transition-linear-fast cursor-pointer shadow-2xs"
              title={`Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} mode`}
              aria-label="Toggle visual theme"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-stone-700" />
              )}
            </button>

            {/* Primary Action CTA */}
            <Link
              href="/scanner"
              className="px-3 py-1.5 text-xs font-semibold font-mono-data text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white rounded inline-flex items-center gap-1.5 transition-linear-fast cursor-pointer shadow-xs"
            >
              <Camera className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Scan Poster</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-[var(--muted)] hover:text-[var(--ink)] rounded"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--card)] border-b border-[var(--border)] px-4 py-3 space-y-2 font-mono-data text-xs">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                triggerSearch();
              }}
              className="w-full flex items-center justify-between px-3 py-2 text-[var(--muted)] bg-[var(--subtle)] border border-[var(--border)] rounded text-left"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[var(--muted)]" />
                <span>Search leader, state, district, city...</span>
              </div>
              <kbd className="px-1 text-[10px] bg-[var(--border)] text-[var(--ink-secondary)] rounded font-mono">
                ⌘K
              </kbd>
            </button>
            <div className="flex flex-col gap-1 pt-2 border-t border-[var(--border)] text-[var(--ink)]">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 px-2.5 rounded transition-linear-fast ${
                    isActive(link.href)
                      ? 'text-[var(--ink)] font-bold bg-[var(--subtle)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--subtle)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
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
