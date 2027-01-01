/* Keeps the game playable offline once it has loaded one time. Bump VERSION, and ?v= here and in index.html, when a file changes. */
const VERSION = 'survival-4';
const FILES = ['./', 'index.html', 'data.js?v=4', 'names.js?v=4', 'art.js?v=4', 'icons.js?v=4', 'skin-names.js?v=4', 'skins.js?v=4', 'flights.js?v=4', 'themes.js?v=4', 'game.js?v=4', 'favicon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Network first so updates arrive at once, the cache when offline. Fonts are cached as they load. */
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const ours = url.origin === location.origin && url.pathname.startsWith(new URL('./', location).pathname);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ours && !font) return;
  e.respondWith(fetch(request).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(request, copy)); }
    return res;
  }).catch(() => caches.match(request, { ignoreSearch: true }).then(hit => hit || Response.error())));
});
