import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const iconsDir = path.join(rootDir, 'public', 'icons');
const require = createRequire(import.meta.url);

const playwrightPath = path.join(
  process.env.TEMP || '',
  'farra-ui-check',
  'node_modules',
  'playwright-core',
);

const { chromium } = require(playwrightPath);

// Midnight Majlis emerald & gold geometric Farra app icon (maskable-safe padding)
const ICON_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#11423A" />
      <stop offset="55%" stop-color="#0E1C33" />
      <stop offset="100%" stop-color="#0B1120" />
    </radialGradient>
    <linearGradient id="goldOuter" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE699" />
      <stop offset="48%" stop-color="#FFBF39" />
      <stop offset="100%" stop-color="#C87A14" />
    </linearGradient>
    <linearGradient id="emeraldRing" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#34D399" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
    <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#020617" flood-opacity="0.55" />
    </filter>
  </defs>

  <rect width="512" height="512" fill="url(#bgGlow)" />

  <!-- Subtle outer emerald geometric ring -->
  <circle cx="256" cy="256" r="218" fill="none" stroke="url(#emeraldRing)" stroke-opacity="0.32" stroke-width="5" />
  <circle cx="256" cy="256" r="196" fill="none" stroke="#FFBF39" stroke-opacity="0.2" stroke-width="2" />

  <!-- 8-point Majlis gold star emblem centered within maskable safe zone -->
  <g transform="translate(80, 74) scale(2.9333)" filter="url(#softShadow)">
    <path d="M60 6 77 23H101V47L118 64 101 81V105H77L60 122 43 105H19V81L2 64 19 47V23H43Z" fill="#9A530E" />
    <path d="M60 2 77 19H101V43L118 60 101 77V101H77L60 118 43 101H19V77L2 60 19 43V19H43Z" fill="url(#goldOuter)" stroke="#FFE8A3" stroke-width="2" />
    <path d="M60 12 74 26H94V46L108 60 94 74V94H74L60 108 46 94H26V74L12 60 26 46V26H46Z" fill="#0F2038" />
    <path d="M60 19 72 31H89V48L101 60 89 72V89H72L60 101 48 89H31V72L19 60 31 48V31H48Z" fill="none" stroke="#34D399" stroke-opacity="0.7" stroke-width="2" />
    <path d="M73 49C72 34 46 34 46 49C46 60 62 59 62 69" fill="none" stroke="#FFD462" stroke-width="9" stroke-linecap="round" />
    <path d="m62 76 6 6-6 6-6-6Z" fill="#34D399" />
  </g>
</svg>
`;

const TARGETS = [
  { file: 'icon-192.png', size: 192 },
  { file: 'icon-512.png', size: 512 },
  { file: 'apple-touch-icon.png', size: 180 },
];

async function main() {
  fs.mkdirSync(iconsDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  try {
    for (const target of TARGETS) {
      const page = await browser.newPage({
        viewport: { width: target.size, height: target.size },
        deviceScaleFactor: 1,
      });
      await page.setContent(
        `<!doctype html><html><body style="margin:0;padding:0;width:${target.size}px;height:${target.size}px;overflow:hidden;background:#0B1120;">${ICON_SVG.replace('width="512" height="512"', `width="${target.size}" height="${target.size}"`)}</body></html>`,
      );
      const outPath = path.join(iconsDir, target.file);
      await page.screenshot({ path: outPath, type: 'png' });
      await page.close();
      const bytes = fs.statSync(outPath).size;
      console.log(`Generated ${path.relative(rootDir, outPath)} (${target.size}x${target.size}, ${bytes} bytes)`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
