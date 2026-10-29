'use client';
import { useState } from 'react';
import { submitLead, type LeadResult } from '@/lib/lead';
import LeadStatus from '@/components/ui/LeadStatus';

const inputCls =
  'w-full border border-charcoal/15 rounded-xl px-4 py-3 text-charcoal text-sm font-inter placeholder-charcoal/35 focus:outline-none focus:border-[#C41E1E]/50 transition-colors bg-white';

const BUSINESS = ['FMCG / Edible Oil Distributor', 'Wholesaler / Kirana Supplier', 'HoReCa Supplier', 'Modern Trade / Retail Chain', 'Exporter', 'Other'];
const POTENTIAL = ['Under 1 MT / month', '1–5 MT / month', '5–20 MT / month', '20+ MT / month'];

export default function DistributorForm() {
  const [f, setF] = useState({ name: '', firm: '', phone: '', email: '', city: '', area: '', business: '', potential: '', gst: '', notes: '' });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const r = await submitLead('Distributor Application', {
      Name: f.name,
      Company: f.firm,
      Phone: f.phone,
      Email: f.email,
      'City / State': f.city,
      'Areas Covered': f.area,
      'Business Type': f.business,
      'Monthly Potential': f.potential,
      'GST Registered': f.gst,
      Notes: f.notes,
    });
    setSending(false);
    setResult(r);
  };

  return (
    <form onSubmit={submit} className="card-white p-6 md:p-10 space-y-4">
      <h2 className="font-playfair text-2xl font-bold text-charcoal mb-2">Apply to Become a Distributor</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <input required aria-label="Your name" placeholder="Your Name *" value={f.name} onChange={set('name')} className={inputCls} />
        <input required aria-label="Firm name" placeholder="Firm / Company Name *" value={f.firm} onChange={set('firm')} className={inputCls} />
        <input required aria-label="Phone" type="tel" inputMode="tel" pattern="[0-9+\s\-]{8,}" placeholder="Phone / WhatsApp *" value={f.phone} onChange={set('phone')} className={inputCls} />
        <input aria-label="Email" type="email" placeholder="Email" value={f.email} onChange={set('email')} className={inputCls} />
        <input required aria-label="City and state" placeholder="City / State *" value={f.city} onChange={set('city')} className={inputCls} />
        <input aria-label="Areas covered" placeholder="Districts / areas you cover" value={f.area} onChange={set('area')} className={inputCls} />
        <select required aria-label="Business type" value={f.business} onChange={set('business')} className={inputCls}>
          <option value="">Business type *</option>
          {BUSINESS.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select aria-label="Monthly potential" value={f.potential} onChange={set('potential')} className={inputCls}>
          <option value="">Expected monthly volume</option>
          {POTENTIAL.map((p) => <option key={p}>{p}</option>)}
        </select>
        <select aria-label="GST registered" value={f.gst} onChange={set('gst')} className={inputCls}>
          <option value="">GST registered?</option>
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>
      <textarea aria-label="About your business" rows={3} placeholder="Tell us about your network — retailers served, brands you distribute, warehousing…" value={f.notes} onChange={set('notes')} className={`${inputCls} resize-none`} />
      <button type="submit" disabled={sending || result === 'sent'} className="btn-red w-full text-center disabled:opacity-60">
        {sending ? 'Sending…' : 'Submit Application'}
      </button>
      <LeadStatus result={result} />
    </form>
  );
}
