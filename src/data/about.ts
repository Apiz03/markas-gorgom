export interface AboutConfig {
  story: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
}

export const aboutConfig: AboutConfig = {
  story: 'Markas Gorgom hadir sebagai kedai kopi kasual yang nyaman di pinggir Situ Gintung, Cireundeu. Tempat ini jadi favorit mahasiswa dan anak muda cari spot nongkrong santai dengan harga yang nggak bikin dompet nangis. Suasana sejuk, asri, dan minim polusi bikin suasana jadi lebih chill — cocok buat escape dari hiruk pikuk kota sebentar.',
  highlights: [
    { title: 'Kopi & Cemilan', description: 'Menu kopi signature + snack gurih dengan harga mulai 7k' },
    { title: 'Suasana Sejuk', description: 'Dekat jalur jogging Situ Gintung, asri & minim polusi' },
    { title: 'Harga Sahabat', description: 'Ramah kantong mahasiswa & anak muda, value for money' },
    { title: 'Parkir Terbatas', description: 'Lahan parkir sempit, disarankan naik ojek/transport umum' },
  ],
};