const cachePrefix = 'xiuxian-web-';
const cacheName = cachePrefix + '50';
const scope = new URL(self.registration.scope);
const home = new URL('./index.html', scope).href;
const shell = [
  './index.html',
  './assets/qi-orbit.png',
  './qadc-motion-fx/anime.min.js',
  './qadc-motion-fx/fx-sdk.js',
  './qadc-motion-fx/qadc-fx-config.js',
  './qadc-motion-fx/qadc-runtime.js',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  const relativePath = url.pathname.slice(scope.pathname.length);
  const isGamePage = request.mode === 'navigate' && ['', 'index.html'].includes(relativePath);
  if (!isGamePage && !/^(assets|qadc-motion-fx)\//.test(relativePath)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const retry = !isGamePage && url.searchParams.has('retry');
    if (retry) url.searchParams.delete('retry');
    const key = isGamePage ? home : url.href;
    if (!isGamePage && !retry) {
      const cached = await cache.match(key);
      if (cached) return cached;
    }
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
      }
      return response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
