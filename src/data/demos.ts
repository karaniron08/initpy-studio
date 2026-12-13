export type PackTier = 'Basic' | 'Growth' | 'Pro';
export type PackLabel = 'Basic ($699)' | 'Growth ($1,299)' | 'Pro ($1,999)';

export interface DemoItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  pack: PackTier;
  packPrice: '$699' | '$1,299' | '$1,999';
  motion: string;
  speed: string;
  headline: string;
  summary: string;
  gradient: string;
  highlights: [string, string, string];
}

export const PACK_LABEL_MAP: Record<PackTier, PackLabel> = {
  Basic: 'Basic ($699)',
  Growth: 'Growth ($1,299)',
  Pro: 'Pro ($1,999)',
};

export const ALLOWED_PACK_LABELS = [
  'Basic ($699)',
  'Growth ($1,299)',
  'Pro ($1,999)',
] as const;

export const DEMOS_DATA: DemoItem[] = [
  // 2 Basic Demos
  {
    id: 'b1',
    slug: 'pulse-dental-onepage',
    title: 'Pulse Dental Studio',
    category: 'Local Clinic',
    pack: 'Basic',
    packPrice: '$699',
    motion: 'Clean UI Micro-Interactions',
    speed: '99/100 Speed',
    headline: 'Modern cosmetic dentistry designed around patient comfort.',
    summary:
      'A crisp, fast-loading single-page clinic site with instant appointment inquiry, service highlights, and mobile-first navigation.',
    gradient: 'linear-gradient(135deg, #102A6B 0%, #133487 55%, #0C1C45 100%)',
    highlights: ['Single-Page Conversion Flow', 'Supabase Lead Capture', 'Basic 1-Time SEO Setup'],
  },
  {
    id: 'b2',
    slug: 'verve-consulting-launch',
    title: 'Verve Advisory',
    category: 'Solo Consultant',
    pack: 'Basic',
    packPrice: '$699',
    motion: 'Clean UI Micro-Interactions',
    speed: '100/100 Speed',
    headline: 'Clear positioning for independent B2B advisors.',
    summary:
      'A focused single-page personal brand site built to turn LinkedIn traffic and cold emails into qualified discovery calls.',
    gradient: 'linear-gradient(135deg, #1E2436 0%, #12151E 60%, #262C3D 100%)',
    highlights: ['Crisp Service Positioning', 'Instant Contact Form', '1 Year Free Edge Hosting'],
  },

  // 3 Growth Demos
  {
    id: 'g1',
    slug: 'metricflow-saas',
    title: 'MetricFlow Analytics',
    category: 'B2B SaaS',
    pack: 'Growth',
    packPrice: '$1,299',
    motion: '60fps GSAP Scroll Animations',
    speed: '98/100 Speed',
    headline: 'Revenue intelligence that updates in real time.',
    summary:
      'A 5-page SaaS marketing engine featuring kinetic GSAP scroll reveals, interactive pricing toggles, and embedded Cal.com demos.',
    gradient: 'linear-gradient(135deg, #133487 0%, #1D4ED8 50%, #0F172A 100%)',
    highlights: ['5 Custom Pages + GSAP', 'Cal.com Solo Demo Embed', 'Full 1-Time Technical SEO'],
  },
  {
    id: 'g2',
    slug: 'nordic-roast-brand',
    title: 'Kova Roasters',
    category: 'D2C Brand',
    pack: 'Growth',
    packPrice: '$1,299',
    motion: '60fps GSAP Scroll Animations',
    speed: '97/100 Speed',
    headline: 'Small-batch specialty coffee roasted to order.',
    summary:
      'Multi-page brand showcase with staggered GSAP product reveals, origin storytelling, and wholesale inquiry automation.',
    gradient: 'linear-gradient(135deg, #27201A 0%, #3F2E1E 50%, #12151E 100%)',
    highlights: ['Staggered Scroll Motion', 'Wholesale Lead Funnel', '95+ Core Web Vitals'],
  },
  {
    id: 'g3',
    slug: 'apex-legal-partners',
    title: 'Apex Legal Group',
    category: 'Law & Finance',
    pack: 'Growth',
    packPrice: '$1,299',
    motion: '60fps GSAP Scroll Animations',
    speed: '99/100 Speed',
    headline: 'Trusted counsel for high-growth startups.',
    summary:
      'Multi-page authority site combining editorial typography, smooth section transitions, and frictionless partner consultation booking.',
    gradient: 'linear-gradient(135deg, #0E293B 0%, #133487 60%, #12151E 100%)',
    highlights: ['Practice Area Architecture', 'Direct Partner Booking', 'Search Console & Sitemap'],
  },

  // 4 Pro Demos
  {
    id: 'p1',
    slug: 'aether-ai-platform',
    title: 'Aether AI Cloud',
    category: 'AI Infrastructure',
    pack: 'Pro',
    packPrice: '$1,999',
    motion: 'Flagship 3D & Scrubbed Motion',
    speed: '98/100 Speed',
    headline: 'Deploy low-latency GPU clusters in 30 seconds.',
    summary:
      'Flagship 10-page product site with scroll-scrubbed GSAP timelines, interactive 3D glass visuals, and CMS-powered docs & changelog.',
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #312E81 50%, #090D16 100%)',
    highlights: ['Scroll-Scrubbed Storytelling', 'Custom 3D Glass Visuals', 'CMS Blog + Rich Schema'],
  },
  {
    id: 'p2',
    slug: 'solaris-fintech-vault',
    title: 'Solaris Treasury',
    category: 'Fintech',
    pack: 'Pro',
    packPrice: '$1,999',
    motion: 'Flagship 3D & Scrubbed Motion',
    speed: '97/100 Speed',
    headline: 'Automated global treasury for modern CFOs.',
    summary:
      'High-trust multi-page fintech showcase with pinned scroll walkthroughs, interactive ROI calculators, and custom page transitions.',
    gradient: 'linear-gradient(135deg, #0F172A 0%, #133487 55%, #1E40AF 100%)',
    highlights: ['Pinned Scroll Walkthroughs', 'Interactive ROI Estimator', 'Priority Build + 30d Tweaks'],
  },
  {
    id: 'p3',
    slug: 'atelier-form-architecture',
    title: 'Atelier Form',
    category: 'Architecture Studio',
    pack: 'Pro',
    packPrice: '$1,999',
    motion: 'Flagship 3D & Scrubbed Motion',
    speed: '98/100 Speed',
    headline: 'Sculptural residential spaces engineered for light.',
    summary:
      'Award-style editorial portfolio featuring fluid page transitions, dynamic CMS project case studies, and immersive gallery motion.',
    gradient: 'linear-gradient(135deg, #18181B 0%, #27272A 50%, #133487 100%)',
    highlights: ['Dynamic CMS Case Studies', 'Fluid Page Transitions', 'Advanced JSON-LD SEO'],
  },
  {
    id: 'p4',
    slug: 'velo-hardware-launch',
    title: 'Velo Spatial Audio',
    category: 'Hardware Launch',
    pack: 'Pro',
    packPrice: '$1,999',
    motion: 'Flagship 3D & Scrubbed Motion',
    speed: '97/100 Speed',
    headline: 'Studio-grade acoustics sculpted in anodized aluminum.',
    summary:
      'Apple-inspired product launch experience with scrubbed hero sequences, interactive spec layers, and waitlist conversion tracking.',
    gradient: 'linear-gradient(135deg, #111827 0%, #1E3A8A 50%, #3B0764 100%)',
    highlights: ['Scrubbed Product Sequences', 'Interactive Spec Explorer', '1 Year Free Edge Hosting'],
  },
];

export const ALLOWED_DEMO_SLUGS = DEMOS_DATA.map((d) => d.slug);

export const DEMO_FILTER_TABS: Array<{ id: 'All' | PackTier; label: string; count: number }> = [
  { id: 'All', label: 'All Demos', count: DEMOS_DATA.length },
  { id: 'Basic', label: 'Basic ($699)', count: 2 },
  { id: 'Growth', label: 'Growth ($1,299)', count: 3 },
  { id: 'Pro', label: 'Pro ($1,999)', count: 4 },
];
