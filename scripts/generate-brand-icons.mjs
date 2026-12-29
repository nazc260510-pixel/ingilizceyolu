import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = path.resolve(import.meta.dirname, '..');
const publicDir = path.join(rootDir, 'public');

function buildOwlSvg({ fullBleed = true, padding = 6 } = {}) {
  // Original BrandLogo viewBox is 0 0 64 64.
  // The owl and book stack bounds are approx:
  // X: ~8 to ~56 (width ~48)
  // Y: ~4 to ~60 (height ~56)
  // Center is roughly (32, 32).
  const scale = (64 - padding * 2) / 64;
  const offset = padding;

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512" fill="none">
  <defs>
    <linearGradient id="ia-owl-green-icon" x1="30" y1="5" x2="30" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#22A861" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
    <radialGradient id="ia-bg-glow" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#F0FDF4" />
    </radialGradient>
  </defs>

  <!-- 100% Opaque solid full-bleed background (prevents iOS black background on home screen) -->
  <rect width="64" height="64" fill="url(#ia-bg-glow)" />

  <g transform="translate(${offset}, ${offset}) scale(${scale})">
    <!-- 4. Bottom Book: Thick Dark Navy -->
    <path d="M14.5 49.4 L49.5 46.2 L56.5 49.0 L21.5 52.4 Z" fill="#254876" />
    <path d="M21.2 52.3 L55.2 49.0 C56.2 51.3 56.2 53.8 54.8 55.8 L21.5 58.9 Z" fill="#F8FAFC" />
    <path d="M23.0 55.4 L54.6 52.3" stroke="#CBD5E1" stroke-width="0.9" stroke-linecap="round" />
    <path d="M14.5 49.4 C11.8 51.8 11.8 56.2 14.6 58.8 L22.2 58.2 C20.3 56.2 20.3 53.6 21.5 52.4 Z" fill="#172554" />
    <path d="M14.6 58.6 L55.2 55.3 L55.5 56.8 L14.9 60.1 Z" fill="#172554" />

    <!-- 3. Coral-Orange Book -->
    <path d="M9.5 44.0 L43.0 41.0 L50.0 43.7 L16.5 46.8 Z" fill="#FB7155" />
    <path d="M16.4 46.7 L49.0 43.8 C49.8 45.6 49.8 47.7 48.7 49.3 L16.8 52.1 Z" fill="#FFFDF7" />
    <path d="M18.2 49.2 L48.4 46.5" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" />
    <path d="M9.5 44.0 C7.5 46.0 7.5 49.3 9.7 51.4 L17.2 50.8 C15.7 49.3 15.7 47.6 16.5 46.8 Z" fill="#E04F35" />
    <path d="M9.7 51.2 L49.1 48.7 L49.3 50.0 L10.0 52.5 Z" fill="#E04F35" />

    <!-- 2. Green Book with Spine Ribs -->
    <path d="M14.2 38.8 L46.2 36.1 L53.2 38.8 L21.2 41.7 Z" fill="#34D399" />
    <path d="M14.2 38.8 C13.2 40.5 13.2 42.6 14.5 44.2 L23.5 43.5 L23.5 40.6 Z" fill="#FFFBEB" />
    <path d="M15.2 41.4 L22.0 40.8" stroke="#CBD5E1" stroke-width="0.8" stroke-linecap="round" />
    <path d="M14.3 44.0 L24.5 43.2 L24.5 44.4 L14.6 45.2 Z" fill="#047857" />
    <path d="M21.2 41.7 L52.4 38.8 C54.5 40.5 54.5 43.5 52.2 45.3 L21.4 48.0 C19.6 46.1 19.6 43.2 21.2 41.7 Z" fill="#059669" />
    <path d="M29.5 41.2 L29.5 47.0 M36.5 40.5 L36.5 46.4 M43.5 39.8 L43.5 45.7" stroke="#A7F3D0" stroke-width="1.15" stroke-linecap="round" stroke-opacity="0.85" />

    <!-- 1. Top Book: Thin Mustard-Yellow -->
    <path d="M13.5 34.8 L42.5 32.3 L48.8 34.7 L19.8 37.3 Z" fill="#FBBF24" />
    <path d="M19.8 37.3 L48.0 34.8 C48.6 35.9 48.6 37.2 47.8 38.3 L20.0 40.6 Z" fill="#FFFBEB" />
    <path d="M13.5 34.8 C12.0 36.1 12.0 38.1 13.6 39.5 L20.2 39.0 C19.2 38.1 19.2 37.6 19.8 37.3 Z" fill="#D97706" />
    <path d="M13.6 39.4 L48.1 37.5 L48.3 38.6 L13.8 40.6 Z" fill="#D97706" />

    <!-- Wings & Feet -->
    <path d="M20.2 21.8 C13.6 19.2 8.4 20.6 8.6 24.4 C8.8 27.8 13.8 30.2 19.8 29.2 Z" fill="#F46A50" />
    <path d="M39.8 20.5 C45.4 22.3 48.6 27.8 46.2 31.8 C44.5 34.4 40.8 33.4 38.8 30.2 Z" fill="#F46A50" />
    <ellipse cx="26.2" cy="34.8" rx="3.1" ry="1.6" fill="#F46A50" />
    <ellipse cx="35.0" cy="34.1" rx="3.1" ry="1.6" fill="#F46A50" />

    <!-- Green Owl Body -->
    <path d="M20.4 4.8 C22.7 5.0 25.1 7.2 27.0 9.1 C28.2 8.7 29.4 8.5 30.6 8.5 C31.8 8.5 33.0 8.7 34.2 9.1 C36.1 7.2 38.5 5.0 40.8 4.8 C41.7 4.8 42.1 6.7 41.7 11.0 C42.8 14.3 43.4 18.1 43.4 22.1 C43.4 30.6 38.0 34.6 30.6 34.6 C23.2 34.6 17.8 30.6 17.8 22.1 C17.8 18.1 18.4 14.3 19.5 11.0 C19.1 6.7 19.5 4.8 20.4 4.8 Z" fill="url(#ia-owl-green-icon)" />

    <!-- Eyes & Beak -->
    <circle cx="24.9" cy="17.2" r="5.1" fill="#FFFFFF" />
    <circle cx="35.2" cy="17.2" r="5.3" fill="#FFFFFF" />
    <path d="M22.2 18.0 C23.1 14.8 26.7 14.8 27.6 18.0" stroke="#0F172A" stroke-width="2.0" stroke-linecap="round" />
    <path d="M32.5 18.0 C33.4 14.8 37.0 14.8 37.9 18.0" stroke="#0F172A" stroke-width="2.0" stroke-linecap="round" />
    <path d="M27.4 20.0 L32.2 20.0 L29.7 24.2 Z" fill="#F46A50" stroke="#EA580C" stroke-width="0.55" stroke-linejoin="round" />

    <!-- 3 Rows of White U Chest Scales -->
    <g stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" fill="none" stroke-opacity="0.92">
      <path d="M22.7 25.8 Q24.2 27.7 25.7 25.8" />
      <path d="M28.6 25.8 Q30.1 27.7 31.6 25.8" />
      <path d="M34.5 25.8 Q36.0 27.7 37.5 25.8" />
      <path d="M25.6 29.0 Q27.1 30.9 28.6 29.0" />
      <path d="M31.6 29.0 Q33.1 30.9 34.6 29.0" />
      <path d="M26.8 32.0 Q28.2 33.6 29.6 32.0" />
      <path d="M30.8 32.0 Q32.2 33.6 33.6 32.0" />
    </g>
  </g>
</svg>
`.trim();
}

async function run() {
  const standardSvg = buildOwlSvg({ padding: 6 });
  const maskableSvg = buildOwlSvg({ padding: 11 }); // safe-zone margin for Android maskable circles

  fs.writeFileSync(path.join(publicDir, 'icon.svg'), standardSvg, 'utf8');

  // Generate apple-touch-icon.png (180x180)
  await sharp(Buffer.from(standardSvg))
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));

  // Generate pwa-192x192.png (192x192)
  await sharp(Buffer.from(standardSvg))
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'pwa-192x192.png'));

  // Generate pwa-512x512.png (512x512)
  await sharp(Buffer.from(standardSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-512x512.png'));

  // Generate pwa-maskable-512x512.png (512x512 with safe-zone margin)
  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-maskable-512x512.png'));

  // Generate favicon.ico (as 48x48 PNG/ICO)
  await sharp(Buffer.from(standardSvg))
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));

  console.log('Successfully generated all brand owl icons in public/');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
