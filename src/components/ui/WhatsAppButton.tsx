'use client';
import { usePathname } from 'next/navigation';
import { whatsappLink } from '@/lib/site';
import WhatsAppIcon from './WhatsAppIcon';

function messageFor(path: string) {
  if (path.startsWith('/private-label')) return "Hi, I'm interested in private label mustard oil manufacturing.";
  if (path.startsWith('/distributors')) return "Hi, I'd like to become a Golden Chinar distributor.";
  if (path.startsWith('/products')) return "Hi, I'd like pricing for Golden Chinar Kachi Ghani mustard oil.";
  if (path.startsWith('/hi')) return 'नमस्ते, मुझे गोल्डन चिनार सरसों तेल के बारे में जानकारी चाहिए।';
  return "Hi, I'm interested in Golden Chinar mustard oil (bulk / private label).";
}

export default function WhatsAppButton() {
  const path = usePathname() || '/';
  return (
    <a
      href={whatsappLink(messageFor(path))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 pl-4 pr-5 py-3 hover:bg-[#1ebe5b] transition-colors"
    >
      <WhatsAppIcon className="w-6 h-6" />
      <span className="hidden sm:inline font-inter font-semibold text-sm">Chat on WhatsApp</span>
    </a>
  );
}
