/* The Divine Gurukul service worker — z189.
   Offline reading: app shell precached; opened books cache-first;
   unversioned assets stale-while-revalidate so fixes arrive;
   videos and streaming manifests never cached (range playback + size);
   static topic/policy pages never replace the app shell. */
const C = "dg-v20261220z193";
const CORE_SHELL = ["/", "/offline.html"];
const SHELL = ["/manifest.webmanifest",
  "/icons/icon-192-v4.png", "/icons/icon-512-v4.png",
  "/assets/dg-big.css?v=20261220z165", "/assets/dg-polish.css?v=20261220z166",
  "/assets/hero-sunrise-480.webp?v=20261220z166"];
const NO_SHELL = /^\/(contact|terms|refund|shipping|privacy|offline\.html|topics\/|ads\.txt|sitemap\.xml|robots\.txt)/;
const MEDIA = /\.(mp4|webm|mov|m4v|mkv|avi|m3u8|mpd)$/i;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(C)
    .then((c) => c.addAll(CORE_SHELL)
      .then(() => Promise.allSettled(SHELL.map((u) => c.add(u)))))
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
  const urls = d.urls.flatMap((value) => {
    if (typeof value !== "string") return [];
    try {
      const u = new URL(value, self.location.origin);
      if (u.origin !== self.location.origin) return [];
      if (!u.pathname.startsWith("/assets/") || MEDIA.test(u.pathname)) return [];
      return [u.href];
    } catch (_) {
      return [];
    }
  });

  const work = caches.open(C).then(async (c) => {
    if (!urls.length) return true;
    const results = await Promise.allSettled(urls.map((u) => c.add(u)));
    return results.every((result) => result.status === "fulfilled");
  }).catch(() => false);

  e.waitUntil(work.then((ok) => { if (port) port.postMessage({ ok }); }));
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;

  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.headers.has("Range") || MEDIA.test(u.pathname)) {
    return; /* Video and streaming requests use HTTP range playback, no SW cache. */
  }

  if (r.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const preload = await e.preloadResponse;
        const res = preload || await fetch(r);
        if (!res || !res.ok) throw new Error("Navigation fetch failed");
        return res;
      } catch (_) {
        const cache = await caches.open(C);
        if (!NO_SHELL.test(u.pathname)) {
          return (await cache.match("/")) || (await cache.match("/offline.html")) || Response.error();
        }
        return (await cache.match("/offline.html")) || Response.error();
      }
    })());
    return;
  }

  if (u.pathname.startsWith("/assets/") || u.pathname.startsWith("/icons/")) {
    const versioned = u.searchParams.has("v");
    e.respondWith(caches.open(C).then(async (c) => {
      const hit = await c.match(r);

      const refresh = async () => {
        try {
          const res = await fetch(r);
          if (res.ok) await c.put(r, res.clone());
          return res.ok ? res : (hit || res);
        } catch (_) {
          return hit;
        }
      };

      /* Versioned files never change: cache-first. Unversioned: serve
         instantly, refresh quietly for next visit. */
      if (hit) {
        if (versioned) return hit;
        e.waitUntil(refresh());
        return hit;
      }

      const res = await refresh();
      if (res) return res;
      return Response.error();
    }));
  }
});
