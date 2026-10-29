import type { LeadResult } from '@/lib/lead';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

export default function LeadStatus({ result }: { result: LeadResult | null }) {
  if (!result) return null;
  if (result === 'sent')
    return (
      <div role="status" className="rounded-xl bg-green-50 border border-green-200 p-5 text-green-800 font-inter text-sm">
        <strong>Thank you — enquiry received.</strong> Our team will call you within one working day.
      </div>
    );
  if (result === 'whatsapp')
    return (
      <div role="status" className="rounded-xl bg-green-50 border border-green-200 p-5 text-green-800 font-inter text-sm">
        <strong>WhatsApp opened with your details.</strong> Just press send and our team will reply shortly.
      </div>
    );
  return (
    <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-5 text-red-800 font-inter text-sm">
      Something went wrong sending your enquiry. Please call <a className="underline font-semibold" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a> or use WhatsApp.
    </div>
  );
}
