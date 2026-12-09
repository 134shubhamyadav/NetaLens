import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';

export const metadata: Metadata = {
  title: 'NetaLens (नेता लेंस) — Civic Intelligence & Public Accountability Platform',
  description: "Don't just see the poster. Know the person. Official public records, sworn Election Commission Form 26 affidavits, and parliamentary performance records across Indian governance.",
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  keywords: [
    'NetaLens',
    'Indian Politics',
    'Election Commission of India',
    'ECI Form 26',
    'ADR India',
    'MyNeta',
    'Mumbai Lok Sabha',
    'Civic Tech',
    'Voter Information',
    'Politician Report Card'
  ],
  authors: [{ name: 'NetaLens Civic-Tech Initiative' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B0C10',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] antialiased selection:bg-amber-100 selection:text-amber-900 dark:selection:bg-amber-900/40 dark:selection:text-amber-200 transition-colors">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
