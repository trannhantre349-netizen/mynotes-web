// ============================================================
// My Notes Service Worker — App Shell offline + PWA
// Chi cache static cung origin + CDN; API Worker luon Network Only.
// ============================================================
const CACHE_NAME = "mynotes-shell-v13";
const API_ORIGIN = "https://mynotes-api.trannhantre349.workers.dev";

// App Shell toi thieu — KHONG pre-cache it-ccna/ hay uploads/
const PRECACHE_URLS = [
  "./",
  "index.html",
  "login.html",
  "css/notion-theme.css",
  "js/purify.min.js",
  "favicon.ico",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "vendor/ckeditor/ckeditor.js",
  "vendor/ckeditor/ckeditor.css",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // API Worker: NETWORK ONLY — tuyet doi khong cache response API
  if (url.origin === API_ORIGIN) return;

  // Dieu huong HTML: Network First, fallback Cache (luon nhan code moi khi co mang)
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
    return;
  }

  // Static CSS/JS/Font/Anh (ke ca CDN): Stale-While-Revalidate
  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      const fetching = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetching;
    })()
  );
});
