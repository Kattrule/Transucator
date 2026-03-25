const CACHE_NAME = 'translator-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Installera och spara filer i cachen
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Hämta filer från cachen om vi är offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
