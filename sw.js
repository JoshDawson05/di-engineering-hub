/* Cache-first: pages load instantly and work offline.
   When online, each file is also refreshed in the background, so an update
   you push appears the next time the app is opened. */
const PREFIX = 'di-hub-';
const CACHE = PREFIX + 'v2';
const FILES = ['./', 'index.html', 'styles.css', 'data.js', 'app.js', 'jai.js', 'manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  const cached = caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }));
  const refresh = fetch(req.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(req.url.split(/[?#]/)[0], res.clone());
    return res;
  });

  e.waitUntil(refresh.catch(() => {}));
  e.respondWith(cached.then(hit => hit || refresh));
});
