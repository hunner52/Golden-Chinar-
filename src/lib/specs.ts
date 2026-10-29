// ─── Product specifications & certificates ──────────────────────────────────
// These sections stay HIDDEN on the site until real data is added here.
// Only enter values confirmed by the mill / lab reports.

export type Spec = { label: string; value: string };
export const PRODUCT_SPECS: Spec[] = [
  // Examples (uncomment and fill with confirmed values):
  // { label: 'Allyl isothiocyanate (pungency)', value: '≥ 0.__ % w/w' },
  // { label: 'Acid value', value: '≤ __' },
  // { label: 'Moisture & insoluble impurities', value: '≤ __ %' },
  // { label: 'Shelf life', value: '__ months from packing' },
];

export type PackSpec = { pack: string; perCarton: string; moq?: string };
export const PACK_SPECS: PackSpec[] = [
  // { pack: '1L Bottle', perCarton: '__ bottles' },
];

export type Cert = { name: string; detail: string; file: string };
export const CERTIFICATES: Cert[] = [
  // Put PDFs in /public/docs and list them here, e.g.:
  // { name: 'AGMARK Grade 1 Certificate', detail: 'Directorate of Marketing & Inspection', file: '/docs/agmark-certificate.pdf' },
  // { name: 'FSSAI Licence', detail: 'Licence No. ____', file: '/docs/fssai-licence.pdf' },
];
