/* threads-board-ui — minimal service worker (makes the page installable as a PWA). */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  /* network as usual; having a fetch handler is what the browser's installability check needs */
});
