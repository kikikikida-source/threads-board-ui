/* threads-board-ui — minimal service worker (makes the page installable as a PWA). */
/* CACHE_VERSION: bump whenever the UI changes so returning mobile/PWA users get the new look immediately. */
const CACHE_VERSION = "threads-board-ui-v2026-12-27-liquid-glass";
const CACHE_PREFIX = "threads-board-ui-";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_VERSION)
            .map((k) => caches.delete(k))
        );
      } catch (e) {}
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", () => {
  /* network as usual; having a fetch handler is what the browser's installability check needs */
});
