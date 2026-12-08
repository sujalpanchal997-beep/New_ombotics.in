import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { formatPrice, type ShopProduct } from '../data/nexobotData';
import { ProductVisual } from './ProductVisual';

interface QuickViewModalProps {
  product: ShopProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number
  ) => void;
  onOpenFullProduct: (product: ShopProduct) => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onOpenFullProduct,
}: QuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const defaultVariant = product.variants?.[0]?.label;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#181715]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${product.name}`}
        className="relative z-10 w-full max-w-3xl bg-[#FAF7F0] border border-[#E3DCCB] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-lg bg-white border border-[#E3DCCB] text-[#5C574E] hover:text-[#181715] inline-flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-6 bg-[#F5F0E4] border-b md:border-b-0 md:border-r border-[#E3DCCB] aspect-[4/3] md:aspect-auto">
          <ProductVisual product={product} className="w-full h-full object-cover" />
        </div>

        <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between space-y-5 bg-white">
          <div>
            <p className="text-xs font-mono text-[#1E3A8A]">
              {product.sku} · {product.category}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#181715]">
              {product.name}
            </h3>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-mono text-xl font-bold text-[#181715] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.mrp > product.price && (
                <span className="font-mono text-xs text-[#9A9386] line-through tabular-nums">
                  {formatPrice(product.mrp)}
                </span>
              )}
            </div>
            <p className="mt-3 text-sm text-[#5C574E] leading-relaxed">
              {product.fullDesc}
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-[#5C574E]">
              {product.specs.slice(0, 3).map((s) => (
                <li key={s.label} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
                  <span>
                    <strong className="text-[#181715]">{s.label}:</strong> {s.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#EFE9DA]">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, defaultVariant, product.price);
                onClose();
              }}
              className="py-2.5 px-4 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullProduct(product);
              }}
              className="py-2.5 px-4 text-xs font-semibold text-[#181715] bg-[#FAF7F0] hover:bg-[#EFE9DA] border border-[#E3DCCB] rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Full Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
