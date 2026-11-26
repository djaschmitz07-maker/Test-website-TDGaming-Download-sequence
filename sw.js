const CACHE_NAME = 'td-gaming-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './Image%20folder/TD%20Gaming%20icon/TDGaming%20Icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
