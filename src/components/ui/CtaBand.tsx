import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '@/lib/site';
import WhatsAppIcon from './WhatsAppIcon';

export default function CtaBand({
  title = 'Ready to Partner With Golden Chinar?',
  text = 'Distributor, bulk buyer or private label brand — talk to our team about volumes, SKUs and pricing.',
  primaryHref = '/contact',
  primaryLabel = 'Send an Inquiry',
}: { title?: string; text?: string; primaryHref?: string; primaryLabel?: string }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="red-divider mx-auto mb-5" />
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal">{title}</h2>
        <p className="text-charcoal/60 font-inter mt-4 leading-relaxed">{text}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href={primaryHref} className="btn-red">{primaryLabel}</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#25D366] text-[#1a9e4b] px-6 py-3 font-inter font-semibold text-sm hover:bg-[#25D366] hover:text-white transition-colors">
            <WhatsAppIcon className="w-5 h-5" /> WhatsApp Us
          </a>
          <a href={`tel:${PHONE_TEL}`} className="text-[#C41E1E] font-inter font-semibold text-sm hover:underline">{PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}
