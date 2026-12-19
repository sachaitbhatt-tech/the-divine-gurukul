/* The Divine Gurukul service worker.
   Offline reading: the app shell ("/") is precached and refreshed on every
   successful navigation, and /assets/ (scripts + opened book JSON) are
   cache-first, so a book opened once can be reopened with no network.
   Policy pages are never stored as the app shell. */
const C = "dg-v20261219z132";
const POLICY = ["/contact", "/terms", "/refund", "/shipping", "/privacy", "/offline.html"];
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(C).then((c) =>
      Promise.allSettled([
        c.add("/"),
        c.add("/offline.html"),
        c.add("/manifest.webmanifest"),
        c.add("/icons/icon-192-v2.png"),
        c.add("/icons/icon-512-v2.png"),
      ])
    ).then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== C && k.startsWith("dg-v")).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
/* The app asks the worker to keep an opened book for offline reading:
   {type:"dg-cache-urls", urls:[...]} -> replies {ok:true|false} on the port.
   Only same-origin /assets/ URLs are cached. */
self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type !== "dg-cache-urls" || !Array.isArray(d.urls)) return;
  const port = e.ports && e.ports[0];
  const urls = d.urls.filter((u) => typeof u === "string" && u.startsWith("/assets/"));
  const work = caches.open(C).then((c) =>
    Promise.all(urls.map((u) => c.add(u))).then(() => true, () => false)
  );
  e.waitUntil(work.then((ok) => { if (port) port.postMessage({ ok }); }));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== self.location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(
      fetch(r)
        .then((res) => {
          if (res.ok && !POLICY.includes(u.pathname)) {
            const cp = res.clone();
            caches.open(C).then((c) => c.put("/", cp));
          }
          return res;
        })
        .catch(async () =>
          (await caches.match("/")) || (await caches.match("/offline.html")) || Response.error()
        )
    );
    return;
  }
  if (u.pathname.startsWith("/assets/") || u.pathname.startsWith("/icons/")) {
    e.respondWith(
      caches.match(r).then((h) =>
        h ||
        fetch(r).then((res) => {
          if (res.ok) {
            const cp = res.clone();
            caches.open(C).then((c) => c.put(r, cp));
          }
          return res;
        })
      )
    );
  }
});
