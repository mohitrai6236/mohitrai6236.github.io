// Some hosts, such as GitHub Pages, cannot send the headers that allow several threads. This adds them to our own files.
// Captions are several times faster with them. Nothing is cached or sent anywhere.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin || (r.cache === 'only-if-cached' && r.mode !== 'same-origin')) return;
  e.respondWith(fetch(r).then(res => {
    if (!res.status) return res;
    const h = new Headers(res.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'require-corp'); h.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }));
});
