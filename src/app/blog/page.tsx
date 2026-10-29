import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import { pageMeta } from '@/lib/seo';
import { POSTS } from '@/lib/posts';

export const metadata: Metadata = pageMeta({
  title: 'Mustard Oil Blog — Guides for Brands, Buyers & Distributors',
  description: 'Guides on Kachi Ghani mustard oil, AGMARK grades and launching your own mustard oil brand, from the makers of Golden Chinar.',
  path: '/blog',
});

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function BlogIndex() {
  return (
    <>
      <PageHeader crumb="Blog" eyebrow="Guides & Insights" title="The Golden Chinar Journal" intro="Practical guides on mustard oil quality, private label and distribution — from 30+ years of manufacturing." />
      <section className="py-20 bg-[#FFF5F5]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card-white p-7 group block">
              <span className="text-[#C41E1E] text-xs font-inter tracking-widest uppercase font-semibold">{p.tag}</span>
              <h2 className="font-playfair text-xl text-charcoal font-bold mt-2 mb-3 group-hover:text-[#C41E1E] transition-colors">{p.title}</h2>
              <p className="text-charcoal/55 font-inter text-sm leading-relaxed mb-5">{p.description}</p>
              <span className="text-charcoal/40 font-inter text-xs">{fmt(p.date)} · {p.readMins} min read</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
