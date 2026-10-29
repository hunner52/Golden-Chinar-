import { whatsappLink } from './site';

// Leads are emailed via Web3Forms (free). Set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel →
// Project → Settings → Environment Variables. The key is public by design.
// Without a key, the lead is handed to WhatsApp so it is never lost.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export type LeadResult = 'sent' | 'whatsapp' | 'error';

export async function submitLead(
  type: string,
  fields: Record<string, string>,
): Promise<LeadResult> {
  const summary = Object.entries(fields)
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

  if (!KEY) {
    window.open(whatsappLink(`New ${type} enquiry — Golden Chinar website\n\n${summary}`), '_blank', 'noopener');
    return 'whatsapp';
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: KEY,
        subject: `[Golden Chinar] ${type} — ${fields['Company'] || fields['Name'] || 'New enquiry'}`,
        from_name: 'Golden Chinar Website',
        botcheck: '',
        ...fields,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success !== false) {
      const w = window as unknown as { gtag?: (...a: unknown[]) => void };
      w.gtag?.('event', 'generate_lead', { lead_type: type });
      return 'sent';
    }
    return 'error';
  } catch {
    return 'error';
  }
}
