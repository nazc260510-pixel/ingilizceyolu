import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-10 w-10 shrink-0' }: BrandLogoProps) {
  const greenGradId = `ia-owl-green-${useId().replace(/:/g, '')}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={greenGradId} x1="30" y1="5" x2="30" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22A861" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Clean rounded-square backdrop */}
      <rect width="64" height="64" rx="14" fill="#FFFFFF" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" stroke="#E2E8F0" strokeWidth="1.5" />

      {/* 3D Isometric Book Stack (Bottom to Top: Thick Navy, Coral-Orange, Green, Thin Mustard-Yellow) */}

      {/* 4. Bottom Book: Thick Dark Navy (shifted right, spine on left-front, cream pages on right-front) */}
      <g>
        {/* 3D top cover plane */}
        <path d="M14.5 49.4 L49.5 46.2 L56.5 49.0 L21.5 52.4 Z" fill="#254876" />
        {/* Cream pages facing right/front */}
        <path d="M21.2 52.3 L55.2 49.0 C56.2 51.3 56.2 53.8 54.8 55.8 L21.5 58.9 Z" fill="#F8FAFC" />
        <path d="M23.0 55.4 L54.6 52.3" stroke="#CBD5E1" strokeWidth="0.9" strokeLinecap="round" />
        {/* Thick rounded navy spine on left-front */}
        <path d="M14.5 49.4 C11.8 51.8 11.8 56.2 14.6 58.8 L22.2 58.2 C20.3 56.2 20.3 53.6 21.5 52.4 Z" fill="#172554" />
        {/* Bottom navy cover edge */}
        <path d="M14.6 58.6 L55.2 55.3 L55.5 56.8 L14.9 60.1 Z" fill="#172554" />
      </g>

      {/* 3. Coral-Orange Book (shifted left, spine on left-front, cream pages on right-front) */}
      <g>
        {/* 3D top cover plane */}
        <path d="M9.5 44.0 L43.0 41.0 L50.0 43.7 L16.5 46.8 Z" fill="#FB7155" />
        {/* Cream pages facing right/front */}
        <path d="M16.4 46.7 L49.0 43.8 C49.8 45.6 49.8 47.7 48.7 49.3 L16.8 52.1 Z" fill="#FFFDF7" />
        <path d="M18.2 49.2 L48.4 46.5" stroke="#E2E8F0" strokeWidth="0.8" strokeLinecap="round" />
        {/* Coral-orange rounded spine on left-front */}
        <path d="M9.5 44.0 C7.5 46.0 7.5 49.3 9.7 51.4 L17.2 50.8 C15.7 49.3 15.7 47.6 16.5 46.8 Z" fill="#E04F35" />
        {/* Bottom coral cover edge */}
        <path d="M9.7 51.2 L49.1 48.7 L49.3 50.0 L10.0 52.5 Z" fill="#E04F35" />
      </g>

      {/* 2. Green Book (shifted right, cream pages on left-front, rounded green spine with bands on right-front) */}
      <g>
        {/* 3D top cover plane */}
        <path d="M14.2 38.8 L46.2 36.1 L53.2 38.8 L21.2 41.7 Z" fill="#34D399" />
        {/* Cream pages on left-front */}
        <path d="M14.2 38.8 C13.2 40.5 13.2 42.6 14.5 44.2 L23.5 43.5 L23.5 40.6 Z" fill="#FFFBEB" />
        <path d="M15.2 41.4 L22.0 40.8" stroke="#CBD5E1" strokeWidth="0.8" strokeLinecap="round" />
        {/* Bottom green cover lip under left pages */}
        <path d="M14.3 44.0 L24.5 43.2 L24.5 44.4 L14.6 45.2 Z" fill="#047857" />
        {/* Rounded green spine on front-right */}
        <path d="M21.2 41.7 L52.4 38.8 C54.5 40.5 54.5 43.5 52.2 45.3 L21.4 48.0 C19.6 46.1 19.6 43.2 21.2 41.7 Z" fill="#059669" />
        {/* Spine ribs/bands */}
        <path d="M29.5 41.2 L29.5 47.0 M36.5 40.5 L36.5 46.4 M43.5 39.8 L43.5 45.7" stroke="#A7F3D0" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.85" />
      </g>

      {/* 1. Top Book: Thin Yellow / Mustard (shifted slightly left, spine left-front, cream pages right-front) */}
      <g>
        {/* 3D top cover plane where owl sits */}
        <path d="M13.5 34.8 L42.5 32.3 L48.8 34.7 L19.8 37.3 Z" fill="#FBBF24" />
        {/* Thin cream pages facing right/front */}
        <path d="M19.8 37.3 L48.0 34.8 C48.6 35.9 48.6 37.2 47.8 38.3 L20.0 40.6 Z" fill="#FFFBEB" />
        {/* Thin mustard spine on left-front */}
        <path d="M13.5 34.8 C12.0 36.1 12.0 38.1 13.6 39.5 L20.2 39.0 C19.2 38.1 19.2 37.6 19.8 37.3 Z" fill="#D97706" />
        {/* Thin bottom mustard cover edge */}
        <path d="M13.6 39.4 L48.1 37.5 L48.3 38.6 L13.8 40.6 Z" fill="#D97706" />
      </g>

      {/* Owl Perched on Top Mustard Book, Turned Slightly Left */}

      {/* Left Wing (stretched out waving hello) */}
      <path
        d="M20.2 21.8 C13.6 19.2 8.4 20.6 8.6 24.4 C8.8 27.8 13.8 30.2 19.8 29.2 Z"
        fill="#F46A50"
      />
      {/* Right Wing (tucked on the right side) */}
      <path
        d="M39.8 20.5 C45.4 22.3 48.6 27.8 46.2 31.8 C44.5 34.4 40.8 33.4 38.8 30.2 Z"
        fill="#F46A50"
      />

      {/* Little Coral-Orange Feet Resting on the Top Angled Cover */}
      <g fill="#F46A50">
        <ellipse cx="26.2" cy="34.8" rx="3.1" ry="1.6" />
        <ellipse cx="35.0" cy="34.1" rx="3.1" ry="1.6" />
      </g>

      {/* Vibrant Green Owl Body with Pointed Ear Tufts (shifted slightly left for 3/4 pose) */}
      <path
        d="M20.4 4.8 C22.7 5.0 25.1 7.2 27.0 9.1 C28.2 8.7 29.4 8.5 30.6 8.5 C31.8 8.5 33.0 8.7 34.2 9.1 C36.1 7.2 38.5 5.0 40.8 4.8 C41.7 4.8 42.1 6.7 41.7 11.0 C42.8 14.3 43.4 18.1 43.4 22.1 C43.4 30.6 38.0 34.6 30.6 34.6 C23.2 34.6 17.8 30.6 17.8 22.1 C17.8 18.1 18.4 14.3 19.5 11.0 C19.1 6.7 19.5 4.8 20.4 4.8 Z"
        fill={`url(#${greenGradId})`}
      />

      {/* Large Round White Eye Frames (angled slightly left) */}
      <circle cx="24.9" cy="17.2" r="5.1" fill="#FFFFFF" />
      <circle cx="35.2" cy="17.2" r="5.3" fill="#FFFFFF" />

      {/* Joyful Closed Smiling Eyes (^ ^) */}
      <path
        d="M22.2 18.0 C23.1 14.8 26.7 14.8 27.6 18.0"
        stroke="#0F172A"
        strokeWidth="2.0"
        strokeLinecap="round"
      />
      <path
        d="M32.5 18.0 C33.4 14.8 37.0 14.8 37.9 18.0"
        stroke="#0F172A"
        strokeWidth="2.0"
        strokeLinecap="round"
      />

      {/* Small Pointed Orange-Coral Beak */}
      <path
        d="M27.4 20.0 L32.2 20.0 L29.7 24.2 Z"
        fill="#F46A50"
        stroke="#EA580C"
        strokeWidth="0.55"
        strokeLinejoin="round"
      />

      {/* 3 Rows of Small White "U" Chest Patterns */}
      <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" fill="none" strokeOpacity="0.92">
        {/* Row 1 (3 U's) */}
        <path d="M22.7 25.8 Q24.2 27.7 25.7 25.8" />
        <path d="M28.6 25.8 Q30.1 27.7 31.6 25.8" />
        <path d="M34.5 25.8 Q36.0 27.7 37.5 25.8" />
        {/* Row 2 (2 U's) */}
        <path d="M25.6 29.0 Q27.1 30.9 28.6 29.0" />
        <path d="M31.6 29.0 Q33.1 30.9 34.6 29.0" />
        {/* Row 3 (2 U's) */}
        <path d="M26.8 32.0 Q28.2 33.6 29.6 32.0" />
        <path d="M30.8 32.0 Q32.2 33.6 33.6 32.0" />
      </g>
    </svg>
  );
}
