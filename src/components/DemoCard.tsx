import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { DemoItem, PackTier } from '../data/demos';

interface DemoCardProps {
  demo: DemoItem;
  onPreview: (demo: DemoItem) => void;
  onChoosePack: (pack: PackTier, demoSlug: string) => void;
}

/**
 * Reusable Demo Card component with explicit Pack strip below
 */
export function DemoCard({ demo, onPreview, onChoosePack }: DemoCardProps) {
  const stripColors: Record<PackTier, string> = {
    Basic: 'bg-white/[0.04] border-t border-white/10 text-slate-200',
    Growth: 'bg-[#FFD000]/10 border-t border-[#FFD000]/25 text-[#FFD000]',
    Pro: 'bg-[#133487]/35 border-t border-sky-400/25 text-sky-200',
  };

  return (
    <div className="group rounded-3xl bg-[#161A26] border border-white/10 hover:border-[#FFD000]/45 transition-all duration-300 overflow-hidden flex flex-col shadow-xl">
      {/* Visual Preview Header */}
      <div
        onClick={() => onPreview(demo)}
        className="relative h-48 p-5 flex flex-col justify-between cursor-pointer overflow-hidden"
        style={{ background: demo.gradient }}
      >
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white/90">
            {demo.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15 font-mono text-[10px] text-emerald-300">
            {demo.speed}
          </span>
        </div>

        {/* Mini Glass Browser Wireframe */}
        <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-3 transform group-hover:-translate-y-1 transition duration-300">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-rose-400/90" />
            <span className="w-2 h-2 rounded-full bg-amber-300/90" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/90" />
            <span className="ml-auto font-mono text-[9px] text-white/75">{demo.motion}</span>
          </div>
          <div className="h-2 w-2/3 rounded bg-white/70 mb-1.5" />
          <div className="h-1.5 w-1/2 rounded bg-white/35" />
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FFD000] transition">
            {demo.title}
          </h3>
          <button
            type="button"
            onClick={() => onPreview(demo)}
            className="p-2 rounded-full bg-white/5 hover:bg-[#FFD000] hover:text-[#12151E] text-slate-300 transition shrink-0"
            aria-label={`Preview ${demo.title}`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed flex-1">
          {demo.summary}
        </p>

        <button
          type="button"
          onClick={() => onPreview(demo)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FFD000] transition w-fit"
        >
          Open Interactive Preview
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Explicit Pack Label Strip Below Every Demo */}
      <div
        className={`px-5 py-3 flex items-center justify-between font-mono text-[11px] font-semibold ${stripColors[demo.pack]}`}
      >
        <span>
          Pack: {demo.pack} ({demo.packPrice})
        </span>
        <button
          type="button"
          onClick={() => onChoosePack(demo.pack, demo.slug)}
          className="underline underline-offset-4 hover:opacity-80 transition"
        >
          Choose Pack →
        </button>
      </div>
    </div>
  );
}
