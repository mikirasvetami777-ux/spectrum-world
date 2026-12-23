self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range') || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.status === 200) { const copy = res.clone(); caches.open('spectrum-v1').then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || Response.error())));
});
