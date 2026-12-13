import { useEffect, useState } from 'react';
import { ArrowRight, Monitor, Smartphone, X } from 'lucide-react';
import type { DemoItem, PackTier } from '../data/demos';

interface DemoPreviewModalProps {
  demo: DemoItem | null;
  onClose: () => void;
  onBuildSimilar: (pack: PackTier, demoSlug: string) => void;
}

/**
 * Interactive Pre-Built Demo Preview Modal (Desktop / Mobile Toggle)
 */
export function DemoPreviewModal({ demo, onClose, onBuildSimilar }: DemoPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!demo) return;
    setViewport('desktop');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [demo, onClose]);

  if (!demo) return null;

  const packBadgeStyles: Record<PackTier, string> = {
    Basic: 'bg-white/10 text-slate-200 border-white/20',
    Growth: 'bg-[#FFD000]/15 text-[#FFD000] border-[#FFD000]/35',
    Pro: 'bg-[#133487]/60 text-sky-200 border-sky-400/40',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#07090F]/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${demo.title}`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-[#12151E] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0D1018]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="h-4 w-px bg-white/10 hidden sm:block" />
            <span className="font-mono text-xs text-slate-300 truncate max-w-[200px] sm:max-w-xs">
              initpy.studio/demos/{demo.slug}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wider ${
                packBadgeStyles[demo.pack]
              }`}
            >
              {demo.pack} ({demo.packPrice})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop / Mobile Switcher */}
            <div className="flex items-center p-1 rounded-full bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition ${
                  viewport === 'desktop'
                    ? 'bg-[#FFD000] text-[#12151E]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition ${
                  viewport === 'mobile'
                    ? 'bg-[#FFD000] text-[#12151E]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
              aria-label="Close demo preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Interactive Mockup Canvas */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 bg-[#090B11] flex justify-center">
          <div
            className={`transition-all duration-300 rounded-2xl border border-white/15 overflow-hidden shadow-2xl bg-[#12151E] ${
              viewport === 'mobile' ? 'w-full max-w-[380px]' : 'w-full'
            }`}
          >
            {/* Simulated Live Site Hero */}
            <div
              className="p-6 sm:p-10 relative overflow-hidden"
              style={{ background: demo.gradient }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display font-bold text-white text-base tracking-tight">
                  {demo.title}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-black/30 border border-white/15 font-mono text-[10px] text-white/90">
                    {demo.speed}
                  </span>
                </div>
              </div>

              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 font-mono text-[10px] uppercase tracking-widest text-white/90 mb-4">
                  {demo.category} • {demo.motion}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {demo.headline}
                </h3>
                <p className="text-white/80 text-sm sm:text-base mt-3 leading-relaxed">
                  {demo.summary}
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <span className="px-5 py-2.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-xs sm:text-sm">
                    Primary Conversion CTA
                  </span>
                  <span className="px-5 py-2.5 rounded-full bg-white/10 border border-white/25 text-white font-medium text-xs sm:text-sm">
                    Explore Features
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Below-the-Fold Sections */}
            <div className="p-6 sm:p-8 bg-[#12151E] space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {demo.highlights.map((item, idx) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[#161A26] border border-white/10 p-4"
                  >
                    <div className="font-mono text-[10px] text-[#FFD000] uppercase tracking-wider mb-1">
                      0{idx + 1} / Included
                    </div>
                    <div className="font-display font-semibold text-sm text-white">
                      {item}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-300">
                  <span className="text-white font-semibold">Included in {demo.pack} Pack ({demo.packPrice}):</span>{' '}
                  Custom branded for your business, 1 Year Free Hosting, and launched in 7 days.
                </div>
                <span className="font-mono text-[11px] text-emerald-400">
                  Lighthouse 99/100
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-5 py-4 border-t border-white/10 bg-[#0D1018] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-300">
            Like this direction? This live demo is available inside our{' '}
            <span className="text-[#FFD000] font-semibold">
              {demo.pack} ({demo.packPrice})
            </span>{' '}
            pack.
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBuildSimilar(demo.pack, demo.slug);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-xs sm:text-sm hover:brightness-105 transition shadow-[0_0_24px_rgba(255,208,0,0.28)]"
          >
            Build This Style ({demo.packPrice})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
