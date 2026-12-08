import { useState } from 'react';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import {
  OMBOTICS_INFO,
  buildWhatsAppUrl,
  type PageRoute,
} from '../data/nexobotData';

interface HeaderProps {
  activePage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute; sectionId?: string }[] = [
  { label: 'Services', page: 'home', sectionId: 'services' },
  { label: 'Components', page: 'shop' },
  { label: 'Workshops', page: 'labs' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Header({
  activePage,
  cartCount,
  onNavigate,
  onOpenCart,
  onOpenSearch,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const whatsappHref = buildWhatsAppUrl(
    'Hello Ombotics! I would like to inquire about robotics kits, workshops, or custom projects.'
  );

  return (
    <>
      {!bannerDismissed && (
        <div className="bg-[#181715] text-[#FAF7F0] h-9 px-4 flex items-center justify-between text-xs border-b border-[#2D2A26]">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
            <p className="truncate font-medium">
              Robotics Kits, 3D Printing &amp; Automation Across India ·{' '}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#FDE68A] hover:text-white transition-colors"
              >
                WhatsApp Us ({OMBOTICS_INFO.phone})
              </a>
            </p>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss announcement"
              className="text-stone-400 hover:text-white p-1 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 h-16 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-display text-xl font-extrabold tracking-tight text-[#181715] whitespace-nowrap shrink-0 hover:text-[#1E3A8A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded"
          >
            {OMBOTICS_INFO.brand}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                (item.page === 'shop' &&
                  (activePage === 'shop' || activePage === 'product')) ||
                (item.page !== 'home' && activePage === item.page);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.page, item.sectionId)}
                  className={`py-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm ${
                    isCurrent
                      ? 'text-[#1E3A8A] border-[#1E3A8A] font-semibold'
                      : 'text-[#5C574E] border-transparent hover:text-[#181715] hover:border-[#C7BFA9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search Trigger + Cart Action + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Quick search hardware catalog"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5C574E] hover:text-[#181715] bg-white border border-[#E3DCCB] hover:border-[#1E3A8A]/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E3A8A]"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
              <span className="font-mono tabular-nums">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#181715] hover:bg-[#EFE9DA] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-[#FAF7F0] border-b border-[#E3DCCB] px-4 py-4 space-y-1 shadow-lg">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.page, item.sectionId)}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#EFE9DA] rounded-lg"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
