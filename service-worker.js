self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Minimaler Fetch-Handler (kein Cache)
self.addEventListener("fetch", (event) => {
  // Leave empty – keeps PWA simple and fast
});
