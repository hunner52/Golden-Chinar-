'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/lib/nav';


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => !href.includes('#') && pathname === href;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" aria-label="Golden Chinar home" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#C41E1E] flex-shrink-0">
              <Image src="/images/logo-leaf.jpg" alt="Golden Chinar Logo" width={44} height={44} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-playfair text-lg font-bold text-[#C41E1E] tracking-wide leading-none">Golden Chinar</span>
              <span className="text-[#9B1515] text-[10px] tracking-[0.2em] uppercase font-inter font-medium">Since 1992</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}
                className={`text-sm font-inter font-medium tracking-wide transition-colors duration-200 relative group ${
                  isActive(link.href) ? 'text-[#C41E1E]' : 'text-charcoal/70 hover:text-[#C41E1E]'
                }`}>
                {link.label}
                <span className={`absolute -bottom-0.5 left-0 h-0.5 bg-[#C41E1E] transition-all duration-300 ${
                  isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/hi" lang="hi" className="text-sm font-inter font-semibold text-[#C41E1E] hover:underline">हिंदी</Link>
            <Link href="/private-label/quote" className="btn-red text-sm">Get a Quote</Link>
          </div>

          {/* Mobile toggle */}
          <button className="lg:hidden text-[#C41E1E] p-2" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-white flex flex-col justify-center items-center gap-8 transition-all duration-400 ${
        menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
            className={`font-playfair text-3xl transition-colors duration-200 ${
              isActive(link.href) ? 'text-[#C41E1E]' : 'text-charcoal hover:text-[#C41E1E]'
            }`}>
            {link.label}
          </Link>
        ))}
        <Link href="/private-label/quote" onClick={() => setMenuOpen(false)} className="btn-red mt-4">Get a Quote</Link>
        <Link href="/hi" lang="hi" onClick={() => setMenuOpen(false)} className="font-inter font-semibold text-[#C41E1E]">हिंदी में पढ़ें</Link>
      </div>
    </>
  );
}
