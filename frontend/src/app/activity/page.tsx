'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { LiveCivicFeed } from '@/components/LiveCivicFeed';

export default function ActivityTimelinePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        
        {/* Breadcrumb */}
        <Breadcrumbs items={[{ label: 'Political Activity & Live Telemetry' }]} />

        {/* Live Civic Feed Component */}
        <LiveCivicFeed />

      </main>

      <Footer />
    </div>
  );
}
