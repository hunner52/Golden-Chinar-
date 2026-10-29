import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CtaBand from '@/components/ui/CtaBand';
import { pageMeta, SITE_URL } from '@/lib/seo';
import { POSTS, getPost } from '@/lib/posts';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date } };
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: 'Golden Chinar' },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <header className="bg-[#C41E1E] pt-32 pb-14 md:pt-40">
          <div className="max-w-3xl mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs font-inter tracking-widest uppercase text-white/50">
              <Link href="/" className="hover:text-[#F5C518]">Home</Link><span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-[#F5C518]">Blog</Link>
            </nav>
            <span className="text-[#F5C518] text-xs font-inter font-semibold tracking-[0.3em] uppercase">{post.tag}</span>
            <h1 className="font-playfair text-3xl md:text-5xl font-bold text-white leading-tight mt-3">{post.title}</h1>
            <p className="text-white/60 font-inter text-sm mt-5">{fmt(post.date)} · {post.readMins} min read · Golden Chinar</p>
          </div>
        </header>
        <div className="bg-white py-14">
          <div className="max-w-3xl mx-auto px-6 prose-gc">{post.body}</div>
        </div>
      </article>
      <CtaBand title="Talk to a Mustard Oil Manufacturer" text="Private label, bulk or distribution — get pricing for AGMARK Grade 1 Kachi Ghani oil." primaryHref="/private-label/quote" primaryLabel="Get a Quote" />
    </>
  );
}
