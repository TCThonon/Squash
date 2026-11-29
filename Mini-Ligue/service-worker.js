// Migration vers le Service Worker global /Squash/service-worker.js.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => {
  event.waitUntil(self.registration.unregister());
});
