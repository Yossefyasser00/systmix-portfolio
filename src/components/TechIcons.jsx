import React from 'react';

export function TechBadgeRow({ tooltips }) {
  const badges = [
    {
      id: 'react',
      label: tooltips.react,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#38bdf8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38bdf8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#38bdf8"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#38bdf8"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </svg>
      ),
    },
    {
      id: 'nextjs',
      label: tooltips.nextjs,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#cbd5e1" strokeWidth="1.5" />
          <path
            d="M9 16V8L16.5 17.5"
            stroke="#f8fafc"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.2 8V12.8" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'nodejs',
      label: tooltips.nodejs,
      icon: (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
            stroke="#4ade80"
            strokeWidth="1.5"
            fill="rgba(74, 222, 128, 0.08)"
          />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#86efac"
            fontSize="7.8"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            JS
          </text>
        </svg>
      ),
    },
    {
      id: 'postgres',
      label: tooltips.postgres,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.6" stroke="#60a5fa" strokeWidth="1.5" />
          <path
            d="M5.5 6.5V17.5C5.5 18.9 8.4 20.1 12 20.1C15.6 20.1 18.5 18.9 18.5 17.5V6.5"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 12C5.5 13.4 8.4 14.6 12 14.6C15.6 14.6 18.5 13.4 18.5 12"
            stroke="#60a5fa"
            strokeWidth="1.4"
          />
        </svg>
      ),
    },
    {
      id: 'code',
      label: tooltips.code,
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M8 8L4 12L8 16"
            stroke="#dbeafe"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 8L20 12L16 16"
            stroke="#dbeafe"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13.5 6.5L10.5 17.5" stroke="#38a3ff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <div className="tech-stack-row" aria-label="Core technologies">
      {badges.map((item) => (
        <div key={item.id} className="tech-badge" tabIndex={0}>
          {item.icon}
          <span className="tech-badge-tooltip">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
