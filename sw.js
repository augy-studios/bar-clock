const CACHE = "barclock-offline-v4";

const ASSETS = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/liquid-glass.css",
  "/liquid-glass.js",
  "/glass-blobs.js",
  "/glass-page.js",
  "/glass.js",
  "/barclockicon-192.png",
  "/barclockicon-512.png",
  "/favicon.ico",
  "/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request).then((response) => {
        // Error pages are never saved, or an outage would show again on the
        // next visit. Opaque ones (fonts from another site) hide their status.
        if (response.ok || response.type === "opaque") {
          const clone = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
