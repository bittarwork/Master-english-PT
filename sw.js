// Offline support: network first so updates arrive, cache as fallback.
const CACHE = "svu-en-bank-v5";
const SHELL = [
  "./",
  "index.html",
  "guide.html",
  "grammar.html",
  "assets/app.css",
  "assets/app.js",
  "assets/grammar-ui.js",
  "assets/icon.svg",
  "data/questions.js",
  "data/vocab.js",
  "data/grammar.js",
  "manifest.webmanifest",
];

// Pre-cache the app shell on install.
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Drop caches from older versions.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve GET requests from network, store a copy, fall back to cache offline.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((hit) => hit || caches.match("index.html")))
  );
});
