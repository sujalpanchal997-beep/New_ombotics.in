import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  IMAGES,
  OMBOTICS_INFO,
  OMBOTICS_SERVICES,
  OMBOTICS_SPECS,
  OMBOTICS_TEAM,
  buildWhatsAppUrl,
  type PageRoute,
} from '../data/nexobotData';
import { ResilientImage } from './ResilientImage';
import { Card3D } from './motion/Card3D';
import { MagneticButton, ScrollReveal, TextReveal } from './motion/ScrollEffects';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#181715]">
      <section className="bg-[#F2EDE0] border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#6B655B] mb-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#181715]"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E3A8A] font-semibold">About Ombotics</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
                The Team
              </p>
              <TextReveal
                as="h1"
                text="Behind Ombotics"
                highlightWord="Ombotics"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181715]"
              />
              <p className="mt-4 text-base text-[#5C574E] leading-relaxed">
                Ombotics was born from a passion for engineering and a vision to make
                robotics and automation accessible to every student, maker, and
                enterprise in India.
              </p>
              <p className="mt-3 text-base text-[#5C574E] leading-relaxed">
                We combine deep technical expertise with a commitment to education —
                delivering everything from hands-on kits and workshops to industrial
                automation and humanoid robotics research.
              </p>

              <dl className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#DFD7C4]">
                {OMBOTICS_SPECS.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-[#6B655B]">{spec.label}</dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#181715]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() => onNavigate('shop')}
                  className="px-6 py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                >
                  Shop Now
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onNavigate('labs')}
                  className="px-5 py-3 text-sm font-semibold text-[#181715] bg-white hover:bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg transition-colors"
                >
                  Explore Workshops
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Card3D intensity={6} className="group">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D5CCB8] bg-white shadow-sm">
                  <ResilientImage
                    src={IMAGES.printing3d}
                    alt="Ombotics 3D printing, custom prototyping, and robotics hardware studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Card3D>
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-[#181715] mb-6">
              Leadership &amp; Founding Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {OMBOTICS_TEAM.map((member) => (
                <Card3D key={member.name} intensity={7} className="group">
                  <article className="h-full bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-7 group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.1)] transition-all">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 text-[#1E3A8A] font-display font-bold text-sm tracking-wider">
                        {member.initials}
                      </span>
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A]">
                        {member.role}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#181715]">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C574E] leading-relaxed">
                      {member.bio}
                    </p>
                  </article>
                </Card3D>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

interface ContactPageProps {
  selectedService?: string;
  onSelectService?: (serviceTitle: string) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function ContactPage({
  selectedService = '',
  onSelectService,
  onNavigate,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim() || cleanPhone.length < 10 || !service.trim() || !message.trim()) {
      setError('Please enter your Name, 10-digit Phone, Service, and Message.');
      return;
    }
    setError('');
    const formatted = [
      `Hello ${OMBOTICS_INFO.brand}! New inquiry:`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Service: ${service}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSummaryText(formatted);
    setWhatsAppUrl(buildWhatsAppUrl(formatted));
  };

  const handleCopy = async () => {
    if (!summaryText || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  return (
    <div className="bg-[#FAF7F0] min-h-screen text-[#181715]">
      <section className="bg-[#F2EDE0] border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#6B655B] mb-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#181715]"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1E3A8A] font-semibold">Contact</span>
          </nav>

          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1.5">
            Get In Touch
          </p>
          <TextReveal
            as="h1"
            text="Contact Us"
            highlightWord="Us"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181715]"
          />
          <p className="mt-2 text-base text-[#5C574E] max-w-2xl">
            Have a project in mind? Want to book a workshop or order components? Reach
            out — we respond fastest on WhatsApp.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Channels */}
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
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                      WhatsApp — Fastest Response
                    </h2>
                    <p className="mt-1 font-mono text-sm font-bold text-[#181715] tabular-nums">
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
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B655B]">
                      Call Us
                    </h2>
                    <p className="mt-1 font-mono text-sm font-bold text-[#181715] tabular-nums">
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
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6B655B]">
                      Email Us
                    </h2>
                    <p className="mt-1 text-sm font-bold text-[#181715] break-all">
                      {OMBOTICS_INFO.email}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6B655B] group-hover:text-[#1E3A8A] transition-colors" />
              </div>
            </a>
          </div>

          {/* WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B655B] mb-5">
              Send Inquiry — Forwarded to WhatsApp
            </h2>

            {whatsAppUrl ? (
              <div className="p-5 bg-[#FAF7F0] border border-[#1E3A8A]/25 rounded-lg space-y-4">
                <div>
                  <p className="text-sm font-bold text-[#181715]">
                    Inquiry Ready for WhatsApp ({OMBOTICS_INFO.phone})
                  </p>
                  <p className="text-xs text-[#5C574E] mt-1">
                    Click below to open WhatsApp with your message pre-filled.
                  </p>
                </div>
                <pre className="p-3 bg-white border border-[#E3DCCB] rounded-lg text-xs text-[#181715] whitespace-pre-wrap font-sans">
                  {summaryText}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                  >
                    <span>Open WhatsApp &amp; Send</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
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
                    onClick={() => setWhatsAppUrl('')}
                    className="text-xs font-semibold text-[#1E3A8A] hover:text-[#181715] ml-auto"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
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
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Service *
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        onSelectService?.(e.target.value);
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
                    htmlFor="contact-msg"
                    className="block text-xs font-semibold text-[#181715] mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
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
      </div>
    </div>
  );
}
