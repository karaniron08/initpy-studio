import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { MOTION_BREAKDOWN, PRICING_FAQS, PRICING_TIERS } from '../data/pricing';
import type { PackTier } from '../data/demos';
import { usePageMeta } from '../lib/usePageMeta';

export default function PricingPage() {
  usePageMeta({
    title: 'Pricing, Motion Breakdown & FAQs — initpy.studio',
    description:
      'Transparent one-time website pricing: Basic ($699), Growth ($1,299), and Pro ($1,999). 50/50 Wise payment milestones and 1 Year Free Hosting.',
  });

  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleSelectPlan = (pack: PackTier, includeSeo = false) => {
    const params = new URLSearchParams({ pack });
    if (includeSeo) params.set('seo', '1');
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <section className="pt-32 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
          // Transparent Pricing
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2 tracking-tight">
          One-time build. 1 Year Free Hosting.
        </h1>
        <p className="text-slate-400 mt-4 text-base sm:text-lg">
          No hidden retainers. Pick the tier that matches your pages and motion level, inspect our live demos, and launch in 7 days.
        </p>
      </div>

      {/* 3 Cumulative Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 items-stretch">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.name}
            className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition ${
              tier.popular
                ? 'bg-gradient-to-b from-[#133487]/55 via-[#161A26] to-[#161A26] border-2 border-[#FFD000] shadow-[0_0_50px_rgba(255,208,0,0.14)]'
                : 'bg-[#161A26] border border-white/12'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#FFD000] text-[#12151E] font-mono text-[11px] font-bold uppercase tracking-wider shadow-lg">
                Most Popular
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-2xl text-white">{tier.name}</h2>
                <span className="font-mono text-[11px] text-slate-400">One-time</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 min-h-[40px]">
                {tier.tagline}
              </p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display font-bold text-4xl sm:text-5xl text-white">
                  {tier.price}
                </span>
                <span className="font-mono text-xs text-emerald-400">+ 1 Yr Free Hosting</span>
              </div>

              {/* Motion Level Badge */}
              <div className="mt-5 rounded-2xl bg-[#12151E]/90 border border-white/10 p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD000]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{tier.motionBadge}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {tier.motionDesc}
                </p>
              </div>

              {/* Cumulative Prefix */}
              {tier.prefixLabel && (
                <div className="mt-5 font-mono text-xs font-semibold text-[#FFD000] uppercase tracking-wider">
                  {tier.prefixLabel}
                </div>
              )}

              {/* Feature List */}
              <ul className="mt-4 space-y-3">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-[#FFD000] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => handleSelectPlan(tier.name)}
                className={`w-full py-3.5 rounded-full font-semibold text-sm transition flex items-center justify-center gap-2 ${
                  tier.popular
                    ? 'bg-[#FFD000] text-[#12151E] hover:brightness-105 shadow-[0_0_24px_rgba(255,208,0,0.3)]'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                }`}
              >
                Start with {tier.name}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate(`/demos?pack=${encodeURIComponent(tier.name)}`)}
                className="w-full py-2.5 rounded-full text-xs font-mono text-slate-300 hover:text-[#FFD000] transition"
              >
                View {tier.demoCount} {tier.name} Demos →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 50/50 Payment Milestones & Wise Trust Bar */}
      <div className="rounded-3xl bg-[#161A26]/95 border border-white/12 p-6 sm:p-7 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFD000]/15 border border-[#FFD000]/30 flex items-center justify-center text-[#FFD000] shrink-0">
              <span className="font-mono text-xs font-bold">50%</span>
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                50% Deposit to Start
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Locks in your dedicated 7-day build sprint and kickoff call.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                50% on Final Approval
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Paid only after you review the finished site—right before launch.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                Secure Wise Payments
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Local USD, EUR &amp; GBP bank transfer (ACH/SEPA) or card via Wise.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Monthly SEO & Site Care Add-On Card */}
      <div className="rounded-3xl bg-gradient-to-r from-[#161A26] via-[#133487]/30 to-[#161A26] border border-[#FFD000]/30 p-7 sm:p-8 mb-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD000]/15 border border-[#FFD000]/30 font-mono text-[10px] uppercase tracking-wider text-[#FFD000]">
            <Search className="w-3 h-3" />
            Optional Ongoing Add-On • Cancel Anytime
          </div>
          <h3 className="font-display text-2xl font-bold text-white">
            Monthly SEO &amp; Site Care — <span className="text-[#FFD000]">$199/mo</span>
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every plan includes 1-time SEO setup at launch. Add monthly care for continuous Search Console monitoring, 2 SEO page/blog updates per month, meta &amp; conversion tweaks, and priority minor edits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSelectPlan('Growth', true)}
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm hover:brightness-105 transition shadow-[0_0_24px_rgba(255,208,0,0.28)]"
        >
          Add to My Project
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Motion Breakdown Comparison Strip */}
      <div className="rounded-3xl bg-[#161A26] border border-white/10 p-6 sm:p-8 mb-16">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFD000] mb-5">
          <Layers className="w-4 h-4" />
          <span>Motion &amp; Animation Breakdown</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MOTION_BREAKDOWN.map((m) => (
            <div key={m.tier} className="rounded-2xl bg-[#12151E] border border-white/10 p-5">
              <div className="font-mono text-[11px] text-[#FFD000] mb-1">{m.tier}</div>
              <div className="font-display font-bold text-base text-white">{m.title}</div>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
            // Frequently Asked Questions
          </span>
          <h2 className="font-display text-3xl font-bold text-white mt-2">
            Straight answers, zero agency fluff.
          </h2>
        </div>

        <div className="space-y-3">
          {PRICING_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-[#161A26] border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition"
                >
                  <span className="font-display font-semibold text-sm sm:text-base text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#FFD000] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
