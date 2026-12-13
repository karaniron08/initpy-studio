export interface TimelineStep {
  phase: string;
  day: string;
  title: string;
  desc: string;
}

export const STUDIO_TIMELINE: TimelineStep[] = [
  {
    phase: '01',
    day: 'Day 1',
    title: 'Free Call & Demo Lock-In',
    desc: 'We hop on a 15-minute Google Meet, pick your favorite demo direction, and lock in your sitemap, copy goals, and 50% kickoff deposit.',
  },
  {
    phase: '02',
    day: 'Days 2–3',
    title: 'Design System & Architecture',
    desc: 'We tailor the visual tokens, typography, and responsive layouts to your brand—sending you a live staging link early so there are zero surprises.',
  },
  {
    phase: '03',
    day: 'Days 4–6',
    title: '60fps Engineering & Integrations',
    desc: 'We code your site in React, Vite & Tailwind, wire up GSAP scroll animations, Supabase lead capture, Cal.com booking, and 1-time SEO.',
  },
  {
    phase: '04',
    day: 'Day 7',
    title: 'QA, Speed Tuning & Launch',
    desc: 'We verify 95+ PageSpeed, test every mobile breakpoint, collect your final approval & remaining 50%, and push live to Cloudflare Edge.',
  },
];

export const FOUNDER_PILLARS = [
  { label: 'Direct Communication', sub: 'Zero middlemen or account reps' },
  { label: 'Hand-Crafted Code', sub: 'React, Vite, Tailwind & GSAP' },
  { label: 'Built to Convert', sub: 'Speed + clarity over agency fluff' },
];
