// 生活 app service worker — caches ONLY the immutable, versioned 3D world
// bundle. HTML and app JS always come from the network, so an app update
// can never be masked by a stale cache. Bump ?v= when hv-world.js changes.
var CACHE = 'hv-assets-v115';
var ASSETS = [
  'hv-world.js?v=577',
  'hv-person5-b64.js?v=513',
  'hv-quaternius-b64.js?v=489',
  'hv-props-b64.js?v=492',
  'hv-props2-b64.js?v=492',
  'hv-props3-b64.js?v=562',
  'hv-props4-b64.js?v=577',
  'hv-constantine2-b64.js?v=492',
  'hv-constantine-b64.js?v=492',
  'hv-bgm-b64.js?v=494',
  'hv-human4-b64.js?v=493',
  'hv-pendant-b64.js?v=512',
  'hv-se-b64.js?v=513',
  'hv-cctv-b64.js?v=512',
  'hv-trees-b64.js?v=512',
  'hv-easel-b64.js?v=513',
  'hv-door-b64.js?v=513'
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
  if (!/hv-(world|person5-b64|bgm-b64|constantine-b64|constantine2-b64|quaternius-b64|props-b64|props2-b64|props3-b64|props4-b64|human4-b64|pendant-b64|se-b64|cctv-b64|trees-b64|easel-b64|door-b64)\.js$/.test(url.pathname)) return;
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
