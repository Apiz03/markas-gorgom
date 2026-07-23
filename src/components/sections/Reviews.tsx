import { Container } from '@/components/ui/Container';
import { reviews, ratingSummary } from '@/types/review';
import { contactInfo } from '@/data/contact';

export const Reviews = () => (
  <section id="ulasan" className="py-16 md:py-24 lg:py-28 bg-white">
    <Container size="xl" className="space-y-12 md:space-y-16">
      <div className="text-center space-y-5 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
          Ulasan Pelanggan
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
          Apa Kata Mereka?
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
        <div className="bg-white rounded-2xl border border-stone-200/60 p-8 md:p-10 text-center shadow-sm min-w-[220px] shrink-0">
          <div className="text-5xl md:text-6xl font-bold text-text-dark tracking-tight">{ratingSummary.average}</div>
          <div className="flex items-center justify-center gap-0.5 my-3">
            {[1,2,3,4,5].map((s) => (
              <svg key={s} className={`w-5 h-5 ${s <= Math.round(ratingSummary.average) ? 'text-amber-400 fill-current' : 'text-stone-200 fill-current'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            ))}
          </div>
          <p className="text-sm text-text-muted">
            <a href={contactInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-brand-brown-600 hover:text-brand-brown-700 font-medium underline underline-offset-2">{ratingSummary.count} ulasan</a> di Google Maps
          </p>
        </div>

        <div className="flex-1 grid md:grid-cols-3 gap-4 md:gap-6 w-full">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl border border-stone-200/60 p-6 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-amber-400 fill-current' : 'text-stone-200 fill-current'}`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <p className="text-text-dark text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center gap-2 text-xs text-text-muted border-t border-stone-100 pt-4">
                <span className="w-7 h-7 rounded-full bg-brand-brown-100 flex items-center justify-center text-xs font-semibold text-brand-brown-700">{review.author[0]}</span>
                <span className="font-medium text-text-dark">{review.author}</span>
                <span>·</span>
                <span>{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
