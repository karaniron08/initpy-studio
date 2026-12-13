import { useId } from 'react';

interface InitpyLogoProps {
  size?: number;
}

/**
 * Custom Glossy 3D Yellow & Chrome "ip" Logo Mark
 */
export function InitpyLogo({ size = 36 }: InitpyLogoProps) {
  const uid = useId().replace(/:/g, '');
  const yellowId = `ipYellow-${uid}`;
  const chromeId = `ipChrome-${uid}`;
  const glowId = `ipGlow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label="initpy logo"
    >
      <defs>
        <linearGradient id={yellowId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF066" />
          <stop offset="45%" stopColor="#FFD000" />
          <stop offset="100%" stopColor="#D99B00" />
        </linearGradient>
        <linearGradient id={chromeId} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#FFD000" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* Subtle glass browser backdrop */}
      <rect
        x="6"
        y="10"
        width="52"
        height="44"
        rx="12"
        fill="rgba(255,255,255,0.06)"
        stroke={`url(#${chromeId})`}
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* Chrome "i" stem */}
      <path
        d="M21 26V44"
        stroke={`url(#${chromeId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Electric Yellow glowing dot */}
      <circle cx="21" cy="17.5" r="3.8" fill={`url(#${yellowId})`} filter={`url(#${glowId})`} />
      {/* Glossy Electric Yellow "p" loop */}
      <path
        d="M32 48V27C32 23.5 34.8 21 38.5 21H42.5C46.6 21 50 24.4 50 28.5C50 32.6 46.6 36 42.5 36H32"
        stroke={`url(#${yellowId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
      />
    </svg>
  );
}
