import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Contact from '@/components/sections/Contact';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contact — Distributor, Bulk & Private Label Inquiries',
  description:
    'Contact Golden Chinar (Jai Vaishno Oil Mills), G-46 RIICO Industrial Area, Khairthal, Alwar, Rajasthan. Call +91 97838 20000 for distributor, bulk, export, HoReCa and private label inquiries.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Khairthal · Alwar · Rajasthan"
        title="Contact Golden Chinar"
        intro="Distributor, bulk buyer, exporter or private label partner — reach our team directly."
      />
      <Contact />
    </>
  );
}
