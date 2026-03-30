const CACHE_NAME = "taskly-v1";

self.addEventListener("install", (event) => {
  console.log("Service Worker installing...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        "/",          // VERY IMPORTANT
        "/index.html"
      ]);
    }).catch((err) => {
      console.error("Cache failed:", err);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});