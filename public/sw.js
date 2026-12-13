/* Arya Sadbhavana service worker: offline shell + cached images.
   Bump VERSION to invalidate old caches after changes. */
const VERSION = "v1";
const STATIC = `static-${VERSION}`;
const IMAGES = `images-${VERSION}`;
const PAGES = `pages-${VERSION}`;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(STATIC).then((c) => c.addAll(["/offline.html", "/icons/icon.svg"])));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => ![STATIC, IMAGES, PAGES].includes(k)).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache the CMS studio, API routes or Sanity API calls.
  if (url.pathname.startsWith("/studio") || url.pathname.startsWith("/api") || url.hostname.endsWith("api.sanity.io")) return;

  // Pages: network first, fall back to cache, then offline page.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy));
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/offline.html"))),
    );
    return;
  }

  // Next static assets: cache first (they are content-hashed).
  if (url.pathname.startsWith("/_next/static/")) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(STATIC).then((c) => c.put(req, copy));
            return res;
          }),
      ),
    );
    return;
  }

  // Sanity CDN + optimized images: stale-while-revalidate, bounded size.
  if (url.hostname === "cdn.sanity.io" || url.pathname.startsWith("/_next/image")) {
    e.respondWith(
      caches.open(IMAGES).then(async (cache) => {
        const hit = await cache.match(req);
        const net = fetch(req)
          .then(async (res) => {
            if (res.ok) {
              await cache.put(req, res.clone());
              const keys = await cache.keys();
              if (keys.length > 120) await cache.delete(keys[0]);
            }
            return res;
          })
          .catch(() => hit);
        return hit || net;
      }),
    );
  }
});
