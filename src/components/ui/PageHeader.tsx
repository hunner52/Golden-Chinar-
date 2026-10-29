import Link from 'next/link';

export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumb,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  crumb: string;
}) {
  return (
    <section className="relative bg-[#C41E1E] pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#C41E1E] via-[#B01A1A] to-[#9B1515]" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs font-inter tracking-widest uppercase text-white/50">
          <Link href="/" className="hover:text-[#F5C518] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#F5C518]">{crumb}</span>
        </nav>
        <span className="text-[#F5C518] text-xs font-inter font-semibold tracking-[0.3em] uppercase block mb-4">{eyebrow}</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white leading-tight">{title}</h1>
        <p className="text-white/75 font-inter text-lg mt-5 leading-relaxed max-w-2xl mx-auto">{intro}</p>
      </div>
    </section>
  );
}
