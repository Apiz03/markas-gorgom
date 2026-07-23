export interface BrandConfig {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  mascot?: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    muted: string;
  };
}

export const brandConfig: BrandConfig = {
  name: 'Markas Gorgom',
  tagline: 'Kopi Santai, Harga Sahabat',
  description: 'Kedai kopi kasual dekat Situ Gintung. Suasana sejuk & asri, harga bersahabat buat mahasiswa & anak muda.',
  logo: '/images/logo/markas-gorgom-logo.svg',
  mascot: '/images/mascot/maskot-tokusatsu.svg',
  colors: {
    primary: '#6F4E37',
    secondary: '#C08457',
    background: '#FAF8F6',
    text: '#1F2937',
    muted: '#6B7280',
  },
};
