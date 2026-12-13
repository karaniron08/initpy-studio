import { useState, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Code2,
  Globe,
  Sparkles,
  TrendingUp,
  Video,
  Zap,
} from 'lucide-react';
import { DEMOS_DATA, type DemoItem, type PackTier } from '../data/demos';
import { InitpyLogo } from '../components/InitpyLogo';
import { DemoCard } from '../components/DemoCard';
import { DemoPreviewModal } from '../components/DemoPreviewModal';
import { usePageMeta } from '../lib/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'initpy.studio — Built for speed. Designed to sell.',
    description:
      'Fluid 60fps digital experiences that turn visitors into clients. Custom-coded from scratch and launched in 7 days with 1 Year Free Hosting.',
  });

  const navigate = useNavigate();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [selectedDemo, setSelectedDemo] = useState<DemoItem | null>(null);

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 14, y: y * -14 });
  };

  const handleChoosePack = (pack: PackTier, demoSlug: string) => {
    navigate(`/contact?pack=${encodeURIComponent(pack)}&demo=${encodeURIComponent(demoSlug)}`);
  };

  const featuredDemos = [DEMOS_DATA[0], DEMOS_DATA[2], DEMOS_DATA[5]];

  return (
    <div>
      {/* 50/50 Split-Screen Obsidian & Royal Cobalt Hero */}
      <section className="relative min-h-[92vh] grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        {/* Left Panel: Obsidian Slate Editorial */}
        <div
          className="relative bg-[#12151E] pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-14 xl:px-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        >
          <div className="max-w-xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFD000]/10 border border-[#FFD000]/30 shadow-[0_0_24px_rgba(255,208,0,0.12)] mb-7">
              <span className="w-2 h-2 rounded-full bg-[#FFD000] animate-pulse" />
              <span className="font-mono text-[11px] tracking-widest text-[#FFD000] uppercase">
                WEB STUDIO / __INIT__.PY
              </span>
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl xl:text-[68px] text-[#FAFAFA] leading-[1.03] tracking-tight">
              Built for speed.
              <br />
              Designed to
              <br />
              <span className="text-[#FFD000]">sell.</span>
            </h1>

            <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed max-w-md">
              Fluid 60fps digital experiences that turn visitors into clients. Custom-coded from scratch and launched in 7 days.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/demos"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm sm:text-base hover:brightness-105 transition shadow-[0_0_32px_rgba(255,208,0,0.38)]"
              >
                Explore Live Demos
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white font-medium text-sm sm:text-base backdrop-blur-md transition"
              >
                <Video className="w-4 h-4 text-[#FFD000]" />
                Book a Free Call
              </Link>
            </div>

            {/* Bottom Proof Metrics */}
            <div className="mt-12 pt-7 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FFD000]" />
                7-Day Launch
              </span>
              <span className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#FFD000]" />
                99+ Performance
              </span>
              <span className="flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5 text-[#FFD000]" />
                Bespoke Code
              </span>
            </div>
          </div>
        </div>

        {/* Right Panel: Royal Cobalt 3D Tactile Glass Showroom */}
        <div
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative pt-16 pb-20 lg:pt-32 lg:pb-20 px-6 sm:px-10 flex items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 55% 45%, #1F4CC2 0%, #133487 52%, #0B1F54 100%)',
          }}
        >
          {/* Ambient Rim Light Glows */}
          <div className="absolute w-80 h-80 rounded-full bg-[#FFD000]/20 blur-[110px] top-16 right-10 pointer-events-none" />
          <div className="absolute w-72 h-72 rounded-full bg-sky-400/20 blur-[100px] bottom-10 left-10 pointer-events-none" />

          {/* Interactive 3D Parallax Stage */}
          <div
            className="relative w-full max-w-lg transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            {/* Sculpted 3D Yellow & Chrome Ribbon SVG Behind Glass */}
            <svg
              viewBox="0 0 500 420"
              className="w-full h-auto absolute -inset-6 pointer-events-none opacity-95"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ribbonGold" x1="0" y1="0" x2="500" y2="420" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF078" />
                  <stop offset="50%" stopColor="#FFD000" />
                  <stop offset="100%" stopColor="#B8860B" />
                </linearGradient>
                <linearGradient id="ribbonChrome" x1="500" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#E2E8F0" />
                </linearGradient>
              </defs>
              <path
                d="M70 290 C 10 210, 140 80, 290 100 C 440 120, 480 280, 350 340 C 230 395, 110 340, 140 240"
                stroke="url(#ribbonGold)"
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M110 330 C 40 260, 160 55, 330 70 C 460 80, 470 230, 380 310"
                stroke="url(#ribbonChrome)"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>

            {/* Primary Floating Frosted-Glass Browser Frame */}
            <div className="relative z-10 rounded-3xl bg-white/[0.13] backdrop-blur-xl border border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.45)] p-5 sm:p-6">
              {/* Browser Dots + Nav */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-white/40" />
                  <span className="h-1.5 w-8 rounded-full bg-white/30" />
                  <span className="h-2.5 w-10 rounded-full bg-[#FFD000]" />
                </div>
              </div>

              {/* Glass Hero Mock Content */}
              <div className="grid grid-cols-12 gap-4 items-center mb-5">
                <div className="col-span-7 space-y-2.5">
                  <div className="h-3.5 w-4/5 rounded-full bg-white/85" />
                  <div className="h-3 w-3/5 rounded-full bg-white/55" />
                  <div className="flex items-center gap-2 pt-2">
                    <span className="h-6 w-20 rounded-full bg-[#FFD000] shadow-[0_0_15px_rgba(255,208,0,0.4)]" />
                    <span className="h-6 w-16 rounded-full bg-white/15 border border-white/30" />
                  </div>
                </div>
                <div className="col-span-5 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/30 flex items-center justify-center shadow-inner">
                    <InitpyLogo size={54} />
                  </div>
                </div>
              </div>

              {/* 3 Glass Metric Cards */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: '60fps', sub: 'Fluid Motion', icon: Sparkles },
                  { label: '0.3s', sub: 'Edge Load', icon: Zap },
                  { label: '99+', sub: 'PageSpeed', icon: TrendingUp },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-white/90 text-[#12151E] p-3 shadow-md"
                  >
                    <m.icon className="w-4 h-4 text-[#133487] mb-1.5" />
                    <div className="font-display font-bold text-sm leading-none">{m.label}</div>
                    <div className="text-[10px] text-slate-600 mt-1">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Analytics Chip (Top Right) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -top-5 -right-5 z-20 px-4 py-2.5 rounded-2xl bg-[#12151E]/90 backdrop-blur-xl border border-white/20 shadow-2xl">
              <div className="w-8 h-8 rounded-xl bg-[#FFD000]/15 border border-[#FFD000]/35 flex items-center justify-center text-[#FFD000]">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-400">CONVERSION LIFT</div>
                <div className="font-display font-bold text-sm text-white">+142% Leads</div>
              </div>
            </div>

            {/* Floating Hosting Chip (Bottom Left) */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 -left-4 z-20 px-4 py-2.5 rounded-2xl bg-[#12151E]/90 backdrop-blur-xl border border-white/20 shadow-2xl">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] text-slate-400">CLOUDFLARE EDGE</div>
                <div className="font-display font-bold text-sm text-white">1 Year Free Hosting</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Home Section 2: Featured Live Demos Teaser */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
              // Pre-Built Live Demos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              Test the craft before you commit.
            </h2>
          </div>
          <Link
            to="/demos"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-medium text-white transition"
          >
            View All 9 Live Demos
            <ArrowRight className="w-4 h-4 text-[#FFD000]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredDemos.map((demo) => (
            <DemoCard
              key={demo.id}
              demo={demo}
              onPreview={setSelectedDemo}
              onChoosePack={handleChoosePack}
            />
          ))}
        </div>
      </section>

      {/* Home Section 3: Final CTA Banner */}
      <section className="pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
        <div
          className="rounded-3xl p-8 sm:p-12 border border-white/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(19,52,135,0.55) 0%, rgba(18,21,30,0.95) 65%)',
          }}
        >
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
              // Ready in 7 Days
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              Let’s talk through your website on a free Google Meet.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3">
              No pushy sales scripts. Pick a demo direction, get an exact 7-day roadmap, and launch with 1 year of free global hosting.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm hover:brightness-105 transition shadow-[0_0_28px_rgba(255,208,0,0.3)]"
            >
              Book a Free Call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-sm transition"
            >
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      <DemoPreviewModal
        demo={selectedDemo}
        onClose={() => setSelectedDemo(null)}
        onBuildSimilar={handleChoosePack}
      />
    </div>
  );
}
