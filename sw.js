/* Newest version first, saved copy when offline. */
const CACHE = 'bb-2', FILES = ['./', 'index.html', 'config.js', 'stats.js', 'fonts.css', 'fonts/bagel.woff2', 'fonts/figtree-400.woff2', 'fonts/figtree-600.woff2', 'fonts/figtree-800.woff2', 'icon.png', 'manifest.json'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('bb-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(u.origin + u.pathname, c)); } return r; }).catch(() => caches.match(u.origin + u.pathname).then((r) => r || Response.error())));
});
