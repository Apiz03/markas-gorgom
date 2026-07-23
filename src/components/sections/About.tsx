import { Container } from '@/components/ui/Container';
import { aboutConfig } from '@/data/about';

const highlights = [
  { icon: '☕', label: 'Kopi & Cemilan', desc: 'Menu signature + snack gurih mulai 7k' },
  { icon: '🌿', label: 'Suasana Sejuk', desc: 'Dekat Situ Gintung, asri & minim polusi' },
  { icon: '💰', label: 'Harga Sahabat', desc: 'Ramah kantong mahasiswa, value for money' },
  { icon: '🛵', label: 'Parkir Terbatas', desc: 'Disarankan jalan kaki atau naik ojek' },
];

export const About = () => (
  <section id="tentang" className="py-16 md:py-24 lg:py-28 bg-white">
    <Container size="xl" className="space-y-14 md:space-y-18">
      <div className="text-center space-y-5 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
          Tentang Kami
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
          Cerita <span className="text-brand-brown-500">Markas Gorgom</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200/60 p-8 shadow-sm space-y-5">
            <h3 className="text-xl font-bold text-text-dark">Kedai Kopi Kasual di Pinggir Situ</h3>
            <p className="text-text-muted leading-relaxed">
              {aboutConfig.story}
            </p>
            <div className="flex items-center gap-2 text-sm text-text-muted border-t border-stone-100 pt-5">
              <svg className="w-4 h-4 text-brand-brown-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Buka setiap hari pukul <span className="font-semibold text-text-dark">11:00 - 00:00</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <svg className="w-4 h-4 text-brand-brown-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              Jl. Kali Situgintung Barat, Cireundeu
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((h) => (
            <div key={h.label} className="bg-white rounded-2xl border border-stone-200/60 p-6 space-y-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="text-2xl block">{h.icon}</span>
              <div>
                <p className="font-semibold text-text-dark">{h.label}</p>
                <p className="text-sm text-text-muted mt-1 leading-relaxed">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
