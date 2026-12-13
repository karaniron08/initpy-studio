import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Globe, Sparkles, Video } from 'lucide-react';
import { FOUNDER_PILLARS, STUDIO_TIMELINE } from '../data/studio';
import { usePageMeta } from '../lib/usePageMeta';

const TECH_STACK = [
  {
    icon: Cpu,
    title: 'React + Vite + Tailwind',
    desc: 'Lean, modular frontends with instant page transitions and zero bloated WordPress plugins.',
  },
  {
    icon: Sparkles,
    title: '60fps GSAP Motion',
    desc: 'Hardware-accelerated scroll reveals and smooth micro-interactions tuned for both desktop and mobile.',
  },
  {
    icon: Globe,
    title: 'Cloudflare Edge + Supabase',
    desc: 'Sub-second global delivery with 1 Year Free Hosting, free SSL, and secure lead storage.',
  },
];

export default function StudioPage() {
  usePageMeta({
    title: 'Studio, Founder & 7-Day Sprint — initpy.studio',
    description:
      'Meet Karan, founder of initpy.studio, and see how our 7-day engineering sprint ships 60fps bespoke websites with zero agency bloat.',
  });

  return (
    <section className="pt-32 pb-24 px-6 sm:px-10 max-w-7xl mx-auto space-y-16">
      {/* Intro Header */}
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
          // The Studio &amp; Process
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2 tracking-tight">
          Clean engineering. Zero agency bloat.
        </h1>
        <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          Traditional agencies charge $5,000+ and take 8 weeks to hand you a sluggish template. We write clean, 60fps production code and launch your site in 7 days.
        </p>
      </div>

      {/* Meet the Founder (About Karan) */}
      <div className="rounded-3xl bg-[#161A26]/95 border border-white/12 p-7 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Founder Monogram / Identity Card */}
        <div
          className="lg:col-span-4 rounded-2xl p-6 border border-white/20 flex flex-col justify-between min-h-[260px] shadow-xl"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, #1E48B8 0%, #133487 55%, #0B1F54 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="w-14 h-14 rounded-2xl bg-[#12151E]/90 border border-[#FFD000]/40 flex items-center justify-center shadow-[0_0_24px_rgba(255,208,0,0.2)]">
              <span className="font-display font-bold text-2xl text-[#FFD000]">K</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-black/30 border border-white/20 font-mono text-[10px] text-blue-100 uppercase tracking-wider">
              Founder &amp; Lead Dev
            </span>
          </div>

          <div className="mt-8">
            <div className="font-display text-2xl font-bold text-white">Karan</div>
            <div className="font-mono text-xs text-[#FFD000] mt-0.5">
              initpy.studio • Web Engineer
            </div>
            <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between font-mono text-[11px] text-blue-100/80">
              <span>Direct Builder Access</span>
              <span className="text-white">Global Clients</span>
            </div>
          </div>
        </div>

        {/* Right Founder Story */}
        <div className="lg:col-span-8 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
            // Meet the Founder
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Why I built initpy.studio
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            In Python, <span className="font-mono text-[#FFD000]">__init__.py</span> is the file that turns scattered code into a clean, working package. I started{' '}
            <span className="text-white font-semibold">initpy.studio</span> with that exact same mindset for modern businesses: cut out bloated templates, slow agency retainers, and endless handoffs.
          </p>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            When you book a call with initpy, you talk directly to the engineer designing, animating, and shipping your site. That direct workflow is how we deliver 60fps bespoke websites in 7 days at transparent, founder-friendly pricing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
            {FOUNDER_PILLARS.map((pill) => (
              <div
                key={pill.label}
                className="rounded-2xl bg-[#12151E] border border-white/10 p-3.5"
              >
                <div className="font-display font-bold text-sm text-white">{pill.label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{pill.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7-Day Launch Timeline */}
      <div>
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
            // 7-Day Launch Sprint
          </span>
          <h2 className="font-display text-3xl font-bold text-white mt-2">
            From kickoff call to live site in one week.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_TIMELINE.map((step) => (
            <div
              key={step.phase}
              className="rounded-3xl bg-[#161A26] border border-white/10 p-6 flex flex-col justify-between hover:border-[#FFD000]/35 transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#FFD000] px-2.5 py-1 rounded-full bg-[#FFD000]/10 border border-[#FFD000]/25">
                    {step.day}
                  </span>
                  <span className="font-mono text-2xl font-bold text-white/15">
                    {step.phase}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-white">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {TECH_STACK.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl bg-[#161A26] border border-white/10 p-6"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#133487]/50 border border-sky-400/30 flex items-center justify-center text-[#FFD000] mb-4">
              <item.icon className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Studio Bottom CTA */}
      <div className="flex justify-center pt-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm sm:text-base hover:brightness-105 transition shadow-[0_0_30px_rgba(255,208,0,0.32)]"
        >
          <Video className="w-4 h-4" />
          Book a Free Call with Karan
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
