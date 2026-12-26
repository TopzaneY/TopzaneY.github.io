const CACHE = 'xinguang-v1'
self.addEventListener('install', (e) => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()))
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  const cacheable =
    /\/(music|photo|model)-\d\.txt$/.test(url.pathname) ||
    url.hostname === 'cdn.jsdelivr.net' ||
    url.hostname === 'storage.googleapis.com'
  if (!cacheable || e.request.method !== 'GET') return
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(e.request)
      if (hit) return hit
      const res = await fetch(e.request)
      if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone())
      return res
    })
  )
})
