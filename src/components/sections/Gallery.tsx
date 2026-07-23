import { Container } from '@/components/ui/Container';

const galleryItems = [
  { emoji: '☕', label: 'Kopi Signature', color: 'from-brand-brown-100 to-brand-brown-50' },
  { emoji: '🍜', label: 'Snack & Cemilan', color: 'from-brand-accent-100 to-brand-accent-50' },
  { emoji: '🌿', label: 'Suasana Outdoor', color: 'from-emerald-100 to-emerald-50' },
  { emoji: '🧋', label: 'Minuman Segar', color: 'from-amber-100 to-amber-50' },
  { emoji: '🪑', label: 'Area Nongkrong', color: 'from-brand-brown-50 to-bg-cream' },
  { emoji: '📍', label: 'Dekat Situ Gintung', color: 'from-sky-100 to-sky-50' },
];

export const Gallery = () => (
  <section id="galeri" className="py-16 md:py-24 lg:py-28 bg-white">
    <Container size="xl" className="space-y-12 md:space-y-16">
      <div className="text-center space-y-5 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
          Galeri
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
          Suasana & Produk Kami
        </h2>
        <p className="text-text-muted text-lg leading-relaxed max-w-xl mx-auto">
          Yuk intip suasana Markas Gorgom yang sejuk & asri di pinggir Situ Gintung.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {galleryItems.map((item) => (
          <div
            key={item.label}
            className={`relative rounded-2xl bg-gradient-to-br ${item.color} border border-stone-200/60 p-6 md:p-8 flex flex-col items-center justify-center text-center min-h-[180px] md:min-h-[220px] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group`}
          >
            <span className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
            <p className="font-semibold text-text-dark text-sm md:text-base">{item.label}</p>
            <p className="text-xs text-text-muted mt-1.5">Foto menyusul</p>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <p className="text-text-muted text-sm">
          Punya foto seru di Markas Gorgom? Tag <a href="https://instagram.com/markasgorgom" target="_blank" rel="noopener noreferrer" className="text-brand-brown-600 hover:text-brand-brown-700 font-medium underline underline-offset-2">@markasgorgom</a> di Instagram!
        </p>
      </div>
    </Container>
  </section>
);
