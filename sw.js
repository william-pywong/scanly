const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',
  'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js'
];
let cacheName = 'scanly-unknown';
let cacheReady = null;

const getCacheName = () => {
  if (cacheReady) return cacheReady;
  cacheReady = fetch('./manifest.webmanifest', { cache: 'no-store' })
    .then(response => response.json())
    .then(manifest => {
      cacheName = 'scanly-' + (manifest.version || 'unknown');
      return cacheName;
    })
    .catch(() => {
      cacheName = cacheName || 'scanly-unknown';
      return cacheName;
    });
  return cacheReady;
};

const cacheAppShell = name => caches.open(name).then(cache =>
  Promise.all(APP_SHELL.map(url => cache.add(url).catch(() => null)))
);
const removeOldCaches = currentName => caches.keys().then(keys =>
  Promise.all(keys.filter(key => key.indexOf('scanly-') === 0 && key !== currentName).map(key => caches.delete(key)))
);

self.addEventListener('install', event => {
  event.waitUntil(getCacheName().then(cacheAppShell));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(getCacheName().then(removeOldCaches));
  self.clients.claim();
});

self.addEventListener('message', event => {
  if (!event.data || event.data.type !== 'SYNC_VERSION' || !event.data.version) return;
  const nextCache = 'scanly-' + event.data.version;
  event.waitUntil(cacheAppShell(nextCache).then(() => removeOldCaches(nextCache)).then(() => {
    cacheName = nextCache;
    cacheReady = Promise.resolve(nextCache);
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: 'VERSION_SYNCED', version: event.data.version });
    }
  }));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.pathname.indexOf('/manifest.webmanifest') !== -1) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(getCacheName().then(() => caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (response && response.ok && response.type !== 'opaque' && requestUrl.protocol.indexOf('http') === 0) {
        const copy = response.clone();
        caches.open(cacheName).then(cache => cache.put(event.request, copy)).catch(() => null);
      }
      return response;
    }).catch(error => {
      if (event.request.mode === 'navigate') return caches.match('./index.html');
      throw error;
    });
  })));
});
