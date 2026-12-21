/* Damplow: 外出時の持ち物リスト (Shoma 2026-12-21 17:01).
   Personal section: visible and synced only in developer mode
   with a verified owner connection (damplowPersonalVisible).
   The sync file is packing.json -- deliberately NOT damplow-*.json,
   which is the guest-readable material pattern in relayCall. */
'use strict';
const PACKING_LS = 'diaryStandalone.packing.v1';
/* v7.463 (Shoma 2026-12-21 17:24): the paper going-out list,
   as initial items in its 6 categories. Items that overlapped
   the first seed (wallet / phone / battery / earphones /
   handkerchief) appear once; key and tissue from the first
   seed stay in the everyday category. The reflector/mirror
   was on the paper twice (creative + measuring) and is kept
   once, in creative. */
const PACKING_CATEGORIES = [
  { id: 'creative', title: '創作・観察用アイテム', items: ['スケッチブック', 'ペン', '資料・雑誌・本', '小型デジカメ', '小型双眼鏡', '虫眼鏡', '反射板・ミラー', 'コンパス', 'ブックライト'] },
  { id: 'daily', title: '携帯必需品（生活・移動用）', items: ['スマホ', '財布', '鍵', 'モバイルバッテリー', 'イヤホン', 'ハンカチ', 'ティッシュ', 'ウェットティッシュ', '折りたたみ傘'] },
  { id: 'safety', title: '快適さと安全（サバイバル・応急処置）', items: ['小型サバイバルキット', '折りたたみナイフ', '小型ツールキット', 'ピンセット', '小型磁石'] },
  { id: 'measure', title: '計測・環境調整', items: ['小型温度計・湿度計'] },
  { id: 'spirit', title: '精神的・創造的なアイテム', items: ['万華鏡', 'ラムネ', 'コーヒー豆の入った小瓶'] },
  { id: 'tools', title: '道具・材料', items: ['カッター', 'ハサミ', '香水', '小さな缶ケース'] }
];
const PACKING_SEED_VERSION = 2;
function packingSeedItems() {
  const out = [];
  PACKING_CATEGORIES.forEach(function (cat) {
    cat.items.forEach(function (name, i) {
      out.push({ id: 'seed-' + cat.id + '-' + i, name: name, cat: cat.id,
        done: false, updatedAt: 1, order: out.length });
    });
  });
  return out;
}
let PackingDB = null;
let packingDirty = false, packingEditSeq = 0, packingSyncTimer = null;

function packingSeedDB() {
  return {
    updatedAt: 0,
    seedVersion: PACKING_SEED_VERSION,
    items: packingSeedItems(),
    deleted: {}
  };
}
/* A device that already has the first 7-item seed gets the
   paper list added once. An item the user deleted (tombstone)
   or already has under any id is never re-added. */
function packingEnsureSeed() {
  if (!PackingDB || (PackingDB.seedVersion || 0) >= PACKING_SEED_VERSION) return;
  const haveName = {}, haveId = {};
  PackingDB.items.forEach(function (it) { haveName[it.name] = it; haveId[it.id] = it; });
  const now = Date.now();
  let added = 0;
  packingSeedItems().forEach(function (seed) {
    const existing = haveName[seed.name];
    if (existing) {
      if (!existing.cat) existing.cat = seed.cat;
      return;
    }
    if (haveId[seed.id] || PackingDB.deleted[seed.id]) return;
    seed.updatedAt = now;
    PackingDB.items.push(seed);
    added++;
  });
  PackingDB.seedVersion = PACKING_SEED_VERSION;
  if (added) { PackingDB.updatedAt = now; packingDirty = true; }
  savePackingLocal();
}
function packingNormalize(d) {
  if (!d || typeof d !== 'object') return null;
  const items = (Array.isArray(d.items) ? d.items : [])
    .filter(function (it) { return it && it.id != null && typeof it.name === 'string' && it.name; })
    .map(function (it, i) {
      return {
        id: String(it.id), name: it.name, done: !!it.done,
        cat: (typeof it.cat === 'string') ? it.cat : '',
        updatedAt: +it.updatedAt || 0,
        order: (typeof it.order === 'number' && isFinite(it.order)) ? it.order : i
      };
    });
  const deleted = {};
  if (d.deleted && typeof d.deleted === 'object') {
    Object.keys(d.deleted).forEach(function (k) { deleted[k] = +d.deleted[k] || 0; });
  }
  return { updatedAt: +d.updatedAt || 0, seedVersion: +d.seedVersion || 0, items: items, deleted: deleted };
}
function loadPacking() {
  try {
    const raw = localStorage.getItem(PACKING_LS);
    if (raw) {
      const d = packingNormalize(JSON.parse(raw));
      if (d) { PackingDB = d; packingEnsureSeed(); return; }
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
    const rowHTML = function (it) {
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
    };
    const grouped = {};
    items.forEach(function (it) {
      const key = PACKING_CATEGORIES.some(function (c) { return c.id === it.cat; }) ? it.cat : '';
      (grouped[key] = grouped[key] || []).push(it);
    });
    PACKING_CATEGORIES.forEach(function (cat) {
      if (!grouped[cat.id] || !grouped[cat.id].length) return;
      html += '<div class="packingcat">' + esc(cat.title) + '</div>';
      html += grouped[cat.id].map(rowHTML).join('');
    });
    if (grouped[''] && grouped[''].length) {
      if (items.some(function (it) { return it.cat; }))
        html += '<div class="packingcat">その他</div>';
      html += grouped[''].map(rowHTML).join('');
    }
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
    seedVersion: Math.max(+((local || {}).seedVersion) || 0, +((remote || {}).seedVersion) || 0),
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
