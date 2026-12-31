import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  IOS_ITP_DISMISSED_KEY,
  LIVE_API_BYPASS_HOSTS,
  dismissIosBanner,
  getServiceWorkerUrl,
  isIosBannerDismissed,
  isIosSafariNonStandalone,
} from '../utils/pwa';

const IPHONE_SAFARI_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
const IPHONE_CHROME_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/122.0.6261.89 Mobile/15E148 Safari/604.1';
const IPAD_DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15';
const DESKTOP_CHROME_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const nonStandaloneWin = {
  matchMedia: () => ({ matches: false }),
};
const standaloneWin = {
  matchMedia: () => ({ matches: true }),
};

describe('PWA Service Worker, Icons & iOS Safari 7-Day ITP Helper', () => {
  beforeEach(() => {
    try {
      localStorage.removeItem(IOS_ITP_DISMISSED_KEY);
    } catch {
      // Ignore
    }
  });

  it('detects iOS / iPadOS Safari strictly when NOT in standalone mode', () => {
    expect(isIosSafariNonStandalone({ userAgent: IPHONE_SAFARI_UA, standalone: false }, nonStandaloneWin)).toBe(true);
    expect(isIosSafariNonStandalone({ userAgent: IPHONE_SAFARI_UA, standalone: true }, nonStandaloneWin)).toBe(false);
    expect(isIosSafariNonStandalone({ userAgent: IPHONE_SAFARI_UA, standalone: false }, standaloneWin)).toBe(false);
    expect(
      isIosSafariNonStandalone({ userAgent: IPAD_DESKTOP_UA, maxTouchPoints: 5, standalone: false }, nonStandaloneWin),
    ).toBe(true);
    expect(
      isIosSafariNonStandalone({ userAgent: IPAD_DESKTOP_UA, maxTouchPoints: 0, standalone: false }, nonStandaloneWin),
    ).toBe(false);
    expect(isIosSafariNonStandalone({ userAgent: IPHONE_CHROME_UA, standalone: false }, nonStandaloneWin)).toBe(false);
    expect(isIosSafariNonStandalone({ userAgent: DESKTOP_CHROME_UA, standalone: false }, nonStandaloneWin)).toBe(false);
  });

  it('persists iOS ITP banner dismissal in localStorage', () => {
    const map = new Map<string, string>();
    const store = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => {
        map.set(k, v);
      },
    };
    expect(isIosBannerDismissed(store)).toBe(false);
    dismissIosBanner(store);
    expect(isIosBannerDismissed(store)).toBe(true);
    expect(map.get(IOS_ITP_DISMISSED_KEY)).toBe('1');
  });

  it('builds base-safe Service Worker URLs for GitHub Pages /farra/', () => {
    expect(getServiceWorkerUrl('/farra/')).toBe('/farra/sw.js');
    expect(getServiceWorkerUrl('/farra')).toBe('/farra/sw.js');
    expect(getServiceWorkerUrl('/')).toBe('/sw.js');
  });

  it('ships public/sw.js with versioned cache and network-only bypass for all external live APIs', () => {
    const swPath = path.resolve(process.cwd(), 'public', 'sw.js');
    expect(fs.existsSync(swPath)).toBe(true);
    const swSource = fs.readFileSync(swPath, 'utf8');
    expect(swSource).toContain("CACHE_NAME = 'farra-v8'");
    expect(swSource).toContain('/assets/categories/');
    for (const host of LIVE_API_BYPASS_HOSTS) {
      expect(swSource).toContain(host);
    }
  });

  it('ships valid PNG app icons in public/icons/ matching manifest.webmanifest', () => {
    const iconsDir = path.resolve(process.cwd(), 'public', 'icons');
    const files = ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
    const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

    for (const file of files) {
      const fullPath = path.join(iconsDir, file);
      expect(fs.existsSync(fullPath), `Missing ${file}`).toBe(true);
      const header = fs.readFileSync(fullPath).subarray(0, 8);
      expect(header.equals(pngMagic), `${file} is not a valid PNG`).toBe(true);
    }
  });
});
