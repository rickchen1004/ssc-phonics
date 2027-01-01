// 離線使用。由 offline-plugin.ts 填入版本和檔案清單後輸出成 dist/sw.js。
const PREFIX = 'phonics-';
const CACHE = PREFIX + '__VERSION__';
const FILES = __FILES__;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: 'reload' 避免拿到瀏覽器快取裡的舊檔
    await cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // 頁面本身先問網路，才拿得到更新；沒網路才用存下來的
    if (request.mode === 'navigate') {
      try {
        return await fetch(request);
      } catch {
        return cache.match('./index.html');
      }
    }
    return (await cache.match(request, { ignoreVary: true })) ?? fetch(request);
  })());
});
