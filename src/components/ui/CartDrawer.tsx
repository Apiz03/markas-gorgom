'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { contactInfo } from '@/data/contact';
import { useEffect } from 'react';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const checkoutMessage = () => {
    const lines = items.map(
      (i) => `• ${i.name} x${i.quantity} = ${formatPrice(i.price * i.quantity)}`
    );
    const msg = [
      'Halo Markas Gorgom, saya mau order:',
      '',
      ...lines,
      '',
      `Total: ${formatPrice(totalPrice)}`,
      '',
      'Nama: ...',
      'Meja: ...',
    ].join('\n');
    return encodeURIComponent(msg);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200">
              <h2 className="font-bold text-lg text-text-dark flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>
                Keranjang
                {totalItems > 0 && (
                  <span className="text-sm font-normal text-text-muted">({totalItems})</span>
                )}
              </h2>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-500 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Hapus Semua
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-stone-100 transition-colors"
                >
                  <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-text-muted space-y-3">
                  <svg className="w-16 h-16 text-stone-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>
                  <p className="font-medium">Keranjang masih kosong</p>
                  <p className="text-sm">Yuk tambah menu dari daftar menu!</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-stone-50 rounded-xl p-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-dark text-sm truncate">{item.name}</p>
                      <p className="text-sm text-brand-accent-600 font-semibold mt-0.5">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-text-muted hover:text-text-dark hover:border-stone-300 transition-colors text-sm"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-sm font-semibold text-text-dark tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-stone-200 text-text-muted hover:text-text-dark hover:border-stone-300 transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-red-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-stone-200 px-5 py-5 space-y-4 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted text-sm">Total</span>
                  <span className="font-bold text-lg text-text-dark tabular-nums">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <a
                  href={`https://wa.me/6287781023717?text=${checkoutMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 transition-all shadow-lg shadow-green-600/20 hover:shadow-xl hover:shadow-green-600/25 active:scale-[0.98]"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.298-.52.298-.174 0-.345-.1-.517-.298-.17-.198-.34-.397-.487-.595-.276-.37-.014-.454-.13-.744-.156-.404-.735-.74-1.07-1.103-.087-.094-.185-.192-.282-.293-.099-.101-.175-.182-.233-.256-.057-.074-.11-.138-.29-.22-.462-.212-1.06-.354-1.275-.427-.214-.074-.43-.136-.772-.257-1.636-.578-2.646-1.636-3.286-2.417-.174-.213-.373-.35-.65-.532-.49-.31-.986-.58-1.477-.83-.56-.276-.92-.513-1.28-.74-.206-.13-.41-.258-.608-.38-.197-.122-.37-.24-.54-.355-.19-.13-.37-.255-.54-.374-.17-.118-.34-.23-.503-.34-.163-.113-.317-.22-.463-.32-.147-.1-.28-.195-.404-.28-.124-.085-.23-.167-.32-.24-.108-.086-.21-.157-.292-.22-.082-.06-.15-.117-.198-.17-.048-.05-.09-.097-.124-.14-.035-.04-.067-.077-.087-.11-.02-.03-.035-.057-.05-.08-.015-.023-.03-.043-.035-.055-.006-.01-.013-.02-.01-.03.004-.013.015-.027.02-.037.006-.012.01-.02.01-.025 0-.007-.005-.012-.01-.017-.004-.004-.01-.008-.012-.012-.002-.004-.003-.006-.004-.009-.002-.003-.003-.006-.004-.008 0-.003-.001-.005-.001-.007 0-.002 0-.004-.001-.006-.001-.002-.002-.004-.002-.005 0 0 0 0 0 0"/></svg>
                  Checkout via WhatsApp
                </a>
                <p className="text-xs text-text-muted text-center">
                  Nanti isi nama & nomor meja di chat WA
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
