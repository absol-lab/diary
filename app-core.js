/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= utilities ================= */
const $ = (id) => document.getElementById(id);
const DOW = ['日','月','火','水','木','金','土'];
function pad2(n){ return String(n).padStart(2,'0'); }
function todayStr(){ const d=new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); }
function nowTimeStr(){ const d=new Date(); return pad2(d.getHours())+':'+pad2(d.getMinutes()); }
function parseDateStr(s){ const p=(s||'').split('-'); if(p.length!==3) return null; const d=new Date(+p[0], +p[1]-1, +p[2]); return isNaN(d.getTime())?null:d; }
function fmtDateLabel(s){ const d=parseDateStr(s); if(!d) return s||''; return d.getFullYear()+'年'+(d.getMonth()+1)+'月'+d.getDate()+'日（'+DOW[d.getDay()]+'）'; }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function escA(s){ return esc(s).replace(/"/g,'&quot;'); }
function firstLine(text){ const lines=String(text||'').split('\n'); for(const l of lines){ if(l.trim()!=='') return l; } return ''; }
function restPreview(text){
  const lines=String(text||'').split('\n'); let seen=false; const out=[];
  for(const l of lines){ if(!seen){ if(l.trim()!==''){ seen=true; } continue; } out.push(l); }
  return out.join('\n').trim();
}
let _idc = 0;
function genId(){ _idc++; return 'e-'+Date.now().toString(36)+'-'+_idc.toString(36)+Math.floor(Math.random()*1e6).toString(36); }
function storeSet(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } }
function storeGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function storeDel(k){ try{ localStorage.removeItem(k); }catch(e){} }

/* ================= data store ================= */
const LS_DATA='diaryStandalone.data.v1';
const LS_PHOTOS='diaryStandalone.photos.v1';
const LS_CID='diaryStandalone.clientId';
const LS_TOKEN_EXP='diaryStandalone.tokenExpiry';
const LS_AUTH_ERR='diaryStandalone.authError';
const LS_PENDING='diaryStandalone.pendingConnect';
const SS_TOKEN='diaryStandalone.accessToken';

const FONTFAMS=[
  { id:'mincho', name:'明朝', cat:'端末フォント', stack:'"Hiragino Mincho ProN","Hiragino Mincho Pro","YuMincho","Yu Mincho","Noto Serif JP",serif' },
  { id:'gothic', name:'ゴシック', cat:'端末フォント', stack:'-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Hiragino Sans","Noto Sans JP",sans-serif' },
  { id:'maru', name:'丸ゴシック', cat:'端末フォント', stack:'"Hiragino Maru Gothic ProN","TsukuARdGothic","Hiragino Sans","Hiragino Kaku Gothic ProN",sans-serif' },
  { id:'shippori', name:'しっぽり明朝', cat:'明朝', gf:'Shippori Mincho', w:'400;600', stack:'"Shippori Mincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'shipporib1', name:'しっぽり明朝B1', cat:'明朝', gf:'Shippori Mincho B1', w:'400;600', stack:'"Shippori Mincho B1","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'zenmincho', name:'Zen明朝', cat:'明朝', gf:'Zen Old Mincho', w:'400;700', stack:'"Zen Old Mincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'notoserif', name:'Noto明朝', cat:'明朝', gf:'Noto Serif JP', w:'400;600', stack:'"Noto Serif JP","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'sawarabimincho', name:'さわらび明朝', cat:'明朝', gf:'Sawarabi Mincho', w:'400', stack:'"Sawarabi Mincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'hina', name:'ひな明朝', cat:'明朝', gf:'Hina Mincho', w:'400', stack:'"Hina Mincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'bizmincho', name:'BIZ UD明朝', cat:'明朝', gf:'BIZ UDMincho', w:'400', stack:'"BIZ UDMincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'bizpmincho', name:'BIZ UDP明朝', cat:'明朝', gf:'BIZ UDPMincho', w:'400', stack:'"BIZ UDPMincho","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'kaiseitokumin', name:'解星 特ミン', cat:'明朝', gf:'Kaisei Tokumin', w:'400;800', stack:'"Kaisei Tokumin","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'kaiseiopti', name:'解星 オプティ', cat:'明朝', gf:'Kaisei Opti', w:'400;700', stack:'"Kaisei Opti","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'kaiseiharuno', name:'解星 春の海', cat:'明朝', gf:'Kaisei HarunoUmi', w:'400;700', stack:'"Kaisei HarunoUmi","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'kaiseidecol', name:'解星 デコール', cat:'明朝', gf:'Kaisei Decol', w:'400;700', stack:'"Kaisei Decol","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'shipporiantique', name:'しっぽりアンティーク', cat:'明朝', gf:'Shippori Antique', w:'400', stack:'"Shippori Antique","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'shipporiantiqueb1', name:'しっぽりアンティークB1', cat:'明朝', gf:'Shippori Antique B1', w:'400', stack:'"Shippori Antique B1","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'notosans', name:'Notoゴシック', cat:'ゴシック', gf:'Noto Sans JP', w:'400;700', stack:'"Noto Sans JP","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'zenkaku', name:'Zen角ゴシック', cat:'ゴシック', gf:'Zen Kaku Gothic New', w:'400;700', stack:'"Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'zenkakuantique', name:'Zen角ゴ アンティーク', cat:'ゴシック', gf:'Zen Kaku Gothic Antique', w:'400;700', stack:'"Zen Kaku Gothic Antique","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'mplus1p', name:'M PLUS 1p', cat:'ゴシック', gf:'M PLUS 1p', w:'400;700', stack:'"M PLUS 1p","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'mplus2', name:'M PLUS 2', cat:'ゴシック', gf:'M PLUS 2', w:'400;600', stack:'"M PLUS 2","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'ibmplex', name:'IBM Plex Sans JP', cat:'ゴシック', gf:'IBM Plex Sans JP', w:'400;600', stack:'"IBM Plex Sans JP","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'kosugi', name:'小杉ゴシック', cat:'ゴシック', gf:'Kosugi', w:'400', stack:'"Kosugi","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'sawarabigothic', name:'さわらびゴシック', cat:'ゴシック', gf:'Sawarabi Gothic', w:'400', stack:'"Sawarabi Gothic","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'bizgothic', name:'BIZ UDゴシック', cat:'ゴシック', gf:'BIZ UDGothic', w:'400;700', stack:'"BIZ UDGothic","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'bizpgothic', name:'BIZ UDPゴシック', cat:'ゴシック', gf:'BIZ UDPGothic', w:'400;700', stack:'"BIZ UDPGothic","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'mpluscode', name:'M PLUS Code（等幅）', cat:'ゴシック', gf:'M PLUS 1 Code', w:'400;500', stack:'"M PLUS 1 Code","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'rounded', name:'M PLUS Rounded', cat:'丸ゴシック', gf:'M PLUS Rounded 1c', w:'400;500', stack:'"M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'zenmaru', name:'Zen丸ゴシック', cat:'丸ゴシック', gf:'Zen Maru Gothic', w:'400;700', stack:'"Zen Maru Gothic","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'kosugimaru', name:'小杉丸ゴシック', cat:'丸ゴシック', gf:'Kosugi Maru', w:'400', stack:'"Kosugi Maru","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'kiwi', name:'キウイ丸', cat:'丸ゴシック', gf:'Kiwi Maru', w:'400;500', stack:'"Kiwi Maru","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'klee', name:'クレー', cat:'丸ゴシック', gf:'Klee One', w:'400;600', stack:'"Klee One","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'kurenaido', name:'手書き（Zen紅）', cat:'手書き・デザイン', gf:'Zen Kurenaido', w:'400', stack:'"Zen Kurenaido","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'yomogi', name:'よもぎ', cat:'手書き・デザイン', gf:'Yomogi', w:'400', stack:'"Yomogi","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'yujisyuku', name:'佑字・肅', cat:'手書き・デザイン', gf:'Yuji Syuku', w:'400', stack:'"Yuji Syuku","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'yujiboku', name:'佑字・朴', cat:'手書き・デザイン', gf:'Yuji Boku', w:'400', stack:'"Yuji Boku","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'yujimai', name:'佑字・舞', cat:'手書き・デザイン', gf:'Yuji Mai', w:'400', stack:'"Yuji Mai","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'tegomin', name:'ニューてごみん', cat:'手書き・デザイン', gf:'New Tegomin', w:'400', stack:'"New Tegomin","Hiragino Mincho ProN","Noto Serif JP",serif' },
  { id:'yusei', name:'ゆせいマジック', cat:'手書き・デザイン', gf:'Yusei Magic', w:'400', stack:'"Yusei Magic","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'dot', name:'ドットゴシック', cat:'手書き・デザイン', gf:'DotGothic16', w:'400', stack:'"DotGothic16","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'dela', name:'デラゴシック', cat:'手書き・デザイン', gf:'Dela Gothic One', w:'400', stack:'"Dela Gothic One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'reggae', name:'レゲエ', cat:'手書き・デザイン', gf:'Reggae One', w:'400', stack:'"Reggae One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'rock', name:'ロックンロール', cat:'手書き・デザイン', gf:'RocknRoll One', w:'400', stack:'"RocknRoll One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'train', name:'トレイン', cat:'手書き・デザイン', gf:'Train One', w:'400', stack:'"Train One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'mochiy', name:'もちポップ', cat:'手書き・デザイン', gf:'Mochiy Pop One', w:'400', stack:'"Mochiy Pop One","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'mochiyp', name:'もちポップP', cat:'手書き・デザイン', gf:'Mochiy Pop P One', w:'400', stack:'"Mochiy Pop P One","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'rampart', name:'ランパート', cat:'手書き・デザイン', gf:'Rampart One', w:'400', stack:'"Rampart One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'hachi', name:'ハチ丸ポップ', cat:'手書き・デザイン', gf:'Hachi Maru Pop', w:'400', stack:'"Hachi Maru Pop","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'daruma', name:'だるまドロップ', cat:'手書き・デザイン', gf:'Darumadrop One', w:'400', stack:'"Darumadrop One","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'slack', name:'スラックサイド', cat:'手書き・デザイン', gf:'Slackside One', w:'400', stack:'"Slackside One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'aoboshi', name:'あおぼし', cat:'手書き・デザイン', gf:'Aoboshi One', w:'400', stack:'"Aoboshi One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'cherry', name:'チェリーボム', cat:'手書き・デザイン', gf:'Cherry Bomb One', w:'400', stack:'"Cherry Bomb One","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif' },
  { id:'monomaniac', name:'モノマニアック', cat:'手書き・デザイン', gf:'Monomaniac One', w:'400', stack:'"Monomaniac One","Hiragino Kaku Gothic ProN","Hiragino Sans",sans-serif' },
];
const LINEHEIGHTS=[
  { id:'narrow', name:'狭い', val:1.5 },
  { id:'standard', name:'標準', val:1.7 },
  { id:'wide', name:'広い', val:1.9 },
  { id:'xwide', name:'とても広い', val:2.1 }
];
function fontFamById(id){ return FONTFAMS.find(f=>f.id===id) || FONTFAMS[0]; }
const loadedFonts={};
function ensureFontLoaded(f){
  if(!f || !f.gf || loadedFonts[f.id]) return;
  loadedFonts[f.id]=true;
  const l=document.createElement('link');
  l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f.gf).replace(/%20/g,'+')+':wght@'+f.w+'&display=swap';
  document.head.appendChild(l);
}
function ensureAllFontsLoaded(){ FONTFAMS.forEach(ensureFontLoaded); }
function lineHeightById(id){ return LINEHEIGHTS.find(l=>l.id===id) || LINEHEIGHTS[1]; }
function defaultSettings(){ return { theme:'sumi', fontSize:'standard', fontFamily:'mincho', lineHeight:'standard' }; }
function normalizeEntry(e){
  if(!e || typeof e!=='object') return null;
  const id = (typeof e.id==='string' && e.id) ? e.id : genId();
  return {
    id: id,
    date: (typeof e.date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date)) ? e.date : todayStr(),
    time: (typeof e.time==='string' && e.time) ? e.time : null,
    text: typeof e.text==='string' ? e.text : '',
    photoNames: Array.isArray(e.photoNames) ? e.photoNames.filter(x=>typeof x==='string') : [],
    photoFileIds: Array.isArray(e.photoFileIds) ? e.photoFileIds.filter(x=>typeof x==='string') : [],
    photosInline: Array.isArray(e.photosInline) ? e.photosInline.filter(x=>typeof x==='string' && x.indexOf('data:image/')===0) : [],
    createdAt: typeof e.createdAt==='number' ? e.createdAt : Date.now(),
    updatedAt: typeof e.updatedAt==='number' ? e.updatedAt : Date.now(),
    deleted: e.deleted===true
  };
}
function normalizeMoney(m){
  if(!m || typeof m!=='object') return null;
  const amt=Math.round(Number(m.amount));
  if(!isFinite(amt) || amt<=0) return null;
  return {
    id: (typeof m.id==='string' && m.id) ? m.id : genId(),
    date: (typeof m.date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(m.date)) ? m.date : todayStr(),
    kind: m.kind==='in' ? 'in' : 'out',
    cat: typeof m.cat==='string' ? m.cat : 'その他',
    amount: amt,
    memo: typeof m.memo==='string' ? m.memo : '',
    createdAt: typeof m.createdAt==='number' ? m.createdAt : Date.now(),
    updatedAt: typeof m.updatedAt==='number' ? m.updatedAt : Date.now(),
    deleted: m.deleted===true
  };
}
function normalizeData(d){
  const out = { version:1, entries:[], settings: defaultSettings(), settingsUpdatedAt: 0, money: [], moneyBase: null, moneyFixed: null, moneyFixedAt: 0 };
  if(d && typeof d==='object'){
    if(Array.isArray(d.entries)){ for(const e of d.entries){ const n=normalizeEntry(e); if(n) out.entries.push(n); } }
    if(d.settings && typeof d.settings==='object'){
      if(['sumi','ocher','spandrel','kinari','wood-wenge','wood-teak','wood-walnut-smoke','wood-sugi','wood-hinoki'].includes(d.settings.theme)) out.settings.theme=d.settings.theme;
      if(['small','standard','large','xlarge'].includes(d.settings.fontSize)) out.settings.fontSize=d.settings.fontSize;
      if(FONTFAMS.some(f=>f.id===d.settings.fontFamily)) out.settings.fontFamily=d.settings.fontFamily;
      if(LINEHEIGHTS.some(l=>l.id===d.settings.lineHeight)) out.settings.lineHeight=d.settings.lineHeight;
    }
    if(typeof d.settingsUpdatedAt==='number') out.settingsUpdatedAt=d.settingsUpdatedAt;
    if(Array.isArray(d.money)){ for(const m of d.money){ const n=normalizeMoney(m); if(n) out.money.push(n); } }
    if(Array.isArray(d.moneyFixed)){
      out.moneyFixed=d.moneyFixed.filter(f=>f && typeof f.name==='string' && isFinite(Number(f.amount)))
        .map(f=>({ name:f.name, amount:Math.round(Number(f.amount)) }));
      out.moneyFixedAt=typeof d.moneyFixedAt==='number' ? d.moneyFixedAt : 0;
    }
    if(d.moneyBase && typeof d.moneyBase==='object' && isFinite(Number(d.moneyBase.amount))){
      out.moneyBase={ amount:Math.round(Number(d.moneyBase.amount)), at: typeof d.moneyBase.at==='number' ? d.moneyBase.at : 0 };
    }
  }
  return out;
}
function loadDB(){
  try{ const raw=storeGet(LS_DATA); if(raw) return normalizeData(JSON.parse(raw)); }catch(e){}
  return normalizeData(null);
}
let DB = loadDB();
let LocalPhotos = {};   // entryId -> [dataUrl,...]（端末内の原寸コピー。v2.35〜縮小コピーが photosInline として同期JSONにも入る）
try{ const raw=storeGet(LS_PHOTOS); if(raw) LocalPhotos=JSON.parse(raw)||{}; }catch(e){ LocalPhotos={}; }

let saveWarned=false;
let dataRev=0, photoRev=0;
function saveDB(){
  dataRev++;
  if(!storeSet(LS_DATA, JSON.stringify(DB)) && !saveWarned){ saveWarned=true; alert('端末の保存容量がいっぱいで、保存できませんでした。写真を減らすか、Driveへ同期してください。'); }
}
function saveLocalPhotos(){
  photoRev++;
  if(!storeSet(LS_PHOTOS, JSON.stringify(LocalPhotos)) && !saveWarned){ saveWarned=true; alert('端末の保存容量がいっぱいで、写真を保存できませんでした。'); }
}
function visibleEntries(){ return DB.entries.filter(e=>!e.deleted); }
function entryById(id){ return DB.entries.find(e=>e.id===id) || null; }
function cmpDesc(a,b){
  if(a.date!==b.date) return a.date<b.date?1:-1;
  const ta=a.time||'99:99', tb=b.time||'99:99';
  if(ta!==tb) return ta<tb?1:-1;
  return b.createdAt-a.createdAt;
}
function cmpAsc(a,b){ return -cmpDesc(a,b); }

/* エントリ単位マージ：updatedAt が新しい方を採用、同点なら tombstone 優先。写真参照は和集合を保持。 */
function mergeData(local, remote){
  const map=new Map();
  const put=(e)=>{
    const cur=map.get(e.id);
    if(!cur){ map.set(e.id, e); return; }
    let winner;
    if(e.updatedAt>cur.updatedAt) winner=e;
    else if(e.updatedAt<cur.updatedAt) winner=cur;
    else winner = (e.deleted && !cur.deleted) ? e : cur;
    const loser = winner===e ? cur : e;
    winner = Object.assign({}, winner);
    winner.photoNames = Array.from(new Set([].concat(winner.photoNames||[], loser.photoNames||[])));
    winner.photoFileIds = Array.from(new Set([].concat(winner.photoFileIds||[], loser.photoFileIds||[])));
    winner.photosInline = Array.from(new Set([].concat(winner.photosInline||[], loser.photosInline||[])));
    map.set(e.id, winner);
  };
  (local.entries||[]).forEach(put);
  (remote.entries||[]).forEach(put);
  /* 設定のマージ（v2.62）: 変更時刻が新しい方を採用。端末側が初期値のままなら
     Drive 側を採用する（ショートカット再追加で端末設定が消えた時の自己回復）。
     以前は常に端末側が勝ち、テーマが墨に戻ったまま Drive 側も上書きされていた。 */
  const def=defaultSettings();
  const isDef=s=>s && s.theme===def.theme && s.fontSize===def.fontSize && s.fontFamily===def.fontFamily && s.lineHeight===def.lineHeight;
  let settings=local.settings, sAt=local.settingsUpdatedAt||0;
  const rAt=remote.settingsUpdatedAt||0;
  if(remote.settings && (rAt>sAt || (isDef(local.settings) && !isDef(remote.settings)))){
    settings=remote.settings; sAt=Math.max(sAt, rAt);
  }
  const mmap=new Map();
  const mput=(m)=>{
    const cur=mmap.get(m.id);
    if(!cur){ mmap.set(m.id, m); return; }
    let winner;
    if(m.updatedAt>cur.updatedAt) winner=m;
    else if(m.updatedAt<cur.updatedAt) winner=cur;
    else winner=(m.deleted && !cur.deleted) ? m : cur;
    mmap.set(m.id, winner);
  };
  (local.money||[]).forEach(mput);
  (remote.money||[]).forEach(mput);
  const lb=local.moneyBase, rb=remote.moneyBase;
  const moneyBase = (!lb) ? rb : (!rb) ? lb : (rb.at>lb.at ? rb : lb);
  const fixedSide = (remote.moneyFixedAt||0)>(local.moneyFixedAt||0) ? remote : local;
  const merged = normalizeData({ version:1, entries:Array.from(map.values()), settings, settingsUpdatedAt:sAt, money:Array.from(mmap.values()), moneyBase,
    moneyFixed: fixedSide.moneyFixed, moneyFixedAt: fixedSide.moneyFixedAt||0 });
  return merged;
}

/* ================= sheet / modal ================= */
let sheetCloseTimer = null;
let sheetPendingResolve = null; /* v5.46: outside tap closes; a pending confirm resolves as cancel */
function openSheet(html){
  if (sheetCloseTimer) { clearTimeout(sheetCloseTimer); sheetCloseTimer = null; }
  const ov = $('overlay'); ov.classList.remove('closing');
  $('sheet').innerHTML = html; ov.classList.add('open');
}
function closeSheet(){
  const ov = $('overlay'); if (!ov.classList.contains('open')) return;
  if (sheetPendingResolve) { const r = sheetPendingResolve; sheetPendingResolve = null; r(false); }
  ov.classList.add('closing');
  if (sheetCloseTimer) clearTimeout(sheetCloseTimer);
  sheetCloseTimer = setTimeout(function () { ov.classList.remove('open'); ov.classList.remove('closing'); $('sheet').innerHTML = ''; sheetCloseTimer = null; }, 250);
}
function sheetConfirm(title, msg, okLabel, danger){
  return new Promise((resolve)=>{
    sheetPendingResolve = resolve;
    openSheet('<h3>'+esc(title)+'</h3><div class="msg">'+esc(msg)+'</div>'+
      '<button class="sheetbtn '+(danger?'danger':'primary')+'" id="sh-ok">'+esc(okLabel)+'</button>'+
      '<button class="sheetbtn" id="sh-cancel">キャンセル</button>');
    $('sh-ok').onclick=()=>{ sheetPendingResolve=null; closeSheet(); resolve(true); };
    $('sh-cancel').onclick=()=>{ sheetPendingResolve=null; closeSheet(); resolve(false); };
  });
}
function sheetInfo(title, msg){
  return new Promise((resolve)=>{
    sheetPendingResolve = resolve;
    openSheet('<h3>'+esc(title)+'</h3><div class="msg">'+esc(msg)+'</div><button class="sheetbtn primary" id="sh-ok">閉じる</button>');
    $('sh-ok').onclick=()=>{ sheetPendingResolve=null; closeSheet(); resolve(); };
  });
}

/* ================= view switching ================= */
let currentView='home';
let prevView='list';
document.addEventListener('touchstart', function(){}, { passive:true }); /* enables :active on iOS */
const scrollSave={}, scrollWanted={};
let flashEntryId=null, flashMemoId=null;
/* Philabo 丸々移植 (v2.82): 勉強タブを初めて開いた時に philabo/ 配下の
   style.css / portraits-data.js / main.js を遅延読み込みして生活ページ内で直接起動する。
   Philabo 本体のコードは無改変。相対パスの fetch (checks.json 等) はここで philabo/ 配下へ寄せる。
   進捗・中継設定の localStorage キー (philosophy.data / philosophy.relay) は本体のまま。 */
let philaboBooted=false;
function philaboBoot(){
  if(philaboBooted) return;
  philaboBooted=true;
  /* 生活の中継設定をそのまま渡す (v2.81)。渡さないと進捗0・中継未設定の別状態になる。 */
  try{ const r=relayCfg(); if(r) localStorage.setItem('philosophy.relay', JSON.stringify({url:r.url, secret:r.secret})); }catch(e){}
  const origFetch=window.fetch.bind(window);
  window.fetch=function(input, init){
    if(typeof input==='string' && /^(checks|en-gloss|exam-checks|figures|hooks|index-terms|zukan)\.json/.test(input))
      input='philabo/'+input;
    else if(typeof input==='string' && /^exams\//.test(input))
      input='philabo/'+input;
    return origFetch(input, init);
  };
  const link=document.createElement('link');
  link.rel='stylesheet'; link.href='philabo/style.css?v=440.66';
  document.head.appendChild(link);
  const load=(src)=>new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=rej; document.body.appendChild(s); });
  load('philabo/portraits-data.js?v=440.66')
    .then(()=>load('philabo/main.js?v=440.66'))
    .then(()=>{ const l=$('studyLoading'); if(l) l.remove(); })
    .catch(()=>{ const l=$('studyLoading'); if(l) l.textContent='Philabo の読み込みに失敗した。通信を確認して開き直して。'; philaboBooted=false; });
}


/* ===== v5.74: every window drags by its blue title bar =====
   Shoma 2026-12-15: expanding a window pushed its close button
   off-screen and it could not be closed; drag the blue part to
   move it, for every window of this kind. One delegated handler
   covers all of them (world win95 windows, Video Player, music
   list, and the title-bar-less slider / info panels by their
   empty area) instead of each window keeping its own drag code
   with its own clamp. The clamp is the point: the whole title
   bar, close button included, always stays inside the screen,
   including right after maximize widens the window. Capture
   phase + stopPropagation keeps the older per-window drag
   handlers (hv-world-src, app-sc2000) from also running. */
(function () {
  var BAR_SEL = '.win95-titlebar, .hv-vp-titlebar';
  var drag = null;
  var st = document.createElement('style');
  st.textContent =
    '.win95-titlebar,.hv-vp-titlebar,#hvBgmPanel>div:first-child{' +
    'touch-action:none;cursor:grab}' +
    '#hvSliderBox,#hvPanelInfo{cursor:grab}';
  document.head.appendChild(st);
  function barOf(e) {
    var t = e.target;
    if (!t || !t.closest) return null;
    if (t.closest('button,input,select,textarea,a,label')) return null;
    var bar = t.closest(BAR_SEL);
    if (bar) return { bar: bar, win: bar.parentElement };
    var bgm = document.getElementById('hvBgmPanel');
    if (bgm && bgm.firstElementChild && bgm.firstElementChild.contains(t))
      return { bar: bgm.firstElementChild, win: bgm };
    var panel = t.closest('#hvSliderBox, #hvPanelInfo');
    if (panel) return { bar: panel, win: panel };
    return null;
  }
  /* Place win so its title bar (close button included) is fully
     on screen. x/y are viewport coords of the window's top-left. */
  function place(win, x, y) {
    var r = win.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var barH = 28;
    var barEl = win.querySelector('.win95-titlebar, .hv-vp-titlebar') ||
      (win.id === 'hvBgmPanel' ? win.firstElementChild : null);
    if (barEl) barH = Math.max(20, barEl.getBoundingClientRect().height);
    if (r.width <= vw) x = Math.max(0, Math.min(vw - r.width, x));
    else x = Math.max(-(r.width - 64), Math.min(vw - r.width, x));
    y = Math.max(0, Math.min(Math.max(0, vh - barH), y));
    var op = win.offsetParent;
    var ox = 0, oy = 0;
    if (op && getComputedStyle(win).position !== 'fixed') {
      var or = op.getBoundingClientRect();
      ox = or.left + op.clientLeft; oy = or.top + op.clientTop;
    }
    win.style.setProperty('left', (x - ox) + 'px', 'important');
    win.style.setProperty('top', (y - oy) + 'px', 'important');
    win.style.setProperty('right', 'auto', 'important');
    win.style.setProperty('bottom', 'auto', 'important');
    win.style.setProperty('transform', 'none', 'important');
  }
  function clampWin(win) {
    if (!win || win.style.display === 'none') return;
    var r = win.getBoundingClientRect();
    if (!r.width) return;
    place(win, r.left, r.top);
  }
  function clampAll() {
    document.querySelectorAll(
      '.win95-window, .hv-vp, #hvBgmPanel, #hvSliderBox, #hvPanelInfo')
      .forEach(clampWin);
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.button != null && e.button !== 0) return;
    var hit = barOf(e);
    if (!hit) return;
    e.preventDefault(); e.stopPropagation();
    var r = hit.win.getBoundingClientRect();
    drag = { id: e.pointerId, win: hit.win,
             dx: e.clientX - r.left, dy: e.clientY - r.top };
    place(hit.win, r.left, r.top);
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    place(drag.win, e.clientX - drag.dx, e.clientY - drag.dy);
  }, true);
  function end(e) {
    if (drag && e.pointerId === drag.id) drag = null;
  }
  document.addEventListener('pointerup', end, true);
  document.addEventListener('pointercancel', end, true);
  /* Maximize widens the window rightwards; pull it back on screen
     immediately after, so the close button never leaves. Same on
     resize / rotation. */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest(
        '.win95-titlebar button, .hv-vp-titlebar button'))
      setTimeout(clampAll, 0);
  }, true);
  window.addEventListener('resize', clampAll);
  window.HVClampWindows = clampAll;
})();

/* v5.80 (Shoma 2026-12-15 12:27): the boot screen was carrying
   modules the first screen never shows. Assets (~142KB), charm
   (~398KB + CSS), city (~104KB) and notifications/changelog
   (~138KB) now load on first use, then warm one-by-one at idle
   after START. showView lives here (moved out of app-assets.js)
   so navigation works before those modules arrive. */
const __damplowLazyState={};
function __damplowLoadScript(src){
  return new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=src; s.async=true;
    s.onload=()=>resolve(); s.onerror=()=>reject(new Error(src));
    document.head.appendChild(s);
  });
}
function __damplowLoadCss(href){
  if(document.querySelector('link[data-damplow-lazy-css="'+href+'"]')) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const l=document.createElement('link');
    l.rel='stylesheet'; l.href=href; l.dataset.damplowLazyCss=href;
    l.onload=()=>resolve(); l.onerror=()=>reject(new Error(href));
    document.head.appendChild(l);
  });
}
function __damplowLazy(name){
  if(__damplowLazyState[name]) return __damplowLazyState[name];
  let p;
  if(name==='assets') p=__damplowLoadScript('app-assets.js?v=590');
  else if(name==='notifications') p=__damplowLoadScript('app-notifications.js?v=590').then(()=>{ try{ updateNavBellBadge(); }catch(e){} });
  else if(name==='charm') p=Promise.all([__damplowLoadCss('charm.css?v=590'),__damplowLoadScript('app-charm.js?v=5527')]);
  else if(name==='city') p=__damplowLoadScript('city.js?v=590').then(()=>{
    if(window.HVSimCity && !HVSimCity.__damplowStub && HVSimCity.open)
      window.__damplowCityRealOpen=HVSimCity.open;
    const real=window.__damplowCityRealOpen;
    if(real){
      window.openSimCity=window.__damplowCityWrappedOpen||real;
      if(window.HVSimCity) HVSimCity.open=window.openSimCity;
    }
    /* v5.81: #simCity exists only now; build its menu strip
       (Disasters) immediately, not whenever. */
    try{ if(window.__damplowBuildScMenu) __damplowBuildScMenu(); }catch(e){}
    const q=window.__damplowCityQueue||[]; window.__damplowCityQueue=[];
    q.forEach(fn=>{ try{ fn(); }catch(e){} });
    try{
      const funds=window.HVSimCity&&HVSimCity.getState?HVSimCity.getState().funds:0;
      const d=new Date(), months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      document.querySelectorAll('.sc-info-right').forEach(el=>{ el.textContent=months[d.getMonth()]+' '+d.getFullYear()+' (Toride) ¥'+(funds*10000).toLocaleString('en-US'); });
    }catch(e){}
  });
  else p=Promise.reject(new Error(name));
  __damplowLazyState[name]=p.catch(e=>{ delete __damplowLazyState[name]; throw e; });
  return __damplowLazyState[name];
}
window.__damplowLazy=__damplowLazy;
/* Placeholders replaced by the real modules when they arrive.
   The bell badge stays hidden until notifications warm at idle;
   tapping the bell loads it immediately. */
window.openNotices=function(){ return __damplowLazy('notifications').then(()=>openNotices()); };
window.updateNavBellBadge=function(){};
/* City placeholder: app-sc2000 wraps this function, so remember
   that wrapper and restore it after city.js overwrites
   window.openSimCity with the real opener. Kaiju summons made
   while city.js is still arriving are queued, not dropped. */
window.__damplowCityQueue=[];
window.openSimCity=function(){
  if(window.__damplowCityRealOpen){ window.__damplowCityRealOpen(); return; }
  if(window.openSimCity&&window.openSimCity._sc2000) window.__damplowCityWrappedOpen=window.openSimCity;
  __damplowLazy('city').then(()=>{
    if(!window.__damplowCityRealOpen && window.HVSimCity && HVSimCity.open) window.__damplowCityRealOpen=HVSimCity.open;
    if(window.__damplowCityRealOpen) window.__damplowCityRealOpen();
  }).catch(()=>{});
};
/* Capture the real opener as soon as city.js defines it. The
   script assigns window.openSimCity directly; the loader above
   runs after it and records HVSimCity.open, so no polling. */
window.HVSimCity={
  __damplowStub:true,
  open:function(){ window.openSimCity(); },
  close:function(){},
  getState:function(){ return {funds:0}; },
  summonKaiju:function(kind){ window.__damplowCityQueue.push(()=>{ if(window.HVSimCity&&HVSimCity.summonKaiju) HVSimCity.summonKaiju(kind); }); __damplowLazy('city').catch(()=>{}); },
  summonGodzilla:function(){ window.HVSimCity.summonKaiju('godzilla'); }
};
function __damplowWarmLazy(){
  /* v5.86 (Shoma 13:27: crashing / thrown back to start,
     unusable -- stability first, big changes staged):
     auto-warming parsed ~780KB of lazy modules (city,
     charm, assets, notifications) in the background on
     top of the running 3D world + BGM, a memory spike
     with no user action behind it. Disabled: every
     module still loads immediately when its feature is
     tapped (__damplowLazy). Revisit only after the app
     is proven stable on device. */
}
window.__damplowWarmLazy=__damplowWarmLazy;

function showView(v){
  if((currentView==='list' || currentView==='memolist') && v!==currentView){ scrollSave[currentView] = window.scrollY || 0; scrollWanted[currentView] = true; }
  if(currentView==='entry' && v!=='entry' && editing){ saveEdit(); }
  if(v!=='settings' && typeof settingsPanel!=='undefined') settingsPanel=null;
  if(v!=='entry' && v!=='memoedit' && v!=='memofolders' && v!=='memolist') prevView = (v==='search') ? prevView : v;
  currentView=v;
  ['home','list','calendar','todo','memo','search','entry','memoedit','memofolders','memolist','settings','charm','money','study','assets'].forEach(x=>{ $('view-'+x).classList.toggle('active', x===v); });
  const _pn=$('pillnav');
  if(_pn){
    _pn.style.display = (['home','list','calendar','todo','memo','charm','money','study','settings','assets'].includes(v)) ? 'flex' : 'none';
    _pn.querySelectorAll('button').forEach(b=> b.classList.toggle('on', b.dataset.nav===v));
  }
  $('fab').style.display = (v==='list'||v==='calendar') ? 'flex' : 'none';
  if(v==='list') renderList();
  if(v==='calendar') renderCalendar();
  if(v==='settings') renderSettings();
  if(v==='todo') renderTodo();
  if(v==='memo') renderMemoRoot();
  if(v==='home'){ renderHome();
    /* v5.87: never start the world behind the title screen
       (app-init calls showView('home') while essentials run
       for settings). The boot Loading screen owns world
       loading; only an entered app may restart a missing
       world from here. */
    if(!window.HVWorld&&window.__damplowBoot&&__damplowBoot.ensureWorld&&
       __damplowBoot.isDone())
      __damplowBoot.ensureWorld();
  }
  if(v==='charm'){ if(typeof renderHumor==='function') renderHumor(); else __damplowLazy('charm').then(()=>{ if(currentView==='charm' && typeof renderHumor==='function') renderHumor(); }).catch(()=>{}); }
  if(v==='money') renderMoney();
  if(v==='assets'){ if(typeof azRender==='function') azRender(); else __damplowLazy('assets').then(()=>{ if(currentView==='assets' && typeof azRender==='function') azRender(); }).catch(()=>{}); }
  { const g=$('navGear'); if(g) g.classList.toggle('on', v==='settings'); const dn=$('navData'); if(dn) dn.classList.toggle('on', v==='assets'); }
  document.body.classList.toggle('study-mode', v==='study');
  document.body.classList.toggle('home-mode', v==='home');
  /* v5.13 (Shoma): BGM/SE only while watching the world */
  window.__hvWorldVisible = (v==='home');
  /* v5.86: leaving home fully stops the world render loop
     (state saved inside), returning resumes it once. */
  if (window.HVWorld && window.HVWorld.setActive)
    window.HVWorld.setActive(v==='home' && !window.__damplowCityOpen);
  if (window.HVBGM && window.HVBGM.setWorldVisible) window.HVBGM.setWorldVisible(v==='home');
  if (window.HVSE && window.HVSE.setWorldVisible) window.HVSE.setWorldVisible(v==='home');
  if(v!=='entry') document.body.classList.remove('entryedit-mode');
  if(v==='study') philaboBoot();
  if(v==='memolist') renderMemoList();
  if(v==='search'){ renderSearch(); setTimeout(()=>{ try{$('searchinput').focus();}catch(e){} }, 60); }
  if(scrollWanted[v]){ scrollWanted[v]=false; const y=scrollSave[v]||0; window.scrollTo(0,y); requestAnimationFrame(()=>window.scrollTo(0,y)); setTimeout(()=>window.scrollTo(0,y), 80); }
  else window.scrollTo(0,0);
}

