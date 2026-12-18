const CACHE_NAME = "arab-kelas-viii-v10";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/assets/logo.svg",
  "/assets/css/style.css",
  "/assets/css/theme3d.css",
  "/assets/js/config.js",
  "/assets/js/data.js",
  "/assets/js/storage.js",
  "/assets/js/api.js",
  "/assets/js/app.js",
  "/assets/js/content.js",
  "/assets/js/audio.js",
  "/assets/js/classroom.js",
  "/assets/js/games.js",
  "/assets/js/art.js",
  "/assets/js/teacher-dashboard.js",
  "/assets/js/supabase-client.js",
  "/assets/js/units/hobi.js",
  "/assets/js/units/olahraga.js",
  "/assets/js/units/profesi.js",
  "/assets/js/units/kesehatan.js",
  "/audio/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  // Audio memakai Range request (Safari); biarkan jaringan/browser yang menangani.
  if (event.request.headers.has("range") || url.pathname.startsWith("/audio/clips/") || url.pathname.startsWith("/assets/img/")) return;
  event.respondWith(caches.match(event.request).then((cached) => {
    if (cached) return cached;
    return fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match("/index.html"));
  }));
});
