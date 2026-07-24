'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { contactInfo, heroConfig } from '@/data/contact';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-brown-50/60 via-bg-cream to-brand-accent-50/40" />
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-brand-brown-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[35rem] h-[35rem] bg-brand-accent-100/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

      <Container size="xl" className="relative z-10 py-20 md:py-28 lg:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
        >
          <div className="flex-1 text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-brand-brown-200 text-brand-brown-700 text-sm font-medium shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-brown-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-brown-500" />
              </span>
              Buka {contactInfo.hours.open} - {contactInfo.hours.close}
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-black text-text-dark leading-[1.05] tracking-tight text-balance">
              {heroConfig.headline}
              <br />
              <span className="bg-gradient-to-r from-brand-brown-500 to-brand-accent-400 bg-clip-text text-transparent">
                {heroConfig.subheadline}
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl lg:max-w-lg">
              {heroConfig.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center lg:justify-start gap-4 pt-2">
              <Link
                href={heroConfig.ctaPrimary.href}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold text-white bg-brand-brown-500 hover:bg-brand-brown-600 active:bg-brand-brown-700 transition-all shadow-lg shadow-brand-brown-500/20 hover:shadow-xl hover:shadow-brand-brown-500/25 active:scale-[0.98] w-full sm:w-auto"
              >
                {heroConfig.ctaPrimary.label}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold text-brand-brown-700 bg-brand-brown-50 hover:bg-brand-brown-100 active:bg-brand-brown-200 transition-all border border-brand-brown-200 hover:border-brand-brown-300 active:scale-[0.98] w-full sm:w-auto"
              >
                <Image src="/icons/whatsapp.png" alt="" width={20} height={20} className="w-5 h-5" />
                Order via WhatsApp
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-text-muted pt-4">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <span className="font-semibold text-text-dark">4.7</span> (73 ulasan Google)
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-brown-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                Dekat Situ Gintung
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-brown-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>
                GoFood & GrabFood
              </span>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="flex-1 w-full max-w-lg lg:max-w-xl"
          >
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-brand-brown-200/30 to-brand-accent-200/30 rounded-[2.5rem] blur-2xl" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl border border-white/40 p-8 md:p-10 shadow-xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-brown-100 flex items-center justify-center">
                    <span className="text-3xl">☕</span>
                  </div>
                  <div>
                    <p className="font-semibold text-text-dark text-lg">Kopi Signature</p>
                    <p className="text-sm text-text-muted">Mulai dari 12k</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {['Es Kopi Gorgom 15k', 'Vietnam Drip 15k', 'Mie Ghosting 12k', 'Croffle Gorgom 15k'].map((item) => (
                    <div key={item} className="bg-brand-brown-50/70 rounded-xl px-4 py-3 text-text-muted font-medium text-sm">
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted border-t border-stone-100 pt-5">
                  <svg className="w-4 h-4 text-brand-brown-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  Tersedia topping: Jelly, Boba, Oreo, Regal +3k
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-text-muted"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
        </motion.div>
      </motion.div>
    </section>
  );
};
