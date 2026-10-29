import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Legacy from '@/components/sections/Legacy';
import Stats from '@/components/sections/Stats';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About Us — Jai Vaishno Oil Mills, Since 1992',
  description:
    'The story of Golden Chinar and Jai Vaishno Oil Mills — founded in 1992 by Col. Sansar Singh, Vir Chakra (Retd.). Three decades of Kachi Ghani mustard oil manufacturing in Khairthal, Rajasthan.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        eyebrow="Est. 1992 · Khairthal, Rajasthan"
        title="About Golden Chinar & Jai Vaishno Oil Mills"
        intro="Founded by a Vir Chakra decorated war hero and built on military-grade discipline — three decades of pure Kachi Ghani mustard oil."
      />
      <Legacy />
      <Stats />
      <CtaBand />
    </>
  );
}
