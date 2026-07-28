import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface MenuItemCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  popular?: boolean;
  showCategory?: boolean;
  onOrder?: () => void;
}

export const MenuItemCard = ({ id, name, price, category, popular, showCategory, onOrder }: MenuItemCardProps) => {
  const { addItem } = useCart();

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-brown-50 to-brand-accent-50 flex items-center justify-center overflow-hidden">
        {popular && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-semibold text-white bg-brand-accent-500 shadow-sm flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Favorit
          </span>
        )}
        <div className="text-5xl opacity-20 group-hover:scale-125 group-hover:opacity-30 transition-all duration-500">
          {categoryIcon(name)}
        </div>
      </div>

      <div className="p-4 md:p-5 space-y-3 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-text-dark text-balance leading-snug flex-1 min-w-0 text-sm md:text-base">
            {name}
          </h3>
          <span className="font-bold text-brand-accent-600 whitespace-nowrap flex-shrink-0 text-sm md:text-base tabular-nums">
            {formatPrice(price)}
          </span>
          {showCategory && (
            <span className="text-xs text-text-muted bg-stone-100 px-2 py-0.5 rounded-full">
              {category}
            </span>
          )}
        </div>

        <div className="mt-auto space-y-2">
          <button
            onClick={() => addItem({ id, name, price })}
            className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-brand-brown-700 bg-brand-brown-50 hover:bg-brand-brown-100 active:bg-brand-brown-200 transition-all flex items-center justify-center gap-2 border border-brand-brown-200 hover:border-brand-brown-300 active:scale-[0.98]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
            Tambah ke Keranjang
          </button>
          {onOrder && (
            <button
              onClick={onOrder}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-brown-500 hover:bg-brand-brown-600 active:bg-brand-brown-700 transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/></svg>
              Pesan via WA
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

function categoryIcon(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('kopi') || n.includes('coffee') || n.includes('vietnam') || n.includes('americano') || n.includes('latte') || n.includes('cappuccino') || n.includes('tubruk')) return '☕';
  if (n.includes('milo') || n.includes('coklat') || n.includes('choco') || n.includes('bengbeng')) return '🍫';
  if (n.includes('teh') || n.includes('leci') || n.includes('lemon') || n.includes('blackcurrant') || n.includes('green tea')) return '🍵';
  if (n.includes('mie') || n.includes('indomie')) return '🍜';
  if (n.includes('kentang') || n.includes('otak') || n.includes('cireng')) return '🍟';
  if (n.includes('croffle') || n.includes('donat')) return '🥐';
  if (n.includes('regal')) return '🍪';
  if (n.includes('oreo')) return '🍪';
  if (n.includes('jelly') || n.includes('boba')) return '🧋';
  if (n.includes('pisang') || n.includes('banana') || n.includes('mango') || n.includes('strawberry')) return '🍓';
  if (n.includes('blackpink') || n.includes('kotaro') || n.includes('kobasu') || n.includes('javachip')) return '🎨';
  return '🥤';
}
