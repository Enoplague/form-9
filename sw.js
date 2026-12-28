// Offline copy of the app. Network first, so a new version shows up the next time you open it online.
// Python for the lessons is kept in its own cache, so an app update doesn't download it again. Other apps on the same address keep their caches.
const CACHE = "form9-89a40bfd85", PY = "form9-python-794a3136ee", FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => caches.open(PY)).then(async c => { if (!await c.match("./python.pack")) await c.add("./python.pack").catch(() => {}); })); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("form9-") && k !== CACHE && k !== PY).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // GitHub sync and calendars always go to the network
  if (u.pathname.endsWith("/python.pack")) return e.respondWith(caches.open(PY).then(async c => await c.match("./python.pack") || fetch(e.request).then(r => { if (r.ok) c.put("./python.pack", r.clone()); return r; })));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
