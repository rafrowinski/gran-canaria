const CACHE = 'gc-shell-v1';
const RUNTIME = 'gc-runtime-v1';
const CORE = [
  './',
  './index.html',
  './wyspa.html',
  './engine.js',
  './style.css',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './qr.svg',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE && k !== RUNTIME).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // strony: najpierw sieć (świeża wersja), offline -> ta sama strona z cache (index jako ostateczność)
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch:true})
      .then(hit => hit || caches.match('./index.html'))));
    return;
  }
  // własne pliki: cache, w tle odświeżenie
  if (url.origin === location.origin) {
    e.respondWith(caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // kafelki OSM, zdjęcia, API wiki/commons, CDN: cache-first z douzupełnianiem
  const cacheable = ['tile.openstreetmap.org','upload.wikimedia.org',
    'en.wikipedia.org','commons.wikimedia.org','cdnjs.cloudflare.com'].some(h => url.hostname.endsWith(h));
  if (cacheable) {
    e.respondWith(caches.match(e.request).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(RUNTIME).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
