// Change VERSION on every deploy so users get the update prompt.
const VERSION = 'oikos-sos-2027-01-02-11';
const ASSETS = ['./', './index.html', './qrcode.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-512-maskable.png', '../icons/icon.svg'];

self.addEventListener('install', e => {
  self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (new URL(req.url).pathname.endsWith('/manifest.json')) { e.respondWith(fetch(req).catch(() => caches.match('./manifest.json'))); return; }
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isHTML) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res;
    }).catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
  }
});
