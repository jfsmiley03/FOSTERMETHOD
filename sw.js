// Foster Method service worker.
// BUMP `CACHE` ON EVERY CHANGE to any shipped file so installed PWAs pick up the update.
const CACHE = 'fosterfit-v26';
// Google Fonts live in their own long-lived cache so a version bump doesn't throw the fonts away.
const FONT_CACHE = 'fosterfit-fonts-v1';
const SHELL = [
  '/',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-192.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon.ico',
  '/favicon.svg',
  '/foods.csv'
];
const NAV_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // Fetch past the HTTP cache; one missing optional file must not block the whole install.
      .then(cache => Promise.all(SHELL.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const d = event.data;
  if (d === 'skipWaiting' || d === 'SKIP_WAITING' || (d && d.type === 'SKIP_WAITING')) self.skipWaiting();
});

function isFontHost(url) {
  return url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
}

// Network first; fall back to the cached copy when offline (or, for pages, when the network is very slow).
function networkFirst(event, cacheKey, timeoutMs) {
  const req = event.request;
  const fromNetwork = fetch(req).then(res => {
    if (res && res.status === 200 && res.type === 'basic') {
      const copy = res.clone();
      event.waitUntil(caches.open(CACHE).then(c => c.put(cacheKey, copy)).catch(() => {}));
    }
    return res;
  });
  const cached = () => caches.match(cacheKey);
  if (!timeoutMs) return fromNetwork.catch(() => cached().then(r => r || Response.error()));
  return new Promise((resolve) => {
    let settled = false;
    const done = (r) => { if (!settled) { settled = true; resolve(r); } };
    const timer = setTimeout(() => cached().then(r => { if (r) done(r); }), timeoutMs);
    fromNetwork.then(r => { clearTimeout(timer); done(r); })
      .catch(() => { clearTimeout(timer); cached().then(r => done(r || Response.error())); });
  });
}

// Stale-while-revalidate for fonts: instant from cache, refreshed in the background.
function fontStrategy(event) {
  const req = event.request;
  return caches.open(FONT_CACHE).then(cache =>
    cache.match(req).then(cached => {
      const refresh = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
        return res;
      });
      if (cached) { event.waitUntil(refresh.catch(() => {})); return cached; }
      return refresh;
    })
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (isFontHost(url)) {
    event.respondWith(fontStrategy(event));
    return;
  }
  // Other origins (sync API, analytics) and Cloudflare internals go straight to the network.
  if (url.origin !== self.location.origin || url.pathname.startsWith('/cdn-cgi/')) return;

  // Pages: always try the network first so users get the latest HTML; cached '/' is the offline fallback.
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(event, '/', NAV_TIMEOUT_MS));
    return;
  }

  // Everything else on this origin: network first, cached copy when offline.
  event.respondWith(networkFirst(event, req, 0));
});
