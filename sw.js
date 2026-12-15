// 生活 app service worker — caches ONLY the immutable, versioned 3D world
// bundle. HTML and app JS always come from the network, so an app update
// can never be masked by a stale cache. Bump ?v= when hv-world.js changes.
var CACHE = 'hv-assets-v117';
var ASSETS = [
  'hv-world.js?v=579',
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
        // v5.78 root fix (beams/flicker/windows "not fixed" on
        // device): split pushes land index+sw before the world
        // bundle, so a phone opening the app in that window
        // precached the OLD bundle under the NEW ?v= key and
        // kept it forever. Bypass HTTP cache on precache, and
        // revalidate hv-world.js on every fetch below.
        return fetch(u, { cache: 'reload' }).then(function (res) {
          if (res.ok) return c.put(u, res);
        }).catch(function () {});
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
  var isWorld = /hv-world\.js$/.test(url.pathname);
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit && !isWorld) return hit;
      if (hit && isWorld) {
        // stale-while-revalidate: serve cache now, refresh it
        // in the background so a poisoned/stale bundle heals
        // itself by the next open instead of sticking forever
        e.waitUntil(fetch(e.request, { cache: 'no-cache' })
          .then(function (res) {
            if (res.ok) return caches.open(CACHE).then(function (c) {
              return c.put(e.request, res);
            });
          }).catch(function () {}));
        return hit;
      }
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
