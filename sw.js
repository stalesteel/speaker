// Nett først: med dekning hentes alltid nyeste versjon.
// Uten dekning brukes sist lagrede kopi. Ingen versjonsnummer å huske.
const CACHE = 'speaker';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, {cache: 'no-cache'});
      if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return (await c.match(e.request, {ignoreSearch: true})) || (await c.match('./')) || Response.error();
    }
  })());
});
