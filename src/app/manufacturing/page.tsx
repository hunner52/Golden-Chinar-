import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Process from '@/components/sections/Process';
import Manufacturing from '@/components/sections/Manufacturing';
import Quality from '@/components/sections/Quality';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Mustard Oil Manufacturing Plant — Khairthal, Rajasthan',
  description:
    'Inside the Golden Chinar plant: 100 TPD crushing, 166 cold-press Kohuls, in-house GLC lab, 500 MT storage and 8 automated packing lines. AGMARK Grade 1 & FSSAI compliant.',
  path: '/manufacturing',
  keywords: ['mustard oil manufacturer', 'mustard oil plant Rajasthan', 'Kachi Ghani manufacturing', 'AGMARK Grade 1 manufacturer', 'Khairthal Alwar'],
});

export default function ManufacturingPage() {
  return (
    <>
      <PageHeader
        crumb="Manufacturing"
        eyebrow="RIICO Industrial Area · Khairthal"
        title="Mustard Oil Manufacturing in India's Mustard Heartland"
        intro="100 TPD capacity, traditional Kohul cold-pressing at scale, and batch-wise GLC testing — every drop traceable from seed to seal."
      />
      <Process />
      <Manufacturing />
      <Quality />
      <CtaBand />
    </>
  );
}
