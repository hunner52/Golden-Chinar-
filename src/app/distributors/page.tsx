import type { Metadata } from 'next';
import { PackageCheck, Truck, ShieldCheck, Factory } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import DistributorForm from '@/components/forms/DistributorForm';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Become a Mustard Oil Distributor',
  description:
    'Become a Golden Chinar Kachi Ghani mustard oil distributor. Factory-direct supply from a 100 TPD AGMARK Grade 1 plant in Rajasthan, full SKU range from 200ml to 15L, pan-India dispatch.',
  path: '/distributors',
  keywords: ['mustard oil distributorship', 'mustard oil dealership', 'edible oil distributor India', 'Kachi Ghani mustard oil wholesale'],
});

const reasons = [
  { Icon: Factory, title: 'Factory-Direct Supply', desc: 'Buy straight from the manufacturer — a 100 TPD plant in Khairthal, Rajasthan, operating since 1992.' },
  { Icon: ShieldCheck, title: 'AGMARK Grade 1', desc: 'Every batch GLC-tested and AGMARK Grade 1 certified — a product retailers and customers trust.' },
  { Icon: PackageCheck, title: 'Full SKU Range', desc: '200ml, 500ml and 1L bottles, 1L pouches, 5L jerry cans and 15L tins — one supplier for every shelf.' },
  { Icon: Truck, title: 'Reliable Dispatch', desc: '500 MT on-plant storage, 125% power backup and direct rail access to North-Eastern states.' },
];

const steps = [
  { n: '01', t: 'Apply', d: 'Share your firm details and the areas you cover using the form below.' },
  { n: '02', t: 'Discussion', d: 'Our team calls you to understand your network, volumes and territory.' },
  { n: '03', t: 'Samples & Pricing', d: 'Receive product samples and distributor pricing for your region.' },
  { n: '04', t: 'Onboarding', d: 'First order, dispatch schedule and ongoing support from our sales team.' },
];

export default function DistributorsPage() {
  return (
    <>
      <PageHeader
        crumb="Distributors"
        eyebrow="Distributor & Dealer Network"
        title="Become a Golden Chinar Distributor"
        intro="Partner with a 30+ year Kachi Ghani manufacturer. Consistent quality, a full SKU range and supply you can plan around."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-label mb-3">Why Partner With Us</span>
            <div className="red-divider mx-auto mb-5" />
            <h2 className="font-playfair text-4xl font-bold text-charcoal">A Product That <span className="text-[#C41E1E]">Sells Itself.</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reasons.map(({ Icon, title, desc }) => (
              <div key={title} className="card-white p-7">
                <div className="w-11 h-11 rounded-full bg-[#C41E1E] text-white flex items-center justify-center mb-5"><Icon size={20} /></div>
                <h3 className="font-playfair text-lg font-bold text-charcoal mb-2">{title}</h3>
                <p className="text-charcoal/55 font-inter text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFF5F5]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-2">
            <span className="section-label mb-3">How It Works</span>
            <div className="red-divider mb-5" />
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-8">From Application to <span className="text-[#C41E1E]">First Dispatch.</span></h2>
            <div className="space-y-6">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-5">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#C41E1E] text-white flex items-center justify-center font-playfair font-bold text-sm">{s.n}</div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold text-charcoal">{s.t}</h3>
                    <p className="text-charcoal/55 font-inter text-sm leading-relaxed">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <DistributorForm />
          </div>
        </div>
      </section>
    </>
  );
}
