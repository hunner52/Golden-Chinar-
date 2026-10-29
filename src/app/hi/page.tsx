import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Factory, FlaskConical, PackageCheck, Truck, Tag } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { PHONE_DISPLAY, PHONE_TEL, ADDRESS_LINE_1, whatsappLink } from '@/lib/site';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const base = pageMeta({
  title: 'गोल्डन चिनार कच्ची घानी सरसों तेल — 1992 से निर्माता',
  description:
    'गोल्डन चिनार — 1992 से कच्ची घानी सरसों तेल के निर्माता। AGMARK ग्रेड 1, 100 टन प्रतिदिन क्षमता, खैरथल, राजस्थान। प्राइवेट लेबल, थोक आपूर्ति और डिस्ट्रीब्यूटरशिप के लिए संपर्क करें।',
  path: '/hi',
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: 'गोल्डन चिनार कच्ची घानी सरसों तेल — 1992 से निर्माता' },
  alternates: { canonical: '/hi', languages: { 'en-IN': '/', 'hi-IN': '/hi' } },
  openGraph: { ...base.openGraph, locale: 'hi_IN' },
};

const why = [
  { Icon: ShieldCheck, t: 'AGMARK ग्रेड 1', d: 'सरसों तेल के लिए भारत सरकार का उच्च गुणवत्ता प्रमाणन। FSSAI मानकों का पूर्ण पालन।' },
  { Icon: Factory, t: '166 कोल्हू', d: 'पारंपरिक कच्ची घानी विधि से कम तापमान पर पेराई — असली तीखापन और खुशबू बरकरार।' },
  { Icon: FlaskConical, t: 'इन-हाउस GLC लैब', d: 'हर बैच की गैस लिक्विड क्रोमैटोग्राफी जाँच। हर बैच का नमूना सुरक्षित रखा जाता है।' },
  { Icon: PackageCheck, t: '8 ऑटोमैटिक पैकिंग लाइनें', d: '200 ml से 15 लीटर तक — बोतल, पाउच, जार और टिन।' },
  { Icon: Truck, t: 'भरोसेमंद सप्लाई', d: '500 टन भंडारण, 125% पावर बैकअप और पूर्वोत्तर राज्यों के लिए सीधी रेल सुविधा।' },
  { Icon: Tag, t: 'प्राइवेट लेबल', d: 'आपका ब्रांड, हमारा तेल — लेबल और FSSAI अनुपालन में पूरी मदद।' },
];

const products = ['200 ml बोतल', '500 ml बोतल', '1 लीटर बोतल', '1 लीटर पाउच', '2 लीटर जार', '5 लीटर जार', '15 लीटर टिन', 'थोक (बल्क) आपूर्ति'];

export default function HindiHome() {
  return (
    <div lang="hi">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0">
          <Image src="/images/mustard-field.jpg" alt="सरसों के खेत" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#C41E1E]/85 via-[#9B1515]/75 to-[#C41E1E]/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#F5C518] text-sm font-inter font-semibold tracking-widest">स्थापना 1992 · खैरथल, राजस्थान</span>
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mt-5 mb-6">
            परंपरा से बना। <span className="text-[#F5C518]">पीढ़ियों का भरोसा।</span>
          </h1>
          <p className="text-white/85 text-lg md:text-xl font-inter max-w-2xl mx-auto mb-10 leading-relaxed">
            शुद्ध कच्ची घानी सरसों तेल — AGMARK ग्रेड 1 प्रमाणित, देश के अग्रणी FMCG और एक्सपोर्ट ब्रांडों का भरोसेमंद निर्माता।
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappLink('नमस्ते, मुझे गोल्डन चिनार सरसों तेल के बारे में जानकारी चाहिए।')} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-7 py-3.5 font-inter font-semibold hover:bg-[#1ebe5b] transition-colors">
              <WhatsAppIcon className="w-5 h-5" /> व्हाट्सऐप पर बात करें
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-outline-white">कॉल करें: {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="section-label mb-3">हमारी कहानी</span>
          <div className="red-divider mx-auto mb-5" />
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-6">वीरता से जन्मी <span className="text-[#C41E1E]">एक विरासत।</span></h2>
          <p className="text-charcoal/65 font-inter text-lg leading-relaxed">
            जय वैष्णो ऑयल मिल्स की स्थापना 1992 में कर्नल संसार सिंह, वीर चक्र (सेवानिवृत्त) ने की थी। 30 वर्षों की सैन्य सेवा के बाद उन्होंने वही अनुशासन, ईमानदारी और शुद्धता के प्रति समर्पण इस मिल में लगाया — जो आज भी हमारी हर बूँद की पहचान है।
          </p>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 bg-[#FFF5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-label mb-3">गोल्डन चिनार क्यों</span>
            <div className="red-divider mx-auto mb-5" />
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal">उच्चतम मानकों पर <span className="text-[#C41E1E]">निर्मित।</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {why.map(({ Icon, t, d }) => (
              <div key={t} className="card-white p-7">
                <div className="w-11 h-11 rounded-full bg-[#C41E1E] text-white flex items-center justify-center mb-5"><Icon size={20} /></div>
                <h3 className="font-playfair text-xl font-bold text-charcoal mb-2">{t}</h3>
                <p className="text-charcoal/60 font-inter text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="section-label mb-3">हमारे उत्पाद</span>
          <div className="red-divider mx-auto mb-5" />
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-4">हर पैक में <span className="text-[#C41E1E]">शुद्धता।</span></h2>
          <p className="text-charcoal/60 font-inter mb-10">हर पैक में वही AGMARK ग्रेड 1 कच्ची घानी सरसों तेल।</p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {products.map((p) => (
              <span key={p} className="px-5 py-2.5 rounded-full bg-[#FFF5F5] border border-[#C41E1E]/20 text-[#C41E1E] font-inter font-semibold text-sm">{p}</span>
            ))}
          </div>
          <Image src="/images/products-range.jpg" alt="गोल्डन चिनार सरसों तेल के सभी पैक" width={1400} height={400} className="w-full rounded-2xl object-cover h-48 md:h-64" />
        </div>
      </section>

      {/* B2B */}
      <section className="py-20 bg-[#C41E1E] text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 border border-white/15 rounded-2xl p-8">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-3">प्राइवेट लेबल निर्माण</h2>
            <p className="text-white/75 font-inter leading-relaxed mb-6">आप ब्रांड बनाइए, उत्पाद हम बनाएँगे। AGMARK ग्रेड 1 तेल, सभी पैक साइज़, कस्टम लेबलिंग और नाइट्रोजन फ्लशिंग।</p>
            <Link href="/private-label/quote" className="btn-yellow">कोटेशन प्राप्त करें</Link>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl p-8">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold mb-3">डिस्ट्रीब्यूटर बनें</h2>
            <p className="text-white/75 font-inter leading-relaxed mb-6">फैक्ट्री से सीधी सप्लाई, 200 ml से 15 लीटर तक पूरी रेंज और भरोसेमंद डिस्पैच। अपने क्षेत्र के लिए आवेदन करें।</p>
            <Link href="/distributors" className="btn-yellow">आवेदन करें</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-4">आइए साथ मिलकर <span className="text-[#C41E1E]">आगे बढ़ें।</span></h2>
          <p className="text-charcoal/60 font-inter mb-2">संपर्क व्यक्ति: विक्रम सिंह · जय वैष्णो ऑयल मिल्स</p>
          <p className="text-charcoal/60 font-inter mb-8">{ADDRESS_LINE_1}, खैरथल, जिला अलवर, राजस्थान — 301404</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={whatsappLink('नमस्ते, मुझे गोल्डन चिनार सरसों तेल के बारे में जानकारी चाहिए।')} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-7 py-3.5 font-inter font-semibold hover:bg-[#1ebe5b] transition-colors">
              <WhatsAppIcon className="w-5 h-5" /> व्हाट्सऐप करें
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-red">कॉल करें: {PHONE_DISPLAY}</a>
          </div>
          <p className="mt-8 text-sm font-inter text-charcoal/50"><Link href="/" className="underline">Read this page in English →</Link></p>
        </div>
      </section>
    </div>
  );
}
