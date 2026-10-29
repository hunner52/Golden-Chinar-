// Single place to change contact details used across the site.
export const PHONE_DISPLAY = '+91 97838 20000';
export const PHONE_TEL = '+919783820000';
export const WHATSAPP_NUMBER = '919783820000'; // country code + number, no "+"
export const EMAIL = 'jvomsales@gmail.com';
export const ADDRESS_LINE_1 = 'G-46, RIICO Industrial Area';
export const ADDRESS_LINE_2 = 'Khairthal, District Alwar, Rajasthan — 301404';
export const MAP_QUERY = 'Jai Vaishno Oil Mills, G-46 RIICO Industrial Area, Khairthal, Rajasthan 301404';

export function whatsappLink(message = "Hi, I'm interested in Golden Chinar mustard oil.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
