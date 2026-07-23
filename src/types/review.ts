export interface Review {
  id: string;
  rating: number;
  text: string;
  author: string;
  date: string;
  source: 'Google Maps';
}

export interface RatingSummary {
  average: number;
  count: number;
  source: 'Google Maps';
}

export const ratingSummary: RatingSummary = {
  average: 4.7,
  count: 73,
  source: 'Google Maps',
};

export const reviews: Review[] = [
  {
    id: '1',
    rating: 5,
    text: 'Suasana sejuk, asri, dan minim polusi. Cocok banget buat nongkrong sore sambil minum kopi.',
    author: 'A***n',
    date: '2024',
    source: 'Google Maps',
  },
  {
    id: '2',
    rating: 5,
    text: 'Menu kopi & cemilan variatif dengan harga terjangkau, cocok nongkrong santai sore hari. Pelayanan ramah juga.',
    author: 'B***i',
    date: '2024',
    source: 'Google Maps',
  },
  {
    id: '3',
    rating: 4,
    text: 'Nyaman buat nongkrong, harga ramah kantong mahasiswa, tapi lahan parkir terbatas. Mending jalan kaki atau ojek.',
    author: 'C***a',
    date: '2024',
    source: 'Google Maps',
  },
];