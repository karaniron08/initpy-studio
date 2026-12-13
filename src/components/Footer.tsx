import { Link } from 'react-router-dom';
import { InitpyLogo } from './InitpyLogo';
import { NAV_ITEMS } from './Navbar';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

/**
 * Persistent Brand Footer with Legal Modals
 */
export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0D1018] py-10 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <InitpyLogo size={28} />
          <span className="font-display font-bold text-white">initpy.studio</span>
          <span className="text-white/20">|</span>
          <span className="text-xs text-slate-400">60fps Web Studio • 7-Day Launch</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
          {NAV_ITEMS.map((item) => (
            <Link key={item.path} to={item.path} className="hover:text-[#FFD000] transition">
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="text-[#FFD000] font-medium hover:underline">
            Book a Free Call
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-slate-500">
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-white transition"
          >
            Privacy Policy
          </button>
          <span className="text-white/15">•</span>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="hover:text-white transition"
          >
            Terms of Service
          </button>
          <span className="text-white/15">•</span>
          <span>© {new Date().getFullYear()} initpy.studio</span>
        </div>
      </div>
    </footer>
  );
}
