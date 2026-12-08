import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronRight, Copy } from 'lucide-react';
import {
  IMAGES,
  LAB_PACKAGES,
  OMBOTICS_INFO,
  WORKSHOP_PROGRAMS,
  buildWhatsAppUrl,
  type PageRoute,
} from '../data/nexobotData';
import { ResilientImage } from './ResilientImage';
import { Card3D } from './motion/Card3D';
import {
  MagneticButton,
  ParallaxFrame,
  ScrollReveal,
  TextReveal,
} from './motion/ScrollEffects';

interface LabsWorkshopsPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function LabsWorkshopsPage({ onNavigate }: LabsWorkshopsPageProps) {
  const [institution, setInstitution] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [programType, setProgramType] = useState('School & College Programs');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!institution.trim() || !contactPerson.trim() || cleanPhone.length < 10) {
      setError(
        'Please complete Organization Name, Coordinator Name, and a 10-digit Phone Number.'
      );
      return;
    }
    setError('');
    const formatted = [
      `Hello ${OMBOTICS_INFO.brand}! Workshop booking inquiry:`,
      `Organization: ${institution.trim()}`,
      `Contact Person: ${contactPerson.trim()}`,
      `Phone: ${phone.trim()}`,
      `Program Track: ${programType}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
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
      {/* Header Banner */}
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
            <span className="text-[#1E3A8A] font-semibold">Workshops</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
                Learn &amp; Build · 50+ Sessions Conducted
              </p>
              <TextReveal
                as="h1"
                text="Robotics & 3D Printing Workshops"
                highlightWord="Workshops"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#181715]"
              />
              <p className="mt-4 text-base text-[#5C574E] leading-relaxed">
                Expert-led, hands-on workshops for schools, colleges, and corporate
                teams. From basic electronics to building a fully functional robot —
                with 1000+ students trained pan-India.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() => {
                    document
                      .getElementById('workshop-booking-form')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                >
                  <span>Book a Workshop</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="px-5 py-3 text-sm font-semibold text-[#181715] bg-white hover:bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg transition-colors"
                >
                  Browse DIY Kits
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Card3D intensity={5} className="group">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#D5CCB8] bg-white shadow-sm">
                  <ParallaxFrame offset={18} className="w-full h-full">
                    <ResilientImage
                      src={IMAGES.workshopLab}
                      alt="Hands-on robotics and 3D printing workshop led by Ombotics"
                      className="w-full h-full object-cover scale-105"
                    />
                  </ParallaxFrame>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181715]/90 via-[#181715]/55 to-transparent p-4">
                    <p className="text-xs font-mono text-[#FDE68A]">
                      Robot Arm Workshop · 50+ Sessions Conducted
                    </p>
                  </div>
                </div>
              </Card3D>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Packages */}
      <section className="py-14 lg:py-20 border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181715] mb-8">
              Workshop Programs &amp; Training Tracks
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {LAB_PACKAGES.map((pkg) => (
                <Card3D key={pkg.id} intensity={7} className="group">
                  <article className="h-full bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-7 flex flex-col justify-between group-hover:border-[#1E3A8A]/50 group-hover:shadow-[0_18px_40px_-14px_rgba(24,23,21,0.1)] transition-all">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#6B655B] mb-4">
                        <span className="font-mono font-semibold text-[#1E3A8A]">
                          {pkg.code}
                        </span>
                        <span>{pkg.audience}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#181715]">
                        {pkg.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#5C574E] leading-relaxed">
                        {pkg.description}
                      </p>
                      <ul className="mt-5 space-y-2.5 text-sm text-[#5C574E]">
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setProgramType(pkg.title);
                        document
                          .getElementById('workshop-booking-form')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-6 w-full py-2.5 text-xs font-semibold text-[#FAF7F0] bg-[#181715] hover:bg-[#1E3A8A] rounded-lg transition-colors"
                    >
                      Book {pkg.title}
                    </button>
                  </article>
                </Card3D>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Curriculum Breakdown */}
      <section className="py-14 lg:py-20 bg-[#F2EDE0] border-b border-[#E3DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1E3A8A] mb-2">
              Hands-On Curriculum
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181715]">
              From Basic Electronics to Functional Robots
            </h2>
            <div className="mt-6 divide-y divide-[#DFD7C4] border-y border-[#DFD7C4]">
              {WORKSHOP_PROGRAMS.map((w) => (
                <div key={w.id} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#181715]">
                      {w.title}
                    </h3>
                    <span className="text-xs text-[#1E3A8A] font-semibold">
                      {w.format}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#5C574E]">{w.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card3D intensity={5} className="group">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D5CCB8] bg-white shadow-sm">
                <ResilientImage
                  src={IMAGES.stemLabBanner}
                  alt="Students collaborating in Ombotics robotics classroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </Card3D>
          </div>
        </div>
      </section>

      {/* Workshop Booking Form */}
      <section id="workshop-booking-form" className="py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E3DCCB] rounded-xl p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-[#181715]">
              Book a Robotics or 3D Printing Workshop
            </h2>
            <p className="mt-1 text-sm text-[#5C574E]">
              Forwarded directly to our WhatsApp desk ({OMBOTICS_INFO.phone}) or
              email {OMBOTICS_INFO.email}.
            </p>

            {whatsAppUrl ? (
              <div className="mt-6 p-5 bg-[#FAF7F0] border border-[#1E3A8A]/25 rounded-lg space-y-4">
                <p className="text-sm font-bold text-[#181715]">
                  Workshop inquiry prepared for {institution}
                </p>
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
                    <span>Send via WhatsApp</span>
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
                    <span>{copied ? 'Copied' : 'Copy Details'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWhatsAppUrl('')}
                    className="text-xs font-semibold text-[#1E3A8A] hover:text-[#181715] ml-auto"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
                      htmlFor="inst-name"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      School / College / Organization *
                    </label>
                    <input
                      id="inst-name"
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="Organization name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inst-person"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Coordinator / Organizer Name *
                    </label>
                    <input
                      id="inst-person"
                      type="text"
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inst-phone"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="inst-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] placeholder:text-[#8E8779] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inst-program"
                      className="block text-xs font-semibold text-[#181715] mb-1"
                    >
                      Workshop Track
                    </label>
                    <select
                      id="inst-program"
                      value={programType}
                      onChange={(e) => setProgramType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#D5CCB8] rounded-lg text-[#181715] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                    >
                      {LAB_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inst-notes"
                    className="block text-xs font-semibold text-[#181715] mb-1"
                  >
                    Participant Count &amp; Preferred Dates
                  </label>
                  <textarea
                    id="inst-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share batch size, city, and preferred schedule..."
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
      </section>
    </div>
  );
}
