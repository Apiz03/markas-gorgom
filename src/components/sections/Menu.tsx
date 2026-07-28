'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { MenuItemCard } from '@/components/ui/MenuItemCard';
import { categoryOrder, type Category } from '@/data/menu';
import { menuData } from '@/data/menu';

const categoryIcons: Record<Category, string> = {
  'Kopi': '☕',
  'Hot/Ice': '🧊',
  'Lainnya': '🍵',
  'Segar': '🍋',
  'Non Kopi': '🍫',
  'Topping': '🍯',
  'Snack': '🍿',
};

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(categoryOrder[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredItems = menuData.filter((item) => {
    if (searchQuery.trim()) {
      return item.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return item.category === activeCategory;
  });

  return (
    <section id="menu" className="py-16 md:py-24 lg:py-28 bg-bg-cream">
      <Container size="xl" className="space-y-12 md:space-y-16">
        <div className="text-center space-y-5 max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-brand-brown-700 bg-brand-brown-50 border border-brand-brown-200">
            Menu Kami
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-text-dark tracking-tight text-balance">
            Pilih Minuman & Cemilan Favoritmu
          </h2>
          <p className="text-text-muted text-lg leading-relaxed max-w-xl mx-auto">
            Dari Es Kopi Gorgom yang signature sampai snack gurih — semua harga sahabat kantong mahasiswa.
          </p>
        </div>

        <div className="relative max-w-md mx-auto w-full">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
          <input
            type="text"
            placeholder="Cari menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm bg-white border border-stone-200/60 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-brown-300 focus:border-brand-brown-300 transition-all text-text-dark placeholder:text-text-muted"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-dark transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex gap-2 min-w-max mx-auto justify-center">
            {categoryOrder.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchQuery('');
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat && !searchQuery.trim()
                    ? 'bg-brand-brown-500 text-white shadow-md shadow-brand-brown-200'
                    : 'bg-white text-text-muted hover:text-text-dark hover:bg-stone-100 border border-stone-200/60 shadow-sm'
                }`}
              >
                <span>{categoryIcons[cat]}</span>
                <span>{cat === 'Hot/Ice' ? 'Hot / Ice' : cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.03, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <MenuItemCard
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  category={item.category}
                  popular={item.popular}
                  showCategory={searchQuery.trim().length > 0}
                  onOrder={() => window.open(`https://wa.me/6287781023717?text=${encodeURIComponent(`Halo Markas Gorgom, mau pesan:\n${item.name} (${item.price}k)`)}`, '_blank')}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-text-muted">
            <p className="text-lg">
              {searchQuery.trim() ? 'Menu tidak ditemukan' : 'Belum ada menu di kategori ini.'}
            </p>
          </div>
        )}

        <div className="text-center pt-6 border-t border-stone-200/60 max-w-lg mx-auto">
          <p className="text-text-muted text-sm">
            Ada tambah topping? Jelly, Boba, Regal, Oreo, Chocochips cuma <span className="font-semibold text-brand-accent-600">+3k</span> aja!
          </p>
        </div>
      </Container>
    </section>
  );
};
