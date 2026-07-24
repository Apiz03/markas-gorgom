'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { contactInfo } from '@/data/contact';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';

const navItems = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Menu', href: '#menu' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Ulasan', href: '#ulasan' },
  { label: 'Lokasi', href: '#lokasi' },
];

interface NavbarProps {
  onCartClick?: () => void;
}

export const Navbar = ({ onCartClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['tentang','menu','galeri','ulasan','lokasi','kontak'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-80px 0px -66%', threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-sm border-b border-stone-100/80'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <Link
          href="/"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="flex items-center gap-3 shrink-0"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-brand-brown-500 flex items-center justify-center shadow-sm overflow-hidden ring-2 ring-white/80">
            <Image src="/images/logo/robotgorgom.jpg" alt="" width={40} height={40} className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-lg md:text-xl text-text-dark tracking-tight">Markas Gorgom</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                active === item.href.replace('#', '')
                  ? 'bg-brand-brown-50 text-brand-brown-700'
                  : 'text-text-muted hover:text-text-dark hover:bg-stone-100/80'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onCartClick}
            className="relative w-10 h-10 flex items-center justify-center rounded-xl text-text-muted hover:text-text-dark hover:bg-stone-100/80 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center rounded-full bg-brand-accent-500 text-[10px] font-bold text-white min-w-[18px] min-h-[18px]">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>
          <a
            href={contactInfo.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-brown-500 hover:bg-brand-brown-600 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <Image src="/icons/whatsapp.png" alt="" width={16} height={16} className="w-4 h-4" />
            Chat WhatsApp
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-stone-100/80 transition-colors"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={cn('block h-0.5 bg-text-dark rounded-full transition-all duration-300', isOpen && 'rotate-45 translate-y-1')} />
            <span className={cn('block h-0.5 bg-text-dark rounded-full transition-all duration-300', isOpen && 'opacity-0')} />
            <span className={cn('block h-0.5 bg-text-dark rounded-full transition-all duration-300', isOpen && '-rotate-45 -translate-y-1')} />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden overflow-hidden border-t border-stone-100 bg-white/95 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-6 pt-3 space-y-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => scrollTo(item.href)}
                    className={cn(
                      'w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all',
                      active === item.href.replace('#', '')
                        ? 'bg-brand-brown-50 text-brand-brown-700'
                        : 'text-text-muted hover:bg-stone-50'
                    )}
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
              <div className="h-px bg-stone-200 my-4" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-3 pt-1"
              >
                <button
                  onClick={() => { onCartClick?.(); setIsOpen(false); }}
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-semibold text-brand-brown-700 bg-brand-brown-50 hover:bg-brand-brown-100 transition-all shadow-sm w-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>
                  Keranjang {totalItems > 0 ? `(${totalItems})` : ''}
                </button>
                <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-base font-semibold text-white bg-brand-brown-500 hover:bg-brand-brown-600 transition-all shadow-sm">
                  <Image src="/icons/whatsapp.png" alt="" width={20} height={20} className="w-5 h-5" />
                  Chat WhatsApp
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
