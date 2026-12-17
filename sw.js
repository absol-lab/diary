// Damplow service worker v7.118.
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
  'app.css?v=7114','ui.css?v=7114','charm.css?v=7114',
  'app-core.js?v=7114','app-diary.js?v=7114','app-settings.js?v=7114',
  'app-sync.js?v=7114','app-memo.js?v=7114','app-update.js?v=7114',
  'app-todo.js?v=7114','app-home.js?v=7114','app-money.js?v=7114',
  'app-init.js?v=7114','hv-world.js?v=7114','app-bgm.js?v=7114',
  'app-sc2000.js?v=7114','app-assets.js?v=7114','app-bgm-tracks.js?v=7114',
  'app-notifications.js?v=7114','city.js?v=7114','app-charm.js?v=5528'
];
var PAYLOADS = [
  'hv-props-b64.js?v=562','hv-props2-b64.js?v=589',
  'hv-props3-b64.js?v=562','hv-props4-b64.js?v=588',
  'hv-pendant-b64.js?v=511','hv-trees-b64.js?v=511',
  'hv-constantine-b64.js?v=492','hv-constantine2-b64.js?v=492',
  'hv-quaternius-b64.js?v=488','hv-human4-b64.js?v=493',
  'hv-person5-b64.js?v=513','hv-cctv-b64.js?v=511',
  'hv-door-b64.js?v=513','hv-easel-b64.js?v=513',
  'hv-bgm-b64.js?v=494','hv-se-b64.js?v=523',
  'hv-keanu-room-b64.js?v=661','hv-diego-b64.js?v=722'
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
      /* v7.14 (Shoma 14:02): delete caches that are no
         longer needed. Only the current asset cache and
         the live clip/BGM caches survive; everything
         else (old per-release caches included) goes. */
      if (k !== CACHE && k !== 'damplow-clips-v1' &&
          k !== 'damplow-bgm-v1' &&
          k !== 'damplow-loading-audio-v1' &&
          k.indexOf('hv-assets-') !== 0) {
        await caches.delete(k); continue;
      }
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
    // by ~7MB per shipment. v5.89: payloads are pruned too --
    // only the exact current payload URLs (query = content
    // version) are kept, so a repaired/replaced payload's old
    // copy does not linger forever. When a payload file's
    // content changes, bump its ?v= in code AND here.
    try {
      var keep = {};
      SHELL.concat(PAYLOADS).forEach(function (u) {
        keep[new URL(u, self.location.href).href] = 1;
      });
      var mine = await cache.keys();
      for (var m = 0; m < mine.length; m++) {
        var url = new URL(mine[m].url);
        var base = url.pathname.split('/').pop();
        var managed =
          /^(app-[a-z0-9-]+\.js|app\.css|ui\.css|charm\.css|city\.js|hv-world\.js)$/.test(base) ||
          /^hv-[a-z0-9-]+-b64\.js$/.test(base);
        if (managed && !keep[mine[m].url]) await cache.delete(mine[m]);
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
  var isPayload = /^hv-(person5-b64|bgm-b64|constantine-b64|constantine2-b64|quaternius-b64|props-b64|props2-b64|props3-b64|props4-b64|human4-b64|pendant-b64|se-b64|cctv-b64|trees-b64|easel-b64|door-b64|keanu-room-b64)\.js$/.test(base);
  if (!isShell && !isPayload) return; // HTML etc: network, untouched
  e.respondWith((async function () {
    var cache = await caches.open(CACHE);
    // v6.28 (Shoma 20:11: whole screen unstyled): never
    // cache -- and never serve from cache -- a shell file
    // whose content type is not what its name promises.
    // A deploy-window HTML error page cached under a .css
    // URL parses to zero rules and the app boots naked;
    // cache-first would then serve the poison forever.
    function typeOk(res) {
      var ct = (res.headers.get('content-type') || '').toLowerCase();
      if (/\.css$/.test(base)) return ct.indexOf('text/css') >= 0;
      return ct.indexOf('javascript') >= 0 || ct.indexOf('ecmascript') >= 0;
    }
    // v5.84 (Safari memory crash): cache-first with NO
    // background revalidation. Stale-while-revalidate fetched
    // a second full copy of the 5.1MB world bundle (and every
    // shell file) while the first copy was executing.
    // Versioned URLs make cache-first safe; a cache-busting
    // retry (?r=) goes to network and repairs the canonical
    // entry so a poisoned copy heals.
    var bust = url.searchParams.has('r');
    if (!bust) {
      var hit = await cache.match(e.request);
      if (hit && typeOk(hit)) return hit;
      if (hit) await cache.delete(e.request); // poisoned entry: heal below
    }
    var res = await fetch(e.request);
    if (res.ok && !typeOk(res)) {
      // Wrong type from the network (deploy window): one
      // cache-bypassing refetch before giving the page a
      // body it cannot use.
      try {
        var retryUrl = new URL(url.href);
        retryUrl.searchParams.set('r', 'sw' + Date.now());
        var res2 = await fetch(retryUrl.href, { cache: 'reload' });
        if (res2.ok && typeOk(res2)) res = res2;
      } catch (err) {}
    }
    if (res.ok && typeOk(res)) {
      var copy = res.clone();
      var canonical = e.request;
      if (bust) {
        var cu = new URL(url.href); cu.searchParams.delete('r');
        canonical = cu.href;
      }
      e.waitUntil(cache.put(canonical, copy).catch(function () {}));
    }
    return res;
  })());
});
