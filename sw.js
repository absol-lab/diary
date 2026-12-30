// Damplow service worker v7.555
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
/* v7.126 refactor: one shell version value; the lists
   below build exactly the same URLs in the same order as
   the old hand-written arrays (app-charm.js exempt). A
   missing comma in this hand-written list broke sw.js
   once (v7.122); names-only rows cannot do that. */
var SHELL_Q = '7560';
/* v7.486: world bundle pinned to its own version (see index.html
   WORLD_Q); bump both only when hv-world.js itself changes. */
var WORLD_Q = '7519';
var SHELL = [
  'app.css','ui.css','charm.css','app-core.js','app-diary.js','app-display.js',
  'app-capacity.js','app-settings.js','app-sync.js','app-memo.js','app-update.js','app-button-icons.js',
  'app-todo.js','app-home.js','app-money.js','app-packing.js','app-init.js',
  'hv-world.js','app-bgm.js','app-sc2000.js','app-assets.js',
  'app-bgm-tracks.js','app-notifications.js','app-charm.js','hvpage.css','app-hvpage.js'
].map(function (n) {
  return n + '?v=' + (n === 'app-charm.js' ? '7560'
    : n === 'hv-world.js' ? WORLD_Q : SHELL_Q);
});
var PAYLOADS = [
  ['hv-props-b64.js','562'],['hv-props2-b64.js','589'],
  ['hv-props3-b64.js','562'],['hv-props4-b64.js','588'],
  ['hv-pendant-b64.js','511'],['hv-trees-b64.js','511'],
  ['hv-constantine-b64.js','492'],['hv-constantine2-b64.js','492'],
  ['hv-quaternius-b64.js','488'],['hv-human4-b64.js','493'],
  ['hv-person5-b64.js','7464'],['hv-cctv-b64.js','511'],
  ['hv-door-b64.js','513'],['hv-easel-b64.js','513'],
  ['hv-bgm-b64.js','494'],['hv-se-b64.js','7509'],
  ['hv-keanu-room-b64.js','661'],['hv-bath-b64.js','7262'],['hv-duck-b64.js','7252'],['hv-kitchen-b64.js','7266'],['hv-piano-b64.js','7290'],['hv-speaker-b64.js','7290'],['hv-window-b64.js','7314'],['garden-tex-b64.js','7407'],['hv-laugh-motion.js','7452']
].map(function (p) { return p[0] + '?v=' + p[1]; });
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
          k !== 'damplow-start-photo-v2' &&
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
          /^(hv-[a-z0-9-]+-b64|garden-tex-b64)\.js$/.test(base);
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
  var isPayload = /^(hv-(person5-b64|bgm-b64|constantine-b64|constantine2-b64|quaternius-b64|props-b64|props2-b64|props3-b64|props4-b64|human4-b64|pendant-b64|se-b64|cctv-b64|trees-b64|easel-b64|door-b64|keanu-room-b64|bath-b64|duck-b64|kitchen-b64|piano-b64|speaker-b64|window-b64)|garden-tex-b64)\.js$/.test(base); /* v7.421: garden-tex has no hv- prefix; it was never runtime-cached */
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
