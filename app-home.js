/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= home（生活ハブの玄関, v2.56） =================
   世界観は試作 Space「生活アプリ ホーム試作」の移植。天気・歩数など
   実データ源のない項目は置かない（モックで誤魔化さない）。
   表示する数字は全て実状態：共テまでの日数（東京時間で計算）、
   今日の日記の有無、Todo の期限と件数、メモ件数、今月の記入日数。
   v2.57：色味を図鑑 wood-wenge の茶色と金へ（CSS 側コメント参照）、
   ひとことの音声読み上げ（Web Speech API）を追加。 */
function hvPad(n){ return (n<10?'0':'')+n; }
function hvExamDays(){
  const parts=new Intl.DateTimeFormat('en-CA',{ timeZone:'Asia/Tokyo', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
  let y=0, mo=0, da=0;
  parts.forEach(p=>{ if(p.type==='year') y=+p.value; if(p.type==='month') mo=+p.value; if(p.type==='day') da=+p.value; });
  return Math.round((Date.UTC(2027,0,16)-Date.UTC(y,mo-1,da))/86400000);
}
function hvTick(){
  const now=new Date();
  const h=now.getHours(), m=now.getMinutes();
  const ampm=h<12?'AM':'PM'; let h12=h%12; if(h12===0) h12=12;
  const dateStr=(now.getMonth()+1)+'月'+now.getDate()+'日';
  const dow=DOW[now.getDay()];
  const dl=$('hvDateLine'); if(dl) dl.textContent=dateStr+'（'+dow+'）　'+h12+':'+hvPad(m)+' '+ampm;
  const ap=$('hvAmpm'); if(ap) ap.textContent=ampm;
  const ck=$('hvClock'); if(ck) ck.textContent=h12+':'+hvPad(m);
  const cd=$('hvClockDate'); if(cd) cd.textContent=dateStr;
  const cw=$('hvClockDow'); if(cw) cw.textContent=dow;
}
function hvDueLabel(due){
  if(due===todayStr()) return '今日';
  const now=new Date(); const tom=new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
  const ts=tom.getFullYear()+'-'+hvPad(tom.getMonth()+1)+'-'+hvPad(tom.getDate());
  if(due===ts) return '明日';
  const d=new Date(due+'T00:00:00');
  return (d.getMonth()+1)+'月'+d.getDate()+'日';
}
function hvDueTodos(){
  if(!TodoDB || !TodoDB.todos) return [];
  return TodoDB.todos.filter(x=>!x.done && x.due).sort((a,b)=> a.due<b.due ? -1 : (a.due>b.due ? 1 : 0));
}
let hvLineIdx=0, hvLines=[];
function hvBuildLines(wrote, days){
  const lines=[];
  if(!damplowPersonalVisible()){
    lines.push('部屋はいつも通りだよ。何かあったら声をかけて。');
    lines.push('キャンバスの絵、少し乾いたみたい。続きは明日の朝の光で見よう。');
    hvLines=lines;
    if(hvLineIdx>=hvLines.length) hvLineIdx=0;
    const el0=$('hvHitokoto'); if(el0) el0.innerHTML=hvLines[hvLineIdx];
    return;
  }
  lines.push('今日は<span class="hv-key">「調査書の郵送」</span>があるよ。出したら共テの受験票も取っておこうね。忘れずにね。');
  lines.push(wrote ? '今日の日記、もう書いてあるね。あとは明日の自分に任せよう。' : '今日の日記はまだ白いまま。寝る前に3行でいいよ。');
  lines.push('共テまであと'+days+'日。焦らなくていい。今日やることは、もう決まってる。');
  const due=hvDueTodos();
  if(due.length) lines.push('Todoに<span class="hv-key">「'+esc(due[0].title)+'」</span>が残ってるよ。'+hvDueLabel(due[0].due)+'までだね。');
  lines.push('キャンバスの絵、少し乾いたみたい。続きは明日の朝の光で見よう。');
  lines.push('部屋はいつも通りだよ。何かあったら声をかけて。');
  hvLines=lines;
  if(hvLineIdx>=hvLines.length) hvLineIdx=0;
  const el=$('hvHitokoto'); if(el) el.innerHTML=hvLines[hvLineIdx];
}
function hvNextLine(){
  if(!hvLines.length) return;
  hvLineIdx=(hvLineIdx+1)%hvLines.length;
  const hk=$('hvHitokoto'); if(hk) hk.innerHTML=hvLines[hvLineIdx]; /* v5.08: element was removed from the card; tap threw */
  hvSpeak(false); /* v2.57: 切替後の新しいひとことを読み上げる（中で前の発話を cancel する） */
}
function hvRenderPlan(){
  const box=$('hvPlan'), ul=$('hvPlanList'); if(!box || !ul) return;
  if(!damplowPersonalVisible()){ box.style.display='none'; ul.innerHTML=''; return; }
  const us=hvDueTodos().slice(0,5);
  if(!us.length){ box.style.display='none'; return; }
  ul.innerHTML=us.map(x=>'<li><span class="hv-when">'+esc(hvDueLabel(x.due))+'</span>'+esc(x.title)+'</li>').join('');
  box.style.display='';
}
let hvToastTimer=null;
function hvToastMsg(msg){
  const t=$('hvToast'); if(!t) return;
  t.textContent=msg;
  t.classList.add('show');
  if(hvToastTimer) clearTimeout(hvToastTimer);
  hvToastTimer=setTimeout(()=>{ t.classList.remove('show'); }, 2600);
}
/* ---- 音声読み上げ（v2.57）: Web Speech API（speechSynthesis）。
   音声ファイルは持たない。ひとことは実状態で動的に変わるため、その時点で
   画面に出ている文をそのまま読む。声質・声の種類は端末依存で、アプリ側から
   口調は指定できない（ja-JP の音声を優先選択し、rate/pitch だけ渡す）。
   iOS はユーザー操作起点でないと発話できないので自動再生はしない：
   発話は「よむ」ボタンか Voyager タップ（＝ひとこと切替）の流れでのみ行う。 */
let hvSpeakSeq=0;
function hvSetSpeaking(on){
  const b=$('hvSpeakBtn'); if(b) b.classList.toggle('on', !!on);
}
function hvSpeak(fromBtn){
  const ss=window.speechSynthesis;
  if(!ss || typeof SpeechSynthesisUtterance==='undefined'){
    if(fromBtn) hvToastMsg('この端末では読み上げが使えないみたい');
    return;
  }
  const el=$('hvHitokoto'); if(!el) return;
  const text=el.textContent.replace(/\s+/g,' ').trim();
  if(!text) return;
  const seq=++hvSpeakSeq;
  if(ss.speaking || ss.pending) ss.cancel(); /* 前の発話は必ず止めてから話す */
  const u=new SpeechSynthesisUtterance(text);
  u.lang='ja-JP'; u.rate=0.98; u.pitch=1.0;
  try{
    const vs=ss.getVoices ? ss.getVoices() : [];
    const jv=vs.find(v=>/^ja[-_]JP$/i.test(v.lang)) || vs.find(v=>/^ja/i.test(v.lang));
    if(jv) u.voice=jv;
  }catch(e){}
  u.onend=()=>{ if(seq===hvSpeakSeq) hvSetSpeaking(false); };
  u.onerror=()=>{ if(seq===hvSpeakSeq) hvSetSpeaking(false); };
  hvSetSpeaking(true);
  ss.speak(u);
}
function renderHome(){
  hvTick();
  if(!damplowPersonalVisible()){
    const d0=$('hvDays'); if(d0) d0.textContent='';
    const t0=$('hvTodayDiary'); if(t0) t0.textContent='';
    hvBuildLines(false, 0);
    hvRenderPlan();
    return;
  }
  const days=hvExamDays();
  const el=$('hvDays'); if(el) el.textContent=(days>=0 ? days : 0);
  const wrote=visibleEntries().some(e=>e.date===todayStr());
  const td=$('hvTodayDiary');
  if(td) td.innerHTML=wrote ? '書いた' : 'まだ';
  hvBuildLines(wrote, days);
  hvRenderPlan();
}

/* hvInit はホーム側に置く (v7.33, BUG-025 と同型の取り残し)。
   以前は遅延読み込みの app-notifications.js 末尾にあり、通知ベルを
   開くまで部屋タップと20秒ごとの hvTick が登録されなかった。 */
(function hvInit(){
  const room=$('hvRoomTap');
  if(room){
    room.addEventListener('click', hvNextLine);
    room.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); hvNextLine(); } });
    const pos=$('hvPos');
    if(pos) pos.addEventListener('animationend', ()=>{ pos.classList.remove('react'); });
  }
  setInterval(()=>{ if(currentView==='home') hvTick(); }, 20000);
})();

/* ===== 天候シミュレーション (v7.212, 翔万 2026-12-18 04:54;
   3x4アイコン選択 v7.214, 同04:59; 小さいアイコンだけの盤面を
   左のボタン群の右に出す形 v7.217, 同05:06) =====
   house と city の両方に天候変更ボタンを置き、どちらで変えても
   もう一方も同じ天候になる。状態は localStorage
   damplow.weatherMode.v1 の1か所だけに持ち、変更は
   damplow-weather-mode イベントで両画面へ知らせる。
   実天候に戻せば通常の取得値（Open-Meteo）に戻る。 */
(function () {
  if (window.damplowWeatherSim) return;
  var KEY = 'damplow.weatherMode.v1';
  var MODES = [
    { id: 'real', label: '実天候', short: '実', icon: 'real', code: null,
      cover: null, humidity: null, temperature: null, color: '#9db8c8' },
    { id: 'clear', label: '晴れ', short: '晴れ', icon: 'sun', code: 0,
      cover: 5, humidity: 45, temperature: 18, color: '#f2c14e' },
    { id: 'cloudy', label: '曇り', short: '曇り', icon: 'cloud', code: 3,
      cover: 90, humidity: 60, temperature: 14, color: '#9aa3ab' },
    { id: 'rain', label: '雨', short: '雨', icon: 'rain', code: 63,
      cover: 100, humidity: 90, temperature: 12, color: '#4a6b8a' },
    { id: 'heavy-rain', label: '豪雨', short: '豪雨', icon: 'heavy', code: 65,
      cover: 100, humidity: 98, temperature: 12, color: '#2e4a66' },
    { id: 'thunder', label: '雷雨', short: '雷雨', icon: 'thunder', code: 95,
      cover: 100, humidity: 95, temperature: 16, color: '#5a4a7a' },
    { id: 'snow', label: '雪', short: '雪', icon: 'snow', code: 73,
      cover: 95, humidity: 85, temperature: 1, color: '#eef2f5' },
    { id: 'fog', label: '霧', short: '霧', icon: 'fog', code: 45,
      cover: 100, humidity: 98, temperature: 10, color: '#c8ccd0' },
    { id: 'hail', label: '雹', short: '雹', icon: 'hail', code: 96,
      cover: 100, humidity: 90, temperature: 8, color: '#b8d4e2' },
    { id: 'frog-rain', label: 'カエル雨', short: 'カエル', icon: 'frog', code: 63,
      cover: 100, humidity: 95, temperature: 15, color: '#5a8a4a' },
    { id: 'fish-rain', label: '魚の雨', short: '魚', icon: 'fish', code: 63,
      cover: 100, humidity: 95, temperature: 15, color: '#4a7a9a' },
    { id: 'tornado', label: '竜巻', short: '竜巻', icon: 'tornado', code: 95,
      cover: 100, humidity: 85, temperature: 17, color: '#6a6a72' }
  ];
  var ICONS = {
    real: '<circle cx="24" cy="24" r="15"/><path d="M31 17 L27 27 L17 31 L21 21 Z" fill="currentColor" stroke="none"/><circle cx="24" cy="24" r="2" fill="currentColor" stroke="none"/>',
    sun: '<circle cx="24" cy="24" r="8" fill="currentColor" stroke="none"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
    cloud: '<path d="M14 36h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/>',
    rain: '<path d="M14 29h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/><path d="M16 34l-3 8M25 34l-3 8M34 34l-3 8"/>',
    heavy: '<path d="M14 27h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/><path d="M13 31l-4 11M20 31l-4 11M27 31l-4 11M34 31l-4 11M41 31l-4 11"/>',
    thunder: '<path d="M14 28h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/><path d="M27 27 L19 39h6l-3 7 10-13h-7l4-6Z" fill="#f2c14e" stroke="none"/>',
    snow: '<path d="M14 28h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/><path d="M16 34v8M12 36l8 4M20 36l-8 4M32 34v8M28 36l8 4M36 36l-8 4"/>',
    fog: '<path d="M10 16h28M6 24h36M10 32h28M14 40h20"/>',
    hail: '<path d="M14 28h22a8 8 0 0 0 1-16 13 13 0 0 0-25 3 7 7 0 0 0 2 13Z" fill="currentColor" stroke="none"/><circle cx="16" cy="36" r="3" fill="currentColor" stroke="none"/><circle cx="25" cy="41" r="3" fill="currentColor" stroke="none"/><circle cx="34" cy="36" r="3" fill="currentColor" stroke="none"/>',
    frog: '<circle cx="15" cy="15" r="6"/><circle cx="33" cy="15" r="6"/><circle cx="15" cy="15" r="2" fill="currentColor" stroke="none"/><circle cx="33" cy="15" r="2" fill="currentColor" stroke="none"/><path d="M8 30a16 12 0 0 0 32 0 16 12 0 0 0-32 0Z"/><path d="M17 31q7 5 14 0"/>',
    fish: '<path d="M5 24q11-12 24-8l12-7-3 15 3 15-12-7Q16 36 5 24Z" fill="currentColor" stroke="none"/><circle cx="15" cy="21" r="2" fill="#c0c0c0" stroke="none"/>',
    tornado: '<path d="M7 8h34M11 16h27M15 24h20M19 32h13M22 40h7M24 40q-2 4 2 5"/>'
  };
  function iconSvg(m) {
    return '<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true" ' +
      'fill="none" stroke="currentColor" stroke-width="3" ' +
      'stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[m.icon] || ICONS.cloud) + '</svg>';
  }
  function modeById(id) {
    for (var i = 0; i < MODES.length; i++)
      if (MODES[i].id === id) return MODES[i];
    return MODES[0];
  }
  function getMode() {
    try { return modeById(localStorage.getItem(KEY) || 'real'); }
    catch (e) { return MODES[0]; }
  }
  var appliedWorld = null, appliedId = null;
  function applyHouse() {
    var m = getMode();
    var world = window.HVWorld;
    if (!world || !world.setWeatherOverride) return false;
    if (appliedWorld === world && appliedId === m.id) return true;
    try {
      world.setWeatherOverride(m.id === 'real' ? null : {
        weatherCode: m.code, cloudCover: m.cover,
        humidity: m.humidity, temperature: m.temperature });
    } catch (e) { return false; }
    appliedWorld = world; appliedId = m.id;
    return true;
  }
  function syncButton() {
    var b = document.getElementById('damplowWeatherBtn');
    if (!b) return;
    var m = getMode();
    b.innerHTML = '天候<br><b>' + m.short + '</b>';
    var label = '天候を選ぶ：現在 ' + m.label + '（houseとcity共通）';
    b.setAttribute('aria-label', label);
    b.title = label;
    b.setAttribute('aria-pressed', m.id !== 'real' ? 'true' : 'false');
    b.classList.toggle('on', m.id !== 'real');
    b.setAttribute('aria-haspopup', 'dialog');
    var cb = document.getElementById('scWeatherBtn');
    if (cb) cb.setAttribute('aria-haspopup', 'dialog');
  }

  var pickerEl = null;
  function closePicker() {
    if (pickerEl && pickerEl.parentNode)
      pickerEl.parentNode.removeChild(pickerEl);
    pickerEl = null;
  }
  function syncPicker() {
    if (!pickerEl) return;
    var cur = getMode().id;
    var btns = pickerEl.querySelectorAll('.damplow-weather-choice');
    Array.prototype.forEach.call(btns, function (b) {
      var on = b.getAttribute('data-weather-id') === cur;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.style.background = on ? '#000080' : '#c0c0c0';
      b.style.color = on ? '#fff' : '#111';
      b.style.boxShadow = on
        ? 'inset 2px 2px 0 #000040,inset -2px -2px 0 #8080c0'
        : 'inset 2px 2px 0 #fff,inset -2px -2px 0 #606060';
    });
  }
  /* v7.217 (翔万 2026-12-18 05:06): 選択は大きく中央に出さず、
     左のボタン群の右ら辺に、小さいアイコンだけの盤面で出す。
     名前（雷雨など）は見せない。aria-label/title には残す。 */
  function pickerPos(anchor) {
    var W = 136, H = 180, left = 90, top = 160;
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 844;
    var cluster = null, n = anchor;
    while (n) {
      if (n.id === 'hvToolbar' || n.id === 'scTools' ||
          n.id === 'hvCamBar') { cluster = n; break; }
      n = n.parentNode;
    }
    var cr = cluster && cluster.getBoundingClientRect
      ? cluster.getBoundingClientRect() : null;
    var ar = anchor && anchor.getBoundingClientRect
      ? anchor.getBoundingClientRect() : null;
    if (cr && cr.right) left = Math.round(cr.right) + 6;
    else if (ar && ar.right) left = Math.round(ar.right) + 6;
    if (ar) top = Math.round(ar.top + (ar.height || 0) / 2 - H / 2);
    left = Math.max(4, Math.min(left, vw - W - 4));
    top = Math.max(8, Math.min(top, vh - H - 8));
    return { left: left, top: top };
  }
  function openPicker(anchor) {
    if (pickerEl) { closePicker(); return null; }
    var pos = pickerPos(anchor);
    var overlay = document.createElement('div');
    overlay.id = 'damplowWeatherPicker';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', '天候を選ぶ');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9000;' +
      'background:transparent;box-sizing:border-box;' +
      '-webkit-touch-callout:none;user-select:none';
    var panel = document.createElement('div');
    panel.className = 'damplow-weather-panel';
    panel.style.cssText = 'position:fixed;left:' + pos.left + 'px;' +
      'top:' + pos.top + 'px;width:136px;height:180px;' +
      'background:#c0c0c0;color:#111;padding:4px;box-sizing:border-box;' +
      'box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 #404040,' +
      '4px 4px 0 rgba(0,0,0,.35)';
    var grid = document.createElement('div');
    grid.className = 'damplow-weather-grid';
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);' +
      'grid-template-rows:repeat(4,1fr);gap:4px';
    MODES.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'damplow-weather-choice';
      b.setAttribute('data-weather-id', m.id);
      b.setAttribute('aria-label', m.label);
      b.title = m.id === 'frog-rain'
        ? 'カエル雨（ファフロツキーズ現象）' : m.label;
      b.innerHTML = '<span style="color:' + m.color + ';display:block;' +
        'line-height:0">' + iconSvg(m) + '</span>';
      b.style.cssText = 'width:40px;height:40px;padding:4px;border:0;' +
        'display:flex;align-items:center;justify-content:center;' +
        'font:inherit;cursor:pointer;-webkit-touch-callout:none;' +
        'user-select:none;touch-action:manipulation';
      b.addEventListener('click', function () {
        var chosen = setMode(m.id);
        closePicker();
        if (typeof hvToastMsg === 'function')
          hvToastMsg('天候：' + chosen.label + '（houseとcity共通）');
      });
      grid.appendChild(b);
    });
    panel.appendChild(grid);
    overlay.appendChild(panel);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closePicker();
    });
    document.body.appendChild(overlay);
    pickerEl = overlay;
    syncPicker();
    return overlay;
  }
  function setMode(id) {
    var m = modeById(id);
    try { localStorage.setItem(KEY, m.id); } catch (e) {}
    applyHouse(); syncButton(); syncPicker();
    try {
      window.dispatchEvent(new CustomEvent('damplow-weather-mode',
        { detail: { id: m.id, label: m.label } }));
    } catch (e) {}
    return m;
  }
  function cycleMode() {
    var cur = getMode(), idx = 0;
    for (var i = 0; i < MODES.length; i++)
      if (MODES[i].id === cur.id) idx = i;
    return setMode(MODES[(idx + 1) % MODES.length].id);
  }
  function addButton() {
    var bar = document.getElementById('hvCamBar');
    if (!bar || document.getElementById('damplowWeatherBtn')) {
      syncButton(); return;
    }
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'damplowWeatherBtn';
    b.className = 'hv-kenney-btn win95-btn';
    b.style.cssText = 'font-size:11px;line-height:1.15;min-height:36px;' +
      'padding:2px;-webkit-touch-callout:none;user-select:none';
    b.addEventListener('click', function () { openPicker(b); });
    bar.appendChild(b);
    syncButton();
  }
  window.damplowWeatherSim = {
    modes: MODES, get: getMode, set: setMode, cycle: cycleMode,
    applyHouse: applyHouse, syncButton: syncButton, key: KEY,
    openPicker: openPicker, closePicker: closePicker
  };
  /* city button opens the same 3x4 picker. Capture here so the
     old city-side cycle handler does not also fire; selection
     still reaches city through damplow-weather-mode. */
  if (document.addEventListener) {
    document.addEventListener('click', function (e) {
      var t = e.target;
      var btn = t && t.closest ? t.closest('#scWeatherBtn') : null;
      if (!btn) return;
      e.preventDefault(); e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      openPicker(btn);
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePicker();
    });
  }
  addButton(); applyHouse();
  /* world bundle may load after this file / toolbar may rebuild */
  setInterval(function () { addButton(); applyHouse(); }, 1500);
  window.addEventListener('damplow-weather-mode', function () {
    applyHouse(); syncButton();
  });
  window.addEventListener('storage', function (e) {
    if (e && e.key === KEY) { applyHouse(); syncButton(); }
  });
})();

/* ===== フォトモード＋心の声 (v7.207, とびたさんのフィードバック
   2026-12-18 02:50 / 03:00、翔万「フィードバック全部採用」) =====
   フォトモード: その瞬間の Damphouse を静止画で止め、その写真
   の中だけカラーグレーディング（色温度・コントラスト・ホワイト・
   ブラック・明瞭度・彩度・シャドウ/ミドルトーン/ハイライトの色）
   を調整して保存できる。通常画面の雰囲気は一切変えない。
   心の声: キャラをタップすると、その人の今の状態（欲求・感情・
   活動・喧嘩・部屋・時刻）から作った心の声が吹き出しで出て、
   数秒ごとに今の状態に合わせて変わる。
   どちらもシェル側（このファイル）で完結する。hv-world.js の束は
   容量上限で push できず、束に入れると公開版に届かないため。 */
(function () {
  if (window.__damplowPhotoMind) return;
  window.__damplowPhotoMind = 1;
  var wrap = document.getElementById('hvRoomTap');
  if (!wrap) return;

  function pmEl(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var pmStyle = pmEl('style');
  /* iPhone 写真アプリの編集画面の形 (翔万 2026-12-18 04:49):
     黒地に写真を大きく、上に閉じる/保存、下は選んだ1項目だけの
     大きなスライダー＋横スクロールの丸アイコン列。12項目を
     2列に詰めると右が切れて窮屈だったので、その形は廃止。 */
  pmStyle.textContent =
    '.pmind-photo{position:absolute;inset:0;z-index:40;background:#000;' +
    'color:#fff;display:flex;flex-direction:column;overflow:hidden;' +
    'font-family:-apple-system,"Hiragino Sans",sans-serif}' +
    '.pmind-photo *{box-sizing:border-box;-webkit-touch-callout:none}' +
    '.pmind-top{flex:0 0 auto;display:flex;align-items:center;' +
    'justify-content:space-between;padding:10px 16px 6px}' +
    '.pmind-top button{background:none;border:0;color:#fff;font-size:16px;' +
    'padding:8px 4px;min-width:64px;user-select:none}' +
    '.pmind-top .pmind-save{color:#ffd60a;font-weight:700;text-align:right}' +
    '.pmind-top .pmind-cancel{text-align:left}' +
    '.pmind-top .pmind-title{font-size:15px;font-weight:600;color:#e5e5ea}' +
    '.pmind-top .pmind-frame{min-width:0;border:1.5px solid #48484a;' +
    'border-radius:999px;padding:5px 12px;font-size:14px;color:#e5e5ea}' +
    '.pmind-stage{flex:1 1 auto;min-height:0;position:relative;' +
    'display:flex;align-items:center;justify-content:center;background:#000}' +
    '.pmind-photo canvas.pmind-shot{width:100%;height:100%;' +
    'object-fit:contain;image-rendering:pixelated;display:block}' +
    '.pmind-hint{position:absolute;left:50%;bottom:8px;' +
    'transform:translateX(-50%);font-size:11px;color:rgba(255,255,255,.75);' +
    'background:rgba(0,0,0,.45);border-radius:999px;padding:3px 10px;' +
    'pointer-events:none;white-space:nowrap}' +
    '.pmind-panel{flex:0 0 auto;background:#1c1c1e;' +
    'padding:10px 0 calc(8px + env(safe-area-inset-bottom));' +
    'border-top:1px solid #2c2c2e}' +
    '.pmind-head{display:flex;align-items:baseline;gap:10px;' +
    'padding:0 20px;min-height:30px}' +
    '.pmind-head .pmind-name{font-size:17px;font-weight:600}' +
    '.pmind-head .pmind-val{font-size:15px;color:#ffd60a;' +
    'font-variant-numeric:tabular-nums}' +
    '.pmind-head .pmind-reset-one{margin-left:auto;background:#2c2c2e;' +
    'border:0;color:#e5e5ea;font-size:13px;border-radius:999px;' +
    'padding:6px 14px;user-select:none}' +
    '.pmind-slider-wrap{position:relative;padding:6px 22px 2px}' +
    '.pmind-zero{position:absolute;left:50%;top:8px;width:2px;height:22px;' +
    'margin-left:-1px;background:#ffd60a;border-radius:1px;' +
    'pointer-events:none}' +
    '.pmind-bigslider{-webkit-appearance:none;appearance:none;width:100%;' +
    'height:44px;margin:0;background:transparent;touch-action:pan-y}' +
    '.pmind-bigslider::-webkit-slider-runnable-track{height:26px;' +
    'background:repeating-linear-gradient(90deg,#8e8e93 0 2px,' +
    'transparent 2px 11px) center/100% 18px no-repeat}' +
    '.pmind-bigslider::-webkit-slider-thumb{-webkit-appearance:none;' +
    'width:30px;height:30px;margin-top:-2px;border-radius:50%;' +
    'background:#fff;border:1px solid rgba(0,0,0,.35);' +
    'box-shadow:0 1px 6px rgba(0,0,0,.6)}' +
    '.pmind-bigslider::-moz-range-track{height:26px;' +
    'background:repeating-linear-gradient(90deg,#8e8e93 0 2px,' +
    'transparent 2px 11px) center/100% 18px no-repeat}' +
    '.pmind-bigslider::-moz-range-thumb{width:29px;height:29px;' +
    'border-radius:50%;background:#fff;border:1px solid rgba(0,0,0,.35)}' +
    '.pmind-strip{display:flex;gap:4px;overflow-x:auto;overflow-y:hidden;' +
    'padding:8px 14px 2px;touch-action:pan-x;' +
    '-webkit-overflow-scrolling:touch;scrollbar-width:none}' +
    '.pmind-strip::-webkit-scrollbar{display:none}' +
    '.pmind-tool{flex:0 0 68px;background:none;border:0;color:#e5e5ea;' +
    'display:flex;flex-direction:column;align-items:center;gap:5px;' +
    'padding:2px 0 0;user-select:none}' +
    '.pmind-ic{position:relative;width:52px;height:52px;border-radius:50%;' +
    'border:1.5px solid #48484a;display:flex;align-items:center;' +
    'justify-content:center;color:#e5e5ea;overflow:hidden;background:#2c2c2e}' +
    '.pmind-ic svg{width:26px;height:26px}' +
    '.pmind-tool.on{color:#ffd60a}' +
    '.pmind-tool.on .pmind-ic{border-color:#ffd60a;color:#ffd60a}' +
    '.pmind-tool .pmind-tlabel{font-size:11px;line-height:1.15;' +
    'white-space:nowrap}' +
    '.pmind-dot{width:5px;height:5px;border-radius:50%;' +
    'background:transparent}' +
    '.pmind-tool.mod .pmind-dot{background:#ffd60a}' +
    '.pmind-foot{display:flex;justify-content:center;padding-top:4px}' +
    '.pmind-foot button{background:none;border:0;color:#98989f;' +
    'font-size:13px;padding:6px 12px;user-select:none}' +
    '.pmind-bubble{position:absolute;z-index:35;max-width:72%;' +
    'background:#fffdf4;color:#1a1a1a;border:2px solid #222;border-radius:10px;' +
    'padding:7px 10px 8px;pointer-events:none;transform:translate(-50%,-100%);' +
    'box-shadow:3px 3px 0 rgba(0,0,0,.35)}' +
    '.pmind-bubble .pmind-name{font-size:10px;color:#666;margin-bottom:2px}' +
    '.pmind-bubble .pmind-voice{font-size:14px;line-height:1.45}' +
    '.pmind-bubble:after{content:"";position:absolute;left:50%;bottom:-9px;' +
    'margin-left:-6px;border:6px solid transparent;border-top-color:#222;' +
    'border-bottom:0}';
  document.head.appendChild(pmStyle);

  /* ---------- colour grading (pure pixel work) ---------- */
  var PM_GRADE_DEFAULT = { temp: 0, contrast: 0, whites: 0, blacks: 0,
    clarity: 0, saturation: 0, shadowHue: 240, shadowDensity: 0,
    midHue: 30, midDensity: 0, highHue: 30, highDensity: 0 };
  function pmClampGrade(g) {
    var out = {}, k;
    for (k in PM_GRADE_DEFAULT) {
      var v = g && g[k] != null ? +g[k] : PM_GRADE_DEFAULT[k];
      if (!isFinite(v)) v = PM_GRADE_DEFAULT[k];
      out[k] = /Hue$/.test(k) ? Math.max(0, Math.min(360, v))
        : /Density$/.test(k) ? Math.max(0, Math.min(100, v))
        : Math.max(-100, Math.min(100, v));
    }
    return out;
  }
  function pmHueRgb(h) {
    var x = ((h % 360) + 360) % 360 / 60, i = Math.floor(x), f = x - i;
    var p = 0, q = 1 - f, t = f;
    return [[1, t, p], [q, 1, p], [p, 1, t], [p, q, 1],
            [t, p, 1], [1, p, q]][i % 6];
  }
  /* data: Uint8ClampedArray RGBA, edited in place. Identity at
     defaults, so the untouched photo is the world as it was. */
  function pmGradePixels(data, grade) {
    var g = pmClampGrade(grade);
    var sh = pmHueRgb(g.shadowHue), md = pmHueRgb(g.midHue),
        hi = pmHueRgb(g.highHue);
    for (var i = 0; i < data.length; i += 4) {
      var r = data[i] / 255, gg = data[i + 1] / 255, b = data[i + 2] / 255;
      /* colour temperature: warm lifts red, cools blue */
      r *= 1 + g.temp * 0.0016; b *= 1 - g.temp * 0.0016;
      gg *= 1 + g.temp * 0.0004;
      var ch = [r, gg, b];
      for (var c = 0; c < 3; c++) {
        var v = ch[c];
        /* blacks: lift/crush the floor; whites: stretch the ceiling */
        v = v * (1 - g.blacks * 0.0015) + g.blacks * 0.0015;
        v *= 1 + g.whites * 0.0028;
        /* contrast around middle grey */
        v = (v - 0.5) * (1 + g.contrast * 0.006) + 0.5;
        /* clarity: midtone-only contrast (no sharpening pass) */
        var d = v - 0.5;
        v += d * Math.exp(-(d * d) / 0.06) * g.clarity * 0.004;
        ch[c] = v;
      }
      r = ch[0]; gg = ch[1]; b = ch[2];
      var luma = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
      var sat = 1 + g.saturation * 0.008;
      r = luma + (r - luma) * sat;
      gg = luma + (gg - luma) * sat;
      b = luma + (b - luma) * sat;
      /* split toning by zone */
      var l = Math.max(0, Math.min(1, luma));
      var wSh = (1 - l) * (1 - l), wHi = l * l,
          wMd = Math.max(0, 1 - Math.abs(l - 0.5) * 2);
      var aSh = g.shadowDensity * 0.0022 * wSh,
          aMd = g.midDensity * 0.0022 * wMd,
          aHi = g.highDensity * 0.0022 * wHi;
      r += (sh[0] - 0.5) * aSh + (md[0] - 0.5) * aMd + (hi[0] - 0.5) * aHi;
      gg += (sh[1] - 0.5) * aSh + (md[1] - 0.5) * aMd + (hi[1] - 0.5) * aHi;
      b += (sh[2] - 0.5) * aSh + (md[2] - 0.5) * aMd + (hi[2] - 0.5) * aHi;
      data[i] = Math.max(0, Math.min(255, Math.round(r * 255)));
      data[i + 1] = Math.max(0, Math.min(255, Math.round(gg * 255)));
      data[i + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
    }
    return data;
  }

  /* ---------- photo mode ---------- */
  var pmGrade = pmClampGrade(null);
  try {
    pmGrade = pmClampGrade(JSON.parse(
      localStorage.getItem('damplow.photoGrade.v1') || 'null'));
  } catch (e) {}
  var pmPhoto = null; /* {root, srcCanvas, shot, ctx, btn} */
  /* [key, 名前, min, max, アイコン列の短い名前, アイコン種別] */
  var PM_SLIDERS = [
    ['temp', '色温度', -100, 100, '色温度', 'temp'],
    ['contrast', 'コントラスト', -100, 100, 'コントラスト', 'contrast'],
    ['whites', 'ホワイト', -100, 100, 'ホワイト', 'sun'],
    ['blacks', 'ブラック', -100, 100, 'ブラック', 'moon'],
    ['clarity', '明瞭度', -100, 100, '明瞭度', 'clarity'],
    ['saturation', '彩度', -100, 100, '彩度', 'drop'],
    ['shadowHue', 'シャドウの色相', 0, 360, 'シャドウ色', 'hue'],
    ['shadowDensity', 'シャドウの濃さ', 0, 100, 'シャドウ濃さ', 'density'],
    ['midHue', 'ミドルトーンの色相', 0, 360, 'ミドル色', 'hue'],
    ['midDensity', 'ミドルトーンの濃さ', 0, 100, 'ミドル濃さ', 'density'],
    ['highHue', 'ハイライトの色相', 0, 360, 'ハイライト色', 'hue'],
    ['highDensity', 'ハイライトの濃さ', 0, 100, 'ハイライト濃さ', 'density']
  ];
  var PM_ICONS = {
    temp: '<path d="M10 4a2 2 0 0 1 4 0v8.3a4.5 4.5 0 1 1-4 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="16.5" r="2" fill="currentColor"/>',
    contrast: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/>',
    sun: '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    moon: '<path d="M19.5 15.5A8.5 8.5 0 1 1 8.5 4.5a7 7 0 0 0 11 11Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    clarity: '<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    drop: '<path d="M12 3.5c3.2 4.2 6 7.8 6 11a6 6 0 1 1-12 0c0-3.2 2.8-6.8 6-11Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
  };
  function pmToolIcon(slider) {
    var ic = pmEl('span', 'pmind-ic');
    if (slider[5] === 'hue') {
      ic.style.background = 'conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)';
      ic.style.borderColor = 'rgba(255,255,255,.35)';
    } else if (slider[5] === 'density') {
      ic.setAttribute('data-density-icon', slider[0]);
    } else {
      ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        PM_ICONS[slider[5]] + '</svg>';
    }
    return ic;
  }
  function pmSaveGrade() {
    try {
      localStorage.setItem('damplow.photoGrade.v1', JSON.stringify(pmGrade));
    } catch (e) {}
  }
  /* フレーム縦横 (翔万 2026-12-18 04:51): 元の形 / 縦3:4 / 横4:3。
     縦横は写真の中央を切り抜く形で、保存されるPNGもその形になる。 */
  var PM_FRAMES = [
    { key: 'original', label: '元の形', icon: '□', aspect: 0 },
    { key: 'portrait', label: '縦', icon: '▯', aspect: 3 / 4 },
    { key: 'landscape', label: '横', icon: '▭', aspect: 4 / 3 }
  ];
  var pmFrame = 'original';
  try {
    var savedFrame = localStorage.getItem('damplow.photoFrame.v1');
    if (PM_FRAMES.some(function (f) { return f.key === savedFrame; }))
      pmFrame = savedFrame;
  } catch (e) {}
  function pmFrameRect(w, h, frame) {
    var f = PM_FRAMES.filter(function (x) { return x.key === frame; })[0];
    if (!f || !f.aspect || !w || !h) return { x: 0, y: 0, w: w, h: h };
    var cw = w, ch = Math.round(w / f.aspect);
    if (ch > h) { ch = h; cw = Math.round(h * f.aspect); }
    return { x: Math.round((w - cw) / 2), y: Math.round((h - ch) / 2),
             w: cw, h: ch };
  }
  function pmRenderPhoto(gradeOverride) {
    if (!pmPhoto) return;
    var src = pmPhoto.srcCanvas, shot = pmPhoto.shot;
    var r = pmPhoto.frameRect || { x: 0, y: 0, w: src.width, h: src.height };
    var ctx = shot.getContext('2d');
    ctx.drawImage(src, r.x, r.y, r.w, r.h, 0, 0, shot.width, shot.height);
    var img = ctx.getImageData(0, 0, shot.width, shot.height);
    pmGradePixels(img.data, gradeOverride || pmGrade);
    ctx.putImageData(img, 0, 0);
  }
  var pmRenderQueued = false;
  function pmQueueRender() {
    if (pmRenderQueued) return;
    pmRenderQueued = true;
    requestAnimationFrame(function () {
      pmRenderQueued = false; pmRenderPhoto();
    });
  }
  /* The world canvas has no preserved drawing buffer, so copy it
     inside the same frame the world rendered (our rAF is queued
     after the render loop's). Blank copies are retried. */
  function pmCapture(cb) {
    var cv = document.getElementById('hvWorldCanvas');
    if (!cv || !cv.width) { cb(null); return; }
    var tries = 0;
    (function attempt() {
      tries++;
      try {
        var c = document.createElement('canvas');
        c.width = cv.width; c.height = cv.height;
        var x = c.getContext('2d');
        x.drawImage(cv, 0, 0);
        var d = x.getImageData(0, 0, c.width, c.height).data;
        var sum = 0, n = 0;
        for (var i = 0; i < d.length; i += 1604) {
          sum += d[i] + d[i + 1] + d[i + 2]; n++;
        }
        if (sum / Math.max(1, n) > 2 || tries > 40) { cb(c); return; }
      } catch (e) {
        if (tries > 40) { cb(null); return; }
      }
      requestAnimationFrame(attempt);
    })();
  }
  function pmClosePhoto() {
    if (!pmPhoto) return;
    pmPhoto.root.remove();
    if (pmPhoto.btn) pmPhoto.btn.classList.remove('on');
    pmPhoto = null;
  }
  function pmOpenPhoto(btn) {
    if (pmPhoto) { pmClosePhoto(); return; }
    pmCapture(function (srcCanvas) {
      if (!srcCanvas) {
        if (window.hvToastMsg) hvToastMsg('写真を撮れなかった。もう一回押してね');
        return;
      }
      var root = pmEl('div', 'pmind-photo');
      root.setAttribute('aria-label', 'フォトモード');

      /* 上: 閉じる / 調整 / 保存 (写真アプリのキャンセル・完了の位置) */
      var top = pmEl('div', 'pmind-top');
      var closeBtn = pmEl('button', 'pmind-cancel', '閉じる');
      closeBtn.type = 'button';
      closeBtn.addEventListener('click', pmClosePhoto);
      var saveBtn = pmEl('button', 'pmind-save', '保存');
      saveBtn.type = 'button';
      saveBtn.setAttribute('aria-label', '写真を保存');
      saveBtn.addEventListener('click', function () {
        pmRenderPhoto();
        var a = document.createElement('a');
        var d = new Date();
        function p2(n) { return (n < 10 ? '0' : '') + n; }
        a.download = 'damplow-photo-' + d.getFullYear() + p2(d.getMonth() + 1) +
          p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) +
          p2(d.getSeconds()) + '.png';
        a.href = shot.toDataURL('image/png');
        document.body.appendChild(a); a.click(); a.remove();
      });
      var frameBtn = pmEl('button', 'pmind-frame');
      frameBtn.type = 'button';
      frameBtn.setAttribute('aria-label', 'フレームを縦横に切り替える');
      top.appendChild(closeBtn);
      top.appendChild(pmEl('span', 'pmind-title', '調整'));
      top.appendChild(frameBtn);
      top.appendChild(saveBtn);
      root.appendChild(top);

      var stage = pmEl('div', 'pmind-stage');
      var shot = pmEl('canvas', 'pmind-shot');
      shot.width = srcCanvas.width; shot.height = srcCanvas.height;
      stage.appendChild(shot);
      stage.appendChild(pmEl('span', 'pmind-hint', '長押しで元の写真'));
      root.appendChild(stage);
      /* 長押しの間だけ無調整の元写真 (写真アプリの比較) */
      var comparing = false;
      function compareOn(e) {
        if (comparing) return; comparing = true;
        pmRenderPhoto(PM_GRADE_DEFAULT);
        if (e && e.preventDefault) e.preventDefault();
      }
      function compareOff() {
        if (!comparing) return; comparing = false; pmRenderPhoto();
      }
      shot.addEventListener('pointerdown', compareOn);
      shot.addEventListener('pointerup', compareOff);
      shot.addEventListener('pointerleave', compareOff);
      shot.addEventListener('pointercancel', compareOff);
      /* フレーム切替: 元の形→縦→横→元の形。切り抜きは中央。 */
      function applyFrame() {
        var r = pmFrameRect(srcCanvas.width, srcCanvas.height, pmFrame);
        shot.width = r.w; shot.height = r.h;
        if (pmPhoto) pmPhoto.frameRect = r;
        var f = PM_FRAMES.filter(function (x) {
          return x.key === pmFrame;
        })[0];
        frameBtn.textContent = f.icon + ' ' + f.label;
        frameBtn.setAttribute('aria-label',
          'フレーム: ' + f.label + '。押すと縦横を切り替える');
        pmRenderPhoto();
      }
      frameBtn.addEventListener('click', function () {
        var i = PM_FRAMES.findIndex(function (x) {
          return x.key === pmFrame;
        });
        pmFrame = PM_FRAMES[(i + 1) % PM_FRAMES.length].key;
        try {
          localStorage.setItem('damplow.photoFrame.v1', pmFrame);
        } catch (e) {}
        applyFrame();
      });

      /* 下: 選んだ1項目の名前・値・大きなスライダー・アイコン列 */
      var panel = pmEl('div', 'pmind-panel');
      var head = pmEl('div', 'pmind-head');
      var nameEl = pmEl('span', 'pmind-name');
      var valEl = pmEl('span', 'pmind-val');
      var resetOne = pmEl('button', 'pmind-reset-one', 'リセット');
      resetOne.type = 'button';
      head.appendChild(nameEl); head.appendChild(valEl);
      head.appendChild(resetOne);
      panel.appendChild(head);

      var sliderWrap = pmEl('div', 'pmind-slider-wrap');
      var zeroMark = pmEl('span', 'pmind-zero');
      var slider = pmEl('input', 'pmind-bigslider');
      slider.type = 'range'; slider.step = 1;
      sliderWrap.appendChild(zeroMark);
      sliderWrap.appendChild(slider);
      panel.appendChild(sliderWrap);

      var strip = pmEl('div', 'pmind-strip');
      strip.setAttribute('role', 'tablist');
      var tools = {};
      var selected = PM_SLIDERS[0];
      function fmtVal(s2) {
        var v = pmGrade[s2[0]];
        return (s2[2] < 0 && v > 0 ? '+' : '') + v;
      }
      function paintDensityIcons() {
        PM_SLIDERS.forEach(function (s2) {
          if (s2[5] !== 'density') return;
          var ic = tools[s2[0]].icon;
          var hueKey = s2[0].replace('Density', 'Hue');
          var pct = pmGrade[s2[0]];
          ic.style.background = 'linear-gradient(to top,hsl(' +
            pmGrade[hueKey] + ',80%,55%) ' + pct + '%,#3a3a3c ' + pct + '%)';
        });
      }
      function syncPanel(scroll) {
        nameEl.textContent = selected[1];
        valEl.textContent = fmtVal(selected);
        slider.min = selected[2]; slider.max = selected[3];
        slider.value = pmGrade[selected[0]];
        slider.setAttribute('aria-label', selected[1]);
        zeroMark.style.display = selected[2] < 0 ? '' : 'none';
        PM_SLIDERS.forEach(function (s2) {
          var t = tools[s2[0]];
          t.btn.classList.toggle('on', s2 === selected);
          t.btn.classList.toggle('mod',
            pmGrade[s2[0]] !== PM_GRADE_DEFAULT[s2[0]]);
          t.btn.setAttribute('aria-selected', s2 === selected ? 'true' : 'false');
        });
        paintDensityIcons();
        if (scroll) {
          var t2 = tools[selected[0]].btn;
          strip.scrollTo({ left: t2.offsetLeft -
            (strip.clientWidth - t2.clientWidth) / 2, behavior: 'smooth' });
        }
      }
      PM_SLIDERS.forEach(function (s2) {
        var t = pmEl('button', 'pmind-tool');
        t.type = 'button';
        t.setAttribute('role', 'tab');
        t.setAttribute('aria-label', s2[1]);
        var icon = pmToolIcon(s2);
        t.appendChild(icon);
        t.appendChild(pmEl('span', 'pmind-tlabel', s2[4]));
        t.appendChild(pmEl('span', 'pmind-dot'));
        t.addEventListener('click', function () {
          selected = s2; syncPanel(true);
        });
        tools[s2[0]] = { btn: t, icon: icon };
        strip.appendChild(t);
      });
      panel.appendChild(strip);

      slider.addEventListener('input', function () {
        pmGrade[selected[0]] = +slider.value;
        valEl.textContent = fmtVal(selected);
        tools[selected[0]].btn.classList.toggle('mod',
          pmGrade[selected[0]] !== PM_GRADE_DEFAULT[selected[0]]);
        paintDensityIcons();
        pmSaveGrade(); pmQueueRender();
      });
      /* スライダーのダブルタップでその項目だけ初期値へ */
      slider.addEventListener('dblclick', function () {
        pmGrade[selected[0]] = PM_GRADE_DEFAULT[selected[0]];
        pmSaveGrade(); syncPanel(false); pmQueueRender();
      });
      resetOne.addEventListener('click', function () {
        pmGrade[selected[0]] = PM_GRADE_DEFAULT[selected[0]];
        pmSaveGrade(); syncPanel(false); pmQueueRender();
      });
      var foot = pmEl('div', 'pmind-foot');
      var resetAll = pmEl('button', null, '全部初期値に戻す');
      resetAll.type = 'button';
      resetAll.addEventListener('click', function () {
        pmGrade = pmClampGrade(null);
        pmSaveGrade(); syncPanel(false); pmQueueRender();
      });
      foot.appendChild(resetAll);
      panel.appendChild(foot);
      root.appendChild(panel);

      /* gestures on the photo/panel must not rotate the world */
      ['pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove']
        .forEach(function (t) {
          root.addEventListener(t, function (e) { e.stopPropagation(); },
            { passive: true });
        });
      wrap.appendChild(root);
      pmPhoto = { root: root, srcCanvas: srcCanvas, shot: shot, btn: btn };
      if (btn) btn.classList.add('on');
      syncPanel(false);
      applyFrame();
    });
  }
  function pmAddPhotoButton() {
    var bar = document.getElementById('hvCamBar');
    if (!bar || document.getElementById('pmindPhotoBtn')) return;
    var b = pmEl('button', 'hv-kenney-btn win95-btn');
    b.type = 'button'; b.id = 'pmindPhotoBtn';
    b.setAttribute('aria-label', 'フォトモード');
    b.title = 'フォトモード';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="3" y="7" width="18" height="13" fill="#8a8a8a" stroke="#222"/>' +
      '<circle cx="12" cy="13.5" r="4" fill="#cfe8f8" stroke="#222"/>' +
      '<rect x="8" y="4" width="8" height="3" fill="#666" stroke="#222"/></svg>';
    b.addEventListener('click', function () { pmOpenPhoto(b); });
    bar.appendChild(b);
  }
  pmAddPhotoButton();
  /* the toolbar/world may rebuild the bar after we run */
  var pmBtnWatch = setInterval(function () {
    pmAddPhotoButton();
    if (typeof currentView !== 'undefined' && currentView !== 'home') {
      pmClosePhoto(); pmCloseBubble();
    }
  }, 1500);

  /* ---------- inner voice ---------- */
  var PM_NAMES = {
    dummy: 'コンスタンティン', person2: 'ふらっとした住人',
    person3: '夜更かしの住人', person4: 'きっちりした住人',
    person5: '人懐っこい住人', person7: 'パペット',
    person8: 'ディエゴ', houseTaunt: '煽るコンスタンティン',
    houseGuitar: 'ギターのコンスタンティン',
    houseCharleston: '踊るコンスタンティン'
  };
  var PM_ROOMS = { living: 'リビング', kitchen: '台所', bath: '風呂場',
    atelier: 'アトリエ', camp: '焚き火のそば', corridor: '廊下',
    entrance: '玄関', bridge: '渡り廊下', roomA: '自室', roomB: '自室',
    roomC: '自室', study: '書斎' };
  function pmHash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i); h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }
  /* Build the line from the person's real state. Candidates carry
     weights; the pick is seeded by person + 20-second bucket, so
     the murmur changes over time but not on every repaint. */
  function pmInnerVoice(person, state, nowMs) {
    var cand = [];
    function add(w, lines) { if (w > 0) cand.push({ w: w, lines: lines }); }
    var life = state && state.life && state.life.people
      ? state.life.people[person.key] : null;
    var fight = state && state.fight;
    var inFight = fight && fight.phase === 'brawl' && fight.pair &&
      fight.pair.indexOf(person.key) >= 0;
    var hour = new Date(nowMs || Date.now()).getHours();
    if (inFight) {
      add(10, ['むしゃくしゃする…！', '負けるかよ…！',
        'なんでこうなるんだよ…', '頭に血がのぼってる…']);
    } else if (fight && fight.phase === 'brawl') {
      add(5, ['うわ、喧嘩してる…巻き込まれたくない',
        'あの二人、またやってる…', '止めるべきか…いや、無理だ']);
    }
    if (life) {
      var mind = life.mind || {};
      if (life.hunger > 65) add(6, ['腹減った…何か食うか',
        'お腹が鳴ってる気がする', '冷蔵庫に何かあったっけ']);
      if (life.thirst > 65) add(5, ['喉かわいた…水、水',
        '何か飲みたいな']);
      if (life.bladder > 65) add(6, ['トイレ…そろそろ限界だ',
        '我慢できなくなる前に行こう']);
      if (life.sleepy > 65) add(6, ['眠い…目が重い',
        'もう寝ようかな…', '布団が呼んでる']);
      if (life.hygiene > 65) add(5, ['風呂めんどいな…',
        'そろそろ風呂入らなきゃな…', '髪、べたついてきた']);
      if (life.boredom > 65) add(5, ['暇だな…何か面白いことないかな',
        '退屈で死にそう', '誰か遊んでくれないかな']);
      if (life.social > 65) add(5, ['誰かと話したいな',
        '一人もいいけど、たまには誰かと…']);
      if (mind.stress > 55) add(5, ['なんかイライラする…',
        '落ち着かないな…', '深呼吸、深呼吸']);
      if (mind.joy > 55) add(4, ['今日はなんか気分がいい',
        'ふふ、悪くない日だ']);
      if (mind.mood < -25) add(5, ['今日はダメな日だ…',
        '何もかも面倒だ…']);
      var act = life.activity && life.activity.kind;
      if (act === 'eat') add(6, ['うまい…生き返る', 'もぐもぐ…幸せだ']);
      if (act === 'drink') add(6, ['ごくごく…生き返る']);
      if (act === 'sleep') add(8, ['すう…すう…', '夢の中で走ってる…']);
      if (act === 'wash') add(6, ['風呂、入れば気持ちいいんだよな',
        'あー、さっぱりする']);
      if (act === 'toilet') add(6, ['ふう…すっきりした']);
      if (act === 'paint') add(6, ['この色、もうちょっと…',
        'うーん、違うな…でも悪くない']);
      if (act === 'talk') add(5, ['話すの、やっぱり楽しいな']);
      if (act === 'clean') add(5, ['片付けると気持ちいいな',
        '埃、たまってたな…']);
      if (act === 'warm') add(5, ['火って、ずっと見てられるな',
        'あったかい…']);
      if (act === 'sit') add(4, ['座ると落ち着くな…']);
    }
    if (person.key === 'person8') {
      add(4, ['この家も、悪くない…', '勝つのは私だ…いや、今は休もう',
        'コーヒーでも飲むか']);
    }
    if (person.key === 'person7') {
      add(4, ['オルゴールの音が、遠くで鳴ってる…',
        'みんな、ちゃんと寝てるかな', '糸が見えないのは、自由ってこと？']);
    }
    if (person.clip === 'Guitar') add(6, ['このフレーズ、もう一回…',
      '指が覚えてきた']);
    if (person.clip === 'Charleston') add(6, ['ステップが決まると気持ちいい',
      '音楽がなくても踊れる']);
    if (person.clip === 'Taunt') add(6, ['かかってこいよ…って、誰も来ないか',
      '煽る相手がいないと暇だな']);
    if (person.mode === 'sleep' || person.mode === 'sleeping') {
      add(8, ['すう…すう…']);
    }
    if (hour >= 23 || hour < 4) {
      add(3, ['夜更かししすぎたかな…', '夜の家は静かでいいな']);
    } else if (hour < 8) {
      add(3, ['朝か…まだ眠い', '今日も始まるな']);
    }
    var roomName = PM_ROOMS[person.room];
    if (roomName) {
      add(2, [roomName + '、落ち着くな', roomName + 'の空気、好きだな']);
    }
    add(2, ['ふう…', '今日も一日が過ぎていくな',
      '何か忘れてる気がする…', 'この家、変な人が多いな…自分も含めて']);
    var total = 0, i;
    for (i = 0; i < cand.length; i++) total += cand[i].w;
    var bucket = Math.floor((nowMs || Date.now()) / 20000);
    var pick = pmHash(person.key + ':' + bucket + ':' +
      (life ? Math.round(life.hunger + life.sleepy) : 0)) % total;
    for (i = 0; i < cand.length; i++) {
      if (pick < cand[i].w) {
        var lines = cand[i].lines;
        return lines[pmHash(person.key + ':line:' + bucket) % lines.length];
      }
      pick -= cand[i].w;
    }
    return cand[0].lines[0];
  }
  function pmPeople(state) {
    var out = [];
    function push(key, p, extra) {
      if (!p || p.x == null || p.z == null) return;
      var e = { key: key, x: p.x, z: p.z, y: p.y || 0,
        room: p.room, mode: p.mode, clip: p.clip || null };
      if (extra) for (var k in extra) e[k] = extra[k];
      out.push(e);
    }
    push('dummy', state.dummy);
    push('person2', state.person2);
    push('person3', state.person3);
    push('person4', state.person4);
    push('person5', state.person5);
    try {
      if (window.HVWorld.getPuppet) push('person7', window.HVWorld.getPuppet());
      if (window.HVWorld.getDiegoAsbr) {
        push('person8', window.HVWorld.getDiegoAsbr());
      }
    } catch (e) {}
    (state.houseConstantines || []).forEach(function (c) {
      push(c.key, c, { clip: c.clip });
    });
    return out;
  }
  /* plan coords -> screen px. World X = 13 - planX, Z = planZ - 9
     (the world's OX/OZ). Camera from getState; fov 0.8 vertical. */
  function pmProject(state, planX, y, planZ, w, h) {
    var cam = state.camera;
    var tx = 13 - cam.targetPlan.x, tz = cam.targetPlan.z - 9;
    var beta = cam.betaDeg * Math.PI / 180;
    var ty = cam.position.y - cam.radius * Math.cos(beta);
    var cx = cam.position.x, cy = cam.position.y, cz = cam.position.z;
    var fx = tx - cx, fy = ty - cy, fz = tz - cz;
    var fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
    /* right = cross(up, forward), up2 = cross(forward, right) */
    var rx = fz, ry = 0, rz = -fx;
    var rl = Math.hypot(rx, ry, rz) || 1; rx /= rl; rz /= rl;
    var ux = fy * rz - fz * ry, uy = fz * rx - fx * rz,
        uz = fx * ry - fy * rx;
    var px = (13 - planX) - cx, py = y - cy, pz = (planZ - 9) - cz;
    var zv = px * fx + py * fy + pz * fz;
    if (zv <= 0.1) return null;
    var xv = px * rx + py * ry + pz * rz;
    var yv = px * ux + py * uy + pz * uz;
    var t = Math.tan(0.8 / 2), aspect = w / Math.max(1, h);
    return { x: (xv / (zv * t * aspect) * 0.5 + 0.5) * w,
             y: (0.5 - yv / (zv * t) * 0.5) * h, depth: zv };
  }
  var pmBubble = null; /* {root, key, timer, until} */
  function pmCloseBubble() {
    if (!pmBubble) return;
    clearInterval(pmBubble.timer);
    pmBubble.root.remove();
    pmBubble = null;
  }
  function pmShowBubble(person, state, sx, sy) {
    pmCloseBubble();
    var root = pmEl('div', 'pmind-bubble');
    var name = pmEl('div', 'pmind-name',
      (PM_NAMES[person.key] || '住人') + 'の心の声');
    var voice = pmEl('div', 'pmind-voice',
      pmInnerVoice(person, state, Date.now()));
    root.appendChild(name); root.appendChild(voice);
    wrap.appendChild(root);
    function place(x, y) {
      var r = wrap.getBoundingClientRect();
      root.style.left = Math.max(70, Math.min(r.width - 70, x)) + 'px';
      root.style.top = Math.max(64, y - 8) + 'px';
    }
    place(sx, sy);
    var until = Date.now() + 14000;
    var timer = setInterval(function () {
      if (Date.now() > until || !window.HVWorld) { pmCloseBubble(); return; }
      try {
        var st = window.HVWorld.getState();
        var people = pmPeople(st);
        var me = null;
        for (var i = 0; i < people.length; i++) {
          if (people[i].key === person.key) me = people[i];
        }
        if (!me) { pmCloseBubble(); return; }
        voice.textContent = pmInnerVoice(me, st, Date.now());
        var r = wrap.getBoundingClientRect();
        var head = pmProject(st, me.x, (me.y || 0) + 1.8, me.z,
          r.width, r.height);
        if (head) place(head.x, head.y);
      } catch (e) { pmCloseBubble(); }
    }, 4000);
    pmBubble = { root: root, key: person.key, timer: timer, until: until };
  }
  var pmDown = null;
  wrap.addEventListener('pointerdown', function (e) {
    pmDown = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
  }, true);
  wrap.addEventListener('pointerup', function (e) {
    var d = pmDown; pmDown = null;
    if (!d || d.id !== e.pointerId) return;
    if (Date.now() - d.t > 400) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 14) return;
    if (pmPhoto || !window.HVWorld || !window.HVWorld.getState) return;
    if (typeof currentView !== 'undefined' && currentView !== 'home') return;
    var rect = wrap.getBoundingClientRect();
    var sx = e.clientX - rect.left, sy = e.clientY - rect.top;
    var state;
    try { state = window.HVWorld.getState(); } catch (err) { return; }
    var people = pmPeople(state);
    var best = null, bestScore = 1e9;
    people.forEach(function (p) {
      var head = pmProject(state, p.x, (p.y || 0) + 1.75, p.z,
        rect.width, rect.height);
      var feet = pmProject(state, p.x, p.y || 0, p.z,
        rect.width, rect.height);
      if (!head || !feet) return;
      /* distance to the head-feet segment on screen */
      var vx = feet.x - head.x, vy = feet.y - head.y;
      var len2 = vx * vx + vy * vy || 1;
      var tt = Math.max(0, Math.min(1,
        ((sx - head.x) * vx + (sy - head.y) * vy) / len2));
      var dx = sx - (head.x + vx * tt), dy = sy - (head.y + vy * tt);
      var dist = Math.hypot(dx, dy);
      var heightPx = Math.sqrt(len2);
      var thresh = Math.max(30, heightPx * 0.5);
      if (dist > thresh) return;
      var score = dist + head.depth * 1.5;
      if (score < bestScore) {
        bestScore = score; best = { person: p, head: head };
      }
    });
    if (best) pmShowBubble(best.person, state, best.head.x, best.head.y);
    else pmCloseBubble();
  }, true);

  window.DamplowPhotoMind = {
    gradePixels: pmGradePixels, clampGrade: pmClampGrade,
    innerVoice: pmInnerVoice, project: pmProject,
    openPhoto: pmOpenPhoto, closePhoto: pmClosePhoto,
    frameRect: pmFrameRect, frames: PM_FRAMES
  };
})();
