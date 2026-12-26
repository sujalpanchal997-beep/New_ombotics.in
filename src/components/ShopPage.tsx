import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  type PageRoute,
  type ShopCategory,
  type ShopProduct,
  type SortOption,
} from '../data/nexobotData';
import { ProductCard } from './ProductCard';
import { ScrollDownCue, ScrollReveal, TextReveal } from './motion/ScrollEffects';

interface ShopPageProps {
  selectedCategory: ShopCategory;
  onSelectCategory: (cat: ShopCategory) => void;
  cartQuantities: Record<string, number>;
  onAddToCart: (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number
  ) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onOpenProduct: (product: ShopProduct) => void;
  onQuickView: (product: ShopProduct) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type AvailabilityFilter = 'all' | 'in-stock' | 'out-of-stock';

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  cartQuantities,
  onAddToCart,
  onUpdateQuantity,
  onOpenProduct,
  onQuickView,
  onNavigate,
}: ShopPageProps) {
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(9999);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Products': SHOP_PRODUCTS.length,
    };
    for (const product of SHOP_PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_PRODUCTS.filter((product) => {
      if (
        selectedCategory !== 'All Products' &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (availability === 'in-stock' && !product.inStock) return false;
      if (availability === 'out-of-stock' && product.inStock) return false;
      if (product.price < minPrice || product.price > maxPrice) return false;
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.shortDesc.toLowerCase().includes(q) &&
        !product.sku.toLowerCase().includes(q) &&
        !product.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => b.createdOrder - a.createdOrder);
        break;
    }
    return sorted;
  }, [selectedCategory, availability, minPrice, maxPrice, sortBy, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'All Products' ||
    availability !== 'all' ||
    minPrice > 0 ||
    maxPrice < 9999 ||
    searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    onSelectCategory('All Products');
    setAvailability('all');
    setMinPrice(0);
    setMaxPrice(9999);
    setSearchQuery('');
    setSortBy('newest');
  };

  const renderFilterSidebar = () => (
    <div className="space-y-8">
      {/* Browse By Category */}
      <div>
        <h2 className="font-display text-xs font-bold text-[#181715] uppercase tracking-wider pb-3 border-b border-[#E3DCCB]">
          Browse By
        </h2>
        <ul className="mt-3 space-y-1">
          {SHOP_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(category);
                    setMobileFiltersOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-lg transition-colors text-left ${
                    isSelected
                      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold border border-[#1E3A8A]/25'
                      : 'text-[#5C574E] hover:text-[#181715] hover:bg-[#FAF7F0]'
                  }`}
                >
                  <span className="truncate">{category}</span>
                  <span className="font-mono text-xs tabular-nums text-[#8E8779]">
                    {categoryCounts[category] || 0}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Filter By Availability */}
      <div>
        <h2 className="font-display text-xs font-bold text-[#181715] uppercase tracking-wider pb-3 border-b border-[#E3DCCB]">
          Availability
        </h2>
        <div className="mt-3 space-y-2">
          {(
            [
              { value: 'all', label: 'All Items' },
              { value: 'in-stock', label: 'In Stock' },
              { value: 'out-of-stock', label: 'Out of Stock' },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2.5 text-sm text-[#5C574E] cursor-pointer py-1"
            >
              <input
                type="radio"
                name="availability"
                checked={availability === option.value}
                onChange={() => setAvailability(option.value)}
                className="accent-[#1E3A8A] w-4 h-4"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Filter By Price */}
      <div>
        <h2 className="font-display text-xs font-bold text-[#181715] uppercase tracking-wider pb-3 border-b border-[#E3DCCB]">
          Price Range
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[#5C574E] tabular-nums mb-2">
              <span>₹{minPrice.toLocaleString('en-IN')}</span>
              <span>₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <label htmlFor="max-price-range" className="sr-only">
              Maximum Price
            </label>
            <input
              id="max-price-range"
              type="range"
              min={100}
              max={9999}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#1E3A8A] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="min-price-input"
                className="block text-[11px] text-[#6B655B] mb-1"
              >
                Min (₹)
              </label>
              <input
                id="min-price-input"
                type="number"
                min={0}
                max={maxPrice}
                value={minPrice}
                onChange={(e) =>
                  setMinPrice(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#D5CCB8] rounded-md bg-[#FAF7F0] text-[#181715] tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="max-price-input"
                className="block text-[11px] text-[#6B655B] mb-1"
              >
                Max (₹)
              </label>
              <input
                id="max-price-input"
                type="number"
                min={minPrice}
                max={9999}
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Math.min(9999, Number(e.target.value) || 9999))
                }
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#D5CCB8] rounded-md bg-[#FAF7F0] text-[#181715] tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Under ₹250', min: 0, max: 250 },
              { label: '₹250–₹2,000', min: 250, max: 2000 },
              { label: '₹2,000+', min: 2000, max: 9999 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinPrice(preset.min);
                  setMaxPrice(preset.max);
                }}
                className="px-2.5 py-1 text-xs font-medium bg-[#FAF7F0] hover:bg-[#EFE9DA] border border-[#E3DCCB] text-[#181715] rounded-md transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2 text-xs font-semibold text-[#1E3A8A] bg-[#1E3A8A]/10 border border-[#1E3A8A]/25 hover:bg-[#1E3A8A]/15 rounded-lg transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#181715]">
      {/* Shop Top Banner & Breadcrumb */}
      <section className="bg-[#F2EDE0] border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#6B655B] mb-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#181715] transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#181715] font-medium">Shop</span>
            {selectedCategory !== 'All Products' && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#1E3A8A] font-semibold">
                  {selectedCategory}
                </span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <TextReveal
                as="h1"
                text={selectedCategory}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181715]"
              />
              <p className="mt-2 text-sm sm:text-base text-[#5C574E] max-w-2xl">
                Shop OM BOTICS robotics kits, ready-made projects, 3D printing, development boards, and sensors & modules. Prices shown are indicative; confirm availability before ordering.
              </p>
              <div className="mt-4">
                <ScrollDownCue
                  targetId="shop-catalog-start"
                  label="Scroll to Catalog"
                />
              </div>
            </div>

            {/* Store Search */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6B655B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kits, ESP32, sensors..."
                aria-label="Search shop products"
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Storefront */}
      <div
        id="shop-catalog-start"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12"
      >
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white border border-[#E3DCCB] rounded-xl p-5 sticky top-24 shadow-xs">
            {renderFilterSidebar()}
          </aside>

          {/* Mobile Filter Toggle & Drawer */}
          <div className="w-full lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#181715] bg-white border border-[#D5CCB8] rounded-lg"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#1E3A8A]" />
              <span>Filter &amp; Categories</span>
            </button>
            <span className="text-xs text-[#6B655B] font-mono tabular-nums">
              {filteredProducts.length} items
            </span>
          </div>

          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div
                className="fixed inset-0 bg-[#181715]/50 backdrop-blur-xs"
                onClick={() => setMobileFiltersOpen(false)}
              />
              <div className="relative z-10 w-80 max-w-[85vw] bg-white border-r border-[#E3DCCB] h-full p-5 overflow-y-auto shadow-2xl">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E3DCCB]">
                  <span className="font-display font-bold text-[#181715]">
                    Filter Products
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="p-1.5 rounded-lg text-[#5C574E] hover:bg-[#FAF7F0]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {renderFilterSidebar()}
              </div>
            </div>
          )}

          {/* Product Catalog Column */}
          <div className="flex-1 w-full min-w-0">
            {/* Sort & Count Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E3DCCB]">
              <p className="text-sm text-[#5C574E]">
                Showing{' '}
                <span className="font-mono font-semibold text-[#181715] tabular-nums">
                  {filteredProducts.length}
                </span>{' '}
                of{' '}
                <span className="font-mono tabular-nums text-[#5C574E]">
                  {SHOP_PRODUCTS.length}
                </span>{' '}
                products
              </p>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="shop-sort"
                  className="text-xs font-medium text-[#5C574E] whitespace-nowrap"
                >
                  Sort by:
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 text-sm bg-white border border-[#D5CCB8] rounded-lg text-[#181715] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                >
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* 3D Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E3DCCB] rounded-xl p-12 text-center">
                <p className="font-display text-lg font-bold text-[#181715]">
                  No products match these filters
                </p>
                <p className="mt-1.5 text-sm text-[#5C574E] max-w-md mx-auto">
                  Adjust your price range, availability, or category selection
                  to view available Ombotics hardware.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 px-5 py-2.5 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => {
                  const defaultVariant = product.variants?.[0]?.label;
                  const cartKey = defaultVariant
                    ? `${product.id}::${defaultVariant}`
                    : product.id;
                  return (
                    <ScrollReveal
                      key={product.id}
                      delay={Math.min(index * 0.04, 0.24)}
                      yOffset={22}
                    >
                      <ProductCard
                        product={product}
                        qtyInCart={cartQuantities[cartKey] || 0}
                        defaultVariant={defaultVariant}
                        onAddToCart={onAddToCart}
                        onUpdateQuantity={onUpdateQuantity}
                        onOpenProduct={onOpenProduct}
                        onQuickView={onQuickView}
                      />
                    </ScrollReveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
