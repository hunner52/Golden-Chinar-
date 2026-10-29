import type { Metadata } from 'next';
import './globals.css';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import Analytics from '@/components/Analytics';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_URL, SITE_NAME, OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Golden Chinar | Kachi Ghani Mustard Oil | Jai Vaishno Oil Mills',
    template: '%s | Golden Chinar',
  },
  description:
    "Golden Chinar — India's premium Kachi Ghani mustard oil manufacturer since 1992. AGMARK Grade 1 certified. 100 TPD capacity. Private label, bulk supply & consumer packaging. Khairthal, Alwar, Rajasthan.",
  authors: [{ name: 'Jai Vaishno Oil Mills' }],
  creator: 'Jai Vaishno Oil Mills',
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: OG_IMAGE }],
  },
  robots: { index: true, follow: true },
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION to the HTML-tag verification code.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Golden Chinar',
      legalName: 'Jai Vaishno Oil Mills',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo-leaf.jpg`,
      foundingDate: '1992',
      founder: { '@type': 'Person', name: 'Col. Sansar Singh, Vir Chakra (Retd.)' },
      description: 'Kachi Ghani mustard oil manufacturer — AGMARK Grade 1, private label and bulk supply.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-97838-20000',
        email: 'jvomsales@gmail.com',
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#business`,
      name: 'Golden Chinar — Jai Vaishno Oil Mills',
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE}`,
      telephone: '+919783820000',
      email: 'jvomsales@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'G-46, RIICO Industrial Area',
        addressLocality: 'Khairthal',
        addressRegion: 'Rajasthan',
        postalCode: '301404',
        addressCountry: 'IN',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#050505" />
      </head>
      <body className="bg-black text-ivory antialiased overflow-x-hidden grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
