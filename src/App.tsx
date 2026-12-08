import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  SHOP_PRODUCTS,
  type PageRoute,
  type ShopCategory,
  type ShopProduct,
} from './data/nexobotData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { HomePage } from './components/HomePage';
import { LabsWorkshopsPage } from './components/LabsWorkshopsPage';
import { AboutPage, ContactPage } from './components/AboutContactPages';
import { CartDrawer, type CartLineItem } from './components/CartDrawer';
import { QuickSearchModal } from './components/QuickSearchModal';
import { QuickViewModal } from './components/QuickViewModal';
import { CursorEffect } from './components/motion/CursorEffect';
import { ScrollProgressBar } from './components/motion/ScrollEffects';

interface StoredCartEntry {
  productId: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] =
    useState<ShopCategory>('All Products');
  const [selectedService, setSelectedService] = useState<string>('');
  const [activeProduct, setActiveProduct] = useState<ShopProduct>(
    SHOP_PRODUCTS[0]
  );

  const [cartMap, setCartMap] = useState<Record<string, StoredCartEntry>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [startAtCheckout, setStartAtCheckout] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShopProduct | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const cartItems: CartLineItem[] = useMemo(() => {
    const result: CartLineItem[] = [];
    for (const [key, entry] of Object.entries(cartMap)) {
      const product = SHOP_PRODUCTS.find((p) => p.id === entry.productId);
      if (product && entry.quantity > 0) {
        result.push({
          key,
          product,
          variantLabel: entry.variantLabel,
          unitPrice: entry.unitPrice,
          quantity: entry.quantity,
        });
      }
    }
    return result;
  }, [cartMap]);

  const cartQuantities: Record<string, number> = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.key] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenProduct = (product: ShopProduct) => {
    setActiveProduct(product);
    setActivePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number,
    quantity = 1
  ) => {
    const key = variantLabel ? `${product.id}::${variantLabel}` : product.id;
    const unitPrice = priceOverride ?? product.price;
    setCartMap((prev) => {
      const existing = prev[key];
      return {
        ...prev,
        [key]: {
          productId: product.id,
          variantLabel,
          unitPrice,
          quantity: (existing?.quantity || 0) + quantity,
        },
      };
    });
    showToast(`Added ${product.name} to cart`);
  };

  const handleBuyNow = (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number,
    quantity = 1
  ) => {
    handleAddToCart(product, variantLabel, priceOverride, quantity);
    setStartAtCheckout(true);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartMap((prev) => {
      const existing = prev[key];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return {
        ...prev,
        [key]: { ...existing, quantity: nextQty },
      };
    });
  };

  const handleRemoveItem = (key: string) => {
    setCartMap((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCartMap({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#181715]">
      <CursorEffect />
      <ScrollProgressBar />

      <Header
        activePage={activePage}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onOpenCart={() => {
          setStartAtCheckout(false);
          setIsCartOpen(true);
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            cartQuantities={cartQuantities}
            selectedService={selectedService}
            onSelectService={setSelectedService}
            onNavigate={handleNavigate}
            onSelectCategory={setSelectedCategory}
            onOpenProduct={handleOpenProduct}
            onQuickView={setQuickViewProduct}
            onAddToCart={(product, variantLabel, priceOverride) =>
              handleAddToCart(product, variantLabel, priceOverride)
            }
            onUpdateQuantity={handleUpdateQuantity}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            cartQuantities={cartQuantities}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onOpenProduct={handleOpenProduct}
            onQuickView={setQuickViewProduct}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            cartQuantities={cartQuantities}
            onBackToShop={() => handleNavigate('shop')}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onBuyNow={handleBuyNow}
            onOpenProduct={handleOpenProduct}
            onQuickView={setQuickViewProduct}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'labs' && (
          <LabsWorkshopsPage onNavigate={handleNavigate} />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'contact' && (
          <ContactPage
            selectedService={selectedService}
            onSelectService={setSelectedService}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={setSelectedCategory}
      />

      <CartDrawer
        isOpen={isCartOpen}
        startAtCheckout={startAtCheckout}
        items={cartItems}
        subtotal={cartSubtotal}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenProduct={handleOpenProduct}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          handleNavigate('shop');
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, variantLabel, priceOverride) =>
          handleAddToCart(product, variantLabel, priceOverride)
        }
        onOpenFullProduct={handleOpenProduct}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#1E3A8A]/30 text-xs font-semibold text-[#181715] shadow-xl"
        >
          <Check className="w-4 h-4 text-[#1E3A8A] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
