/* The Divine Gurukul service worker — z195.
   Keeps the resilient precache/offline behaviour from the live z193
   worker, with one critical navigation fix:

   Top-level navigation requests use redirect:"manual", so fetching
   one whose URL the server redirects (Cloudflare Pages clean URLs:
   /topics/gita-hindi-arth.html -> 308 -> /topics/gita-hindi-arth,
   /lectures -> 301 -> /pathshala) yields an "opaqueredirect"
   response with ok === false. The z193 worker threw on !ok and, for
   static pages such as /topics/*, fell through to Response.error()
   — the browser shows that as ERR_FAILED. Redirect responses must
   be handed back untouched so the browser follows them itself, and
   real non-OK responses (404 etc.) must be returned as-is; the
   offline fallback is only for genuine network failure. */
const CACHE_NAME = "dg-v20261224z288";
const CORE_SHELL_URLS = ["/", "/offline.html"];
const OPTIONAL_SHELL_URLS = [
  "/manifest.webmanifest",
  "/icons/icon-192-v4.png",
  "/icons/icon-512-v4.png",
  "/assets/dg-big.css?v=20261220z165",
  "/assets/dg-polish.css?v=20261220z166",
  "/assets/hero-sunrise-480.webp?v=20261220z166"
];
const STATIC_PAGE_PATTERN =
  /^\/(contact|terms|refund|shipping|privacy|offline\.html|topics\/|ads\.txt|sitemap\.xml|robots\.txt)/;
const MEDIA_FILE_PATTERN = /\.(mp4|webm|mov|m4v|mkv|avi|m3u8|mpd)$/i;

function openCache() { return caches.open(CACHE_NAME); }

async function precacheShell() {
  const cache = await openCache();
  /* Resilient: one failed URL must not fail the whole install. */
  await Promise.allSettled(
    CORE_SHELL_URLS.concat(OPTIONAL_SHELL_URLS).map((url) => cache.add(url))
  );
}

async function enableNavigationPreload() {
  if (!self.registration.navigationPreload) return;
  try { await self.registration.navigationPreload.enable(); } catch (_) {}
}

async function removeOldCaches() {
  const names = await caches.keys();
  await Promise.all(
    names.filter((n) => n !== CACHE_NAME && n.startsWith("dg-v"))
      .map((n) => caches.delete(n))
  );
}

function isMediaRequest(request, url) {
  return request.headers.has("Range")
    || MEDIA_FILE_PATTERN.test(url.pathname)
    || url.pathname.includes("/videos/");
}

function isAllowedBookAsset(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value, self.location.origin);
    if (url.origin !== self.location.origin) return null;
    if (!url.pathname.startsWith("/assets/") || MEDIA_FILE_PATTERN.test(url.pathname)) return null;
    return url.href;
  } catch (_) { return null; }
}

async function cacheRequestedUrls(urls) {
  if (!urls.length) return true;
  const cache = await openCache();
  const results = await Promise.allSettled(urls.map((url) => cache.add(url)));
  return results.every((r) => r.status === "fulfilled");
}

function offlineFallbackResponse() {
  return new Response(
    "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
    "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
    "<title>The Divine Gurukul</title></head><body style=\"font-family:Georgia,serif;" +
    "background:#fbf8f0;color:#173D2C;text-align:center;padding:48px 20px\">" +
    "<h1>The Divine Gurukul</h1><p>You appear to be offline. " +
    "Please check your connection and try again.</p>" +
    "<p lang=\"hi\">आप ऑफ़लाइन लग रहे हैं। कृपया कनेक्शन जाँचकर फिर प्रयास करें।</p>" +
    "</body></html>",
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

async function handleNavigation(event, url) {
  try {
    const preload = event.preloadResponse
      ? await event.preloadResponse.catch(() => null)
      : null;
    const res = preload || await fetch(event.request);
    /* Redirect (opaqueredirect / 3xx): return untouched, browser follows. */
    if (res.type === "opaqueredirect" || (res.status >= 300 && res.status < 400)) {
      return res;
    }
    if (res.ok && !STATIC_PAGE_PATTERN.test(url.pathname)) {
      const copy = res.clone();
      openCache().then((c) => c.put("/", copy)).catch(() => {});
    }
    /* OK or real error status (404/500): serve the server's answer. */
    return res;
  } catch (_) {
    /* Genuine network failure only. */
    const cache = await openCache();
    if (STATIC_PAGE_PATTERN.test(url.pathname)) {
      return (await cache.match(event.request, { ignoreSearch: true }))
        || (await cache.match("/offline.html"))
        || offlineFallbackResponse();
    }
    return (await cache.match("/"))
      || (await cache.match("/offline.html"))
      || offlineFallbackResponse();
  }
}

async function handleAsset(event, url) {
  const request = event.request;
  const cache = await openCache();
  const cached = await cache.match(request);
  const versioned = url.searchParams.has("v");
  async function refresh() {
    try {
      const res = await fetch(request);
      if (res.ok) {
        await cache.put(request, res.clone());
        return res;
      }
      return cached || res;
    } catch (_) {
      return cached;
    }
  }
  if (cached) {
    if (!versioned) event.waitUntil(refresh().catch(() => undefined));
    return cached;
  }
  return (await refresh()) || Response.error();
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    await enableNavigationPreload();
    await removeOldCaches();
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "dg-cache-urls" || !Array.isArray(data.urls)) return;
  const urls = data.urls.map(isAllowedBookAsset).filter(Boolean);
  const work = cacheRequestedUrls(urls).catch(() => false);
  event.waitUntil(work.then((ok) => {
    const port = event.ports && event.ports[0];
    if (port) port.postMessage({ ok });
  }));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isMediaRequest(request, url)) return;
  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(event, url));
    return;
  }
  if (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/icons/")) {
    event.respondWith(handleAsset(event, url));
  }
});
