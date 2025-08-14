import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://powerbreaks.com'),
  title: 'Workday Energy Hacks - PowerBreaks Ebook | Boost Your Daily Productivity',
  description: 'Discover proven strategies to maintain high energy levels throughout your workday. Download our comprehensive ebook with actionable energy hacks for just $19.',
  keywords: 'productivity, energy hacks, workday tips, workplace wellness, productivity ebook, energy management',
  authors: [{ name: 'PowerBreaks' }],
  creator: 'PowerBreaks',
  publisher: 'PowerBreaks',
  robots: 'index, follow',
  openGraph: {
    title: 'Workday Energy Hacks - PowerBreaks Ebook',
    description: 'Discover proven strategies to maintain high energy levels throughout your workday. Download our comprehensive ebook with actionable energy hacks for just $19.',
    type: 'website',
    url: 'https://powerbreaks.com/workday-energy-hacks',
    siteName: 'PowerBreaks',
    images: [
      {
        url: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Workday Energy Hacks Ebook Cover',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workday Energy Hacks - PowerBreaks Ebook',
    description: 'Discover proven strategies to maintain high energy levels throughout your workday. Download our comprehensive ebook with actionable energy hacks for just $19.',
    images: ['https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop'],
  },
  alternates: {
    canonical: 'https://powerbreaks.com/workday-energy-hacks',
  },
  other: {
    'og:type': 'product',
    'product:price:amount': '19.00',
    'product:price:currency': 'USD',
  },
};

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