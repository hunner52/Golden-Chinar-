import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import PrivateLabel from '@/components/sections/PrivateLabel';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Private Label Mustard Oil Manufacturer in India',
  description:
    'Private label Kachi Ghani mustard oil manufacturing — trusted by leading national FMCG and export brands. AGMARK Grade 1, all SKU sizes, custom labelling, 35 TPD Kachi Ghani capacity.',
  path: '/private-label',
  keywords: ['private label mustard oil', 'mustard oil contract manufacturer', 'white label mustard oil India', 'third party mustard oil manufacturing', 'Kachi Ghani private label'],
});

export default function PrivateLabelPage() {
  return (
    <>
      <PageHeader
        crumb="Private Label"
        eyebrow="AGMARK Grade 1 · FSSAI · All SKU Sizes"
        title="Private Label Mustard Oil Manufacturer"
        intro="The manufacturing partner behind leading mustard oil brands across India. You build the brand — we build the product."
      />
      <PrivateLabel />
      <CtaBand title="Launch Your Mustard Oil Brand" text="Share your brand, SKU sizes and expected volumes — our team will guide you from label to dispatch." primaryHref="/private-label/quote" primaryLabel="Get a Private Label Quote" />
    </>
  );
}
