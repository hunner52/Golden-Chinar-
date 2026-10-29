import Link from 'next/link';
import type { ReactNode } from 'react';

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  readMins: number;
  tag: string;
  body: ReactNode;
};

export const POSTS: Post[] = [
  {
    slug: 'kachi-ghani-vs-refined-mustard-oil',
    title: 'Kachi Ghani vs Refined Mustard Oil: What’s the Difference?',
    description:
      'How Kachi Ghani (cold-pressed) mustard oil is made, how it differs from expeller-pressed and refined mustard oil, and how to tell them apart on the label.',
    date: '2026-10-15',
    readMins: 5,
    tag: 'Buying Guide',
    body: (
      <>
        <p>
          Walk down the edible oil aisle of any Indian store and you will see “Kachi Ghani”, “cold pressed”, “expeller pressed” and “refined” printed on mustard oil packs. They are not marketing synonyms. Each describes a different way of getting oil out of the seed — and the method decides how the oil smells, tastes and behaves in your kitchen.
        </p>
        <h2>How Kachi Ghani mustard oil is made</h2>
        <p>
          <em>Kachi Ghani</em> literally means “raw mill”. Mustard seed is crushed slowly in a traditional press called a <strong>kohlu</strong> (Kohul), which keeps the temperature low. Because the oil is never heated, it keeps the compound that gives mustard oil its sharp, eye-watering pungency: <strong>allyl isothiocyanate</strong> (AIT). After pressing, the oil is simply filtered.
        </p>
        <p>
          At Golden Chinar, this happens on 166 cold-press Kohul machines at our plant in Khairthal, Rajasthan, followed by four-stage filtration down to 2.5 microns.
        </p>
        <h2>Expeller-pressed (“Pakki Ghani”)</h2>
        <p>
          Expeller presses crush seed faster and under higher pressure, which generates more heat. Yield is higher, but some of the volatile pungent compounds are lost, so the oil is usually milder and lighter in aroma.
        </p>
        <h2>Refined mustard oil</h2>
        <p>
          Refined oil is typically extracted with a solvent and then put through refining steps — degumming, neutralising, bleaching and deodorising. The result is a pale, neutral oil with a higher smoke point, but the characteristic mustard pungency is largely removed in the process.
        </p>
        <h2>Side-by-side</h2>
        <table>
          <thead>
            <tr><th></th><th>Kachi Ghani</th><th>Expeller</th><th>Refined</th></tr>
          </thead>
          <tbody>
            <tr><td>Process</td><td>Slow, low-temperature crushing</td><td>High-pressure crushing</td><td>Solvent extraction + refining</td></tr>
            <tr><td>Pungency</td><td>Strong, natural</td><td>Moderate</td><td>Minimal</td></tr>
            <tr><td>Colour</td><td>Deep golden</td><td>Golden</td><td>Pale yellow</td></tr>
            <tr><td>Best for</td><td>Pickles, tadka, traditional curries</td><td>Everyday cooking</td><td>High-heat frying where a neutral taste is wanted</td></tr>
          </tbody>
        </table>
        <h2>How to check what you are buying</h2>
        <ul>
          <li><strong>Look for the AGMARK mark and grade.</strong> Under AGMARK standards, mustard oil can only be declared Kachi Ghani or cold pressed if it naturally contains at least 0.20% allyl isothiocyanate. Read our <Link href="/blog/agmark-grade-1-mustard-oil-explained">AGMARK grades explainer</Link>.</li>
          <li><strong>Check it is not blended.</strong> FSSAI has prohibited blending mustard oil with other edible oils since June 2021, so a pack labelled mustard oil should be 100% mustard.</li>
          <li><strong>Trust your nose.</strong> Genuine Kachi Ghani oil has an unmistakably sharp aroma the moment you open the bottle.</li>
        </ul>
        <p>
          Looking to stock or brand Kachi Ghani mustard oil? See our <Link href="/products">product range</Link> or <Link href="/private-label/quote">request a private label quote</Link>.
        </p>
      </>
    ),
  },
  {
    slug: 'how-to-start-a-mustard-oil-brand-in-india',
    title: 'How to Start Your Own Mustard Oil Brand in India (Private Label Guide)',
    description:
      'A step-by-step guide to launching a mustard oil brand with a private label manufacturer — positioning, choosing a manufacturer, FSSAI licence, trademark, labelling and distribution.',
    date: '2026-10-15',
    readMins: 7,
    tag: 'Private Label',
    body: (
      <>
        <p>
          Mustard oil is one of India’s most-used cooking oils, especially across the north, east and north-east. You do not need to build a crushing plant to sell it under your own name: most brands work with a <strong>private label (contract) manufacturer</strong> who crushes, tests, fills and packs the oil under the brand’s label. Here is how a typical launch works.
        </p>
        <h2>1. Decide your positioning</h2>
        <p>
          Who are you selling to — households in a particular region, premium urban buyers, restaurants and caterers (HoReCa), or export markets? Your answer decides the oil type (Kachi Ghani vs refined), pack sizes and price point. Kachi Ghani is the natural choice for a brand built on tradition and pungency.
        </p>
        <h2>2. Choose the right manufacturer</h2>
        <p>Your brand’s reputation will sit on your manufacturer’s quality. Ask every shortlisted manufacturer:</p>
        <ul>
          <li>Are you AGMARK certified, and for which grade?</li>
          <li>Do you have an in-house lab, and is every batch tested?</li>
          <li>Which pack formats can you fill — bottles, pouches, jars, tins?</li>
          <li>What is your capacity and storage, so supply does not dry up when you grow?</li>
          <li>Do you keep batch samples and coding for traceability?</li>
        </ul>
        <h2>3. Get your FSSAI licence</h2>
        <p>
          As the brand owner you will need your own FSSAI registration or licence (the category depends on your turnover and operations), in addition to the manufacturer’s licence. Your label will usually show both the manufacturer’s and the marketer’s details.
        </p>
        <h2>4. Protect your brand name</h2>
        <p>
          Run a trademark search before you design anything, then file a trademark application for your brand name and logo. It is far cheaper than re-branding later.
        </p>
        <h2>5. Design a compliant label</h2>
        <p>
          Edible oil labels must follow the FSSAI labelling regulations and the Legal Metrology (Packaged Commodities) Rules. That typically means the product name, net quantity, MRP, manufacturing/packing date and best-before, batch number, nutritional information, the veg logo, FSSAI logo and licence numbers, and manufacturer and marketer addresses. A good manufacturer will help you check this before printing.
        </p>
        <h2>6. Pick pack formats and place a pilot order</h2>
        <p>
          Start with the formats your channel actually sells — for example 1L pouches and bottles for kirana stores, or 5L and 15L for restaurants. A smaller pilot run lets you test the market before committing to large packaging-material orders.
        </p>
        <h2>7. Build distribution</h2>
        <p>
          Appoint distributors in a focused geography first, get shelf space in local kirana and modern trade, and use WhatsApp and local marketing to drive repeat purchase. Consistent supply matters more than a big launch.
        </p>
        <h2>How Golden Chinar helps</h2>
        <p>
          We have manufactured mustard oil since 1992 and are trusted by leading national FMCG and export brands. We offer AGMARK Grade 1 Kachi Ghani oil, label and FSSAI-compliance support, and 8 packing lines from 200ml to 15L. <Link href="/private-label/quote">Build your private label quote</Link> to get started.
        </p>
      </>
    ),
  },
  {
    slug: 'agmark-grade-1-mustard-oil-explained',
    title: 'AGMARK Grade 1 Mustard Oil Explained',
    description:
      'What AGMARK certification means for mustard oil, the difference between Refined, Grade I and Grade II, and the pungency test that decides whether oil can be called Kachi Ghani.',
    date: '2026-10-15',
    readMins: 4,
    tag: 'Quality',
    body: (
      <>
        <p>
          You will find the AGMARK logo on many packs of mustard oil — but few buyers know what it actually certifies, or what “Grade 1” means. Here is a plain-English guide.
        </p>
        <h2>What is AGMARK?</h2>
        <p>
          AGMARK is the Government of India’s quality certification mark for agricultural products, issued under the Agricultural Produce (Grading and Marking) Act, 1937 and administered by the Directorate of Marketing and Inspection. For edible oils, the standards are set out in the Vegetable Oils Grading and Marking Rules, which were most recently amended in 2023.
        </p>
        <h2>The three grades of mustard oil</h2>
        <p>The rules define three grade designations for mustard oil:</p>
        <ul>
          <li><strong>Refined</strong> — oil that has gone through chemical or physical refining.</li>
          <li><strong>Grade I</strong> — the higher grade for raw (filtered) mustard oil.</li>
          <li><strong>Grade II</strong> — the lower grade for raw (filtered) mustard oil.</li>
        </ul>
        <h2>The pungency test</h2>
        <p>
          The biggest difference between Grade I and Grade II is <strong>allyl isothiocyanate</strong> (AIT) — the natural compound responsible for mustard oil’s sharp pungency. Grade I requires a minimum of 0.20% AIT by weight, while Grade II requires a minimum of 0.10%. Oil can only be declared <em>Kachi Ghani</em> or <em>cold pressed</em> if its natural AIT content is at least 0.20%.
        </p>
        <p>
          Both grades also limit moisture and insoluble impurities (0.25% maximum) and must test negative for adulterants such as argemone oil and mineral oil.
        </p>
        <h2>Why it matters to buyers</h2>
        <ul>
          <li><strong>Brands</strong> get an independent, government-recognised quality benchmark for their label.</li>
          <li><strong>Distributors and retailers</strong> get a product customers already recognise and trust.</li>
          <li><strong>Consumers</strong> get assurance that the oil is pure and genuinely pungent.</li>
        </ul>
        <h2>Golden Chinar and AGMARK</h2>
        <p>
          Golden Chinar Kachi Ghani mustard oil is AGMARK Grade 1. Every batch is tested in our in-house Gas Liquid Chromatography lab, and a control sample is archived for traceability. Learn more about our <Link href="/manufacturing">manufacturing and quality process</Link>.
        </p>
        <p className="text-sm opacity-70">
          This article is a general guide. For the exact current standards, refer to the official Vegetable Oils Grading and Marking Rules published by the Directorate of Marketing and Inspection.
        </p>
      </>
    ),
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
