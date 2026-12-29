/* GymBuddy – Offline-Cache. Bei Änderungen an den Dateien die Versionsnummer erhöhen. */
const CACHE = "gymbuddy-v34";
const MEDIA = "gymbuddy-media"; /* Übungsbilder: bleiben über Versionswechsel erhalten */
const CACHE_3D = "gymbuddy-3d-1"; /* 3D-Modelle: Nummer nur erhöhen, wenn sich Dateien in 3d/ ändern (auch in d3Preload in index.html) */
const MEDIA_HOST = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/";
const ASSETS = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== MEDIA && k !== CACHE_3D).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* 3D-Modelle und Übungsbilder: einmal laden, danach immer aus dem Cache (auch offline).
   Eigene Dateien: sofort aus dem Cache, im Hintergrund aktualisieren. Google-Anfragen gehen immer ins Netz. */
self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === "GET" && req.url.startsWith(MEDIA_HOST)) {
    e.respondWith(caches.open(MEDIA).then(async cache => {
      const hit = await cache.match(req.url);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === "opaque") cache.put(req.url, res.clone());
      return res;
    }).catch(() => Response.error()));
    return;
  }
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(new URL("3d/", self.registration.scope).pathname)) {
    e.respondWith(caches.open(CACHE_3D).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.status === 200) e.waitUntil(cache.put(url.origin + url.pathname, res.clone()).catch(() => {}));
      return res;
    }).catch(() => Response.error()));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    const res = await fresh;
    return res || (req.mode === "navigate" ? cache.match("./index.html") : Response.error());
  }));
});
