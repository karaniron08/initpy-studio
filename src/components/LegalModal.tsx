import { useEffect } from 'react';
import { FileText, ShieldCheck, X } from 'lucide-react';

export type LegalModalType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

/**
 * Privacy Policy & Terms of Service Modal
 */
export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;
  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07090F]/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] rounded-3xl bg-[#12151E] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0D1018]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FFD000]/15 border border-[#FFD000]/30 flex items-center justify-center text-[#FFD000]">
              {isPrivacy ? <ShieldCheck className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <p className="font-mono text-[10px] text-slate-400">
                initpy.studio • Last updated Dec 2026
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
            aria-label="Close legal modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm text-slate-300 leading-relaxed">
          {isPrivacy ? (
            <>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">1. Information We Collect</h4>
                <p>
                  When you submit a project brief or book a free Google Meet call on{' '}
                  <span className="text-white font-medium">initpy.studio</span>, we collect only the details you voluntarily provide—such as your name, business email, selected package, and project notes.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">2. Tools &amp; Infrastructure</h4>
                <p>
                  Project inquiries are securely stored in <span className="text-white">Supabase</span>, intro calls are scheduled via <span className="text-white">Cal.com</span>, payments are processed securely via <span className="text-white">Wise</span> (we never store your banking or card details), and site traffic is measured with cookie-free, privacy-first analytics (<span className="text-white">Simple Analytics</span>).
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">3. How We Use Your Data</h4>
                <p>
                  Your information is used strictly to respond to your inquiry, prepare your build, and communicate about your project. We never sell, rent, or trade your data to third parties.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">4. Data Removal Requests</h4>
                <p>
                  You can request access to or deletion of your inquiry data at any time by emailing{' '}
                  <a href="mailto:karan@initpy.studio" className="text-[#FFD000] hover:underline font-mono">
                    karan@initpy.studio
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">1. Scope &amp; 7-Day Sprint</h4>
                <p>
                  Each website package (<span className="text-white">Basic $699</span>,{' '}
                  <span className="text-white">Growth $1,299</span>, or{' '}
                  <span className="text-white">Pro $1,999</span>) covers the pages, motion tier, integrations, and revision rounds listed on our Pricing page. The 7-day sprint begins once your initial deposit and core brand content are received.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">2. 50/50 Payment Milestones</h4>
                <p>
                  All one-time website builds follow a <span className="text-white">50% upfront deposit</span> to reserve your sprint slot and <span className="text-white">50% upon final approval</span> prior to live domain deployment. Payments are processed securely via Wise (local USD/EUR/GBP bank transfer, ACH, SEPA, or card).
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">3. Code Ownership &amp; Hosting</h4>
                <p>
                  Upon final payment, you receive 100% ownership of the custom source code and project assets. Your first year of global edge hosting and SSL on Cloudflare Pages is included free; after Year 1, you may transfer the project to your own free Cloudflare account at $0/mo or continue with optional care.
                </p>
              </div>
              <div>
                <h4 className="font-display font-bold text-white mb-1.5">4. Optional Monthly SEO &amp; Care</h4>
                <p>
                  The optional <span className="text-white">$199/mo Monthly SEO &amp; Site Care</span> add-on is billed monthly with no long-term lock-in and may be canceled anytime before the next billing cycle.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#0D1018] flex items-center justify-between">
          <span className="font-mono text-xs text-slate-400">Questions? karan@initpy.studio</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#FFD000] text-[#12151E] font-semibold text-xs hover:brightness-105 transition"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
