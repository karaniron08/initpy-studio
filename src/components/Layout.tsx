import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { LegalModal, type LegalModalType } from './LegalModal';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Shared Shell Layout with Smooth Scroll-to-Top on Route Transitions
 */
export function Layout({ children }: LayoutProps) {
  const { pathname, search } = useLocation();
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, search]);

  return (
    <div className="min-h-screen bg-[#12151E] text-[#FAFAFA] font-sans selection:bg-[#FFD000] selection:text-[#12151E] flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer onOpenLegal={setLegalModal} />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
