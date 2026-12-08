import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  SHOP_PRODUCTS,
  formatPrice,
  type ShopCategory,
  type ShopProduct,
} from '../data/nexobotData';
import { ProductVisual } from './ProductVisual';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProduct: (product: ShopProduct) => void;
  onSelectCategory: (cat: ShopCategory) => void;
}

export function QuickSearchModal({
  isOpen,
  onClose,
  onOpenProduct,
  onSelectCategory,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOP_PRODUCTS.slice(0, 6);
    return SHOP_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-[#181715]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search Ombotics catalog"
        className="relative z-10 w-full max-w-2xl bg-white border border-[#E3DCCB] rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EFE9DA] bg-[#FAF7F0]">
          <Search className="w-4 h-4 text-[#1E3A8A] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search robotics kits, robotic arm, Arduino, 3D printing..."
            className="w-full bg-transparent text-sm text-[#181715] placeholder:text-[#8A8377] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#5C574E] hover:text-[#181715] rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto divide-y divide-[#EFE9DA]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5C574E]">
              No matching kits or components found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProduct(item);
                }}
                className="w-full px-4 py-3 flex items-center gap-4 text-left hover:bg-[#FAF7F0] transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F5F0E4] border border-[#E3DCCB] shrink-0">
                  <ProductVisual product={item} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#181715] group-hover:text-[#1E3A8A] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6B655B] truncate">
                    {item.category} · {item.sku}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#181715] tabular-nums shrink-0">
                  {formatPrice(item.price)}
                </span>
                <ArrowRight className="w-4 h-4 text-[#9A9386] group-hover:text-[#1E3A8A] shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-3 bg-[#FAF7F0] border-t border-[#EFE9DA] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C574E]">
          <span>Quick Filter:</span>
          <div className="flex flex-wrap gap-2">
            {(
              [
                'Robotics Kits',
                'Ready-Made Projects',
                '3D Printing',
                'Sensors & Modules',
              ] as ShopCategory[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectCategory(cat);
                }}
                className="px-2.5 py-1 rounded bg-white border border-[#E3DCCB] hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
