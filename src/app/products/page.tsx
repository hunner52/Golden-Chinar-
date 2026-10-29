import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Products from '@/components/sections/Products';
import SpecsAndCerts from '@/components/sections/SpecsAndCerts';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Kachi Ghani Mustard Oil — 200ml to Bulk',
  description:
    'Golden Chinar Kachi Ghani mustard oil in 200ml, 500ml, 1L bottles, 1L pouches, 5L jerry cans, 15L and bulk tins. AGMARK Grade 1 certified. Retail, HoReCa and private label supply.',
  path: '/products',
  keywords: ['Kachi Ghani mustard oil', 'mustard oil 1 litre', 'mustard oil 5 litre', 'bulk mustard oil', 'AGMARK Grade 1 mustard oil'],
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumb="Products"
        eyebrow="AGMARK Grade 1 · Every Format"
        title="Kachi Ghani Mustard Oil — 200ml to Bulk"
        intro="Cold-pressed in our own plant and packed on 8 automated lines — from household bottles to 15L tins and bulk supply."
      />
      <Products />
      <SpecsAndCerts />
      <CtaBand title="Need Bulk or Custom Packaging?" text="Tell us your SKU sizes and volumes — we'll come back with availability and pricing." primaryHref="/private-label/quote" primaryLabel="Get a Quote" />
    </>
  );
}
