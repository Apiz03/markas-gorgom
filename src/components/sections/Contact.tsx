'use client';

import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { contactInfo } from '@/data/contact';

const contactCards = [
  {
    icon: '💬',
    label: 'WhatsApp',
    desc: 'Chat langsung untuk pesan & tanya menu',
    link: contactInfo.whatsappLink,
    cta: 'Mulai Chat',
  },
  {
    icon: '📸',
    label: 'Instagram',
    desc: 'Ikuti untuk update menu & promo terbaru',
    link: contactInfo.instagramLink,
    cta: '@markasgorgom',
  },
  {
    icon: '🛵',
    label: 'GoFood',
    desc: 'Pesan antar via Gojek',
    link: contactInfo.gofoodLink,
    cta: 'Pesan GoFood',
  },
  {
    icon: '🚗',
    label: 'GrabFood',
    desc: 'Pesan antar via Grab',
    link: contactInfo.grabfoodLink,
    cta: 'Pesan GrabFood',
  },
];

export const Contact = () => (
  <section id="kontak" className="py-16 md:py-24 lg:py-28 bg-white">
    <Container size="xl" className="space-y-12 md:space-y-16">
      <div className="text-center space-y-5 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
          Hubungi Kami
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
          Yuk Nongkrong & Order!
        </h2>
        <p className="text-text-muted text-lg leading-relaxed max-w-xl mx-auto">
          Pesan via WhatsApp, GoFood, GrabFood, atau dateng langsung. Kami siap melayani!
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {contactCards.map((card) => (
          <a
            key={card.label}
            href={card.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white rounded-2xl border border-stone-200/60 p-6 md:p-8 flex flex-col items-center text-center space-y-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-brown-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              {card.label === 'WhatsApp' ? (
                <Image src="/icons/whatsapp.png" alt="" width={28} height={28} className="w-7 h-7" />
              ) : (
                <span className="text-2xl">{card.icon}</span>
              )}
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-text-dark text-base">{card.label}</h3>
              <p className="text-xs md:text-sm text-text-muted leading-relaxed">{card.desc}</p>
            </div>
            <span className="text-sm font-semibold text-brand-brown-600 group-hover:text-brand-brown-700 flex items-center gap-1.5">
              {card.cta}
              <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
            </span>
          </a>
        ))}
      </div>

      <div className="relative max-w-2xl mx-auto mt-8">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-brown-200 via-brand-accent-200 to-brand-brown-200 rounded-2xl blur opacity-60" />
        <div className="relative bg-white border border-stone-200/60 rounded-2xl p-8 md:p-10 text-center space-y-5 shadow-sm">
          <h3 className="font-bold text-text-dark text-lg flex items-center justify-center gap-2">
            <span>💌</span>
            Pesan Khusus dari Markas Gorgom
          </h3>
          <p className="text-text-muted italic leading-relaxed">
            &ldquo;Dukung UMKM, pesan dulu yuk! (Mohon untuk tidak membawa minuman dari luar)&rdquo;
          </p>
        </div>
      </div>
    </Container>
  </section>
);
