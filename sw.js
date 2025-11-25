// Service Worker mínimo para que el sitio califique como PWA

self.addEventListener("install", (event) => {
  console.log("SW: instalado");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("SW: activado");
  return self.clients.claim();
});// Service Worker para GitHub Pages
const CACHE_NAME = 'geo-pwa-v1';

self.addEventListener("install", (event) => {
  console.log("SW: instalado");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("SW: activado");
  return self.clients.claim();
});

// Cachear recursos esenciales para funcionamiento offline
self.addEventListener('fetch', (event) => {
  // Para GitHub Pages, necesitamos manejar las rutas relativas
  if (event.request.url.includes(location.origin)) {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request);
      })
    );
  }
});