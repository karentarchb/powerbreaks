import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.powerbreaks.site'),
  title: 'PowerBreaks — Workday Energy Hacks: Reduce Stress & Boost Focus in Minutes',
  description:
    'Beat work stress and regain focus with short, science-backed PowerBreaks. Get the “Workday Energy Hacks” ebook + printable “My Planner” for $19.',
  keywords: [
    'work stress','burnout prevention','workplace wellness','productivity','focus',
    'breathing exercises','desk stretches','digital detox','energy management',
    'mindfulness at work','office ergonomics','posture reset','micro breaks','workday energy'
  ],
  alternates: { canonical: 'https://www.powerbreaks.site/' },
  icons: {
    icon: [{ url: '/assets/powerbreaks-logo.svg', type: 'image/svg+xml' }],
    shortcut: '/assets/powerbreaks-logo.svg',
    apple: '/assets/powerbreaks-logo.svg',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.powerbreaks.site/',
    siteName: 'PowerBreaks',
    title: 'PowerBreaks — Workday Energy Hacks',
    description:
      'Short, science-backed PowerBreaks to reduce stress and boost focus. Includes printable “My Planner”.',
    images: [
      {
        url: 'https://www.powerbreaks.site/og/cover.jpg',
        width: 1200,
        height: 630,
        alt: 'PowerBreaks: Workday Energy Hacks',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PowerBreaks — Workday Energy Hacks',
    description: 'Reduce work stress and boost focus in minutes with science-backed PowerBreaks.',
    images: ['https://www.powerbreaks.site/og/cover.jpg'],
    creator: '@powerbreaks',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  applicationName: 'PowerBreaks',
  themeColor: '#5B6CFF',
  category: 'Health & Wellness',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}