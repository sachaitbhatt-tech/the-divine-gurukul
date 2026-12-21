/*
 * Divine Gurukul service worker.
 * - Precaches the core app shell for offline use.
 * - Uses cache-first for versioned assets.
 * - Uses stale-while-revalidate for unversioned assets.
 * - Never caches media or streaming range requests.
 */

const CACHE_NAME = "dg-v20261221z193b";

const CORE_SHELL_URLS = [
  "/",
  "/offline.html",
];

const OPTIONAL_SHELL_URLS = [
  "/manifest.webmanifest",
  "/icons/icon-192-v4.png",
  "/icons/icon-512-v4.png",
  "/assets/dg-big.css?v=20261220z165",
  "/assets/dg-polish.css?v=20261220z166",
  "/assets/hero-sunrise-480.webp?v=20261220z166",
];

const STATIC_PAGE_PATTERN =
  /^\/(contact|terms|refund|shipping|privacy|offline\.html|topics\/|ads\.txt|sitemap\.xml|robots\.txt)/;

const MEDIA_FILE_PATTERN =
  /\.(mp4|webm|mov|m4v|mkv|avi|m3u8|mpd)$/i;

async function openCache() {
  return caches.open(CACHE_NAME);
}

async function precacheShell() {
  const cache = await openCache();

  await cache.addAll(CORE_SHELL_URLS);
  await Promise.allSettled(
    OPTIONAL_SHELL_URLS.map((url) => cache.add(url)),
  );
}

async function enableNavigationPreload() {
  if (!self.registration.navigationPreload) {
    return;
  }

  try {
    await self.registration.navigationPreload.enable();
  } catch (_) {
    // Navigation preload is optional.
  }
}

async function removeOldCaches() {
  const cacheNames = await caches.keys();
  const oldCacheNames = cacheNames.filter(
    (name) => name !== CACHE_NAME && name.startsWith("dg-v"),
  );

  await Promise.all(oldCacheNames.map((name) => caches.delete(name)));
}

function isMediaRequest(request, url) {
  return request.headers.has("Range")
    || MEDIA_FILE_PATTERN.test(url.pathname)
    || url.pathname.includes("/videos/");
}

function isAllowedBookAsset(value) {
  if (typeof value !== "string") {
    return null;
  }

  try {
    const url = new URL(value, self.location.origin);

    if (url.origin !== self.location.origin) {
      return null;
    }

    if (!url.pathname.startsWith("/assets/") || MEDIA_FILE_PATTERN.test(url.pathname)) {
      return null;
    }

    return url.href;
  } catch (_) {
    return null;
  }
}

async function cacheRequestedUrls(urls) {
  if (urls.length === 0) {
    return true;
  }

  const cache = await openCache();
  const results = await Promise.allSettled(
    urls.map((url) => cache.add(url)),
  );

  return results.every((result) => result.status === "fulfilled");
}

async function handleNavigation(event, url) {
  try {
    const preloadResponse = event.preloadResponse
      ? await event.preloadResponse.catch(() => null)
      : null;
    const networkResponse = preloadResponse
      || await fetch(event.request);

    if (networkResponse && networkResponse.ok) {
      return networkResponse;
    }

    throw new Error("Navigation response was not successful.");
  } catch (_) {
    const cache = await openCache();

    if (!STATIC_PAGE_PATTERN.test(url.pathname)) {
      const appShell = await cache.match("/");
      if (appShell) {
        return appShell;
      }
    }

    const offlinePage = await cache.match("/offline.html");
    return offlinePage || Response.error();
  }
}

async function handleAsset(event, url) {
  const request = event.request;
  const cache = await openCache();
  const cachedResponse = await cache.match(request);
  const isVersioned = url.searchParams.has("v");

  async function refreshCache() {
    try {
      const networkResponse = await fetch(request);

      if (networkResponse.ok) {
        await cache.put(request, networkResponse.clone());
        return networkResponse;
      }

      return cachedResponse || networkResponse;
    } catch (_) {
      return cachedResponse;
    }
  }

  if (cachedResponse) {
    if (isVersioned) {
      return cachedResponse;
    }

    // Refresh unversioned assets in the background.
    event.waitUntil(refreshCache().catch(() => undefined));
    return cachedResponse;
  }

  return await refreshCache() || Response.error();
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    precacheShell().then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await enableNavigationPreload();
      await removeOldCaches();
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};

  if (data.type !== "dg-cache-urls" || !Array.isArray(data.urls)) {
    return;
  }

  const urls = data.urls
    .map(isAllowedBookAsset)
    .filter(Boolean);

  const work = cacheRequestedUrls(urls).catch(() => false);
  event.waitUntil(
    work.then((ok) => {
      const port = event.ports && event.ports[0];
      if (port) {
        port.postMessage({ ok });
      }
    }),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (isMediaRequest(request, url)) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(event, url));
    return;
  }

  if (url.pathname.startsWith("/assets/")
    || url.pathname.startsWith("/icons/")) {
    event.respondWith(handleAsset(event, url));
  }
});
