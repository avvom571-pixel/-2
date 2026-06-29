const CACHE_NAME = "app-cache-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./constitution.json" // Важно! Теперь JSON тоже сохраняется в кэш браузера
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    }).catch(() => {
      // Заглушка на случай полного отсутствия сети и кэша
    })
  );
});