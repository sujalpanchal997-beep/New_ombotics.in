import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  CircuitBoard,
  Copy,
  Cpu,
  Factory,
  GraduationCap,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  Settings,
  Tag,
  Wrench,
} from 'lucide-react';
import {
  HERO_METRICS,
  IMAGES,
  OMBOTICS_INFO,
  OMBOTICS_SERVICES,
  OMBOTICS_SPECS,
  OMBOTICS_TEAM,
  SHOP_PRODUCTS,
  WORKSHOP_PROGRAMS,
  buildWhatsAppUrl,
  formatPrice,
  type PageRoute,
  type ServiceIconKey,
  type ShopCategory,
  type ShopProduct,
} from '../data/nexobotData';
import { ResilientImage } from './ResilientImage';
import { ProductCard } from './ProductCard';
import { Card3D } from './motion/Card3D';
import {
  CountUpNumber,
  MagneticButton,
  ParallaxFrame,
  ScrollDownCue,
  ScrollReveal,
  TextReveal,
} from './motion/ScrollEffects';

interface HomePageProps {
  cartQuantities: Record<string, number>;
  selectedService: string;
  onSelectService: (serviceTitle: string) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCategory: (cat: ShopCategory) => void;
  onOpenProduct: (product: ShopProduct) => void;
  onQuickView: (product: ShopProduct) => void;
  onAddToCart: (
    product: ShopProduct,
    variantLabel?: string,
    priceOverride?: number
  ) => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
}

const HERO_BANNERS = [
  {
    id: 'banner-robotic-arm',
    code: '01',
    tabLabel: 'Robotic Arm',
    kicker: 'Precision Kinematics · Automation Lab',
    headlineHighlight: '6-DOF Articulated Robotics',
    caption: 'Factory-calibrated manipulator arms for demos, competitions, and industrial R&D.',
    image: IMAGES.roboticArm,
    productId: 'ombotics-6dof-arm',
  },
  {
    id: 'banner-diy-kits',
    code: '02',
    tabLabel: 'DIY Kits',
    kicker: 'Modular Hardware · Zero Soldering',
    headlineHighlight: 'Autonomous Rover Pro Kit',
    caption: '30+ guided Arduino robotics builds engineered for students, makers, and clubs.',
    image: IMAGES.xyroKit,
    productId: 'om-smart-rover-pro',
  },
  {
    id: 'banner-3d-printing',
    code: '03',
    tabLabel: '3D Printing',
    kicker: 'Rapid Manufacturing · FDM & SLA Resin',
    headlineHighlight: 'Custom Parts Printed to Spec',
    caption: 'Send your STL or STEP file and get high-tolerance brackets, gears, and enclosures.',
    image: IMAGES.printing3d,
    productId: 'ombotics-fdm-resin-print',
  },
  {
    id: 'banner-workshops',
    code: '04',
    tabLabel: 'Workshops',
    kicker: 'Hands-On Mentorship · Pan-India',
    headlineHighlight: '50+ Lab Sessions Conducted',
    caption: 'Curriculum-aligned robotics bootcamps for schools, colleges, and enterprise teams.',
    image: IMAGES.workshopLab,
    productId: 'ombotics-starter-kit',
  },
];

const CATEGORY_CARDS: {
  title: Exclude<ShopCategory, 'All Products'>;
  tagline: string;
  image?: string;
  icon: typeof Bot;
}[] = [
  {
    title: 'Robotics Kits',
    tagline: 'DIY Beginner to Pro Rovers',
    image: IMAGES.xyroKit,
    icon: Bot,
  },
  {
    title: 'Ready-Made Projects',
    tagline: '6-DOF Arms & Demo Builds',
    image: IMAGES.roboticArm,
    icon: Box,
  },
  {
    title: '3D Printing',
    tagline: 'Custom FDM & SLA Resin Parts',
    image: IMAGES.printing3d,
    icon: Printer,
  },
  {
    title: 'Development Boards',
    tagline: 'Arduino, ESP32 & MCU Nodes',
    image: IMAGES.componentsMcu,
    icon: Cpu,
  },
  {
    title: 'Sensors & Modules',
    tagline: 'Ultrasonic, IR, Display & Relays',
    image: IMAGES.sensorsModules,
    icon: CircuitBoard,
  },
  {
    title: 'Motors & Drivers',
    tagline: 'L298N, Metal-Gear Servos & DC',
    image: IMAGES.roboticsKit,
    icon: Settings,
  },
  {
    title: 'Mechanical & Tools',
    tagline: '2WD Steel Chassis & Bench Tools',
    image: IMAGES.woodenSolar,
    icon: Wrench,
  },
];

function getServiceIcon(iconKey: ServiceIconKey) {
  switch (iconKey) {
    case 'kits':
      return Settings;
    case 'printing':
      return Printer;
    case 'workshops':
      return Factory;
    case 'projects':
      return Box;
    case 'humanoid':
      return Bot;
    case 'components':
      return CircuitBoard;
    case 'automation':
    default:
      return Cpu;
  }
}

export function HomePage({
  cartQuantities,
  selectedService,
  onSelectService,
  onNavigate,
  onSelectCategory,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onUpdateQuantity,
}: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const featuredProducts = SHOP_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  const [bannerIdx, setBannerIdx] = useState(0);
  const [couponCopied, setCouponCopied] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService || '');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const activeBanner = HERO_BANNERS[bannerIdx];
  const activeBannerProduct =
    SHOP_PRODUCTS.find((p) => p.id === activeBanner.productId) || SHOP_PRODUCTS[0];

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard?.writeText('OMB05');
      setCouponCopied(true);
      setTimeout(() => setCouponCopied(false), 2200);
    } catch {
      setCouponCopied(true);
      setTimeout(() => setCouponCopied(false), 2200);
    }
  };

  const handleInquireService = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    setService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim() || cleanPhone.length < 10 || !service.trim() || !message.trim()) {
      setFormError(
        'Please complete Name, 10-digit Phone, Service, and Message before sending.'
      );
      return;
    }
    setFormError('');
    const formattedText = [
      `Hello ${OMBOTICS_INFO.brand}! New inquiry from website:`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Service: ${service}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedSummary(formattedText);
    setPreparedWhatsAppUrl(buildWhatsAppUrl(formattedText));
  };

  const handleCopySummary = async () => {
    if (!preparedSummary || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  return (
    <div className="bg-[#FAF7F0] text-[#181715]">
      {/* 1. Bright Editorial 4-Banner Auto-Changing Hero */}
      <section className="relative overflow-hidden bg-[#FAF7F0] text-[#181715] border-b border-[#E3DCCB]">
        {/* Full-Bleed Vibrant Background Photo Slideshow (4 Auto-Changing Banners) */}
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={activeBanner.id}
              initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.85, ease: 'easeOut' },
                scale: { duration: 5.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <ResilientImage
                src={activeBanner.image}
                alt={activeBanner.headlineHighlight}
                className="w-full h-full object-cover object-center lg:object-[68%_45%]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Soft Warm Ivory Directional Veil — keeps left copy razor-sharp while leaving the background photography bright & clear */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FAF7F0] via-[#FAF7F0]/90 via-45% to-[#FAF7F0]/10 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF7F0]/95 via-[#FAF7F0]/45 to-transparent"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-20 lg:pb-10 min-h-[540px] lg:min-h-[620px] flex flex-col justify-between">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#1E3A8A] mb-3.5"
              >
                Robotics &amp; Automation Startup · Pan-India
              </motion.p>

              <TextReveal
                as="h1"
                immediate
                text="Build the Future With Us"
                highlightWord="Future"
                highlightClassName="text-[#1E3A8A]"
                className="font-display font-extrabold tracking-tight text-[#181715] leading-[1.01] text-[clamp(2.75rem,5.5vw,4.75rem)]"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="mt-5 text-base sm:text-lg text-[#3E3A33] leading-relaxed max-w-xl font-medium"
              >
                {OMBOTICS_INFO.heroSubtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg shadow-lg transition-colors"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('services')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#181715] bg-white/90 hover:bg-white border border-[#D5CCB8] backdrop-blur-sm rounded-lg transition-colors shadow-xs"
                >
                  <span>Our Services</span>
                </button>

                {/* Starter Discount Widget */}
                <div className="inline-flex items-center gap-2.5 px-3 py-2 bg-white/92 backdrop-blur-md border border-[#D5CCB8] rounded-lg shadow-xs">
                  <Tag className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
                  <span className="font-mono text-xs font-bold text-[#181715]">
                    OMB05
                  </span>
                  <span className="text-xs text-[#5C574E] hidden sm:inline">
                    · 5% Off Kits
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCoupon}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:text-[#181715] pl-1.5 border-l border-[#E3DCCB] transition-colors"
                  >
                    {couponCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Compact Bottom-Right Spotlight Pill/Card — keeps the right photo canvas open & prominent */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-sm bg-[#FAF7F0]/92 backdrop-blur-md text-[#181715] rounded-xl p-4 sm:p-5 border border-[#D5CCB8] shadow-xl">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#5C574E]">
                  <span className="truncate">{activeBanner.kicker}</span>
                  <span className="font-bold text-[#1E3A8A] shrink-0">
                    {activeBanner.code}/04
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#181715]">
                  {activeBanner.headlineHighlight}
                </h2>
                <p className="mt-1 text-xs text-[#5C574E] leading-relaxed">
                  {activeBanner.caption}
                </p>

                <div className="mt-3.5 pt-3 border-t border-[#E3DCCB] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#6B655B]">Featured Build</p>
                    <p className="font-mono text-sm font-bold text-[#181715] tabular-nums">
                      {formatPrice(activeBannerProduct.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(activeBannerProduct)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4-Banner Auto-Cycling Selector Strip & Scroll Cue */}
          <div className="mt-12 pt-4 border-t border-[#D5CCB8]/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 max-w-3xl">
              {HERO_BANNERS.map((banner, idx) => {
                const isActive = idx === bannerIdx;
                return (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => setBannerIdx(idx)}
                    className={`relative overflow-hidden text-left px-3 py-2.5 rounded-lg border transition-all ${
                      isActive
                        ? 'bg-white border-[#1E3A8A] text-[#181715] shadow-sm'
                        : 'bg-white/75 backdrop-blur-sm border-[#D5CCB8] text-[#5C574E] hover:bg-white hover:text-[#181715]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span
                        className={
                          isActive ? 'font-bold text-[#1E3A8A]' : 'text-[#6B655B]'
                        }
                      >
                        {banner.code}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-semibold text-[#1E3A8A]">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold truncate">
                      {banner.tabLabel}
                    </p>
                    {isActive && !prefersReduced && (
                      <motion.span
                        key={`${banner.id}-progress`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.5, ease: 'linear' }}
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1E3A8A] origin-left"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setBannerIdx(
                      (prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length
                    )
                  }
                  aria-label="Previous hero banner"
                  className="w-8 h-8 rounded-lg bg-white/90 hover:bg-white border border-[#D5CCB8] text-[#181715] inline-flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setBannerIdx((prev) => (prev + 1) % HERO_BANNERS.length)
                  }
                  aria-label="Next hero banner"
                  className="w-8 h-8 rounded-lg bg-white/90 hover:bg-white border border-[#D5CCB8] text-[#181715] inline-flex items-center justify-center transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm border border-[#D5CCB8] shadow-xs">
                <ScrollDownCue
                  targetId="shop-by-category"
                  label="Explore Catalog"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural 4-Column Metric Strip */}
      <section className="bg-white border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ScrollReveal className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E3DCCB]">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={
                  idx === 0
                    ? 'lg:pr-6'
                    : idx === HERO_METRICS.length - 1
                    ? 'lg:pl-6'
                    : 'lg:px-6'
                }
              >
                <div className="font-mono text-2xl sm:text-4xl font-bold text-[#181715] tabular-nums">
                  <CountUpNumber value={metric.value} />
                </div>
                <p className="text-xs sm:text-sm text-[#5C574E] mt-1 font-medium">
                  {metric.label}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Warm Linen Capability Marquee */}
      <div className="bg-[#F2EDE0] border-b border-[#E3DCCB] py-3 overflow-hidden select-none">
        <div className="flex w-max animate-marquee text-xs font-mono uppercase tracking-[0.2em] text-[#5C574E]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4 shrink-0">
              <span>Robotics Kits</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>FDM &amp; Resin 3D Printing</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>Hands-On Workshops</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>Ready-Made Projects</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>Humanoid R&amp;D</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>Electronic Components</span>
              <span className="text-[#1E3A8A]">·</span>
              <span>Industrial &amp; Home Automation</span>
              <span className="text-[#1E3A8A]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Shop by Category (Warm Ivory Directory + 3D Cards) */}
      <section
        id="shop-by-category"
        className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E3DCCB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1.5">
                  Hardware Directory
                </p>
                <TextReveal
                  as="h2"
                  text="Shop by Category"
                  highlightWord="Category"
                  className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All Products');
                  onNavigate('shop');
                }}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#181715] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-5">
              {CATEGORY_CARDS.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <ScrollReveal
                    key={cat.title}
                    delay={Math.min(idx * 0.04, 0.24)}
                    yOffset={18}
                  >
                    <Card3D intensity={8} className="group h-full">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat.title);
                          onNavigate('shop');
                        }}
                        className="relative w-full h-full min-h-[186px] rounded-xl overflow-hidden border border-[#E3DCCB] bg-white p-4 text-left flex flex-col justify-between group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.12)] transition-all"
                      >
                        {cat.image ? (
                          <div className="h-24 w-full rounded-lg overflow-hidden mb-3 border border-[#EBE4D3] bg-[#F5F0E4]">
                            <ResilientImage
                              src={cat.image}
                              alt={cat.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div className="h-24 w-full rounded-lg mb-3 border border-[#EBE4D3] bg-[#F5F0E4] flex items-center justify-center">
                            <Icon className="w-8 h-8 text-[#1E3A8A] group-hover:scale-110 transition-transform" />
                          </div>
                        )}

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm sm:text-base font-bold text-[#181715] group-hover:text-[#1E3A8A] transition-colors truncate">
                              {cat.title}
                            </h3>
                            <ArrowRight className="w-3.5 h-3.5 text-[#6B655B] group-hover:text-[#1E3A8A] group-hover:translate-x-0.5 transition-all shrink-0" />
                          </div>
                          <p className="mt-0.5 text-xs text-[#5C574E] truncate">
                            {cat.tagline}
                          </p>
                        </div>
                      </button>
                    </Card3D>
                  </ScrollReveal>
                );
              })}

              {/* 8th Balanced Directory Tile */}
              <ScrollReveal delay={0.26} yOffset={18}>
                <Card3D intensity={8} className="group h-full">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('All Products');
                      onNavigate('shop');
                    }}
                    className="relative w-full h-full min-h-[186px] rounded-xl overflow-hidden border border-[#181715] bg-[#181715] text-[#FAF7F0] p-5 text-left flex flex-col justify-between group-hover:bg-[#1E3A8A] group-hover:border-[#1E3A8A] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <Layers className="w-7 h-7 text-[#FDE68A]" />
                      <span className="font-mono text-xs text-[#D6CFC0]">
                        {SHOP_PRODUCTS.length} SKUs
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white">
                          All Components
                        </h3>
                        <ArrowRight className="w-4 h-4 text-[#FDE68A] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <p className="mt-1 text-xs text-[#D6CFC0]">
                        Explore complete Ombotics catalog
                      </p>
                    </div>
                  </button>
                </Card3D>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. What We Do — Our Services (Warm Linen Band + 3D Cards) */}
      <section
        id="services"
        className="py-16 lg:py-20 bg-[#F2EDE0] border-b border-[#E3DCCB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1.5">
                  What We Do
                </p>
                <TextReveal
                  as="h2"
                  text="Our Services"
                  highlightWord="Services"
                  className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#181715] inline-flex items-center gap-1 transition-colors"
              >
                <span>Browse Components Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {OMBOTICS_SERVICES.map((svc, idx) => {
                const Icon = getServiceIcon(svc.icon);
                const spanWide = svc.id === 'automation-solutions';
                return (
                  <ScrollReveal
                    key={svc.id}
                    delay={Math.min(idx * 0.04, 0.24)}
                    yOffset={20}
                    className={spanWide ? 'md:col-span-2 lg:col-span-3' : ''}
                  >
                    <Card3D intensity={7} className="group h-full">
                      <article className="h-full bg-white border border-[#E3DCCB] rounded-xl p-6 flex flex-col justify-between group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.1)] transition-all">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-[#F5F0E4] border border-[#E3DCCB] text-[#1E3A8A] flex items-center justify-center">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-mono text-xs text-[#6B655B]">
                              SVC-{svc.index}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-bold text-[#181715] group-hover:text-[#1E3A8A] transition-colors">
                            {svc.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#5C574E] leading-relaxed max-w-2xl">
                            {svc.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#EFE9DA] flex items-center justify-between gap-4">
                          <span className="text-xs font-mono text-[#6B655B] uppercase">
                            {svc.tags.join(' · ')}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleInquireService(svc.title)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:text-[#181715] whitespace-nowrap transition-colors"
                          >
                            <span>Inquire</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    </Card3D>
                  </ScrollReveal>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Featured Kits & Projects */}
      <section className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1.5">
                  Components &amp; DIY Hardware
                </p>
                <TextReveal
                  as="h2"
                  text="Featured Kits & Projects"
                  highlightWord="Projects"
                  className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All Products');
                  onNavigate('shop');
                }}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#181715] inline-flex items-center gap-1 transition-colors"
              >
                <span>Open Components Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => {
                const defaultVariant = product.variants?.[0]?.label;
                const cartKey = defaultVariant
                  ? `${product.id}::${defaultVariant}`
                  : product.id;
                return (
                  <ScrollReveal
                    key={product.id}
                    delay={index * 0.05}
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
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Learn & Build — Robotics & 3D Printing Workshops */}
      <section
        id="workshops"
        className="py-16 lg:py-20 bg-[#F2EDE0] border-b border-[#E3DCCB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
                  Learn &amp; Build
                </p>
                <TextReveal
                  as="h2"
                  text="Robotics & 3D Printing Workshops"
                  highlightWord="Workshops"
                  className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
                />
                <p className="mt-3 text-sm sm:text-base text-[#5C574E] leading-relaxed">
                  Expert-led, hands-on workshops for schools, colleges, and corporate
                  teams. From basic electronics to building a fully functional robot.
                </p>

                <div className="mt-6 divide-y divide-[#DFD7C4] border-y border-[#DFD7C4]">
                  {WORKSHOP_PROGRAMS.map((program) => (
                    <div key={program.id} className="py-4 flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-[#1E3A8A] mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-display text-base font-bold text-[#181715]">
                          {program.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#5C574E]">
                          {program.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() => handleInquireService('Workshops')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                  >
                    <span>Book a Workshop</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => onNavigate('labs')}
                    className="px-5 py-3 text-sm font-semibold text-[#181715] bg-white hover:bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg transition-colors"
                  >
                    View Workshop Tracks
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Card3D intensity={6} className="group h-full">
                  <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-[#D5CCB8] bg-white shadow-sm">
                    <ParallaxFrame offset={20} className="w-full h-full">
                      <ResilientImage
                        src={IMAGES.workshopLab}
                        alt="Robot arm workshop with students led by Ombotics"
                        className="w-full h-full object-cover scale-105"
                      />
                    </ParallaxFrame>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181715]/90 via-[#181715]/55 to-transparent p-5">
                      <p className="text-xs font-mono text-[#FDE68A]">
                        Robot Arm Workshop · 50+ Sessions Conducted
                      </p>
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. The Team — Behind Ombotics */}
      <section
        id="about"
        className="py-16 lg:py-20 bg-[#FAF7F0] border-b border-[#E3DCCB]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
                  The Team
                </p>
                <TextReveal
                  as="h2"
                  text="Behind Ombotics"
                  highlightWord="Ombotics"
                  className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
                />
                <p className="mt-4 text-sm sm:text-base text-[#5C574E] leading-relaxed">
                  Ombotics was born from a passion for engineering and a vision to
                  make robotics and automation accessible to every student, maker,
                  and enterprise in India.
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#5C574E] leading-relaxed">
                  We combine deep technical expertise with a commitment to education —
                  delivering everything from hands-on kits and workshops to industrial
                  automation and humanoid robotics research.
                </p>

                <dl className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#E3DCCB]">
                  {OMBOTICS_SPECS.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-xs text-[#6B655B]">{spec.label}</dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#181715]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {OMBOTICS_TEAM.map((member) => (
                  <Card3D key={member.name} intensity={7} className="group h-full">
                    <article className="h-full bg-white border border-[#E3DCCB] rounded-xl p-6 flex flex-col justify-between group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.1)] transition-all">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 text-[#1E3A8A] font-display font-bold text-sm tracking-wider">
                            {member.initials}
                          </span>
                          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A]">
                            {member.role}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#181715]">
                          {member.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#5C574E] leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </article>
                  </Card3D>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Get In Touch — Contact Us (Forwarded to WhatsApp) */}
      <section id="contact" className="py-16 lg:py-20 bg-[#F2EDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-8">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
                Get In Touch
              </p>
              <TextReveal
                as="h2"
                text="Contact Us"
                highlightWord="Us"
                className="font-display text-2xl sm:text-4xl font-bold text-[#181715]"
              />
              <p className="mt-2 text-sm sm:text-base text-[#5C574E] max-w-2xl">
                Have a project in mind? Want to book a workshop or order components?
                Reach out — we respond fastest on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Contact Channels */}
              <div className="lg:col-span-5 space-y-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${OMBOTICS_INFO.brand}! I would like to connect.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white border border-[#E3DCCB] hover:border-[#1E3A8A]/50 rounded-xl p-5 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 text-[#1E3A8A] flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                          WhatsApp — Fastest Response
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold text-[#181715] tabular-nums">
                          {OMBOTICS_INFO.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6B655B] group-hover:text-[#1E3A8A] transition-colors" />
                  </div>
                </a>

                <a
                  href={`tel:+${OMBOTICS_INFO.phoneRaw}`}
                  className="block bg-white border border-[#E3DCCB] hover:border-[#1E3A8A]/50 rounded-xl p-5 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#F5F0E4] border border-[#E3DCCB] text-[#181715] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#6B655B]">
                          Call Us
                        </p>
                        <p className="mt-0.5 font-mono text-sm font-bold text-[#181715] tabular-nums">
                          {OMBOTICS_INFO.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6B655B] group-hover:text-[#1E3A8A] transition-colors" />
                  </div>
                </a>

                <a
                  href={`mailto:${OMBOTICS_INFO.email}`}
                  className="block bg-white border border-[#E3DCCB] hover:border-[#1E3A8A]/50 rounded-xl p-5 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#F5F0E4] border border-[#E3DCCB] text-[#181715] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#6B655B]">
                          Email Us
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#181715] break-all">
                          {OMBOTICS_INFO.email}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#6B655B] group-hover:text-[#1E3A8A] transition-colors" />
                  </div>
                </a>
              </div>

              {/* WhatsApp-Forwarded Inquiry Form */}
              <div className="lg:col-span-7 bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-8 shadow-sm">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B655B] mb-4">
                  Send Inquiry — Forwarded to WhatsApp
                </p>

                {preparedWhatsAppUrl ? (
                  <div className="p-5 bg-[#FAF7F0] border border-[#1E3A8A]/25 rounded-xl space-y-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-[#181715]">
                        Inquiry Ready for WhatsApp Dispatch
                      </h3>
                      <p className="mt-1 text-xs text-[#5C574E]">
                        Open WhatsApp below to send your pre-filled inquiry directly
                        to {OMBOTICS_INFO.phone}.
                      </p>
                    </div>
                    <pre className="p-3 bg-white border border-[#E3DCCB] rounded-lg text-xs text-[#181715] whitespace-pre-wrap font-sans">
                      {preparedSummary}
                    </pre>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                      >
                        <span>Open WhatsApp &amp; Send</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#181715] bg-white border border-[#D5CCB8] hover:bg-[#FAF7F0] rounded-lg transition-colors"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copied ? 'Copied' : 'Copy Message'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreparedWhatsAppUrl('')}
                        className="text-xs font-semibold text-[#1E3A8A] hover:text-[#181715] ml-auto"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-4">
                    {formError && (
                      <p
                        role="alert"
                        className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="home-name"
                          className="block text-xs font-semibold text-[#181715] mb-1"
                        >
                          Name *
                        </label>
                        <input
                          id="home-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="home-phone"
                          className="block text-xs font-semibold text-[#181715] mb-1"
                        >
                          Phone *
                        </label>
                        <input
                          id="home-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="home-email"
                          className="block text-xs font-semibold text-[#181715] mb-1"
                        >
                          Email
                        </label>
                        <input
                          id="home-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="home-service"
                          className="block text-xs font-semibold text-[#181715] mb-1"
                        >
                          Service *
                        </label>
                        <select
                          id="home-service"
                          value={service}
                          onChange={(e) => {
                            setService(e.target.value);
                            onSelectService(e.target.value);
                          }}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                        >
                          <option value="">Select a service</option>
                          {OMBOTICS_SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-message"
                        className="block text-xs font-semibold text-[#181715] mb-1"
                      >
                        Message *
                      </label>
                      <textarea
                        id="home-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your project..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </form>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
