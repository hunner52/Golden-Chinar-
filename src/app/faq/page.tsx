import type { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta } from '@/lib/seo';
import { FAQS } from '@/lib/faq';

export const metadata: Metadata = pageMeta({
  title: 'FAQ — Kachi Ghani Mustard Oil, Private Label & Bulk Supply',
  description:
    'Answers about Golden Chinar Kachi Ghani mustard oil: AGMARK Grade 1 quality, pack sizes, private label manufacturing, MOQs, bulk supply, delivery and distributorship.',
  path: '/faq',
});

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.flatMap((g) => g.items).map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader
        crumb="FAQ"
        eyebrow="Frequently Asked Questions"
        title="Questions About Golden Chinar"
        intro="Quality, private label, bulk orders and delivery — the answers buyers ask us for most."
      />
      <section className="py-20 bg-[#FFF5F5]">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          {FAQS.map((g) => (
            <div key={g.group}>
              <h2 className="font-playfair text-2xl font-bold text-charcoal mb-5">{g.group}</h2>
              <div className="space-y-3">
                {g.items.map((f) => (
                  <details key={f.q} className="card-white group p-0 overflow-hidden">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-inter font-semibold text-charcoal hover:text-[#C41E1E]">
                      {f.q}
                      <ChevronDown size={18} className="flex-shrink-0 transition-transform group-open:rotate-180 text-[#C41E1E]" />
                    </summary>
                    <p className="px-5 pb-5 -mt-1 text-charcoal/65 font-inter text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Still Have a Question?" text="Our team usually replies on WhatsApp within working hours." />
    </>
  );
}
