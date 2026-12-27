interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-9 shrink-0' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="ia-owl-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="52%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="ia-owl-body" x1="32" y1="12" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="ia-owl-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>

      {/* Deep emerald rounded-xl badge */}
      <rect width="64" height="64" rx="16" fill="url(#ia-owl-bg)" />

      {/* Subtle top-left gloss rim for depth */}
      <rect x="1" y="1" width="62" height="62" rx="15" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />

      {/* Warm amber feet perched at bottom */}
      <g fill="#FBBF24">
        <ellipse cx="26.5" cy="52.5" rx="4.2" ry="2.6" />
        <ellipse cx="37.5" cy="52.5" rx="4.2" ry="2.6" />
      </g>

      {/* Coral-orange side wings matching reference mascot */}
      <path
        d="M17.5 31.5 C10.5 33.5 8.5 41.5 11.5 46.8 C12.4 48.3 14.3 48.5 15.8 47.4 L20 43.2 Z"
        fill="url(#ia-owl-wing)"
      />
      <path
        d="M46.5 31.5 C53.5 33.5 55.5 41.5 52.5 46.8 C51.6 48.3 49.7 48.5 48.2 47.4 L44 43.2 Z"
        fill="url(#ia-owl-wing)"
      />

      {/* Green owl body & pointed ear tufts */}
      <path
        d="M17.2 12.2 C19.8 12.0 23.4 14.2 26.2 16.4 C28.1 15.8 30.0 15.5 32 15.5 C34.0 15.5 35.9 15.8 37.8 16.4 C40.6 14.2 44.2 12.0 46.8 12.2 C48.2 12.3 48.6 14.5 48.4 19.2 C49.4 22.8 50.0 27.6 50.0 33.0 C50.0 44.8 42.6 52.2 32 52.2 C21.4 52.2 14.0 44.8 14.0 33.0 C14.0 27.6 14.6 22.8 15.6 19.2 C15.4 14.5 15.8 12.3 17.2 12.2 Z"
        fill="url(#ia-owl-body)"
        stroke="#ECFDF5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Clean white facial eye discs */}
      <circle cx="24.5" cy="28.2" r="7.4" fill="#FFFFFF" />
      <circle cx="39.5" cy="28.2" r="7.4" fill="#FFFFFF" />

      {/* Happy smiling closed-arc eyes */}
      <path
        d="M20.6 28.8 C21.6 25.0 27.4 25.0 28.4 28.8"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M35.6 28.8 C36.6 25.0 42.4 25.0 43.4 28.8"
        stroke="#0F172A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Warm amber diamond beak */}
      <path
        d="M32 30.2 L36.0 34.4 L32 39.2 L28.0 34.4 Z"
        fill="#FBBF24"
        stroke="#D97706"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Subtle scalloped belly feathers */}
      <path
        d="M23.2 42.2 Q25.8 45.2 28.4 42.2 M29.4 42.2 Q32 45.2 34.6 42.2 M35.6 42.2 Q38.2 45.2 40.8 42.2 M26.2 46.2 Q29 49 31.8 46.2 M32.2 46.2 Q35 49 37.8 46.2"
        stroke="#D1FAE5"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
