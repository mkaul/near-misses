// Service Worker: Offline-Betrieb. Bei Änderungen an Dateien VERSION erhöhen: python3 bump-version.py
const VERSION = "v18";
const CACHE = "near-misses-" + VERSION;
const PRECACHE = [
  "./", "index.html", "case-form.html", "manifest.webmanifest",
  "dialog.html", "dialog/app.js", "dialog/engine.js", "dialog/richtext.js", "dialog/fallubung.js", "dialog/diagnose.js", "dialog/proben-buddha.js", "dialog/proben-christ.js", "dialog/proben-islam.js", "dialog/proben-nonduality.js", "dialog/unterscheidung.js", "dialog/paare.js", "dialog/kant.js",
  "map-buddha.html", "map-christ.html", "map-islam.html", "map-nonduality.html",
  "map-editor/index.html", "map-editor/app.js", "map-editor/landkarte.js", "map-editor/maps-embedded.js",
  "map-editor/maps/index.json", "map-editor/maps/faelle.json", "map-editor/maps/buddha.json",
  "map-editor/maps/christ.json", "map-editor/maps/islam.json", "map-editor/maps/nonduality.json",
  "map-editor/maps/software.json",
  "assets/thumb-buddha.svg", "assets/thumb-christ.svg", "assets/thumb-editor.svg",
  "assets/thumb-islam.svg", "assets/thumb-nonduality.svg", "assets/thumb-software.svg",
  "icons/icon.svg", "icons/favicon.ico", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("near-misses-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  // Nur eigene Dateien und Google Fonts cachen; externe Links (Wikipedia usw.) laufen normal.
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (sameOrigin) {
      // Eigene Dateien: zuerst das Netz, damit neue Inhalte sofort ankommen; offline aus dem Cache.
      try {
        const res = await fetch(req, { cache: "no-cache" });
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (_) {
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") return (await cache.match("index.html")) || Response.error();
        return Response.error();
      }
    }
    // Google Fonts: Stale-while-revalidate, sofort aus dem Cache, im Hintergrund aktualisieren.
    const cached = await cache.match(req);
    const refresh = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(refresh); return cached; }
    return (await refresh) || Response.error();
  })());
});
