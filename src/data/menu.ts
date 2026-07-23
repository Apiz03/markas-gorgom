import type { MenuItem, Category } from '@/types/menu';

export type { Category, MenuItem };

export const menuData: MenuItem[] = [
  // Kopi
  { id: 'kopi-gorgom', name: 'Es Kopi Gorgom', price: 15, category: 'Kopi', popular: true },
  { id: 'kopi-lem', name: 'Es Kopi Lem', price: 15, category: 'Kopi' },
  { id: 'kopi-milo', name: 'Es Kopi Milo', price: 17, category: 'Kopi' },
  { id: 'kopi-hazelnut', name: 'Es Kopi Hazelnut', price: 17, category: 'Kopi' },
  { id: 'kopi-caramel', name: 'Es Kopi Caramel', price: 17, category: 'Kopi' },
  { id: 'kopi-rum', name: 'Es Kopi Rum', price: 17, category: 'Kopi' },
  { id: 'blackpink', name: 'BlackPink (Kopi Susu Red Velvet)', price: 15, category: 'Kopi' },
  { id: 'kotaro', name: 'Kotaro (Kopi Susu Taro)', price: 15, category: 'Kopi' },
  { id: 'kobasu', name: 'Kobasu (Kopi Banana Susu)', price: 15, category: 'Kopi' },
  { id: 'kopi-coklat', name: 'Es Kopi Coklat', price: 15, category: 'Kopi' },
  { id: 'kopi-vanilla', name: 'Es Kopi Vanilla', price: 15, category: 'Kopi' },
  { id: 'kopi-susu-jelly', name: 'Es Kopi Susu Jelly', price: 18, category: 'Kopi' },
  { id: 'kopi-regal', name: 'Es Kopi Regal', price: 17, category: 'Kopi' },
  { id: 'javachip', name: 'Javachip Coffee Blend', price: 18, category: 'Kopi' },

  // Hot / Ice
  { id: 'vietnam-drip', name: 'Vietnam Drip (Hot)', price: 15, category: 'Hot/Ice' },
  { id: 'latte-cappuccino', name: 'Latte/Cappuccino', price: 17, category: 'Hot/Ice' },
  { id: 'americano', name: 'Americano', price: 12, category: 'Hot/Ice' },
  { id: 'kopi-tubruk', name: 'Kopi Tubruk (Hot)', price: 12, category: 'Hot/Ice' },
  { id: 'green-tea', name: 'Green Tea', price: 12, category: 'Hot/Ice' },
  { id: 'coklat-hot', name: 'Coklat', price: 12, category: 'Hot/Ice' },
  { id: 'lemon-tea-hot', name: 'Lemon Tea', price: 10, category: 'Hot/Ice' },
  { id: 'blackcurrant-tea', name: 'BlackCurrant Tea', price: 10, category: 'Hot/Ice' },
  { id: 'leci-tea', name: 'Leci Tea', price: 15, category: 'Hot/Ice' },

  // Lainnya
  { id: 'tea', name: 'Tea', price: 7, category: 'Lainnya' },
  { id: 'mineral-water', name: 'Mineral Water', price: 5, category: 'Lainnya' },

  // Segar
  { id: 'cikuly', name: 'Cikuly (Leci Yakult Jelly)', price: 15, category: 'Segar' },
  { id: 'mango-yakult-jelly', name: 'Mango Yakult Jelly', price: 15, category: 'Segar' },
  { id: 'strawberry-yakult-jelly', name: 'Strawberry Yakult Jelly', price: 15, category: 'Segar' },
  { id: 'lemon-tea-jelly', name: 'Lemon Tea Jelly', price: 12, category: 'Segar' },
  { id: 'lemon-tea-segar', name: 'Lemon Tea', price: 10, category: 'Segar' },
  { id: 'es-leci', name: 'Es Leci', price: 12, category: 'Segar' },
  { id: 'es-strawberry', name: 'Es Strawberry', price: 12, category: 'Segar' },
  { id: 'mango-shake-jelly', name: 'Mango Shake Jelly', price: 15, category: 'Segar' },

  // Non Kopi
  { id: 'es-pisang-strawberry', name: 'Es Pisang Strawberry', price: 15, category: 'Non Kopi' },
  { id: 'milo-damn', name: 'Milo Damn', price: 18, category: 'Non Kopi' },
  { id: 'bbm', name: 'BBM (Boba Brown Sugar Milk)', price: 15, category: 'Non Kopi' },
  { id: 'es-coklat', name: 'Es Coklat', price: 12, category: 'Non Kopi' },
  { id: 'es-coklat-regal', name: 'Es Coklat Regal', price: 14, category: 'Non Kopi' },
  { id: 'es-coklat-jelly', name: 'Es Coklat Jelly', price: 14, category: 'Non Kopi' },
  { id: 'es-vanilla', name: 'Es Vanilla', price: 12, category: 'Non Kopi' },
  { id: 'es-vanilla-regal', name: 'Es Vanilla Regal', price: 14, category: 'Non Kopi' },
  { id: 'es-vanilla-rum-regal', name: 'Es Vanilla Rum Regal', price: 17, category: 'Non Kopi' },
  { id: 'es-green-tea', name: 'Es Green Tea', price: 12, category: 'Non Kopi' },
  { id: 'es-red-velvet', name: 'Es Red Velvet', price: 14, category: 'Non Kopi' },
  { id: 'es-taro', name: 'Es Taro', price: 12, category: 'Non Kopi' },
  { id: 'es-banana-coklat', name: 'Es Banana Coklat', price: 12, category: 'Non Kopi' },
  { id: 'bengbeng-blend', name: 'BengBeng Blend', price: 15, category: 'Non Kopi' },
  { id: 'oreo-blend', name: 'Oreo Blend', price: 15, category: 'Non Kopi' },
  { id: 'choco-oreo-blend', name: 'Choco Oreo Blend', price: 15, category: 'Non Kopi' },
  // TODO: 1 item di kategori Non Kopi ketutup stiker di foto menu asli, belum terbaca

  // Topping
  { id: 'jelly', name: 'Jelly', price: 3, category: 'Topping' },
  { id: 'boba', name: 'Boba', price: 3, category: 'Topping' },
  { id: 'regal', name: 'Regal', price: 3, category: 'Topping' },
  { id: 'oreo', name: 'Oreo', price: 3, category: 'Topping' },
  { id: 'chocochips', name: 'Chocochips', price: 3, category: 'Topping' },

  // Snack
  { id: 'mie-ghosting', name: 'Mie Ghosting', price: 12, category: 'Snack' },
  { id: 'mie-ghosting-telur', name: 'Mie Ghosting Telur', price: 15, category: 'Snack' },
  { id: 'indomie-telur', name: 'Indomie Telur', price: 10, category: 'Snack' },
  { id: 'otak-otak', name: 'Otak-Otak', price: 10, category: 'Snack' },
  { id: 'mix-otak-kentang', name: 'Mix Otak2+Kentang', price: 15, category: 'Snack' },
  { id: 'kentang-bbq-cheese', name: 'Kentang BBQ Cheese', price: 15, category: 'Snack' },
  { id: 'kentang-ori', name: 'Kentang Ori', price: 10, category: 'Snack' },
  { id: 'cireng-rujak', name: 'Cireng Rujak', price: 15, category: 'Snack' },
  { id: 'croffle-gorgom-4', name: 'Croffle Gorgom (4)', price: 25, category: 'Snack' },
  { id: 'croffle-sauce', name: 'Croffle with Sauce', price: 30, category: 'Snack' },
  { id: 'croffle-gorgom-2', name: 'Croffle Gorgom (2)', price: 15, category: 'Snack' },
  { id: 'donat-cemong', name: 'Donat Cemong', price: 5, category: 'Snack' },
  { id: 'donat-cemong-5', name: 'Donat Cemong (5pcs)', price: 20, category: 'Snack' },
];

export const categoryOrder: Category[] = [
  'Kopi',
  'Hot/Ice',
  'Lainnya',
  'Segar',
  'Non Kopi',
  'Topping',
  'Snack',
];

export const categoryLabels: Record<Category, string> = {
  'Kopi': '☕ Kopi',
  'Hot/Ice': '🧊 Hot / Ice',
  'Lainnya': '🍵 Lainnya',
  'Segar': '🍋 Segar',
  'Non Kopi': '🍫 Non Kopi',
  'Topping': '🍯 Topping',
  'Snack': '🍿 Snack',
};