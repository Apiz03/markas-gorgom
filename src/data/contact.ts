export interface ContactInfo {
  address: string;
  hours: {
    open: string;
    close: string;
  };
  whatsapp: string;
  whatsappLink: string;
  instagram: string;
  instagramLink: string;
  googleMapsLink: string;
  googleMapsEmbed: string;
  gofoodLink: string;
  grabfoodLink: string;
}

export const contactInfo: ContactInfo = {
  address: 'Jl. Kali Situgintung Barat, Cireundeu, Kec. Ciputat Timur, Kota Tangerang Selatan, Banten 15419',
  hours: {
    open: '11:00',
    close: '00:00',
  },
  whatsapp: '0877-8102-3717',
  whatsappLink: 'https://wa.me/6287781023717',
  instagram: '@markasgorgom',
  instagramLink: 'https://instagram.com/markasgorgom',
  googleMapsLink: 'https://maps.app.goo.gl/ruVZAmW5CsrPtK8s8',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3630.0854409737026!2d106.76373151014265!3d-6.299629761627417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f199d26c7675%3A0x5ab563c9e573c42e!2sMarkas%20Gorgom%20Gintung!5e1!3m2!1sid!2sid!4v1784781030731!5m2!1sid!2sid',
  gofoodLink: 'https://gofood.link/markasgorgom',
  grabfoodLink: 'https://grabfood.link/markasgorgom',
};

export interface HeroConfig {
  headline: string;
  subheadline: string;
  description: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
}

export const heroConfig: HeroConfig = {
  headline: 'Markas Gorgom',
  subheadline: 'Kopi Santai, Harga Sahabat',
  description: 'Kedai kopi kasual dekat Situ Gintung. Suasana sejuk & asri, harga bersahabat buat mahasiswa & anak muda.',
  ctaPrimary: { label: 'Lihat Menu', href: '#menu' },
  ctaSecondary: { label: 'Order Sekarang', href: 'https://wa.me/6287781023717' },
};

export interface AboutConfig {
  title: string;
  highlights: string[];
}

export const aboutConfig: AboutConfig = {
  title: 'Tentang Kami',
  highlights: [
    'Dekat Situ Gintung, Cireundeu',
    'Suasana sejuk & asri, minim polusi',
    'Harga bersahabat untuk mahasiswa',
    'Buka dari jam 11:00',
    'Tersedia di GoFood & GrabFood',
  ],
};
