import type { Metadata } from 'next';
import Script from 'next/script';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CookieBanner } from '@/components/layout/cookie-banner';
import { ScrollToTop } from '@/components/layout/scroll-to-top';

const title = 'Ramply Work | Automation & Customer Intelligence for SMB Growth';
const description =
  'Ramply Work powers the Ramply Connect ecosystem—Sense, Insight, and Engage—to help small and medium businesses automate workflows, unlock customer intelligence, and grow with confidence.';

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://www.ramplywork.com'),
  openGraph: {
    title,
    description,
    url: 'https://www.ramplywork.com',
    siteName: 'Ramply Work',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description
  },
  alternates: {
    canonical: 'https://www.ramplywork.com'
  }
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ramply Work',
  url: 'https://www.ramplywork.com',
  logo: 'https://www.ramplywork.com/logo.png',
  founder: {
    '@type': 'Person',
    name: 'Numan Ashraf'
  },
  description,
  sameAs: [
    'https://www.linkedin.com/company/ramplywork',
    'https://twitter.com/ramplywork'
  ],
  brand: {
    '@type': 'Brand',
    name: 'Ramply Connect',
    slogan: 'Automation, insight, and engagement for modern operators'
  },
  makesOffer: [
    {
      '@type': 'Service',
      name: 'Ramply Sense',
      description: 'Capture customer signals through check-ins, QR flows, and visit tracking.'
    },
    {
      '@type': 'Service',
      name: 'Ramply Insight',
      description: 'Visual dashboards and analytics to decode customer behavior.'
    },
    {
      '@type': 'Service',
      name: 'Ramply Engage',
      description: 'Personalized loyalty, offers, and promotions that drive repeat revenue.'
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <Script id="ga-script" async src="https://www.googletagmanager.com/gtag/js?id=G-PCM33PWL8L"></Script>
        <Script id="ga-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PCM33PWL8L');
          `}
        </Script>
        <Script id="structured-data" type="application/ld+json">
          {JSON.stringify(structuredData)}
        </Script>
      </head>
      <body className="bg-background text-foreground">
        <Header />
        <main className="min-h-[60vh] bg-gradient-to-b from-white via-white to-background">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <ScrollToTop />
      </body>
    </html>
  );
}
