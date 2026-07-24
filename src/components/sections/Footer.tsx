import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { contactInfo } from '@/data/contact';

export const Footer = () => (
  <footer className="bg-text-dark text-white" role="contentinfo">
    <div className="border-b border-white/10">
      <Container size="xl" className="py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16">
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3 text-xl font-bold" aria-label="Markas Gorgom - Beranda">
              <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-white/20">
                <Image src="/images/logo/robotgorgom.jpg" alt="Markas Gorgom Logo" width={40} height={40} className="w-full h-full object-cover" />
              </div>
              <span className="text-white">Markas Gorgom</span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Kedai kopi kasual di pinggir Situ Gintung, Cireundeu. Tempat nongkrong santai dengan harga ramah kantong mahasiswa.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="WhatsApp">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.298-.52.298-.174 0-.345-.1-.517-.298-.17-.198-.34-.397-.487-.595-.276-.37-.014-.454-.13-.744-.156-.404-.735-.74-1.07-1.103-.087-.094-.185-.192-.282-.293-.099-.101-.175-.182-.233-.256-.057-.074-.11-.138-.29-.22-.462-.212-1.06-.354-1.275-.427-.214-.074-.43-.136-.772-.257-1.636-.578-2.646-1.636-3.286-2.417-.174-.213-.373-.35-.65-.532-.49-.31-.986-.58-1.477-.83-.56-.276-.92-.513-1.28-.74-.206-.13-.41-.258-.608-.38-.197-.122-.37-.24-.54-.355-.19-.13-.37-.255-.54-.374-.17-.118-.34-.23-.503-.34-.163-.113-.317-.22-.463-.32-.147-.1-.28-.195-.404-.28-.124-.085-.23-.167-.32-.24-.108-.086-.21-.157-.292-.22-.082-.06-.15-.117-.198-.17-.048-.05-.09-.097-.124-.14-.035-.04-.067-.077-.087-.11-.02-.03-.035-.057-.05-.08-.015-.023-.03-.043-.035-.055-.006-.01-.013-.02-.01-.03.004-.013.015-.027.02-.037.006-.012.01-.02.01-.025 0-.007-.005-.012-.01-.017-.004-.004-.01-.008-.012-.012-.002-.004-.003-.006-.004-.009-.002-.003-.003-.006-.004-.008 0-.003-.001-.005-.001-.007 0-.002 0-.004-.001-.006-.001-.002-.002-.004-.002-.005 0 0 0 0 0 0"/></svg>
              </a>
              <a href={contactInfo.instagramLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href={contactInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Google Maps">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-5">
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-300">Jam Buka</h3>
            <dl className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center justify-between">
                <dt>Senin - Minggu</dt>
                <dd className="text-white font-medium">{contactInfo.hours.open} - {contactInfo.hours.close}</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-4 space-y-5">
            <h3 className="font-semibold text-sm uppercase tracking-widest text-gray-300">Order Online</h3>
            <div className="space-y-3">
              <a href={contactInfo.gofoodLink} target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-3 group">
                <span className="w-6 h-6 rounded-lg bg-green-600/20 flex items-center justify-center group-hover:bg-green-600/30 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                </span>
                GoFood
              </a>
              <a href={contactInfo.grabfoodLink} target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-3 group">
                <span className="w-6 h-6 rounded-lg bg-green-600/20 flex items-center justify-center group-hover:bg-green-600/30 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                </span>
                GrabFood
              </a>
              <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-3 group">
                <span className="w-6 h-6 rounded-lg bg-green-600/20 flex items-center justify-center group-hover:bg-green-600/30 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                </span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>

    <Container size="xl" className="py-6 md:py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Markas Gorgom. All rights reserved.
        </p>
        <p className="text-gray-500 text-sm">
          Made with <span className="text-red-400">&#9829;</span> in Cireundeu
        </p>
      </div>
    </Container>
  </footer>
);
