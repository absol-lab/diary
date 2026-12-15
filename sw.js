// Damplow service worker v5.80.
// Root fix for slow boots: the old worker changed cache name
// every release, precached ~15MB of payloads with cache:'reload'
// on install, then deleted the previous cache -- so every
// shipment forced a full re-download behind the loading screen.
// Now: one stable cache, no mass precache. Versioned JS/CSS and
// payloads are runtime-cached on first fetch and served
// cache-first (stale-while-revalidate for app/world files so a
// split-push-poisoned entry heals by the next open). HTML is
// never cached, so updates are never masked.
var CACHE = 'damplow-assets-v1';
var SHELL = [
  'app.css?v=580','ui.css?v=580','charm.css?v=580',
  'app-core.js?v=580','app-diary.js?v=580','app-settings.js?v=580',
  'app-sync.js?v=580','app-memo.js?v=580','app-update.js?v=580',
  'app-todo.js?v=580','app-home.js?v=580','app-money.js?v=580',
  'app-init.js?v=580','hv-world.js?v=580','app-bgm.js?v=580',
  'app-sc2000.js?v=580','app-assets.js?v=580',
  'app-notifications.js?v=580','city.js?v=580','app-charm.js?v=5527'
];
self.addEventListener('install', function (e) {
  e.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var cache = await caches.open(CACHE);
    var keys = await caches.keys();
    // Migrate payloads/world from old per-release caches instead
    // of deleting them, then drop the old caches.
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (k === CACHE || k.indexOf('hv-assets-') !== 0) continue;
      try {
        var old = await caches.open(k);
        var reqs = await old.keys();
        for (var j = 0; j < reqs.length; j++) {
          if (!(await cache.match(reqs[j]))) {
            var res = await old.match(reqs[j]);
            if (res) await cache.put(reqs[j], res);
          }
        }
      } catch (err) {}
      await caches.delete(k);
    }
    // Prune stale shell/world versions so the cache cannot grow
    // by ~7MB per shipment. Payload URLs are immutable and kept.
    try {
      var keep = {};
      SHELL.forEach(function (u) { keep[new URL(u, self.location.href).href] = 1; });
      var mine = await cache.keys();
      for (var m = 0; m < mine.length; m++) {
        var url = new URL(mine[m].url);
        var base = url.pathname.split('/').pop();
        if (/^(app-[a-z0-9-]+\.js|app\.css|ui\.css|charm\.css|city\.js|hv-world\.js)$/.test(base) &&
            !keep[mine[m].url]) await cache.delete(mine[m]);
      }
    } catch (err) {}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  var base = url.pathname.split('/').pop();
  var isShell = /^(app-[a-z0-9-]+\.js|app\.css|ui\.css|charm\.css|city\.js|hv-world\.js)$/.test(base);
  var isPayload = /^hv-(person5-b64|bgm-b64|constantine-b64|constantine2-b64|quaternius-b64|props-b64|props2-b64|props3-b64|props4-b64|human4-b64|pendant-b64|se-b64|cctv-b64|trees-b64|easel-b64|door-b64)\.js$/.test(base);
  if (!isShell && !isPayload) return; // HTML etc: network, untouched
  e.respondWith((async function () {
    var cache = await caches.open(CACHE);
    var hit = await cache.match(e.request);
    if (hit && isPayload) return hit; // immutable payload: cache-first
    if (hit) {
      // stale-while-revalidate: instant boot, heal in background
      e.waitUntil(fetch(e.request, { cache: 'no-cache' }).then(function (res) {
        if (res.ok) return cache.put(e.request, res);
      }).catch(function () {}));
      return hit;
    }
    var res = await fetch(e.request);
    if (res.ok) {
      var copy = res.clone();
      e.waitUntil(cache.put(e.request, copy));
    }
    return res;
  })());
});
