/* Keeps an offline copy of the game. VERSION is written by tools/release.js: when it changes, phones
   download the new version in the background and show "Update available". */
const VERSION = '2026-12-30-e249862';
const CACHE = 'busloop-' + VERSION;
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/baloo-2-latin-600-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  // ?v= gets past any older copy still held by the web host
  await Promise.all(FILES.map(async f => {
    const r = await fetch(f + '?v=' + VERSION, {cache: 'reload'});
    if (!r.ok) throw new Error(f + ' ' + r.status);
    await cache.put(f, r);
  }));
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('busloop-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = e.request.mode === 'navigate' ? await cache.match('./') : await cache.match(e.request, {ignoreSearch: true});
    return hit || fetch(e.request);
  })());
});
