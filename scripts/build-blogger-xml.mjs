import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';

const rootDir = path.resolve(import.meta.dirname, '..');
const distAssetsDir = path.join(rootDir, 'dist', 'assets');
const outputPath = path.join(rootDir, 'public', 'ingilizce-akademi-blogger-tema.xml');

function svgToDataUri(svg) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;
}

function toDataUri(relPath, mimeType) {
  const absPath = path.join(rootDir, relPath);
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing local asset: ${relPath}`);
  }
  const base64 = fs.readFileSync(absPath).toString('base64');
  return `data:${mimeType};base64,${base64}`;
}

// Clean, lightweight vector SVG replacements for large raster assets so Blogger XML stays well below 1 MB
const TROPHY_SVG_URI = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FDE047"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="24" fill="#FEF3C7"/>
  <path d="M35 28h50v26c0 16-11 28-25 28S35 70 35 54V28z" fill="url(#tg)" stroke="#B45309" stroke-width="3"/>
  <path d="M35 34H22c0 14 6 22 14 22M85 34h13c0 14-6 22-14 22" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
  <rect x="54" y="81" width="12" height="14" fill="#B45309"/>
  <rect x="40" y="95" width="40" height="9" rx="4" fill="#78350F"/>
  <polygon points="60,38 63,46 72,46 65,51 68,59 60,54 52,59 55,51 48,46 57,46" fill="#FFFFFF"/>
</svg>
`);

const HERO_PATH_SVG_URI = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect width="420" height="260" rx="24" fill="url(#sky)"/>
  <circle cx="320" cy="46" r="24" fill="#FBBF24"/>
  <path d="M24 235 C110 190, 145 145, 215 130 C285 115, 315 70, 365 54" fill="none" stroke="#E2E8F0" stroke-width="26" stroke-linecap="round"/>
  <circle cx="85" cy="204" r="13" fill="#10B981"/>
  <circle cx="152" cy="158" r="13" fill="#38BDF8"/>
  <circle cx="226" cy="128" r="13" fill="#F59E0B"/>
  <circle cx="295" cy="95" r="13" fill="#F43F5E"/>
  <g transform="translate(345,168)">
    <rect x="-32" y="22" width="64" height="10" rx="4" fill="#1E3A8A"/>
    <rect x="-28" y="12" width="56" height="10" rx="4" fill="#F97316"/>
    <rect x="-30" y="2" width="60" height="10" rx="4" fill="#10B981"/>
    <rect x="-24" y="-7" width="48" height="9" rx="4" fill="#FBBF24"/>
    <ellipse cx="0" cy="-32" rx="22" ry="24" fill="#10B981"/>
    <circle cx="-8" cy="-37" r="7" fill="#FFFFFF"/>
    <circle cx="8" cy="-37" r="7" fill="#FFFFFF"/>
    <path d="M-11 -37q3-4 6 0M5-37q3-4 6 0" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
    <polygon points="0,-34 -4,-28 4,-28" fill="#F97316"/>
  </g>
</svg>
`);

console.log('1) Building production bundle with Vite...');
execSync('NODE_ENV=production npx vite build', {
  cwd: rootDir,
  stdio: 'inherit',
});

const assetFiles = fs.readdirSync(distAssetsDir);
const jsFile = assetFiles.find((f) => /^index-.*\.js$/.test(f));
const cssFile = assetFiles.find((f) => /^index-.*\.css$/.test(f));

if (!jsFile || !cssFile) {
  throw new Error('Could not find built index-*.js or index-*.css in dist/assets');
}

let jsContent = fs.readFileSync(path.join(distAssetsDir, jsFile), 'utf8');
let cssContent = fs.readFileSync(path.join(distAssetsDir, cssFile), 'utf8');

console.log(`2) Loaded ${jsFile} (${jsContent.length} bytes) & ${cssFile} (${cssContent.length} bytes)`);

const faviconSvgUri = toDataUri('public/icon.svg', 'image/svg+xml');
const faviconPngUri = toDataUri('public/favicon.ico', 'image/png');
const appleTouchPngUri = toDataUri('public/apple-touch-icon.png', 'image/png');
const pwa192PngUri = toDataUri('public/pwa-192x192.png', 'image/png');
const heroImgAbsPath = path.join(rootDir, 'public/assets/aistudio/IMG_4664_924046e3.jpeg');
if (!fs.existsSync(heroImgAbsPath)) {
  throw new Error('Missing local hero image: public/assets/aistudio/IMG_4664_924046e3.jpeg');
}
const heroWebpBuffer = execSync(
  `convert "${heroImgAbsPath}" -strip -resize 720x -quality 72 webp:-`,
  { maxBuffer: 10 * 1024 * 1024 }
);
const heroWebpDataUri = `data:image/webp;base64,${heroWebpBuffer.toString('base64')}`;

const BLOGGER_MANIFEST = {
  id: '/',
  name: 'İngilizce Akademi',
  short_name: 'İngilizce Akademi',
  description:
    'İlkokul ve ortaokul düzeyine uygun, sesli ve oyunlaştırılmış interaktif İngilizce öğrenme uygulaması.',
  lang: 'tr',
  display: 'standalone',
  theme_color: '#0F766E',
  background_color: '#ECFDF5',
  icons: [
    {
      src: pwa192PngUri,
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any',
    },
  ],
};

const manifestDataUri = `data:application/manifest+json;charset=utf-8,${encodeURIComponent(
  JSON.stringify(BLOGGER_MANIFEST)
)}`;

const rawPublicOrigin =
  process.env.APP_URL?.replace(/\/$/, '') ||
  'https://ais-pre-7jw34ggrhqtpoqmtek6a4y-787976113925.europe-west1.run.app';
const PUBLIC_ASSET_ORIGIN = rawPublicOrigin.replace('://ais-dev-', '://ais-pre-');

// Replace heavy local assets with crisp vector SVG URIs or remote asset URLs
const staticAssetReplacements = [
  {
    target: '/assets/aistudio/IMG_4664_924046e3.jpeg',
    dataUri: heroWebpDataUri,
  },
  {
    target: '/assets/aistudio/IMG_4640_7d1ffd70.jpeg',
    dataUri: HERO_PATH_SVG_URI,
  },
  {
    target: '/pwa-192x192.png',
    dataUri: pwa192PngUri,
  },
  {
    target: '/src/assets/images/badge_trophy_cup_1797616599440.jpg',
    dataUri: TROPHY_SVG_URI,
  },
];

for (const item of staticAssetReplacements) {
  if (jsContent.includes(item.target)) {
    jsContent = jsContent.split(item.target).join(item.dataUri);
  }
}

// Dynamically prefix any /src/assets/images/*.jpg with the public origin so Blogger can load them
jsContent = jsContent.replace(
  /\/src\/assets\/images\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|svg)/g,
  (match) => `${PUBLIC_ASSET_ORIGIN}${match}`
);

// Point /api/neural-tts calls in the standalone Blogger bundle to the public CORS-enabled proxy
jsContent = jsContent
  .split('"/api/neural-tts"').join(`"${PUBLIC_ASSET_ORIGIN}/api/neural-tts"`)
  .split("'/api/neural-tts'").join(`'${PUBLIC_ASSET_ORIGIN}/api/neural-tts'`)
  .split('`/api/neural-tts`').join(`\`${PUBLIC_ASSET_ORIGIN}/api/neural-tts\``);

// Neutralize /sw.js registration on Blogger so it never creates a 404 or references local /sw.js
jsContent = jsContent.replace(
  /navigator\.serviceWorker\.register\([`'"][^`'"]*sw\.js[`'"][^)]*\)\.catch\(\(\)=>\{\}\)/g,
  'Promise.resolve()'
);

// Verify no relative local asset paths remain in JS or CSS
const leftoverPaths = jsContent.match(/["`'](\.?\/(?:assets\/|pwa-|src\/assets\/|sw\.js|manifest\.json|icon\.svg|apple-touch-icon)[^"`']*)["`']/g);
if (leftoverPaths) {
  throw new Error(`Leftover local paths detected in JS bundle: ${leftoverPaths.join(', ')}`);
}
const cssUrlPaths = cssContent.match(/url\(([^)]+)\)/g);
if (cssUrlPaths) {
  const localCssUrls = cssUrlPaths.filter((u) => !u.includes('data:') && !u.includes('https://'));
  if (localCssUrls.length > 0) {
    throw new Error(`Local URLs detected in CSS bundle: ${localCssUrls.join(', ')}`);
  }
}

// Validate compiled JS parses cleanly as classic JS before compression
new vm.Script(jsContent);

// Gzip-compress JS & CSS into pure Base64 payloads (XML-safe & < 1 MB total Blogger template)
const gzCssB64 = zlib.gzipSync(Buffer.from(cssContent, 'utf8'), { level: 9 }).toString('base64');
const gzJsB64 = zlib.gzipSync(Buffer.from(jsContent, 'utf8'), { level: 9 }).toString('base64');

const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultwidgetversion='2' b:layoutsVersion='3' lang='tr' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
  <meta charset='utf-8'/>
  <meta content='width=device-width, initial-scale=1.0' name='viewport'/>
  <title><data:blog.pageTitle/></title>
  <b:include data='blog' name='all-head-content'/>
  <meta content='Öğrenciler için özel hazırlanmış İngilizce kaynaklar, hikaye kitapları, LGS denemeleri, kelime kartları ve 8 eğitici oyun tek platformda.' name='description'/>
  <meta content='website' property='og:type'/>
  <meta content='tr_TR' property='og:locale'/>
  <meta content='İngilizce Akademi' property='og:site_name'/>
  <meta content='İngilizce Akademi' property='og:title'/>
  <meta content='Okul derslerini destekleyici etkinlik ve testler, 21 sesli hikaye kitabı, LGS deneme sınavları, 3D kelime kartları ve 8 eğitici oyun tek platformda.' property='og:description'/>
  <meta content='summary' name='twitter:card'/>
  <meta content='İngilizce Akademi' name='twitter:title'/>
  <meta content='İlkokul ve ortaokul düzeyine uygun İngilizce pratikleri, hikaye kitapları, LGS denemeleri ve eğitici oyunlar tek platformda.' name='twitter:description'/>
  <meta content='general' name='rating'/>
  <meta content='all, children, students' name='audience'/>
  <meta content='education, kids' name='classification'/>
  <meta content='true' name='child-directed'/>
  <meta content='index, follow' name='robots'/>
  <meta content='#0F766E' name='theme-color'/>
  <meta content='yes' name='mobile-web-app-capable'/>
  <meta content='yes' name='apple-mobile-web-app-capable'/>
  <meta content='default' name='apple-mobile-web-app-status-bar-style'/>
  <meta content='İngilizce Akademi' name='apple-mobile-web-app-title'/>
  <link href='${manifestDataUri}' rel='manifest'/>
  <link href='${appleTouchPngUri}' rel='apple-touch-icon' sizes='180x180'/>
  <link href='${faviconSvgUri}' rel='icon' type='image/svg+xml'/>
  <link href='${faviconPngUri}' rel='shortcut icon' type='image/png'/>
  <link href='https://fonts.googleapis.com' rel='preconnect'/>
  <link crossorigin='anonymous' href='https://fonts.gstatic.com' rel='preconnect'/>
  <link href='https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&amp;family=Outfit:wght@500;600;700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap' rel='stylesheet'/>
  <script type='text/javascript'>
  //<![CDATA[
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  //]]>
  </script>
  <b:skin><![CDATA[]]></b:skin>
  <style type='text/css'>/*<![CDATA[*/
  body{margin:0;background-color:#F7F9FC;color:#0F172A;}
  /*]]>*/</style>
</head>
<body class='bg-[#F7F9FC] text-slate-900 antialiased selection:bg-emerald-200 selection:text-emerald-950'>
  <div aria-hidden='true' style='display:none;'>
    <b:section id='main' showaddelement='no'/>
  </div>
  <div id='root'></div>
  <script type='text/javascript'>
  //<![CDATA[
  (function () {
    var cssB64 = "${gzCssB64}";
    var jsB64 = "${gzJsB64}";

    function unpackGzip(b64) {
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      var ds = new DecompressionStream('gzip');
      var stream = new Blob([bytes]).stream().pipeThrough(ds);
      return new Response(stream).text();
    }

    Promise.all([unpackGzip(cssB64), unpackGzip(jsB64)])
      .then(function (parts) {
        var styleEl = document.createElement('style');
        styleEl.type = 'text/css';
        styleEl.textContent = parts[0];
        document.head.appendChild(styleEl);

        var scriptEl = document.createElement('script');
        scriptEl.type = 'text/javascript';
        scriptEl.text = parts[1];
        document.body.appendChild(scriptEl);
      })
      .catch(function (err) {
        console.error('Uygulama yüklenirken hata oluştu:', err);
      });
  })();
  //]]>
  </script>
</body>
</html>
`;

fs.writeFileSync(outputPath, xml, 'utf8');
const kb = Buffer.byteLength(xml, 'utf8') / 1024;
console.log(`3) Wrote Blogger XML template to ${outputPath} (${kb.toFixed(1)} KB)`);
if (kb >= 1024) {
  throw new Error(`Blogger XML exceeded 1024 KB limit (${kb.toFixed(1)} KB)`);
}
