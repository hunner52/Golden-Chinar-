import type { Metadata } from 'next';

// Live site is served on www (apex should redirect here in Vercel → Domains).
export const SITE_URL = 'https://www.goldenchinar.com';
export const SITE_NAME = 'Golden Chinar';
export const OG_IMAGE = '/images/products-range.jpg';

export const PAGES = [
  { path: '/', priority: 1 },
  { path: '/private-label', priority: 0.9 },
  { path: '/private-label/quote', priority: 0.8 },
  { path: '/products', priority: 0.9 },
  { path: '/manufacturing', priority: 0.8 },
  { path: '/distributors', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/contact', priority: 0.7 },
  { path: '/faq', priority: 0.6 },
  { path: '/blog', priority: 0.6 },
  { path: '/hi', priority: 0.7 },
] as const;

export function pageMeta({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: OG_IMAGE, alt: 'Golden Chinar Kachi Ghani mustard oil range' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
