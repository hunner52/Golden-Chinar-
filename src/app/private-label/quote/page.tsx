import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import QuoteBuilder from '@/components/forms/QuoteBuilder';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Get a Private Label Mustard Oil Quote',
  description:
    'Build your private label mustard oil quote in 60 seconds — choose pack formats from 200ml to bulk, monthly volume and packaging support. AGMARK Grade 1 Kachi Ghani from Golden Chinar.',
  path: '/private-label/quote',
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        crumb="Private Label Quote"
        eyebrow="Takes about 60 seconds"
        title="Get a Private Label Quote"
        intro="Tell us your pack formats and volumes — our team will come back with pricing, MOQs and timelines for your brand."
      />
      <section className="py-16 md:py-20 bg-[#FFF5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <QuoteBuilder />
        </div>
      </section>
    </>
  );
}
