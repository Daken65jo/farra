const CACHE_NAME = 'farra-v9';

const APP_SHELL_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './data/manifest.json?groups=6',
  /* VITE_SHELL_ASSETS */
];

// External live APIs & specialty media CDNs MUST bypass cache strictly (network-only)
const LIVE_API_BYPASS_HOSTS = new Set([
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
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('farra-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isLiveApiHost(hostname) {
  return LIVE_API_BYPASS_HOSTS.has(hostname.toLowerCase());
}

function isPackJsonRequest(pathname) {
  return pathname.includes('/data/') && pathname.endsWith('.json');
}

function isCategoryArtworkRequest(pathname) {
  return pathname.includes('/assets/categories/') && /\.webp$/i.test(pathname);
}

function isImmutableStaticAsset(pathname) {
  return (
    pathname.includes('/assets/') ||
    pathname.includes('/icons/') ||
    /\.(?:woff2?|svg|png|webp|css|js|webmanifest)$/i.test(pathname)
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Strictly bypass cache (network-only) for external live APIs and any cross-origin host
  if (isLiveApiHost(url.hostname) || url.origin !== self.location.origin) {
    return;
  }

  // Navigation requests: network-first with cached app shell fallback for offline launches
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            void caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./'))),
    );
    return;
  }

  // Category packs & manifest JSON: stale-while-revalidate
  if (isPackJsonRequest(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          const networkPromise = fetch(request)
            .then((response) => {
              if (response && response.ok) {
                void cache.put(request, response.clone());
              }
              return response;
            })
            .catch(() => cached);

          return cached || networkPromise;
        }),
      ),
    );
    return;
  }

  // Category artwork WebPs: runtime cache-first (not precached during install)
  if (isCategoryArtworkRequest(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response && response.ok) {
              void cache.put(request, response.clone());
            }
            return response;
          });
        }),
      ),
    );
    return;
  }

  // Immutable static shell assets (hashed bundles, self-hosted fonts, animal SVGs, app icons): cache-first
  if (isImmutableStaticAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            if (response && response.ok) {
              void cache.put(request, response.clone());
            }
            return response;
          });
        }),
      ),
    );
  }
});
