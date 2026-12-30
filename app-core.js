/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* v6.97 (Shoma 2026-12-16 10:45): long-press copy eliminated
   on every screen. CSS in index.html kills the iOS callout and
   selection; this also stops the context menu / selection /
   image drag on every surface. */
(function(){
  /* v6.99: no editable exception -- long-press selection is
     off on every surface, inputs and memo editor included. */
  ['contextmenu','selectstart','dragstart'].forEach(function(ev){
    document.addEventListener(ev,function(e){ e.preventDefault(); },true);
  });
})();
/* v7.302: tiny error ring for the data diagnosis (messages
   only, capped; no personal contents). */
window.__damplowErrors=[];
window.addEventListener('error',function(e){ try{ window.__damplowErrors.push({t:Date.now(),msg:String(e.message||'error').slice(0,160)}); if(window.__damplowErrors.length>20)window.__damplowErrors.shift(); }catch(_){} });
window.addEventListener('unhandledrejection',function(e){ try{ window.__damplowErrors.push({t:Date.now(),msg:String((e.reason&&e.reason.message)||e.reason||'rejection').slice(0,160)}); if(window.__damplowErrors.length>20)window.__damplowErrors.shift(); }catch(_){} });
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
  const out = { version:1, entries:[], settings: defaultSettings(), settingsUpdatedAt: 0, money: [], moneyBase: null, moneyFixed: null, moneyFixedAt: 0, charmStatus: null, charmStatusAt: 0 };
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
    if(d.charmStatus && typeof d.charmStatus==='object'){
      const cs={}, strF=['profileName','profileText','vision','anti','mainT','mainS'];
      strF.forEach(k=>{ if(typeof d.charmStatus[k]==='string') cs[k]=d.charmStatus[k]; });
      ['sub','daily'].forEach(k=>{ if(Array.isArray(d.charmStatus[k]))
        cs[k]=d.charmStatus[k].filter(x=>x && typeof x.t==='string').map(x=>({ t:x.t, done:!!x.done })); });
      out.charmStatus=cs;
      out.charmStatusAt=typeof d.charmStatusAt==='number' ? d.charmStatusAt : 0;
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
  const charmSide = !local.charmStatus ? remote : !remote.charmStatus ? local
    : ((remote.charmStatusAt||0)>(local.charmStatusAt||0) ? remote : local);
  const merged = normalizeData({ version:1, entries:Array.from(map.values()), settings, settingsUpdatedAt:sAt, money:Array.from(mmap.values()), moneyBase,
    moneyFixed: fixedSide.moneyFixed, moneyFixedAt: fixedSide.moneyFixedAt||0,
    charmStatus: charmSide.charmStatus, charmStatusAt: charmSide.charmStatusAt||0 });
  return merged;
}

/* ================= sheet / modal ================= */
let sheetCloseTimer = null;
let sheetPendingResolve = null; /* v5.46: outside tap closes; a pending confirm resolves as cancel */
function openSheet(html){
  /* v7.63 (Shoma 2026-12-17 11:48): any sheet over Damphouse
     pauses its render loop, so the sheet itself stays
     responsive; closeSheet resumes it. */
  try{ if(window.HVWorld && HVWorld.setActive) HVWorld.setActive(false); }catch(e){}
  if (sheetCloseTimer) { clearTimeout(sheetCloseTimer); sheetCloseTimer = null; }
  const ov = $('overlay'); ov.classList.remove('closing'); ov.style.zIndex='';
  const sh=$('sheet'); sh.classList.remove('dpwheel-sheet'); sh.classList.remove('dppick-sheet'); sh.style.transform=''; sh.innerHTML = '<div class="sheet-grab" aria-hidden="true"></div>' + html; ov.classList.add('open'); attachSheetDrag(sh, closeSheet);
}
function closeSheet(){
  const ov = $('overlay'); if (!ov.classList.contains('open')) return;
  /* v7.287: feedback opened from the start screen returns
     to the title; drop the above-splash sheet state. */
  if(document.body.classList.contains('boot-feedback-open')){
    document.body.classList.remove('boot-feedback-open');
    try{ if(window.__damplowBootFeedbackClosed) window.__damplowBootFeedbackClosed(); }catch(e){}
  }
  /* v7.63 (Shoma 2026-12-17 11:48): sheets pause the Damphouse
     render loop (see openNotices placeholder); closing hands
     the main thread back to the world if home is showing. */
  try{
    const home=document.getElementById('view-home');
    if(home && home.classList.contains('active') && !window.__damplowCityOpen &&
       window.HVWorld && HVWorld.setActive) HVWorld.setActive(true);
  }catch(e){}
  if (sheetPendingResolve) { const r = sheetPendingResolve; sheetPendingResolve = null; r(false); }
  dpWheelState=null; dpPickState=null; ov.style.zIndex='';
  ov.classList.add('closing');
  if (sheetCloseTimer) clearTimeout(sheetCloseTimer);
  sheetCloseTimer = setTimeout(function () { ov.classList.remove('open'); ov.classList.remove('closing'); const sh=$('sheet'); sh.innerHTML=''; sh.classList.remove('dpwheel-sheet'); sh.classList.remove('dppick-sheet'); sh.style.transform=''; sheetCloseTimer = null; }, 250);
}

/* v7.539 (Shoma 2026-12-26): bottom-sheet wheel picker,
   transplanted from Popcorn's sort sheet source (.recpick:
   180px drum, 36px rows, 72px padding, gold band, grab,
   title left / 完了 right, backdrop tap cancels) -- not a
   screenshot imitation. Form is the reference; colours are
   Damplow's (生成り sheet, gold-brown accent). Centre row
   between the gold lines is the selection; 完了 confirms,
   backdrop tap cancels without applying. */

/* v7.548 (Shoma 2026-12-28, all-apps audit): every bottom sheet
   closes by pulling it down; there is no 閉じる button (backdrop
   tap + pull-down are enough). Drag starts from the grab bar /
   header zone, or from non-interactive areas while the sheet is
   scrolled to its top, so buttons, inputs and inner scrollers
   (wheel drum, pick list) keep their own gestures. */
function attachSheetDrag(el, closeFn, opts){
  if(!el || el.dataset.dragClose) return; el.dataset.dragClose='1';
  opts=opts||{};
  let startY=null, startT=0, dy=0, dragging=false, pid=null;
  el.addEventListener('pointerdown', function(e){
    if(startY!=null) return;
    if(e.pointerType==='mouse' && e.button!==0) return;
    const grab=e.target.closest && e.target.closest('.sheet-grab,.tdfhead,.tmhead,.dpwheel-head');
    const inner=e.target.closest && e.target.closest('.dplist,.dpwheel');
    const interactive=e.target.closest && e.target.closest('button,input,textarea,select,a,[contenteditable]');
    if(opts.headOnly && !grab) return;
    if(!grab && inner && inner.scrollTop>0) return; /* inner list scrolls first; at its top the pull hands over */
    if(!grab && !inner && interactive) return;
    if(!grab && !inner && el.scrollTop>0) return;
    startY=e.clientY; startT=Date.now(); dy=0; dragging=false; pid=e.pointerId;
  }, {passive:true});
  el.addEventListener('pointermove', function(e){
    if(startY==null || e.pointerId!==pid) return;
    dy=e.clientY-startY;
    if(dy>6 && el.scrollTop<=0){
      dragging=true;
      el.style.transition='none';
      el.style.transform='translateY('+Math.min(dy,340)+'px)';
    }
  }, {passive:true});
  function end(e){
    if(startY==null || (e && e.pointerId!==pid)) return;
    const fast=dy>36 && (Date.now()-startT)<240;
    const wasDrag=dragging;
    startY=null; pid=null; dragging=false;
    if(wasDrag){
      const suppress=function(ev){ ev.stopPropagation(); ev.preventDefault(); };
      el.addEventListener('click', suppress, {capture:true, once:true});
      setTimeout(function(){ el.removeEventListener('click', suppress, {capture:true}); },350);
    }
    if(wasDrag && (dy>80 || fast)){
      el.style.transition='transform .22s ease-out';
      el.style.transform='translateY('+Math.max(dy,120)+'px)'; /* keep going down, no jump back */
      closeFn();
    } else {
      el.style.transition='transform .22s ease-out';
      el.style.transform='';
      setTimeout(function(){ el.style.transition=''; },240);
    }
    dy=0;
  }
  el.addEventListener('pointerup', end, {passive:true});
  el.addEventListener('pointercancel', end, {passive:true});
}
/* v7.548: wheel picker is only for choices with an inherent
   order (year, sort order). Names with no meaningful order
   (genre, folder, list) use this plain list sheet instead:
   tap a row to apply at once, pull down / backdrop to cancel. */
let dpPickState=null;
function openPickSheet(opts){
  let items=(opts.items||[]).slice(); if(!items.length) return;
  if(!items.some(it=>String(it.value)===String(opts.current)) && opts.current!=null && opts.current!=='')
    items.unshift({ value:opts.current, label:String(opts.currentLabel||opts.current) });
  dpPickState={ items:items, onDone:opts.onDone||null };
  const html='<div class="dpwheel-head"><h3>'+esc(opts.title||'選ぶ')+'</h3></div>'
    +'<div class="dplist" role="listbox" aria-label="'+escA(opts.title||'選ぶ')+'">'
    +items.map((it,i)=>'<button type="button" class="dplist-item'+(String(it.value)===String(opts.current)?' on':'')+'" role="option" aria-selected="'+(String(it.value)===String(opts.current))+'" onclick="dpPickTap('+i+')"><span class="dplist-label">'+esc(it.label)+'</span>'+(it.sub?'<span class="dplist-sub">'+esc(it.sub)+'</span>':'')+(String(it.value)===String(opts.current)?'<span class="dplist-check">✓</span>':'')+'</button>').join('')
    +'</div>';
  openSheet(html);
  const ov=$('overlay'); ov.style.zIndex='130';
  $('sheet').classList.add('dppick-sheet');
  const on=$('sheet').querySelector('.dplist-item.on');
  if(on) on.scrollIntoView({block:'center'});
}
function dpPickTap(i){
  if(!dpPickState) { closeSheet(); return; }
  const st=dpPickState; dpPickState=null;
  const it=st.items[i];
  closeSheet();
  if(it && st.onDone) st.onDone(it.value);
}
let dpWheelState=null;
function openWheelSheet(opts){
  let items=(opts.items||[]).slice(); if(!items.length) return;
  let idx=items.findIndex(it=>String(it.value)===String(opts.current));
  if(idx<0){ /* unknown saved value: keep it as an item so 開いて完了 changes nothing */
    items.unshift({ value:opts.current, label:String(opts.currentLabel||opts.current) }); idx=0; }
  const drumH=Math.min(180,Math.max(108,items.length*36)), pad=(drumH-36)/2;
  dpWheelState={ items:items, sel:idx, onDone:opts.onDone||null, lockUntil:0 };
  const html='<div class="dpwheel-head"><h3>'+esc(opts.title||'選ぶ')+'</h3>'
    +'<button type="button" class="dpwheel-done" onclick="dpWheelDone()">完了</button></div>'
    +(opts.extraHTML||'')
    +'<div class="dpwheel-wrap"><div class="dpwheel-band" style="top:'+pad+'px"></div>'
    +'<div class="dpwheel" id="dpwheel" role="listbox" aria-label="'+escA(opts.title||'選ぶ')+'" style="height:'+drumH+'px;padding:'+pad+'px 0">'
    +items.map((it,i)=>'<div class="dpwheel-item'+(i===idx?' on':'')+'" role="option" aria-selected="'+(i===idx)+'" data-i="'+i+'" onclick="dpWheelTap('+i+')"><span class="dpwheel-label">'+esc(it.label)+'</span>'+(it.sub?'<span class="dpwheel-sub">'+esc(it.sub)+'</span>':'')+'</div>').join('')
    +'</div></div>';
  openSheet(html);
  const ov=$('overlay'); ov.style.zIndex='130'; /* above todo form overlay too */
  $('sheet').classList.add('dpwheel-sheet');
  const w=$('dpwheel'); if(!w) return;
  w.scrollTop=idx*36;
  w.addEventListener('scroll',()=>{
    if(!dpWheelState || Date.now()<dpWheelState.lockUntil) return;
    const i2=Math.max(0,Math.min(dpWheelState.items.length-1,Math.round(w.scrollTop/36)));
    if(i2===dpWheelState.sel) return;
    dpWheelState.sel=i2;
    w.querySelectorAll('.dpwheel-item').forEach(el=>{
      const on=+el.dataset.i===i2; el.classList.toggle('on',on); el.setAttribute('aria-selected',on);
    });
  },{passive:true});
}
function dpWheelTap(i){
  const w=$('dpwheel'); if(!w||!dpWheelState) return;
  dpWheelState.sel=i; dpWheelState.lockUntil=Date.now()+650;
  w.querySelectorAll('.dpwheel-item').forEach(el=>{
    const on=+el.dataset.i===i; el.classList.toggle('on',on); el.setAttribute('aria-selected',on);
  });
  w.scrollTo({top:i*36,behavior:'smooth'});
}
function dpWheelDone(){
  if(!dpWheelState) { closeSheet(); return; }
  const st=dpWheelState, w=$('dpwheel');
  /* flick-then-done: centre row at press time wins, unless a tap is animating */
  const idx=(w && Date.now()>=st.lockUntil)
    ? Math.max(0,Math.min(st.items.length-1,Math.round(w.scrollTop/36))) : st.sel;
  const it=st.items[idx];
  closeSheet();
  if(it && st.onDone) st.onDone(it.value);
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
    openSheet('<h3>'+esc(title)+'</h3><div class="msg">'+esc(msg)+'</div>'); /* v7.548: no 閉じる button; pull down / backdrop resolves via closeSheet */
  });
}

/* ================= view switching ================= */
let currentView='home';
let prevView='list';
document.addEventListener('touchstart', function(){}, { passive:true }); /* enables :active on iOS */
const scrollSave={}, scrollWanted={};
let flashEntryId=null, flashMemoId=null;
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
    '#hvSliderBox{cursor:grab}';
  document.head.appendChild(st);
  function barOf(e) {
    var t = e.target;
    if (!t || !t.closest) return null;
    if (t.closest('button,input,select,textarea,a,label')) return null;
    var bar = t.closest(BAR_SEL);
    /* v7.203: in the city the Video Player is anchored
       and its title bar is a press (one press lists the
       videos). Dragging it here preventDefaulted the
       pointerdown, suppressed the click, and wrote
       !important left/top over the anchor. */
    if (bar && bar.closest('.hv-vp.hv-vp-city')) return null;
    if (bar) return { bar: bar, win: bar.parentElement };
    var bgm = document.getElementById('hvBgmPanel');
    if (bgm && bgm.firstElementChild && bgm.firstElementChild.contains(t))
      return { bar: bgm.firstElementChild, win: bgm };
    var panel = t.closest('#hvSliderBox');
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
      '.win95-window, .hv-vp, #hvBgmPanel, #hvSliderBox')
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
/* v7.126 refactor: lazy shell URLs are built from the
   app-version meta at call time, so they can never go
   stale the way the old literals did (app-assets/charm.css
   at old queries while the app was v7.125 -- the
   INC-001 gate caught it). app-charm.js alone stays on
   its exempt query, matching the diagnostic collector. */
function __damplowShellUrl(file){
  if(file==='app-charm.js') return file+'?v=7568';
  const m=document.querySelector('meta[name="app-version"]');
  return file+'?v='+(m?m.content.replace('.',''):'7132');
}
window.__damplowShellUrl=__damplowShellUrl;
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
  if(name==='assets') p=__damplowLoadScript(__damplowShellUrl('app-assets.js'));
  else if(name==='notifications') p=__damplowLoadScript(__damplowShellUrl('app-notifications.js')).then(()=>{ try{ updateNavBellBadge(); }catch(e){} });
  else if(name==='charm') p=Promise.all([__damplowLoadCss(__damplowShellUrl('charm.css')),__damplowLoadScript(__damplowShellUrl('app-charm.js'))]);
  else if(name==='hvpage') p=Promise.all([__damplowLoadCss(__damplowShellUrl('hvpage.css')),__damplowLoadScript(__damplowShellUrl('app-hvpage.js'))]);
  else p=Promise.reject(new Error(name));
  __damplowLazyState[name]=p.catch(e=>{ delete __damplowLazyState[name]; throw e; });
  return __damplowLazyState[name];
}
window.__damplowLazy=__damplowLazy;
/* Placeholders replaced by the real modules when they arrive.
   The bell badge stays hidden until notifications warm at idle;
   tapping the bell loads it immediately. */
window.openNotices=function(){
  /* v7.63 (Shoma 2026-12-17 11:48): bell tap gave no reaction.
     The Damphouse loop saturates the main thread, so the lazy
     notifications module (~280KB) parsed behind it and the tap
     looked dead. Pause the world and show the sheet FIRST,
     then load; closeSheet resumes the world. */
  try{ if(window.HVWorld && HVWorld.setActive) HVWorld.setActive(false); }catch(e){}
  try{ openSheet('<h3>更新履歴</h3><p class="mn-empty">読み込み中…</p>'); }catch(e){}
  return __damplowLazy('notifications').then(()=>openNotices()).catch(()=>{
    try{ openSheet('<h3>更新履歴</h3><p class="mn-empty">読み込めなかった。もう一度押してほしい</p>'); }catch(e){}
  });
};
window.updateNavBellBadge=function(){};
/* v7.287: start-screen feedback entry. Placeholder until the
   notifications module arrives, then replaced by the real
   opener there; either way the content is the existing bell
   panel with the feedback tab selected, nothing simplified. */
window.openFeedback=function(){
  try{ if(window.HVWorld && HVWorld.setActive) HVWorld.setActive(false); }catch(e){}
  try{ openSheet('<h3>更新履歴</h3><p class="mn-empty">読み込み中…</p>'); }catch(e){}
  return __damplowLazy('notifications').then(()=>openFeedback()).catch(()=>{
    try{ openSheet('<h3>更新履歴</h3><p class="mn-empty">読み込めなかった。もう一度押してほしい</p>'); }catch(e){}
  });
};
/* v7.398: city removed from Damplow main (Dampcity is the
   standalone app at city/). No-op guards only, so a stale
   cached shell can never fetch city code or assets here. */
window.openSimCity=function(){};
window.HVSimCity={__damplowStub:true,open:function(){},close:function(){},
  getState:function(){return {funds:0};},summonKaiju:function(){},
  summonGodzilla:function(){}};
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

/* Calculator lock (Shoma 2026-12-15, moved from app-charm.js
   v6.77): the secret calculator. Same password (hash only in
   localStorage, key unchanged) gates the actress tab and, since
   v6.77, memo / diary / todo / charm / money. Unlock lasts for
   the session, exactly as before. */
let actressUnlocked = false;
let damplowStartPassed = false; /* start-screen login only; never unlocks personal sections */
let actressLockMode = 'open'; /* open | set | change */
let actressLockErr = '';
let actressLockPin = '';
let actressLockStep = 0; /* set/change: 0=first entry, 1=confirm; change step0=current */
let actressLockTmp = '';
let actressLockText = false; /* fallback text entry for non-numeric passwords */
/* v6.99 (Shoma 2026-12-16 10:53-10:54): the password is fixed.
   It used to live only in localStorage, so a device without it
   (friend's phone, re-added shortcut) fell into password-SET
   mode and anyone could set a new one and open the personal
   sections. The hash is now constant in code: there is no set
   or reset path at all, on any device. */
const ACTRESS_LOCK_HASH_FIXED = '5d82e10c7223d2f0e70c99ecc4116d0adaed8e7a0d9f23cb4e9d95f6259c6c6a';
function actressLockHash(){ return ACTRESS_LOCK_HASH_FIXED; }
/* Start-screen login has its OWN password (Shoma 2026-12-17
   11:46 correction; restored v7.151 after he reported
   22:16 that START no longer asked for it): the value
   above is the personal-sections password and stays
   unchanged. The start gate checks this separate hash
   and passing it does not unlock diary / todo / memo /
   charm / money -- those keep their own gate. */
const START_LOCK_HASH_FIXED = '7306228fb68d24a1324843988a69c6bbbd6400c83448f97c70faf54b1288abe0';
function damplowStartLockHash(){ return START_LOCK_HASH_FIXED; }
function damplowLockIsStart(){ return damplowLockPending === '__start-unlock'; }
async function damplowHashSalted(salt, pw){
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + pw));
  return Array.from(new Uint8Array(buf)).map(b=> b.toString(16).padStart(2, '0')).join('');
}
async function actressHashPw(pw){ return damplowHashSalted('damplow-lock:', pw); }
async function damplowHashStartPw(pw){ return damplowHashSalted('damplow-start-lock:', pw); }
function actressLockReset(mode){ actressLockMode = mode; actressLockErr = ''; actressLockPin = ''; actressLockStep = 0; actressLockTmp = ''; actressLockText = false; actressLockRender(); }
let actressLockAC = null;
let actressLockBufs = null; let actressLockCat = '';
let actressLockPendingBeeps = []; let actressLockPendingCat = 0;
let actressLockLoading = false;
let actressLockRegisterBuf = null;
let actressLockRegisterLoading = false;
/* 2026-12-17 23:24 (Shoma, via Arcanum): the shotgun and
   the huh cat must be audible on EVERY device, including
   one with no connection key. Both clips used to arrive
   only through the relay, which needs the secret, so a
   keyless device heard neither. Copies now also live in
   the link-shared Drive image folder (the same copy方式
   as app photos) and are fetched from the direct
   usercontent address, which needs no key and answers
   with CORS. The clips themselves stay out of the public
   repo (rights unclear); the relay JSONs remain as a
   fallback path. */
const ACTRESS_LOCK_SHOTGUN_URL = 'https://drive.usercontent.google.com/download?id=1LJ4Rxk9cojBfJoerukNOlqwoCaYUdBm3&export=download&confirm=t';
const ACTRESS_LOCK_CAT_URL = 'https://drive.usercontent.google.com/download?id=1H1L4FOw5YBAQZRe6UhqfxToH-KAhsArc&export=download&confirm=t';
let actressLockCatPreload = null;
function actressLockPreloadCat(){
  if(actressLockCat || actressLockCatPreload) return;
  try{
    const v = document.createElement('video');
    v.preload = 'auto'; v.muted = true; v.playsInline = true;
    v.src = ACTRESS_LOCK_CAT_URL;
    actressLockCatPreload = v;
  }catch(e){}
}
function actressLockACtx(){
  if(window.HVApplyAudioSession) window.HVApplyAudioSession();
  else if(navigator.audioSession) navigator.audioSession.type = 'playback';
  if(!actressLockAC) actressLockAC = new (window.AudioContext || window.webkitAudioContext)();
  if(actressLockAC.state === 'suspended') actressLockAC.resume();
  return actressLockAC;
}
function actressLockFlushBeeps(){
  if(!actressLockRegisterBuf || !actressLockPendingBeeps.length) return;
  const q = actressLockPendingBeeps; actressLockPendingBeeps = [];
  const now = Date.now();
  q.filter(b=> now - b[2] < 4000).forEach((b,i)=> actressLockBeep(b[0], b[1], i * 0.07));
}
async function actressLockDecodeSounds(data){
  const ac = actressLockACtx();
  if(!actressLockBufs) actressLockBufs = {};
  /* v6.99: beep/clicks first and publish each buffer as soon as
     it decodes. The cat video shares this JSON and used to be
     converted first, so the first key presses were silent while
     everything loaded. */
  const order = ['beep','click1','click2','click3','click4','ok'];
  const keys = order.filter(k=> data[k]).concat(Object.keys(data).filter(k=> k !== 'cat' && order.indexOf(k) < 0));
  for(const k of keys){
    if(actressLockBufs[k]) continue;
    try{
      const bin = atob(data[k]);
      const arr = new Uint8Array(bin.length);
      for(let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      actressLockBufs[k] = await ac.decodeAudioData(arr.buffer);
      if(k === 'beep') actressLockFlushBeeps();
    }catch(e){}
  }
}
function actressLockSetCat(b64){
  if(!b64 || actressLockCat) return;
  try{
    const cb = atob(b64); const ca = new Uint8Array(cb.length);
    for(let i = 0; i < cb.length; i++) ca[i] = cb.charCodeAt(i);
    actressLockCat = URL.createObjectURL(new Blob([ca], {type:'video/mp4'}));
    if(actressLockPendingCat && Date.now() - actressLockPendingCat < 6000){
      actressLockPendingCat = 0; actressLockShowCat();
    }
  }catch(e){}
}
async function actressLockLoadSounds(){
  if(window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return;
  actressLockPreloadCat(); /* keyless devices get the cat too */
  if(actressLockLoading) return;
  if(actressLockBufs && actressLockBufs.beep && actressLockCat) return;
  actressLockLoading = true;
  try{
    let data = null;
    try{ data = JSON.parse(localStorage.getItem('zukan.locksnd.v10') || 'null'); }catch(e){}
    if(data) await actressLockDecodeSounds(data);
    if(data && data.cat) actressLockSetCat(data.cat);
    if(!data || !data.cat){
      const j = await relayCall('get', 'damplow-lock-sounds.json');
      const fresh = JSON.parse(j.content);
      /* cache sounds even if the whole payload (cat video
         included) exceeds the localStorage quota */
      try{ localStorage.setItem('zukan.locksnd.v10', JSON.stringify(fresh)); }
      catch(e){
        try{
          const slim = Object.assign({}, fresh); delete slim.cat;
          localStorage.setItem('zukan.locksnd.v10', JSON.stringify(slim));
        }catch(e2){}
      }
      await actressLockDecodeSounds(fresh);
      actressLockSetCat(fresh.cat);
    }
  }catch(e){
    /* v7.05: no relay secret on this device (friend's normal
       link) -- the key beep must still sound. Fall back to
       the real sampled press clip already embedded in the
       page (index.html head), pitch-shifted per key as
       before. The cat no longer needs the relay either:
       it plays from the direct link-shared address. */
    if(!actressLockCat) actressLockCat = ACTRESS_LOCK_CAT_URL;
    try{
      if((!actressLockBufs || !actressLockBufs.beep) && window.__damplowPressB64){
        const bin = atob(window.__damplowPressB64);
        const arr = new Uint8Array(bin.length);
        for(let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        if(!actressLockBufs) actressLockBufs = {};
        actressLockBufs.beep = await actressLockACtx().decodeAudioData(arr.buffer);
        actressLockBufs.fallback = true;
        actressLockFlushBeeps();
      }
    }catch(e2){}
  } finally{ actressLockLoading = false; }
}
function actressLockPlay(buf, rate, gainV, delay){
  if(!buf) return;
  const ac = actressLockACtx();
  const s = ac.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate || 1;
  const g = ac.createGain(); g.gain.value = (gainV || 1) * ((typeof soundOn !== 'undefined' && !soundOn)? 0: (typeof soundVol !== 'undefined'? soundVol: 1));
  s.connect(g); g.connect(ac.destination);
  s.start(ac.currentTime + (delay || 0));
}
/* v7.147 (Shoma 2026-12-17 22:11, candidate 07 chosen):
   key presses play the real sampled cash-register key
   (mechanical key + beep; newagesoup
   CASHIER-REGISTER-KEYBOARD-BEEP-CALC, Freesound 348240,
   CC0). One press cut from the preview he heard, embedded
   below (CC0, public repo is fine). Same sound every
   press at rate 1; the old pitch-scaled electronic beep
   is gone from the keys. The = key is a register press too
   since v7.155 (the shotgun is success-only). */
const ACTRESS_LOCK_REGISTER_B64 = 'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAJygAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqq/v7+/v7+/v7/V1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJAXoAAAAAAAACcoq2pr3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAABIAgAVoAAhPDKqVw6gAzjOCCSSSSfAYJH/j4l+DYLH8nP/3PQk/8nex//9RXG40H//+TmEhgtoSf//k6niEY8aKP////AQJSceDwkcxhY/////mC2e5cwwfj8nNC7G5dU/tAhkzuTAYbKS2xLaMB7FAUaD4KMFScQE4uhURpGT7E9ZbSQrNuntoNRoCcYEIIkSaSEiL0gJDapAqEwg+05Dg+OHzMpGwoNnLcjUXXSn5oEYgKqzhAnQRmpJUtFgnQK772MNxX3ebkr/+1LENIASyYVkHMSACZ8ubPjxink+rWzfjcJyjrDUavZwjJideqm6cPsN30miZexr0EaLrRfHoCNhlp/JpRem1uaKqpFREMf5KooT6FSRsCTGEURO0gdJbWR+qTJmydUz5ymhOT2L1fAQRkzCqgExkWqGuFVs1yhq0NUNUamsOHnqRr9/4cY+EZMZNQrGu1X+Ov/9vmVjN+9WtepG5f0djOhgpBwxyWWXjRI27Cj9BUkWZlpjN4EZ3NQXWgaDX8VA4CSoyJZ8uJrqaGJ5vLfR6v/7UsQTgAxgy0uMMGuJqa5m2ZSNoMyydbNEsH1xQv+fW4BMaxV7/eL3279JWMgadL6vEBuZ0cS6ZN52bjr4y/jqvwb+W7rh0U3f+Uy/+YsiskASgJZ5xJIJ03HPaM+bLHJmXBd2UuC6pCRCkThlFvQvQE3upsbHtFB4YpmfYCfOORcRIDJKfas9N4DBLHkUg1h/6r8CoQM+eytt36R32yPz88tiPb//63+emTdhVsvvb5Q4fmQcIspXJP0KEkSdBFiQCLgHtU8agLGjQIw7ChiO//tSxAqADL2BS6eYYcF0kql6njAB0a0GGIWfPgwBQAhbv8J0/iIicLuruZRE0ruiaFv6JXPc98t3c93d+J9Pn3+u7///v/////eJk7u4GL3dOe7u4AAAAAiIDAxFiCCOIgAIhgvYTyjo5ipXACoUqGHSjT5YGNRF/NDKpYIzLidrBAWogIEh06wExvmx/1bz4fdbn/mRe0Go4y1vD1na5pddIZUFHf0pbt0Y/zF3f/6///nfopN7/0Sr/yy4UFKaylWY9Fp/O2+HctSBhNIpDID/+1LEBwAMEW1vuJKACXYV63eegACGl9ctpOWejETdAkcdxcTGiAiAQuhBIWF+OJdXUlFORTnONFUm3pPQiyIUOsu13QhBQjbjUXo6tkYXSZqOqV//nnPOSc9nv6p//+Lnzv7tUYzQpSIN++ZQglFj4hoWX0np/o02TFyW1hUCfesymjh8PegUqOerno4rdX6/dFGC4zGozVS/Px1cXfMQkws/xzHJrEBcNpVsPLrOyO+3SdkV6WP0qgrjFnTwZEIKpGHt6yQQCmpgABE5C6VZYP/7UsQGAAu0u0OHsGcBeSDndYSI+CHF5RY3QMpD8QUwlFpZpyuMXWUBlqgEKDOs1PyzpBprKXGh659rUtQxheOJal/DKdmyClIuoKuC1TSR1/Z6bOKs2s/CQiflREHQVNArDoqdlUglhO7bNtAxsmsq6WMKcZrzDmXgomGR4Qq4MkIEp2bZkRTmrSVwWjJbdzGflY1/ciMZDSuZttFsZWev7p6Ha9xLdB5fWuiuIKgWlIUQpNPNhRzBU2SyPXbGKeVS36ctDiBO01jTAJR4hQFL//tSxAYAC9SjMaykaUFelCV09I3IWDNs3Z2HBa7TDYZBleILAkaEZZlVmC3TXZ23sB4P7fJep6t1d0oDP0YlLJZxkFALg7HjnNDoJET5gissXvfIqjGrcQ36Cw7Ue/WjuCaj6OWTJ1hIRaWRplgGAIcQEYiHn4c50yR25yOUxF94pVlEiZzWW55LGwxyofDzXPJQQ/YZQsKJaw/sOnfLsMBG/DRVwlGHljJUGiXUHS2n/PDyI0Fgo8ChValN//oVACAAKKA0CUzymHZ1KEhgEzP/+1LECIPJlF8MowRHwV4q3cKMMAH01MbzGiT0NFgZIlmywF6niVQdOlgZBUrEQiPC08wqsNSR2eyNyC07EXEp2Dz2XCuDQc5ryp0VdkRK4NyRh0QYKfO52ts43sbAwHptw1L+lrllsfY2yrs2X2Zf5f7VVVurmpbM4D6/S4fGb/+GXV22a/Aw9LaHGq/t1VXa/4UtmUuNVIM7h3Ap/UXDf/jRVFw78v2q/882NkI38501ADiA/+cAJKQetwXwAc6GKTI8fXziEPUAYhNjMfTTNP/7UsQUAA8KDuoZmIABhxGm9zGQAMMYHSJpmX9btlw2KCi4c/sipkFudHPMimI8EKDMf9N2dF3xAQZAuigy+VyqT5v///6jpuO9TOggRN/////6GaLdMwNCcXq////+h////nnNLVSK1bPrsfhaFAAAAALjsYPPupVCFsRPJkXB8ClDaJdF7nNiqgkZNCWKiNC1A7O2tvoo9ILt9xX73EIo46HU8yWg2XoSv1EGcRSnjaOyjr5TcpgORb/7fN9/DLlymT06XhIIP/dLx9kBQFAB//tSxAUDS2CdGD28gBFfj6BAbeiQkFNRIDijEFELEWc071OtQplCOcOhfmMzV3GUxGiweuBbdb6SLVBGKcNRmgLKae5tiKl5YWjaRGsWpZbe/D7F/Hnf///f6yyx/8u1h6NZIj2ua0BwB17DAxIx1qOa0TokF/GaveprBKAWgC4JFMICqrOdUh7usajWoVGYixGIOEoDKTFMzmSTWCYcj8UUCVSBQJZZgAKVqwqmsV1jz63eVrWoGj2Ssw6dI8AYc0lpTIWFM/dBkIJAZaBbIpD/+1LECYPJtHimLGDJyAAANIAAAAQCjLsI/qAKVrALaWStphbgO26Dd24PRBselL/LCoChgZABQxh7sROAH3gSBpb+8JjQYFAgIDAjyCYkgkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==';
async function actressLockLoadRegister(){
  if(window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return;
  if(actressLockRegisterBuf || actressLockRegisterLoading) return;
  actressLockRegisterLoading = true;
  try{
    const bin = atob(ACTRESS_LOCK_REGISTER_B64);
    const arr = new Uint8Array(bin.length);
    for(let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    actressLockRegisterBuf = await actressLockACtx().decodeAudioData(arr.buffer);
    actressLockFlushBeeps();
  }catch(e){} finally{ actressLockRegisterLoading = false; }
}
function actressLockBeep(freq, dur, delay){
  try{
    actressLockACtx(); /* unlock/resume inside the tap gesture, so the first press is not silent */
    actressLockLoadSounds(); /* success chime / cat preload, as before */
    actressLockLoadRegister();
    if(!actressLockRegisterBuf){
      if(actressLockPendingBeeps.length < 12) actressLockPendingBeeps.push([freq, dur, Date.now()]);
      return;
    }
    actressLockPlay(actressLockRegisterBuf, 1, 1.25, delay);
  }catch(e){}
}


/* v7.146 (Shoma 2026-12-17 22:06, candidate 4 chosen
   22:08): the real sampled meme shotgun clip is the
   passcode success sound. It first fired on every = press;
   v7.155 (22:36) narrowed it to correct passcodes only
   (actressLockResult). Rights are
   unclear (user upload), so the clip is never in the
   public repo. It is fetched from the link-shared Drive
   copy (ACTRESS_LOCK_SHOTGUN_URL, no connection key
   needed; 2026-12-17 23:24), with the private relay
   JSON (damplow-passcode-shotgun-v2.json) as fallback,
   and cached on device.
   v7.152 (Shoma 22:24: the enter sound was not in): the
   original clip had ~0.89s of near-silence before the
   shot, so pressing = sounded like nothing and the shot
   landed under the loading music. The v2 clip is the same
   recording with the silent head cut (shot at ~0.03s) and
   level raised; the queue window is longer and a failed
   load retries instead of stranding the sound. */
/* Shoma 2026-12-18 15:03: the first shotgun blast and
   the FAH shout in this one clip were a touch loud.
   Play the whole clip about 2dB lower (gain 0.794);
   timing, register keys, cat, BGM and other SE unchanged. */
const ACTRESS_LOCK_SHOTGUN_GAIN = 0.794;
let actressLockShotgunBuf = null;
let actressLockShotgunLoading = false;
let actressLockShotgunTriedAt = 0;
let actressLockPendingShotgun = 0;
async function actressLockDecodeShotgun(b64){
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for(let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  actressLockShotgunBuf = await actressLockACtx().decodeAudioData(arr.buffer);
  if(actressLockPendingShotgun && Date.now() - actressLockPendingShotgun < 20000){
    actressLockPendingShotgun = 0;
    actressLockPlay(actressLockShotgunBuf, 1, ACTRESS_LOCK_SHOTGUN_GAIN, 0);
  }
}
async function actressLockLoadShotgun(){
  if(window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return;
  if(actressLockShotgunBuf || actressLockShotgunLoading) return;
  if(Date.now() - actressLockShotgunTriedAt < 15000) return;
  actressLockShotgunTriedAt = Date.now();
  actressLockShotgunLoading = true;
  try{
    let b64 = null;
    try{ b64 = localStorage.getItem('damplow.passcodeShotgunB64.v2'); }catch(e){}
    if(!b64){
      try{
        /* direct link-shared copy first: audible with no
           connection key at all */
        const res = await fetch(ACTRESS_LOCK_SHOTGUN_URL);
        if(!res.ok) throw new Error('shotgun HTTP ' + res.status);
        const bytes = new Uint8Array(await res.arrayBuffer());
        let bin = '';
        for(let i = 0; i < bytes.length; i += 8192)
          bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
        b64 = btoa(bin);
      }catch(e){
        const j = await relayCall('get', 'damplow-passcode-shotgun-v2.json');
        b64 = (JSON.parse(j.content) || {}).shotgun;
      }
      if(b64){ try{ localStorage.setItem('damplow.passcodeShotgunB64.v2', b64); }catch(e){} }
    }
    if(b64) await actressLockDecodeShotgun(b64);
  }catch(e){
    /* v7.152: a failed fetch/decode must not strand the
       sound for the session -- clear any bad cache and let
       the next success / render retry at once. */
    actressLockShotgunTriedAt = 0;
    try{ localStorage.removeItem('damplow.passcodeShotgunB64.v2'); }catch(e2){}
  } finally{ actressLockShotgunLoading = false; }
}
function actressLockPlayShotgun(){
  try{
    actressLockACtx(); /* unlock/resume inside the tap gesture */
    if(actressLockShotgunBuf){ actressLockPlay(actressLockShotgunBuf, 1, ACTRESS_LOCK_SHOTGUN_GAIN, 0); return; }
    actressLockPendingShotgun = Date.now();
    actressLockShotgunTriedAt = 0; /* a real press may retry at once */
    actressLockLoadShotgun();
  }catch(e){}
}

function actressLockShowCat(){
  try{
    actressLockLoadSounds();
    const old = document.getElementById('actlock-cat'); if(old) old.remove();
    const img = document.createElement('video');
    /* blob when the relay/cache delivered it, otherwise the
       direct link-shared address -- a keyless device shows
       and hears the cat at once instead of waiting */
    img.id = 'actlock-cat'; img.src = actressLockCat || ACTRESS_LOCK_CAT_URL; img.playsInline = true;
    img.volume = (typeof soundOn !== 'undefined' && !soundOn)? 0: Math.min(1, (typeof soundVol !== 'undefined'? soundVol: 1));
    img.style.cssText = 'position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);width:200px;border-radius:14px;z-index:10011;pointer-events:none;box-shadow:0 18px 50px rgba(0,0,0,.55)';
    document.body.appendChild(img);
    const p = img.play();
    if(p && p.catch) p.catch(()=>{ try{ img.muted = true; const p2 = img.play(); if(p2 && p2.catch) p2.catch(()=>{}); }catch(e){} });
    setTimeout(()=>{ try{ img.remove(); }catch(e){} }, 1600);
  }catch(e){}
}

function actressLockResult(ok){
  try{
    actressLockLoadSounds();
    /* v7.155 (Shoma 2026-12-17 22:36): the shotgun sounds
       only when the passcode is correct. It used to fire on
       every = press (v7.146); now = is just a register key
       press and the shot is the success sound itself, with
       no chime piled on top. */
    if(ok) actressLockPlayShotgun();
    else actressLockShowCat(); /* v6.99: cat no longer waits for sound buffers */
  }catch(e){}
}
function actressLockKey(k){
  const scale = {'1':0,'2':2,'3':4,'4':5,'5':7,'6':9,'7':11,'8':12,'9':14,'0':16};
  const rowFreq = {}; Object.keys(scale).forEach(k=> rowFreq[k] = 784 * Math.pow(2, scale[k] / 12));
  if(k === 'del'){ actressLockBeep(697, 0.09); actressLockPin = actressLockPin.slice(0, -1); }
  else if(k === 'C'){ actressLockBeep(697, 0.12); actressLockPin = ''; }
  else if(k === '='){ actressLockBeep(1209, 0.09); actressLockSubmit(); return; }
  else { actressLockBeep(rowFreq[k] || 1209, 0.09); if(actressLockPin.length < 12) actressLockPin += k; }
  actressLockErr = '';
  actressLockRender(); /* judgement only on = */
}
async function actressLockTryOpen(){
  if(actressLockMode !== 'open' || actressLockText) return;
  if(damplowLockIsStart()){
    if(await damplowHashStartPw(actressLockPin) === damplowStartLockHash()){
      damplowStartPassed = true; actressLockPin = ''; actressLockErr = ''; actressLockResult(true); actressLockRender();
    }
    return;
  }
  if(!actressLockHash()) return;
  if(await actressHashPw(actressLockPin) === actressLockHash()){
    actressUnlocked = true; actressLockPin = ''; actressLockErr = ''; actressLockResult(true); actressLockRender();
  }
}
/* v7.157 (Shoma 2026-12-17 22:38): one calculator for
   every passcode -- personal sections, START login and
   now 開発者モード. The markup below is the existing
   calculator transplanted verbatim; only the pin value
   and the key handler differ per gate. */
function damplowCalculatorHTML(pin, handler){
const lcd = pin? '●'.repeat(pin.length): '0.';
let pad = '<style>'
  + '.fxwrap{perspective:900px;padding:6px 0 18px}'
  + '.fxcase{max-width:272px;margin:0 auto;transform:rotateX(7deg);transform-origin:50% 100%;background:linear-gradient(160deg,#d6d0ba,#b8b198 55%,#a39c82);border-radius:16px;padding:9px 9px 13px;box-shadow:0 3px 0 #8f8870,0 7px 0 #7c7660,0 11px 0 #6a6450,0 26px 38px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.7),inset 0 -3px 6px rgba(60,55,35,.45);position:relative}'
  + '.fxcase:before{content:"";position:absolute;inset:0;border-radius:16px;pointer-events:none;opacity:.5;background:radial-gradient(120px 60px at 18% 8%,rgba(90,80,50,.20),transparent 70%),radial-gradient(90px 50px at 85% 92%,rgba(70,60,35,.25),transparent 70%),repeating-linear-gradient(0deg,rgba(0,0,0,.025) 0 1px,transparent 1px 3px)}'
  + '.fxhead{background:linear-gradient(180deg,#22262a,#101315);border-radius:10px;padding:11px 11px 8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -2px 5px rgba(0,0,0,.7)}'
  + '.fxlcd{position:relative;background:linear-gradient(180deg,#0b1719,#04090b 70%);border:2px solid #2c3438;border-radius:6px;padding:10px 12px;text-align:right;font-family:ui-monospace,Menlo,monospace;font-size:25px;letter-spacing:5px;color:#3fe6cc;text-shadow:0 0 9px rgba(63,230,204,.85),0 0 2px rgba(63,230,204,.9);min-height:32px;overflow:hidden}'
  + '.fxlcd:before{content:"8.8.8.8.8.8.";position:absolute;right:12px;top:10px;color:rgba(63,230,204,.10);text-shadow:none}'
  + '.fxlcd:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.13) 0%,transparent 42%)}'
  + '.fxplate{background:linear-gradient(180deg,#26292d,#17191c);border-radius:10px;padding:11px 9px 11px;margin-top:8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),inset 0 -2px 6px rgba(0,0,0,.75)}'
  + '.fxfnlab{color:#e6e2d4;font-size:10px;text-align:center;margin-bottom:2px;letter-spacing:.4px}'
  + '.fxkey{border:none;cursor:pointer;-webkit-touch-callout:none;user-select:none;transition:transform .03s}'
  + '.fxkey:active{transform:translateY(3px)}'
  + '.fxfn{height:22px;border-radius:6px;background:linear-gradient(180deg,#55666d,#33424a 60%,#26333a);box-shadow:0 2px 0 #10151a,inset 0 1px 0 rgba(255,255,255,.28)}'
  + '.fxnum{height:42px;border-radius:11px;background:linear-gradient(180deg,#faf6e8,#e7e1cb 65%,#d5cdb0);color:#1c1c1c;font-size:20px;box-shadow:0 5px 0 #8a8468,0 7px 4px rgba(0,0,0,.45),inset 0 1px 0 #fff,inset 0 -3px 4px rgba(120,110,80,.4)}'
  + '.fxred{height:42px;border-radius:11px;background:linear-gradient(180deg,#f04438,#c81e1e 65%,#a31414);color:#fff;font-size:18px;box-shadow:0 5px 0 #6e1212,0 7px 4px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.45),inset 0 -3px 4px rgba(0,0,0,.35)}'
  + '.fxop{height:42px;border-radius:11px;background:linear-gradient(180deg,#55666d,#33424a 65%,#26333a);color:#eef2f2;font-size:19px;box-shadow:0 5px 0 #141c22,0 7px 4px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -3px 4px rgba(0,0,0,.45)}'
  + '</style>';
pad += '<div class="fxwrap"><div class="fxcase"><div class="fxhead">';
pad += '<div class="fxlcd">' + lcd + '</div>';
pad += '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:7px"><span style="width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#d8ffb0,#7ac74f 60%,#4a7d2e);box-shadow:0 0 8px rgba(140,220,90,.9);display:inline-block"></span><span style="color:#d8d8d8;font-size:12px;letter-spacing:1px">CASIO <i>fx-10</i> <span style="font-size:8px;letter-spacing:1.5px;color:#9aa0a4">SCIENTIFIC CALCULATOR</span></span></div>';
pad += '</div><div class="fxplate">';
pad += '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">';
['log','ln','eˣ','aⁿ','ˣ√y','°\'"','sin','cos','tan','√'].forEach(k=>{
  pad += '<div><div class="fxfnlab">' + k + '</div><button onclick="actressLockBeep(880,0.07)" class="fxkey fxfn" style="width:100%"></button></div>';
});
pad += '</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:9px">';
[['7','fxnum'],['8','fxnum'],['9','fxnum'],['del','fxred'],['C','fxred'],
 ['4','fxnum'],['5','fxnum'],['6','fxnum'],['×','fxop'],['÷','fxop'],
 ['1','fxnum'],['2','fxnum'],['3','fxnum'],['+','fxop'],['−','fxop'],
 ['0','fxnum'],['.','fxnum'],['π','fxnum'],['',null],['=','fxop']].forEach(([k,cls])=>{
  if(!cls){ pad += '<span></span>'; return; }
  const label = k === 'del'? 'C': (k === 'C'? 'AC': k);
  const act = (k === '×' || k === '÷' || k === '+' || k === '−' || k === '.' || k === 'π')
    ? 'actressLockBeep(1047,0.07)' : handler + '(\'' + k + '\')';
  pad += '<button onclick="' + act + '" class="fxkey ' + cls + '">' + label + '</button>';
});
pad += '</div></div></div></div>';
  return pad;
}
function actressLockHTML(){
  actressLockLoadSounds();
  actressLockLoadShotgun();
  actressLockLoadRegister();
  const has = damplowLockIsStart() ? !!damplowStartLockHash() : !!actressLockHash();
  const mode = has? actressLockMode: 'set';
  let title = 'パスワードを入力';
  if(mode === 'set') title = actressLockStep === 0? 'パスワードを設定（数字4桁以上）': 'もう一度入力';
  if(mode === 'change') title = actressLockStep === 0? '今のパスワード': (actressLockStep === 1? '新しいパスワード（数字4桁以上）': 'もう一度入力');
  let body = '';
  /* v7.60 (Shoma 2026-12-17 11:51): the start login is
     tenkey only -- no text field, no open button, no
     back-to-tenkey link, and no skip (renderDamplowLockGate).
     The personal-sections gate keeps its text fallback. */
  const textMode = actressLockText && !damplowLockIsStart();
  if(textMode){
    body = '<input id="actlock-pw" type="password" placeholder="パスワード" autocomplete="current-password" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--ink);font-size:16px;margin-bottom:10px">'
      + '<button onclick="actressLockSubmitText()" style="width:100%;padding:13px;border-radius:999px;border:none;background:var(--accent);color:#1a1408;font-size:15px;font-weight:700;cursor:pointer">開く</button>'
      + '<button onclick="actressLockText=false;actressLockErr=\'\';actressLockRender()" style="margin-top:16px;background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer">テンキーに戻る</button>';
  } else {
    body = damplowCalculatorHTML(actressLockPin, 'actressLockKey');
  }
  /* v6.99: no title above and no message below the calculator;
     a wrong entry is answered by the cat. Password is fixed,
     so there is no change-password button either. */
  return '<div style="max-width:320px;margin:14px auto 0;text-align:center;padding:0 16px">'
    + body
    + (has && mode === 'open' && !textMode && !damplowLockIsStart()? '<div><button onclick="actressLockText=true;actressLockErr=\'\';actressLockRender()" style="margin-top:16px;background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer">文字で入力</button></div>': '')
    + (mode === 'change'? '<div><button onclick="actressLockReset(\'open\')" style="margin-top:16px;background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer">戻る</button></div>': '')
    + '</div>';
}
async function actressLockSubmitText(){
  const pw = ($('actlock-pw') || {}).value || '';
  if(damplowLockIsStart()){
    if(await damplowHashStartPw(pw) === damplowStartLockHash()){ damplowStartPassed = true; actressLockErr = ''; actressLockText = false; actressLockResult(true); actressLockRender(); }
    else { actressLockErr = 'パスワードが違うよ'; actressLockResult(false); actressLockRender(); }
    return;
  }
  if(await actressHashPw(pw) === actressLockHash()){ actressUnlocked = true; actressLockErr = ''; actressLockText = false; actressLockResult(true); actressLockRender(); }
  else { actressLockErr = 'パスワードが違うよ'; actressLockResult(false); actressLockRender(); }
}
async function actressLockSubmit(){
  const has = damplowLockIsStart() ? !!damplowStartLockHash() : !!actressLockHash();
  const mode = has? actressLockMode: 'set';
  const pin = actressLockPin;
  if(mode === 'open'){
    if(!pin){ actressLockErr = 'パスワードを入れてね'; actressLockResult(false); actressLockRender(); return; }
    if(damplowLockIsStart()){
      /* start login only: personal sections stay locked */
      if(await damplowHashStartPw(pin) === damplowStartLockHash()){ damplowStartPassed = true; actressLockPin = ''; actressLockErr = ''; actressLockResult(true); actressLockRender(); }
      else { actressLockErr = 'パスワードが違うよ'; actressLockPin = ''; actressLockResult(false); actressLockRender(); }
      return;
    }
    if(await actressHashPw(pin) === actressLockHash()){ actressUnlocked = true; actressLockPin = ''; actressLockErr = ''; actressLockResult(true); actressLockRender(); }
    else { actressLockErr = 'パスワードが違うよ'; actressLockPin = ''; actressLockResult(false); actressLockRender(); }
    return;
  }
  if(mode === 'change' && actressLockStep === 0){
    if(await actressHashPw(pin) !== actressLockHash()){ actressLockErr = '今のパスワードが違うよ'; actressLockPin = ''; actressLockResult(false); actressLockRender(); return; }
    actressLockStep = 1; actressLockPin = ''; actressLockErr = ''; actressLockRender(); return;
  }
  const firstStep = (mode === 'set' && actressLockStep === 0) || (mode === 'change' && actressLockStep === 1);
  if(firstStep){
    if(pin.length < 4){ actressLockErr = '4桁以上にしてね'; actressLockResult(false); actressLockRender(); return; }
    actressLockTmp = pin; actressLockStep += 1; actressLockPin = ''; actressLockErr = ''; actressLockRender(); return;
  }
  if(pin !== actressLockTmp){ actressLockErr = '2回の入力が合ってないよ'; actressLockPin = ''; actressLockResult(false); actressLockRender(); return; }
  try{ localStorage.setItem('zukan.actresslock.v1', await actressHashPw(pin)); }catch(e){}
  actressUnlocked = true; actressLockMode = 'open'; actressLockPin = ''; actressLockStep = 0; actressLockTmp = ''; actressLockErr = ''; actressLockResult(true);
  actressLockRender();
}



/* v6.77 (Shoma 2026-12-16): the secret calculator password also
   gates memo, diary (list/calendar/search/entry), todo, charm
   (人間的魅力) and money (家計簿). showView is the single entry
   point for every view, so the gate sits there: a locked view is
   never switched to until the calculator opens. The pending view
   is remembered and opened on unlock; 戻る cancels back to the
   current view untouched. One unlock covers all gated views for
   the session, same as the actress tab always behaved. */
const DAMPLOW_LOCK_VIEWS = { list:1, calendar:1, search:1, entry:1, todo:1, memo:1, memolist:1, memoedit:1, memofolders:1, charm:1, money:1, packing:1 };
let damplowLockPending = null;
let damplowStartUnlockCallback = null;
let damplowStartUnlockRequired = false; /* v7.53: first-launch login has no skip */
/* v6.95 (Shoma 2026-12-16 10:42-10:43): personal sections are
   present only on an owner device whose relay secret has been
   verified (legacy owner configs count as verified). Pre-sync
   and guest-link devices do not get diary/todo/memo/charm/
   money at all; the calculator/Secret gate is never shown
   there. Guest relay access is restricted in app-sync.js. */
function damplowRelayCfg(){
  try{ const r=JSON.parse(localStorage.getItem('diaryStandalone.relay')||'null');
    return (r && r.secret) ? r : null; }catch(e){ return null; }
}
function damplowGuestMode(){ const c=damplowRelayCfg(); return !!(c && c.guest); }
/* v7.144 (Shoma 2026-12-17 21:17, same form as Arcanum):
   no start screen. The app opens directly in 通常表示;
   開発者モード lives in settings behind a PIN key Shoma
   sets there. The chosen mode is stored on the device and
   a reopen starts in the same mode. A default key (hash only)
   guards entry from the start; it can be changed inside
   developer mode. Personal sections additionally require a
   verified owner connection: developer mode on a friend
   link / unconfigured device never exposes personal data
   or the relay secret, and normal display syncs no
   personal data at all (relayCall stays material-only). */
const DAMPLOW_MODE_LS='damplow.appMode.v1';
const DAMPLOW_DEVKEY_LS='damplow.developerKey.v1';
let damplowAppModeState='normal'; /* v7.446: first open is public display */
try{
  damplowAppModeState=localStorage.getItem(DAMPLOW_MODE_LS)==='developer'?'developer':'normal';
  localStorage.setItem(DAMPLOW_MODE_LS,damplowAppModeState);
}catch(e){}
function damplowAppMode(){ return damplowAppModeState; }
function damplowDeveloperMode(){ return damplowAppModeState==='developer'; }
function damplowDeveloperKeyHash(){ try{ return localStorage.getItem(DAMPLOW_DEVKEY_LS)||''; }catch(e){ return ''; } }
function damplowDeveloperKeySet(){ return !!damplowDeveloperKeyHash(); }
/* v7.153 (Shoma 2026-12-17 22:24, same form as Arcanum):
   a default developer password is baked in as a hash only,
   so entering 開発者モード asks for the password from the
   very first time. Changing it in developer mode stores a
   device hash that takes precedence over the default. */
const DAMPLOW_DEVKEY_DEFAULT_HASH='9f32b95b67460e416e20212a0a24dfd9b606248615656b62d2637722a2d2a1fc';
async function damplowHashDeveloperKey(pin){ return damplowHashSalted('damplow-developer-key:', pin); }
async function damplowVerifyDeveloperKey(pin){
  const stored=damplowDeveloperKeyHash();
  if(stored) return await damplowHashDeveloperKey(pin)===stored;
  return await damplowHashSalted('arcanum-owner-key:', pin)===DAMPLOW_DEVKEY_DEFAULT_HASH;
}
async function damplowSetDeveloperKey(pin){
  try{ localStorage.setItem(DAMPLOW_DEVKEY_LS, await damplowHashDeveloperKey(pin)); }catch(e){}
}
function damplowSetAppMode(mode){
  damplowAppModeState=mode==='developer'?'developer':'normal';
  try{ localStorage.setItem(DAMPLOW_MODE_LS,damplowAppModeState); }catch(e){}
  const visible=damplowApplyPersonalVisibility();
  if(damplowDeveloperMode()){
    if(visible){
      if(typeof loadTodo==='function') loadTodo();
      if(typeof scheduleSync==='function') scheduleSync();
    }
  }else if(typeof settingsPanel!=='undefined' &&
      (settingsPanel==='drive'||settingsPanel==='diag') /* v7.299: データ診断は通常表示でも安全。個人操作は描画側で隠れる */){
    settingsPanel=null;
  }
  if(window.HVBGM && HVBGM.refreshMode) HVBGM.refreshMode();
  if(typeof renderHome==='function' && currentView==='home') renderHome();
  if(currentView==='settings' && typeof renderSettings==='function') renderSettings();
  if(typeof renderSyncStatus==='function') renderSyncStatus();
  return damplowAppModeState;
}
function damplowPersonalVisible(){
  const c=damplowRelayCfg();
  return !!(damplowDeveloperMode() && c && !c.guest && c.verified!==false);
}
/* v7.211 (Shoma 2026-12-18 04:52): which mode a device is in
   must be confirmable -- his friend's included. The label
   names BOTH the display mode and the connection, because
   通常表示 on an owner connection and 通常表示 on a friend
   link look identical yet mean different things, and
   開発者モード on a friend link still exposes nothing.
   v7.224 (Shoma 2026-12-18 05:18): not on the start screen
   or the header any more -- he knows his own mode, and it
   does not belong displayed at the top. It lives in
   settings, just above the 開発者モード / 公開モード row. */
function damplowModeConnection(){
  const c=damplowRelayCfg();
  if(!c || !c.secret) return '接続なし';
  if(c.guest) return '友人用リンク';
  return c.verified===false ? '本人接続・確認待ち' : '本人接続';
}
function damplowModeLabel(){
  return (damplowDeveloperMode() ? '開発者モード' : '通常表示') +
    '（' + damplowModeConnection() + '）';
}
function damplowModeDetail(){
  return damplowPersonalVisible()
    ? '日記・Todo・メモ・人間的魅力・家計簿・持ち物が見える状態です。'
    : '日記・Todo・メモ・人間的魅力・家計簿・持ち物は見えない状態です。';
}
/* v7.444: developer mode without a verified owner connection
   (shortcut re-add / storage reset / friend link) hides the
   personal sections by design; settings says so and routes
   to the owner-link paste (v7.446: inside settings, not a
   fixed bottom bar). The visibility rule is unchanged. */
function damplowOpenOwnerConnect(){
  if(typeof showView==='function') showView('settings');
  if(typeof openSettingsPanel==='function') openSettingsPanel('drive');
}
function damplowApplyPersonalVisibility(){
  const visible=damplowPersonalVisible();
  document.body.classList.toggle('personal-hidden', !visible);
  document.body.classList.toggle('damplow-guest', damplowGuestMode());
  document.body.classList.toggle('damplow-developer', damplowDeveloperMode());
  document.body.classList.toggle('damplow-normal', !damplowDeveloperMode());
  if(!visible){
    actressUnlocked=false;
    if(damplowLockPending!=='__start-unlock') damplowLockClose(); /* v7.151: login gate stays up in normal display too */
    const fab=document.getElementById('fab'); if(fab) fab.style.display='none';
    const tc=document.getElementById('topcount'); if(tc) tc.textContent='';
    if(DAMPLOW_LOCK_VIEWS[currentView]) showView('home'); /* v7.281: assets stays public */
  }
  return visible;
}
function actressLockRender(){
  if(damplowLockPending && ((damplowStartPassed && damplowLockPending === '__start-unlock')
      || (actressUnlocked && damplowLockPending !== '__start-unlock'))){
    const v = damplowLockPending; damplowLockPending = null;
    const g = document.getElementById('damplow-lock-gate'); if(g) g.remove();
    document.body.classList.remove('lock-gate-open');
    document.body.classList.remove('damplow-start-lock');
    if(v === '__start-unlock'){
      damplowStartPassed = false;
      const cb = damplowStartUnlockCallback; damplowStartUnlockCallback = null;
      if(cb) cb('unlocked');
      return;
    }
    if(v.indexOf('__settings-')===0){
      showView('settings');
      if(typeof openSettingsPanel==='function') openSettingsPanel(v.slice('__settings-'.length));
    }else showView(v);
    return;
  }
  if(damplowLockPending){ renderDamplowLockGate(); return; }
  if(typeof renderHumor === 'function') renderHumor();
}
/* v7.231 (Shoma 2026-12-18 06:03): no 戻る button at the
   login screen's top-left any more; tapping anywhere
   outside the calculator returns to the title. Taps on
   the calculator case itself (keys included) never
   cancel. The personal-sections gate is unchanged: it
   keeps its 戻る button and outside taps do nothing. */
function damplowStartLockOutsideTap(ev){
  if(damplowLockPending !== '__start-unlock') return false;
  const t = ev && ev.target;
  if(t && t.closest && t.closest('.fxcase')) return false;
  damplowStartUnlockFinish('cancel');
  return true;
}
function renderDamplowLockGate(){
  let g = document.getElementById('damplow-lock-gate');
  if(!g){
    g = document.createElement('div');
    g.id = 'damplow-lock-gate';
    g.style.cssText = 'position:fixed;inset:0;z-index:10010;overflow-y:auto;background:var(--tex-teal,#008080);padding:calc(18px + env(safe-area-inset-top,0px)) 0 calc(104px + env(safe-area-inset-bottom,0px));box-sizing:border-box';
    g.addEventListener('click', damplowStartLockOutsideTap);
    document.body.appendChild(g);
  }
  document.body.classList.add('lock-gate-open'); /* v6.97: pill tabs visible under the password screen */
  const startMode = damplowLockPending === '__start-unlock';
  const btnStyle = 'padding:7px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:transparent;color:#fff;font-size:14px;cursor:pointer;-webkit-touch-callout:none;user-select:none';
  const topRow = startMode ? ''
    : '<div style="max-width:320px;margin:0 auto;padding:0 16px;display:flex;justify-content:space-between;gap:12px"><button onclick="damplowLockClose()" style="' + btnStyle + '">戻る</button></div>';
  g.innerHTML = topRow
    + (startMode ? '<div style="max-width:320px;margin:18px auto 0;padding:0 16px;text-align:center;color:#fff;font-size:20px;font-weight:700;letter-spacing:.12em">ログイン</div>' : '')
    + actressLockHTML();
}
function damplowLockGate(v){
  damplowLockPending = v;
  actressLockLoadSounds();
  actressLockReset('open'); /* renders the gate via actressLockRender */
}
/* v7.51 (Shoma 2026-12-17 11:23): START gets its own
   independent password prompt. 11:46 correction: its
   password is separate from the personal-sections one --
   passing start does not unlock diary / todo / memo /
   charm / money, and their password is unchanged.
   v7.151 (22:16): restored after v7.144 removed it with
   the start screen and v7.148 brought back only the
   screen.
   v7.446 (Shoma 2026-12-20 13:33: no password after
   START without sync -- show it): every device sees it
   now, owner / guest / unconnected alike. Personal
   sections keep their own rule (developer mode +
   verified owner connection), so passing START on a
   friend's device still shows nothing personal. */
function damplowStartUnlockGate(cb, required){
  if(damplowStartPassed){
    if(cb) cb('unlocked');
    return;
  }
  damplowStartUnlockRequired = !!required;
  damplowStartUnlockCallback = cb || null;
  damplowLockPending = '__start-unlock';
  document.body.classList.add('damplow-start-lock');
  actressLockLoadSounds();
  actressLockReset('open');
}
function damplowStartUnlockFinish(action){
  if(action==='skip' && damplowStartUnlockRequired) return; /* first-launch login cannot be skipped */
  damplowStartPassed = false;
  const cb = damplowStartUnlockCallback; damplowStartUnlockCallback = null;
  damplowLockClose();
  if(cb) cb(action);
}
function damplowLockClose(){
  document.body.classList.remove('lock-gate-open');
  document.body.classList.remove('damplow-start-lock');
  const wasStart = damplowLockPending === '__start-unlock';
  damplowLockPending = null;
  if(wasStart && damplowStartUnlockCallback){
    const cb = damplowStartUnlockCallback; damplowStartUnlockCallback = null;
    cb('skip'); /* never strand the boot loader behind a closed gate */
  }
  actressLockPin = ''; actressLockErr = ''; actressLockMode = 'open'; actressLockText = false; actressLockStep = 0; actressLockTmp = '';
  const g = document.getElementById('damplow-lock-gate'); if(g) g.remove();
}

/* v7.555: Human Voyager page back. The lazy module replaces
   __hvPageBackInner with its one-level-up walk (timeline
   detail -> genre list -> page top); until it loads, and at
   the top, back leaves to Damphouse. The left-swipe target
   table above reuses this same function. */
window.hvPageBack=function(){
  if(window.__hvPageBackInner && window.__hvPageBackInner()) return;
  showView('home');
};
function showView(v){
  /* v7.465: gold-brown mode class can be wiped by the world
     builder resetting body.className; re-apply on every view. */
  try{ document.body.classList.toggle('gbmode', localStorage.getItem('damplow.goldBrown.v1')==='1'); }catch(e){}
  /* v7.14 (Shoma 14:17): pill tabs show on the city screen;
     tapping one leaves the city (no top-right x any more).
     Locked tabs close it too, then the password gate opens. */
  if(window.__damplowCityOpen && window.HVSimCity && HVSimCity.close) HVSimCity.close();
  if(DAMPLOW_LOCK_VIEWS[v] && !damplowPersonalVisible()){ /* v7.281: assets is public */
    damplowApplyPersonalVisibility();
    if(!DAMPLOW_LOCK_VIEWS[currentView]) return;
    v='home';
  }
  /* v7.462 (Shoma 2026-12-21 17:01): personal sections only
     exist in developer mode with a verified owner connection,
     so the calculator password in front of them is gone. The
     visibility rule above is unchanged; the START password and
     the Secret tab inside charm keep their own gates. */
  if(!DAMPLOW_LOCK_VIEWS[v] && damplowLockPending && damplowLockPending!=='__start-unlock') damplowLockClose(); /* v7.151: start login gate is not closed by init */
  if((currentView==='list' || currentView==='memolist') && v!==currentView){ scrollSave[currentView] = window.scrollY || 0; scrollWanted[currentView] = true; }
  if(currentView==='entry' && v!=='entry' && editing){ saveEdit(); }
  if(v!=='settings' && typeof settingsPanel!=='undefined'){
    /* Leaving settings by the bottom tabs must also drop the
       open sub-panel's DOM, not just its name: a leftover BGM
       list stayed in #settingspanel and could resurrect over
       the settings main list on the next render. */
    settingsPanel=null;
    const _sp=$('settingspanel'), _sm=$('settingsmain');
    if(_sp){ _sp.style.display='none'; _sp.innerHTML=''; }
    if(_sm) _sm.style.display='block';
  }
  if(v!=='entry' && v!=='memoedit' && v!=='memofolders' && v!=='memolist') prevView = (v==='search') ? prevView : v;
  currentView=v;
  ['home','list','calendar','todo','memo','search','entry','memoedit','memofolders','memolist','settings','charm','money','packing','assets','hvpage'].forEach(x=>{ $('view-'+x).classList.toggle('active', x===v); });
  const _pn=$('pillnav');
  if(_pn){
    _pn.style.display = (['home','list','calendar','todo','memo','charm','money','packing','settings','assets','hvpage'].includes(v)) ? 'flex' : 'none';
    _pn.querySelectorAll('button').forEach(b=> b.classList.toggle('on', b.dataset.nav===v || (v==='hvpage' && b.dataset.nav==='home')));
  }
  $('fab').style.display = (damplowPersonalVisible() && (v==='list'||v==='calendar')) ? 'flex' : 'none';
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
  if(v==='hvpage'){ if(typeof renderHvPage==='function') renderHvPage(); else __damplowLazy('hvpage').then(()=>{ if(currentView==='hvpage' && typeof renderHvPage==='function') renderHvPage(); }).catch(()=>{}); }
  if(v==='money') mnEnterMoney();
  if(v==='packing' && typeof renderPacking==='function') renderPacking();
  if(v==='assets'){ if(typeof azRender==='function') azRender(); else __damplowLazy('assets').then(()=>{ if(currentView==='assets' && typeof azRender==='function') azRender(); }).catch(()=>{}); }
  { const g=$('navGear'); if(g) g.classList.toggle('on', v==='settings'); const dn=$('navData'); if(dn) dn.classList.toggle('on', v==='assets'); }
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
  if(v==='memolist') renderMemoList();
  if(v==='search'){ renderSearch(); setTimeout(()=>{ try{$('searchinput').focus();}catch(e){} }, 60); }
  if(scrollWanted[v]){ scrollWanted[v]=false; const y=scrollSave[v]||0; window.scrollTo(0,y); requestAnimationFrame(()=>window.scrollTo(0,y)); setTimeout(()=>window.scrollTo(0,y), 80); }
  else window.scrollTo(0,0);
}


/* INC-001 freeze diagnosis (GPT emergency meeting,
   2026-12-17 12:23). JS heartbeat: a 500ms interval whose
   gaps prove main-thread stalls; persisted so the last
   beat survives a hard freeze / reload. collect() reports
   the actually-running files (resource entries), duplicate
   loads, version-query mismatches, the service worker and
   cache contents -- the version-mix check. Read-only:
   nothing here deletes caches or saved data. */
/* Damphouse loop watchdog (Shoma 2026-12-17 15:46 freeze,
   v7.78 diag: frames 79, last frame 28.8s ago, lifeTick
   462ms ago, heartbeat max gap 1279ms -- JS alive, render
   loop dead). Babylon queues the next animation frame only
   after the render callback returns, so one uncaught
   exception in a frame kills scheduling permanently while
   intervals keep running. The bundle-side catch lands with
   the next hv-world.js push; this shell-side watchdog ships
   now and recovers either way: home showing + loop meant
   to be on + no completed frame for 2.5s = restart it.
   Sheet/city/other-view pauses (loopOn false or home
   inactive) and warmup never trigger it; backoff 5s. */
window.__damplowLoopRestarts = 0;
(function () {
  var lastRestart = 0;
  setInterval(function () {
    try {
      if (!window.HVWorld || !HVWorld.getDiag || !HVWorld.setActive) return;
      if (document.hidden || window.__damplowCityOpen) return;
      var home = document.getElementById('view-home');
      if (!home || !home.classList.contains('active')) return;
      var d = HVWorld.getDiag();
      if (!d || !d.loopOn || d.warmup) return;
      if (d.lastFrameAgeMs == null || d.lastFrameAgeMs < 2500) return;
      var now = Date.now();
      if (now - lastRestart < 5000) return;
      lastRestart = now;
      window.__damplowLoopRestarts++;
      HVWorld.setActive(false);
      HVWorld.setActive(true);
    } catch (e) {}
  }, 1000);
})();
window.__damplowDiag = (function () {
  var beat = { at: Date.now(), n: 0, maxGapMs: 0, lastGapMs: 0 };
  setInterval(function () {
    var now = Date.now();
    var gap = now - beat.at;
    beat.lastGapMs = gap;
    if (beat.n && gap > beat.maxGapMs) beat.maxGapMs = gap;
    beat.at = now; beat.n++;
    if ((beat.n % 4) === 0) {
      try {
        localStorage.setItem('damplow.diagBeat', JSON.stringify({
          at: beat.at, n: beat.n, maxGapMs: beat.maxGapMs,
          lastGapMs: beat.lastGapMs,
          version: (typeof APP_VERSION !== 'undefined' ? APP_VERSION : null)
        }));
      } catch (e) {}
    }
  }, 500);
  function expectedQuery() {
    var m = document.querySelector('meta[name="app-version"]');
    return m ? m.content.replace('.', '') : null;
  }
  function fileOf(url) {
    try {
      var u = new URL(url, location.href);
      return { file: u.pathname.split('/').pop(),
        v: u.searchParams.get('v'), sameOrigin: u.origin === location.origin };
    } catch (e) { return { file: url, v: null, sameOrigin: false }; }
  }
  var EXEMPT = { 'app-charm.js': '7568', 'GLTFLoader.js': '1' };
  function isShell(f) {
    return /^(app-[a-z0-9-]+\.js|app\.css|ui\.css|charm\.css|city\.js|hv-world\.js)$/.test(f);
  }
  function classify(entries, exp) {
    var seen = {}, dups = [], mism = [];
    entries.forEach(function (e) {
      if (!e.sameOrigin) return;
      var key = e.file + '?v=' + e.v;
      if (seen[key]) dups.push(key); else seen[key] = 1;
      if (isShell(e.file) && exp && e.v !== exp &&
          EXEMPT[e.file] !== e.v) mism.push(key);
    });
    return { duplicates: dups, mismatches: mism };
  }
  async function collect() {
    var exp = expectedQuery();
    var res = [];
    try {
      performance.getEntriesByType('resource').forEach(function (r) {
        if (r.initiatorType === 'script' || r.initiatorType === 'link' ||
            r.initiatorType === 'css') res.push(fileOf(r.name));
      });
    } catch (e) {}
    var out = {
      at: new Date().toISOString(),
      metaVersion: (document.querySelector('meta[name="app-version"]') || {}).content || null,
      appVersion: (typeof APP_VERSION !== 'undefined' ? APP_VERSION : null),
      expectedQuery: exp,
      beat: { n: beat.n, maxGapMs: beat.maxGapMs, lastGapMs: beat.lastGapMs },
      resources: res,
      resourceCheck: classify(res, exp),
      diagLevel: null, snapshot: null, lastBeat: null,
      world: null, sw: null, caches: null
    };
    try { out.diagLevel = +localStorage.getItem('damplow.diagLevel') || 0; } catch (e) {}
    try { out.snapshot = JSON.parse(localStorage.getItem('damplow.diagSnapshot') || 'null'); } catch (e) {}
    try { out.lastBeat = JSON.parse(localStorage.getItem('damplow.diagBeat') || 'null'); } catch (e) {}
    try {
      if (window.HVWorld && HVWorld.getDiag) out.world = HVWorld.getDiag();
      out.loopRestarts = window.__damplowLoopRestarts || 0;
    } catch (e) { out.world = { error: String(e && e.message || e) }; }
    try {
      if (navigator.serviceWorker) {
        var reg = await navigator.serviceWorker.getRegistration();
        out.sw = {
          controller: navigator.serviceWorker.controller
            ? navigator.serviceWorker.controller.scriptURL : null,
          active: reg && reg.active ? reg.active.scriptURL : null,
          waiting: reg && reg.waiting ? reg.waiting.scriptURL : null,
          installing: reg && reg.installing ? reg.installing.scriptURL : null
        };
      }
    } catch (e) { out.sw = { error: String(e && e.message || e) }; }
    try {
      if (window.caches) {
        out.caches = {};
        var keys = await caches.keys();
        for (var i = 0; i < keys.length; i++) {
          var c = await caches.open(keys[i]);
          var reqs = await c.keys();
          var entries = reqs.map(function (r) { return fileOf(r.url); })
            .filter(function (e) { return isShell(e.file); });
          out.caches[keys[i]] = {
            total: reqs.length, shell: entries,
            check: classify(entries, exp)
          };
        }
      }
    } catch (e) { out.caches = { error: String(e && e.message || e) }; }
    return out;
  }
  function text(d) {
    var L = [];
    L.push('版: meta v' + d.metaVersion + ' / APP_VERSION v' + d.appVersion +
      ' / 診断レベル ' + d.diagLevel);
    L.push('JS heartbeat: ' + d.beat.n + '回, 最大の間隔 ' +
      d.beat.maxGapMs + 'ms (500ms間隔のはず)');
    if (d.world && !d.world.error) {
      var w = d.world;
      L.push('Damphouse: 最後の処理 ' + w.lastStage + ' (' + w.stageAgeMs +
        'ms前), フレーム ' + w.frames + ', 最後のフレーム ' +
        w.lastFrameAgeMs + 'ms前');
      L.push('  メッシュ ' + w.meshes + ' / テクスチャ ' + w.textures +
        ' / 素材 ' + w.materials + ' / ライト ' + w.lights +
        ' / 品質段 ' + w.qualityLevel + ' / contextLost ' + w.contextLost);
      L.push('  読み込み待ち ' + w.payload.queued + ' 実行中 ' +
        w.payload.active + ' 完了 ' + w.payload.done +
        ' エラー ' + w.payload.errors);
      Object.keys(w.stages).forEach(function (k) {
        var s = w.stages[k];
        L.push('  ' + k + ': 平均 ' + s.avgMs + 'ms 最大 ' + s.maxMs + 'ms');
      });
      if (w.longFrames.length)
        L.push('  長いフレーム: ' + w.longFrames.map(function (f) {
          return f.ms + 'ms(' + f.worstStage + ' ' + f.worstMs + 'ms)';
        }).join(', '));
    } else {
      L.push('Damphouse: まだ起動していない');
    }
    if (d.snapshot)
      L.push('前回の記録: 最後の処理 ' + d.snapshot.lastStage +
        ', フレーム ' + d.snapshot.frames + ', ' +
        new Date(d.snapshot.at).toLocaleString('ja-JP'));
    L.push('読み込んだファイルの版ずれ: ' +
      (d.resourceCheck.mismatches.length
        ? d.resourceCheck.mismatches.join(', ') : 'なし'));
    L.push('同じファイルの重複読み込み: ' +
      (d.resourceCheck.duplicates.length
        ? d.resourceCheck.duplicates.join(', ') : 'なし'));
    if (d.sw)
      L.push('Service Worker: ' + (d.sw.controller || 'なし') +
        (d.sw.waiting ? ' / 待機中あり' : ''));
    if (d.caches && !d.caches.error) {
      Object.keys(d.caches).forEach(function (k) {
        var c = d.caches[k];
        L.push('キャッシュ ' + k + ': ' + c.total + '件, 版ずれ ' +
          (c.check.mismatches.length ? c.check.mismatches.join(', ') : 'なし'));
      });
    }
    return L.join('\n');
  }
  return { collect: collect, text: text, beat: beat };
})();

/* v7.517 (Shoma 2026-12-24): screens that enter with the right
   slide (popup B fullscreen type) go back one screen on a left
   swipe. Each target reuses its existing back button function,
   so saving / empty-entry cleanup / audio stop stay identical.
   Editing fields (while focused), controls and horizontal
   scrollers never start the gesture; vertical scroll stays
   native via touch-action: pan-y. */
(function(){
  var TARGETS = {
    'view-entry': 'backFromEntry',
    'view-hvpage': 'hvPageBack',
    'view-memoedit': 'closeMemoEditor',
    'stockreader': 'closeStockReader'
  };
  function reduceMotion(){
    try{ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){ return false; }
  }
  function isOpen(el){
    if(el.id === 'stockreader') return !el.classList.contains('hidden');
    return el.classList.contains('active');
  }
  function inHScroller(node, root){
    for(var n = node; n && n !== root; n = n.parentElement){
      if(n.scrollWidth > n.clientWidth + 4){
        var ox = '';
        try{ ox = getComputedStyle(n).overflowX; }catch(e){}
        if(ox === 'auto' || ox === 'scroll') return true;
      }
    }
    return false;
  }
  Object.keys(TARGETS).forEach(function(id){
    var el = document.getElementById(id);
    if(!el || el.__swipeBack) return;
    el.__swipeBack = true;
    var st = null, suppressClick = false, suppressTimer = 0, committing = false;
    /* memoedit's bottom bar is position:fixed; transforming the
       section would re-anchor it to the (tall) section and throw
       it off-screen. Transform the children instead, bar included
       as its own fixed element. Other screens move as a whole. */
    function fxEls(){
      if(id !== 'view-memoedit') return [el];
      return Array.prototype.filter.call(el.children, function(c){
        return c.tagName !== 'INPUT';
      });
    }
    function setFx(transform, opacity, transition){
      fxEls().forEach(function(c){
        c.style.transition = transition;
        c.style.transform = transform;
        c.style.opacity = opacity;
      });
    }
    function clearFx(){ setFx('', '', ''); }
    el.addEventListener('click', function(e){
      if(suppressClick){ suppressClick = false; e.preventDefault(); e.stopPropagation(); }
    }, true);
    el.addEventListener('pointerdown', function(e){
      if(committing || !e.isPrimary) return;
      if(e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      if(st){ /* second finger: pinch intent, abandon the swipe */
        st = null; clearFx(); return;
      }
      if(!isOpen(el)) return;
      var t = e.target;
      if(t && t.closest){
        if(t.closest('select,button,a,audio,video,[data-noswipe]')) return;
        var ed = t.closest('textarea,input,[contenteditable="true"]');
        if(ed && document.activeElement === ed) return;
      }
      if(t && inHScroller(t, el)) return;
      try{ el.setPointerCapture(e.pointerId); }catch(err){}
      st = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(),
             locked: false, hist: [{ x: e.clientX, t: performance.now() }] };
    });
    el.addEventListener('pointermove', function(e){
      if(!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x0, dy = e.clientY - st.y0;
      var now = performance.now();
      st.hist.push({ x: e.clientX, t: now });
      while(st.hist.length > 2 && now - st.hist[0].t > 120) st.hist.shift();
      if(!st.locked){
        if(dx < -12 && Math.abs(dx) > Math.abs(dy) * 1.4){
          st.locked = true;
          /* entrance animation would override the follow transform */
          try{ el.getAnimations().forEach(function(a){ a.cancel(); }); }catch(err){}
        }
        else if(Math.abs(dy) > 14 && Math.abs(dy) >= Math.abs(dx)){ st = null; return; }
        else return;
      }
      if(Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)){
        st = null; clearFx(); return;
      }
      e.preventDefault();
      if(!reduceMotion()){
        var follow = Math.max(Math.min(dx, 0), -120);
        setFx('translateX(' + follow + 'px)',
              String(Math.max(.55, 1 + follow / 360)), 'none');
      }
    }, { passive: false });
    function finish(e, cancelled){
      if(!st || e.pointerId !== st.id) return;
      var dx = e.clientX - st.x0;
      var locked = st.locked, hist = st.hist;
      st = null;
      if(!locked){ clearFx(); return; }
      if(!cancelled && dx < -25){
        suppressClick = true;
        clearTimeout(suppressTimer);
        suppressTimer = setTimeout(function(){ suppressClick = false; }, 350);
      }
      var vel = 0;
      if(hist.length > 1){
        var a = hist[0], b = hist[hist.length - 1];
        if(b.t > a.t) vel = (b.x - a.x) / (b.t - a.t);
      }
      var commit = !cancelled && isOpen(el) &&
        (dx < -80 || (dx < -45 && vel < -0.5));
      if(commit){
        var back = window[TARGETS[id]];
        /* persist edits now, not after the exit animation */
        try{
          if(id === 'view-entry' && window.editing && typeof window.saveEdit === 'function') window.saveEdit();
          if(id === 'view-memoedit' && typeof window.memoEditorChanged === 'function') window.memoEditorChanged();
        }catch(err){}
        if(reduceMotion()){ clearFx(); if(typeof back === 'function') back(); return; }
        committing = true;
        el.style.pointerEvents = 'none';
        setFx('translateX(-140px)', '0',
              'transform .18s ease-in, opacity .18s ease-in');
        setTimeout(function(){
          committing = false;
          el.style.pointerEvents = '';
          clearFx();
          if(!isOpen(el)) return;
          if(typeof back === 'function') back();
          else if(id === 'stockreader') el.classList.add('hidden');
        }, 185);
      } else if(reduceMotion()){
        clearFx();
      } else {
        setFx('', '', 'transform .18s ease-out, opacity .18s ease-out');
        setTimeout(clearFx, 200);
      }
    }
    el.addEventListener('pointerup', function(e){ finish(e, false); });
    el.addEventListener('pointercancel', function(e){ finish(e, true); });
    el.addEventListener('lostpointercapture', function(e){ finish(e, true); });
  });
})();
