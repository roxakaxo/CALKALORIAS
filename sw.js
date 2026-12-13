/* CALKALORIAS: funciona sin conexión. Cambia VERSION cuando actualices los archivos. */
const VERSION = 'calkalorias-v13';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png',
  './sc-add.png', './sc-agua.png', './sc-scan.png', './sc-rec.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Archivos de la app: primero red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => { if (!url.search && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
        // Sin conexión: la copia guardada (los atajos del icono llevan «?a=…», se ignora para encontrarla).
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Tipografía y lector de códigos: se guardan la primera vez para usarlos sin conexión.
  if (/(^|\.)fonts\.(googleapis|gstatic)\.com$|(^|\.)unpkg\.com$|(^|\.)cdn\.jsdelivr\.net$/.test(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
      }))
    );
  }
  // Open Food Facts y Google Gemini van siempre a la red (no se guardan).
});

// Al tocar una notificación (recordatorio de agua), abre o enfoca la app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
