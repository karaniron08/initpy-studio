import type { PackTier } from './demos';

export interface PricingTier {
  name: PackTier;
  price: '$699' | '$1,299' | '$1,999';
  tagline: string;
  demoCount: number;
  motionBadge: string;
  motionDesc: string;
  popular: boolean;
  prefixLabel: string | null;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Basic',
    price: '$699',
    tagline: 'Best for lean launches & single-offer businesses.',
    demoCount: 2,
    motionBadge: 'Clean UI Micro-Interactions',
    motionDesc: 'Crisp hover states, smooth scroll & subtle CSS fade-ins.',
    popular: false,
    prefixLabel: null,
    features: [
      'Choose from 2 pre-built Basic live demos',
      'High-converting single-page custom website',
      'Mobile & tablet responsive layout',
      'Contact form + Supabase lead database',
      'Basic 1-Time SEO (semantic HTML, meta titles & descriptions)',
      '1 Year Free Hosting (Cloudflare Global CDN + SSL)',
      '7-day launch timeline',
    ],
  },
  {
    name: 'Growth',
    price: '$1,299',
    tagline: 'Best for growing brands that need a full multi-page presence.',
    demoCount: 3,
    motionBadge: '60fps GSAP Scroll Animations',
    motionDesc: 'Kinetic text reveals, scroll-triggered entrances & staggered cards.',
    popular: true,
    prefixLabel: 'Everything in Basic, plus:',
    features: [
      'Choose from 3 pre-built Growth live demos',
      'Multi-page custom website (up to 5 pages)',
      'Custom 60fps GSAP scroll animations',
      'Cal.com solo booking + Supabase lead capture',
      'Full 1-Time Technical SEO (95+ Vitals, sitemap, OG cards & Search Console)',
      '2 rounds of design & copy revisions',
    ],
  },
  {
    name: 'Pro',
    price: '$1,999',
    tagline: 'Best for ambitious teams wanting a flagship 3D & motion site.',
    demoCount: 4,
    motionBadge: 'Flagship 3D & Scrubbed Motion',
    motionDesc: 'Pinned scroll timelines, custom 3D glass visuals & page transitions.',
    popular: false,
    prefixLabel: 'Everything in Growth, plus:',
    features: [
      'Choose from 4 pre-built Pro live demos',
      'Full custom build (up to 10 pages)',
      'Custom 3D / glassmorphism hero visuals & scrubbed timelines',
      'Advanced SEO Foundation (JSON-LD Rich Schema + SEO-ready CMS/blog)',
      'Priority build & 30 days post-launch tweaks',
      'Unlimited revisions during build sprint',
    ],
  },
];

export const MOTION_BREAKDOWN = [
  {
    tier: 'Basic ($699)',
    title: 'Clean UI Micro-Interactions',
    detail: 'Smooth anchor scrolling, crisp button hover states, and clean CSS entrance fades.',
  },
  {
    tier: 'Growth ($1,299)',
    title: '60fps GSAP Scroll Animations',
    detail: 'Scroll-triggered section choreography, kinetic headline reveals, and staggered feature grids.',
  },
  {
    tier: 'Pro ($1,999)',
    title: 'Flagship 3D & Scrubbed Motion',
    detail: 'Pinned scroll-scrubbed timelines, custom 3D glassmorphism visuals, and fluid page transitions.',
  },
];

export const PRICING_FAQS = [
  {
    q: 'How do the 3 animation & motion tiers differ?',
    a: 'Basic ($699) includes clean UI micro-interactions like smooth hovers and subtle fade-ins. Growth ($1,299) adds full 60fps GSAP scroll-triggered animations, kinetic text reveals, and staggered sections. Pro ($1,999) unlocks flagship scroll-scrubbed storytelling, pinned timelines, custom 3D/glassmorphism hero visuals, and fluid page transitions.',
  },
  {
    q: 'How does the pre-built demo library work?',
    a: 'Instead of making you guess from static wireframes, we showcase 9 live interactive demos right on our Demos page—2 for Basic, 3 for Growth, and 4 for Pro. Every demo card clearly states which pack it belongs to so you know the exact design quality and motion level you are getting before we start.',
  },
  {
    q: 'What is included in 1-Time SEO vs. Monthly SEO & Care—and do you guarantee #1 on Google?',
    a: 'Every website includes 1-time SEO setup (scaling from clean meta tags in Basic to full Technical SEO + Search Console in Growth and JSON-LD Schema + CMS blog in Pro). No ethical studio can guarantee "#1 on Google" because rankings depend on your competition and ongoing content. If you want continuous growth after launch, our optional $199/mo Monthly SEO & Site Care add-on covers 2 SEO page/blog updates per month, Search Console checks, and conversion tweaks—cancel anytime.',
  },
  {
    q: 'What happens after my 1 Year Free Hosting ends?',
    a: 'Your first 12 months of global edge hosting and SSL on Cloudflare Pages are 100% free. After Year 1, we can either transfer the project directly to your own free Cloudflare account ($0/month hosting) or you can keep it under our optional care plan.',
  },
  {
    q: 'Who pays for Cal.com booking?',
    a: 'Nobody pays for solo scheduling—Cal.com is $0/month forever for 1 user (unlimited bookings and embeds). We set up and style your free solo account during the build. If your company ever upgrades to a paid multi-seat team plan later, that subscription is billed directly by Cal.com to your account.',
  },
  {
    q: 'How do payments work? Do I pay everything upfront?',
    a: 'No. Every website build follows a simple 50/50 milestone schedule: 50% deposit to lock in your 7-day sprint slot, and the remaining 50% only after you review and approve the finished site—right before we push it live. We accept secure international payments via Wise (local USD/EUR/GBP bank transfer, ACH, SEPA, or card).',
  },
  {
    q: 'Do I own 100% of the code and assets?',
    a: 'Yes. Upon final payment, you own 100% of the custom React/Vite source code, design assets, and domain setup with zero proprietary lock-in.',
  },
];

export const BOOKING_DAYS = ['Tue, Dec 15', 'Wed, Dec 16', 'Thu, Dec 17', 'Fri, Dec 18'] as const;
export const BOOKING_SLOTS = [
  '9:00 AM EST',
  '10:00 AM EST',
  '1:30 PM EST',
  '3:00 PM EST',
  '5:00 PM EST',
] as const;
