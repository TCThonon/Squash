
const CACHE_NAME = "tc-thonon-pwa-v38";
const BASE = "/Squash/";

const FILES_TO_CACHE = [
  "/Squash/",
  "/Squash/index.html",
  "/Squash/Mini-Ligue/",
  "/Squash/Mini-Ligue/index.html",
  "/Squash/Mini-Ligue/Infos/",
  "/Squash/Mini-Ligue/Infos/index.html",
  "/Squash/Mini-Ligue/RGPD/",
  "/Squash/Mini-Ligue/RGPD/index.html",
  "/Squash/Mini-Ligue/Dashboards/",
  "/Squash/Mini-Ligue/Dashboards/index.html",
  "/Squash/Mini-Ligue/Saisie/",
  "/Squash/Mini-Ligue/Saisie/index.html",
  "/Squash/Mini-Ligue/Saisie/Arbitrage/",
  "/Squash/Mini-Ligue/Saisie/Arbitrage/index.html",
  "/Squash/Mini-Ligue/SignInSignOut/",
  "/Squash/Mini-Ligue/SignInSignOut/index.html",
  "/Squash/Tournois/",
  "/Squash/Tournois/index.html",
  "/Squash/Tournois/Dashboards/",
  "/Squash/Tournois/Dashboards/index.html",
  "/Squash/Tournois/Saisie/",
  "/Squash/Tournois/Saisie/index.html",
  "/Squash/Tournois/Saisie/Arbitrage/",
  "/Squash/Tournois/Saisie/Arbitrage/index.html",
  "/Squash/Tournois/SignInSignOut/",
  "/Squash/Tournois/SignInSignOut/index.html",
  "/Squash/shared/navigation.js",
  "/Squash/shared/navigation.css",
  "/Squash/manifest.webmanifest",
  "/Squash/assets/images/Mini-Ligue/home.png",
  "/Squash/assets/icons/icon-192.png",
  "/Squash/assets/icons/icon-512.png",
  "/Squash/assets/icons/TC-Thonon-Squash-Logo.png",
  "/Squash/assets/icons/TC-Thonon-Squash-Logo.png?v=27"
];

// Installation : sauvegarder les fichiers essentiels.
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE.map(url => new Request(url, {cache: "reload"}))))
      .then(() => self.skipWaiting())
  );
});

// Activation : supprimer les anciens caches PWA.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names
          .filter(name =>
            name.startsWith("tc-thonon-pwa-") &&
            name !== CACHE_NAME
          )
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

// Intercepter les requêtes de la PWA.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(BASE)
  ) {
    return;
  }

  // Navigation : réseau d'abord, cache en secours.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then(cache =>
              cache.put(request, copy)
            )
          );
        }
        return response;
      }).catch(async () => {
        return (await caches.match(request)) ||
               (await caches.match(url.pathname)) ||
               new Response("Page indisponible hors ligne.", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}});
      })
    );
    return;
  }

  // Ressources : cache d'abord.
  event.respondWith(
    caches.match(request).then(cached =>
      cached || fetch(request)
    )
  );
});

