export type Faq = { q: string; a: string };
export type FaqGroup = { group: string; items: Faq[] };

// Answers deliberately avoid numbers the mill has not confirmed (MOQ, lead times, prices).
export const FAQS: FaqGroup[] = [
  {
    group: 'Product & Quality',
    items: [
      { q: 'What is Kachi Ghani mustard oil?', a: 'Kachi Ghani is the traditional cold-press method: mustard seed is crushed slowly at low temperature, so the oil keeps its natural pungency, aroma and nutrients. Golden Chinar is extracted on 166 cold-press Kohul machines at our Khairthal plant.' },
      { q: 'Is Golden Chinar AGMARK certified?', a: 'Yes. Golden Chinar Kachi Ghani mustard oil is AGMARK Grade 1 — the higher of the two grades for raw/filtered mustard oil under the Government of India\'s AGMARK standards — and fully FSSAI compliant.' },
      { q: 'Is the oil blended with any other oil?', a: 'No. Golden Chinar is 100% pure mustard oil with no blending. FSSAI has also prohibited blending mustard oil with other edible oils since June 2021.' },
      { q: 'How do you test quality?', a: 'Seed is checked on intake with an in-house NIR Analyser, every production batch is tested in our Gas Liquid Chromatography (GLC) lab, oil passes four-stage filtration down to 2.5 microns, and a control sample from each batch is archived for traceability.' },
      { q: 'Which pack sizes are available?', a: '200ml, 500ml and 1L bottles, 1L pouches (centre-seal and side-seal), 2L and 5L jars/jerry cans, 15L tins and bulk supply. All formats are filled on our 8 automated packing lines.' },
    ],
  },
  {
    group: 'Private Label',
    items: [
      { q: 'Can you manufacture mustard oil under my brand?', a: 'Yes. Private label manufacturing is a core part of our business. We manufacture, fill and pack AGMARK Grade 1 Kachi Ghani mustard oil under your brand in any of our SKU sizes.' },
      { q: 'What is the minimum order quantity (MOQ) for private label?', a: 'MOQ depends on the pack format and packaging material (bottles, pouches or tins). Share your formats and expected volumes through our private label quote form and we will confirm the MOQ for your exact requirement.' },
      { q: 'Do you help with labels and packaging?', a: 'Yes. We assist with label development, FSSAI labelling compliance and choosing packaging formats. Nitrogen flushing and inkjet batch coding are standard on our lines.' },
      { q: 'How long does it take to launch a private label brand?', a: 'Timelines depend mainly on label approval and packaging material availability. Our team will give you a clear schedule after the first consultation.' },
    ],
  },
  {
    group: 'Orders & Delivery',
    items: [
      { q: 'Do you supply in bulk?', a: 'Yes. With 100 TPD crushing capacity and 500 MT of on-plant oil storage, we supply bulk quantities to brands, distributors, HoReCa buyers and institutions.' },
      { q: 'Where do you deliver?', a: 'We dispatch pan-India. Our plant in Khairthal is about 80 km from Gurgaon NCR and has direct rail connectivity to the North-Eastern states.' },
      { q: 'Do you export?', a: 'We welcome export enquiries. Select "Export Partnership" on our contact form or message us on WhatsApp with your destination country and volumes.' },
      { q: 'How can I become a distributor?', a: 'Apply on our Distributors page with your firm details and the areas you cover. Our team will call you to discuss territory, samples and pricing.' },
    ],
  },
];
