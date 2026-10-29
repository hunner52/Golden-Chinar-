import Link from 'next/link';

const items = [
  { href: '/about', label: 'Our Story', title: 'A Legacy Born From Valour', desc: 'Founded in 1992 by Col. Sansar Singh, Vir Chakra (Retd.) — three decades of manufacturing discipline.' },
  { href: '/products', label: 'Products', title: 'Kachi Ghani Mustard Oil', desc: '200ml to 15L bottles, pouches, jerry cans and bulk tins — all AGMARK Grade 1.' },
  { href: '/manufacturing', label: 'Manufacturing', title: '100 TPD Plant in Khairthal', desc: '166 cold-press Kohuls, in-house GLC lab and 8 automated packing lines.' },
  { href: '/private-label', label: 'Private Label', title: 'Your Brand, Our Oil', desc: 'Trusted manufacturing partner to leading national FMCG and export brands.' },
];

export default function Explore() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label mb-3">Explore</span>
          <div className="red-divider mx-auto mb-5" />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-charcoal">
            Everything Behind <span className="text-[#C41E1E]">Every Drop.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="card-white p-7 group block">
              <span className="text-[#C41E1E] text-xs font-inter tracking-widest uppercase font-semibold">{item.label}</span>
              <h3 className="font-playfair text-xl text-charcoal font-bold mt-2 mb-3">{item.title}</h3>
              <p className="text-charcoal/55 font-inter text-sm leading-relaxed">{item.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-[#C41E1E] text-sm font-inter font-semibold">
                Learn more <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
