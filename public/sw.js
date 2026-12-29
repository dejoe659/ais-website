// Offline support. Pages always come from the network first, so edits show immediately.
const CACHE = "site-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then(async (cache) => {
    const page = await fetch("/offline", { cache: "reload" });
    const html = await page.clone().text();
    await cache.put("/offline", page);
    // Keep the offline page styled even on a first visit.
    const assets = [...new Set(html.match(/\/_next\/static\/[^"\\ )]+\.(?:css|woff2)/g) || [])];
    await Promise.allSettled(assets.map((url) => cache.add(url)));
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const save = async (request, response) => {
  if (response.ok) await (await caches.open(CACHE)).put(request, response.clone());
  return response;
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // Never touch form submissions, the admin area or other websites.
  if (request.method !== "GET" || url.origin !== location.origin || /^\/(admin|api)(\/|$)/.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then((r) => save(request, r))
      .catch(async () => (await caches.match(request)) || (await caches.match("/offline")) || Response.error()));
  } else if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((r) => save(request, r))));
  } else if (request.destination === "image" || request.destination === "font") {
    event.respondWith(fetch(request).then((r) => save(request, r)).catch(async () => (await caches.match(request)) || Response.error()));
  }
});
