/* The Divine Gurukul service worker — z166.
   Offline reading: app shell precached; opened books cache-first;
   unversioned assets stale-while-revalidate so fixes arrive;
   videos never cached (range playback + size); static topic/policy
   pages never stored as the app shell. */
const C = "dg-v20261220z178";
const SHELL = ["/", "/offline.html", "/manifest.webmanifest",
  "/icons/icon-192-v4.png", "/icons/icon-512-v4.png",
  "/assets/dg-big.css?v=20261220z165", "/assets/dg-polish.css?v=20261220z166",
  "/assets/hero-sunrise-480.webp?v=20261220z166"];
const NO_SHELL = /^\/(contact|terms|refund|shipping|privacy|offline\.html|topics\/|ads\.txt|sitemap\.xml|robots\.txt)/;
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C)
    .then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (_) {}
    }
    const ks = await caches.keys();
    await Promise.all(ks.filter((k) => k !== C && k.startsWith("dg-v")).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type !== "dg-cache-urls" || !Array.isArray(d.urls)) return;
  const port = e.ports && e.ports[0];
  const urls = d.urls.filter((u) => typeof u === "string" && u.startsWith("/assets/") && !u.endsWith(".mp4"));
  const work = caches.open(C).then((c) =>
    Promise.all(urls.map((u) => c.add(u))).then(() => true, () => false));
  e.waitUntil(work.then((ok) => { if (port) port.postMessage({ ok }); }));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (/\.(mp4|webm|mov)$/i.test(u.pathname)) return; /* guru videos: HTTP range, no SW cache */
  if (r.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const preload = await e.preloadResponse;
        const res = preload || await fetch(r);
        if (res.ok && !NO_SHELL.test(u.pathname)) {
          const cp = res.clone();
          caches.open(C).then((c) => c.put("/", cp));
        }
        return res;
      } catch (_) {
        return (await caches.match("/")) || (await caches.match("/offline.html")) || Response.error();
      }
    })());
    return;
  }
  if (u.pathname.startsWith("/assets/") || u.pathname.startsWith("/icons/")) {
    const versioned = u.search.includes("v=");
    e.respondWith(caches.open(C).then(async (c) => {
      const hit = await c.match(r);
      const net = fetch(r).then((res) => {
        if (res.ok) c.put(r, res.clone());
        return res;
      }).catch(() => hit);
      /* Versioned files never change: cache-first. Unversioned: serve
         instantly, refresh quietly for next visit. */
      return hit ? (versioned ? hit : (e.waitUntil(net.catch(() => {})), hit)) : net;
    }));
  }
});
