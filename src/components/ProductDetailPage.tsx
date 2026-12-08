import { useState } from 'react';
import { ArrowLeft, Check, ChevronRight, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import {
  SHOP_PRODUCTS,
  formatPrice,
  type PageRoute,
  type ShopCategory,
  type ShopProduct,
} from '../data/nexobotData';
import { ProductVisual } from './ProductVisual';
import { ProductCard } from './ProductCard';
import { Card3D } from './motion/Card3D';
import { ScrollReveal } from './motion/ScrollEffects';

interface ProductDetailPageProps {
  product: ShopProduct;
  cartQuantities: Record<string, number>;
  onBackToShop: () => void;
  onSelectCategory: (cat: ShopCategory) => void;
  onAddToCart: (product: ShopProduct, variantLabel?: string, priceOverride?: number, quantity?: number) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onBuyNow: (product: ShopProduct, variantLabel?: string, priceOverride?: number, quantity?: number) => void;
  onOpenProduct: (product: ShopProduct) => void;
  onQuickView?: (product: ShopProduct) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function ProductDetailPage({
  product,
  cartQuantities,
  onBackToShop,
  onSelectCategory,
  onAddToCart,
  onUpdateQuantity,
  onBuyNow,
  onOpenProduct,
  onQuickView,
  onNavigate,
}: ProductDetailPageProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedVariant = product.variants?.[selectedVariantIdx];
  const activePrice = product.price + (selectedVariant?.priceDelta || 0);
  const activeMrp = product.mrp + (selectedVariant?.priceDelta || 0);
  const savingsPct = Math.round(((activeMrp - activePrice) / activeMrp) * 100);

  const relatedProducts = SHOP_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isFeatured)
  ).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, selectedVariant?.label, activePrice, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#181715]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B655B] mb-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#181715]"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={onBackToShop}
            className="hover:text-[#181715]"
          >
            Components
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => {
              onSelectCategory(product.category);
              onBackToShop();
            }}
            className="hover:text-[#181715]"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E3A8A] font-semibold truncate max-w-xs">
            {product.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C574E] hover:text-[#1E3A8A] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Products</span>
        </button>

        {/* Contiguous PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Gallery + Tech Specs */}
          <div className="lg:col-span-7 space-y-8">
            <Card3D intensity={5} className="group">
              <div className="aspect-[4/3] bg-[#F5F0E4] border border-[#E3DCCB] rounded-xl overflow-hidden">
                <ProductVisual
                  product={product}
                  className="w-full h-full object-cover"
                />
              </div>
            </Card3D>

            {/* Technical Specifications Table */}
            <ScrollReveal className="border border-[#E3DCCB] bg-white rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 bg-[#F2EDE0] border-b border-[#E3DCCB]">
                <h2 className="font-display text-sm font-bold text-[#181715]">
                  Technical Specifications
                </h2>
              </div>
              <dl className="divide-y divide-[#EFE9DA]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-5 py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#6B655B]">{spec.label}</dt>
                    <dd className="font-medium text-[#181715] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>

            {/* What's in the Box */}
            <ScrollReveal className="border border-[#E3DCCB] bg-white rounded-xl p-5 sm:p-6">
              <h2 className="font-display text-sm font-bold text-[#181715] mb-3">
                Included in the Package
              </h2>
              <ul className="space-y-2 text-sm text-[#5C574E]">
                {product.boxContents.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B655B]">
                <span className="font-mono">{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    product.inStock
                      ? 'text-[#1E3A8A] font-semibold'
                      : 'text-red-600 font-semibold'
                  }
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#181715]">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-[#181715] tabular-nums">
                  {formatPrice(activePrice)}
                </span>
                {activeMrp > activePrice && (
                  <>
                    <span className="font-mono text-sm text-[#9A9386] line-through tabular-nums">
                      {formatPrice(activeMrp)}
                    </span>
                    <span className="text-xs font-semibold text-[#1E3A8A]">
                      Save {savingsPct}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-xs text-[#6B655B]">
                Inclusive of GST · Institutional tax invoice available at checkout
              </p>
            </div>

            <p className="text-sm text-[#5C574E] leading-relaxed">
              {product.fullDesc}
            </p>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <span className="block text-xs font-semibold text-[#181715] mb-2">
                  Select Configuration
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3.5 py-2.5 text-xs font-semibold rounded-lg border text-left transition-colors ${
                        selectedVariantIdx === idx
                          ? 'border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A]'
                          : 'border-[#D5CCB8] bg-[#FAF7F0] text-[#5C574E] hover:border-[#181715]'
                      }`}
                    >
                      {variant.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & CTA */}
            {product.inStock ? (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold text-[#181715]">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-[#D5CCB8] rounded-lg bg-[#FAF7F0]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 inline-flex items-center justify-center text-[#181715] hover:bg-[#EFE9DA] rounded-l-lg"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-mono text-sm font-semibold tabular-nums text-[#181715]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-10 h-10 inline-flex items-center justify-center text-[#181715] hover:bg-[#EFE9DA] rounded-r-lg"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="py-3 px-5 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                  >
                    {addedFeedback ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onBuyNow(product, selectedVariant?.label, activePrice, qty)
                    }
                    className="py-3 px-5 text-sm font-semibold text-[#181715] bg-[#FAF7F0] border border-[#D5CCB8] hover:bg-[#EFE9DA] rounded-lg transition-colors"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#FAF7F0] border border-[#E3DCCB] rounded-lg space-y-3">
                <p className="text-xs text-[#5C574E]">
                  This item is currently restocking. Reach out for institutional bulk lead times.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2.5 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg"
                >
                  Request Restock / Bulk Quote
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-[#EFE9DA] space-y-2.5 text-xs text-[#5C574E]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                <span>Free pan-India delivery on orders above ₹1,999</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                <span>Quality-tested hardware · Support from Ombotics Engineering Lab</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <ScrollReveal className="mt-16 pt-12 border-t border-[#E3DCCB]">
          <h2 className="font-display text-2xl font-bold text-[#181715] mb-6">
            Related Hardware &amp; Kits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((item) => {
              const defaultVariant = item.variants?.[0]?.label;
              const cartKey = defaultVariant
                ? `${item.id}::${defaultVariant}`
                : item.id;
              return (
                <ProductCard
                  key={item.id}
                  product={item}
                  qtyInCart={cartQuantities[cartKey] || 0}
                  defaultVariant={defaultVariant}
                  onAddToCart={onAddToCart}
                  onUpdateQuantity={onUpdateQuantity}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                />
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
