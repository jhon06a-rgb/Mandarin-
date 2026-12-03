/* Service worker: la app funciona sin conexión.
   - Archivos de la app: red primero, caché de respaldo (así siempre ves la última versión si hay internet).
   - hanzi-writer y los trazos de cada carácter (cdn.jsdelivr.net): caché primero; se descargan al instalar.
   - Fuentes de Google: se sirven de caché y se actualizan en segundo plano. */
const APP = 'mandarin-canton-v5';
const CDN = 'mandarin-canton-cdn-v1';   // separado: no se borra al actualizar la app
const FILES = ['./', 'index.html', 'css/styles.css', 'js/content.js', 'js/dialogos.js', 'js/clases.js', 'js/tonos.js', 'js/grabador.js', 'js/pizarra.js', 'js/escribir.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
const HW_LIB = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
const HW_DATA = ch => `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${ch}.json`;

// Lista de caracteres de la vista Escribir (desde content.js)
let CHARS = [];
try {
  self.window = self;
  importScripts('js/content.js');
  CHARS = [...new Set((self.CONTENT?.escribir || []).flatMap(w => [...w.zh]))];
} catch (e) {}

async function precacheCdn() {
  const c = await caches.open(CDN);
  const urls = [HW_LIB, ...CHARS.map(HW_DATA)];
  const have = new Set((await c.keys()).map(r => r.url));
  const res = await Promise.allSettled(urls.filter(u => !have.has(new Request(u).url)).map(async u => {
    const r = await fetch(u, { mode: 'cors' });
    if (r.ok) await c.put(u, r);
  }));
  return { total: urls.length, failed: res.filter(x => x.status === 'rejected').length };
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(APP);
    await c.addAll(FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== APP && k !== CDN).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => precacheCdn().catch(() => {}))); // si falla (sin internet), se reintenta desde Ajustes
});

self.addEventListener('message', e => {
  if (e.data?.type === 'precache') {
    e.waitUntil(precacheCdn().then(r => e.source?.postMessage({ type: 'precached', ...r }))
      .catch(() => e.source?.postMessage({ type: 'precached', total: 0, failed: -1 })));
  }
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    // Red primero, pero si la red tarda más de 3 s (mala señal en el mercado) se sirve la copia guardada.
    e.respondWith((async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      const net = fetch(req).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(APP).then(c => c.put(req, copy)); }
        return r;
      });
      if (!cached) return net.catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
      net.catch(() => {});
      return Promise.race([net.catch(() => cached), new Promise(res => setTimeout(() => res(cached), 3000))]);
    })());
    return;
  }

  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.open(CDN).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') c.put(req.url, r.clone());
      return r;
    }))));
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CDN).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
