/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= list ================= */
let selectedYear = (()=>{ const ys=visibleEntries().map(e=>+e.date.slice(0,4)); const y=new Date().getFullYear(); return ys.includes(y)?y:(ys.length?Math.max.apply(null,ys):y); })();
function openYearSheet(){
  const years=Array.from(new Set(visibleEntries().map(e=>+e.date.slice(0,4)))).sort((a,b)=>b-a);
  const cy=new Date().getFullYear(); if(!years.includes(cy)) years.unshift(cy);
  const counts={}; visibleEntries().forEach(e=>{ const y=+e.date.slice(0,4); counts[y]=(counts[y]||0)+1; });
  openWheelSheet({ title:'年を選ぶ', current:selectedYear,
    items:years.map(y=>({ value:y, label:y+'年', sub:(counts[y]||0)+'件' })),
    onDone:y=>pickYear(+y) });
}
function pickYear(y){ selectedYear=y; renderList(); }
function entryCardHTML(e){
  const d=parseDateStr(e.date); const dow=d?DOW[d.getDay()]:'';
  const dowCls = d ? (d.getDay()===6?'sat':(d.getDay()===0?'sun':'')) : '';
  const title=firstLine(e.text)||'（タイトルなし）';
  const prev=restPreview(e.text);
  const nPhotos=(e.photoFileIds||[]).length + Math.max(LocalPhotos[e.id]?LocalPhotos[e.id].length:0, (e.photosInline||[]).length) + (e.photoNames||[]).length;
  const tags=entryTags(e);
  return '<div class="cardwrap" data-eid="'+escA(e.id)+'">'+
    '<button class="carddel" onclick="swipeDeleteEntry(\''+escA(e.id)+'\')" aria-label="この日記を削除">削除</button>'+
    '<button class="card" onclick="openEntry(\''+escA(e.id)+'\')">'+
    '<div class="when"><div class="dow '+dowCls+'">'+esc(dow)+'</div><div class="day">'+(d?d.getDate():'')+'</div><div class="time">'+esc(e.time||'')+'</div></div>'+
    '<div class="body"><div class="title">'+esc(title)+'</div>'+
    (prev?'<div class="preview">'+esc(prev)+'</div>':'')+
    (tags.length?'<div class="tagline">'+tags.map(t=>'#'+esc(t)).join('　')+'</div>':'')+
    (nPhotos?'<div class="photomark">▦ 写真 '+nPhotos+' 件</div>':'')+
    '</div></button></div>';
}
function renderList(){
  const key=dataRev+'|'+photoRev+'|'+selectedYear;
  if(key===renderList._key && $('listwrap').innerHTML) return; /* unchanged: skip the heavy rebuild so tab switches stay smooth */
  renderList._key=key;
  const es=visibleEntries().filter(e=>+e.date.slice(0,4)===selectedYear).sort(cmpDesc);
  if(!es.length){ $('listwrap').innerHTML='<div class="empty">'+selectedYear+'年の日記はまだありません。</div>'; return; }
  let html=''; let curMonth='';
  for(const e of es){
    const mk=e.date.slice(0,7);
    if(mk!==curMonth){ curMonth=mk; const d=parseDateStr(e.date); html+='<div class="monthhead">'+d.getFullYear()+'年'+(d.getMonth()+1)+'月</div>'; }
    html+=entryCardHTML(e);
  }
  $('listwrap').innerHTML=html;
  if(flashEntryId){ const w=$('listwrap').querySelector('[data-eid="'+flashEntryId+'"]'); if(w) w.classList.add('flash'); flashEntryId=null; }
}

/* ================= calendar ================= */
let calY=new Date().getFullYear(), calM=new Date().getMonth();
let selectedDate=todayStr();
function calGridHTML(y, m){
  const first=new Date(y, m, 1);
  const startOffset=(first.getDay()+6)%7; /* 月曜始まり */
  const startDate=new Date(y, m, 1-startOffset);
  const have=new Set(visibleEntries().map(e=>e.date));
  let html=['月','火','水','木','金','土','日'].map((w,i)=>'<div class="dowh'+(i===5?' sat':(i===6?' sun':''))+'">'+w+'</div>').join('');
  for(let i=0;i<42;i++){
    const d=new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()+i);
    const ds=d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
    const dow=(d.getDay()+6)%7; /* 0=月 .. 6=日 */
    const cls=['calcell'];
    if(d.getMonth()!==m) cls.push('dim');
    if(dow===5) cls.push('sat'); if(dow===6) cls.push('sun');
    if(ds===todayStr()) cls.push('today');
    if(ds===selectedDate) cls.push('sel');
    if(have.has(ds)) cls.push('has');
    html+='<button class="'+cls.join(' ')+'" onclick="pickDate(\''+ds+'\')"><span class="tnum">'+d.getDate()+'</span></button>';
  }
  return html;
}
function calWrapW(){ const w=$('calwrap'); return w ? w.clientWidth : 0; }
function calTrackReset(){
  const tr=$('caltrack'); if(!tr) return;
  tr.classList.remove('anim');
  tr.style.transform='translateX('+(-calWrapW())+'px)';
}
function renderCalendar(){
  $('calmonth').textContent = calY+'年'+(calM+1)+'月';
  const pm=new Date(calY, calM-1, 1), nm=new Date(calY, calM+1, 1);
  $('calprev').innerHTML=calGridHTML(pm.getFullYear(), pm.getMonth());
  $('calgrid').innerHTML=calGridHTML(calY, calM);
  $('calnext').innerHTML=calGridHTML(nm.getFullYear(), nm.getMonth());
  calTrackReset();
  const es=visibleEntries().filter(e=>e.date===selectedDate).sort(cmpDesc);
  $('caldaylist').innerHTML = '<div class="caldayhead">'+fmtDateLabel(selectedDate)+'</div>'+
    (es.length ? es.map(entryCardHTML).join('') : '<div class="empty">この日の日記はありません。</div>');
}
let calAnim=null; /* 進行中の月スライド {delta} */
let calSuppressClickUntil=0;
function shiftMonth(delta){ calM+=delta; if(calM<0){ calM=11; calY--; } if(calM>11){ calM=0; calY++; } }
function settleMonth(delta){
  /* delta: 1=翌月へ / -1=前月へ / 0=元の月へ戻る。今の位置からアニメーションで確定位置まで滑らせる */
  if(calAnim) return;
  const tr=$('caltrack'); const W=calWrapW();
  if(!tr || !W){ if(delta){ shiftMonth(delta); renderCalendar(); } return; }
  calAnim={delta:delta};
  tr.classList.add('anim');
  tr.style.transform='translateX('+(-(1+delta)*W)+'px)';
  setTimeout(finishMonthSlide, 380);
}
function finishMonthSlide(){
  if(!calAnim) return;
  const delta=calAnim.delta; calAnim=null;
  if(delta) shiftMonth(delta);
  renderCalendar();
}
function pickDate(ds){
  if(calAnim) return;
  if(Date.now()<calSuppressClickUntil) return;
  selectedDate=ds;
  const d=parseDateStr(ds);
  if(d && (d.getFullYear()!==calY || d.getMonth()!==calM)){
    const diff=(d.getFullYear()-calY)*12+(d.getMonth()-calM);
    if(diff===1 || diff===-1){ settleMonth(diff); return; }
    calY=d.getFullYear(); calM=d.getMonth();
  }
  renderCalendar();
}
function moveMonth(delta){ settleMonth(delta); }
function goToday(){ const d=new Date(); calY=d.getFullYear(); calM=d.getMonth(); selectedDate=todayStr(); renderCalendar(); }
(function initCalSwipe(){
  let sx=0, sy=0, tracking=false, lock=null, dxCur=0;
  const wrap=$('calwrap'); const tr=$('caltrack');
  wrap.addEventListener('touchstart', (ev)=>{ if(ev.touches.length===1 && !calAnim){ sx=ev.touches[0].clientX; sy=ev.touches[0].clientY; tracking=true; lock=null; dxCur=0; } }, {passive:true});
  wrap.addEventListener('touchmove', (ev)=>{
    if(!tracking) return;
    const dx=ev.touches[0].clientX-sx, dy=ev.touches[0].clientY-sy;
    if(!lock){ if(Math.abs(dx)>8 && Math.abs(dx)>Math.abs(dy)*1.15) lock='h'; else if(Math.abs(dy)>8) lock='v'; }
    if(lock==='h'){
      const W=calWrapW(); dxCur=Math.max(-W, Math.min(W, dx));
      tr.classList.remove('anim');
      tr.style.transform='translateX('+(-W+dxCur)+'px)';
    }
  }, {passive:true});
  const end=()=>{
    if(!tracking) return; tracking=false;
    if(lock==='h'){
      calSuppressClickUntil=Date.now()+400;
      if(dxCur<=-56) settleMonth(1);
      else if(dxCur>=56) settleMonth(-1);
      else settleMonth(0);
    }
    lock=null;
  };
  wrap.addEventListener('touchend', end, {passive:true});
  wrap.addEventListener('touchcancel', end, {passive:true});
})();

/* ================= card swipe delete ================= */
const CARD_SWIPE_W=88;
let openSwipeCard=null;
let cardSuppressClickUntil=0;
function closeSwipeCard(el){
  const c=el||openSwipeCard; if(!c) return;
  c.style.transition=''; c.style.transform='translateX(0px)'; c.dataset.open='';
  if(openSwipeCard===c) openSwipeCard=null;
}
async function swipeDeleteEntry(id){
  const e=entryById(id); if(!e) return;
  closeSwipeCard();
  const ok=await sheetConfirm('削除', 'この日記を削除しますか？', '削除する', true);
  if(!ok) return;
  e.deleted=true; e.updatedAt=Date.now(); saveDB(); scheduleSync();
  renderList(); renderCalendar(); if(currentView==='search') renderSearch();
}
(function initCardSwipe(){
  let t=null;
  document.addEventListener('touchstart', (ev)=>{
    if(ev.target.closest && ev.target.closest('.carddel')){ t=null; return; }
    const card=ev.target.closest ? ev.target.closest('.card') : null;
    if(openSwipeCard && openSwipeCard!==card) closeSwipeCard();
    if(!card || ev.touches.length!==1){ t=null; return; }
    t={ el:card, x0:ev.touches[0].clientX, y0:ev.touches[0].clientY, base:(card.dataset.open==='1'?-CARD_SWIPE_W:0), lock:null, dx:0 };
  }, {passive:true});
  document.addEventListener('touchmove', (ev)=>{
    if(!t) return;
    const dx=ev.touches[0].clientX-t.x0, dy=ev.touches[0].clientY-t.y0;
    if(!t.lock){ if(Math.abs(dx)>8 && Math.abs(dx)>Math.abs(dy)*1.15) t.lock='h'; else if(Math.abs(dy)>8) t.lock='v'; }
    if(t.lock==='h'){
      t.dx=Math.max(-CARD_SWIPE_W, Math.min(0, t.base+dx));
      t.el.style.transition='none';
      t.el.style.transform='translateX('+t.dx+'px)';
    }
  }, {passive:true});
  const end=()=>{
    if(!t) return;
    if(t.lock==='h'){
      cardSuppressClickUntil=Date.now()+400;
      t.el.style.transition='';
      if(t.dx<=-40){ t.el.style.transform='translateX('+(-CARD_SWIPE_W)+'px)'; t.el.dataset.open='1'; openSwipeCard=t.el; }
      else closeSwipeCard(t.el);
    }
    t=null;
  };
  document.addEventListener('touchend', end, {passive:true});
  document.addEventListener('touchcancel', end, {passive:true});
  document.addEventListener('click', (ev)=>{
    const card=ev.target.closest ? ev.target.closest('.card') : null;
    if(!card) return;
    if(Date.now()<cardSuppressClickUntil){ ev.stopPropagation(); ev.preventDefault(); return; }
    if(card.dataset.open==='1'){ closeSwipeCard(card); ev.stopPropagation(); ev.preventDefault(); }
  }, true);
})();

/* ================= search / hashtags ================= */
const TAG_RE = /[#＃]([^\s#＃、。，．！？!?,.;:・「」『』（）()[\]{}<>＜＞"“”'‘’/\\|｜]+)/g;
function entryTags(e){
  const out=[]; const seen=new Set();
  const re=new RegExp(TAG_RE.source, 'g');
  let m; const text=e.text||'';
  while((m=re.exec(text))){ const t=m[1]; if(t && !seen.has(t)){ seen.add(t); out.push(t); } }
  return out;
}
function allTags(){
  const map=new Map();
  visibleEntries().forEach(e=>{ entryTags(e).forEach(t=>map.set(t, (map.get(t)||0)+1)); });
  return Array.from(map.entries()).sort((a,b)=> (b[1]-a[1]) || (a[0]<b[0]?-1:1));
}
function tagChipHTML(t, cnt){
  return '<button class="tagchip" onclick="openTag(\''+escA(t)+'\')">#'+esc(t)+(cnt!=null?'<span class="cnt">'+cnt+'</span>':'')+'</button>';
}
function linkifyTags(escapedHtml){
  return escapedHtml.replace(new RegExp(TAG_RE.source, 'g'), (m,t)=>'<button class="taglink" onclick="openTag(\''+escA(t)+'\')">#'+esc(t)+'</button>');
}
let searchQuery='';
let searchTag=null;
function onSearchInput(v){ searchQuery=v; if(v.trim()) searchTag=null; renderSearch(); }
function openTag(t){
  searchTag=t; searchQuery='';
  const inp=$('searchinput'); if(inp) inp.value='';
  if(currentView!=='search') showView('search'); else renderSearch();
}
function clearTag(){ searchTag=null; renderSearch(); }
function renderSearch(){
  if(searchTag){
    const es=visibleEntries().filter(e=>entryTags(e).includes(searchTag)).sort(cmpDesc);
    $('searchcount').innerHTML = '#'+esc(searchTag)+'　'+es.length+' 件 <button class="tagclear" onclick="clearTag()">✕ タグを解除</button>';
    $('searchresults').innerHTML = es.length ? es.map(entryCardHTML).join('') : '<div class="empty">このタグの日記はありません。</div>';
    return;
  }
  const q=searchQuery.trim();
  if(!q){
    const tags=allTags();
    $('searchcount').textContent='';
      '<div class="taglabel">タグ</div>'+
      (tags.length
        ? '<div class="tagcloud">'+tags.map(tc=>tagChipHTML(tc[0], tc[1])).join('')+'</div>'
        : '<div class="tagnote">まだタグはありません。</div>');
    return;
  }
  const es=visibleEntries().filter(e=>(e.text||'').includes(q)).sort(cmpDesc);
  $('searchcount').textContent = '「'+q+'」 '+es.length+' 件';
  $('searchresults').innerHTML = es.length ? es.map(entryCardHTML).join('') : '<div class="empty">見つかりませんでした。</div>';
}

/* ================= entry view ================= */
let currentEntryId=null;
let editing=false;
let currentIsNew=false;
function openEntry(id){
  if(currentView!=='entry') prevView=currentView;
  currentEntryId=id; currentIsNew=false; editing=false;
  showView('entry'); renderEntry();
}
function newEntry(){
  if(currentView!=='entry') prevView=currentView;
  const e=normalizeEntry({ id:genId(), date:todayStr(), time:nowTimeStr(), text:'', createdAt:Date.now(), updatedAt:Date.now() });
  DB.entries.push(e); saveDB();
  currentEntryId=e.id; currentIsNew=true;
  showView('entry'); editing=false; renderEntry(); toggleEdit(true);
}
function backFromEntry(){
  if(editing){ saveEdit(); }
  const e=entryById(currentEntryId);
  if(e && currentIsNew && !e.text.trim()){ e.deleted=true; e.updatedAt=Date.now(); saveDB(); scheduleSync(); }
  const wasNew = currentIsNew;
  currentIsNew=false; currentEntryId=null;
  if(wasNew) scrollWanted.list=false;
  showView(prevView==='entry' ? 'list' : prevView);
}
function renderEntry(){
  const e=entryById(currentEntryId); if(!e){ showView('list'); return; }
  $('entrypill').textContent = fmtDateLabel(e.date) + (e.time ? '　'+e.time : '');
  $('entryeditbtn').textContent = editing ? '✓' : '✎';
  document.body.classList.toggle('entryedit-mode', editing && currentView==='entry');
  $('entryread').style.display = editing ? 'none' : 'block';
  $('entryedit').style.display = editing ? 'block' : 'none';
  if(editing){
    $('editdate').value=e.date; $('edittime').value=e.time||'';
    const ta=$('editarea'); if(ta.value!==e.text) ta.value=e.text;
  } else {
    const lines=String(e.text||'').split('\n');
    let hi=0; while(hi<lines.length && lines[hi].trim()==='') hi++;
    const title = hi<lines.length ? lines[hi] : '';
    const rest = lines.slice(hi+1).join('\n').replace(/^\n+/, '');
    let html='<div class="entrybody">';
    html+='<h1>'+(title?linkifyTags(esc(title)):'（タイトルなし）')+'</h1>';
    const etags=entryTags(e);
    if(etags.length) html+='<div class="tagrow">'+etags.map(t=>tagChipHTML(t)).join('')+'</div>';
    if(rest){
      html+=rest.split(/\n{2,}/).map(p=>'<p>'+linkifyTags(esc(p).replace(/\n/g,'<br>'))+'</p>').join('');
    }
    if((e.photoNames||[]).length){
      html+='<div class="photoline">移行元の写真： '+e.photoNames.map(esc).join('、')+'（実体は移行元にあります）</div>';
    }
    html+='</div>';
    $('entryread').innerHTML=html;
  }
  renderEntryPhotos();
}
function toggleEdit(force){
  const to = (typeof force==='boolean') ? force : !editing;
  if(editing && !to){ saveEdit(); renderEntry(); return; }
  editing=to;
  renderEntry();
  if(editing){ setTimeout(()=>{ try{$('editarea').focus();}catch(e){} }, 60); }
}
/* ---------- sound (Web Audio synthesized feedback; small, short, quiet) ---------- */
const SOUND_MASTER_MUTE = true; /* 2026-11-13: mute all sounds for now (Shoma's all-apps instruction). Settings UI + saved on/off + volume are kept; set this back to false to re-enable. */
let soundOn = true; try { soundOn = localStorage.getItem('diaryStandalone.sound.v1') !== '0'; } catch (e) {}
/* v7.504 (Shoma 2026-12-22 01:04): SE volume setting abolished.
   v7.506 (Shoma 2026-12-22 05:28): a click-volume bar was back
   in settings. v7.507 (Shoma 2026-12-22 10:57): bar removed
   again and the click gain is fixed at 0.02 in index.html,
   whatever this saved value says. soundVol itself remains the
   baseline for the other sound effects, as before. */
let soundVol = 1; try { const sv = parseFloat(localStorage.getItem('diaryStandalone.soundVol.v1')); if (isFinite(sv) && sv >= 0 && sv <= 1) soundVol = sv; } catch (e) {} let bgmVol = 0.55; try { const bv = parseFloat(localStorage.getItem('diaryStandalone.bgmVol.v1')); if (isFinite(bv) && bv >= 0 && bv <= 1) bgmVol = bv; } catch (e) {} function setBgmVol(v) { bgmVol = Math.min(100, Math.max(0, +v || 0)) / 100; try { localStorage.setItem('diaryStandalone.bgmVol.v1', String(bgmVol)); } catch (e) {} const el = document.getElementById('bgmvolval'); if (el) el.textContent = Math.round(bgmVol * 100) + '%'; if (window.HVBGM && window.HVBGM.setVolume) window.HVBGM.setVolume(bgmVol); }
let AC = null;
function audioCtx() {
  if (SOUND_MASTER_MUTE || !soundOn) return null;
  if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return null;
  if (!AC) {
    window.HVApplyAudioSession();
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  }
  if (AC.state !== 'running') { AC.resume(); }
  return AC;
}
function tone(ac, f0, f1, delay, dur, peak, type) {
  const t = ac.currentTime + 0.03 + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(f0, t);
  if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak * soundVol, 0.0001), t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
function playSound(kind) {
  if (SOUND_MASTER_MUTE || !soundOn) return;
  const ac = audioCtx(); if (!ac) return;
  if (kind === 'done') { tone(ac, 784, 784, 0, 0.09, 0.12, 'triangle'); tone(ac, 1047, 1047, 0.07, 0.15, 0.12, 'triangle'); }
  else if (kind === 'save') { tone(ac, 587, 587, 0, 0.1, 0.09, 'sine'); }
  else if (kind === 'sync') { tone(ac, 523, 523, 0, 0.09, 0.065, 'sine'); tone(ac, 784, 784, 0.08, 0.14, 0.065, 'sine'); }
  else if (kind === 'trash') { tone(ac, 330, 185, 0, 0.17, 0.09, 'triangle'); }
  else if (kind === 'tap') { tone(ac, 800, 800, 0, 0.03, 0.05, 'triangle'); }
  else if (kind === 'restore') { tone(ac, 440, 440, 0, 0.07, 0.07, 'sine'); tone(ac, 659, 659, 0.06, 0.12, 0.07, 'sine'); }
}
document.addEventListener('pointerdown', function () {
  const ac = audioCtx(); if (!ac || AC._warmed) return;
  AC._warmed = true;
  tone(ac, 440, 440, 0, 0.02, 0.0001, 'sine');
}, true);
document.addEventListener('pointerdown', function (e) {
  if (!soundOn) return;
  const t = e.target;
  const b = t && t.closest ? t.closest('button, a, [onclick]') : null;
  if (!b || b.disabled) return;
  playSound('tap');
}, true);
function setSoundOn(onOff) {
  soundOn = !!onOff;
  try { localStorage.setItem('diaryStandalone.sound.v1', soundOn ? '1' : '0'); } catch (e) {}
  renderSettingsPanel();
  if (soundOn && window.HVSE) window.HVSE.play('soft', 0.7);
}
/* ---- world SE (v5.08): footsteps + collision, real CC0 samples
   only (hv-se-b64.js, lazy). Volume follows the saved
   soundVol value (saved baseline; the click sound itself
   is fixed at gain 0.02 since v7.507);
   on/off is the settings sound switch.
   Autoplay policy: the AudioContext resumes on first tap; before
   that, play() is a no-op. Distance gain is computed by the world. */

/* v5.15 (Shoma): sound passes through the same low-spec
   playback the screen does. Miles Buckle degrades his BGM on
   purpose; hi-fi audio over a coarse screen was inconsistent.
   Era logic, not noise sprinkled on: the playback device is
   22.05kHz (half rate), its speaker only passes roughly
   110Hz-5kHz, and its cheap amp soft-clips a little and
   quantises coarsely. One shared chain for BGM and SE so
   they live in the same room. */
/* v5.44 (Shoma 2026-12-15 00:30): a temporary "lower the sound
   quality" bar in settings, so he could listen and pick the spot.
   v6.64 (Shoma 2026-12-16 05:57): he picked it ("今いい感じ"),
   so the bar is out and the value he left on his device is fixed
   as-is. The value is a plain 0..100 number in localStorage
   ('damplow.eraQuality.v1'), default 50 = exactly the v5.40
   chain (lowpass 3.6kHz, highpass 90Hz, tanh drive 1.15).
   Higher = more muffled (lowpass down to 900Hz); lower =
   clearer (lowpass up to 9kHz). Chains are built once with
   that value; nothing changes it any more. */
var eraQuality = 50;
try {
  var eq0 = parseFloat(localStorage.getItem('damplow.eraQuality.v1'));
  if (eq0 >= 0 && eq0 <= 100) eraQuality = eq0;
} catch (e) {}
function eraParams(v) {
  var t = (v - 50) / 50; /* -1 clearer .. 0 current .. 1 muffled */
  return {
    lp: t >= 0 ? 3600 * Math.pow(900 / 3600, t)
               : 3600 * Math.pow(9000 / 3600, -t),
    hp: 90 + 70 * t,
    drive: 1.15 + 0.35 * t
  };
}
function eraCurve(drive) {
  var n = 1024, curve = new Float32Array(n), steps = 512;
  for (var i = 0; i < n; i++) {
    var x = i / (n - 1) * 2 - 1;
    var y = Math.tanh(drive * x) / Math.tanh(drive);
    curve[i] = Math.round(y * steps) / steps;
  }
  return curve;
}
window.HVEraAudio = function (ctx) {
  /* v5.40 (Shoma 23:21-23:22, video checked): the unyo-unyo noise
     was the coarse 40-step quantisation + hard tanh drive singing
     over quiet passages -- broadband hiss to ~9.5kHz in his
     recording. What he wants is muffled, not noisy: degrade by
     band-limiting (lowpass 3.6kHz) with only a whisper of soft
     clip left, quantisation effectively removed. */
  var pr = eraParams(eraQuality);
  var input = ctx.createGain(); input.gain.value = 1.0;
  var shaper = ctx.createWaveShaper();
  shaper.curve = eraCurve(pr.drive); shaper.oversample = "2x";
  var lp = ctx.createBiquadFilter(); lp.type = "lowpass";
  lp.frequency.value = pr.lp; lp.Q.value = 0.3;
  var hp = ctx.createBiquadFilter(); hp.type = "highpass";
  hp.frequency.value = pr.hp; hp.Q.value = 0.4;
  var out = ctx.createGain(); out.gain.value = 0.92;
  input.connect(shaper); shaper.connect(lp); lp.connect(hp);
  hp.connect(out);
  return { input: input, output: out };
};
/* v5.73 (Shoma 2026-12-15 10:49): BGM equaliser. Five bands,
   -12..+12dB, saved on-device ('damplow.eq.v1'), flat by
   default so nothing changes until he moves a slider. It sits
   BEFORE the era chain in the BGM path, so the muffle still
   has the last word and the two coexist: EQ shapes the tone,
   era band-limits it. Band centres are chosen inside what
   survives the era lowpass (3.6kHz at the default quality),
   so every slider is actually audible; the top band is a
   highshelf at 3kHz, lifting/cutting the presence edge just
   under the cutoff rather than air that never arrives. */
var EQ_BANDS = [
  { type: 'lowshelf',  freq: 100,  q: 0.7, label: '低音' },
  { type: 'peaking',   freq: 350,  q: 0.9, label: '中低音' },
  { type: 'peaking',   freq: 1000, q: 0.9, label: '中音' },
  { type: 'peaking',   freq: 2200, q: 0.9, label: '中高音' },
  { type: 'highshelf', freq: 3000, q: 0.7, label: '高音' }
];
var eqGains = [0, 0, 0, 0, 0], eqChains = [];
try {
  var eqSaved = JSON.parse(localStorage.getItem('damplow.eq.v1') || 'null');
  if (Array.isArray(eqSaved))
    for (var ei = 0; ei < 5; ei++)
      if (isFinite(eqSaved[ei]))
        eqGains[ei] = Math.min(12, Math.max(-12, +eqSaved[ei]));
} catch (e) {}
window.HVEQBands = function () { return EQ_BANDS; };
window.HVEQGains = function () { return eqGains.slice(); };
function eqSave() {
  try { localStorage.setItem('damplow.eq.v1', JSON.stringify(eqGains)); } catch (e) {}
}
function eqApply() {
  eqChains = eqChains.filter(function (c) { return c.ctx.state !== 'closed'; });
  eqChains.forEach(function (c) {
    var t = c.ctx.currentTime;
    c.filters.forEach(function (f, i) {
      f.gain.setTargetAtTime(eqGains[i], t, 0.03);
    });
  });
  eqGains.forEach(function (g, i) {
    var el = document.getElementById('eqval' + i);
    if (el) el.textContent = (g > 0 ? '+' : '') + Math.round(g) + 'dB';
    var sl = document.getElementById('eqslider' + i);
    if (sl && +sl.value !== g) sl.value = g;
  });
}
window.HVSetEQBand = function (i, db) {
  if (i < 0 || i > 4) return;
  eqGains[i] = Math.min(12, Math.max(-12, +db || 0));
  eqSave(); eqApply();
  return eqGains[i];
};
window.HVResetEQ = function () {
  eqGains = [0, 0, 0, 0, 0];
  eqSave(); eqApply();
};
window.HVEQAudio = function (ctx) {
  var input = ctx.createGain(); input.gain.value = 1.0;
  var filters = EQ_BANDS.map(function (b, i) {
    var f = ctx.createBiquadFilter();
    f.type = b.type; f.frequency.value = b.freq; f.Q.value = b.q;
    f.gain.value = eqGains[i];
    return f;
  });
  var node = input;
  filters.forEach(function (f) { node.connect(f); node = f; });
  var out = ctx.createGain(); out.gain.value = 1.0;
  node.connect(out);
  eqChains.push({ ctx: ctx, filters: filters });
  return { input: input, output: out };
};
/* v5.73 (Shoma 2026-12-15 10:50): BGM effects, ten variations,
   one at a time, saved on-device ('damplow.fx.v1'), off by
   default. Sits between the equaliser and the era chain, so
   EQ -> effect -> muffle. Every effect is built from plain
   WebAudio nodes (no ScriptProcessor/AudioWorklet, which are
   unreliable on iOS); the electronic/bitcrush feel comes from
   a quantising waveshaper curve, ring modulation from an
   oscillator driving a gain. Switching rebuilds only the
   effect block: oscillators are stopped and nodes
   disconnected, so nothing from the previous effect leaks. */
var FX_PRESETS = [
  { id: 'off',        label: 'オフ' },
  { id: 'echo',       label: 'エコー' },
  { id: 'reverb',     label: 'リバーブ' },
  { id: 'chorus',     label: 'コーラス' },
  { id: 'flanger',    label: 'フランジャー' },
  { id: 'phaser',     label: 'フェイザー' },
  { id: 'tremolo',    label: 'トレモロ' },
  { id: 'ringmod',    label: '電子音' },
  { id: 'bitcrush',   label: 'ビットクラッシュ' },
  { id: 'distortion', label: 'ディストーション' },
  { id: 'telephone',  label: '電話' },
  { id: 'wah',        label: 'ワウ' }
];
var fxPreset = 'off', fxChains = [];
try {
  var fxSaved = localStorage.getItem('damplow.fx.v1');
  if (FX_PRESETS.some(function (p) { return p.id === fxSaved; })) fxPreset = fxSaved;
} catch (e) {}
window.HVFXPresets = function () { return FX_PRESETS; };
window.HVFXPreset = function () { return fxPreset; };
function fxImpulse(ctx, seconds, decay) {
  var rate = ctx.sampleRate, len = Math.floor(rate * seconds);
  var buf = ctx.createBuffer(2, len, rate);
  for (var ch = 0; ch < 2; ch++) {
    var d = buf.getChannelData(ch);
    for (var i = 0; i < len; i++)
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}
function fxBuild(chain) {
  var ctx = chain.ctx, input = chain.input, output = chain.output;
  /* tear down the previous effect completely */
  try { input.disconnect(); } catch (e) {}
  chain.oscs.forEach(function (o) { try { o.stop(); } catch (e) {} });
  chain.nodes.forEach(function (n) { try { n.disconnect(); } catch (e) {} });
  chain.oscs = []; chain.nodes = [];
  function reg(n) { chain.nodes.push(n); return n; }
  function gain(v) { var g = reg(ctx.createGain()); g.gain.value = v; return g; }
  function lfo(freq, depth, param) {
    var o = ctx.createOscillator(); o.frequency.value = freq;
    var g = gain(depth); o.connect(g); g.connect(param); o.start();
    chain.oscs.push(o); return o;
  }
  function dryWet(wetNode, wetLevel) {
    var dry = gain(1); input.connect(dry); dry.connect(output);
    var wet = gain(wetLevel); wetNode.connect(wet); wet.connect(output);
  }
  var id = fxPreset;
  if (id === 'off') {
    input.connect(output);
  } else if (id === 'echo') {
    var dly = reg(ctx.createDelay(2)); dly.delayTime.value = 0.32;
    var fb = gain(0.42), damp = reg(ctx.createBiquadFilter());
    damp.type = 'lowpass'; damp.frequency.value = 2400;
    input.connect(dly); dly.connect(damp); damp.connect(fb); fb.connect(dly);
    dryWet(dly, 0.45);
  } else if (id === 'reverb') {
    var conv = reg(ctx.createConvolver());
    conv.buffer = fxImpulse(ctx, 2.8, 2.6);
    input.connect(conv);
    dryWet(conv, 0.55);
  } else if (id === 'chorus' || id === 'flanger') {
    var base = id === 'chorus' ? 0.022 : 0.004;
    var depth = id === 'chorus' ? 0.006 : 0.0028;
    var rate = id === 'chorus' ? 0.35 : 0.18;
    var cd = reg(ctx.createDelay(0.1)); cd.delayTime.value = base;
    lfo(rate, depth, cd.delayTime);
    input.connect(cd);
    if (id === 'flanger') { var cfb = gain(0.55); cd.connect(cfb); cfb.connect(cd); }
    dryWet(cd, id === 'chorus' ? 0.6 : 0.75);
  } else if (id === 'phaser') {
    var node = input, stages = [];
    for (var s = 0; s < 4; s++) {
      var ap = reg(ctx.createBiquadFilter());
      ap.type = 'allpass'; ap.frequency.value = 700; ap.Q.value = 0.8;
      node.connect(ap); node = ap; stages.push(ap);
    }
    stages.forEach(function (ap) { lfo(0.25, 450, ap.frequency); });
    dryWet(node, 0.8);
  } else if (id === 'tremolo') {
    var tg = gain(0.72);
    lfo(5.5, 0.28, tg.gain);
    input.connect(tg); tg.connect(output);
  } else if (id === 'ringmod') {
    /* electronic: carrier oscillator multiplies the signal */
    var rg = gain(0);
    var carrier = ctx.createOscillator();
    carrier.type = 'sine'; carrier.frequency.value = 90;
    var cg = gain(0.9);
    carrier.connect(cg); cg.connect(rg.gain); carrier.start();
    chain.oscs.push(carrier);
    input.connect(rg);
    dryWet(rg, 0.85);
    /* dryWet added full dry; pull it back for this one */
    chain.nodes[chain.nodes.length - 2].gain.value = 0.35;
  } else if (id === 'bitcrush') {
    var sh = reg(ctx.createWaveShaper());
    var n = 1024, curve = new Float32Array(n), steps = 14;
    for (var i = 0; i < n; i++) {
      var x = i / (n - 1) * 2 - 1;
      curve[i] = Math.round(Math.tanh(1.6 * x) * steps) / steps;
    }
    sh.curve = curve; sh.oversample = 'none';
    var post = reg(ctx.createBiquadFilter());
    post.type = 'lowpass'; post.frequency.value = 5200;
    input.connect(sh); sh.connect(post); post.connect(output);
  } else if (id === 'distortion') {
    var ds = reg(ctx.createWaveShaper());
    var m = 1024, dcurve = new Float32Array(m);
    for (var j = 0; j < m; j++) {
      var y = j / (m - 1) * 2 - 1;
      dcurve[j] = Math.tanh(6 * y) / Math.tanh(6) * 0.8;
    }
    ds.curve = dcurve; ds.oversample = '2x';
    var dpost = reg(ctx.createBiquadFilter());
    dpost.type = 'lowpass'; dpost.frequency.value = 4200;
    input.connect(ds); ds.connect(dpost); dpost.connect(output);
  } else if (id === 'telephone') {
    var hp = reg(ctx.createBiquadFilter());
    hp.type = 'highpass'; hp.frequency.value = 450; hp.Q.value = 0.7;
    var lp = reg(ctx.createBiquadFilter());
    lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = 2.2;
    var tg2 = gain(1.5);
    input.connect(hp); hp.connect(lp); lp.connect(tg2); tg2.connect(output);
  } else if (id === 'wah') {
    var bp = reg(ctx.createBiquadFilter());
    bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 3.5;
    lfo(0.4, 550, bp.frequency);
    var wg = gain(1.6);
    input.connect(bp); bp.connect(wg);
    dryWet(wg, 0.9);
    chain.nodes[chain.nodes.length - 2].gain.value = 0.3;
  }
}
window.HVSetFXPreset = function (id) {
  if (!FX_PRESETS.some(function (p) { return p.id === id; })) return fxPreset;
  fxPreset = id;
  try { localStorage.setItem('damplow.fx.v1', id); } catch (e) {}
  fxChains = fxChains.filter(function (c) { return c.ctx.state !== 'closed'; });
  fxChains.forEach(fxBuild);
  document.querySelectorAll('[data-fxpreset]').forEach(function (el) {
    el.classList.toggle('on', el.getAttribute('data-fxpreset') === id);
  });
  return fxPreset;
};
window.HVFXAudio = function (ctx) {
  var input = ctx.createGain(); input.gain.value = 1.0;
  var output = ctx.createGain(); output.gain.value = 1.0;
  var chain = { ctx: ctx, input: input, output: output, nodes: [], oscs: [] };
  fxChains.push(chain);
  fxBuild(chain);
  return { input: input, output: output };
};
/* v5.45 manner mode (Shoma 00:38): ON = playback session
   (sound even with the silent switch on), OFF = ambient
   (silent switch respected, other apps' music keeps playing).
   Saved on-device; applied at every audio start. */
window.HVMannerMode = function () {
  /* v6.93 (Shoma 10:24: "the whole app has no sound"):
     after the home-screen shortcut was deleted and
     re-added for the new icon, on-device settings were
     gone, this key was absent, and the session fell
     back to ambient -- muted by the silent switch, so
     BGM, theme, roar and alerts all vanished together.
     Absent now means ON (sound even with the silent
     switch on); an explicit saved '0' is still honoured. */
  try { return localStorage.getItem('damplow.mannerMode.v1') !== '0'; }
  catch (e) { return true; }
};
/* v6.93 (Shoma 10:28: tsunami warning and the Godzilla
   theme overlapped and BOTH vanished; "even when they
   overlap, neither must disappear"): the audio session
   is held by NAME. EEW, tsunami, broadcast, theme/roar
   and event video each hold their own name; the session
   stays 'playback' while ANY hold is active, so the
   first sound to end can no longer flip the session
   back to ambient (silent-switch mute) under the other,
   and a tap reapplying the session cannot either. */
window.__damplowAudioHolds = window.__damplowAudioHolds || {};
window.HVHoldAudioSession = function (name, on) {
  if (!name) return;
  if (on) window.__damplowAudioHolds[name] = true;
  else delete window.__damplowAudioHolds[name];
  window.HVApplyAudioSession();
};
window.HVApplyAudioSession = function () {
  if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return;
  try {
    if (navigator.audioSession) {
      var held = false;
      for (var k in window.__damplowAudioHolds)
        if (window.__damplowAudioHolds[k]) { held = true; break; }
      navigator.audioSession.type =
        (held || window.HVMannerMode()) ? 'playback' : 'ambient';
    }
  } catch (e) {}
};
window.HVSetMannerMode = function (on) {
  try { localStorage.setItem('damplow.mannerMode.v1', on ? '1' : '0'); } catch (e) {}
  window.HVApplyAudioSession();
/* v7.06 (Shoma 11:26-11:27: every sound audible on the
   friend's phone): a LINE call / screen share interrupts
   the page audio session, and nothing woke it when the
   interruption ended -- the context stayed interrupted
   and every sound (click, BGM, town) stayed silent.
   On the session coming back, reapply the type, resume
   the shared context, and let BGM heal itself. */
try{
  if(navigator.audioSession && navigator.audioSession.addEventListener){
    navigator.audioSession.addEventListener('statechange', function(){
      if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return;
      window.HVApplyAudioSession();
      if(navigator.audioSession.state==='interrupted') return;
      try{
        var ctx=window.__damplowBootAudioCtx;
        if(ctx && ctx.state!=='running' && ctx.state!=='closed'){
          var pr=ctx.resume(); if(pr&&pr.catch) pr.catch(function(){});
        }
      }catch(e){}
      try{ if(window.HVBGM && HVBGM.startGesture) HVBGM.startGesture(); }catch(e){}
      try{ if(window.gzRetryAudioAfterRelay) gzRetryAudioAfterRelay(); }catch(e){}
    });
  }
}catch(e){}
};
/* v7.463: do not claim the playback audio session at
   load -- opening the app stopped Apple Music. Every
   real audio start applies the session itself. */
window.HVEraContext = function () {
  /* v5.80: reuse the context created/resumed in the START tap.
     2026-12-17 (Shoma 15:42: no fin sound): a closed boot
     context was handed back forever, so every WebAudio
     effect (fin, footsteps) stayed silent while media
     elements kept playing. Replace it and update the
     shared pointer so all holders heal together. */
  var boot = window.__damplowBootAudioCtx;
  if (boot && boot.state !== 'closed') return boot;
  if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return null;
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx;
  try { ctx = new AC({ sampleRate: 22050 }); }
  catch (e) { ctx = new AC(); }
  window.__damplowBootAudioCtx = ctx;
  return ctx;
};
/* v5.82 (Shoma 12:54): Windows startup sound removed. */
window.HVSE = (function () {
  var ctx = null, master = null, buffers = {}, loading = false,
      loaded = false, counts = {}, lastAt = {}, vol = soundVol,
      loops = {}, longBuffers = {}, longLoading = {}, longHandles = [];
  function ensure() {
    if (!soundOn) return null;
    if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return null;
    if (!ctx) {
      window.HVApplyAudioSession();
      try { ctx = window.HVEraContext(); }
      catch (e) { return null; }
      master = ctx.createGain(); master.gain.value = vol;
      var era = window.HVEraAudio(ctx);
      master.connect(era.input); era.output.connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();
    if (!loaded && !loading) {
      loading = true;
      fetch('hv-se-b64.js?v=7509').then(function (r) { return r.text(); })
        .then(function (t) {
          (0, eval)(t);
          var sets = window.HV_SE_B64 || {};
          try { delete window.HV_SE_B64; } catch (e) { window.HV_SE_B64 = null; }
          /* v5.86 (stability first): decode one SE at a time
             and free each base64 as it is used. Parallel
             decode of the whole set + the retained global
             spiked memory on the first tap. */
          var jobs = [];
          Object.keys(sets).forEach(function (kind) {
            buffers[kind] = [];
            sets[kind].forEach(function (b64, i) {
              jobs.push([kind, i, b64]);
            });
          });
          sets = null;
          return jobs.reduce(function (chain, job) {
            return chain.then(function () {
              var b64 = job[2]; job[2] = null;
              var bin = atob(b64), arr = new Uint8Array(bin.length);
              b64 = null;
              for (var k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
              bin = null;
              return ctx.decodeAudioData(arr.buffer).then(function (buf) {
                buffers[job[0]][job[1]] = buf;
              }).catch(function () {});
            });
          }, Promise.resolve());
        }).then(function () { loaded = true; loading = false; })
        .catch(function () { loading = false; });
    }
    return ctx;
  }
  document.addEventListener('pointerdown', function () {
    /* v5.86: not on the title/START tap -- SE fetch+decode
       must not compete with the world load */
    if (window.__damplowBoot && !__damplowBoot.isDone()) return;
    ensure();
  }, true);
  return {
    play: function (kind, gain, minGapMs, cutoffHz, exact) {
      if (window.__hvWorldVisible === false) return false;
      if (!soundOn || vol <= 0) return false;
      var c = ensure(); if (!c || c.state !== 'running') return false;
      var list = (buffers[kind] || []).filter(Boolean);
      if (!list.length) return false;
      var now = performance.now();
      if (minGapMs && lastAt[kind] && now - lastAt[kind] < minGapMs) return false;
      lastAt[kind] = now;
      var bi = Math.floor(Math.random() * list.length);
      if (list.length > 1 && lastAt[kind + ':i'] === bi)
        bi = (bi + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
      lastAt[kind + ':i'] = bi;
      var buf = list[bi];
      var src = c.createBufferSource(); src.buffer = buf;
      /* v7.509: exact = real voice (laughGeneric); the rate
         wobble that keeps short SE from sounding stamped
         would bend a voice's pitch, so exact plays at 1.0
         with no gain wobble either. */
      src.playbackRate.value = exact ? 1
        : 0.94 + Math.random() * 0.12;
      var g = c.createGain();
      g.gain.value = Math.max(0, Math.min(1,
        (gain == null ? 0.6 : gain) *
        (exact ? 1 : 0.82 + Math.random() * 0.36)));
      src.connect(g);
      if (cutoffHz) {
        // v5.21: wall/distance muffle -- one lowpass per hit,
        // cutoff decided by the world (walls crossed, range)
        var lp = c.createBiquadFilter(); lp.type = 'lowpass';
        lp.frequency.value = cutoffHz; lp.Q.value = 0.5;
        g.connect(lp); lp.connect(master);
      } else g.connect(master);
      src.start();
      counts[kind] = (counts[kind] || 0) + 1;
      return true;
    },
    /* Long real recordings (the Damphouse piano): fetched and
       decoded only when first needed, played at exact pitch
       (play() deliberately wobbles rate/gain for short SE),
       with a stop/fade handle. The decoded buffer is cached;
       the base64 global is freed after decode. */
    playLong: function (url, globalName, gain) {
      var targetGain = Math.max(0, Math.min(1, gain == null ? 0.5 : gain));
      var handle = { error: null, started: null, _stopped: false,
        _src: null, _gain: null, _playing: false,
        setGain: function (v) {
          targetGain = Math.max(0, Math.min(1, +v || 0));
          if (handle._playing && handle._gain && ctx) {
            try { handle._gain.gain.setTargetAtTime(targetGain,
              ctx.currentTime, 0.35); } catch (e) {}
          }
        },
        stop: function (fadeSec) {
          if (handle._stopped) return;
          handle._stopped = true;
          var i = longHandles.indexOf(handle);
          if (i >= 0) longHandles.splice(i, 1);
          if (!handle._src || !ctx) return;
          var src = handle._src, g = handle._gain;
          handle._src = null; handle._playing = false;
          try {
            var fade = Math.max(0.05, fadeSec == null ? 0.4 : fadeSec);
            g.gain.cancelScheduledValues(ctx.currentTime);
            g.gain.setTargetAtTime(0, ctx.currentTime, fade / 3);
            src.stop(ctx.currentTime + fade + 0.15);
          } catch (e) { try { src.stop(); } catch (e2) {} }
        } };
      handle.started = Promise.resolve(false);
      if (window.__hvWorldVisible === false || !soundOn || vol <= 0) {
        handle.error = 'sound-off'; handle._stopped = true;
        return handle;
      }
      var c = ensure();
      if (!c || c.state !== 'running') {
        handle.error = 'audio-context'; handle._stopped = true;
        return handle;
      }
      longHandles.push(handle);
      function loadBuffer() {
        if (longBuffers[url]) return Promise.resolve(longBuffers[url]);
        if (longLoading[url]) return longLoading[url];
        longLoading[url] = fetch(url).then(function (r) {
          if (!r.ok) throw new Error('long audio ' + r.status);
          return r.text();
        }).then(function (t) {
          (0, eval)(t);
          var b64 = window[globalName];
          try { delete window[globalName]; }
          catch (e) { window[globalName] = null; }
          if (!b64) throw new Error('long audio payload missing');
          var bin = atob(b64), arr = new Uint8Array(bin.length);
          b64 = null;
          for (var k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
          bin = null;
          return c.decodeAudioData(arr.buffer);
        }).then(function (buf) {
          longBuffers[url] = buf;
          delete longLoading[url];
          return buf;
        }).catch(function (err) {
          delete longLoading[url];
          throw err;
        });
        return longLoading[url];
      }
      handle.started = loadBuffer().then(function (buf) {
        if (handle._stopped) return false;
        var src = c.createBufferSource(); src.buffer = buf;
        src.playbackRate.value = 1; /* exact pitch: music */
        var g = c.createGain(); g.gain.value = 0;
        src.connect(g); g.connect(master);
        handle._src = src; handle._gain = g; handle._playing = true;
        src.onended = function () {
          handle._playing = false; handle._src = null;
          var i = longHandles.indexOf(handle);
          if (i >= 0) longHandles.splice(i, 1);
        };
        src.start();
        g.gain.setTargetAtTime(targetGain, c.currentTime, 0.45);
        counts[globalName + ':long'] =
          (counts[globalName + ':long'] || 0) + 1;
        return true;
      }).catch(function (err) {
        handle.error = String((err && err.message) || err);
        handle._playing = false;
        var i = longHandles.indexOf(handle);
        if (i >= 0) longHandles.splice(i, 1);
        return false;
      });
      return handle;
    },
    setWorldVisible: function (vis) {
      if (!vis) {
        Object.keys(loops).forEach(function (kind) {
          if (loops[kind]) {
            var old = loops[kind]; loops[kind] = null;
            try { old.src.stop(); } catch (e) {}
          }
        });
        longHandles.slice().forEach(function (h) { h.stop(0.25); });
      }
    },
    setLoop: function (kind, on, gain) {
      if (window.__hvWorldVisible === false) on = false;
      // looping ambience (rain): real sample, fades with gain
      if (!on || !soundOn || vol <= 0) {
        if (loops[kind]) {
          try { loops[kind].gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4); } catch (e) {}
          var old = loops[kind]; loops[kind] = null;
          setTimeout(function () { try { old.src.stop(); } catch (e) {} }, 1600);
        }
        return false;
      }
      var c = ensure(); if (!c || c.state !== 'running') return false;
      var list = (buffers[kind] || []).filter(Boolean);
      if (!list.length) return false;
      if (!loops[kind]) {
        var src = c.createBufferSource();
        src.buffer = list[0]; src.loop = true;
        var g = c.createGain(); g.gain.value = 0;
        src.connect(g);
        /* v7.218 (Shoma 2026-12-18 05:07): a stray copy of
           play()'s cutoffHz block sat here, referencing a
           variable setLoop does not have. The first rain
           frame threw ReferenceError inside renderFrame,
           aborting it before scene.render(), and every
           following frame threw again -- weather other than
           clear froze the house. The loop gain goes straight
           to master, and starting a loop must never throw
           into the render frame again. */
        try {
          g.connect(master);
          src.start();
        } catch (e) { return false; }
        loops[kind] = { src: src, gain: g };
        counts[kind + ':loop'] = (counts[kind + ':loop'] || 0) + 1;
      }
      try {
        loops[kind].gain.gain.setTargetAtTime(
          Math.max(0, Math.min(0.6, gain == null ? 0.15 : gain)),
          c.currentTime, 0.6);
      } catch (e) { return false; }
      return true;
    },
    setVolume: function (v) {
      vol = Math.max(0, Math.min(1, +v || 0));
      if (master) master.gain.value = vol;
    },
    getState: function () {
      return { loaded: loaded, loading: loading, vol: vol, on: soundOn,
        ctxState: ctx ? ctx.state : null, counts: counts,
        loops: Object.keys(loops).filter(function (k) { return loops[k]; }),
        longPlaying: longHandles.filter(function (h) {
          return h._playing; }).length,
        longErrors: longHandles.map(function (h) { return h.error; })
          .filter(Boolean),
        kinds: Object.keys(buffers).map(function (k) {
          return k + ':' + buffers[k].filter(Boolean).length; }) };
    }
  };
})();

function openEntryDateEdit(){
  const e=entryById(currentEntryId); if(!e) return;
  const d=editing ? ($('editdate').value||e.date) : e.date;
  const t=editing ? ($('edittime').value||'') : (e.time||'');
  openSheet('<h3>日付と時刻</h3>'
    +'<div class="editmeta"><label>日付<input type="date" id="sheetdate" value="'+escA(d)+'"></label>'
    +'<label>時刻<input type="time" id="sheettime" value="'+escA(t)+'"></label></div>'
    +'<button class="sheetbtn primary" onclick="applyEntryDateEdit()">変更する</button>'
    +'<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function applyEntryDateEdit(){
  const e=entryById(currentEntryId); if(!e){ closeSheet(); return; }
  const nd=$('sheetdate').value || e.date;
  const nt=$('sheettime').value || null;
  closeSheet();
  if(editing){ $('editdate').value=nd; $('edittime').value=nt||''; renderEntry(); return; }
  if(nd!==e.date || nt!==e.time){ e.date=nd; e.time=nt; e.updatedAt=Date.now(); saveDB(); scheduleSync(); }
  renderEntry();
}
function saveEdit(){
  const e=entryById(currentEntryId); if(!e || !editing) { editing=false; return; }
  const nt=$('editarea').value;
  const nd=$('editdate').value || e.date;
  const ntm=$('edittime').value || null;
  if(nt!==e.text || nd!==e.date || ntm!==e.time){
    e.text=nt; e.date=nd; e.time=ntm; e.updatedAt=Date.now();
    flashEntryId=e.id;
    saveDB(); scheduleSync(); playSound('save');
  }
  editing=false;
}
function openEntryMenu(){
  const e=entryById(currentEntryId); if(!e) return;
  openSheet('<h3>この日記</h3>'+
    '<button class="sheetbtn" id="m-copy">コピー</button>'+
    '<button class="sheetbtn" id="m-share">テキスト送信</button>'+
    '<button class="sheetbtn danger" id="m-del">削除</button>'+
    '<button class="sheetbtn" id="m-cancel">キャンセル</button>');
  $('m-copy').onclick=async ()=>{ closeSheet(); await copyText(e.text||''); sheetInfo('コピー', '本文をコピーしました。'); };
  $('m-share').onclick=async ()=>{
    closeSheet();
    const text=e.text||'';
    if(navigator.share){ try{ await navigator.share({ text: text }); }catch(err){} }
    else { await copyText(text); sheetInfo('送信', '共有シートが使えないため、本文をコピーしました。'); }
  };
  $('m-del').onclick=async ()=>{
    closeSheet();
    const ok=await sheetConfirm('削除', 'この日記を削除しますか？', '削除する', true);
    if(ok){
      if(editing){ editing=false; }
      e.deleted=true; e.updatedAt=Date.now(); saveDB(); scheduleSync(); playSound('trash');
      currentEntryId=null; showView(prevView==='entry'?'list':prevView);
    }
  };
  $('m-cancel').onclick=closeSheet;
}
async function copyText(t){
  try{ await navigator.clipboard.writeText(t); return true; }catch(e){
    const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand('copy'); }catch(err){} ta.remove(); return true;
  }
}

/* ---------- entry photos ---------- */
const drivePhotoCache = {}; /* fileId -> objectURL */
function renderEntryPhotos(){
  const e=entryById(currentEntryId); if(!e){ $('entryphotos').innerHTML=''; return; }
  const local=LocalPhotos[e.id]||[];
  const driveIds=e.photoFileIds||[];
  const inline=(e.photosInline||[]);
  const showInline=!local.length && inline.length>0;
  let html='';
  if(local.length || driveIds.length || showInline){
    html+='<div class="photogrid">';
    local.forEach((url,i)=>{ html+='<div class="phototile"><img src="'+url+'" alt="写真">'+(editing?'<button class="del" onclick="removeLocalPhoto('+i+')">×</button>':'')+'</div>'; });
    if(showInline){ inline.forEach((url,i)=>{ html+='<div class="phototile"><img src="'+url+'" alt="写真">'+(editing?'<button class="del" onclick="removeInlinePhoto('+i+')">×</button>':'')+'</div>'; }); }
    driveIds.forEach((fid)=>{ html+='<div class="phototile" id="ph-'+escA(fid)+'"><div class="loading">読み込み中…</div>'+(editing?'<button class="del" onclick="removeDrivePhoto(\''+escA(fid)+'\')">×</button>':'')+'</div>'; });
    html+='</div>';
  }
  html+='<div class="addphotorow"><button class="addphoto" onclick="document.getElementById(\'photofile\').click()">＋ 写真を追加</button>'
    +(editing?'<button id="entrydonebtn" onclick="toggleEdit()" aria-label="完了">✓</button>':'')+'</div>';
  if(!isDriveConnected()){
  }
  $('entryphotos').innerHTML=html;
  driveIds.forEach((fid)=>{ loadDrivePhoto(fid); });
}
async function loadDrivePhoto(fid){
  const box=$('ph-'+CSS.escape(fid)); if(!box) return;
  if(drivePhotoCache[fid]){ box.innerHTML='<img src="'+drivePhotoCache[fid]+'" alt="写真">'+(editing?'<button class="del" onclick="removeDrivePhoto(\''+escA(fid)+'\')">×</button>':''); return; }
  const tok=getValidToken();
  if(!tok){ box.innerHTML='<div class="loading">写真用の Google 接続がないため表示できません</div>'; return; }
  try{
    const res=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(fid)+'?alt=media', { headers:{ Authorization:'Bearer '+tok } });
    if(!res.ok) throw new Error('HTTP '+res.status);
    const blob=await res.blob();
    const url=URL.createObjectURL(blob); drivePhotoCache[fid]=url;
    const b2=$('ph-'+CSS.escape(fid));
    if(b2) b2.innerHTML='<img src="'+url+'" alt="写真">'+(editing?'<button class="del" onclick="removeDrivePhoto(\''+escA(fid)+'\')">×</button>':'');
  }catch(err){
    if(box) box.innerHTML='<div class="loading">写真を読み込めませんでした</div>';
  }
}
function removeLocalPhoto(i){
  const e=entryById(currentEntryId); if(!e) return;
  const arr=LocalPhotos[e.id]||[];
  const hadInline=(e.photosInline||[]).length===arr.length;
  arr.splice(i,1);
  if(hadInline) e.photosInline.splice(i,1);
  if(arr.length) LocalPhotos[e.id]=arr; else delete LocalPhotos[e.id];
  saveLocalPhotos(); e.updatedAt=Date.now(); saveDB(); renderEntryPhotos(); scheduleSync();
}
function removeInlinePhoto(i){
  const e=entryById(currentEntryId); if(!e) return;
  (e.photosInline||[]).splice(i,1);
  e.updatedAt=Date.now(); saveDB(); renderEntryPhotos(); scheduleSync();
}
function removeDrivePhoto(fid){
  const e=entryById(currentEntryId); if(!e) return;
  e.photoFileIds=(e.photoFileIds||[]).filter(x=>x!==fid);
  e.updatedAt=Date.now(); saveDB(); renderEntryPhotos(); scheduleSync();
}
/* v2.35: 写真は端末内コピーに加えて、縮小コピーを diary.json の photosInline に
   埋め込んでいつもの中継同期で Drive に届ける（写真用トークンが無くても届く）。 */
function downscaleDataUrl(dataUrl, maxDim, quality){
  return new Promise((resolve)=>{
    const img=new Image();
    img.onload=()=>{ try{
      let w=img.naturalWidth, h=img.naturalHeight;
      const scale=Math.min(1, maxDim/Math.max(w,h));
      if(scale>=1){ resolve(dataUrl); return; }
      w=Math.max(1,Math.round(w*scale)); h=Math.max(1,Math.round(h*scale));
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
      cv.getContext('2d').drawImage(img,0,0,w,h);
      resolve(cv.toDataURL('image/jpeg', quality));
    }catch(err){ resolve(dataUrl); } };
    img.onerror=()=>resolve(dataUrl);
    img.src=dataUrl;
  });
}
async function makeInlineCopy(dataUrl){
  let out=await downscaleDataUrl(dataUrl, 1280, 0.78);
  if(out.length>900000) out=await downscaleDataUrl(dataUrl, 1000, 0.68);
  return out;
}
async function ensureInlinePhotos(e){
  if(!e) return false;
  const local=LocalPhotos[e.id]||[];
  if(!Array.isArray(e.photosInline)) e.photosInline=[];
  if(e.photosInline.length>=local.length) return false;
  for(let i=e.photosInline.length;i<local.length;i++){
    e.photosInline.push(await makeInlineCopy(local[i]));
  }
  e.updatedAt=Date.now(); saveDB();
  return true;
}
async function migrateInlinePhotos(){
  for(const e of DB.entries){ if(!e.deleted && (LocalPhotos[e.id]||[]).length) await ensureInlinePhotos(e); }
}
function onPhotoFile(input){
  const file=input.files && input.files[0]; input.value='';
  const e=entryById(currentEntryId); if(!file || !e) return;
  processPhotoFile(file).then(async (dataUrl)=>{
    if(!LocalPhotos[e.id]) LocalPhotos[e.id]=[];
    LocalPhotos[e.id].push(dataUrl); saveLocalPhotos();
    await ensureInlinePhotos(e);
    e.updatedAt=Date.now(); saveDB(); renderEntryPhotos(); scheduleSync();
  }).catch(()=>{ sheetInfo('写真', '写真を読み込めませんでした。'); });
}
function processPhotoFile(file){
  return new Promise((resolve, reject)=>{
    const url=URL.createObjectURL(file);
    const img=new Image();
    img.onload=()=>{
      try{
        const max=1600; let w=img.naturalWidth, h=img.naturalHeight;
        const scale=Math.min(1, max/Math.max(w,h)); w=Math.round(w*scale); h=Math.round(h*scale);
        const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
        cv.getContext('2d').drawImage(img,0,0,w,h);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/jpeg', 0.82));
      }catch(err){ reject(err); }
    };
    img.onerror=()=>{ URL.revokeObjectURL(url); reject(new Error('image load failed')); };
    img.src=url;
  });
}

