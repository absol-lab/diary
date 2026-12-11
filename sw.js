// 生活 app service worker — caches ONLY immutable, versioned assets
// (room/human data + three.js). HTML and app JS always come from the
// network, so an app update can never be masked by a stale cache.
// Bump the asset ?v= (and __hvAssetV in index.html) when the data changes;
// the old entry then simply stops being requested.
var CACHE = 'hv-assets-v1';
var ASSETS = [
  'hv-scene-b64.js?v=447',
  'hv-human-b64.js?v=447',
  'three.min.js?v=1',
  'GLTFLoader.js?v=1'
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(u).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('hv-assets-') === 0 && k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (!/(hv-scene|hv-human)-b64\.js$/.test(url.pathname) &&
      !/(three\.min|GLTFLoader)\.js$/.test(url.pathname)) return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      });
    })
  );
});
