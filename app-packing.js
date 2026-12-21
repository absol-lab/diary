/* Damplow: 外出時の持ち物リスト (Shoma 2026-12-21 17:01).
   Personal section: visible and synced only in developer mode
   with a verified owner connection (damplowPersonalVisible).
   The sync file is packing.json -- deliberately NOT damplow-*.json,
   which is the guest-readable material pattern in relayCall. */
'use strict';
const PACKING_LS = 'diaryStandalone.packing.v1';
const PACKING_SEED = ['財布', '鍵', 'スマホ', 'イヤホン', 'モバイルバッテリー', 'ハンカチ', 'ティッシュ'];
let PackingDB = null;
let packingDirty = false, packingEditSeq = 0, packingSyncTimer = null;

function packingSeedDB() {
  return {
    updatedAt: 0,
    items: PACKING_SEED.map(function (name, i) {
      return { id: 'seed' + i, name: name, done: false, updatedAt: 1, order: i };
    }),
    deleted: {}
  };
}
function packingNormalize(d) {
  if (!d || typeof d !== 'object') return null;
  const items = (Array.isArray(d.items) ? d.items : [])
    .filter(function (it) { return it && it.id != null && typeof it.name === 'string' && it.name; })
    .map(function (it, i) {
      return {
        id: String(it.id), name: it.name, done: !!it.done,
        updatedAt: +it.updatedAt || 0,
        order: (typeof it.order === 'number' && isFinite(it.order)) ? it.order : i
      };
    });
  const deleted = {};
  if (d.deleted && typeof d.deleted === 'object') {
    Object.keys(d.deleted).forEach(function (k) { deleted[k] = +d.deleted[k] || 0; });
  }
  return { updatedAt: +d.updatedAt || 0, items: items, deleted: deleted };
}
function loadPacking() {
  try {
    const raw = localStorage.getItem(PACKING_LS);
    if (raw) {
      const d = packingNormalize(JSON.parse(raw));
      if (d) { PackingDB = d; return; }
    }
  } catch (e) {}
  PackingDB = packingSeedDB();
  savePackingLocal();
}
function savePackingLocal() {
  try { localStorage.setItem(PACKING_LS, JSON.stringify(PackingDB)); } catch (e) {}
}
function packingItems() {
  if (!PackingDB) loadPacking();
  return PackingDB.items.slice().sort(function (a, b) {
    return (a.order - b.order) || (a.updatedAt - b.updatedAt);
  });
}
function touchPacking() {
  PackingDB.updatedAt = Date.now();
  packingDirty = true; packingEditSeq++;
  savePackingLocal();
  renderPacking();
  if (packingSyncTimer) clearTimeout(packingSyncTimer);
  packingSyncTimer = setTimeout(function () {
    if (typeof canSync === 'function' && canSync() && typeof syncNow === 'function') syncNow('packing');
  }, 1600);
}
let packingIdSeq = 0;
function packingNewId() { return 'pk' + Date.now().toString(36) + (packingIdSeq++).toString(36); }

function packingAdd() {
  if (!damplowPersonalVisible()) return;
  const inp = $('packingnew');
  const name = inp ? inp.value.trim() : '';
  if (!name) return;
  if (!PackingDB) loadPacking();
  const maxOrder = PackingDB.items.reduce(function (m, it) { return Math.max(m, it.order); }, -1);
  PackingDB.items.push({ id: packingNewId(), name: name, done: false, updatedAt: Date.now(), order: maxOrder + 1 });
  if (inp) inp.value = '';
  touchPacking();
  const inp2 = $('packingnew');
  if (inp2) inp2.focus();
}
function packingToggle(id) {
  if (!damplowPersonalVisible() || !PackingDB) return;
  const it = PackingDB.items.find(function (x) { return x.id === id; });
  if (!it) return;
  it.done = !it.done;
  it.updatedAt = Date.now();
  touchPacking();
}
function packingDelete(id) {
  if (!damplowPersonalVisible() || !PackingDB) return;
  PackingDB.items = PackingDB.items.filter(function (x) { return x.id !== id; });
  PackingDB.deleted[id] = Date.now();
  touchPacking();
}
function packingResetChecks() {
  if (!damplowPersonalVisible() || !PackingDB) return;
  const now = Date.now();
  PackingDB.items.forEach(function (it) {
    if (it.done) { it.done = false; it.updatedAt = now; }
  });
  touchPacking();
}

function renderPacking() {
  const wrap = $('packingwrap');
  if (!wrap) return;
  if (!damplowPersonalVisible()) { wrap.innerHTML = ''; return; }
  if (!PackingDB) loadPacking();
  const items = packingItems();
  const doneCount = items.filter(function (it) { return it.done; }).length;
  const count = $('packingcount');
  if (count) count.textContent = items.length ? (doneCount + ' / ' + items.length) : '';
  let html = '';
  if (!items.length) {
    html += '<div class="packingempty">持ち物がまだないよ。下から追加してね。</div>';
  } else {
    html += items.map(function (it) {
      const id = esc(it.id);
      return '<div class="packingrow' + (it.done ? ' done' : '') + '">'
        + '<button type="button" class="packingcheck" onclick="packingToggle(\'' + id + '\')" aria-label="' + esc(it.name) + 'を持った" aria-pressed="' + (it.done ? 'true' : 'false') + '">'
        + (it.done
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg>'
          : '')
        + '</button>'
        + '<button type="button" class="packingname" onclick="packingToggle(\'' + id + '\')">' + esc(it.name) + '</button>'
        + '<button type="button" class="packingdel" onclick="packingDelete(\'' + id + '\')" aria-label="' + esc(it.name) + 'を削除">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
        + '</button></div>';
    }).join('');
  }
  if (items.length && doneCount === items.length) {
    html += '<div class="packingall">全部そろった。行ってらっしゃい。</div>';
  }
  wrap.innerHTML = html;
  const reset = $('packingreset');
  if (reset) reset.style.display = doneCount ? '' : 'none';
}

/* Per-item last-write-wins merge with delete tombstones, same
   shape as memo: a deleted item stays deleted across devices,
   and the untouched seed (updatedAt 1) never resurrects it. */
function mergePackingData(local, remote) {
  const byId = {};
  const deleted = {};
  [local, remote].forEach(function (d) {
    if (!d) return;
    Object.keys(d.deleted || {}).forEach(function (k) {
      deleted[k] = Math.max(deleted[k] || 0, +d.deleted[k] || 0);
    });
  });
  [remote, local].forEach(function (d) {
    if (!d) return;
    (d.items || []).forEach(function (it) {
      const cur = byId[it.id];
      if (!cur || (+it.updatedAt || 0) >= (+cur.updatedAt || 0)) byId[it.id] = it;
    });
  });
  const items = Object.keys(byId)
    .map(function (k) { return byId[k]; })
    .filter(function (it) { return !(deleted[it.id] && deleted[it.id] >= (+it.updatedAt || 0)); });
  return {
    updatedAt: Math.max(+((local || {}).updatedAt) || 0, +((remote || {}).updatedAt) || 0),
    items: items,
    deleted: deleted
  };
}

async function syncPacking() {
  const seq0 = packingEditSeq;
  try {
    if (!PackingDB) loadPacking();
    const q = encodeURIComponent("name='packing.json' and trashed=false");
    const res = await driveFetch('/files?q=' + q + '&fields=' + encodeURIComponent('files(id,name,createdTime)') + '&orderBy=createdTime');
    if (!res.ok) return false;
    const j = await res.json();
    const files = (j.files || []).filter(function (f) { return f.name === 'packing.json'; });
    const tok = null; if (!relayReady()) return false;
    if (!files.length) {
      const up = await driveUploadCreate('packing.json', JSON.stringify(PackingDB), tok);
      if (!up.ok) return false;
      if (packingEditSeq === seq0) packingDirty = false;
      return true;
    }
    const file = files[0];
    const dl = await driveFetch('/files/' + encodeURIComponent(file.id) + '?alt=media');
    if (!dl.ok) return false;
    const text = await dl.text();
    let remote = { updatedAt: 0, items: [], deleted: {} };
    if (text && text.trim()) {
      const p = packingNormalize(JSON.parse(text));
      if (p) remote = p;
    }
    const snap = function (d) { return JSON.stringify({ i: d.items, d: d.deleted }); };
    const remoteSnap = snap(remote);
    PackingDB = mergePackingData(PackingDB, remote);
    savePackingLocal();
    if (typeof currentView !== 'undefined' && currentView === 'packing') renderPacking();
    if (snap(PackingDB) !== remoteSnap) {
      PackingDB.updatedAt = Date.now(); savePackingLocal();
      const up = await driveUploadPatch(file.id, JSON.stringify(PackingDB), tok);
      if (!up.ok) return false;
    }
    if (packingEditSeq === seq0) packingDirty = false;
    return true;
  } catch (e) { return false; }
}

loadPacking();
