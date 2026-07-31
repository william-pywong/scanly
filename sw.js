const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
let cacheName = 'scanly-unknown';

const getCacheName = () => fetch('./manifest.webmanifest', { cache: 'no-store' })
  .then(response => response.json())
  .then(manifest => {
    cacheName = `scanly-${manifest.version || 'unknown'}`;
    return cacheName;
  });

const cacheAppShell = name => caches.open(name).then(cache => cache.addAll(APP_SHELL));
const removeOldCaches = currentName => caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('scanly-') && key !== currentName).map(key => caches.delete(key))));

self.addEventListener('install', event => {
  event.waitUntil(getCacheName().then(cacheAppShell));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(getCacheName().then(removeOldCaches));
  self.clients.claim();
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'SYNC_VERSION' || !event.data.version) return;
  const nextCache = `scanly-${event.data.version}`;
  event.waitUntil(cacheAppShell(nextCache).then(() => removeOldCaches(nextCache)).then(() => {
    cacheName = nextCache;
    return event.source?.postMessage({ type: 'VERSION_SYNCED', version: event.data.version });
  }));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).pathname.endsWith('/manifest.webmanifest')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (event.request.url.startsWith(self.location.origin)) {
      const copy = response.clone();
      caches.open(cacheName).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
