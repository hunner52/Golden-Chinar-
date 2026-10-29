'use client';
import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, User } from 'lucide-react';
import { submitLead, type LeadResult } from '@/lib/lead';
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, ADDRESS_LINE_1, ADDRESS_LINE_2, MAP_QUERY, whatsappLink } from '@/lib/site';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import LeadStatus from '@/components/ui/LeadStatus';

const inquiryTypes = ['Distributor Inquiry', 'Private Label Manufacturing', 'Bulk Purchase', 'Export Partnership', 'HoReCa Supply', 'General Inquiry'];

const inputCls =
  'w-full border border-charcoal/15 rounded-xl px-4 py-3 text-charcoal text-sm font-inter placeholder-charcoal/35 focus:outline-none focus:border-[#C41E1E]/50 transition-colors';

export default function Contact({ showMap = true }: { showMap?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedType, setSelectedType] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', city: '', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 90);
          });
        }
      });
    }, { threshold: 0.05 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((e.currentTarget.elements.namedItem('website') as HTMLInputElement)?.value) return; // bot trap
    setSending(true);
    const r = await submitLead(selectedType || 'General Inquiry', {
      'Inquiry Type': selectedType || 'General Inquiry',
      Name: form.name,
      Company: form.company,
      Phone: form.phone,
      Email: form.email,
      City: form.city,
      Message: form.message,
    });
    setSending(false);
    setResult(r);
    if (r !== 'error') setForm({ name: '', company: '', phone: '', email: '', city: '', message: '' });
  };

  const info = [
    { label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, Icon: Phone },
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-[#FFF5F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-label reveal mb-3">Get In Touch</span>
          <div className="red-divider mx-auto mb-5 reveal reveal-delay-1" />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-charcoal reveal reveal-delay-1">
            Let&apos;s Build <span className="text-[#C41E1E]">Together.</span>
          </h2>
          <p className="text-charcoal/60 font-inter mt-4 reveal reveal-delay-2">Distributor, bulk buyer, or private label partner — we&apos;re ready to talk.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="reveal space-y-5">
            {info.map(({ label, value, href, Icon }) => (
              <div key={label} className="card-white p-6 flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-[#C41E1E] flex items-center justify-center flex-shrink-0 text-white"><Icon size={20} /></div>
                <div>
                  <p className="text-[#C41E1E] text-xs font-inter tracking-widest uppercase font-semibold mb-1">{label}</p>
                  <a href={href} className="text-charcoal font-inter font-semibold hover:text-[#C41E1E] transition-colors">{value}</a>
                </div>
              </div>
            ))}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="card-white p-6 flex items-center gap-5 group">
              <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0 text-white"><WhatsAppIcon className="w-6 h-6" /></div>
              <div>
                <p className="text-[#1a9e4b] text-xs font-inter tracking-widest uppercase font-semibold mb-1">WhatsApp</p>
                <span className="text-charcoal font-inter font-semibold group-hover:text-[#1a9e4b] transition-colors">Chat with our sales team →</span>
              </div>
            </a>
            <div className="card-white p-6 flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-[#C41E1E] flex items-center justify-center flex-shrink-0 text-white"><MapPin size={20} /></div>
              <div>
                <p className="text-[#C41E1E] text-xs font-inter tracking-widest uppercase font-semibold mb-1">Address</p>
                <p className="text-charcoal font-inter font-semibold">{ADDRESS_LINE_1}</p>
                <p className="text-charcoal/60 font-inter text-sm">{ADDRESS_LINE_2}</p>
              </div>
            </div>
            <div className="card-white p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-[#C41E1E] flex items-center justify-center flex-shrink-0 text-white"><User size={20} /></div>
              <div>
                <p className="text-[#C41E1E] text-xs font-inter tracking-widest uppercase font-semibold mb-1">Contact Person</p>
                <p className="font-playfair text-xl text-charcoal font-bold">Vikram Singh</p>
                <p className="text-charcoal/50 font-inter text-sm">Jai Vaishno Oil Mills</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="reveal reveal-delay-2 card-white p-8" noValidate={false}>
            <h3 className="font-playfair text-xl text-charcoal font-bold mb-6">Send an Inquiry</h3>
            <fieldset className="flex flex-wrap gap-2 mb-5">
              <legend className="sr-only">Inquiry type</legend>
              {inquiryTypes.map((type) => (
                <button type="button" key={type} onClick={() => setSelectedType(type)} aria-pressed={selectedType === type}
                  className={`px-3 py-1.5 rounded-full text-xs font-inter font-semibold transition-all duration-200 border ${
                    selectedType === type ? 'bg-[#C41E1E] text-white border-[#C41E1E]' : 'border-charcoal/15 text-charcoal/60 hover:border-[#C41E1E]/40 hover:text-[#C41E1E]'
                  }`}>{type}</button>
              ))}
            </fieldset>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required aria-label="Your name" type="text" placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
                <input aria-label="Company name" type="text" placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputCls} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required aria-label="Phone" type="tel" inputMode="tel" pattern="[0-9+\s\-]{8,}" placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                <input aria-label="Email" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} />
              </div>
              <input aria-label="City / State" type="text" placeholder="City / State" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputCls} />
              <textarea aria-label="Requirements" placeholder="Tell us your requirements — SKUs, volumes, timelines..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} />
              <button type="submit" disabled={sending} className="btn-red w-full text-center disabled:opacity-60">
                {sending ? 'Sending…' : 'Send Inquiry'}
              </button>
              <LeadStatus result={result} />
            </div>
          </form>
        </div>

        {showMap && (
          <div className="reveal mt-10 card-white overflow-hidden">
            <iframe
              title="Golden Chinar plant location — Khairthal, Rajasthan"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=14&output=embed`}
              className="w-full h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
