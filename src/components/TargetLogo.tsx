import React from 'react';

interface TargetLogoProps {
  className?: string;
  size?: number | string;
}

export function TargetLogo({ className = 'w-9 h-9', size }: TargetLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none`}
      style={size ? { width: size, height: size } : undefined}
      aria-label="Logo Alvo CNH 2026"
    >
      <defs>
        {/* Soft realistic drop shadow for the 3D target */}
        <filter id="targetDropShadow" x="-10%" y="-10%" width="130%" height="135%" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="5" stdDeviation="4.5" floodColor="#EA580C" floodOpacity="0.32" />
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.15" />
        </filter>

        {/* 3D Bevel Gradient for Outer Orange Ring */}
        <linearGradient id="outerOrangeGrad" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="45%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>

        {/* Outer Ring Top Highlight */}
        <linearGradient id="outerHighlight" x1="50" y1="8" x2="50" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FED7AA" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </linearGradient>

        {/* 3D Gradient for White Middle Ring */}
        <linearGradient id="middleWhiteGrad" x1="28" y1="20" x2="72" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>

        {/* 3D Gradient for Inner Orange Ring */}
        <linearGradient id="innerOrangeGrad" x1="36" y1="28" x2="64" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="50%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>

        {/* Center Bullseye Dome Gradient */}
        <radialGradient id="centerBullseyeGrad" cx="44%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#FED7AA" />
          <stop offset="60%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>

        {/* Specular curved gloss on upper half */}
        <linearGradient id="glossGrad" x1="50" y1="8" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Inner shadow simulation */}
        <radialGradient id="innerGrooveShadow" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="#000000" stopOpacity="0" />
          <stop offset="98%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </radialGradient>
      </defs>

      {/* Main Target Body with shadow (Transparent outside this geometry) */}
      <g filter="url(#targetDropShadow)">
        {/* Layer 1: Outer Orange Ring (Radius 42) */}
        <circle cx="50" cy="50" r="42" fill="url(#outerOrangeGrad)" />
        <circle cx="50" cy="50" r="42" fill="url(#outerHighlight)" />
        <circle cx="50" cy="50" r="42" fill="url(#innerGrooveShadow)" />

        {/* Layer 2: White/Cream Ring (Radius 30) */}
        <circle cx="50" cy="50" r="31" fill="url(#middleWhiteGrad)" />
        {/* Subtle bevel shadow inside white ring */}
        <circle cx="50" cy="50" r="31" fill="url(#innerGrooveShadow)" />

        {/* Layer 3: Inner Orange Ring (Radius 19) */}
        <circle cx="50" cy="50" r="19.5" fill="url(#innerOrangeGrad)" />
        <circle cx="50" cy="50" r="19.5" fill="url(#innerGrooveShadow)" />

        {/* Layer 4: Center White Accent Ring (Radius 10) */}
        <circle cx="50" cy="50" r="10" fill="url(#middleWhiteGrad)" />

        {/* Layer 5: Center Bullseye Dot (Radius 5) */}
        <circle cx="50" cy="50" r="5" fill="url(#centerBullseyeGrad)" />

        {/* 3D Glossy Light Reflection (Glass highlight across top-left quadrant) */}
        <path
          d="M16 42 C20 22, 38 12, 58 11 C42 16, 28 26, 21 44 Z"
          fill="url(#glossGrad)"
          opacity="0.75"
        />

        {/* Pinpoint shiny glint */}
        <circle cx="38" cy="22" r="3" fill="#FFFFFF" opacity="0.8" />
        <circle cx="34" cy="26" r="1.5" fill="#FFFFFF" opacity="0.6" />
      </g>
    </svg>
  );
}
