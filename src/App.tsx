import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const DemosPage = lazy(() => import('./pages/DemosPage'));
const StudioPage = lazy(() => import('./pages/StudioPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#161A26] border border-white/10 font-mono text-xs text-slate-300">
        <span className="w-2 h-2 rounded-full bg-[#FFD000] animate-pulse" />
        Loading initpy.studio...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/demos" element={<DemosPage />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
