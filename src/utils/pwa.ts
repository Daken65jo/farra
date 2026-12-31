export const IOS_ITP_DISMISSED_KEY = 'farra:v1:ios_itp_banner_dismissed';

export const LIVE_API_BYPASS_HOSTS = [
  'graphql.anilist.co',
  's4.anilist.co',
  'pokeapi.co',
  'raw.githubusercontent.com',
  'flagcdn.com',
  '0.peerjs.com',
  'shared.fastly.steamstatic.com',
  'cdn.akamai.steamstatic.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
  'www.youtube.com',
  'youtube.com',
] as const;

interface NavigatorLike {
  userAgent?: string;
  platform?: string;
  maxTouchPoints?: number;
  standalone?: boolean;
}

interface WindowLike {
  matchMedia?: (query: string) => { matches: boolean };
}

/**
 * Returns true strictly on iOS / iPadOS Safari when NOT launched in standalone PWA mode.
 * Used to advise users to add فرّة to their Home Screen so Safari ITP does not clear
 * played-question history after 7 days of inactivity.
 */
export function isIosSafariNonStandalone(
  nav: NavigatorLike | undefined = typeof navigator !== 'undefined'
    ? (navigator as unknown as NavigatorLike)
    : undefined,
  win: WindowLike | undefined = typeof window !== 'undefined' ? window : undefined,
): boolean {
  if (!nav) return false;
  const ua = nav.userAgent ?? '';
  if (!ua) return false;

  const isIosDevice =
    /iPad|iPhone|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && typeof nav.maxTouchPoints === 'number' && nav.maxTouchPoints > 1);
  if (!isIosDevice) return false;

  // Exclude third-party iOS browsers (Chrome, Firefox, Edge, Opera, DuckDuckGo)
  const isSafariBrowser =
    /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);
  if (!isSafariBrowser) return false;

  const isStandalone =
    Boolean(nav.standalone) || Boolean(win?.matchMedia?.('(display-mode: standalone)').matches);

  return !isStandalone;
}

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function resolveStorage(storage?: StorageLike): StorageLike | undefined {
  if (storage) return storage;
  try {
    if (typeof window !== 'undefined' && typeof window.localStorage?.getItem === 'function') {
      return window.localStorage;
    }
  } catch {
    // Restricted storage context
  }
  return undefined;
}

export function isIosBannerDismissed(storage?: StorageLike): boolean {
  try {
    const store = resolveStorage(storage);
    return store?.getItem(IOS_ITP_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissIosBanner(storage?: StorageLike): void {
  try {
    const store = resolveStorage(storage);
    store?.setItem(IOS_ITP_DISMISSED_KEY, '1');
  } catch {
    // Ignore restricted storage errors
  }
}

export function getServiceWorkerUrl(baseUrl: string = '/farra/'): string {
  const normalized = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalized}sw.js`;
}

export function registerServiceWorker(baseUrl: string): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  if (!('serviceWorker' in navigator)) return;

  const swUrl = getServiceWorkerUrl(baseUrl);
  const normalizedScope = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  window.addEventListener('load', () => {
    void navigator.serviceWorker
      .register(swUrl, { scope: normalizedScope })
      .catch(() => {
        // Non-fatal in unsupported / private contexts
      });
  });
}
