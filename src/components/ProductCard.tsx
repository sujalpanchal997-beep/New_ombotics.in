import { Eye, Minus, Plus } from 'lucide-react';
import { formatPrice, type ShopProduct } from '../data/nexobotData';
import { Card3D } from './motion/Card3D';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: ShopProduct;
  qtyInCart: number;
  defaultVariant?: string;
  onAddToCart: (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number
  ) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onOpenProduct: (product: ShopProduct) => void;
  onQuickView?: (product: ShopProduct) => void;
}

export function ProductCard({
  product,
  qtyInCart,
  defaultVariant,
  onAddToCart,
  onUpdateQuantity,
  onOpenProduct,
  onQuickView,
}: ProductCardProps) {
  const cartKey = defaultVariant
    ? `${product.id}::${defaultVariant}`
    : product.id;
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <Card3D intensity={7} className="group">
      <article className="h-full bg-white border border-[#E3DCCB] rounded-xl overflow-hidden flex flex-col justify-between group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.12)] transition-all duration-200">
        <div>
          {/* 3D Layered Image Stage */}
          <div className="relative aspect-[4/3] bg-[#F5F0E4] border-b border-[#EBE4D3] overflow-hidden">
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A8A]"
              style={{ transform: 'translateZ(14px)' }}
            >
              <ProductVisual
                product={product}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </button>

            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label={`Quick view ${product.name}`}
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FAF7F0]/95 border border-[#D5CCB8] text-[11px] font-semibold text-[#181715] hover:text-[#1E3A8A] hover:border-[#1E3A8A] opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Quick View</span>
              </button>
            )}
          </div>

          {/* Product Details */}
          <div className="p-5" style={{ transform: 'translateZ(20px)' }}>
            <div className="flex items-center justify-between gap-2 text-xs text-[#6B655B]">
              <span className="truncate">{product.category}</span>
              <span
                className={`font-mono font-semibold shrink-0 ${
                  product.inStock ? 'text-[#1E3A8A]' : 'text-[#9A9386]'
                }`}
              >
                {product.inStock ? `${discountPct}% Off` : 'Out of Stock'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="mt-2 block text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded"
            >
              <h3 className="font-display text-base font-bold text-[#181715] group-hover:text-[#1E3A8A] transition-colors line-clamp-2 leading-snug">
                {product.name}
              </h3>
            </button>

            <p className="mt-1.5 text-xs text-[#5C574E] line-clamp-2 leading-relaxed">
              {product.shortDesc}
            </p>
          </div>
        </div>

        {/* Price & Actions */}
        <div
          className="px-5 pb-5 pt-3 border-t border-[#EFE9DA] space-y-3 bg-white"
          style={{ transform: 'translateZ(18px)' }}
        >
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-base font-bold text-[#181715] tabular-nums">
              {formatPrice(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="font-mono text-xs text-[#9A9386] line-through tabular-nums">
                {formatPrice(product.mrp)}
              </span>
            )}
          </div>

          {!product.inStock ? (
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="w-full py-2.5 text-xs font-semibold text-[#5C574E] bg-[#F5F0E4] hover:bg-[#EBE4D3] rounded-lg transition-colors"
            >
              View Details
            </button>
          ) : product.variants &&
            product.variants.length > 0 &&
            qtyInCart === 0 ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  onAddToCart(product, defaultVariant, product.price)
                }
                className="py-2.5 px-3 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="py-2.5 px-3 text-xs font-semibold text-[#181715] bg-[#FAF7F0] hover:bg-[#EFE9DA] border border-[#E3DCCB] rounded-lg transition-colors whitespace-nowrap"
              >
                Options
              </button>
            </div>
          ) : qtyInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="w-full py-2.5 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between border border-[#1E3A8A]/30 bg-[#1E3A8A]/5 rounded-lg p-1">
              <button
                type="button"
                onClick={() => onUpdateQuantity(cartKey, -1)}
                aria-label={`Remove one ${product.name}`}
                className="w-9 h-8 inline-flex items-center justify-center rounded-md bg-white text-[#181715] hover:bg-[#FAF7F0] border border-[#E3DCCB]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-xs font-bold text-[#1E3A8A] tabular-nums">
                {qtyInCart} in Cart
              </span>
              <button
                type="button"
                onClick={() => onUpdateQuantity(cartKey, 1)}
                aria-label={`Add one more ${product.name}`}
                className="w-9 h-8 inline-flex items-center justify-center rounded-md bg-white text-[#181715] hover:bg-[#FAF7F0] border border-[#E3DCCB]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </article>
    </Card3D>
  );
}
