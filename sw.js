// Primero internet (para recibir cambios); sin internet, la última versión guardada.
const CAJA = 'mpe-2';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'voces/nina-t-fabrica.mp3', 'voces/nina-t-recetas.mp3', 'voces/nina-t-compras.mp3', 'voces/nina-t-dinero.mp3', 'voces/nina-t-ahorros.mp3', 'voces/nina-t-premios.mp3', 'voces/nina-t-empresa.mp3', 'voces/nino-t-fabrica.mp3', 'voces/nino-t-recetas.mp3', 'voces/nino-t-compras.mp3', 'voces/nino-t-dinero.mp3', 'voces/nino-t-ahorros.mp3', 'voces/nino-t-premios.mp3', 'voces/nino-t-empresa.mp3', 'voces/nina-elige.mp3','voces/nina-hola.mp3','voces/nina-fabrica.mp3','voces/nina-recetas.mp3','voces/nina-compras.mp3','voces/nina-dinero.mp3','voces/nina-ahorros.mp3','voces/nina-premios.mp3','voces/nina-empresa.mp3','voces/nina-adulto.mp3','voces/nina-bocina.mp3','voces/nina-fin.mp3','voces/nina-inicio.mp3','voces/nina-insignia.mp3','voces/nina-semana.mp3','voces/nina-aprobado.mp3','voces/nina-venta.mp3','voces/nina-meta.mp3','voces/nino-hola.mp3','voces/nino-fabrica.mp3','voces/nino-recetas.mp3','voces/nino-compras.mp3','voces/nino-dinero.mp3','voces/nino-ahorros.mp3','voces/nino-premios.mp3','voces/nino-empresa.mp3','voces/nino-adulto.mp3','voces/nino-bocina.mp3','voces/nino-fin.mp3','voces/nino-inicio.mp3','voces/nino-insignia.mp3','voces/nino-semana.mp3','voces/nino-aprobado.mp3','voces/nino-venta.mp3','voces/nino-meta.mp3'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CAJA).then(c => c.addAll(ARCHIVOS))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.status === 200) { const copia = r.clone(); caches.open(CAJA).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
