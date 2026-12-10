import type { Metadata, Viewport } from 'next';
import { Noto_Sans, Noto_Sans_Devanagari, Noto_Sans_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';

// Official Government of India UX4G / GIGW 3.0 Standard Typeface System
const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gov-sans',
  display: 'swap'
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-gov-devanagari',
  display: 'swap'
});

const notoSansMono = Noto_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-gov-mono',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'NetaLens — All-India Public Representatives Registry & Civic Accountability Portal',
  description:
    'Pan-India civic transparency portal indexing verified Lok Sabha MPs, Rajya Sabha MPs, MLAs, MLCs, Municipal Councillors, Gram Panchayats, and sworn ECI Form 26 public records across all 28 States and 8 Union Territories.',
  openGraph: {
    title: 'NetaLens — All-India Public Representatives Registry & Civic Accountability Portal',
    description:
      'Pan-India civic transparency portal indexing verified elected representatives and sworn ECI Form 26 public records across all 28 States and 8 Union Territories.',
    type: 'website'
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png'
  },
  keywords: [
    'NetaLens',
    'Indian Parliament',
    'Election Commission of India',
    'ECI Form 26',
    'Public Representatives Registry',
    'Lok Sabha',
    'Rajya Sabha',
    'Vidhan Sabha',
    'Vidhan Parishad',
    'Municipal Councillors',
    'Gram Panchayat',
    'Article 19(1)(a)'
  ],
  authors: [{ name: 'NetaLens Civic Public Registry' }]
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B3B6E'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${notoSansDevanagari.variable} ${notoSansMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] antialiased selection:bg-[var(--gov-navy-soft)] selection:text-[var(--gov-navy)] transition-colors">
        <a href="#main-content" className="skip-to-content">
          Skip to Main Content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
