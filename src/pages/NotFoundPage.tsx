import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 Page Not Found — initpy.studio',
    description: 'The page you requested could not be found on initpy.studio.',
  });

  return (
    <section className="pt-36 pb-28 px-6 sm:px-10 max-w-4xl mx-auto text-center">
      <div className="rounded-3xl bg-[#161A26] border border-white/12 p-8 sm:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#133487]/35 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#FFD000]/10 blur-[90px] pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD000]/15 border border-[#FFD000]/30 font-mono text-xs text-[#FFD000]">
            <Compass className="w-3.5 h-3.5" />
            ERROR 404 • MODULE NOT FOUND
          </div>

          <h1 className="font-display font-bold text-5xl sm:text-6xl text-white tracking-tight">
            Route not found.
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Looks like this URL isn’t initialized in our package. Head back to our live demos, pricing tiers, or book a free call.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm hover:brightness-105 transition shadow-[0_0_24px_rgba(255,208,0,0.3)]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/demos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-sm transition"
            >
              Explore 9 Live Demos
              <ArrowRight className="w-4 h-4 text-[#FFD000]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
