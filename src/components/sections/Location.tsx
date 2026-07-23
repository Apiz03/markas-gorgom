import { Container } from '@/components/ui/Container';
import { contactInfo } from '@/data/contact';

export const Location = () => (
  <section id="lokasi" className="py-16 md:py-24 lg:py-28 bg-bg-cream">
    <Container size="xl" className="space-y-12 md:space-y-16">
      <div className="text-center space-y-5 max-w-2xl mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
          Lokasi & Jam Buka
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
          Temukan Kami
        </h2>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-stone-200/60 p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-brown-100 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-brand-brown-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <h3 className="font-semibold text-text-dark">Alamat</h3>
                <address className="not-italic text-sm text-text-muted mt-1 leading-relaxed">{contactInfo.address}</address>
              </div>
            </div>

            <div className="h-px bg-stone-100" />

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-accent-100 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-brand-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <div>
                <h3 className="font-semibold text-text-dark">Jam Buka</h3>
                <p className="text-sm text-text-muted mt-1">Setiap hari <span className="font-semibold text-text-dark">{contactInfo.hours.open} - {contactInfo.hours.close}</span></p>
              </div>
            </div>

            <div>
              <a href={contactInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-brand-brown-500 hover:bg-brand-brown-600 transition-all shadow-sm hover:shadow-md active:scale-[0.98] w-full">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                Buka Google Maps
              </a>
            </div>
          </div>

          <div className="bg-amber-50/80 border border-amber-200/60 rounded-2xl p-6 space-y-3">
            <h3 className="font-semibold text-amber-800 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/></svg>
              Info Parkir
            </h3>
            <ul className="text-sm text-amber-700 space-y-1.5 list-disc list-inside">
              <li>Lahan terbatas, disarankan naik ojek</li>
              <li>5 menit jalan kaki dari Situ Gintung</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-lg min-h-[320px] lg:min-h-[450px] ring-1 ring-stone-200/60">
          <iframe
            title="Lokasi Markas Gorgom di Google Maps"
            src={contactInfo.googleMapsEmbed}
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </Container>
  </section>
);
