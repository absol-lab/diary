/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= todo ================= */
const LS_TODO = 'diaryStandalone.todo.v1';
const TODO_COLORS = ['#e5484d', '#f76b15', '#ffc53d', '#46a758', '#3e9bff', '#8e4ec6', '#9c9ca4'];
const SORT_LABEL = { custom: 'カスタム', dueDesc: '期限日の遅い順', dueAsc: '期限日の早い順', color: '色別', priceDesc: '価格が高い順', priceAsc: '価格が低い順', priceKnown: '価格あり→なし', createdDesc: '記入日（新しい順）', createdAsc: '記入日（古い順）' };
const TODO_SEED = {"updatedAt":0,"folders":[],"lists":[],"todos":[],"trash":[],"goneFolders":[],"goneLists":[]};
function stripTitlePrice(s) {
  if (typeof s !== 'string') return s;
  let t = s.replace(/^\s*[¥￥]\s*\d[\d,]*\s*(?:-\s*)?/, '').replace(/^\s*\d[\d,]*\s*円\s*(?:-\s*)?/, '');
  if (t === s) t = s.replace(/\s+[¥￥]?\d[\d,]*\s*円\s*$/, '');
  t = t.trim();
  return t ? t : s;
}
const TODO_TITLE_FIXES = { 1794458579974: 'bloodthirsty butchers『kocorono』（CD）', 1794458579957: 'MATECH Pocket Blade', 1794458580000: 'Stephen Shore 写真集', 1794458554148: '山田化学 ジオラマ人間 軍人' };
function todoNorm(t, strip) { return { id: t.id, listId: t.listId || null, folderId: t.folderId || null, title: TODO_TITLE_FIXES[t.id] || (strip ? stripTitlePrice(t.title) : t.title), done: !!t.done, due: t.due || null, color: t.color || null, img: (typeof t.img === 'string' && /^https?:\/\//.test(t.img)) ? t.img : null, url: (typeof t.url === 'string' && /^https?:\/\//.test(t.url)) ? t.url : null, price: (typeof t.price === 'number' && isFinite(t.price)) ? Math.round(t.price) : ((typeof t.price === 'string' && /^\d+-\d+$/.test(t.price)) ? t.price : null), genre: (typeof t.genre === 'string' && t.genre) ? t.genre : null }; }
function inPriceScopeRaw(d, t) {
  const pf = {};
  (d.folders || []).forEach(function (f) { const n = String(f.name || '').replace(/\s+/g, ''); if (f.id === 1 || n.indexOf('欲しいもの') === 0 || n.indexOf('ほしいもの') === 0) pf[f.id] = true; });
  if (t.folderId && pf[t.folderId]) return true;
  const l = (d.lists || []).find(function (x) { return x.id === t.listId; });
  if (!l) return false;
  if (l.folderId) return !!pf[l.folderId];
  const n = String(l.name || '').replace(/\s+/g, '');
  return n.indexOf('欲しいもの') === 0 || n.indexOf('ほしいもの') === 0;
}
function normalizeTodo(d) {
  if (!d || typeof d !== 'object') return null;
  return {
    updatedAt: d.updatedAt || 0,
    folders: (d.folders || []).map(function (f) { return { id: f.id, name: f.name, sort: f.sort || 'custom', showDone: f.showDone !== false }; }),
    lists: (d.lists || []).map(function (l) { return { id: l.id, folderId: l.folderId || null, name: l.name, sort: l.sort || 'custom' }; }),
    todos: (d.todos || []).map(function (t) { return todoNorm(t, inPriceScopeRaw(d, t)); }),
    trash: (d.trash || []).map(function (t) { const n = todoNorm(t, inPriceScopeRaw(d, t)); n.deletedAt = t.deletedAt || 0; return n; }),
    goneFolders: (d.goneFolders || []).filter(function (x) { return typeof x === 'number'; }),
    goneLists: (d.goneLists || []).filter(function (x) { return typeof x === 'number'; })
  };
}
let TodoDB = null, todoSyncTimer = null;
let priceCheckBusy = false, priceCheckSentAt = 0;
function isSeedFossil(d) { return d && d.updatedAt === 1762782241412 && d.folders.length === 4 && d.lists.length === 6 && d.todos.length === 34; }
function loadTodo() {
  try { const raw = localStorage.getItem(LS_TODO); if (raw) { const d = normalizeTodo(JSON.parse(raw)); if (d && !isSeedFossil(d)) { TodoDB = d; if (migrateTodoStructure()) { TodoDB.updatedAt = Date.now(); todoDirty = true; todoEditSeq++; saveTodoLocal(); } return; } } } catch (e) {}
  TodoDB = normalizeTodo(JSON.parse(JSON.stringify(TODO_SEED)));
  saveTodoLocal();
}
function saveTodoLocal() { try { localStorage.setItem(LS_TODO, JSON.stringify(TodoDB)); } catch (e) {} }
function touchTodo() { TodoDB.updatedAt = Date.now(); todoDirty = true; todoEditSeq++; saveTodoLocal(); renderSyncStatus(); renderTodoDirty(); scheduleTodoSync(); }
function scheduleTodoSync() { if (todoSyncTimer) clearTimeout(todoSyncTimer); todoSyncTimer = setTimeout(function () { if (canSync()) syncNow(true); else attemptTodoRescue(); }, 1600); }
let todoFolderId = null, todoListId = null, todoTopListId = null, todoEdit = false, todoSel = new Set();
function folderById(id) { return TodoDB.folders.find(function (f) { return f.id === id; }); }
function listById(id) { return TodoDB.lists.find(function (l) { return l.id === id; }); }
function todosInList(listId) { return TodoDB.todos.filter(function (t) { return t.listId === listId; }); }
function todosDirect(folderId) { return TodoDB.todos.filter(function (t) { return !t.listId && t.folderId === folderId; }); }
function listsInFolder(folderId) { return TodoDB.lists.filter(function (l) { return l.folderId === folderId; }); }
function topLists() { return TodoDB.lists.filter(function (l) { return !l.folderId; }); }
function todoTabs() { const t = TodoDB.folders.map(function (f) { return { kind: 'folder', id: f.id }; }); topLists().forEach(function (l) { t.push({ kind: 'list', id: l.id }); }); return t; }
function tabKeyOf(kind, id) { return (kind === 'folder' ? 'f' : 'l') + id; }
function currentTabKey() { if (todoTopListId) return 'l' + todoTopListId; if (todoFolderId) return 'f' + todoFolderId; return null; }
let tdIdSeq = 0;
function newTdId() { return Date.now() * 1000 + (tdIdSeq = (tdIdSeq + 1) % 1000); }
function isPriceList(l) { if (!l || l.folderId) return false; const n = String(l.name || '').replace(/\s+/g, ''); return n.indexOf('欲しいもの') === 0 || n.indexOf('ほしいもの') === 0; }
function todoInPriceScope(t) {
  if (t.listId) { const l = listById(t.listId); if (!l) return false; if (isPriceList(l)) return true; return isPriceFolder(folderById(l.folderId)); }
  if (t.folderId) return isPriceFolder(folderById(t.folderId));
  return false;
}
function migrateTodoStructure() {
  if (!TodoDB) return false;
  let changed = false;
  if (!Array.isArray(TodoDB.goneFolders)) TodoDB.goneFolders = [];
  if (!Array.isArray(TodoDB.goneLists)) TodoDB.goneLists = [];
  const all = TodoDB.todos.concat(TodoDB.trash);
  TodoDB.folders.slice().forEach(function (f) {
    const direct = all.filter(function (t) { return !t.listId && t.folderId === f.id; });
    if (!direct.length) return;
    const lists = listsInFolder(f.id);
    if (lists.length) {
      direct.forEach(function (t) { t.listId = lists[0].id; });
      changed = true;
    } else {
      const nl = { id: newTdId(), folderId: null, name: f.name, sort: f.sort || 'custom' };
      TodoDB.lists.push(nl);
      direct.forEach(function (t) { t.listId = nl.id; t.folderId = null; });
      TodoDB.folders = TodoDB.folders.filter(function (x) { return x.id !== f.id; });
      if (TodoDB.goneFolders.indexOf(f.id) < 0) TodoDB.goneFolders.push(f.id);
      if (todoFolderId === f.id) { todoFolderId = null; todoTopListId = nl.id; }
      changed = true;
    }
  });
  TodoDB.lists.forEach(function (l) { if (l.folderId && !folderById(l.folderId)) { l.folderId = null; changed = true; } });
  all.forEach(function (t) {
    if (!t.listId && t.folderId && !folderById(t.folderId)) {
      const tl = topLists();
      if (tl.length) { t.listId = tl[0].id; t.folderId = null; }
      else if (TodoDB.folders.length && listsInFolder(TodoDB.folders[0].id).length) { t.listId = listsInFolder(TodoDB.folders[0].id)[0].id; t.folderId = TodoDB.folders[0].id; }
      else { const nl = { id: newTdId(), folderId: null, name: 'リスト', sort: 'custom' }; TodoDB.lists.push(nl); t.listId = nl.id; t.folderId = null; }
      changed = true;
    }
  });
  return changed;
}
function fixTabAfterDelete() {
  if (todoListId && !listById(todoListId)) todoListId = null;
  if (todoTopListId && !listById(todoTopListId)) todoTopListId = null;
  if (todoFolderId && !folderById(todoFolderId)) todoFolderId = null;
  if (!todoListId && !todoTopListId && !todoFolderId) { const tabs = todoTabs(); if (tabs.length) { if (tabs[0].kind === 'folder') todoFolderId = tabs[0].id; else todoTopListId = tabs[0].id; } }
}
function folderAllTodos(folderId) { return TodoDB.todos.filter(function (t) { return t.folderId === folderId || (t.listId && (function (l) { return l && l.folderId === folderId; })(listById(t.listId))); }); }
function cmpDue(a, b, dir) { const x = a.due || '9999-99-99', y = b.due || '9999-99-99'; return (x < y ? -1 : x > y ? 1 : 0) * dir; }
function sortBtnHTML(l) {
  const cur = l && l.sort && l.sort !== 'custom' ? ' <span class="tdsortcur">' + SORT_LABEL[l.sort] + '</span>' : '';
  return '<button onclick="openSortPop(this)">並び替え' + cur + '</button>';
}
function priceValueOf(t) {
  if (typeof t.price === 'number' && isFinite(t.price)) return t.price;
  if (typeof t.price === 'string') { const m = t.price.match(/^(\d+)-(\d+)$/); if (m) return (Number(m[1]) + Number(m[2])) / 2; }
  return null;
}
function sortTodos(arr, mode) {
  const a = arr.slice();
  if (mode === 'dueAsc') a.sort(function (x, y) { return cmpDue(x, y, 1); });
  else if (mode === 'dueDesc') a.sort(function (x, y) { return cmpDue(x, y, -1); });
  else if (mode === 'color') a.sort(function (x, y) { const ix = x.color ? TODO_COLORS.indexOf(x.color) : 99, iy = y.color ? TODO_COLORS.indexOf(y.color) : 99; return ix - iy; });
  else if (mode === 'priceDesc' || mode === 'priceAsc') {
    const dir = mode === 'priceDesc' ? -1 : 1;
    a.sort(function (x, y) { const vx = priceValueOf(x), vy = priceValueOf(y); if (vx == null && vy == null) return 0; if (vx == null) return 1; if (vy == null) return -1; return (vx - vy) * dir; });
  }
  else if (mode === 'priceKnown') a.sort(function (x, y) { const kx = priceValueOf(x) == null ? 1 : 0, ky = priceValueOf(y) == null ? 1 : 0; return kx - ky; });
  else if (mode === 'createdDesc') a.sort(function (x, y) { return y.id - x.id; });
  else if (mode === 'createdAsc') a.sort(function (x, y) { return x.id - y.id; });
  return a;
}
function curContainer() {
  if (todoListId) { const l = listById(todoListId); if (l) return { kind: 'list', obj: l, items: todosInList(l.id) }; }
  if (todoTopListId) { const l = listById(todoTopListId); if (l) return { kind: 'list', obj: l, items: todosInList(l.id) }; }
  const f = folderById(todoFolderId); if (f) return { kind: 'folder', obj: f, items: todosDirect(f.id) };
  return null;
}
function reorderGlobal(sortedItems) {
  const ids = new Set(sortedItems.map(function (t) { return t.id; })); let i = 0;
  TodoDB.todos = TodoDB.todos.map(function (t) { return ids.has(t.id) ? sortedItems[i++] : t; });
}
function tdYmd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function dueLabel(due) {
  if (!due) return '';
  const p = due.split('-'); const today = tdYmd(new Date());
  let lb = (+p[1]) + '/' + (+p[2]);
  if (due === today) lb = '今日 ' + lb; else if (due === tdYmd(new Date(Date.now() + 86400000))) lb = '明日 ' + lb;
  return '<span class="tddue' + (due < today ? ' over' : '') + '">' + lb + '</span>';
}
const SVG_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V4.8A1.8 1.8 0 0 1 10.8 3h2.4A1.8 1.8 0 0 1 15 4.8V7"/><path d="M3.5 7h17"/><path d="M5.3 7l.85 12.05A2 2 0 0 0 8.15 21h7.7a2 2 0 0 0 2-1.95L18.7 7"/><path d="M9.2 10.6v6.6M12 10.6v6.6M14.8 10.6v6.6"/></svg>';
const SVG_UNDO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
const SVG_EDIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="5" cy="6.5" r="1.15" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.15" fill="currentColor" stroke="none"/><circle cx="5" cy="17.5" r="1.15" fill="currentColor" stroke="none"/><path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20"/></svg>';
const SVG_MORE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.6"/><circle cx="8.2" cy="12" r="1.25" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none"/><circle cx="15.8" cy="12" r="1.25" fill="currentColor" stroke="none"/></svg>';
const SVG_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
let tdShowPrice = storeGet('diaryStandalone.showPrice.v1') !== '0';
function togglePrice() { tdShowPrice = !tdShowPrice; storeSet('diaryStandalone.showPrice.v1', tdShowPrice ? '1' : '0'); renderTodo(); }
function leftFabsHTML() {
  return '<div class="tdfabpill">'
    + '<button onclick="clearCompleted()" aria-label="完了済みをゴミ箱へ">' + SVG_TRASH + '</button>'
    + '<button class="pprice' + (tdShowPrice ? '' : ' off') + '" onclick="togglePrice()" aria-label="価格表示のオンオフ">¥</button>'
    + (tdUndo ? '<button class="pundo" onclick="undoToggle()" aria-label="元に戻す">' + SVG_UNDO + '</button>' : '')
    + '</div>';
}
let tdColPrice=false, tdColImg=false;
function priceHTML(t) {
  if (!tdShowPrice) return '';
  if (!todoInPriceScope(t)) return '';
  if (t.price == null) return tdColPrice ? '<span class="tdprice"></span>' : '';
  if (typeof t.price === 'string') {
    const m = t.price.match(/^(\d+)-(\d+)$/);
    if (!m) return '<span class="tdprice"></span>';
    return '<span class="tdprice">¥' + Number(m[1]).toLocaleString('ja-JP') + '〜' + Number(m[2]).toLocaleString('ja-JP') + '</span>';
  }
  return '<span class="tdprice">¥' + Number(t.price).toLocaleString('ja-JP') + '</span>';
}
function imgBtnHTML(t) {
  if (!todoInPriceScope(t)) return '';
  if (!t.img) return tdColImg ? '<span class="tdimgph"></span>' : '';
  return '<button class="tdimgbtn" aria-label="写真を見る" onclick="event.stopPropagation();openTodoImg(' + t.id + ')"><img src="' + esc(t.img) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="tdImgErr(this)"></button>';
}
function tdImgErr(img) { const b = img.parentNode; img.remove(); if (b) { b.textContent = '\u{1F5BC}'; b.style.fontSize = '16px'; } }
function openTodoImg(id) {
  const t = (TodoDB.todos || []).find(function (x) { return x.id === id; });
  if (!t || !t.img) return;
  const card = $('tdimgcard'); if (!card) return;
  let priceLine = '';
  if (typeof t.price === 'string') { const m = t.price.match(/^(\d+)-(\d+)$/); if (m) priceLine = '¥' + Number(m[1]).toLocaleString('ja-JP') + '〜' + Number(m[2]).toLocaleString('ja-JP'); }
  else if (t.price != null) priceLine = '¥' + Number(t.price).toLocaleString('ja-JP');
  card.innerHTML = '<img class="ivimg" src="' + esc(t.img) + '" referrerpolicy="no-referrer" alt="">'
    + '<div class="ivmeta"><div class="ivtitle">' + esc(t.title) + '</div>'
    + (priceLine ? '<div class="ivprice">' + priceLine + '</div>' : '')
    + '<div class="ivbtns">' + (t.url ? '<a class="ivlink" href="' + esc(t.url) + '" target="_blank" rel="noopener">商品ページを開く</a>' : '') + '<button class="ivclose" onclick="tdImgClose()">閉じる</button></div></div>';
  const v = $('tdimgview'); if (v) v.classList.add('show');
}
function tdImgClose() { const v = $('tdimgview'); if (v) v.classList.remove('show'); }
function todoRowHTML(t) {
  const st = t.color ? ' style="border-color:' + t.color + (t.done ? ';background:' + t.color : '') + '"' : '';
  const ph = priceHTML(t);
  return '<div class="tdrow' + (ph ? ' hasprice' : '') + '" data-tid="' + t.id + '"><button class="tdcheck' + (t.done ? ' done' : '') + '"' + st + ' onclick="toggleTodo(' + t.id + ')">' + (t.done ? '✓' : '') + '</button>'
    + ph
    + '<div class="tdmain" onclick="openTodoEditForm(' + t.id + ')"><div class="tdtitle' + (t.done ? ' done' : '') + '">' + esc(t.title) + '</div>' + dueLabel(t.due) + '</div>'
    + (!t.done && todoInPriceScope(t) ? '<button class="tdbought" onclick="todoBought(' + t.id + ')" aria-label="買った"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 8h13l-1.1 11a2 2 0 01-2 1.8H8.6a2 2 0 01-2-1.8z"/><path d="M9 10.5V6.5a3 3 0 016 0v4"/><path d="M9.3 14.6l1.9 1.9 3.4-3.6"/></svg></button>' : '')
    + imgBtnHTML(t) + '</div>';
}
function todoSetCols(items) {
  tdColPrice = tdShowPrice && items.some(function (t) { return t.price != null && todoInPriceScope(t); });
  tdColImg = items.some(function (t) { return !!t.img && todoInPriceScope(t); });
}
function todoRowsHTML(items) {
  todoSetCols(items);
  const act = items.filter(function (t) { return !t.done; });
  const done = items.filter(function (t) { return t.done; });
  let h = act.map(todoRowHTML).join('');
  if (done.length) h += '<div class="tddonehead">完了済み</div>' + done.map(todoRowHTML).join('');
  return h;
}
function todoEditRowHTML(t) {
  const on = todoSel.has(t.id);
  const st = (t.color && !on) ? ' style="border-color:' + t.color + '"' : '';
  const ph = priceHTML(t);
  return '<div class="tdrow' + (on ? ' sel' : '') + (ph ? ' hasprice' : '') + '" data-dragid="' + t.id + '"><button class="tdcheck' + (on ? ' done' : '') + '"' + st + ' onclick="toggleSel(' + t.id + ')">' + (on ? '✓' : '') + '</button>'
    + ph
    + '<div class="tdmain"><div class="tdtitle' + (t.done ? ' done' : '') + '">' + esc(t.title) + '</div>' + dueLabel(t.due) + '</div><span class="tdhandle">☰</span></div>';
}
let todoSpecial = null;
function buildTodoHTML() {
  if (!TodoDB) return '';
  if (todoSpecial) return specialHTML(todoSpecial);
  if (todoListId && !listById(todoListId)) { todoListId = null; todoEdit = false; }
  if (todoTopListId && !listById(todoTopListId)) todoTopListId = null;
  if (!todoListId && !todoTopListId && (!todoFolderId || !folderById(todoFolderId))) {
    todoFolderId = null;
    const tabs = todoTabs();
    if (tabs.length) { if (tabs[0].kind === 'folder') todoFolderId = tabs[0].id; else todoTopListId = tabs[0].id; }
  }
  if (todoEdit) { const c = curContainer(); if (c) return editHTML(c); todoEdit = false; }
  if (todoListId) return listHTML(listById(todoListId));
  if (todoFolderId || todoTopListId) return tabsHTML();
  return '<div class="tdfolders"><button class="tdfpill add" onclick="openFolderForm()">＋ フォルダを追加</button><button class="tdfpill add" onclick="openListForm()">＋ リストを追加</button></div><div class="tdnone">フォルダもリストもありません</div><button class="tdfab plus" onclick="openListForm()" aria-label="リストを追加">＋</button>';
}
function renderTodo() {
  const wrap = $('todowrap'); if (!wrap) return;
  renderTodoDirty();
  if (!TodoDB) { try { loadTodo(); } catch (e) {} if (!TodoDB) return; }
  wrap.innerHTML = buildTodoHTML();
  const sec = $('view-todo'); if (sec) sec.classList.toggle('td-sub', !!(todoListId || todoEdit || todoSpecial));
  const pg = wrap.querySelector('.tdpager');
  if (pg) { const tabs = todoTabs(); const ck = currentTabKey(); const i = tabs.findIndex(function (t) { return tabKeyOf(t.kind, t.id) === ck; }); if (i > 0) pg.scrollLeft = i * pg.clientWidth; attachPagerSync(pg); tdChipShownId = ck; centerChip(false); }
}
function tabBodyByKey(key) {
  if (!key) { const tabs = todoTabs(); if (!tabs.length) return ''; key = tabKeyOf(tabs[0].kind, tabs[0].id); }
  const id = +key.slice(1);
  if (key.charAt(0) === 'f') { const f = folderById(id); return f ? folderBodyHTML(f) : ''; }
  const l = listById(id); return l ? topListBodyHTML(l) : '';
}
function sanitizeLayer(layer, tabKeyForPager, S) {
  if (!layer) return [];
  const pg = layer.querySelector('.tdpager');
  if (pg) {
    const stat = document.createElement('div');
    stat.innerHTML = tabBodyByKey(tabKeyForPager);
    pg.replaceWith(stat);
  }
  const fixed = Array.prototype.slice.call(layer.querySelectorAll('.tdfab, .tdfabpill, .tdeditbar, .tddelFab'));
  fixed.forEach(function (el) { el.remove(); });
  const clip = document.createElement('div');
  clip.className = 'tdclip';
  clip.style.marginTop = S + 'px';
  const inner = document.createElement('div');
  inner.style.transform = 'translateY(' + (-S) + 'px)';
  inner.innerHTML = layer.innerHTML;
  layer.innerHTML = '';
  clip.appendChild(inner);
  layer.appendChild(clip);
  return fixed;
}
function slideTo(dir, applyFn) {
  tdUndo = null;
  const wrap = $('todowrap');
  if (!wrap || !TodoDB) { applyFn(); renderTodo(); return; }
  const oldTabKey = currentTabKey();
  const oldHTML = wrap.innerHTML;
  applyFn();
  const sec = $('view-todo'); if (sec) sec.classList.toggle('td-sub', !!(todoListId || todoEdit || todoSpecial));
  const newHTML = buildTodoHTML();
  if (!oldHTML || oldHTML === newHTML) { renderTodo(); return; }
  const h = wrap.offsetHeight;
  const rect = wrap.getBoundingClientRect();
  const S = Math.max(0, Math.round(-rect.top));
  wrap.innerHTML = '<div class="tdghost"></div><div class="tdpagenew"></div>';
  wrap.style.height = h + 'px'; wrap.style.overflow = 'hidden';
  const ghost = wrap.querySelector('.tdghost'), page = wrap.querySelector('.tdpagenew');
  ghost.innerHTML = oldHTML;
  page.innerHTML = newHTML;
  sanitizeLayer(ghost, oldTabKey, S);
  const newFixed = sanitizeLayer(page, currentTabKey(), S);
  newFixed.forEach(function (el) { wrap.appendChild(el); });
  const ease = 'cubic-bezier(.32,.72,.28,1)';
  if (dir === 'push') {
    ghost.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-28%)' }], { duration: 300, easing: ease });
    page.animate([{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], { duration: 300, easing: ease });
  } else {
    ghost.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], { duration: 300, easing: ease });
    page.animate([{ transform: 'translateX(-28%)' }, { transform: 'translateX(0)' }], { duration: 300, easing: ease });
  }
  setTimeout(function () { wrap.style.height = ''; wrap.style.overflow = ''; renderTodo(); const mn = wrap.closest('main'); if (mn) mn.scrollTop = 0; }, 310);
}
function tabChipsHTML() {
  const ck = currentTabKey();
  return '<div class="tdfolders">' + todoTabs().map(function (t) {
    if (t.kind === 'folder') { const x = folderById(t.id); return '<button class="tdfpill' + (ck === 'f' + t.id ? ' on' : '') + '" onclick="pickTodoTab(\'folder\',' + t.id + ')">' + esc(x.name) + '<span class="tdcnt">' + folderAllTodos(x.id).length + '</span></button>'; }
    const x = listById(t.id); return '<button class="tdfpill' + (ck === 'l' + t.id ? ' on' : '') + '" onclick="pickTodoTab(\'list\',' + t.id + ')">' + esc(x.name) + '<span class="tdcnt">' + todosInList(x.id).length + '</span></button>';
  }).join('') + '<button class="tdfpill add" onclick="openTabCreateChooser()">＋</button></div>';
}
function isPriceFolder(f) {
  if (!f) return false;
  if (f.id === 1) return true;
  const n = String(f.name || '').replace(/\s+/g, '');
  return n.indexOf('欲しいもの') === 0 || n.indexOf('ほしいもの') === 0;
}
function priceCheckBtnHTML() {
  if (priceCheckBusy) return '<button disabled>依頼中…</button>';
  if (priceCheckSentAt && Date.now() - priceCheckSentAt < 10000) return '<button onclick="requestPriceCheck()">依頼済み ✓</button>';
  return '<button onclick="requestPriceCheck()">↻ 全件再チェック</button>';
}
function folderBodyHTML(f) {
  const lists = listsInFolder(f.id);
  let h = '<div class="tdsub"><span></span><span class="tdsubR">'
    + (isPriceFolder(f) ? priceCheckBtnHTML() : '')
    + '<button onclick="openListForm()">＋ リスト</button>'
    + '<button onclick="openFolderPop(this)">' + SVG_MORE + 'その他</button></span></div>';
  if (lists.length) h += lists.map(function (l) { return '<button class="tdlistrow" onclick="openTodoList(' + l.id + ')"><span class="nm">' + esc(l.name) + '</span><span class="tdcnt">' + todosInList(l.id).length + '</span><span class="chev">›</span></button>'; }).join('');
  else h += '<div class="tdnone">リストはありません</div>';
  return h;
}
function topListBodyHTML(l) {
  const items = sortTodos(todosInList(l.id), l.sort);
  let h = '<div class="tdsub"><span>' + sortBtnHTML(l) + '</span><span class="tdsubR">'
    + (isPriceList(l) ? priceCheckBtnHTML() : '')
    + '<button onclick="enterEdit()">' + SVG_EDIT + '編集</button>'
    + '<button onclick="openTopListPop(this)">' + SVG_MORE + 'その他</button></span></div>';
  h += items.length ? todoRowsHTML(items) : '<div class="tdnone">ToDoはありません</div>';
  return h;
}
function folderFabsHTML() {
  return leftFabsHTML()
    + '<button class="tdfab plus" onclick="smartAdd()">＋</button>';
}
function tabsHTML() {
  return tabChipsHTML() + '<div class="tdpager" id="tdpager">'
    + todoTabs().map(function (t) { return '<div class="tdpage2" data-tab="' + tabKeyOf(t.kind, t.id) + '">' + (t.kind === 'folder' ? folderBodyHTML(folderById(t.id)) : topListBodyHTML(listById(t.id))) + '</div>'; }).join('')
    + '</div>' + folderFabsHTML();
}
/* ---- folder pager: full-width side-by-side slide, like the original app ---- */
const TD_EASE = 'cubic-bezier(.32,.72,.28,1)';
function tdReducedMotion() { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
function centerChip(smooth) {
  const bar = document.querySelector('#todowrap .tdfolders'); if (!bar) return;
  const on = bar.querySelector('.tdfpill.on'); if (!on) return;
  const target = Math.max(0, on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2);
  try { bar.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' }); } catch (e) { bar.scrollLeft = target; }
}
function pickTabState(kind, id) { todoListId = null; todoSpecial = null; todoEdit = false; todoSel.clear(); if (kind === 'folder') { todoFolderId = id; todoTopListId = null; } else { todoTopListId = id; todoFolderId = null; } }
function pickFolderState(id) { pickTabState('folder', id); }
let tdPagerTimer = null, tdChipShownId = null, tdTrackQueued = false, tdChipLockId = null;
function chipCenterTarget(bar, pill) { return Math.max(0, pill.offsetLeft - (bar.clientWidth - pill.offsetWidth) / 2); }
function tdPagerTrack(pg) {
  if (!pg || !TodoDB) return;
  const W = pg.clientWidth; if (!W) return;
  const pos = pg.scrollLeft / W;
  const bar = document.querySelector('#todowrap .tdfolders');
  const pills = bar ? bar.querySelectorAll('.tdfpill') : [];
  const tabs = todoTabs(); if (!tabs.length) return;
  const i = Math.max(0, Math.min(tabs.length - 1, Math.round(pos)));
  const key = tabKeyOf(tabs[i].kind, tabs[i].id);
  if (key !== tdChipShownId && tdChipLockId === null) {
    tdChipShownId = key;
    tabs.forEach(function (t, k) { if (pills[k]) pills[k].classList.toggle('on', tabKeyOf(t.kind, t.id) === key); });
  }
  if (bar && pills.length && bar.scrollWidth > bar.clientWidth) {
    const i0 = Math.max(0, Math.min(tabs.length - 1, Math.floor(pos)));
    const i1 = Math.min(tabs.length - 1, i0 + 1);
    const fr = Math.max(0, Math.min(1, pos - i0));
    if (pills[i0]) {
      const c0 = chipCenterTarget(bar, pills[i0]);
      const c1 = pills[i1] ? chipCenterTarget(bar, pills[i1]) : c0;
      bar.scrollLeft = c0 + (c1 - c0) * fr;
    }
  }
}
function syncPagerSettle(pg) {
  if (!pg || !document.contains(pg) || !TodoDB) return;
  tdPagerTrack(pg);
  const W = pg.clientWidth; if (!W) return;
  const tabs = todoTabs(); if (!tabs.length) return;
  const i = Math.max(0, Math.min(tabs.length - 1, Math.round(pg.scrollLeft / W)));
  const key = tabKeyOf(tabs[i].kind, tabs[i].id);
  if (tdChipLockId !== null && tdChipLockId === key) tdChipLockId = null;
  if (key === currentTabKey()) return;
  pickTabState(tabs[i].kind, tabs[i].id);
}
function attachPagerSync(pg) {
  if (!pg) return;
  pg.addEventListener('scroll', function () {
    if (!tdTrackQueued) {
      tdTrackQueued = true;
      requestAnimationFrame(function () { tdTrackQueued = false; tdPagerTrack(pg); });
    }
    if (tdPagerTimer) clearTimeout(tdPagerTimer);
    tdPagerTimer = setTimeout(function () { syncPagerSettle(pg); }, 110);
  }, { passive: true });
  pg.addEventListener('scrollend', function () { syncPagerSettle(pg); });
}
function listHTML(l) {
  let items = sortTodos(todosInList(l.id), l.sort);
  const of = folderById(l.folderId);
  if (of && of.showDone === false) items = items.filter(function (t) { return !t.done; });
  let h = '<div class="tdbackbar"><button class="tdback" onclick="closeTodoList()">‹</button><div class="tdltitle">' + esc(l.name) + '</div><button class="tdiconbtn" onclick="openTodoSearch()">' + SVG_SEARCH + '</button></div>';
  h += '<div class="tdsub"><span>' + sortBtnHTML(l) + '</span><span class="tdsubR"><button onclick="enterEdit()">' + SVG_EDIT + '編集</button><button onclick="openListPop(this)">' + SVG_MORE + 'その他</button></span></div>';
  h += items.length ? todoRowsHTML(items) : '<div class="tdnone">ToDoはありません</div>';
  h += leftFabsHTML()
    + '<button class="tdfab plus" onclick="openTodoAddForm()">＋</button>';
  return h;
}
function editHTML(c) {
  const items = sortTodos(c.items, c.obj.sort);
  let h = '<div class="tdedithead"><button class="x" onclick="exitEdit()">✕</button><span class="t">編集</span></div>';
  h += '<div class="tdsub"><button onclick="toggleSelectAll()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/></svg>全て選択</button><button onclick="openSortPop(this)">↑↓ 並び替え</button></div>';
  todoSetCols(items);
  h += '<div data-dragkind="todos">' + (items.length ? items.map(todoEditRowHTML).join('') : '<div class="tdnone">ToDoはありません</div>') + '</div>';
  const off = todoSel.size ? '' : ' off';
  h += '<div class="tdeditbar">'
    + '<button class="' + off.trim() + '" onclick="bulkDue()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></button>'
    + '<button class="' + off.trim() + '" onclick="bulkColor()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="7.6" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M12 21c1-3 3-3.4 4.5-3.4"/></svg></button>'
    + '<button class="' + off.trim() + '" onclick="bulkMove()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>'
    + '<button class="' + off.trim() + '" onclick="bulkDup()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>'
    + '</div>'
    + '<button class="tddelFab' + off + '" onclick="bulkDelete()">' + SVG_TRASH + '</button>';
  return h;
}
function pickTodoTab(kind, id) {
  const key = tabKeyOf(kind, id);
  if (!todoListId && !todoSpecial && !todoEdit && currentTabKey() === key) return;
  const plain = !todoListId && !todoSpecial && !todoEdit && currentTabKey() != null;
  const tabs = todoTabs();
  const ni = tabs.findIndex(function (t) { return tabKeyOf(t.kind, t.id) === key; });
  const pg = document.querySelector('#todowrap .tdpager');
  if (plain && pg && ni >= 0) {
    pickTabState(kind, id);
    const pills = document.querySelectorAll('#todowrap .tdfpill');
    tabs.forEach(function (t, k) { if (pills[k]) pills[k].classList.toggle('on', tabKeyOf(t.kind, t.id) === key); });
    tdChipShownId = key;
    tdChipLockId = key;
    setTimeout(function () { if (tdChipLockId === key) tdChipLockId = null; }, 700);
    pg.scrollTo({ left: ni * pg.clientWidth, behavior: tdReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  pickTabState(kind, id); renderTodo();
}
function pickTodoFolder(id) { pickTodoTab('folder', id); }
function openTodoList(id) { const l = listById(id); if (!l) return; slideTo('push', function () { todoListId = id; if (l.folderId) { todoFolderId = l.folderId; todoTopListId = null; } else { todoTopListId = id; todoFolderId = null; } todoSpecial = null; todoEdit = false; todoSel.clear(); }); }
function closeTodoList() { slideTo('pop', function () { todoListId = null; todoEdit = false; todoSel.clear(); }); }
function openSpecial(kind) { slideTo('push', function () { todoSpecial = kind; todoEdit = false; todoSel.clear(); }); }
function closeSpecial() { slideTo('pop', function () { todoSpecial = null; }); }
function smartAdd() {
  if (todoListId || todoTopListId) { openTodoAddForm(); return; }
  const f = folderById(todoFolderId); if (!f) { openListForm(); return; }
  if (!listsInFolder(f.id).length) { openListForm(); return; }
  openTodoAddForm();
}
function folderFab() { smartAdd(); }
let tdUndo = null;
function flipTodoRow(id, apply) {
  const wrap = $('todowrap');
  let fromTop = null, hadHead = false;
  if (wrap) { const el = wrap.querySelector('[data-tid="' + id + '"]'); if (el) fromTop = el.getBoundingClientRect().top; hadHead = !!wrap.querySelector('.tddonehead'); }
  apply(); touchTodo(); renderTodo();
  if (wrap && fromTop !== null) {
    const el2 = wrap.querySelector('[data-tid="' + id + '"]');
    if (el2) { const dy = fromTop - el2.getBoundingClientRect().top; if (dy) { el2.style.position = 'relative'; el2.style.zIndex = '3'; el2.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'translateY(0px)' }], { duration: 380, easing: 'cubic-bezier(.32,.72,.28,1)' }); } }
    const head = wrap.querySelector('.tddonehead');
    if (head && !hadHead) head.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
}
function toggleTodo(id) { const t = TodoDB.todos.find(function (x) { return x.id === id; }); if (!t) return; const prev = t.done; if (!todoSpecial) tdUndo = { id: id, prev: prev }; if (!prev) playSound('done'); flipTodoRow(id, function () { t.done = !prev; }); }
function undoToggle() { if (!tdUndo) return; const u = tdUndo; tdUndo = null; const t = TodoDB.todos.find(function (x) { return x.id === u.id; }); if (!t) { renderTodo(); return; } flipTodoRow(u.id, function () { t.done = u.prev; }); }
function enterEdit() { todoEdit = true; todoSel.clear(); renderTodo(); }
function exitEdit() { todoEdit = false; todoSel.clear(); renderTodo(); }
function toggleSel(id) { if (todoSel.has(id)) todoSel.delete(id); else todoSel.add(id); renderTodo(); }
function toggleSelectAll() { const c = curContainer(); if (!c) return; if (todoSel.size >= c.items.length && c.items.length) todoSel.clear(); else c.items.forEach(function (t) { todoSel.add(t.id); }); renderTodo(); }
function mergeTodoDb(local, remote) {
  const goneF = new Set((local.goneFolders || []).concat(remote.goneFolders || []));
  const goneL = new Set((local.goneLists || []).concat(remote.goneLists || []));
  const lTrash = {}, rTrash = {};
  (local.trash || []).forEach(function (t) { lTrash[t.id] = true; });
  (remote.trash || []).forEach(function (t) { rTrash[t.id] = true; });
  function unionLocalFirst(lArr, rArr) {
    const seen = {}, out = [];
    (lArr || []).forEach(function (x) { if (!seen[x.id]) { seen[x.id] = true; out.push(x); } });
    (rArr || []).forEach(function (x) { if (!seen[x.id]) { seen[x.id] = true; out.push(x); } });
    return out;
  }
  const rTodo = {};
  (remote.todos || []).forEach(function (t) { rTodo[t.id] = t; });
  const todos = [], done = {};
  (local.todos || []).forEach(function (t) {
    if (rTrash[t.id]) return;
    const r = rTodo[t.id];
    if (r && ((r.price != null && t.price !== r.price) || r.img !== t.img || r.url !== t.url || r.genre !== t.genre)) { const m = Object.assign({}, t); if (r.price != null) m.price = r.price; m.img = r.img; m.url = r.url; m.genre = r.genre; todos.push(m); }
    else todos.push(t);
    done[t.id] = true;
  });
  (remote.todos || []).forEach(function (t) {
    if (done[t.id] || lTrash[t.id]) return;
    todos.push(t); done[t.id] = true;
  });
  return {
    updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0),
    folders: unionLocalFirst(local.folders, remote.folders).filter(function (f) { return !goneF.has(f.id); }),
    lists: unionLocalFirst(local.lists, remote.lists).filter(function (l) { return !goneL.has(l.id); }),
    todos: todos,
    trash: unionLocalFirst(local.trash, remote.trash),
    goneFolders: Array.from(goneF),
    goneLists: Array.from(goneL)
  };
}
let pricePollTimers = [];
function startPricePolls() {
  pricePollTimers.forEach(function (t) { clearTimeout(t); });
  pricePollTimers = [];
  [20000, 45000, 75000, 110000, 150000, 200000, 260000].forEach(function (ms) {
    pricePollTimers.push(setTimeout(function () { if (canSync() && !editing) syncNow('pricepoll'); }, ms));
  });
}
function hasUnpricedWishlist(db) {
  if (!db) return false;
  return (db.todos || []).some(function (t) { return !t.done && t.price == null && todoInPriceScope(t); });
}
function attemptTodoRescue() {
  if (syncRunning) return;
  if (relayReady()) { syncNow('retry'); return; }
}
function renderTodoSyncBox() {
  const box = $('tdsyncbox'), st = $('tdsyncstat'), btn = $('tdsyncbtn');
  if (!st || !btn) return;
  let label = '', color = '';
  if (syncStatus === 'syncing') label = '';
  else if (todoDirty) { label = '未保存の変更あり（自動で保存中）'; color = '#d9a13b'; }
  else if (!relayReady()) { label = '中継未設定'; color = '#e5484d'; }
  else if (syncStatus === 'error') { label = '同期エラー'; color = '#e5484d'; }
  if (box) box.style.display = label ? '' : 'none';
  if (label) { st.textContent = label; st.style.color = color; }
  if (syncStatus === 'syncing') { btn.disabled = true; btn.textContent = '保存中…'; btn.className = 'btn'; }
  else if (!relayReady()) { btn.disabled = false; btn.textContent = '中継を設定'; btn.className = 'btn primary'; }
  else { btn.disabled = false; btn.textContent = 'Driveに保存'; btn.className = 'btn'; }
  renderSyncTime();
}
function fmtSyncTime(ts){
  if(!ts) return '';
  const d = new Date(ts), now = new Date();
  const hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  return d.toDateString() === now.toDateString() ? hm : (d.getMonth()+1) + '/' + d.getDate() + ' ' + hm;
}
function renderSyncTime(){
  const el = $('tdsynctime'); if(!el) return;
  el.textContent = fmtSyncTime(lastSyncAt);
}
function todoSyncBtnTap() {
  if (syncStatus === 'syncing') return;
  if (!relayReady()) { sheetInfo('中継未設定', '設定タブの「同期と写真」で、中継のシークレットを貼ってください。'); return; }
  syncNow('manual');
}
function renderTodoSyncNote() { renderTodoSyncBox(); }
function renderTodoDirty() { renderTodoSyncNote(); }
async function syncTodo() {
  const seq0 = todoEditSeq;
  try {
    if (!TodoDB) return true;
    const q = encodeURIComponent("name='todo.json' and trashed=false");
    const res = await driveFetch('/files?q=' + q + '&fields=' + encodeURIComponent('files(id,name,createdTime)') + '&orderBy=createdTime');
    if (!res.ok) return false;
    const j = await res.json();
    const files = (j.files || []).filter(function (f) { return f.name === 'todo.json'; });
    const tok = null; if (!relayReady()) return false;
    if (!files.length) {
      const up = await driveUploadCreate('todo.json', JSON.stringify(TodoDB), tok);
      if (!up.ok) return false;
      if (hasUnpricedWishlist(TodoDB)) startPricePolls();
      if (todoEditSeq === seq0 && todoDirty) { todoDirty = false; renderSyncStatus(); renderTodoDirty(); }
      return true;
    }
    const file = files[0];
    const dl = await driveFetch('/files/' + encodeURIComponent(file.id) + '?alt=media');
    if (!dl.ok) return false;
    const remote = normalizeTodo(JSON.parse(await dl.text()));
    if (!remote) return false;
    const snap = function (d) { return JSON.stringify({ f: d.folders, l: d.lists, t: d.todos, r: d.trash }); };
    const remoteSnap = snap(remote);
    const merged = mergeTodoDb(TodoDB, remote);
    TodoDB = merged;
    if (migrateTodoStructure()) { TodoDB.updatedAt = Date.now(); }
    saveTodoLocal();
    if (currentView === 'todo') renderTodo();
    if (snap(merged) !== remoteSnap) {
      TodoDB.updatedAt = Date.now(); saveTodoLocal();
      const up = await driveUploadPatch(file.id, JSON.stringify(TodoDB), tok);
      if (!up.ok) return false;
      if (hasUnpricedWishlist(TodoDB)) startPricePolls();
    }
    if (todoEditSeq === seq0 && todoDirty) { todoDirty = false; renderSyncStatus(); renderTodoDirty(); }
    return true;
  } catch (e) { /* todo同期の失敗は日記同期を止めない */ return false; }
}
async function requestPriceCheck() {
  if (priceCheckBusy) return;
  const tok = null;
  if (!relayReady()) { sheetInfo('全件再チェック', '中継が未設定のため、依頼できませんでした。設定タブの「同期と写真」で中継のシークレットを設定してから、もう一度押してください。'); return; }
  priceCheckBusy = true; if (currentView === 'todo') renderTodo();
  try {
    const payload = JSON.stringify({ requestedAt: Date.now(), handledAt: 0, source: 'diary-app' });
    const q = encodeURIComponent("name='price-check-request.json' and trashed=false");
    const res = await driveFetch('/files?q=' + q + '&fields=' + encodeURIComponent('files(id,name,createdTime)') + '&orderBy=createdTime');
    if (!res.ok) throw new Error('search HTTP ' + res.status);
    const j = await res.json();
    const files = (j.files || []).filter(function (f) { return f.name === 'price-check-request.json'; });
    if (files.length) {
      const up = await driveUploadPatch(files[0].id, payload, tok);
      if (!up.ok) throw new Error('update HTTP ' + up.status);
    } else {
      const up = await driveUploadCreate('price-check-request.json', payload, tok);
      if (!up.ok) throw new Error('create HTTP ' + up.status);
    }
    priceCheckBusy = false; priceCheckSentAt = Date.now();
    /* 価格が書かれたらすぐ映るよう、数分間だけ頻繁に取りに行く */
    startPricePolls();
    if (currentView === 'todo') renderTodo();
    setTimeout(function () { if (currentView === 'todo') renderTodo(); }, 10000);
  } catch (e) {
    priceCheckBusy = false;
    if (currentView === 'todo') renderTodo();
    sheetInfo('全件再チェック', '依頼の送信に失敗しました。通信環境を確認して、もう一度押してください。');
  }
}
/* ---- todo form overlay ---- */
let TDOK = null;
let tdGen = 0;
function tdOpen(html) {
  tdGen++;
  const ov = $('tdoverlay');
  const already = ov.classList.contains('open') && ov.classList.contains('show');
  $('tdsheet').innerHTML = html;
  if (already) return;
  ov.classList.add('open');
  requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('show'); }); });
}
function tdClose() {
  tdGen++;
  TDOK = null;
  const ov = $('tdoverlay'); if (!ov) return;
  const gen = tdGen;
  ov.classList.remove('show');
  setTimeout(function () { if (gen === tdGen) { ov.classList.remove('open'); $('tdsheet').innerHTML = ''; } }, 345);
}
function tdOkClick() { if (TDOK) TDOK(); }
function tdHead(title, withOk, backFn) {
  return '<div class="tdfhead">' + (backFn ? '<button class="tdfx" onclick="' + backFn + '">‹</button>' : '<button class="tdfx" onclick="tdClose()">✕</button>')
    + '<div class="tdfttl">' + esc(title) + '</div>' + (withOk ? '<button class="tdfok" onclick="tdOkClick()">✓</button>' : '<span style="width:40px"></span>') + '</div>';
}
function tdConfirm(title, msg, okLabel, fn) {
  tdOpen(tdHead(title, false) + '<div class="tdfbody"><p style="line-height:1.8;font-size:15px">' + esc(msg) + '</p>'
    + '<button class="sheetbtn danger" onclick="TDCONFIRM()">' + esc(okLabel) + '</button>'
    + '<button class="sheetbtn" onclick="tdClose()">キャンセル</button></div>');
  window.TDCONFIRM = function () { tdClose(); fn(); };
}
/* ---- list form ---- */
let lf = null;
function openTabCreateChooser() {
  openSheet('<h3>新規タブを作成</h3>'
    + '<button class="sheetbtn" onclick="closeSheet();openFolderForm()">フォルダを作成</button>'
    + '<button class="sheetbtn" onclick="closeSheet();openListForm()">リストを作成</button>'
    + '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function openListForm() {
  let fid = todoFolderId;
  if (todoListId) { const cl = listById(todoListId); fid = cl ? cl.folderId : null; }
  else if (todoTopListId) fid = null;
  lf = { name: '', folderId: fid, pos: 'first', sort: 'custom' };
  renderListForm();
}
function renderListForm() {
  TDOK = saveListForm;
  const f = lf.folderId ? folderById(lf.folderId) : null;
  tdOpen(tdHead('リストの追加', true) + '<div class="tdfbody">'
    + '<input id="lfname" class="tdfinput" placeholder="リスト名" value="' + escA(lf.name) + '">'
    + '<div class="tdfcard">'
    + '<button class="tdfopt" onclick="lfFolderScreen()"><span class="lb">フォルダ</span><span class="vl">' + esc(f ? f.name : 'なし（最上位）') + '</span><span class="chev">›</span></button>'
    + '<button class="tdfopt" onclick="lfPosToggle()"><span class="lb">リストの挿入位置</span><span class="vl">' + (lf.pos === 'first' ? '先頭' : '最末尾') + '</span><span class="chev">⇅</span></button>'
    + '<button class="tdfopt" onclick="lfSortScreen()"><span class="lb">ToDoの並び順</span><span class="vl">' + SORT_LABEL[lf.sort] + '</span><span class="chev">›</span></button>'
    + '</div></div>');
  const inp = $('lfname'); inp.addEventListener('input', function () { lf.name = inp.value; });
  setTimeout(function () { inp.focus(); }, 80);
}
function lfPosToggle() { lf.pos = lf.pos === 'first' ? 'last' : 'first'; renderListForm(); }
function lfFolderScreen() {
  TDOK = null;
  tdOpen(tdHead('フォルダ選択', false, 'renderListForm()') + '<div class="tdfbody">'
    + '<input id="lfnf" class="tdfinput" placeholder="＋ 新しいフォルダ">'
    + '<div class="tdfcard"><button class="tdfopt" onclick="lfPickFolder(null)"><span class="lb">なし（最上位）</span>' + (!lf.folderId ? '<span class="chk">✓</span>' : '') + '</button>'
    + TodoDB.folders.map(function (f) { return '<button class="tdfopt" onclick="lfPickFolder(' + f.id + ')"><span class="lb">' + esc(f.name) + '</span>' + (lf.folderId === f.id ? '<span class="chk">✓</span>' : '') + '</button>'; }).join('')
    + '</div><p class="tdfnote">「＋ 新しいフォルダ」に名前を入れて Enter でも作れます。フォルダ「なし」のリストは、最上位（フォルダの外）に置かれます。</p></div>');
  const inp = $('lfnf');
  inp.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { const nm = inp.value.trim(); if (!nm) return; const f = { id: Date.now(), name: nm, sort: 'custom' }; TodoDB.folders.push(f); touchTodo(); lf.folderId = f.id; renderListForm(); }
  });
}
function lfPickFolder(id) { lf.folderId = id; renderListForm(); }
function lfSortScreen() {
  TDOK = null;
  const opt = function (key, sub) { return '<button class="tdfopt" onclick="lfPickSort(\'' + key + '\')"><span class="lb">' + SORT_LABEL[key] + (sub ? '<span class="tdfsub">' + sub + '</span>' : '') + '</span>' + (lf.sort === key ? '<span class="chk">✓</span>' : '') + '</button>'; };
  tdOpen(tdHead('並び順の選択', false, 'renderListForm()') + '<div class="tdfbody"><div class="tdfcard">'
    + opt('custom', '手動で並び替え') + opt('dueDesc', '') + opt('dueAsc', '') + opt('color', '') + opt('priceDesc', '') + opt('priceAsc', '') + opt('priceKnown', '') + opt('createdDesc', '') + opt('createdAsc', '')
    + '</div><p class="tdfnote">この設定は、その他の並び替えからいつでも変更できます</p></div>');
}
function lfPickSort(key) { lf.sort = key; renderListForm(); }
function saveListForm() {
  const nm = (lf.name || '').trim(); if (!nm) return;
  const l = { id: Date.now(), folderId: lf.folderId, name: nm, sort: lf.sort };
  const arr = TodoDB.lists;
  if (lf.pos === 'first') { const idx = arr.findIndex(function (x) { return x.folderId === l.folderId; }); if (idx < 0) arr.push(l); else arr.splice(idx, 0, l); }
  else arr.push(l);
  touchTodo(); todoListId = null; if (l.folderId) { todoFolderId = l.folderId; todoTopListId = null; } else { todoTopListId = l.id; todoFolderId = null; } tdClose(); renderTodo();
}
/* ---- folder form ---- */
let ff = null;
function openFolderForm() { ff = { name: '', pos: 'last' }; renderFolderForm(); }
function renderFolderForm() {
  TDOK = saveFolderForm;
  tdOpen(tdHead('フォルダの追加', true) + '<div class="tdfbody">'
    + '<input id="ffname" class="tdfinput" placeholder="フォルダ名" value="' + escA(ff.name) + '">'
    + '<div class="tdflabel">フォルダの挿入位置</div><div class="tdseg" style="margin-top:0">'
    + '<button class="' + (ff.pos === 'first' ? 'on' : '') + '" onclick="ffPos(\'first\')">先頭</button>'
    + '<button class="' + (ff.pos === 'last' ? 'on' : '') + '" onclick="ffPos(\'last\')">最末尾</button></div></div>');
  const inp = $('ffname'); inp.addEventListener('input', function () { ff.name = inp.value; });
  setTimeout(function () { inp.focus(); }, 80);
}
function ffPos(p) { ff.pos = p; renderFolderForm(); }
function saveFolderForm() {
  const nm = (ff.name || '').trim(); if (!nm) return;
  const f = { id: Date.now(), name: nm, sort: 'custom' };
  if (ff.pos === 'first') TodoDB.folders.unshift(f); else TodoDB.folders.push(f);
  todoFolderId = f.id; todoListId = null; todoTopListId = null; touchTodo(); tdClose(); renderTodo();
}
/* ---- todo add / edit form ---- */
let tf = null;
function openTodoAddForm() {
  const c = curContainer(); if (!c) return;
  if (c.kind === 'list') { openQuickAdd(c); return; }
  if (c.kind === 'folder' && listsInFolder(c.obj.id).length) { openQuickAdd(c); return; }
  tf = { todoId: null, listId: c.kind === 'list' ? c.obj.id : null, folderId: c.kind === 'folder' ? c.obj.id : null, title: '', due: '', color: null, pickList: c.kind === 'folder' };
  if (tf.pickList) { const ls = listsInFolder(tf.folderId); if (ls.length) tf.listId = ls[0].id; }
  renderTodoForm();
}
function tfListScreen() {
  TDOK = null;
  tdOpen(tdHead('入れるリスト', false, 'renderTodoForm()') + '<div class="tdfbody"><div class="tdfcard">'
    + listsInFolder(tf.folderId).map(function (l) { return '<button class="tdfopt" onclick="tfPickList(' + l.id + ')"><span class="lb">' + esc(l.name) + '</span>' + (tf.listId === l.id ? '<span class="chk">✓</span>' : '') + '</button>'; }).join('')
    + '</div></div>');
}
function tfPickList(id) { tf.listId = id; renderTodoForm(); }
function openTodoEditForm(id) {
  const t = TodoDB.todos.find(function (x) { return x.id === id; }); if (!t) return;
  tf = { todoId: t.id, listId: t.listId, folderId: t.folderId, title: t.title, due: t.due || '', color: t.color || null };
  renderTodoForm();
}
function renderTodoForm() {
  TDOK = saveTodoForm;
  tdOpen(tdHead(tf.todoId ? 'ToDoを編集' : 'ToDoの追加', true) + '<div class="tdfbody">'
    + '<input id="tftitle" class="tdfinput" placeholder="ToDo名" value="' + escA(tf.title) + '">'
    + (tf.pickList ? '<div class="tdfcard" style="margin-top:14px"><button class="tdfopt" onclick="tfListScreen()"><span class="lb">入れるリスト</span><span class="vl">' + esc((listById(tf.listId) || {}).name || '') + '</span><span class="chev">›</span></button></div>' : '')
    + '<div class="tdflabel">期限</div><div style="display:flex;gap:8px;align-items:center">'
    + '<input id="tfdue" type="date" class="tdfinput" style="flex:1" value="' + esc(tf.due || '') + '">'
    + '<button class="tdfx" style="border-radius:12px;width:auto;padding:0 14px;font-size:13px" onclick="tfClearDue()">クリア</button></div>'
    + '<div class="tdflabel">色</div><div class="tdcolors">'
    + '<button class="tdcolor' + (!tf.color ? ' on' : '') + '" style="background:var(--card2)" onclick="tfPickColor(null)">✕</button>'
    + TODO_COLORS.map(function (col) { return '<button class="tdcolor' + (tf.color === col ? ' on' : '') + '" style="background:' + col + '" onclick="tfPickColor(\'' + col + '\')"></button>'; }).join('')
    + '</div>'
    + (tf.todoId ? '<button class="sheetbtn danger" style="margin-top:34px" onclick="tfDelete()">このToDoを削除</button>' : '')
    + '</div>');
  const inp = $('tftitle'); inp.addEventListener('input', function () { tf.title = inp.value; });
  $('tfdue').addEventListener('change', function (e) { tf.due = e.target.value; });
  if (!tf.todoId) setTimeout(function () { inp.focus(); }, 80);
}
function tfClearDue() { tf.due = ''; const d = $('tfdue'); if (d) d.value = ''; }
function tfPickColor(col) { tf.color = col; renderTodoForm(); }
function saveTodoForm() {
  const nm = (tf.title || '').trim(); if (!nm) return;
  if (tf.todoId) {
    const t = TodoDB.todos.find(function (x) { return x.id === tf.todoId; });
    if (t) { t.title = nm; t.due = tf.due || null; t.color = tf.color || null; }
  } else {
    TodoDB.todos.push({ id: Date.now(), listId: tf.listId, folderId: tf.folderId, title: nm, done: false, due: tf.due || null, color: tf.color || null, price: null });
  }
  touchTodo(); tdClose(); renderTodo();
}
function tfDelete() {
  const id = tf.todoId;
  tdConfirm('ToDoを削除', 'このToDoをゴミ箱に移動しますか？', '削除する', function () {
    const t = TodoDB.todos.find(function (x) { return x.id === id; });
    if (t) { moveToTrash([t]); TodoDB.todos = TodoDB.todos.filter(function (x) { return x.id !== id; }); }
    touchTodo(); renderTodo();
  });
}
/* ---- bulk register ---- */
let brk = null;
function openBulkRegister() {
  const c = curContainer(); if (!c) return; brk = c;
  TDOK = saveBulkRegister;
  tdOpen(tdHead('Todoをまとめて登録', true) + '<div class="tdfbody">'
    + '<textarea id="brtext" class="tdfinput" placeholder="1行に1つずつ入力"></textarea>'
    + '<p class="tdfnote">改行ごとに1件のToDoとして「' + esc(c.obj.name) + '」へ登録します。</p></div>');
  setTimeout(function () { $('brtext').focus(); }, 80);
}
function saveBulkRegister() {
  const lines = $('brtext').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  if (!lines.length) { tdClose(); return; }
  const base = Date.now();
  lines.forEach(function (title, i) {
    TodoDB.todos.push({ id: base + i, listId: brk.kind === 'list' ? brk.obj.id : null, folderId: brk.kind === 'folder' ? brk.obj.id : null, title: title, done: false, due: null, color: null });
  });
  touchTodo(); tdClose(); renderTodo();
}
/* ---- quick add (v2.42): bottom popup for rapid consecutive entry, modelled on the reference app ---- */
let qa = null, qaLastId = 0;
function openQuickAdd(c) {
  qa = { listId: c.kind === 'list' ? c.obj.id : listsInFolder(c.obj.id)[0].id, folderId: null, color: null, due: '', preset: -1 };
  const lr = $('qalistrow');
  if (c.kind === 'folder') { lr.style.display = ''; qaListRender(c.obj.id); } else { lr.style.display = 'none'; }
  $('qacolors').innerHTML = qaColorsHTML();
  $('qatitle').value = '';
  const di = $('qadue'); di.value = ''; di.style.display = 'none';
  $('qahint').textContent = '';
  qaChipsRender();
  $('tdquick').classList.add('open');
  qaFit();
  setTimeout(function () { const i = $('qatitle'); if (i) i.focus(); }, 300);
}
function qaListRender(folderId) {
  $('qalistchips').innerHTML = listsInFolder(folderId).map(function (l) { return '<button type="button" class="qalistchip' + (qa.listId === l.id ? ' on' : '') + '" onclick="qaPickList(' + folderId + ',' + l.id + ')">' + esc(l.name) + '</button>'; }).join('');
}
function qaPickList(folderId, id) { qa.listId = id; qaListRender(folderId); const i = $('qatitle'); if (i) i.focus(); }
function qaColorsHTML() {
  return '<button type="button" class="qacolor none' + (!qa.color ? ' on' : '') + '" onclick="qaPickColor(null)" aria-label="色なし">' + (!qa.color ? '✓' : '') + '</button>'
    + TODO_COLORS.map(function (col) { return '<button type="button" class="qacolor' + (qa.color === col ? ' on' : '') + '" style="background:' + col + '" onclick="qaPickColor(\'' + col + '\')" aria-label="色">' + (qa.color === col ? '✓' : '') + '</button>'; }).join('');
}
function qaPickColor(col) { qa.color = col; $('qacolors').innerHTML = qaColorsHTML(); const i = $('qatitle'); if (i) i.focus(); }
function qaChipsRender() {
  $('qachip-today').classList.toggle('on', qa.preset === 0);
  $('qachip-tmr').classList.toggle('on', qa.preset === 1);
  $('qachip-date').classList.toggle('on', !!qa.due && qa.preset === -1);
}
function qaDuePreset(days) {
  if (qa.preset === days) { qa.preset = -1; qa.due = ''; }
  else { qa.preset = days; const d = new Date(); d.setDate(d.getDate() + days); qa.due = tdYmd(d); }
  const di = $('qadue'); if (di) { di.value = qa.due; di.style.display = 'none'; }
  qaChipsRender();
}
function qaToggleDate() {
  const di = $('qadue'); if (!di) return;
  const show = di.style.display === 'none';
  di.style.display = show ? '' : 'none';
  if (show) di.focus();
}
function qaDateChanged() { const di = $('qadue'); qa.due = di.value || ''; qa.preset = -1; qaChipsRender(); }
function qaSubmit(ev) {
  if (ev) ev.preventDefault();
  if (!qa) return false;
  const inp = $('qatitle'); const nm = (inp.value || '').trim();
  if (!nm) return false;
  const id = Math.max(Date.now(), qaLastId + 1); qaLastId = id;
  TodoDB.todos.push({ id: id, listId: qa.listId, folderId: qa.folderId, title: nm, done: false, due: qa.due || null, color: qa.color || null, price: null });
  touchTodo(); renderTodo();
  inp.value = '';
  $('qahint').textContent = '「' + nm + '」を追加';
  inp.focus();
  return false;
}
function qaClose() { const w = $('tdquick'); if (w) w.classList.remove('open'); const i = $('qatitle'); if (i) i.blur(); }
function qaFit() {
  if (!qa) return;
  const card = $('qacard'); if (!card) return;
  const vv = window.visualViewport;
  let kb = 0;
  if (vv) kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
  card.style.bottom = (kb + 10) + 'px';
}
if (window.visualViewport) { visualViewport.addEventListener('resize', qaFit); visualViewport.addEventListener('scroll', qaFit); }
/* ---- popover menus ---- */
let TDACTS = [], tdPopAnchor = null;
function tdPopOpen(html) {
  const card = $('tdpopcard'); card.innerHTML = html;
  $('tdpop').classList.add('open');
  const r = tdPopAnchor && tdPopAnchor.getBoundingClientRect ? tdPopAnchor.getBoundingClientRect() : { bottom: 140, left: window.innerWidth - 262, right: window.innerWidth - 12 };
  const cw = card.offsetWidth || 250, ch = card.offsetHeight || 300;
  const left = Math.max(8, Math.min(r.left != null ? r.left : (window.innerWidth - r.right), window.innerWidth - cw - 8));
  const top = Math.max(8, Math.min(r.bottom + 8, window.innerHeight - ch - 8));
  card.style.left = left + 'px';
  card.style.right = 'auto';
  card.style.top = top + 'px';
}
function tdPopClose() { const p = $('tdpop'); if (p) p.classList.remove('open'); const c = $('tdpopcard'); if (c) c.innerHTML = ''; }
function tdPopShow(anchor, items) {
  if (anchor) tdPopAnchor = anchor;
  TDACTS = items;
  tdPopOpen(items.map(function (it, i) {
    if (it.title) return '<div class="poptitle">' + esc(it.title) + '</div>';
    return '<button class="popitem' + (it.danger ? ' danger' : '') + '" onclick="tdPopAct(' + i + ')">' + esc(it.label) + (it.chev ? '<span class="chev">›</span>' : '') + (it.check ? '<span class="chk">✓</span>' : '') + '</button>';
  }).join(''));
}
function tdPopAct(i) {
  const it = TDACTS[i]; if (!it || it.title) return;
  if (it.keepOpen) { if (it.fn) it.fn(); return; }
  tdPopClose(); if (it.fn) setTimeout(it.fn, 20);
}
let todoSortUndo = null;
try { todoSortUndo = JSON.parse(localStorage.getItem('diaryStandalone.sortUndo.v1') || 'null'); } catch (e) {}
function undoOnceSort() {
  if (!todoSortUndo) return;
  const c = curContainer(); if (!c || c.obj.id !== todoSortUndo.listId) return;
  const pos = {}; todoSortUndo.ids.forEach(function (id, i) { pos[id] = i; });
  const restored = c.items.slice().sort(function (x, y) { const px = pos[x.id] != null ? pos[x.id] : 1e9, py = pos[y.id] != null ? pos[y.id] : 1e9; return px - py; });
  reorderGlobal(restored);
  todoSortUndo = null; try { localStorage.removeItem('diaryStandalone.sortUndo.v1'); } catch (e) {}
  touchTodo(); renderTodo();
}
function sortPageItems() {
  const c = curContainer(); if (!c) return [];
  const fix = function (mode) { return function () { c.obj.sort = mode; touchTodo(); renderTodo(); }; };
  const once = function (mode) { return function () { todoSortUndo = { listId: c.obj.id, ids: c.items.map(function (t) { return t.id; }) }; try { localStorage.setItem('diaryStandalone.sortUndo.v1', JSON.stringify(todoSortUndo)); } catch (e) {} reorderGlobal(sortTodos(c.items, mode)); touchTodo(); renderTodo(); }; };
  const cur = c.obj.sort;
  const items = [
    { title: '並び順を固定' },
    { label: SORT_LABEL.dueDesc, check: cur === 'dueDesc', fn: fix('dueDesc') },
    { label: SORT_LABEL.dueAsc, check: cur === 'dueAsc', fn: fix('dueAsc') },
    { label: '色別', check: cur === 'color', fn: fix('color') },
    { label: SORT_LABEL.priceDesc, check: cur === 'priceDesc', fn: fix('priceDesc') },
    { label: SORT_LABEL.priceAsc, check: cur === 'priceAsc', fn: fix('priceAsc') },
    { label: SORT_LABEL.priceKnown, check: cur === 'priceKnown', fn: fix('priceKnown') },
    { label: SORT_LABEL.createdDesc, check: cur === 'createdDesc', fn: fix('createdDesc') },
    { label: SORT_LABEL.createdAsc, check: cur === 'createdAsc', fn: fix('createdAsc') },
    { label: 'カスタム', check: cur === 'custom', fn: fix('custom') },
    { title: '一度だけ並び替え' },
    { label: SORT_LABEL.dueDesc, fn: once('dueDesc') },
    { label: SORT_LABEL.dueAsc, fn: once('dueAsc') },
    { label: '色別', fn: once('color') },
    { label: SORT_LABEL.priceDesc, fn: once('priceDesc') },
    { label: SORT_LABEL.priceAsc, fn: once('priceAsc') },
    { label: SORT_LABEL.priceKnown, fn: once('priceKnown') },
    { label: SORT_LABEL.createdDesc, fn: once('createdDesc') },
    { label: SORT_LABEL.createdAsc, fn: once('createdAsc') }
  ];
  if (todoSortUndo && todoSortUndo.listId === c.obj.id) items.unshift({ label: '並び替えを元に戻す', fn: undoOnceSort });
  return items;
}
function openSortPop(anchor) { tdPopShow(anchor, sortPageItems()); }
function listPopItems(l) {
  const items = [];
  if (isPriceFolder(folderById(l.folderId)) || isPriceList(l)) items.push({ label: '全件再チェック', fn: function () { requestPriceCheck(); } });
  items.push(
    { label: 'リスト名を編集', fn: function () { openRename('list', l.id); } },
    { label: '並び替え', chev: true, fn: function () { tdPopShow(null, sortPageItems()); } },
    { label: '全てを完了済みに', fn: function () { setAllDone(true); } },
    { label: '全てを未完了に', fn: function () { setAllDone(false); } },
    { label: 'Todoをまとめて登録', fn: openBulkRegister },
    { label: 'リストをコピー', fn: function () { copyListById(l.id); } },
    { label: 'リストをシェア', fn: shareList },
    { label: 'リストを削除', danger: true, fn: function () { confirmDeleteListById(l.id); } }
  );
  return items;
}
function openListPop(anchor) { const l = listById(todoListId); if (!l) return; tdPopShow(anchor, listPopItems(l)); }
function openTopListPop(anchor) { const l = listById(todoTopListId); if (!l) return; tdPopShow(anchor, listPopItems(l)); }
function openFolderPop(anchor) {
  const f = folderById(todoFolderId); if (!f) return;
  tdPopShow(anchor, [
    { label: 'フォルダ名の編集', fn: function () { openRename('folder', f.id); } },
    { label: 'リスト順の並び替え', fn: function () { openAdminLists(f.id); } },
    { label: '表示設定', chev: true, fn: function () { tdPopShow(null, displayItems(f)); } },
    { label: 'フォルダの削除', danger: true, fn: confirmDeleteFolder }
  ]);
}
function displayItems(f) {
  return [
    { title: '表示設定' },
    { label: '完了済みToDoを表示', check: f.showDone !== false, keepOpen: true, fn: function () { f.showDone = (f.showDone === false); touchTodo(); renderTodo(); tdPopShow(null, displayItems(f)); } }
  ];
}
function setAllDone(v) {
  const c = curContainer(); if (!c) return;
  const scope = c.kind === 'folder' ? folderAllTodos(c.obj.id) : c.items;
  scope.forEach(function (t) { t.done = v; });
  touchTodo(); renderTodo();
}
function copyListById(lid) {
  const l = listById(lid); if (!l) return;
  const nl = { id: Date.now(), folderId: l.folderId, name: l.name + 'のコピー', sort: l.sort };
  TodoDB.lists.push(nl);
  const base = Date.now();
  todosInList(l.id).forEach(function (t, i) { TodoDB.todos.push({ id: base + i + 1, listId: nl.id, folderId: null, title: t.title, done: false, due: t.due, color: t.color, price: t.price != null ? t.price : null }); });
  touchTodo(); renderTodo();
}
function shareList() {
  const c = curContainer(); if (!c) return;
  const text = c.obj.name + '\n' + sortTodos(c.items, c.obj.sort).map(function (t) { return (t.done ? '✓ ' : '・') + t.title; }).join('\n');
  const done = function () { openSheet('<h3>コピーしました</h3><p class="msg">リストの内容をテキストでコピーしました。貼り付けて送れます。</p><button class="sheetbtn primary" onclick="closeSheet()">閉じる</button>'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
  else { fallbackCopy(text); done(); }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
}
function confirmDeleteListById(lid) {
  const l = listById(lid); if (!l) return;
  openSheet('<h3>リストを削除</h3><p class="msg">「' + esc(l.name) + '」とその中身をすべて削除します。</p>'
    + '<button class="sheetbtn danger" onclick="doDeleteListById(' + lid + ')">削除する</button>'
    + '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function doDeleteListById(id) {
  moveToTrash(todosInList(id));
  TodoDB.todos = TodoDB.todos.filter(function (t) { return t.listId !== id; });
  TodoDB.lists = TodoDB.lists.filter(function (l) { return l.id !== id; });
  if (TodoDB.goneLists.indexOf(id) < 0) TodoDB.goneLists.push(id);
  fixTabAfterDelete();
  touchTodo(); closeSheet(); renderTodo();
}
function confirmDeleteFolder() {
  const f = folderById(todoFolderId); if (!f) return;
  openSheet('<h3>フォルダを削除</h3><p class="msg">「' + esc(f.name) + '」の中のリストとToDoをすべて削除します。</p>'
    + '<button class="sheetbtn danger" onclick="doDeleteFolder(' + f.id + ')">削除する</button>'
    + '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function doDeleteFolder(id) {
  const listIds = new Set(listsInFolder(id).map(function (l) { return l.id; }));
  moveToTrash(folderAllTodos(id));
  TodoDB.todos = TodoDB.todos.filter(function (t) { return t.folderId !== id && !listIds.has(t.listId); });
  TodoDB.lists = TodoDB.lists.filter(function (l) { return l.folderId !== id; });
  TodoDB.folders = TodoDB.folders.filter(function (f) { return f.id !== id; });
  if (TodoDB.goneFolders.indexOf(id) < 0) TodoDB.goneFolders.push(id);
  listIds.forEach(function (lid) { if (TodoDB.goneLists.indexOf(lid) < 0) TodoDB.goneLists.push(lid); });
  fixTabAfterDelete();
  touchTodo(); closeSheet(); renderTodo();
}
function clearCompleted() {
  const c = curContainer(); if (!c) return;
  const scope = c.kind === 'folder' ? folderAllTodos(c.obj.id) : c.items;
  const done = scope.filter(function (t) { return t.done; });
  if (!done.length) { openSheet('<h3>完了済みはありません</h3><button class="sheetbtn primary" onclick="closeSheet()">閉じる</button>'); return; }
  openSheet('<h3>完了済みを削除</h3><p class="msg">完了済みのToDo ' + done.length + '件を削除します。</p>'
    + '<button class="sheetbtn danger" onclick="doClearCompleted()">削除する</button>'
    + '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function doClearCompleted() {
  const c = curContainer(); if (!c) { closeSheet(); return; }
  const scope = c.kind === 'folder' ? folderAllTodos(c.obj.id) : c.items;
  const doneItems = scope.filter(function (t) { return t.done; });
  const ids = new Set(doneItems.map(function (t) { return t.id; }));
  moveToTrash(doneItems);
  TodoDB.todos = TodoDB.todos.filter(function (t) { return !ids.has(t.id); });
  touchTodo(); closeSheet(); renderTodo();
}
/* ---- rename ---- */
let rn = null;
function openRename(kind, id) {
  const obj = kind === 'list' ? listById(id) : folderById(id); if (!obj) return;
  rn = { kind: kind, id: id };
  TDOK = saveRename;
  tdOpen(tdHead(kind === 'list' ? 'リスト名編集' : 'フォルダ名編集', true) + '<div class="tdfbody">'
    + '<input id="rnname" class="tdfinput" value="' + escA(obj.name) + '"></div>');
  const inp = $('rnname'); setTimeout(function () { inp.focus(); inp.select(); }, 80);
}
function saveRename() {
  const nm = $('rnname').value.trim(); if (!nm) return;
  const obj = rn.kind === 'list' ? listById(rn.id) : folderById(rn.id);
  if (obj) obj.name = nm;
  touchTodo(); tdClose(); renderTodo();
}
/* ---- bulk ops (edit mode) ---- */
function selTodos() { return TodoDB.todos.filter(function (t) { return todoSel.has(t.id); }); }
function bulkDue() {
  if (!todoSel.size) return;
  TDOK = function () { const v = $('bddate').value || null; selTodos().forEach(function (t) { t.due = v; }); touchTodo(); tdClose(); renderTodo(); };
  tdOpen(tdHead('期限を設定', true) + '<div class="tdfbody"><p class="tdfnote" style="margin:0 0 12px">選択中の ' + todoSel.size + '件すべてに同じ期限を設定します。</p>'
    + '<input id="bddate" type="date" class="tdfinput">'
    + '<button class="sheetbtn" style="margin-top:16px" onclick="bulkDueClear()">期限をクリア</button></div>');
}
function bulkDueClear() { selTodos().forEach(function (t) { t.due = null; }); touchTodo(); tdClose(); renderTodo(); }
function bulkColor() {
  if (!todoSel.size) return;
  TDOK = null;
  tdOpen(tdHead('色を設定', false) + '<div class="tdfbody"><p class="tdfnote" style="margin:0 0 12px">選択中の ' + todoSel.size + '件すべてに色をつけます。</p><div class="tdcolors">'
    + '<button class="tdcolor" style="background:var(--card2)" onclick="bulkColorPick(null)">✕</button>'
    + TODO_COLORS.map(function (col) { return '<button class="tdcolor" style="background:' + col + '" onclick="bulkColorPick(\'' + col + '\')"></button>'; }).join('')
    + '</div></div>');
}
function bulkColorPick(col) { selTodos().forEach(function (t) { t.color = col; }); touchTodo(); tdClose(); renderTodo(); }
function bulkMove() {
  if (!todoSel.size) return;
  TDOK = null;
  let rows = TodoDB.folders.map(function (f) {
    return listsInFolder(f.id).map(function (l) { return '<button class="tdfopt" onclick="bulkMoveTo(\'list\',' + l.id + ')"><span class="lb">' + esc(l.name) + '<span class="tdfsub">' + esc(f.name) + '</span></span></button>'; }).join('');
  }).join('');
  rows += topLists().map(function (l) { return '<button class="tdfopt" onclick="bulkMoveTo(\'list\',' + l.id + ')"><span class="lb">' + esc(l.name) + '<span class="tdfsub">最上位</span></span></button>'; }).join('');
  tdOpen(tdHead('移動先を選択', false) + '<div class="tdfbody"><div class="tdfcard">' + rows + '</div></div>');
}
function bulkMoveTo(kind, id) {
  const l = listById(id); if (!l) return;
  selTodos().forEach(function (t) { t.listId = id; t.folderId = l.folderId; });
  touchTodo(); tdClose(); exitEdit();
}
function bulkDup() {
  if (!todoSel.size) return;
  const c = curContainer(); if (!c) return;
  const base = Date.now();
  sortTodos(c.items, c.obj.sort).filter(function (t) { return todoSel.has(t.id); })
    .forEach(function (t, i) { TodoDB.todos.push({ id: base + i, listId: t.listId, folderId: t.folderId, title: t.title, done: false, due: t.due, color: t.color, price: t.price != null ? t.price : null }); });
  todoSel.clear(); touchTodo(); renderTodo();
}
function bulkDelete() {
  if (!todoSel.size) return;
  const n = todoSel.size;
  tdConfirm('選択中のToDoを削除', n + '件のToDoをゴミ箱に移動しますか？', '削除する', function () {
    moveToTrash(selTodos());
    TodoDB.todos = TodoDB.todos.filter(function (t) { return !todoSel.has(t.id); });
    todoSel.clear(); todoEdit = false; touchTodo(); renderTodo();
  });
}
/* ---- search ---- */
function openTodoSearch() {
  TDOK = null;
  tdOpen(tdHead('ToDoを検索', false) + '<div class="tdfbody">'
    + '<input id="tsq" class="tdfinput" placeholder="キーワード">'
    + '<div id="tsresults" style="margin-top:10px"></div></div>');
  const inp = $('tsq');
  inp.addEventListener('input', function () { renderTodoSearch(inp.value.trim()); });
  setTimeout(function () { inp.focus(); }, 80);
}
function renderTodoSearch(q) {
  const box = $('tsresults'); if (!box) return;
  if (!q) { box.innerHTML = ''; return; }
  const hits = TodoDB.todos.filter(function (t) { return t.title.indexOf(q) >= 0; }).slice(0, 60);
  box.innerHTML = hits.length ? hits.map(function (t) {
    const where = t.listId ? (listById(t.listId) ? listById(t.listId).name : '') : (folderById(t.folderId) ? folderById(t.folderId).name + '（直下）' : '');
    return '<button class="tdfopt" style="border-bottom:1px solid var(--line)" onclick="gotoTodo(' + t.id + ')"><span class="lb">' + esc(t.title) + '<span class="tdfsub">' + esc(where) + '</span></span></button>';
  }).join('') : '<div class="tdnone">見つかりませんでした</div>';
}
function gotoTodo(id) {
  const t = TodoDB.todos.find(function (x) { return x.id === id; }); if (!t) return;
  tdClose(); todoEdit = false; todoSel.clear();
  if (t.listId) { const l = listById(t.listId); if (l && !l.folderId) { todoTopListId = l.id; todoFolderId = null; } else { todoFolderId = l ? l.folderId : todoFolderId; todoTopListId = null; } todoListId = t.listId; }
  else { todoListId = null; todoFolderId = t.folderId; todoTopListId = null; }
  showView('todo'); renderTodo();
}
/* ---- trash ---- */
function moveToTrash(items) {
  if (items && items.length) playSound('trash');
  const now = Date.now();
  items.forEach(function (t, i) { const c = Object.assign({}, t); c.deletedAt = now + i; TodoDB.trash.push(c); });
}
function restoreTodo(id) {
  const i = TodoDB.trash.findIndex(function (t) { return t.id === id; }); if (i < 0) return;
  playSound('restore');
  const t = TodoDB.trash[i]; TodoDB.trash.splice(i, 1);
  if (t.listId && !listById(t.listId)) t.listId = null;
  if (t.listId) { t.folderId = listById(t.listId).folderId; }
  else {
    let f = t.folderId ? folderById(t.folderId) : null;
    if (!f) f = TodoDB.folders[0] || null;
    if (f) {
      const ls = listsInFolder(f.id);
      if (ls.length) { t.listId = ls[0].id; t.folderId = f.id; }
      else { const nl = { id: newTdId(), folderId: f.id, name: f.name, sort: 'custom' }; TodoDB.lists.push(nl); t.listId = nl.id; t.folderId = f.id; }
    } else {
      const tl = topLists();
      if (tl.length) { t.listId = tl[0].id; t.folderId = null; }
      else { const nl = { id: newTdId(), folderId: null, name: 'リスト', sort: 'custom' }; TodoDB.lists.push(nl); t.listId = nl.id; t.folderId = null; }
    }
  }
  delete t.deletedAt;
  TodoDB.todos.push(t); touchTodo(); renderTodo();
}
function purgeTodo(id) { TodoDB.trash = TodoDB.trash.filter(function (t) { return t.id !== id; }); touchTodo(); renderTodo(); }
function purgeAllTrash() {
  openSheet('<h3>ゴミ箱を空にする</h3><p class="msg">ゴミ箱の中身をすべて完全に削除します。元に戻せません。</p>'
    + '<button class="sheetbtn danger" onclick="doPurgeAllTrash()">完全に削除</button>'
    + '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function doPurgeAllTrash() { TodoDB.trash = []; touchTodo(); closeSheet(); renderTodo(); }
/* ---- special views （期限付き/今日/カレンダー/ゴミ箱） ---- */
function tdBackbar(title) { return '<div class="tdbackbar"><button class="tdback" onclick="closeSpecial()">‹</button><div class="tdltitle">' + esc(title) + '</div><span style="width:42px"></span></div>'; }
function specialRowHTML(t) {
  const where = t.listId ? (listById(t.listId) ? listById(t.listId).name : '') : (folderById(t.folderId) ? folderById(t.folderId).name : '');
  const st = t.color ? ' style="border-color:' + t.color + (t.done ? ';background:' + t.color : '') + '"' : '';
  return '<div class="tdrow" data-tid="' + t.id + '"><button class="tdcheck' + (t.done ? ' done' : '') + '"' + st + ' onclick="toggleTodo(' + t.id + ')">' + (t.done ? '✓' : '') + '</button>'
    + '<div class="tdmain"><div class="tdtitle' + (t.done ? ' done' : '') + '">' + esc(t.title) + '</div><div class="tdwhere">' + esc(where) + '</div>' + dueLabel(t.due) + '</div></div>';
}
function specialHTML(kind) {
  if (kind === 'trash') return trashHTML();
  if (kind === 'cal') return tdCalHTML();
  const today = tdYmd(new Date());
  let items = kind === 'due' ? TodoDB.todos.filter(function (t) { return t.due; }) : TodoDB.todos.filter(function (t) { return t.due && t.due <= today; });
  items = items.slice().sort(function (a, b) { return cmpDue(a, b, 1); });
  return tdBackbar(kind === 'due' ? '期限付き' : '今日') + (items.length ? items.map(specialRowHTML).join('') : '<div class="tdnone">' + (kind === 'due' ? '期限付きのToDoはありません' : '今日が期限のToDoはありません') + '</div>');
}
let tdCal = null;
function tdCalHTML() {
  const now = new Date();
  if (!tdCal) tdCal = { y: now.getFullYear(), m: now.getMonth(), sel: tdYmd(now) };
  const y = tdCal.y, m = tdCal.m;
  const startDay = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const dueSet = {}; TodoDB.todos.forEach(function (t) { if (t.due) dueSet[t.due] = 1; });
  let cells = ['日', '月', '火', '水', '木', '金', '土'].map(function (d) { return '<div class="tdcaldow">' + d + '</div>'; }).join('');
  for (let i = 0; i < startDay; i++) cells += '<div></div>';
  for (let d = 1; d <= days; d++) {
    const ds = y + '-' + pad2(m + 1) + '-' + pad2(d);
    cells += '<button class="tdcalcell' + (ds === tdCal.sel ? ' sel' : '') + '" onclick="tdCalPick(\'' + ds + '\')">' + d + (dueSet[ds] ? '<span class="dot"></span>' : '') + '</button>';
  }
  const dayItems = TodoDB.todos.filter(function (t) { return t.due === tdCal.sel; });
  return tdBackbar('カレンダー')
    + '<div class="tdcalhead"><button onclick="tdCalMove(-1)">‹</button><div class="t">' + y + '年' + (m + 1) + '月</div><button onclick="tdCalMove(1)">›</button></div>'
    + '<div class="tdcalgrid">' + cells + '</div>'
    + '<div style="margin-top:12px">' + (dayItems.length ? dayItems.map(specialRowHTML).join('') : '<div class="tdnone">この日のToDoはありません</div>') + '</div>';
}
function tdCalMove(d) { tdCal.m += d; if (tdCal.m < 0) { tdCal.m = 11; tdCal.y--; } if (tdCal.m > 11) { tdCal.m = 0; tdCal.y++; } renderTodo(); }
function tdCalPick(ds) { tdCal.sel = ds; renderTodo(); }
function trashHTML() {
  let h = tdBackbar('ゴミ箱');
  const items = TodoDB.trash.slice().sort(function (a, b) { return (b.deletedAt || 0) - (a.deletedAt || 0); });
  if (!items.length) return h + '<div class="tdnone">ゴミ箱は空です</div>';
  h += '<div class="tdsub"><span></span><span class="tdsubR"><button onclick="purgeAllTrash()">すべて完全に削除</button></span></div>';
  h += items.map(function (t) {
    const where = t.listId ? (listById(t.listId) ? listById(t.listId).name : '削除済みのリスト') : (folderById(t.folderId) ? folderById(t.folderId).name : '');
    return '<div class="tdrow linefull"><div class="tdmain"><div class="tdtitle">' + esc(t.title) + '</div><div class="tdwhere">' + esc(where) + '</div></div>'
      + '<button style="color:var(--muted);font-size:13px;padding:6px 8px;font-family:var(--uifont)" onclick="restoreTodo(' + t.id + ')">復元</button>'
      + '<button style="color:#e5484d;font-size:13px;padding:6px 8px;font-family:var(--uifont)" onclick="purgeTodo(' + t.id + ')">削除</button></div>';
  }).join('');
  return h;
}
/* ---- drawer （メニュー） ---- */
const SVG_DCAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><line x1="8" y1="3" x2="8" y2="6.5"/><line x1="16" y1="3" x2="16" y2="6.5"/></svg>';
const SVG_CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.5V12l3 2"/></svg>';
const SVG_TODAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><circle cx="12" cy="15.2" r="1.6" fill="currentColor" stroke="none"/></svg>';
const SVG_FOLDER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3 7.5A1.8 1.8 0 0 1 4.8 5.7h4.4l2 2.3h7A1.8 1.8 0 0 1 20 9.8v7.4a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 17.2z"/></svg>';
const SVG_FOLDERADD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A1.8 1.8 0 0 1 4.8 5.7h4.4l2 2.3h7A1.8 1.8 0 0 1 20 9.8v7.4a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 17.2z"/><path d="M11.5 11v5M9 13.5h5"/></svg>';
function openDrawer() {
  if (!TodoDB) { try { loadTodo(); } catch (e) {} }
  renderDrawer();
  const d = $('tddrawer'); d.classList.add('open');
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('show'); }); });
}
function closeDrawer() { const d = $('tddrawer'); d.classList.remove('show'); setTimeout(function () { d.classList.remove('open'); }, 300); }
function drawerGo(kind) { closeDrawer(); setTimeout(function () { openSpecial(kind); }, 80); }
function drawerGoFolder(id) { closeDrawer(); setTimeout(function () { pickTodoFolder(id); }, 80); }
function drawerGoList(id) { closeDrawer(); setTimeout(function () { pickTodoTab('list', id); }, 80); }
function drawerAddList() { closeDrawer(); setTimeout(openListForm, 80); }
function drawerAddFolder() { closeDrawer(); setTimeout(openFolderForm, 80); }
function renderDrawer() {
  const row = function (icon, label, fn, cnt) { return '<button class="tddr-row" onclick="' + fn + '">' + icon + '<span class="nm">' + label + '</span>' + (cnt != null ? '<span class="tdcnt">' + cnt + '</span>' : '') + '</button>'; };
  let h = '<div class="tddr-title">メニュー</div>';
  h += row(SVG_DCAL, 'カレンダー', "drawerGo('cal')", null);
  h += row(SVG_CLOCK, '期限付き', "drawerGo('due')", null);
  h += row(SVG_TODAY, '今日', "drawerGo('today')", null);
  h += row(SVG_TRASH, 'ゴミ箱', "drawerGo('trash')", TodoDB.trash.length || null);
  h += '<div class="tddr-sec"><span class="t">作成したリスト</span><button onclick="openAdminRoot()">編集</button></div>';
  h += TodoDB.folders.map(function (f) {
    return '<button class="tddr-row" onclick="drawerGoFolder(' + f.id + ')">' + SVG_FOLDER + '<span class="nm">' + esc(f.name) + '</span><span class="tdcnt">' + folderAllTodos(f.id).length + '</span><span class="chev">›</span></button>';
  }).join('');
  h += topLists().map(function (l) {
    return '<button class="tddr-row" onclick="drawerGoList(' + l.id + ')">' + SVG_EDIT + '<span class="nm">' + esc(l.name) + '</span><span class="tdcnt">' + todosInList(l.id).length + '</span></button>';
  }).join('');
  h += '<div class="tddr-bottom"><button class="tddr-add" onclick="drawerAddList()">＋ リストを追加</button><button class="tddr-fadd" onclick="drawerAddFolder()">' + SVG_FOLDERADD + '</button></div>';
  $('tdpanel').innerHTML = h;
}
/* ---- admin modal （リストの並び替え・編集） ---- */
function tdModalOpen(html) { $('tdmcard').innerHTML = html; $('tdmodal').classList.add('open'); }
function tdModalClose() { $('tdmodal').classList.remove('open'); $('tdmcard').innerHTML = ''; }
function tmHead(title, backFn) {
  return '<div class="tmhead">' + (backFn ? '<button class="x" onclick="' + backFn + '">‹</button>' : '<button class="x" onclick="tdModalClose()">✕</button>')
    + '<div class="t">' + esc(title) + '</div><span class="sp"></span></div>';
}
function openAdminRoot() { closeDrawer(); renderAdminRoot(); }
function renderAdminRoot() {
  const rows = TodoDB.folders.map(function (f) {
    return '<div class="tmrow" data-dragid="' + f.id + '"><button class="tdminus" onclick="adminDelFolder(' + f.id + ')">−</button>'
      + '<button class="nm" onclick="adminRename(\'folder\',' + f.id + ')">' + esc(f.name) + '</button>'
      + (listsInFolder(f.id).length ? '<button style="color:var(--muted);font-size:19px;padding:4px 8px" onclick="openAdminLists(' + f.id + ')">›</button>' : '')
      + '<span class="tdhandle">☰</span></div>';
  }).join('');
  const tlRows = topLists().map(function (l) {
    return '<div class="tmrow" data-dragid="' + l.id + '"><button class="tdminus" onclick="adminDelList(' + l.id + ', true)">−</button>'
      + '<button class="nm" onclick="adminRename(\'list\',' + l.id + ')">' + esc(l.name) + '</button>'
      + '<span class="tdhandle">☰</span></div>';
  }).join('');
  tdModalOpen(tmHead('リストの並び替え・編集') + '<p class="tmnote">項目をタップすると名前を編集できます</p><div class="tmcard" data-dragkind="folders">' + rows + '</div>'
    + (tlRows ? '<p class="tmnote" style="margin-top:14px">最上位のリスト</p><div class="tmcard" data-dragkind="toplists">' + tlRows + '</div>' : ''));
}
let adminListFolder = null;
function openAdminLists(folderId) { adminListFolder = folderId; renderAdminLists(); }
function renderAdminLists() {
  const f = folderById(adminListFolder); if (!f) { renderAdminRoot(); return; }
  const rows = listsInFolder(f.id).map(function (l) {
    return '<div class="tmrow" data-dragid="' + l.id + '"><button class="tdminus" onclick="adminDelList(' + l.id + ')">−</button>'
      + '<button class="nm" onclick="adminRename(\'list\',' + l.id + ')">' + esc(l.name) + '</button>'
      + '<span class="tdhandle">☰</span></div>';
  }).join('');
  tdModalOpen(tmHead(f.name + ' のリスト', 'renderAdminRoot()') + '<p class="tmnote">項目をタップすると名前を編集できます</p><div class="tmcard" data-dragkind="lists">' + (rows || '<div class="tmrow">リストがありません</div>') + '</div>');
}
let admRn = null;
function adminRename(kind, id) {
  const obj = kind === 'list' ? listById(id) : folderById(id); if (!obj) return;
  admRn = { kind: kind, id: id };
  const back = (kind === 'list' && obj.folderId) ? 'renderAdminLists()' : 'renderAdminRoot()';
  tdModalOpen(tmHead(kind === 'list' ? 'リスト名編集' : 'フォルダ名編集', back)
    + '<input id="admname" class="tdfinput" value="' + escA(obj.name) + '">'
    + '<button class="sheetbtn primary" style="margin-top:16px" onclick="adminRenameSave()">保存</button>');
  const inp = $('admname'); setTimeout(function () { if (inp) { inp.focus(); inp.select(); } }, 80);
}
function adminRenameSave() {
  const nm = $('admname').value.trim(); if (!nm) return;
  const obj = admRn.kind === 'list' ? listById(admRn.id) : folderById(admRn.id);
  if (obj) obj.name = nm;
  touchTodo(); renderTodo();
  if (admRn.kind === 'list' && obj && obj.folderId) renderAdminLists(); else renderAdminRoot();
}
function adminDelFolder(id) {
  const f = folderById(id); if (!f) return;
  tdConfirm('フォルダを削除', '「' + f.name + '」の中のリストとToDoをすべてゴミ箱に移動しますか？', '削除する', function () {
    doDeleteFolderSilent(id); renderAdminRoot(); renderTodo();
  });
}
function adminDelList(id, fromRoot) {
  const l = listById(id); if (!l) return;
  tdConfirm('リストを削除', '「' + l.name + '」の中のToDoをすべてゴミ箱に移動しますか？', '削除する', function () {
    moveToTrash(todosInList(id));
    TodoDB.todos = TodoDB.todos.filter(function (t) { return t.listId !== id; });
    TodoDB.lists = TodoDB.lists.filter(function (x) { return x.id !== id; });
    if (TodoDB.goneLists.indexOf(id) < 0) TodoDB.goneLists.push(id);
    fixTabAfterDelete();
    touchTodo(); if (fromRoot) renderAdminRoot(); else renderAdminLists(); renderTodo();
  });
}
function doDeleteFolderSilent(id) {
  moveToTrash(folderAllTodos(id));
  const listIds = new Set(listsInFolder(id).map(function (l) { return l.id; }));
  TodoDB.todos = TodoDB.todos.filter(function (t) { return t.folderId !== id && !listIds.has(t.listId); });
  TodoDB.lists = TodoDB.lists.filter(function (l) { return l.folderId !== id; });
  TodoDB.folders = TodoDB.folders.filter(function (f) { return f.id !== id; });
  if (TodoDB.goneFolders.indexOf(id) < 0) TodoDB.goneFolders.push(id);
  listIds.forEach(function (lid) { if (TodoDB.goneLists.indexOf(lid) < 0) TodoDB.goneLists.push(lid); });
  fixTabAfterDelete();
  touchTodo();
}
/* ---- swipe back (trigger: crossing the line fires the standard slide) ---- */
let tdSwipe = null;
function tdSwipeBlocked() {
  const ov = $('tdoverlay'), dr = $('tddrawer'), md = $('tdmodal'), pp = $('tdpop');
  const iv = $('tdimgview');
  return (ov && ov.classList.contains('show')) || (dr && dr.classList.contains('show')) || (md && md.classList.contains('open')) || (pp && pp.classList.contains('open')) || (iv && iv.classList.contains('show'));
}
function tdSwipeFire() {
  if (tdSwipeBlocked()) return;
  if (todoSpecial) closeSpecial(); else if (todoListId) closeTodoList();
}
document.addEventListener('touchstart', function (e) {
  if (!todoListId && !todoSpecial) { tdSwipe = null; return; }
  if (tdSwipeBlocked()) { tdSwipe = null; return; }
  const t = e.changedTouches[0]; tdSwipe = { x: t.clientX, y: t.clientY, fired: false };
}, { passive: true });
document.addEventListener('touchmove', function (e) {
  if (!tdSwipe || tdSwipe.fired) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - tdSwipe.x, dy = t.clientY - tdSwipe.y;
  if (Math.abs(dy) > 16 && Math.abs(dy) > Math.abs(dx)) { tdSwipe = null; return; }
  if (dx >= 52 && dx > Math.abs(dy) * 1.3) { tdSwipe.fired = true; tdSwipeFire(); }
}, { passive: true });
document.addEventListener('touchend', function (e) {
  if (!tdSwipe) return;
  const g = tdSwipe; tdSwipe = null;
  if (g.fired) return;
  const t = e.changedTouches && e.changedTouches[0]; if (!t) return;
  const dx = t.clientX - g.x, dy = t.clientY - g.y;
  if (dx >= 34 && Math.abs(dx) >= Math.abs(dy) * 1.1) tdSwipeFire();
}, { passive: true });
document.addEventListener('touchcancel', function () { tdSwipe = null; }, { passive: true });

/* ---- edge swipe: pull the drawer open from the Todo top view ---- */
(function () {
  const sec = $('view-todo'); if (!sec) return;
  const EDGE = 48;
  let g = null;
  function els() { const d = $('tddrawer'); return { d: d, panel: d.querySelector('.panel'), scrim: d.querySelector('.scrim') }; }
  sec.addEventListener('touchstart', function (e) {
    g = null;
    if (todoListId || todoSpecial || todoEdit) return;
    if ($('tddrawer').classList.contains('open') || $('tdmodal').classList.contains('open') || $('tdoverlay').classList.contains('open') || $('tdpop').classList.contains('open')) return;
    const t = e.changedTouches[0];
    if (t.clientX > EDGE) return;
    g = { x0: t.clientX, y0: t.clientY, live: false, dx: 0, pg: null, w: 300 };
  }, { passive: true });
  sec.addEventListener('touchmove', function (e) {
    if (!g) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - g.x0, dy = t.clientY - g.y0;
    if (!g.live) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { g = null; return; }
      if (dx < 10 || Math.abs(dy) > Math.abs(dx)) return;
      const pg0 = sec.querySelector('.tdpager');
      if (pg0 && pg0.scrollLeft > 4) { g = null; return; }
      g.live = true;
      if (!TodoDB) { try { loadTodo(); } catch (err) {} }
      renderDrawer();
      const E = els();
      E.d.classList.add('open');
      E.panel.style.transition = 'none';
      E.scrim.style.transition = 'none';
      g.pg = sec.querySelector('.tdpager');
      if (g.pg) g.pg.style.overflowX = 'hidden';
      g.w = E.panel.offsetWidth || 300;
    }
    if (e.cancelable) e.preventDefault();
    g.dx = Math.max(0, Math.min(dx, g.w));
    const E = els();
    E.panel.style.transform = 'translateX(' + (g.dx - g.w) + 'px)';
    E.scrim.style.opacity = String(g.dx / g.w);
  }, { passive: false });
  function endGesture() {
    if (!g) return;
    const wasLive = g.live, dx = g.dx;
    if (g.pg) g.pg.style.overflowX = '';
    g = null;
    if (!wasLive) return;
    const E = els();
    E.panel.style.transition = '';
    E.scrim.style.transition = '';
    E.panel.style.transform = '';
    E.scrim.style.opacity = '';
    if (dx > 70) E.d.classList.add('show');
    else setTimeout(function () { E.d.classList.remove('open'); }, 320);
  }
  sec.addEventListener('touchend', endGesture);
  sec.addEventListener('touchcancel', endGesture);
})();
/* ---- left swipe: push the open drawer back ---- */
(function () {
  const d = $('tddrawer'); if (!d) return;
  const panel = d.querySelector('.panel'), scrim = d.querySelector('.scrim');
  let g = null, suppressClick = false;
  d.addEventListener('touchstart', function (e) {
    g = null;
    if (!d.classList.contains('show')) return;
    const t = e.changedTouches[0];
    g = { x0: t.clientX, y0: t.clientY, live: false, dx: 0, w: panel.offsetWidth || 300 };
  }, { passive: true });
  d.addEventListener('touchmove', function (e) {
    if (!g) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - g.x0, dy = t.clientY - g.y0;
    if (!g.live) {
      if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { g = null; return; }
      if (dx > -10 || Math.abs(dy) > Math.abs(dx)) return;
      g.live = true;
      panel.style.transition = 'none';
      scrim.style.transition = 'none';
    }
    if (e.cancelable) e.preventDefault();
    g.dx = Math.max(-g.w, Math.min(0, dx));
    panel.style.transform = 'translateX(' + g.dx + 'px)';
    scrim.style.opacity = String(1 + g.dx / g.w);
  }, { passive: false });
  function endGesture() {
    if (!g) return;
    const wasLive = g.live, dx = g.dx;
    g = null;
    if (!wasLive) return;
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 350);
    panel.style.transition = '';
    scrim.style.transition = '';
    panel.style.transform = '';
    scrim.style.opacity = '';
    if (dx < -70) closeDrawer();
  }
  d.addEventListener('touchend', endGesture);
  d.addEventListener('touchcancel', endGesture);
  d.addEventListener('click', function (e) { if (suppressClick) { e.stopPropagation(); e.preventDefault(); suppressClick = false; } }, true);
})();
/* ---- drag reorder (pointer events, delegated) ---- */
let dragCtx = null;
document.addEventListener('pointerdown', function (e) {
  const h = e.target.closest ? e.target.closest('.tdhandle') : null; if (!h) return;
  const row = h.closest('[data-dragid]'); if (!row || !row.parentElement) return;
  const rows = Array.prototype.slice.call(row.parentElement.querySelectorAll('[data-dragid]'));
  dragCtx = { row: row, rows: rows, idx: rows.indexOf(row), newIdx: rows.indexOf(row), y0: e.clientY, hh: Math.max(30, row.offsetHeight), kind: row.parentElement.getAttribute('data-dragkind') };
  row.classList.add('dragging');
  row.parentElement.classList.add('tddraglive');
  try { row.setPointerCapture(e.pointerId); } catch (_) {}
  e.preventDefault();
});
document.addEventListener('pointermove', function (e) {
  if (!dragCtx) return;
  const dy = e.clientY - dragCtx.y0;
  const shift = Math.max(-dragCtx.idx, Math.min(dragCtx.rows.length - 1 - dragCtx.idx, Math.round(dy / dragCtx.hh)));
  dragCtx.newIdx = dragCtx.idx + shift;
  dragCtx.row.style.transform = 'translateY(' + dy + 'px)';
  dragCtx.rows.forEach(function (r, i) {
    if (r === dragCtx.row) return;
    let t = 0;
    if (dragCtx.idx < i && i <= dragCtx.newIdx) t = -dragCtx.hh;
    else if (dragCtx.newIdx <= i && i < dragCtx.idx) t = dragCtx.hh;
    r.style.transform = t ? 'translateY(' + t + 'px)' : '';
  });
});
document.addEventListener('pointerup', function () {
  if (!dragCtx) return;
  const ctx = dragCtx; dragCtx = null;
  ctx.rows.forEach(function (r) { r.style.transform = ''; r.classList.remove('dragging'); });
  const liveBox = ctx.row.parentElement;
  if (liveBox) setTimeout(function () { if (!dragCtx) liveBox.classList.remove('tddraglive'); }, 240);
  if (ctx.newIdx === ctx.idx) return;
  const ids = ctx.rows.map(function (r) { return +r.getAttribute('data-dragid'); });
  const moved = ids.splice(ctx.idx, 1)[0]; ids.splice(ctx.newIdx, 0, moved);
  if (ctx.kind === 'todos') {
    const c = curContainer(); if (!c) return;
    const map = {}; c.items.forEach(function (t) { map[t.id] = t; });
    reorderGlobal(ids.map(function (id) { return map[id]; }).filter(Boolean));
    c.obj.sort = 'custom'; touchTodo(); renderTodo();
  } else if (ctx.kind === 'folders') {
    TodoDB.folders = ids.map(function (id) { return folderById(id); }).filter(Boolean);
    touchTodo(); if ($('tdmodal').classList.contains('open')) renderAdminRoot(); renderTodo();
  } else if (ctx.kind === 'lists') {
    const mine = listsInFolder(adminListFolder);
    const map = {}; mine.forEach(function (l) { map[l.id] = l; });
    const sorted = ids.map(function (id) { return map[id]; }).filter(Boolean);
    const idSet = new Set(mine.map(function (l) { return l.id; })); let i = 0;
    TodoDB.lists = TodoDB.lists.map(function (l) { return idSet.has(l.id) ? sorted[i++] : l; });
    touchTodo(); renderAdminLists(); renderTodo();
  } else if (ctx.kind === 'toplists') {
    const mine = topLists();
    const map = {}; mine.forEach(function (l) { map[l.id] = l; });
    const sorted = ids.map(function (id) { return map[id]; }).filter(Boolean);
    const idSet = new Set(mine.map(function (l) { return l.id; })); let i = 0;
    TodoDB.lists = TodoDB.lists.map(function (l) { return idSet.has(l.id) ? sorted[i++] : l; });
    touchTodo(); renderAdminRoot(); renderTodo();
  }
});


