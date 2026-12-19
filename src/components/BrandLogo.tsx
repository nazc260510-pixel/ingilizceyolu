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
        <linearGradient id="ia-ref-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#045C40" />
          <stop offset="50%" stopColor="#04744F" />
          <stop offset="100%" stopColor="#058E61" />
        </linearGradient>
      </defs>

      {/* Deep emerald rounded square badge */}
      <rect width="64" height="64" rx="16" fill="url(#ia-ref-bg)" />

      {/* Winding white stepping-stone path (bottom foreground to top vanishing bend) */}
      <g fill="#FFFFFF">
        {/* 1. Bottom wide base stone */}
        <path d="M12.2 51.4 Q11.8 52.1 12.7 52.1 L31.6 52.1 Q32.6 52.1 33.4 51.3 L37.3 47.0 Q37.8 46.3 36.8 46.3 L22.8 46.3 Q21.8 46.3 20.9 46.9 Z" />

        {/* 2. Lower-right curved stone */}
        <path d="M24.2 44.8 L38.3 44.8 C39.7 43.0 40.7 41.0 41.0 39.2 L31.1 39.2 C29.8 41.2 27.6 43.2 24.2 44.8 Z" />

        {/* 3. Right bend stone */}
        <path d="M31.0 37.7 L40.9 37.7 C40.5 35.6 38.7 33.6 35.7 32.3 L26.0 33.4 C28.6 34.6 30.3 36.1 31.0 37.7 Z" />

        {/* 4. Middle leftward sweep stone */}
        <path d="M24.2 32.8 L33.4 31.6 C30.4 30.4 27.7 29.5 25.9 28.4 L17.9 29.6 C18.8 31.1 21.1 32.2 24.2 32.8 Z" />

        {/* 5. Left elbow stone */}
        <path d="M17.7 28.1 L24.6 27.2 C24.3 26.0 24.5 24.7 25.2 23.5 L18.6 24.0 C17.6 25.4 17.3 26.8 17.7 28.1 Z" />

        {/* 6. Upper curve heading toward book */}
        <path d="M19.8 22.6 L26.2 22.3 C27.2 21.1 28.6 20.0 30.2 19.2 L23.9 19.2 C22.1 20.2 20.6 21.3 19.8 22.6 Z" />

        {/* 7. Tiny top tip stone */}
        <path d="M25.6 18.2 L31.2 18.3 L32.2 16.9 L29.0 16.9 C27.6 17.2 26.5 17.7 25.6 18.2 Z" />
      </g>

      {/* Open white book at upper-right */}
      {/* Left wing page tucked beside upper bend of the road */}
      <path
        d="M25.2 27.3 C26.6 23.6 29.5 20.6 33.4 19.2 L33.4 27.8 C30.2 26.8 27.5 26.7 25.2 27.3 Z"
        fill="#FFFFFF"
      />

      {/* Right front standing upright page */}
      <path
        d="M35.2 18.0 C37.2 14.3 40.0 12.1 43.2 11.4 L43.2 25.5 C40.2 25.8 37.5 26.9 35.2 28.7 Z"
        fill="#FFFFFF"
      />

      {/* Middle stacked page layer (right & bottom L-shape) */}
      <path
        d="M45.4 14.0 L45.4 27.4 C45.4 27.9 45.0 28.3 44.5 28.3 C41.4 28.2 38.4 28.6 35.6 29.6"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Outer stacked cover layer (right & bottom L-shape) */}
      <path
        d="M48.5 16.6 L48.5 30.6 C48.5 31.1 48.1 31.5 47.6 31.5 L35.8 31.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small golden 4-point sparkle star above spine */}
      <path
        d="M31.8 11.8 L32.45 13.55 L34.2 14.2 L32.45 14.85 L31.8 16.6 L31.15 14.85 L29.4 14.2 L31.15 13.55 Z"
        fill="#FBBF24"
      />
    </svg>
  );
}
