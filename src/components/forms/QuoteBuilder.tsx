'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { submitLead, type LeadResult } from '@/lib/lead';
import LeadStatus from '@/components/ui/LeadStatus';

const FORMATS = ['200ml Bottle', '500ml Bottle', '1L Bottle', '1L Pouch', '2L Jar', '5L Jerry Can', '15L Tin', 'Bulk (Tanker / Drums)'];
const VOLUMES = ['Under 5 MT / month', '5–20 MT / month', '20–50 MT / month', '50+ MT / month', 'Not sure yet'];
const STAGES = ['Launching a new brand', 'Existing brand — adding a supplier', 'Existing brand — switching supplier', 'Export / overseas brand'];
const SUPPORT = ['Label & packaging design', 'FSSAI / labelling compliance guidance', 'Nitrogen flushing', 'Custom cartons'];

const inputCls =
  'w-full border border-charcoal/15 rounded-xl px-4 py-3 text-charcoal text-sm font-inter placeholder-charcoal/35 focus:outline-none focus:border-[#C41E1E]/50 transition-colors';

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-inter font-medium border transition-all duration-200 text-left ${
        active ? 'bg-[#C41E1E] text-white border-[#C41E1E]' : 'bg-white border-charcoal/15 text-charcoal/70 hover:border-[#C41E1E]/40'
      }`}>
      <span className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${active ? 'bg-white text-[#C41E1E]' : 'border border-charcoal/25'}`}>
        {active && <Check size={12} strokeWidth={3} />}
      </span>
      {children}
    </button>
  );
}

export default function QuoteBuilder() {
  const [step, setStep] = useState(1);
  const [formats, setFormats] = useState<string[]>([]);
  const [volume, setVolume] = useState('');
  const [stage, setStage] = useState('');
  const [support, setSupport] = useState<string[]>([]);
  const [c, setC] = useState({ name: '', company: '', phone: '', email: '', city: '', notes: '' });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const canNext = step === 1 ? formats.length > 0 : step === 2 ? !!volume && !!stage : true;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const r = await submitLead('Private Label Quote', {
      Name: c.name,
      Company: c.company,
      Phone: c.phone,
      Email: c.email,
      City: c.city,
      'Pack Formats': formats.join(', '),
      'Monthly Volume': volume,
      'Brand Stage': stage,
      'Support Needed': support.join(', ') || 'None',
      Notes: c.notes,
    });
    setSending(false);
    setResult(r);
  };

  if (result === 'sent' || result === 'whatsapp') {
    return (
      <div className="card-white p-10 text-center max-w-2xl mx-auto">
        <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto mb-5"><Check size={28} /></div>
        <h2 className="font-playfair text-3xl font-bold text-charcoal mb-3">Quote request received</h2>
        <p className="text-charcoal/60 font-inter mb-6">Our private label team will review your requirement and get back to you with pricing and timelines.</p>
        <LeadStatus result={result} />
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-white p-6 md:p-10 max-w-3xl mx-auto">
      {/* Progress */}
      <ol className="flex items-center gap-2 mb-8" aria-label="Progress">
        {['Pack formats', 'Volume & brand', 'Your details'].map((label, i) => (
          <li key={label} className="flex-1">
            <div className={`h-1.5 rounded-full ${step > i ? 'bg-[#C41E1E]' : 'bg-charcoal/10'}`} />
            <span className={`block mt-2 text-xs font-inter font-semibold tracking-wide ${step === i + 1 ? 'text-[#C41E1E]' : 'text-charcoal/40'}`}>
              {i + 1}. {label}
            </span>
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div>
          <h2 className="font-playfair text-2xl font-bold text-charcoal mb-2">Which pack formats do you need?</h2>
          <p className="text-charcoal/55 font-inter text-sm mb-6">Select all that apply — every format is AGMARK Grade 1 Kachi Ghani.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {FORMATS.map((f) => <Chip key={f} active={formats.includes(f)} onClick={() => toggle(formats, setFormats, f)}>{f}</Chip>)}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-charcoal mb-4">Expected monthly volume</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {VOLUMES.map((v) => <Chip key={v} active={volume === v} onClick={() => setVolume(v)}>{v}</Chip>)}
            </div>
          </div>
          <div>
            <h3 className="font-playfair text-xl font-bold text-charcoal mb-4">Where is your brand today?</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {STAGES.map((s) => <Chip key={s} active={stage === s} onClick={() => setStage(s)}>{s}</Chip>)}
            </div>
          </div>
          <div>
            <h3 className="font-playfair text-xl font-bold text-charcoal mb-4">Support you&apos;d like <span className="text-charcoal/40 text-base font-inter font-normal">(optional)</span></h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {SUPPORT.map((s) => <Chip key={s} active={support.includes(s)} onClick={() => toggle(support, setSupport, s)}>{s}</Chip>)}
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-playfair text-2xl font-bold text-charcoal mb-2">Where should we send your quote?</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input required aria-label="Your name" placeholder="Your Name *" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} className={inputCls} />
            <input aria-label="Brand / company" placeholder="Brand / Company" value={c.company} onChange={(e) => setC({ ...c, company: e.target.value })} className={inputCls} />
            <input required aria-label="Phone" type="tel" inputMode="tel" pattern="[0-9+\s\-]{8,}" placeholder="Phone / WhatsApp *" value={c.phone} onChange={(e) => setC({ ...c, phone: e.target.value })} className={inputCls} />
            <input aria-label="Email" type="email" placeholder="Email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} className={inputCls} />
          </div>
          <input aria-label="City / State / Country" placeholder="City / State / Country" value={c.city} onChange={(e) => setC({ ...c, city: e.target.value })} className={inputCls} />
          <textarea aria-label="Anything else" rows={3} placeholder="Anything else? Target launch date, markets, label ideas…" value={c.notes} onChange={(e) => setC({ ...c, notes: e.target.value })} className={`${inputCls} resize-none`} />
          <div className="rounded-xl bg-[#FFF5F5] p-4 text-sm font-inter text-charcoal/70">
            <strong className="text-charcoal">Summary:</strong> {formats.join(', ')} · {volume} · {stage}
          </div>
          <LeadStatus result={result} />
        </div>
      )}

      <div className="flex items-center justify-between mt-10">
        {step > 1 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="text-charcoal/60 font-inter text-sm font-semibold hover:text-[#C41E1E]">← Back</button>
        ) : <span />}
        {step < 3 ? (
          <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className="btn-red disabled:opacity-40 disabled:cursor-not-allowed">Continue →</button>
        ) : (
          <button type="submit" disabled={sending} className="btn-red disabled:opacity-60">{sending ? 'Sending…' : 'Request My Quote'}</button>
        )}
      </div>
    </form>
  );
}
