import {
  OMBOTICS_INFO,
  OMBOTICS_SERVICES,
  buildWhatsAppUrl,
  type PageRoute,
  type ShopCategory,
} from '../data/nexobotData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCategory: (category: ShopCategory) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ombotics! I would like to connect regarding your services.'
  );

  return (
    <footer className="bg-[#181715] text-[#E6E0D0] border-t border-[#2D2A26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 text-left group"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#FAF7F0] text-[#181715] font-display font-extrabold text-xs tracking-wider group-hover:bg-[#FDE68A] transition-colors">
                {OMBOTICS_INFO.monogram}
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                {OMBOTICS_INFO.brand}
              </span>
            </button>

            <p className="mt-4 text-sm text-[#B7B0A1] leading-relaxed max-w-sm">
              {OMBOTICS_INFO.tagline}
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#B7B0A1] uppercase mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {OMBOTICS_SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'services')}
                    className="text-[#E6E0D0] hover:text-white transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('All Products');
                    onNavigate('shop');
                  }}
                  className="text-[#FDE68A] hover:text-white transition-colors text-left"
                >
                  Components Catalog
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#B7B0A1] uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6E0D0]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {OMBOTICS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${OMBOTICS_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  Call: {OMBOTICS_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${OMBOTICS_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {OMBOTICS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B7B0A1]">
          <p>
            © 2024 Ombotics. All rights reserved. | Founded by{' '}
            {OMBOTICS_INFO.founder}
          </p>
          <p className="font-medium text-[#FAF7F0]">Made in India</p>
        </div>
      </div>
    </footer>
  );
}
