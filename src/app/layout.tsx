import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { geist, geistMono } from './fonts';
import { SkipLink } from '@/components/layout/SkipLink';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AnalyticsScript } from '@/components/analytics/AnalyticsScript';
import { PageTransition } from '@/components/motion/PageTransition';
import { siteContent } from '@/content/site';
import { getSiteUrl, isPreviewEnv } from '@/lib/seo';
import '@/styles/globals.css';

const siteUrl = getSiteUrl();
const preview = isPreviewEnv();

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: `${siteContent.name} | ${siteContent.slogan}`,
  description: siteContent.shortDescription,
  openGraph: {
    type: 'website',
    siteName: siteContent.name,
    title: `${siteContent.name} | ${siteContent.slogan}`,
    description: siteContent.shortDescription,
    locale: 'en',
    images: [
      {
        url: '/og/default.png',
        width: 1200,
        height: 630,
        alt: `${siteContent.name}. ${siteContent.slogan}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteContent.name} | ${siteContent.slogan}`,
    description: siteContent.shortDescription,
    images: ['/og/default.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  ...(preview ? { robots: { index: false, follow: false } } : {}),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-light-surface font-body text-light-primary antialiased selection:bg-accent selection:text-on-accent">
        <SkipLink label={siteContent.skipLink} />
        <Navbar />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <AnalyticsScript />
      </body>
    </html>
  );
}
