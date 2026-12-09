'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = "" }) => {
  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-mono-data text-[var(--muted)] ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link 
            href="/" 
            className="hover:text-[var(--ink)] inline-flex items-center gap-1 transition-linear-fast"
            title="Return to Home"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-[var(--muted)] opacity-60" />
              {item.href && !isLast ? (
                <Link 
                  href={item.href} 
                  className="hover:text-[var(--ink)] hover:underline transition-linear-fast"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[var(--ink)] font-semibold truncate max-w-xs" aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
