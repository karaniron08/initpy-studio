import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { InitpyLogo } from './InitpyLogo';

export const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/demos', label: 'Demos' },
  { path: '/studio', label: 'Studio' },
  { path: '/pricing', label: 'Pricing' },
] as const;

/**
 * Floating Pill-Shaped Glass Navbar with Sliding Yellow-Glass Active Indicator
 */
export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const updatePill = useCallback(() => {
    const activePath = location.pathname;
    const activeEl = navItemRefs.current[activePath];
    const containerEl = navContainerRef.current;

    if (activeEl && containerEl) {
      const elRect = activeEl.getBoundingClientRect();
      const containerRect = containerEl.getBoundingClientRect();
      setPillStyle({
        left: elRect.left - containerRect.left,
        width: elRect.width,
        opacity: 1,
      });
    } else {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [location.pathname]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill]);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.addEventListener('resize', updatePill);
    document.fonts?.ready.then(updatePill).catch(() => {});
    return () => window.removeEventListener('resize', updatePill);
  }, [updatePill]);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <nav className="pointer-events-auto max-w-5xl mx-auto rounded-full bg-[#12151E]/75 backdrop-blur-xl border border-[#FFD000]/25 shadow-[0_12px_40px_rgba(0,0,0,0.45),0_0_28px_rgba(255,208,0,0.12)] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center gap-2.5 text-left group">
          <InitpyLogo size={34} />
          <div>
            <div className="font-display font-bold text-lg leading-none text-white tracking-tight">
              initpy
            </div>
            <div className="font-mono text-[9px] tracking-[0.22em] text-slate-400 uppercase mt-0.5">
              WEB STUDIO
            </div>
          </div>
        </Link>

        {/* Center Desktop Links with Smooth Sliding Yellow-Glass Pill */}
        <div
          ref={navContainerRef}
          className="hidden md:flex items-center relative p-1 rounded-full bg-white/[0.03] border border-white/10"
        >
          {/* Sliding Glowing Yellow Glass Indicator */}
          <div
            className="absolute top-1 bottom-1 rounded-full bg-[#FFD000]/15 backdrop-blur-md border border-[#FFD000]/45 shadow-[0_0_22px_rgba(255,208,0,0.3)] transition-all duration-300 ease-out pointer-events-none"
            style={{
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
            }}
          />

          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                ref={(el) => {
                  navItemRefs.current[item.path] = el;
                }}
                className={`relative z-10 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#FFD000]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-xs sm:text-sm hover:brightness-105 transition shadow-[0_0_24px_rgba(255,208,0,0.35)]"
          >
            Book a Free Call
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-full bg-white/5 border border-white/10 text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-2.5 rounded-3xl bg-[#12151E]/95 backdrop-blur-xl border border-[#FFD000]/25 p-4 shadow-2xl space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(item.path);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#FFD000]/15 text-[#FFD000] border border-[#FFD000]/35'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/contact');
            }}
            className="w-full py-3 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-sm mt-2"
          >
            Book a Free Call
          </button>
        </div>
      )}
    </header>
  );
}
