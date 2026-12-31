const CACHE = 'recettes-v1.9.2-r1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([
    './', './index.html', './style.css', './script.js', './script.js?rev=2', './script.js?rev=3', './script.js?rev=4', './script.js?rev=5', './script.js?rev=6', './script.js?rev=7', './script.js?rev=9',
    './gallery.css', './gallery.js', './catalogue.json', './manifest.json', './icon-192.png', './icon-512.png'
  ].map(url => new Request(url, { cache: 'reload' })))));
});
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('recettes-') && k !== CACHE).map(k => caches.delete(k))
  )));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, new URL(e.request.url).pathname.endsWith('/script.js') ? { cache: 'no-cache' } : undefined).then(r => {
    if (r.ok) {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
