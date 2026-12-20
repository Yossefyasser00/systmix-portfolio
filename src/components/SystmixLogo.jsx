import React from 'react';

export function SystmixLogo({ size = 40, watermark = false }) {
  const idPrefix = watermark ? 'wm' : 'nav';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-s-top`} x1="15" y1="10" x2="85" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60c8ff" />
          <stop offset="55%" stopColor="#147dff" />
          <stop offset="100%" stopColor="#0a4db8" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-s-bot`} x1="20" y1="45" x2="85" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38a3ff" />
          <stop offset="60%" stopColor="#0f64e0" />
          <stop offset="100%" stopColor="#062e78" />
        </linearGradient>
      </defs>

      {/* Circuit traces top-right */}
      <path
        d="M68 18 L79 18 L85 12"
        stroke="#4fc3ff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="87" cy="11" r="3" fill="#4fc3ff" />
      <path
        d="M73 25 L85 25 L90 20"
        stroke="#1e88ff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="91.5" cy="19" r="2.6" fill="#38a3ff" />

      {/* Circuit traces bottom-left */}
      <path
        d="M32 82 L21 82 L15 88"
        stroke="#4fc3ff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="89" r="3" fill="#4fc3ff" />
      <path
        d="M27 75 L15 75 L10 80"
        stroke="#1e88ff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="81" r="2.6" fill="#38a3ff" />

      {/* Geometric Ribbon S */}
      <path
        d="M67 21 H38 C26 21 19 28 19 37 C19 46 26 52 38 54 L61 58 C67 59 70 62 70 65 C70 69 66 72 59 72 H30 L24 81 H60 C74 81 82 73 82 63 C82 53 74 47 61 45 L38 41 C33 40 31 38 31 35 C31 31 35 29 41 29 H61 L67 21 Z"
        fill={`url(#${idPrefix}-s-top)`}
      />
      <path
        d="M61 45 L38 41 L35 53 L58 57 C66 59 70 62 70 66 C70 70 65 72 59 72 H30 L24 81 H60 C74 81 82 73 82 63 C82 53 74 47 61 45 Z"
        fill={`url(#${idPrefix}-s-bot)`}
        opacity="0.92"
      />
    </svg>
  );
}
