import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Rocket,
  ShieldCheck,
  Terminal,
  Video,
} from 'lucide-react';
import {
  ALLOWED_DEMO_SLUGS,
  DEMOS_DATA,
  PACK_LABEL_MAP,
  type PackLabel,
  type PackTier,
} from '../data/demos';
import { BOOKING_DAYS, BOOKING_SLOTS } from '../data/pricing';
import {
  isSupabaseConfigured,
  submitCallBooking,
  submitProjectBrief,
} from '../lib/leadsService';
import { resolveSafeCalUrl } from '../lib/security';
import { usePageMeta } from '../lib/usePageMeta';

function resolveInitialPack(param: string | null): PackLabel {
  if (!param) return 'Growth ($1,299)';
  const normalized = param.charAt(0).toUpperCase() + param.slice(1).toLowerCase();
  if (normalized in PACK_LABEL_MAP) {
    return PACK_LABEL_MAP[normalized as PackTier];
  }
  return 'Growth ($1,299)';
}

function resolveInitialDemo(param: string | null): string {
  if (!param) return '';
  if (ALLOWED_DEMO_SLUGS.includes(param)) return param;
  const byTitle = DEMOS_DATA.find((d) => d.title.toLowerCase() === param.toLowerCase());
  return byTitle ? byTitle.slug : '';
}

export default function ContactPage() {
  usePageMeta({
    title: 'Book a Free Google Meet Call — initpy.studio',
    description:
      'Schedule a free 15-minute Google Meet discovery call or send your project brief. Karan replies personally within 12 hours.',
  });

  const [searchParams] = useSearchParams();

  const calEmbedUrl = useMemo(
    () => resolveSafeCalUrl(import.meta.env.VITE_CAL_LINK),
    []
  );
  const supabaseLive = isSupabaseConfigured();

  // Anti-bot form mount timestamps
  const briefMountedAtRef = useRef<number>(Date.now());
  const bookingMountedAtRef = useRef<number>(Date.now());

  // Offline Google Meet slot state
  const [selectedDay, setSelectedDay] = useState<(typeof BOOKING_DAYS)[number]>(BOOKING_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState<(typeof BOOKING_SLOTS)[number]>(BOOKING_SLOTS[1]);
  const [bookingHoneypot, setBookingHoneypot] = useState('');
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [callBooked, setCallBooked] = useState(false);

  // Project Brief state
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    pack: PackLabel;
    seoAddon: boolean;
    referenceDemo: string;
    notes: string;
  }>(() => ({
    name: '',
    email: '',
    pack: resolveInitialPack(searchParams.get('pack')),
    seoAddon: searchParams.get('seo') === '1',
    referenceDemo: resolveInitialDemo(searchParams.get('demo')),
    notes: '',
  }));

  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync query param pre-fills if user navigates with new query params
  useEffect(() => {
    const packParam = searchParams.get('pack');
    const demoParam = searchParams.get('demo');
    const seoParam = searchParams.get('seo');

    if (packParam || demoParam || seoParam) {
      setFormData((prev) => ({
        ...prev,
        pack: packParam ? resolveInitialPack(packParam) : prev.pack,
        referenceDemo: demoParam ? resolveInitialDemo(demoParam) : prev.referenceDemo,
        seoAddon: seoParam === '1' ? true : prev.seoAddon,
      }));
      setFormSubmitted(false);
    }
  }, [searchParams]);

  const handleBookSlot = async () => {
    setBookingError(null);
    setBookingSubmitting(true);

    const result = await submitCallBooking(
      {
        day: selectedDay,
        slot: selectedSlot,
        name: formData.name,
        email: formData.email,
        pack: formData.pack,
      },
      {
        honeypot: bookingHoneypot,
        formMountedAt: bookingMountedAtRef.current,
      }
    );

    setBookingSubmitting(false);

    if (!result.ok) {
      setBookingError(result.error || 'Could not reserve slot. Please try again.');
      return;
    }

    setCallBooked(true);
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    const result = await submitProjectBrief(formData, {
      honeypot,
      formMountedAt: briefMountedAtRef.current,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(result.error || 'Please review your details and try again.');
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      return;
    }

    setFormSubmitted(true);
  };

  return (
    <section className="pt-32 pb-24 px-6 sm:px-10 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD000]/15 border border-[#FFD000]/30 font-mono text-[11px] uppercase tracking-wider text-[#FFD000] mb-4">
          <Video className="w-3.5 h-3.5" />
          100% Free • 15-Min Google Meet
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Book a Free Call to discuss your website.
        </h1>
        <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          Pick a Google Meet time slot on the left or send your project brief on the right. We’ll walk through your goals, recommend the right pack, and map out your 7-day launch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Cal.com Live Embed OR Interactive Offline Google Meet Scheduler */}
        <div className="lg:col-span-5 rounded-3xl bg-[#161A26] border border-white/12 p-6 sm:p-7 shadow-xl">
          <div className="flex items-center justify-between pb-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#133487]/60 border border-sky-400/30 flex items-center justify-center text-[#FFD000]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-white">Free Website Discovery Call</div>
                <div className="font-mono text-[11px] text-slate-400">
                  15 min • Google Meet • $0
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-slate-300">
              {calEmbedUrl ? 'Cal.com Live' : 'Google Meet • Free'}
            </span>
          </div>

          {calEmbedUrl ? (
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#12151E]">
                <iframe
                  src={calEmbedUrl}
                  title="Schedule a 15-minute Google Meet with Karan via Cal.com"
                  className="w-full h-[470px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Powered by Cal.com</span>
                <a
                  href={calEmbedUrl.replace('?embed=true&theme=dark', '')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFD000] hover:underline"
                >
                  Open in new tab
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ) : callBooked ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">
                Google Meet Reserved!
              </h3>
              <p className="text-sm text-slate-300">
                We’ve held <span className="text-[#FFD000] font-semibold">{selectedDay}</span> at{' '}
                <span className="text-[#FFD000] font-semibold">{selectedSlot}</span>. Your calendar invite &amp; Google Meet link are ready.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setCallBooked(false);
                    bookingMountedAtRef.current = Date.now();
                  }}
                  className="mt-2 text-xs font-mono text-slate-400 hover:text-white underline"
                >
                  Pick a different slot
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {/* Hidden honeypot for booking widget */}
              <input
                type="text"
                name="company_website_slot"
                value={bookingHoneypot}
                onChange={(e) => setBookingHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only absolute -left-[9999px] opacity-0 pointer-events-none"
              />

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  1. Select Day
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BOOKING_DAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                        selectedDay === day
                          ? 'bg-[#FFD000] text-[#12151E] border-[#FFD000]'
                          : 'bg-[#12151E] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  2. Select Time (Google Meet)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BOOKING_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-mono border transition ${
                        selectedSlot === slot
                          ? 'bg-[#133487] text-white border-sky-400/60'
                          : 'bg-[#12151E] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {bookingError && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{bookingError}</span>
                </div>
              )}

              <button
                type="button"
                disabled={bookingSubmitting}
                onClick={handleBookSlot}
                className="w-full py-3.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm hover:brightness-105 disabled:opacity-60 transition shadow-[0_0_24px_rgba(255,208,0,0.28)] flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4" />
                {bookingSubmitting ? 'Reserving Slot...' : 'Confirm Free Google Meet'}
              </button>
            </div>
          )}
        </div>

        {/* Right: Hardened Project Brief Form -> /api/contact */}
        <div className="lg:col-span-7 rounded-3xl bg-[#161A26] border border-white/12 p-6 sm:p-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display font-bold text-xl text-white">
                Or Send Your Project Brief
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Karan replies personally within 12 hours.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-slate-400">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                {supabaseLive ? 'Supabase + Email' : 'Direct Inbox'}
              </span>
              <Terminal className="w-5 h-5 text-[#FFD000]" />
            </div>
          </div>

          {formSubmitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FFD000]/15 border border-[#FFD000]/35 text-[#FFD000] flex items-center justify-center mx-auto">
                <Rocket className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                Brief Received!
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Thanks, <span className="text-white font-semibold">{formData.name || 'there'}</span>. We’ve logged your interest in{' '}
                <span className="text-[#FFD000] font-semibold">{formData.pack}</span>
                {formData.seoAddon ? ' + Monthly SEO & Site Care ($199/mo)' : ''} and sent your brief straight to Karan’s inbox.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    briefMountedAtRef.current = Date.now();
                  }}
                  className="mt-3 px-5 py-2 rounded-full bg-white/10 text-xs text-white hover:bg-white/15 transition"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              {/* Hidden Anti-Bot Honeypot */}
              <div aria-hidden="true" className="sr-only absolute -left-[9999px] opacity-0 pointer-events-none">
                <label htmlFor="websiteUrl">Website URL</label>
                <input
                  id="websiteUrl"
                  name="websiteUrl"
                  type="text"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {formError && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 px-4 py-3 text-xs sm:text-sm text-rose-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    maxLength={80}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl bg-[#12151E] border border-white/12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD000]"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Business Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    maxLength={120}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#12151E] border border-white/12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD000]"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-pack" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Package Interest
                  </label>
                  <select
                    id="lead-pack"
                    value={formData.pack}
                    onChange={(e) => setFormData({ ...formData, pack: e.target.value as PackLabel })}
                    className="w-full px-4 py-3 rounded-xl bg-[#12151E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#FFD000]"
                  >
                    <option value="Basic ($699)">Basic ($699) — Single Page</option>
                    <option value="Growth ($1,299)">Growth ($1,299) — Multi-Page + GSAP</option>
                    <option value="Pro ($1,999)">Pro ($1,999) — Flagship 3D &amp; CMS</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="lead-demo" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Favorite Demo (Optional)
                  </label>
                  <select
                    id="lead-demo"
                    value={formData.referenceDemo}
                    onChange={(e) =>
                      setFormData({ ...formData, referenceDemo: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#12151E] border border-white/12 text-sm text-white focus:outline-none focus:border-[#FFD000]"
                  >
                    <option value="">None / Custom Direction</option>
                    {DEMOS_DATA.map((demo) => (
                      <option key={demo.slug} value={demo.slug}>
                        {demo.title} — {demo.pack} ({demo.packPrice})
                      </option>
                    ))}
                  </select>
                  {fieldErrors.referenceDemo && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.referenceDemo}</p>
                  )}
                </div>
              </div>

              {/* Optional $199/mo SEO Add-On Toggle */}
              <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#12151E] border border-white/10 hover:border-[#FFD000]/40 cursor-pointer transition">
                <input
                  type="checkbox"
                  checked={formData.seoAddon}
                  onChange={(e) => setFormData({ ...formData, seoAddon: e.target.checked })}
                  className="mt-1 accent-[#FFD000] w-4 h-4"
                />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Include Monthly SEO &amp; Site Care{' '}
                    <span className="text-[#FFD000] font-mono">(+$199/mo)</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Optional ongoing Search Console checks, 2 SEO updates/mo &amp; priority minor edits. Cancel anytime.
                  </div>
                </div>
              </label>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="lead-notes" className="block text-xs font-medium text-slate-300">
                    Tell us about your business &amp; timeline
                  </label>
                  <span className="font-mono text-[10px] text-slate-500">
                    {formData.notes.length}/1500
                  </span>
                </div>
                <textarea
                  id="lead-notes"
                  rows={3}
                  maxLength={1500}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="What does your business sell, and what do you want your new website to achieve?"
                  className="w-full px-4 py-3 rounded-xl bg-[#12151E] border border-white/12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD000]"
                />
                {fieldErrors.notes && (
                  <p className="mt-1 text-xs text-rose-300">{fieldErrors.notes}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm hover:brightness-105 disabled:opacity-60 transition shadow-[0_0_24px_rgba(255,208,0,0.28)] flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Sending Brief...' : 'Send Project Brief'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
