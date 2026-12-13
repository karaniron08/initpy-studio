import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  DEMO_FILTER_TABS,
  DEMOS_DATA,
  type DemoItem,
  type PackTier,
} from '../data/demos';
import { DemoCard } from '../components/DemoCard';
import { DemoPreviewModal } from '../components/DemoPreviewModal';
import { usePageMeta } from '../lib/usePageMeta';

const VALID_PACK_FILTERS = new Set<string>(['All', 'Basic', 'Growth', 'Pro']);

function parsePackParam(param: string | null): 'All' | PackTier {
  if (!param) return 'All';
  const normalized = param.charAt(0).toUpperCase() + param.slice(1).toLowerCase();
  return VALID_PACK_FILTERS.has(normalized) ? (normalized as 'All' | PackTier) : 'All';
}

export default function DemosPage() {
  usePageMeta({
    title: 'Live Demo Library — initpy.studio',
    description:
      'Explore 9 pre-built live website demos across Basic ($699), Growth ($1,299), and Pro ($1,999) packs with desktop and mobile interactive previews.',
  });

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedDemo, setSelectedDemo] = useState<DemoItem | null>(null);

  const activeFilter = parsePackParam(searchParams.get('pack'));

  const handleFilterChange = (pack: 'All' | PackTier) => {
    if (pack === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ pack });
    }
  };

  const handleChoosePack = (pack: PackTier, demoSlug: string) => {
    navigate(`/contact?pack=${encodeURIComponent(pack)}&demo=${encodeURIComponent(demoSlug)}`);
  };

  const filteredDemos =
    activeFilter === 'All'
      ? DEMOS_DATA
      : DEMOS_DATA.filter((d) => d.pack === activeFilter);

  return (
    <section className="pt-32 pb-24 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-[#FFD000]">
          // Interactive Demo Library
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2 tracking-tight">
          9 pre-built live demos across all 3 packs.
        </h1>
        <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          Every demo below is clearly tagged with the exact package it belongs to—so you can inspect the layout, speed, and motion tier before booking your free call.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {DEMO_FILTER_TABS.map((tab) => {
          const active = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition border ${
                active
                  ? 'bg-[#FFD000] text-[#12151E] border-[#FFD000] shadow-[0_0_22px_rgba(255,208,0,0.3)]'
                  : 'bg-[#161A26] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full font-mono text-[10px] ${
                  active ? 'bg-[#12151E]/15 text-[#12151E]' : 'bg-white/10 text-slate-300'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Demos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDemos.map((demo) => (
          <DemoCard
            key={demo.id}
            demo={demo}
            onPreview={setSelectedDemo}
            onChoosePack={handleChoosePack}
          />
        ))}
      </div>

      <DemoPreviewModal
        demo={selectedDemo}
        onClose={() => setSelectedDemo(null)}
        onBuildSimilar={handleChoosePack}
      />
    </section>
  );
}
