import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import WhyUs from '@/components/sections/WhyUs';
import Explore from '@/components/sections/Explore';
import Stats from '@/components/sections/Stats';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Golden Chinar | Kachi Ghani Mustard Oil Manufacturer Since 1992',
    description:
      "Golden Chinar — India's premium Kachi Ghani mustard oil manufacturer since 1992. AGMARK Grade 1, 100 TPD capacity. Trusted by leading FMCG brands. Private label & bulk supply.",
    path: '/',
  }),
  title: { absolute: 'Golden Chinar | Kachi Ghani Mustard Oil Manufacturer Since 1992' },
  alternates: { canonical: '/', languages: { 'en-IN': '/', 'hi-IN': '/hi' } },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyUs />
      <Explore />
      <Stats />
      <CtaBand />
    </>
  );
}
