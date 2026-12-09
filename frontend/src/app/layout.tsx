import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';

export const metadata: Metadata = {
  title: 'NetaLens — All-India Civic Intelligence & Public Accountability Platform',
  description: 'Pan-India civic transparency platform covering all 28 States, 8 Union Territories, districts, cities, places, parliamentary & assembly constituencies, political parties, and sworn ECI Form 26 public records.',
  openGraph: {
    title: 'NetaLens — All-India Civic Intelligence & Public Accountability Platform',
    description: 'Pan-India civic transparency platform covering all 28 States, 8 Union Territories, districts, cities, places, parliamentary & assembly constituencies, political parties, and sworn ECI Form 26 public records.',
    type: 'website',
  },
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
    'All India States',
    'Lok Sabha',
    'Vidhan Sabha',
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
