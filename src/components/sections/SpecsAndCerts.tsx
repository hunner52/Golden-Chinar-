import { FileText } from 'lucide-react';
import { PRODUCT_SPECS, PACK_SPECS, CERTIFICATES } from '@/lib/specs';

export default function SpecsAndCerts() {
  if (!PRODUCT_SPECS.length && !PACK_SPECS.length && !CERTIFICATES.length) return null;
  return (
    <section id="specifications" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label mb-3">Specifications & Certificates</span>
          <div className="red-divider mx-auto mb-5" />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-charcoal">Proof, Not <span className="text-[#C41E1E]">Promises.</span></h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {PRODUCT_SPECS.length > 0 && (
            <div className="card-white p-8">
              <h3 className="font-playfair text-xl font-bold text-charcoal mb-5">Typical Product Specification</h3>
              <dl className="divide-y divide-charcoal/10">
                {PRODUCT_SPECS.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 py-3 font-inter text-sm">
                    <dt className="text-charcoal/60">{s.label}</dt><dd className="font-semibold text-charcoal text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {PACK_SPECS.length > 0 && (
            <div className="card-white p-8">
              <h3 className="font-playfair text-xl font-bold text-charcoal mb-5">Pack & Carton Details</h3>
              <dl className="divide-y divide-charcoal/10">
                {PACK_SPECS.map((p) => (
                  <div key={p.pack} className="flex justify-between gap-4 py-3 font-inter text-sm">
                    <dt className="text-charcoal/60">{p.pack}</dt>
                    <dd className="font-semibold text-charcoal text-right">{p.perCarton}{p.moq ? ` · MOQ ${p.moq}` : ''}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        {CERTIFICATES.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {CERTIFICATES.map((c) => (
              <a key={c.file} href={c.file} target="_blank" rel="noopener" className="card-white p-6 flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-[#C41E1E] text-white flex items-center justify-center flex-shrink-0"><FileText size={22} /></div>
                <div>
                  <p className="font-inter font-semibold text-charcoal group-hover:text-[#C41E1E]">{c.name}</p>
                  <p className="font-inter text-xs text-charcoal/50">{c.detail} · PDF</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
