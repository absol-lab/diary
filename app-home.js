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
  /* v7.447: the clock line is Toride time (Asia/Tokyo), same as
     the world clock -- device-local time could disagree with
     the sky. Falls back to device time if Intl is unavailable. */
  let h, m, mo, da, dowIdx;
  try{
    const parts=new Intl.DateTimeFormat('en-GB',{ timeZone:'Asia/Tokyo',
      year:'numeric', month:'numeric', day:'numeric', hour:'numeric',
      minute:'numeric', hour12:false }).formatToParts(new Date());
    const o={}; parts.forEach(p=>{ o[p.type]=+p.value; });
    h=o.hour%24; m=o.minute; mo=o.month; da=o.day;
    dowIdx=new Date(Date.UTC(o.year,o.month-1,o.day)).getUTCDay();
  }catch(e){
    const now=new Date();
    h=now.getHours(); m=now.getMinutes();
    mo=now.getMonth()+1; da=now.getDate(); dowIdx=now.getDay();
  }
  const ampm=h<12?'AM':'PM'; let h12=h%12; if(h12===0) h12=12;
  const dateStr=mo+'月'+da+'日';
  const dow=DOW[dowIdx];
  const dl=$('hvDateLine'); if(dl) dl.textContent=dateStr+'（'+dow+'） '+h12+':'+hvPad(m)+' '+ampm;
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
  var playUi=document.querySelector('.hv-play-ui');
  if(playUi && playUi.style.display!=='none') return;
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
  const el=$('hvHitokoto'); if(!el) return;
  const text=el.textContent.replace(/\s+/g,' ').trim();
  if(!text) return;
  const seq=++hvSpeakSeq;
  /* v7.450: chibi-tts first (same voice on every device);
     speechSynthesis stays as the fallback if the model
     cannot load. The button state follows the real end. */
  if(window.ChibiVoice && ChibiVoice.state!=='failed'){
    hvSetSpeaking(true);
    const ok=ChibiVoice.speak(text,{voice:'mio',speed:0.98,
      onend:()=>{ if(seq===hvSpeakSeq) hvSetSpeaking(false); },
      onerror:()=>{ if(seq===hvSpeakSeq){ hvSetSpeaking(false); hvSpeakFallback(text,seq); } }});
    if(ok) return;
    hvSetSpeaking(false);
  }
  hvSpeakFallback(text,seq);
}
function hvSpeakFallback(text,seq){
  const ss=window.speechSynthesis;
  if(!ss || typeof SpeechSynthesisUtterance==='undefined') return;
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
    hvBuildLines(false, 0);
    hvRenderPlan();
    return;
  }
  const days=hvExamDays();
  const wrote=visibleEntries().some(e=>e.date===todayStr());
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
  setInterval(()=>{ if(currentView==='home') hvTick(); }, 5000);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && currentView==='home') hvTick();
  });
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
      cover: 100, humidity: 85, temperature: 17, color: '#6a6a72' },
    /* v7.221 (翔万 2026-12-18 05:08): 空に竜。候補から
       B 東洋龍と C 火龍（どちらも vinish.dev, CC BY 4.0）を
       選んだ。house は実モデルが家の上を旋回し、city は
       同じモデルから焼いた飛翔スプライトが空を横切る。 */
    { id: 'dragon', label: '空に竜', short: '竜', icon: 'dragon', code: 2,
      cover: 55, humidity: 60, temperature: 15, color: '#3a7a5a' }
  ];
  /* v7.244 (翔万 2026-12-18 06:30): 天気アイコンは
     翔万が送った画像の13種類にする。言葉はいらないので、
     画像の下の名前は切り落として絵だけを使う。白い地は
     透過にして灰色ボタンにも紺の選択中にもそのまま置ける。
     13種を64pxずつ横一列の1枚絵（約25KB）にまとめ、
     選択盤面とhouse/city左ボタンは同じ絵を共有する。 */
  var ICON_INDEX = { real: 0, sun: 1, cloud: 2, rain: 3,
    heavy: 4, thunder: 5, snow: 6, fog: 7, hail: 8,
    frog: 9, fish: 10, tornado: 11, dragon: 12 };
  var ICON_SPRITE = 'data:image/png;base64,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';
  /* v7.503 (Shoma 2026-12-22 00:48/00:56): the left-toolbar
     weather button alone rendered 32px while every neighbour
     is 24px, so the artwork touched/overflowed the button
     edges. Size is a parameter now: house toolbar 24px, city
     tools 30px (their neighbours), picker keeps 32px. */
  function iconSvg(m, size) {
    size = size || 32;
    var i = ICON_INDEX[m.icon];
    if (i == null) i = ICON_INDEX.cloud;
    return '<span class="damplow-weather-icon" ' +
      'data-weather-icon="' + m.icon + '" aria-hidden="true" ' +
      'style="display:block;width:' + size + 'px;height:' + size + 'px;' +
      'background-image:url(' + ICON_SPRITE + ');' +
      'background-size:' + (size * 13) + 'px ' + size + 'px;background-repeat:no-repeat;' +
      'background-position:-' + (i * size) + 'px 0;' +
      'image-rendering:pixelated"></span>';
  }
  function modeById(id) {
    for (var i = 0; i < MODES.length; i++)
      if (MODES[i].id === id) return MODES[i];
    return MODES[0];
  }
  /* v7.380 (Shoma 2026-12-19 11:00): weather changing is
     developer-mode only. Public display shows no weather
     button and ignores any stored override (real weather
     always); the stored choice returns in developer mode. */
  function devMode() {
    try {
      if (typeof damplowDeveloperMode === 'function')
        return !!damplowDeveloperMode();
    } catch (e) {}
    return !!(document.body && document.body.classList &&
      document.body.classList.contains('damplow-developer'));
  }
  function getMode() {
    if (!devMode()) return MODES[0];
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
  /* v7.223 (翔万 2026-12-18 05:16): 左の天候ボタン自体も
     アイコンだけにする（「天候」「雷雨」などの文字は出さない。
     現在の天気のアイコンがそのまま出て、名前は aria-label/
     title にだけ残す）。house と city の両方の左ボタンに効く。
     同じ天気の間は描き直さない（タップの邪魔をしない）。 */
  function buttonIconHtml(m, size) {
    return '<span style="color:' + m.color + ';display:flex;' +
      'align-items:center;justify-content:center;line-height:0">' +
      iconSvg(m, size) + '</span>';
  }
  function syncButton() {
    var m = getMode();
    var dev = devMode();
    ['damplowWeatherBtn', 'scWeatherBtn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b) return;
      b.style.display = dev ? '' : 'none';
      b.setAttribute('aria-hidden', dev ? 'false' : 'true');
      b.tabIndex = dev ? 0 : -1;
    });
    if (!dev) closePicker();
    var label = '天候を選ぶ：現在 ' + m.label + '（houseとcity共通）';
    ['damplowWeatherBtn', 'scWeatherBtn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b) return;
      if (b.getAttribute('data-weather-id') !== m.id) {
        b.innerHTML = buttonIconHtml(m, id === 'scWeatherBtn' ? 30 : 24);
        b.setAttribute('data-weather-id', m.id);
      }
      b.setAttribute('aria-label', label);
      b.title = label;
      b.setAttribute('aria-pressed', m.id !== 'real' ? 'true' : 'false');
      if (b.classList) b.classList.toggle('on', m.id !== 'real');
      b.setAttribute('aria-haspopup', 'dialog');
    });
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
    var W = 136, H = 224, left = 90, top = 160;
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
    if (!devMode()) return null;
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
      'top:' + pos.top + 'px;width:136px;height:224px;' +
      'background:#c0c0c0;color:#111;padding:4px;box-sizing:border-box;' +
      'box-shadow:inset 2px 2px 0 #fff,inset -2px -2px 0 #404040,' +
      '4px 4px 0 rgba(0,0,0,.35)';
    var grid = document.createElement('div');
    grid.className = 'damplow-weather-grid';
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);' +
      'grid-template-rows:repeat(5,1fr);gap:4px';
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
    b.style.cssText = 'display:flex;align-items:center;' +
      'justify-content:center;line-height:0;min-height:36px;' +
      'padding:2px;-webkit-touch-callout:none;user-select:none';
    b.addEventListener('click', function () { openPicker(b); });
    bar.appendChild(b);
    syncButton();
  }
  window.damplowWeatherSim = {
    modes: MODES, get: getMode, set: setMode, cycle: cycleMode,
    applyHouse: applyHouse, syncButton: syncButton, key: KEY,
    openPicker: openPicker, closePicker: closePicker,
    icon: iconSvg, buttonIconHtml: buttonIconHtml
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

/* ===== 空に竜: city 側 (v7.221, 翔万 2026-12-18 05:08) =====
   天候「空に竜」の間だけ、B 東洋龍と C 火龍が Dampcity の
   空を横切る。絵は実モデル（vinish.dev, CC BY 4.0）の飛翔
   アニメーションを8コマ焼いたスプライトシートで、図形の
   組み立てではない。house 側は同じ実モデルが3Dで旋回する
   （hv-world-src.js の dragonState）。city の描画コードには
   触らず、舞台の上に指を吸わない薄い canvas を1枚重ねる。
   v7.230 (翔万 2026-12-18 05:30「貼り付けてるだけ？
   拡大すると龍小さくなる」): 以前は画面固定の幅205/158pxで
   横切るだけだったので、街を拡大すると龍だけ相対的に
   小さくなった。今は街の座標（中心・半径・高度）を
   旋回し、city 本体の投影で位置・大きさ・影・向きを
   決める。拡大すれば龍も街と同じだけ大きくなるし、
   移動・回転にも付いてくる。影は真下の地面の投影。
   龍は上空なので街・ゴジラより手前が正しい前後関係。
   v7.250: 赤い火龍の絵はAの羽ばたき＋滑空（Cへ移植）を
   8+8コマ焼いたシートに差し替え。
   v7.259: 東洋龍の絵は全関節うねうね（103関節、上下の進行波）
   の8コマに差し替え、1周期3秒で回し、巡回は1.5倍速く。 */
(function () {
  if (window.__damplowDragonCity) return;
  window.__damplowDragonCity = 1;
  var SHEETS = [
    { src: 'data:image/webp;base64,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',
      lengthTiles: 8.8, cx: 72, cy: 50, rx: 58, laneAmp: 11,
      alt: 132, omega: 0.105, dir: 1, startPhase: 1.273,
      period: 3.0, phase: 0.13 },
    { src: 'data:image/webp;base64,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', frames: 16, flapDur: 0.708, glideDur: 1.958,
      lengthTiles: 6.8, cx: 78, cy: 66, rx: 46, laneAmp: 9,
      alt: 108, omega: 0.1, dir: -1, startPhase: 0.99,
      period: 2.666, phase: 0.57 }
  ];
  var imgs = SHEETS.map(function (d) {
    var im = new Image(); im.src = d.src; return im;
  });
  var cv = null, ctx = null, raf = 0, running = false, epoch = 0;
  function devMode2() {
    try {
      if (typeof damplowDeveloperMode === 'function')
        return !!damplowDeveloperMode();
    } catch (e) {}
    return !!(document.body && document.body.classList &&
      document.body.classList.contains('damplow-developer'));
  }
  function modeId() {
    if (!devMode2()) return 'real';
    try { return localStorage.getItem('damplow.weatherMode.v1') || 'real'; }
    catch (e) { return 'real'; }
  }
  function wanted() {
    return modeId() === 'dragon' && !!window.__damplowCityOpen &&
      !document.hidden;
  }
  function ensureCanvas() {
    if (cv && cv.parentNode) return true;
    var stage = document.getElementById('scStage');
    if (!stage) return false;
    cv = document.createElement('canvas');
    cv.id = 'scDragonSky';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;' +
      'height:100%;z-index:2;pointer-events:none';
    stage.appendChild(cv);
    ctx = cv.getContext('2d');
    return true;
  }
  function daylight() {
    var tm = null;
    if (devMode2()) {
      try { tm = localStorage.getItem('damplow.timeMode'); } catch (e) {}
    }
    if (tm === 'morning') return 1;
    if (tm === 'night') return 0;
    var h = new Date().getHours() + new Date().getMinutes() / 60;
    if (h > 7 && h < 17) return 1;
    if (h < 5 || h > 19) return 0;
    return 0.5;
  }
  /* world position on a patrol lane over the town: each
     dragon crosses the town, turns far out over the bay /
     hills, and comes back. t is seconds since the dragon
     weather was chosen, phased so both enter over the
     town within seconds instead of being off somewhere. */
  function dragonPos(d, t) {
    var a = d.omega * t + d.startPhase;
    return {
      x: d.cx - d.dir * d.rx * Math.cos(a),
      y: d.cy + Math.sin(t * 0.13 + d.phase * 7) * d.laneAmp,
      z: d.alt + Math.sin(t * 0.55 + d.phase * 9) * 7,
      vx: d.dir * d.rx * d.omega * Math.sin(a),
      vy: Math.cos(t * 0.13 + d.phase * 7) * d.laneAmp * 0.13
    };
  }
  /* screen width from the projected length of one world
     tile at the dragon's own place: zooming the town
     zooms the dragon by the same factor. */
  function dragonWidth(proj, pos, lengthTiles) {
    var p0 = proj(pos.x - 0.5, pos.y + 0.5, pos.z);
    var p1 = proj(pos.x + 0.5, pos.y - 0.5, pos.z);
    var diag = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    return lengthTiles * diag / Math.SQRT2;
  }
  window.__damplowDragonCityMath = {
    pos: dragonPos, width: dragonWidth };
  function draw(now) {
    if (!wanted()) { stop(); return; }
    raf = requestAnimationFrame(draw);
    if (!ensureCanvas()) return;
    var stage = cv.parentNode;
    var W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    ctx.clearRect(0, 0, W, H);
    var sky = window.HVSimCity && window.HVSimCity._dragonSky &&
      window.HVSimCity._dragonSky();
    if (!sky || !sky.proj || sky.interior) return;
    var proj = sky.proj;
    if (!epoch) epoch = now;
    var t = (now - epoch) / 1000, day = daylight();
    SHEETS.forEach(function (d, i) {
      var im = imgs[i];
      if (!im.complete || !im.naturalWidth) return;
      var pos = dragonPos(d, t);
      var p = proj(pos.x, pos.y, pos.z);
      /* street / heli projection carries camera depth in
         p[2]: behind the eye means not drawn at all. */
      if (p[2] != null && p[2] <= 24) return;
      var dw = dragonWidth(proj, pos, d.lengthTiles);
      if (!isFinite(dw) || dw < 4) return;
      var dh = dw * 0.75;
      if (p[0] < -dw || p[0] > W + dw ||
          p[1] < -dh || p[1] > H + dh) return;
      var x = p[0] - dw / 2, y = p[1] - dh / 2;
      var frame;
      if (d.frames === 16) {
        /* fire dragon sheet: 8 flap frames then 8 glide frames
           (A motions retargeted onto C, v7.250), each segment
           timed at its own clip duration. */
        var cyc = t % d.period;
        frame = cyc < d.flapDur
          ? Math.floor(cyc / d.flapDur * 8)
          : 8 + Math.floor((cyc - d.flapDur) / d.glideDur * 8);
      } else {
        frame = Math.floor((t / d.period) * 8) % 8;
      }
      var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 192;
      /* ground shadow at the projected point directly
         below the dragon: it pans / zooms with the town
         and separates from the body as altitude reads. */
      var g = proj(pos.x, pos.y, 0);
      if (g[2] == null || g[2] > 24) {
        ctx.save();
        ctx.globalAlpha = 0.16 + 0.14 * day;
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.ellipse(g[0], g[1], dw * 0.34, dw * 0.07, 0, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      /* heading from the projected velocity, kept upright:
         flip for left/right travel, tilt only a little. */
      var ahead = proj(pos.x + pos.vx * 0.35,
        pos.y + pos.vy * 0.35, pos.z);
      var hvx = ahead[0] - p[0], hvy = ahead[1] - p[1];
      var tilt = Math.max(-0.38, Math.min(0.38,
        Math.atan2(hvy, Math.abs(hvx) || 1)));
      ctx.save();
      ctx.globalAlpha = 0.62 + 0.38 * day;
      ctx.translate(p[0], p[1]);
      ctx.rotate(tilt);
      /* sprite heads point left; flip when travelling
         right. Near a turn the body foreshortens instead
         of mirror-popping, as if swinging round. */
      var squash = Math.max(0.22,
        Math.min(1, Math.abs(pos.vx) / 1.4));
      ctx.scale((hvx > 0 ? -1 : 1) * squash, 1);
      ctx.drawImage(im, sx, sy, 256, 192, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    });
  }
  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(draw);
  }
  function stop() {
    running = false; epoch = 0;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (ctx && cv) ctx.clearRect(0, 0, cv.width, cv.height);
  }
  function sync() { if (wanted()) start(); else stop(); }
  window.addEventListener('damplow-weather-mode', sync);
  document.addEventListener('visibilitychange', sync);
  setInterval(sync, 1000);
  sync();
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
  /* Photo UI follows the app itself (Shoma 2026-12-18 06:22:
     "uiはアプリに合わせてぇ！"). The iPhone-Photos look (black
     ground, yellow accents, round tool buttons) is gone; this is
     the same old-Windows language as the rest of Damplow: grey
     bevelled window, navy title bar, raised buttons that sink
     when pressed / selected, sunken white value + slider track,
     square tool buttons in a horizontal strip. One selected
     item at a time on the big slider stays (04:49 fix for the
     clipped 2-column panel). */
  pmStyle.textContent =
    '.pmind-photo{position:absolute;inset:0;z-index:40;padding:2px;' +
    'background:var(--win-face,#c0c0c0);color:var(--win-ink,#000);' +
    'border:1px solid;border-color:var(--win-hi,#dfdfdf) ' +
    'var(--win-dark,#000) var(--win-dark,#000) var(--win-hi,#dfdfdf);' +
    'box-shadow:inset 1px 1px 0 var(--win-light,#fff),' +
    'inset -1px -1px 0 var(--win-shadow,#808080);' +
    'display:flex;flex-direction:column;overflow:hidden;' +
    'font-family:var(--win-font,"DotGothic16",sans-serif)}' +
    '.pmind-photo *{box-sizing:border-box;-webkit-touch-callout:none;' +
    'border-radius:0}' +
    '.pmind-top{flex:0 0 auto;display:flex;align-items:center;gap:4px;' +
    'min-height:32px;padding:2px 2px 2px 6px;color:#fff;' +
    'background:linear-gradient(90deg,var(--win-navy,#000080),' +
    'var(--win-navy2,#1084d0))}' +
    '.pmind-top .pmind-title{flex:1 1 auto;min-width:0;font-size:13px;' +
    'font-weight:700;letter-spacing:.04em;white-space:nowrap;' +
    'overflow:hidden;text-overflow:ellipsis}' +
    '.pmind-top button{flex:0 0 auto;min-width:0;min-height:26px;' +
    'padding:3px 8px;font-size:12.5px;user-select:none}' +
    '.pmind-top .pmind-save{font-weight:700}' +
    '.pmind-photo button:focus-visible,.pmind-bigslider:focus-visible{' +
    'outline:1px dotted #000;outline-offset:-4px}' +
    '.pmind-stage{flex:1 1 auto;min-height:128px;position:relative;' +
    'margin:4px 4px 0;display:flex;align-items:center;' +
    'justify-content:center;background:#000;overflow:hidden;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    /* Preview = output (feedback とびた 2026-12-18 11:43):
       the shot canvas IS the saved PNG, shown with the same
       smooth scaling Photos uses, not pixelated -- the old
       pixelated preview looked chunkier than the saved file. */
    '.pmind-photo canvas.pmind-shot{width:100%;height:100%;' +
    'object-fit:contain;image-rendering:auto;display:block}' +
    '.pmind-hint{position:absolute;left:50%;bottom:8px;' +
    'transform:translateX(-50%);font-size:11px;white-space:nowrap;' +
    'pointer-events:none;padding:2px 7px;color:var(--win-ink,#000);' +
    'background:var(--win-face,#c0c0c0);border:1px solid;' +
    'border-color:var(--win-light,#fff) var(--win-dark,#000) ' +
    'var(--win-dark,#000) var(--win-light,#fff);' +
    'box-shadow:inset 1px 1px 0 var(--win-hi,#dfdfdf),' +
    'inset -1px -1px 0 var(--win-shadow,#808080)}' +
    '.pmind-panel{flex:0 1 auto;min-height:0;overflow-y:auto;' +
    'margin-top:4px;' +
    'background:var(--win-face,#c0c0c0);' +
    'border-top:1px solid var(--win-shadow,#808080);' +
    'box-shadow:inset 0 1px 0 var(--win-light,#fff);' +
    'padding:7px 0 calc(7px + env(safe-area-inset-bottom))}' +
    '.pmind-head{display:flex;align-items:center;gap:8px;' +
    'padding:0 10px;min-height:28px}' +
    '.pmind-head .pmind-name{font-size:14px;font-weight:700;' +
    'white-space:nowrap}' +
    '.pmind-head .pmind-val{min-width:48px;padding:2px 6px;' +
    'font-size:13px;text-align:right;background:#fff;' +
    'font-variant-numeric:tabular-nums;border:1px solid;' +
    'border-color:var(--win-shadow,#808080) var(--win-light,#fff) ' +
    'var(--win-light,#fff) var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-head .pmind-reset-one{margin-left:auto;min-height:26px;' +
    'padding:3px 10px;font-size:12.5px;user-select:none}' +
    '.pmind-slider-wrap{position:relative;padding:3px 16px 0}' +
    '.pmind-zero{position:absolute;left:50%;top:8px;width:2px;' +
    'height:30px;margin-left:-1px;background:var(--win-navy,#000080);' +
    'pointer-events:none}' +
    '.pmind-bigslider{-webkit-appearance:none;appearance:none;' +
    'width:100%;height:40px;margin:0;background:transparent;' +
    'touch-action:pan-y}' +
    '.pmind-bigslider::-webkit-slider-runnable-track{height:8px;' +
    'background:repeating-linear-gradient(90deg,#808080 0 1px,' +
    'transparent 1px 11px) center/100% 6px no-repeat,#fff;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-bigslider::-webkit-slider-thumb{-webkit-appearance:none;' +
    'width:16px;height:28px;margin-top:-10px;' +
    'background:var(--win-face,#c0c0c0);border:1px solid;' +
    'border-color:var(--win-light,#fff) var(--win-dark,#000) ' +
    'var(--win-dark,#000) var(--win-light,#fff);' +
    'box-shadow:inset 1px 1px 0 var(--win-hi,#dfdfdf),' +
    'inset -1px -1px 0 var(--win-shadow,#808080)}' +
    '.pmind-bigslider::-moz-range-track{height:8px;' +
    'background:repeating-linear-gradient(90deg,#808080 0 1px,' +
    'transparent 1px 11px) center/100% 6px no-repeat,#fff;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-bigslider::-moz-range-thumb{width:14px;height:26px;' +
    'background:var(--win-face,#c0c0c0);border:1px solid;' +
    'border-color:var(--win-light,#fff) var(--win-dark,#000) ' +
    'var(--win-dark,#000) var(--win-light,#fff);' +
    'box-shadow:inset 1px 1px 0 var(--win-hi,#dfdfdf),' +
    'inset -1px -1px 0 var(--win-shadow,#808080)}' +
    '.pmind-strip{display:flex;gap:4px;overflow-x:auto;' +
    'overflow-y:hidden;padding:6px 8px 2px;touch-action:pan-x;' +
    '-webkit-overflow-scrolling:touch;scrollbar-width:none}' +
    '.pmind-strip::-webkit-scrollbar{display:none}' +
    '.pmind-tool{flex:0 0 72px;min-height:64px;display:flex;' +
    'flex-direction:column;align-items:center;justify-content:center;' +
    'gap:3px;padding:4px 2px 3px;color:var(--win-ink,#000);' +
    'user-select:none}' +
    '.pmind-ic{position:relative;width:40px;height:32px;' +
    'display:flex;align-items:center;justify-content:center;' +
    'overflow:hidden;background:#fff;color:#000;border:1px solid;' +
    'border-color:var(--win-shadow,#808080) var(--win-light,#fff) ' +
    'var(--win-light,#fff) var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-ic svg{width:24px;height:24px}' +
    '.pmind-tool.on{font-weight:700}' +
    '.pmind-tool.on .pmind-ic{background:var(--win-navy,#000080);' +
    'color:#fff}' +
    '.pmind-tool .pmind-tlabel{font-size:11px;line-height:1.15;' +
    'white-space:nowrap}' +
    '.pmind-dot{width:6px;height:6px;background:transparent}' +
    '.pmind-tool.mod .pmind-dot{background:var(--win-navy,#000080)}' +
    '.pmind-foot{display:flex;justify-content:center;padding:5px 8px 0}' +
    '.pmind-foot button{min-height:26px;padding:3px 12px;' +
    'font-size:12.5px;user-select:none}' +
    /* tone curve editor (Photoshop / Lightroom shape): channel
       buttons over a square curve with the photo histogram
       behind it, in the same bevelled window language. */
    /* v7.295 (feedback とびた 2026-12-18 12:25): the 300px
       square curve plus panel chrome crushed the stage, so
       the output photo itself was barely visible while
       editing the curve. Curve is smaller, channel buttons
       stand beside it, the stage keeps a minimum height and
       the panel scrolls instead of crushing the preview. */
    '.pmind-curve-wrap{display:flex;flex-wrap:wrap;gap:6px;' +
    'align-items:flex-start;justify-content:center;' +
    'padding:2px 10px 0}' +
    '.pmind-chanrow{display:flex;flex-direction:column;gap:4px;' +
    'order:2}' +
    '.pmind-chan{min-width:52px;min-height:30px;padding:3px 10px;' +
    'font-size:13px;font-weight:700;user-select:none}' +
    '.pmind-chan.on{font-weight:700}' +
    '.pmind-curve{display:block;order:1;' +
    'width:min(52vw,204px,30dvh);' +
    'aspect-ratio:1;margin:0;background:#fff;touch-action:none;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-curve-hint{order:3;flex-basis:100%;text-align:center;' +
    'font-size:11px;padding-top:2px;color:var(--win-ink,#000)}' +
    /* curve mode: compact chrome so the photo stays big */
    '.pmind-curve-mode .pmind-foot{display:none}' +
    '.pmind-curve-mode .pmind-tool{min-height:52px}' +
    '.pmind-curve-mode .pmind-ic{height:24px}' +
    /* output resolution picker: segmented scale buttons */
    '.pmind-res-wrap{padding:4px 10px 2px}' +
    '.pmind-resrow{display:flex;gap:4px;justify-content:center}' +
    '.pmind-res{flex:1 1 0;max-width:96px;min-height:40px;' +
    'padding:4px 2px;font-size:13px;user-select:none}' +
    '.pmind-res small{display:block;font-size:10.5px;font-weight:400}' +
    '.pmind-res.on{font-weight:700}' +
    /* Manga bubbles (Shoma 2026-12-18 06:06): inner voice is a
       thought cloud with small trailing circles; spoken words
       are a plain oval speech bubble with a triangular tail.
       Both hand-drawn manga style, black outline on warm white. */
    /* Width is content-based, never shrink-to-fit (Shoma
       2026-12-18 06:07: near the right edge the remaining space
       crushed the bubble into a tall narrow column). Minimum
       keeps several characters per line; the clamp in place()
       moves the whole bubble instead of squeezing it. */
    '.pmind-bubble{position:absolute;z-index:35;box-sizing:border-box;' +
    'width:max-content;min-width:min(168px,72%);' +
    'max-width:min(280px,72%);' +
    'color:#1a1a1a;pointer-events:none;transform:translate(-50%,-100%);' +
    'transform-origin:50% 100%;' +
    'filter:drop-shadow(3px 3px 0 rgba(0,0,0,.35))}' +
    '.pmind-bubble .pmind-name{font-size:10px;color:#666;margin-bottom:2px;' +
    'text-align:center;white-space:nowrap}' +
    '.pmind-bubble .pmind-voice{font-size:14px;line-height:1.45;' +
    'text-align:center}' +
    /* thought cloud: scalloped SVG outline behind the words */
    '.pmind-thought{padding:20px 27px 22px}' +
    '.pmind-cloud{position:absolute;inset:0;width:100%;height:100%;' +
    'z-index:-1;overflow:visible}' +
    '.pmind-thought .pmind-dot{position:absolute;background:#fffdf4;' +
    'border:2px solid #222;border-radius:50%}' +
    '.pmind-thought .pmind-dot1{width:14px;height:14px;left:50%;' +
    'margin-left:-9px;bottom:-15px}' +
    '.pmind-thought .pmind-dot2{width:8px;height:8px;left:50%;' +
    'margin-left:-2px;bottom:-27px}' +
    /* speech: plain manga oval + outlined triangular tail */
    '.pmind-speech{background:#fffdf4;border:2.5px solid #222;' +
    'border-radius:50% 50% 48% 52%/58% 56% 44% 42%;' +
    'padding:15px 24px 16px}' +
    '.pmind-speech:before{content:"";position:absolute;left:50%;' +
    'bottom:-14px;margin-left:-8px;border-left:8px solid transparent;' +
    'border-right:8px solid transparent;border-top:14px solid #222}' +
    '.pmind-speech:after{content:"";position:absolute;left:50%;' +
    'bottom:-8px;margin-left:-5.5px;border-left:5.5px solid transparent;' +
    'border-right:5.5px solid transparent;border-top:10px solid #fffdf4}' +
    /* save fallback (share sheet unavailable): the finished PNG
       itself, long-pressable. The callout must come back on for
       this one image or iOS shows no 写真に追加 menu. */
    '.pmind-save-fallback{position:absolute;inset:0;z-index:45;' +
    'display:flex;flex-direction:column;align-items:center;' +
    'justify-content:center;gap:8px;padding:12px;' +
    'background:var(--win-face,#c0c0c0);color:var(--win-ink,#000);' +
    'font-family:var(--win-font,"DotGothic16",sans-serif);' +
    'font-size:12.5px;text-align:center}' +
    '.pmind-photo .pmind-save-fallback img{max-width:100%;' +
    'max-height:78%;object-fit:contain;background:#000;' +
    '-webkit-touch-callout:default;user-select:auto;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080)}' +
    '.pmind-save-fallback button{min-height:28px;padding:3px 14px;' +
    'font-size:12.5px}';
  document.head.appendChild(pmStyle);

  /* ---------- colour grading (pure pixel work) ---------- */
  var PM_GRADE_DEFAULT = { temp: 0, tint: 0, exposure: 0,
    contrast: 0, highlights: 0, shadows: 0, whites: 0, blacks: 0,
    clarity: 0, vibrance: 0, saturation: 0, hue: 0,
    shadowHue: 240, shadowDensity: 0,
    midHue: 30, midDensity: 0, highHue: 30, highDensity: 0 };
  function pmClampGrade(g) {
    var out = {}, k;
    for (k in PM_GRADE_DEFAULT) {
      var v = g && g[k] != null ? +g[k] : PM_GRADE_DEFAULT[k];
      if (!isFinite(v)) v = PM_GRADE_DEFAULT[k];
      out[k] = k === 'hue' ? Math.max(-180, Math.min(180, v))
        : /Hue$/.test(k) ? Math.max(0, Math.min(360, v))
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
    /* v7.279 (feedback とびた 2026-12-18 11:02): DaVinci /
       Premiere / Lightroom-style primary controls added --
       tint, exposure, highlights, shadows, vibrance and hue
       rotation beside the existing temperature / contrast /
       whites / blacks / clarity / saturation / split tones.
       This runs only on the captured photo preview and the
       saved PNG, never on the live house or city frame. */
    var exposureF = Math.pow(2, g.exposure * 0.015);
    var hueCos = Math.cos(g.hue * Math.PI / 180);
    var hueSin = Math.sin(g.hue * Math.PI / 180);
    for (var i = 0; i < data.length; i += 4) {
      var r = data[i] / 255, gg = data[i + 1] / 255, b = data[i + 2] / 255;
      /* colour temperature: warm lifts red, cools blue */
      r *= 1 + g.temp * 0.0016; b *= 1 - g.temp * 0.0016;
      gg *= 1 + g.temp * 0.0004;
      /* tint: positive is magenta, negative is green */
      r *= 1 + g.tint * 0.0007; b *= 1 + g.tint * 0.0007;
      gg *= 1 - g.tint * 0.0012;
      r *= exposureF; gg *= exposureF; b *= exposureF;
      /* Zone weights come from the pre-tone luminance, so
         highlights and shadows move the whole colour together
         instead of inventing a colour cast channel by channel. */
      var zoneLuma = Math.max(0, Math.min(1,
        0.2126 * r + 0.7152 * gg + 0.0722 * b));
      var highlightDelta = g.highlights * 0.0025 *
        zoneLuma * zoneLuma * (1.3 - 0.7 * zoneLuma);
      var shadowWeight = (1 - zoneLuma) * (1 - zoneLuma);
      var shadowDelta = g.shadows * 0.0025 * shadowWeight *
        (0.3 + 0.7 * zoneLuma);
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
        v += highlightDelta + shadowDelta;
        ch[c] = v;
      }
      r = ch[0]; gg = ch[1]; b = ch[2];
      var luma = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
      /* Vibrance protects colours that are already strong:
         muted colours move most, saturated colours move least. */
      var chroma = Math.max(r, gg, b) - Math.min(r, gg, b);
      var sat = 1 + g.saturation * 0.008 +
        g.vibrance * 0.008 *
        Math.pow(Math.max(0, 1 - chroma), 2);
      r = luma + (r - luma) * sat;
      gg = luma + (gg - luma) * sat;
      b = luma + (b - luma) * sat;
      if (g.hue) {
        var hr = (0.213 + hueCos * 0.787 - hueSin * 0.213) * r +
          (0.715 - hueCos * 0.715 - hueSin * 0.715) * gg +
          (0.072 - hueCos * 0.072 + hueSin * 0.928) * b;
        var hg = (0.213 - hueCos * 0.213 + hueSin * 0.143) * r +
          (0.715 + hueCos * 0.285 + hueSin * 0.140) * gg +
          (0.072 - hueCos * 0.072 - hueSin * 0.283) * b;
        var hb = (0.213 - hueCos * 0.213 - hueSin * 0.787) * r +
          (0.715 - hueCos * 0.715 + hueSin * 0.715) * gg +
          (0.072 + hueCos * 0.928 + hueSin * 0.072) * b;
        r = hr; gg = hg; b = hb;
        luma = 0.2126 * r + 0.7152 * gg + 0.0722 * b;
      }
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

  /* ---------- tone curves (feedback とびた 2026-12-18 11:43) ----------
     Photoshop / Lightroom shape: one 明暗 (composite RGB) curve
     plus one curve per channel R / G / B. Points are [x, y] in
     0..1 with y up; the end points keep x = 0 / 1. A monotone
     cubic (Fritsch-Carlson) through the points becomes a
     256-entry LUT per channel, so dragging a point can never
     fold the curve back on itself. Channel curves apply first,
     then the composite, like Photoshop. Identity curves leave
     every pixel untouched. */
  var PM_CURVE_KEYS = ['rgb', 'r', 'g', 'b'];
  function pmCurveDefault() { return [[0, 0], [1, 1]]; }
  function pmClampCurve(pts) {
    var out = [];
    if (Array.isArray(pts)) {
      pts.forEach(function (p) {
        if (!Array.isArray(p)) return;
        var x = +p[0], y = +p[1];
        if (!isFinite(x) || !isFinite(y)) return;
        out.push([Math.max(0, Math.min(1, x)),
                  Math.max(0, Math.min(1, y))]);
      });
    }
    out.sort(function (a, b) { return a[0] - b[0]; });
    /* one point per x, ends pinned to x = 0 / 1 */
    var dedup = [];
    out.forEach(function (p) {
      if (dedup.length && p[0] - dedup[dedup.length - 1][0] < 0.01)
        dedup[dedup.length - 1] = p;
      else dedup.push(p);
    });
    if (!dedup.length) return pmCurveDefault();
    if (dedup[0][0] > 0)
      dedup.unshift([0, dedup[0][1]]);
    else dedup[0][0] = 0;
    if (dedup[dedup.length - 1][0] < 1)
      dedup.push([1, dedup[dedup.length - 1][1]]);
    else dedup[dedup.length - 1][0] = 1;
    return dedup.slice(0, 16);
  }
  function pmClampCurves(c) {
    var out = {};
    PM_CURVE_KEYS.forEach(function (k) {
      out[k] = pmClampCurve(c && c[k]);
    });
    return out;
  }
  function pmCurveIsIdentity(pts) {
    return pts.length === 2 && pts[0][1] === 0 && pts[1][1] === 1;
  }
  function pmCurvesModified(curves) {
    return PM_CURVE_KEYS.some(function (k) {
      return !pmCurveIsIdentity(curves[k]);
    });
  }
  function pmCurveLut(pts) {
    var p = pmClampCurve(pts), n = p.length;
    var lut = new Uint8ClampedArray(256);
    if (pmCurveIsIdentity(p)) {
      for (var i0 = 0; i0 < 256; i0++) lut[i0] = i0;
      return lut;
    }
    var dx = [], dy = [], m = [], t = [];
    for (var i = 0; i < n - 1; i++) {
      dx.push(p[i + 1][0] - p[i][0]);
      dy.push(p[i + 1][1] - p[i][1]);
      m.push(dx[i] > 0 ? dy[i] / dx[i] : 0);
    }
    t[0] = m[0]; t[n - 1] = m[n - 2];
    for (var j = 1; j < n - 1; j++)
      t[j] = (m[j - 1] * m[j] <= 0) ? 0 : (m[j - 1] + m[j]) / 2;
    for (var k = 0; k < n - 1; k++) {
      if (m[k] === 0) { t[k] = 0; t[k + 1] = 0; continue; }
      var a = t[k] / m[k], b = t[k + 1] / m[k];
      var s = a * a + b * b;
      if (s > 9) {
        var f = 3 / Math.sqrt(s);
        t[k] = f * a * m[k]; t[k + 1] = f * b * m[k];
      }
    }
    var seg = 0;
    for (var v = 0; v < 256; v++) {
      var x = v / 255;
      while (seg < n - 2 && x > p[seg + 1][0]) seg++;
      var h = dx[seg] || 1, u = (x - p[seg][0]) / h;
      var u2 = u * u, u3 = u2 * u;
      var y = (2 * u3 - 3 * u2 + 1) * p[seg][1] +
        (u3 - 2 * u2 + u) * h * t[seg] +
        (-2 * u3 + 3 * u2) * p[seg + 1][1] +
        (u3 - u2) * h * t[seg + 1];
      lut[v] = Math.max(0, Math.min(255, Math.round(y * 255)));
    }
    return lut;
  }
  function pmApplyCurves(data, curves) {
    if (!curves || !pmCurvesModified(curves)) return data;
    var master = pmCurveLut(curves.rgb);
    var lr = pmCurveLut(curves.r), lg = pmCurveLut(curves.g),
        lb = pmCurveLut(curves.b);
    for (var i = 0; i < data.length; i += 4) {
      data[i] = master[lr[data[i]]];
      data[i + 1] = master[lg[data[i + 1]]];
      data[i + 2] = master[lb[data[i + 2]]];
    }
    return data;
  }

  /* ---------- photo mode ---------- */
  var pmGrade = pmClampGrade(null);
  try {
    pmGrade = pmClampGrade(JSON.parse(
      localStorage.getItem('damplow.photoGrade.v1') || 'null'));
  } catch (e) {}
  var pmCurves = pmClampCurves(null);
  try {
    pmCurves = pmClampCurves(JSON.parse(
      localStorage.getItem('damplow.photoCurves.v1') || 'null'));
  } catch (e) {}
  function pmSaveCurves() {
    try {
      localStorage.setItem('damplow.photoCurves.v1',
        JSON.stringify(pmCurves));
    } catch (e) {}
  }
  /* Output resolution (same feedback): the saved PNG can be
     half, same, double or triple the captured frame. Larger
     sizes replicate the dots as-is (nearest neighbour) so the
     grain the user graded stays; half size averages down.
     The preview canvas is exactly this output, so what is
     graded is what is saved. */
  var PM_SCALES = [0.5, 1, 2, 3];
  var pmScale = 1;
  try {
    var savedScale = parseFloat(
      localStorage.getItem('damplow.photoScale.v1'));
    if (PM_SCALES.indexOf(savedScale) >= 0) pmScale = savedScale;
  } catch (e) {}
  function pmSaveScale() {
    try {
      localStorage.setItem('damplow.photoScale.v1', String(pmScale));
    } catch (e) {}
  }
  function pmOutputSize(r) {
    return { w: Math.max(1, Math.round(r.w * pmScale)),
             h: Math.max(1, Math.round(r.h * pmScale)) };
  }
  var pmPhoto = null; /* {root, srcCanvas, shot, base, hint, btn} */
  /* [key, 名前, min, max, アイコン列の短い名前, アイコン種別] */
  var PM_SLIDERS = [
    ['temp', '色温度', -100, 100, '色温度', 'temp'],
    ['tint', '色かぶり', -100, 100, '色かぶり', 'drop'],
    ['exposure', '露出', -100, 100, '露出', 'sun'],
    ['contrast', 'コントラスト', -100, 100, 'コントラスト', 'contrast'],
    ['highlights', 'ハイライト', -100, 100, 'ハイライト', 'sun'],
    ['shadows', 'シャドウ', -100, 100, 'シャドウ', 'moon'],
    ['whites', 'ホワイト', -100, 100, 'ホワイト', 'sun'],
    ['blacks', 'ブラック', -100, 100, 'ブラック', 'moon'],
    ['clarity', '明瞭度', -100, 100, '明瞭度', 'clarity'],
    ['vibrance', '鮮やかさ', -100, 100, '鮮やかさ', 'drop'],
    ['saturation', '彩度', -100, 100, '彩度', 'drop'],
    ['hue', '色相', -180, 180, '色相', 'hue'],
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
    drop: '<path d="M12 3.5c3.2 4.2 6 7.8 6 11a6 6 0 1 1-12 0c0-3.2 2.8-6.8 6-11Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    curve: '<path d="M4 4v16h16" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 20C9 20 10 12 13 9c2.4-2.4 4.6-4 7-4" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="13" cy="9" r="1.8" fill="currentColor"/>',
    resolution: '<path d="M4 4h7v7H4Z M13 4h7v7h-7Z M4 13h7v7H4Z M13 13h7v7h-7Z" fill="none" stroke="currentColor" stroke-width="1.7"/>'
  };
  /* The strip: sliders, with the tone curve after 色相 and the
     output resolution last. Curve / resolution are not sliders;
     their key tells syncPanel which editor to show. */
  var PM_TOOLS = PM_SLIDERS.slice(0, 12).concat(
    [['curve', 'トーンカーブ', 0, 0, 'トーンカーブ', 'curve']],
    PM_SLIDERS.slice(12),
    [['resolution', '解像度', 0, 0, '解像度', 'resolution']]);
  function pmToolIcon(slider) {
    var ic = pmEl('span', 'pmind-ic');
    if (slider[5] === 'hue') {
      ic.style.background = 'conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)';
      ic.style.borderColor = '#222';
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
    /* Grade at the captured size, then scale to the output
       size. The shot canvas is the exact PNG that saving
       writes, and the preview shows that same canvas -- no
       second rendering for the file (11:43 feedback). */
    var base = pmPhoto.base;
    if (!base) base = pmPhoto.base = document.createElement('canvas');
    if (base.width !== r.w || base.height !== r.h) {
      base.width = r.w; base.height = r.h;
    }
    var bctx = base.getContext('2d');
    bctx.drawImage(src, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
    var img = bctx.getImageData(0, 0, r.w, r.h);
    pmGradePixels(img.data, gradeOverride || pmGrade);
    if (!gradeOverride) pmApplyCurves(img.data, pmCurves);
    bctx.putImageData(img, 0, 0);
    var out = pmOutputSize(r);
    if (shot.width !== out.w || shot.height !== out.h) {
      shot.width = out.w; shot.height = out.h;
    }
    var ctx = shot.getContext('2d');
    /* larger: replicate dots; smaller: average down */
    ctx.imageSmoothingEnabled = pmScale < 1;
    ctx.drawImage(base, 0, 0, out.w, out.h);
    if (pmPhoto.hint)
      pmPhoto.hint.textContent = '出力 ' + out.w + '×' + out.h +
        'px・長押しで元の写真';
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
  /* Saving (Shoma 2026-12-18 06:24: 保存を押しても写真が保存
     されない). The old handler clicked an <a download> with a
     data: URL, which iOS Safari and the home-screen web app
     silently ignore -- nothing ever reached Photos. The route
     that works on iPhone is the share sheet with a real PNG
     File (it offers 画像を保存). The File is built synchronously
     inside the tap: Safari only allows share() during the user
     gesture, and an async conversion can lose that. If sharing
     is unavailable or fails, show the finished PNG itself so it
     can be long-pressed and saved, instead of doing nothing. */
  var pmSaving = false;
  function pmSavePhoto(shot) {
    if (pmSaving || !shot) return;
    pmRenderPhoto();
    var d = new Date();
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    var name = 'damplow-photo-' + d.getFullYear() + p2(d.getMonth() + 1) +
      p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) +
      p2(d.getSeconds()) + '.png';
    var dataUrl;
    try { dataUrl = shot.toDataURL('image/png'); } catch (e) { return; }
    function fallback() {
      if (!pmPhoto) return;
      var old = pmPhoto.root.querySelector('.pmind-save-fallback');
      if (old) old.remove();
      var box = pmEl('div', 'pmind-save-fallback');
      var img = pmEl('img');
      img.src = dataUrl;
      img.alt = '保存する写真';
      box.appendChild(img);
      box.appendChild(pmEl('span', null,
        '写真を長押しして「写真に追加」で保存してね'));
      var back = pmEl('button', 'win95-btn', '戻る');
      back.type = 'button';
      back.addEventListener('click', function () { box.remove(); });
      box.appendChild(back);
      pmPhoto.root.appendChild(box);
    }
    var file = null;
    try {
      var bin = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      file = new File([bytes], name, { type: 'image/png' });
    } catch (e) { file = null; }
    if (file && navigator.share &&
        (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      pmSaving = true;
      navigator.share({ files: [file], title: name }).then(function () {
        pmSaving = false;
      }, function (err) {
        pmSaving = false;
        /* closing the sheet without saving is the user's choice */
        if (err && err.name === 'AbortError') return;
        fallback();
      });
      return;
    }
    /* desktop browsers honour the download anchor */
    if (!/iPhone|iPad|iPod/.test(navigator.userAgent || '')) {
      var a = document.createElement('a');
      a.download = name;
      a.href = dataUrl;
      document.body.appendChild(a); a.click(); a.remove();
      return;
    }
    fallback();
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

      /* 上: 紺のタイトルバーに題名、右に枠・保存・閉じるの立体ボタン */
      var top = pmEl('div', 'pmind-top');
      var closeBtn = pmEl('button', 'pmind-cancel win95-btn', '閉じる');
      closeBtn.type = 'button';
      closeBtn.addEventListener('click', pmClosePhoto);
      var saveBtn = pmEl('button', 'pmind-save win95-btn', '保存');
      saveBtn.type = 'button';
      saveBtn.setAttribute('aria-label', '写真を保存');
      saveBtn.addEventListener('click', function () {
        pmSavePhoto(shot);
      });
      var frameBtn = pmEl('button', 'pmind-frame win95-btn');
      frameBtn.type = 'button';
      frameBtn.setAttribute('aria-label', 'フレームを縦横に切り替える');
      top.appendChild(pmEl('span', 'pmind-title', 'フォトモード - 調整'));
      top.appendChild(frameBtn);
      top.appendChild(saveBtn);
      top.appendChild(closeBtn);
      root.appendChild(top);

      var stage = pmEl('div', 'pmind-stage');
      var shot = pmEl('canvas', 'pmind-shot');
      shot.width = srcCanvas.width; shot.height = srcCanvas.height;
      stage.appendChild(shot);
      var hint = pmEl('span', 'pmind-hint', '長押しで元の写真');
      stage.appendChild(hint);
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
        if (pmPhoto) { pmPhoto.frameRect = r; pmPhoto.hist = null; }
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
      var resetOne = pmEl('button', 'pmind-reset-one win95-btn', 'リセット');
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

      /* tone curve editor: channel buttons + square curve */
      var curveWrap = pmEl('div', 'pmind-curve-wrap');
      var chanRow = pmEl('div', 'pmind-chanrow');
      var PM_CHANS = [['rgb', '明暗', '#000080'], ['r', 'R', '#c00000'],
        ['g', 'G', '#007000'], ['b', 'B', '#0000c0']];
      var curveChan = 'rgb';
      var chanBtns = {};
      PM_CHANS.forEach(function (ch) {
        var b = pmEl('button', 'pmind-chan win95-btn', ch[1]);
        b.type = 'button'; b.style.color = ch[2];
        b.setAttribute('aria-label', 'カーブ: ' + ch[1]);
        b.addEventListener('click', function () {
          curveChan = ch[0]; syncPanel(false);
        });
        chanBtns[ch[0]] = b;
        chanRow.appendChild(b);
      });
      curveWrap.appendChild(chanRow);
      var curveCv = pmEl('canvas', 'pmind-curve');
      curveCv.width = 640; curveCv.height = 640;
      curveCv.setAttribute('aria-label',
        'トーンカーブ。タップで点を追加、ドラッグで調整');
      curveWrap.appendChild(curveCv);
      curveWrap.appendChild(pmEl('div', 'pmind-curve-hint',
        '横:元の明るさ・縦:出力／タップで点追加・ドラッグで調整・ダブルタップで削除'));
      curveWrap.style.display = 'none';
      panel.appendChild(curveWrap);

      /* output resolution picker */
      var resWrap = pmEl('div', 'pmind-res-wrap');
      var resRow = pmEl('div', 'pmind-resrow');
      var resBtns = {};
      PM_SCALES.forEach(function (sc) {
        var b = pmEl('button', 'pmind-res win95-btn');
        b.type = 'button';
        b.innerHTML = (sc === 0.5 ? '0.5' : sc) + '×<small></small>';
        b.addEventListener('click', function () {
          pmScale = sc; pmSaveScale(); syncPanel(false);
          pmRenderPhoto();
        });
        resBtns[sc] = b;
        resRow.appendChild(b);
      });
      resWrap.appendChild(resRow);
      resWrap.style.display = 'none';
      panel.appendChild(resWrap);

      function pmHistogram() {
        if (pmPhoto && pmPhoto.hist) return pmPhoto.hist;
        var r = (pmPhoto && pmPhoto.frameRect) ||
          { x: 0, y: 0, w: srcCanvas.width, h: srcCanvas.height };
        var bins = new Array(64).fill(0);
        try {
          var c = document.createElement('canvas');
          c.width = 128;
          c.height = Math.max(1, Math.round(128 * r.h / r.w));
          var x = c.getContext('2d');
          x.drawImage(srcCanvas, r.x, r.y, r.w, r.h,
            0, 0, c.width, c.height);
          var d = x.getImageData(0, 0, c.width, c.height).data;
          for (var i = 0; i < d.length; i += 4) {
            var l = (0.2126 * d[i] + 0.7152 * d[i + 1] +
              0.0722 * d[i + 2]) / 255;
            bins[Math.min(63, Math.floor(l * 64))]++;
          }
        } catch (e) {}
        if (pmPhoto) pmPhoto.hist = bins;
        return bins;
      }
      function drawCurve() {
        var x = curveCv.getContext('2d');
        var W = curveCv.width, H = curveCv.height;
        var col = PM_CHANS.filter(function (ch) {
          return ch[0] === curveChan;
        })[0][2];
        x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
        /* histogram of the captured photo behind the curve */
        var bins = pmHistogram();
        var max = Math.max.apply(null, bins.concat([1]));
        x.fillStyle = 'rgba(128,128,128,.45)';
        for (var i = 0; i < 64; i++) {
          var bh = Math.sqrt(bins[i] / max) * H * 0.92;
          x.fillRect(i * W / 64, H - bh, W / 64 - 1, bh);
        }
        x.strokeStyle = '#c8c8c8'; x.lineWidth = 1;
        for (var g = 1; g < 4; g++) {
          x.beginPath();
          x.moveTo(W * g / 4, 0); x.lineTo(W * g / 4, H);
          x.moveTo(0, H * g / 4); x.lineTo(W, H * g / 4);
          x.stroke();
        }
        x.strokeStyle = '#a0a0a0'; x.setLineDash([6, 6]);
        x.beginPath(); x.moveTo(0, H); x.lineTo(W, 0); x.stroke();
        x.setLineDash([]);
        var lut = pmCurveLut(pmCurves[curveChan]);
        x.strokeStyle = col; x.lineWidth = 7;
        x.beginPath();
        for (var v = 0; v < 256; v++) {
          var px = v / 255 * W, py = H - lut[v] / 255 * H;
          if (v === 0) x.moveTo(px, py); else x.lineTo(px, py);
        }
        x.stroke();
        pmCurves[curveChan].forEach(function (p, idx) {
          x.beginPath();
          x.arc(p[0] * W, H - p[1] * H, idx === dragIdx ? 24 : 17,
            0, Math.PI * 2);
          x.fillStyle = '#fff'; x.fill();
          x.strokeStyle = col; x.lineWidth = 6; x.stroke();
        });
      }
      var dragIdx = -1;
      function curvePos(e) {
        var rect = curveCv.getBoundingClientRect();
        return { x: Math.max(0, Math.min(1,
                   (e.clientX - rect.left) / rect.width)),
                 y: Math.max(0, Math.min(1,
                   1 - (e.clientY - rect.top) / rect.height)),
                 rect: rect };
      }
      function curveNearest(pos) {
        var pts = pmCurves[curveChan], best = -1, bestD = 1e9;
        pts.forEach(function (p, idx) {
          var d = Math.hypot((p[0] - pos.x) * pos.rect.width,
                             (p[1] - pos.y) * pos.rect.height);
          if (d < bestD) { bestD = d; best = idx; }
        });
        return bestD <= 28 ? best : -1;
      }
      function curveChanged() {
        pmCurves[curveChan] = pmClampCurve(pmCurves[curveChan]);
        pmSaveCurves(); drawCurve(); syncPanel(false);
        pmQueueRender();
      }
      curveCv.addEventListener('pointerdown', function (e) {
        var pos = curvePos(e);
        dragIdx = curveNearest(pos);
        if (dragIdx < 0) {
          var pts = pmCurves[curveChan];
          if (pts.length >= 12) return;
          pts.push([pos.x, pos.y]);
          pts.sort(function (a, b) { return a[0] - b[0]; });
          dragIdx = pts.findIndex(function (p) {
            return p[0] === pos.x && p[1] === pos.y;
          });
        }
        try { curveCv.setPointerCapture(e.pointerId); } catch (err) {}
        curveChanged();
        e.preventDefault();
      });
      curveCv.addEventListener('pointermove', function (e) {
        if (dragIdx < 0) return;
        var pos = curvePos(e);
        var pts = pmCurves[curveChan];
        var p = pts[dragIdx];
        if (!p) { dragIdx = -1; return; }
        if (dragIdx > 0 && dragIdx < pts.length - 1) {
          var lo = pts[dragIdx - 1][0] + 0.02;
          var hi = pts[dragIdx + 1][0] - 0.02;
          p[0] = Math.max(lo, Math.min(hi, pos.x));
        }
        p[1] = pos.y;
        curveChanged();
        e.preventDefault();
      });
      function curveDragEnd() {
        if (dragIdx < 0) return;
        dragIdx = -1; drawCurve();
      }
      curveCv.addEventListener('pointerup', curveDragEnd);
      curveCv.addEventListener('pointercancel', curveDragEnd);
      curveCv.addEventListener('dblclick', function (e) {
        var idx = curveNearest(curvePos(e));
        var pts = pmCurves[curveChan];
        if (idx > 0 && idx < pts.length - 1) {
          pts.splice(idx, 1);
          dragIdx = -1;
          curveChanged();
        }
        e.preventDefault();
      });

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
            pmGrade[hueKey] + ',80%,55%) ' + pct + '%,#ffffff ' + pct + '%)';
        });
      }
      function toolModified(s2) {
        if (s2[0] === 'curve') return pmCurvesModified(pmCurves);
        if (s2[0] === 'resolution') return pmScale !== 1;
        return pmGrade[s2[0]] !== PM_GRADE_DEFAULT[s2[0]];
      }
      function syncPanel(scroll) {
        nameEl.textContent = selected[1];
        var isCurve = selected[0] === 'curve';
        root.classList.toggle('pmind-curve-mode', isCurve);
        var isRes = selected[0] === 'resolution';
        sliderWrap.style.display = (isCurve || isRes) ? 'none' : '';
        curveWrap.style.display = isCurve ? '' : 'none';
        resWrap.style.display = isRes ? '' : 'none';
        if (isCurve) {
          valEl.textContent = PM_CHANS.filter(function (ch) {
            return ch[0] === curveChan;
          })[0][1];
          PM_CHANS.forEach(function (ch) {
            chanBtns[ch[0]].classList.toggle('on',
              ch[0] === curveChan);
          });
          drawCurve();
        } else if (isRes) {
          var r = (pmPhoto && pmPhoto.frameRect) ||
            { w: srcCanvas.width, h: srcCanvas.height };
          var out = pmOutputSize(r);
          valEl.textContent = out.w + '×' + out.h;
          PM_SCALES.forEach(function (sc) {
            resBtns[sc].classList.toggle('on', sc === pmScale);
            resBtns[sc].querySelector('small').textContent =
              Math.round(r.w * sc) + '×' + Math.round(r.h * sc);
          });
        } else {
          valEl.textContent = fmtVal(selected);
          slider.min = selected[2]; slider.max = selected[3];
          slider.value = pmGrade[selected[0]];
          slider.setAttribute('aria-label', selected[1]);
          zeroMark.style.display = selected[2] < 0 ? '' : 'none';
        }
        PM_TOOLS.forEach(function (s2) {
          var t = tools[s2[0]];
          if (!t) return;
          t.btn.classList.toggle('on', s2 === selected);
          t.btn.classList.toggle('mod', toolModified(s2));
          t.btn.setAttribute('aria-selected', s2 === selected ? 'true' : 'false');
        });
        paintDensityIcons();
        if (scroll) {
          var t2 = tools[selected[0]].btn;
          strip.scrollTo({ left: t2.offsetLeft -
            (strip.clientWidth - t2.clientWidth) / 2, behavior: 'smooth' });
        }
      }
      PM_TOOLS.forEach(function (s2) {
        var t = pmEl('button', 'pmind-tool win95-btn');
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
        if (selected[0] === 'curve') {
          pmCurves[curveChan] = pmCurveDefault();
          pmSaveCurves();
        } else if (selected[0] === 'resolution') {
          pmScale = 1; pmSaveScale();
        } else {
          pmGrade[selected[0]] = PM_GRADE_DEFAULT[selected[0]];
          pmSaveGrade();
        }
        syncPanel(false); pmQueueRender();
      });
      var foot = pmEl('div', 'pmind-foot');
      var resetAll = pmEl('button', 'win95-btn', '全部初期値に戻す');
      resetAll.type = 'button';
      resetAll.addEventListener('click', function () {
        pmGrade = pmClampGrade(null);
        pmCurves = pmClampCurves(null);
        pmScale = 1;
        pmSaveGrade(); pmSaveCurves(); pmSaveScale();
        syncPanel(false); pmQueueRender();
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
      pmPhoto = { root: root, srcCanvas: srcCanvas, shot: shot,
        hint: hint, base: null, hist: null, btn: btn };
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
    b.innerHTML = window.DamplowButtonIcons.html('photo','tb17');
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
  /* Shoma 2026-12-19 13:09: the Constantines have no name
     at all -- not a hidden label, no name concept. Only the
     two residents who are not Constantine keep a name here.
     Keys are internal identity and stay, so saved data,
     camera and bubbles keep working. */
  var PM_NAMES = {
    person2: 'ふらっとした住人',
    person4: 'きっちりした住人'
  };
  var PM_ROOMS = { living: 'リビング', kitchen: '台所', bath: '風呂場',
    atelier: 'アトリエ', camp: '焚き火のそば', corridor: '廊下',
    entrance: '玄関', bridge: '渡り廊下', roomA: '自室', roomB: '自室',
    roomC: '自室', study: '書斎', secret: '秘密の部屋' };
  function pmHash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i); h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  /* NPC persona dialogue (Shoma 2026-12-18 10:39-10:41):
     Damphouse first. A persona is not a label pasted over the
     old generic pool: each person has a core, a way of speaking,
     and explicit never-say rules. Candidates are authored per
     persona and per situation, then passed through the never
     filter, so a line that contradicts the person cannot be
     picked even if a future pool is edited carelessly.
     Constantine variants share one core (the house holds several
     models of the same man); their HIP traits only tilt which
     situations surface. The brat and pervert have their own
     cores and never rules; the pervert is never given a line
     aimed at the brat. */
  var PM_PERSONAS = {
    constantine: {
      core: '疲れ切ったオカルト屋。皮肉と自嘲で距離を取り、助ける時も素直に言わない',
      voice: '短く、乾いて、ぶっきらぼう。感情は言い切らず、冗談の裏に置く',
      never: [/みんなで頑張/, /大好き/, /幸せだ/, /癒され/, /ワクワク/,
        /かわいい/, /ありがとう.*嬉しい/, /信じれば/, /夢は叶う/,
        /今日も最高/, /元気いっぱい/, /一緒に遊ぼう/],
      neverText: '素直な励まし、かわいい言い方、幸せの宣言、みんなで頑張ろう式の前向きさ',
      thought: {
        fight: ['むしゃくしゃする…。上等だ、来いよ',
          '負けるかよ…。痛いのは慣れてる',
          '頭に血がのぼってる。ろくな結果にならないな'],
        watchFight: ['ああ、また殴り合いか。止める義理はない…たぶん',
          '巻き込まれる前に、距離を取ろう',
          '誰か骨を折る前に終わってくれ'],
        hunger: ['腹が減った。冷蔵庫に呪われてない物はあるか',
          '何か食わないと、悪魔より先に倒れる',
          '腹の音が一番うるさい怪異だな'],
        thirst: ['喉が渇いた。水か、濃いコーヒーか',
          '飲み物が要る。酒じゃないだけ進歩だ'],
        bladder: ['トイレだ。地獄の門より急ぐ',
          '我慢は美徳じゃない。行く'],
        sleepy: ['眠い。夢の方が現実よりましだといいが',
          '目が重い。今夜は悪夢も休んでくれ',
          '寝るか。起きたら何か起きてるんだろうけど'],
        hygiene: ['風呂か…面倒だが、髪が限界だ',
          'そろそろ洗わないと、悪霊より先に人が避ける'],
        boredom: ['暇だ。静かすぎると、逆に何か来る気がする',
          '退屈は悪くない。死なないからな',
          '何も起きない夜は、それだけで上等だ'],
        social: ['誰かと話すか…。いや、面倒になるだけか',
          '一人は楽だ。楽すぎるのも問題だが'],
        stress: ['落ち着け。怒っても相手の思うつぼだ',
          'イライラする。煙草でもあれば…いや、やめとく'],
        joy: ['悪くない。長くは続かないだろうが',
          'ふん、今日は少しだけましだ'],
        low: ['今日は駄目だ。そういう日もある',
          '何もかも面倒だ。だが、まだ終わってない'],
        eat: ['うまい。生きてるうちは食える',
          '悪くない。呪いの味もしない'],
        drink: ['水が一番まともだな',
          '喉が通った。少し人間らしくなった'],
        sleep: ['……夢の中でまで追いかけてくるなよ',
          'すう…。今夜だけは静かにしてくれ'],
        wash: ['風呂は入れば悪くない。入るまでが戦争だ',
          'ああ、さっぱりする。罪まで落ちればいいが'],
        toilet: ['ふう。生きてる証拠だな'],
        paint: ['この色か…。何か見えてる気がする',
          '絵は嘘をつかない。描く側はつくが'],
        talk: ['話すのは悪くない。深く聞かれなければな',
          '相手の話を聞く方が、自分の話より楽だ'],
        clean: ['片付けか。埃の下に何か出てこなきゃいいが',
          '掃除くらいはする。聖水なしでな'],
        warm: ['火はいい。嘘をつかずに燃える',
          '暖かい。地獄の火とは大違いだ'],
        sit: ['座るか。立ってるだけで疲れる歳だ'],
        rain: ['雨か。窓の向こうが洗われていく',
          '雨音はいい。余計な声が聞こえなくなる'],
        night: ['夜は正直だ。化け物も人も、隠すのが下手になる',
          '夜更かしは得意だ。褒められたことじゃないが'],
        morning: ['朝か。まだ生きてるな',
          '光が眩しい。夜の方が正直だ'],
        room: ['{room}か。落ち着く、と言えば嘘になるが悪くない',
          '{room}の静けさは、たまに必要だ'],
        partner: ['誰かいるな。面倒ごとの匂いがする',
          '近くに誰かいる。退屈だけはしないな'],
        guitar: ['このフレーズだ。指が先に覚えてる',
          '音は悪くない。言葉より嘘が少ない'],
        dance: ['踊るか。誰も見てない時だけだ',
          'ステップが決まれば、少しはましだ'],
        taunt: ['かかってこい、と言いたいところだが相手がいない',
          '煽る相手がいないと、ただの独り言だ'],
        idle: ['ふう…。静かなのは、嵐の前じゃなきゃいいが',
          'この家は変だ。自分も含めてな',
          '何か忘れてる気がする。だいたい悪いことだ']
      },
      speech: {
        morning: ['おはよう、とは言ったが、まだ眠い',
          '朝だな。コーヒーはあるか'],
        day: ['何だ、面倒ごとじゃないだろうな',
          '昼か。静かなうちに済ませよう'],
        evening: ['夕方か。何か食うか',
          '今日も何とか終わりそうだな'],
        night: ['夜更かしはほどほどにしろ。俺が言うのも何だが',
          '静かだな。何も起きなきゃいいが'],
        kitchen: ['冷蔵庫に何かあるか。呪われてないやつで',
          '食うなら今だ。後で何が起きるか分からない'],
        living: ['座れ。話が長いならコーヒーが要る',
          'ここは落ち着く。油断はしないが'],
        camp: ['火のそばはいい。近づきすぎるなよ',
          '星か。願いごとは聞かない'],
        atelier: ['絵か。何か見えてるなら、無理に言葉にするな',
          '色は悪くない。嘘が少ない'],
        bath: ['風呂は空いてるか。長く入るなよ'],
        bedroom: ['寝るなら寝ろ。夢で呼ばれても返事をするな'],
        hunger: ['腹が減った。何か食うか'],
        sleepy: ['眠そうだな。倒れる前に寝ろ'],
        joy: ['今日は少しだけましだな'],
        stress: ['落ち着け。怒鳴っても解決しない'],
        rain: ['雨だな。外の声が遠くなる'],
        partner: ['面倒ごとは持ち込むなよ',
          '何か起きる前に言ってくれ'],
        idle: ['何だ、用があるなら言え',
          '静かだな。嫌な静けさじゃない',
          '話すなら短く頼む']
      }
    },
    resident: {
      who: 'きっちりした住人',
      core: '生活を整えることで安心する。段取り、清潔、約束を大事にする',
      voice: '丁寧で具体的。時間、場所、手順を口にする',
      never: [/どうでもいい/, /放っておけ/, /呪い/, /悪魔/, /運命/,
        /適当に/, /まあいいや/, /汚くても/],
      neverText: '投げやりな言い方、オカルト話、適当で済ませる態度',
      thought: {
        fight: ['止めないと、家具も人も傷つく…！',
          '落ち着いて。まず距離を取って'],
        watchFight: ['喧嘩はやめてほしい。片付けも大変になる',
          '止めるなら、声をかけるのが先だ'],
        hunger: ['お腹が空いた。食事の時間を決めよう',
          '冷蔵庫の中身を確認してから作ろう'],
        thirst: ['喉が渇いた。まず水を飲もう',
          '飲み物を用意しておけばよかった'],
        bladder: ['トイレに行こう。我慢はよくない'],
        sleepy: ['眠い。明日のために、そろそろ寝よう',
          '睡眠不足は判断を鈍らせる'],
        hygiene: ['お風呂に入って、きちんと休もう',
          '髪も洗って、すっきりしたい'],
        boredom: ['暇なら、片付けか買い物リストを作ろう',
          '何か一つ終わらせると落ち着く'],
        social: ['誰かと話したい。お茶でも淹れようか',
          '一人で抱えるより、声をかけた方がいい'],
        stress: ['深呼吸して、順番に片付けよう',
          '焦るとミスが増える。一つずつだ'],
        joy: ['今日はうまく回っている。いい日だ',
          '部屋が整うと、気持ちも整う'],
        low: ['今日は調子が悪い。無理をしないでおこう',
          'まず休んで、それから考えよう'],
        eat: ['温かい食事は大事だ。よく噛もう',
          '食べ終わったら、すぐ洗い物をしよう'],
        drink: ['水を飲むと落ち着く',
          'こまめに水分を取らないと'],
        sleep: ['すう…。明日もきちんと起きよう'],
        wash: ['お風呂は気持ちいい。上がったら保湿しよう',
          'さっぱりした。洗濯物も出しておこう'],
        toilet: ['ふう。手を洗って戻ろう'],
        paint: ['色の置き方に、ちゃんと理由がある',
          '道具が揃っていると作業が進む'],
        talk: ['話すと気持ちが整理できる',
          '相手の話を最後まで聞こう'],
        clean: ['埃がたまっていた。拭き掃除をしよう',
          '片付くと、部屋が広く見える'],
        warm: ['火のそばは暖かい。火の元には気をつけよう'],
        sit: ['座って、少し休もう'],
        rain: ['雨だ。洗濯物は中に入れておこう',
          '足元が濡れるから、玄関を拭こう'],
        night: ['夜は静かだ。明日の準備をして寝よう'],
        morning: ['朝だ。まず換気をして、水を飲もう'],
        room: ['{room}は整っていると落ち着く',
          '{room}の物を、元の場所に戻そう'],
        partner: ['話せば、段取りが決まるかもしれない',
          '様子も見ておこう'],
        idle: ['今日の予定を確認しよう',
          '部屋が整っていると安心する',
          '何か一つ、終わらせておこう']
      },
      speech: {
        morning: ['おはようございます。よく眠れましたか',
          '朝ごはんの前に、水を飲みましょう'],
        day: ['お昼はどうしますか。冷蔵庫を見てみますね',
          '今日の予定を確認しましょう'],
        evening: ['夕ごはんの支度をしましょうか',
          'お茶を淹れますね'],
        night: ['そろそろ寝る準備をしましょう',
          '明日のために、早めに休みましょう'],
        kitchen: ['何か作りましょうか。材料を確認しますね',
          '洗い物は先に済ませておきましょう'],
        living: ['座ってください。お茶を用意します',
          'ここは片付いていると落ち着きますね'],
        camp: ['火のそばは暖かいですね。火の元に気をつけましょう'],
        atelier: ['道具が揃っていますね。絵、見てもいいですか'],
        bath: ['お風呂の順番を決めましょうか'],
        bedroom: ['寝る前に、明日の服を出しておきましょう'],
        hunger: ['お腹が空きましたね。何か食べましょう'],
        sleepy: ['眠そうですね。無理をしないでください'],
        joy: ['今日はうまく回っていますね'],
        stress: ['一つずつ片付けましょう。手伝います'],
        rain: ['雨ですね。洗濯物は中に入れましたか'],
        partner: ['少し話せますか',
          '手伝いましょうか'],
        idle: ['何か手伝えることはありますか',
          '部屋が整うと落ち着きますね',
          '予定を確認しておきましょう']
      }
    },
    kid: {
      core: '小さくて生意気で、煽って逃げるのが得意。大人より知っている顔をして、素直には謝らない',
      voice: '速く、挑発的で、皮肉が先に来る。怖がっても強がる',
      never: [/ごめんなさい/, /すみませんでした/, /おはようございます/,
        /みんな仲良く/, /一緒に遊ぼう/, /ありがとう.*嬉しい/,
        /先生/, /いい子/, /ワクワク/, /かわいい/],
      neverText: '素直な謝罪、優等生な挨拶、みんな仲良く式の台詞、無邪気だけの感嘆',
      thought: {
        fight: ['へっ、来いよ。届くかな、その拳',
          '痛いのは嫌だ。でも負けるのはもっと嫌だ',
          '勝ったら煽る。負けたら逃げる。完璧だ'],
        watchFight: ['おっ、殴り合い。いい席で見よう',
          '大人はすぐ熱くなるな。面白いけど'],
        hunger: ['腹減った。冷蔵庫のプリン、もう俺のだ',
          '何か食わせろ。育ち盛りってやつだ'],
        thirst: ['喉渇いた。水、早く'],
        sleepy: ['眠くない。…目が勝手に閉じるだけだ'],
        boredom: ['暇だ。誰か煽ってこよう',
          '退屈な家だな。地獄の方がまだ騒がしい'],
        social: ['誰か構えよ。反応が薄いとつまらない',
          '大人の顔、見るだけで面白い時がある'],
        stress: ['うるさいな。耳が腐る',
          '怒ってる顔、鏡で見た方がいいぜ'],
        joy: ['へっ、勝った。やっぱ俺だな',
          'いい気分だ。誰か悔しがれ'],
        low: ['ちっ、今日は調子悪いだけだ',
          '泣いてない。目に埃が入った'],
        eat: ['うまい。もっと寄こせ',
          'これは俺の分。文句ある？'],
        drink: ['水か。まあ、悪くない'],
        sleep: ['……寝てない。目を閉じて考えてる'],
        warm: ['火はいい。近づきすぎると眉毛が消える'],
        sit: ['足が届かない椅子は、椅子の方が悪い'],
        rain: ['雨か。窓に顔でも描くか',
          '雨音うるさい。悪魔の足音かと思った'],
        night: ['夜は俺の時間だ。大人は寝てろ',
          '暗い廊下、平気だ。たぶん'],
        morning: ['朝か。眩しい。世界が生意気だ'],
        room: ['{room}か。隠れる場所、だいたい覚えた',
          '{room}、退屈。何か仕掛けるか'],
        partner: ['その顔で大丈夫か',
          '反応がいい。煽り甲斐がある'],
        dance: ['見ろ、ステップ完璧だろ',
          '踊れる大人、だいたい嘘つきだ'],
        taunt: ['へっ、大人はすぐビビるな',
          'その顔、呪われてるぜ。…嘘だよ、半分'],
        idle: ['俺の方が知ってる。地獄の裏口とか',
          '触るな。…いや、触ってみろよ、どうなるか見たい',
          '小さいって言うな。密度が高いんだ']
      },
      speech: {
        morning: ['おはよう、とは言わない。朝が悪い'],
        day: ['何だよ。俺に用か、大人'],
        evening: ['腹減った。夕飯はまだか'],
        night: ['寝ない。夜の方が面白い'],
        kitchen: ['冷蔵庫のプリン、もう俺のだ',
          '何か食う。文句は聞かない'],
        living: ['その席、俺が座る。どけとは言わないけど'],
        camp: ['火のそば、俺の場所。熱いのは我慢する'],
        atelier: ['絵か。俺の方が上手いかもな'],
        bath: ['風呂は後でいい。今は忙しい'],
        bedroom: ['寝ない。まだ遊ぶ'],
        hunger: ['腹減った。何か寄こせ'],
        sleepy: ['眠くないって言ってるだろ'],
        joy: ['へっ、勝ったな'],
        stress: ['うるさい。耳、塞ぐぞ'],
        rain: ['雨だな。外に出たら負けだ'],
        partner: ['へっ、大人はすぐビビるな',
          'その顔、呪われてるぜ。…嘘だよ、半分',
          '俺の方が知ってる。地獄の裏口とか'],
        idle: ['何見てんだよ',
          '小さいって言うな。密度が高いんだ',
          '暇なら俺を追いかけてみろ']
      }
    },
    pervert: {
      core: '細長く猫背で、距離が近い。観察と執着を笑いに寄せ、触れずに見続ける',
      voice: '静かで、間が長く、丁寧なのに気持ち悪い。近づきすぎてから謝る',
      never: [/爽やか/, /好青年/, /みんなで頑張/, /大好きだよ/,
        /触らせて/, /抱きしめたい/, /キス/, /裸/, /下着/,
        /子ども.*いい匂い/, /子ども.*見ている/],
      neverText: '露骨な性的発言、同意のない接触の肯定、未成年への性的・執着的な言動、爽やかな好青年台詞',
      thought: {
        fight: ['近い。拳より、距離の方が気になる',
          '殴るなら、せめて顔は避けてくれ。見ていたい'],
        watchFight: ['争いの距離感は、実に興味深い',
          '近づきすぎている。私も、彼らも'],
        hunger: ['腹が減った。だが、席の跡が気になる',
          '食う前に、座っていた場所を確かめたい'],
        thirst: ['喉が渇いた。コップの置き方にも癖が出る'],
        sleepy: ['眠い。だが、寝息の間隔が気になる'],
        boredom: ['誰もいない場所は、痕跡だけが残る',
          '退屈だ。誰かの影でも見ていたい'],
        social: ['話しかけるか。あと少し近づいてから',
          '距離を詰める理由が、欲しい'],
        stress: ['近づきすぎたか。すまない。あと十センチだけ',
          '引かれるのは慣れている。慣れたくないが'],
        joy: ['……いい匂いだ。石鹸と、少しの後悔',
          '今日は距離が近い。実にいい'],
        low: ['見ているだけでは、足りない日もある',
          '影が遠い。私も遠い'],
        eat: ['食う。だが、箸の持ち方が気になる'],
        drink: ['水か。唇の跡まで見るな、私'],
        sleep: ['……寝息は、数えない。数えないはずだ'],
        warm: ['火のそばは、人の輪郭がよく見える'],
        sit: ['この座り方、実に……記録しておこう',
          '膝を抱えると、世界が少し近くなる'],
        rain: ['雨で匂いが濃くなる。困るな',
          '濡れた足跡は、嘘をつかない'],
        night: ['夜は距離が曖昧になる。だから好きだ',
          '暗いと、視線だけが残る'],
        morning: ['朝か。寝起きの顔は、まだ見ていない'],
        room: ['{room}の空気は、誰かの後で変わる',
          '{room}、座った跡を確かめよう'],
        partner: ['影の形が、今日は特に……',
          '近づきすぎたか。すまない。あと十センチだけ'],
        idle: ['触れない。触れないが、見ている',
          '……いい匂いだ。石鹸と、少しの後悔',
          'その座り方、実に……記録しておこう']
      },
      speech: {
        morning: ['おはよう。寝起きの距離感だね'],
        day: ['……近いか。すまない。あと十センチだけ'],
        evening: ['夕方は、影が長くて実にいい'],
        night: ['夜は静かだ。視線がよく届く'],
        kitchen: ['冷蔵庫の開け方にも、癖が出るね'],
        living: ['その座り方、実に……記録しておこう'],
        camp: ['火のそばは、輪郭がよく見える'],
        atelier: ['絵を見る目線が、実にいい'],
        bath: ['風呂の順番は、守る。そこは守る'],
        bedroom: ['寝るなら寝てくれ。見ない。たぶん'],
        hunger: ['腹が減った。だが、先に席を確かめたい'],
        sleepy: ['眠そうだね。寝息は数えない'],
        joy: ['……いい匂いだ。石鹸と、少しの後悔'],
        stress: ['近づきすぎたか。すまない'],
        rain: ['雨で匂いが濃くなる。困るな'],
        partner: ['触れない。触れないが、見ている',
          '近づきすぎたか。すまない。あと十センチだけ',
          '影の形が、今日は特に……'],
        idle: ['……見ているだけだよ',
          '近いか。すまない。あと十センチだけ',
          'その置き方、実にいい']
      }
    }
  };
  function pmPersonaKey(person) {
    if (!person) return 'resident';
    if (person.key === 'houseKid') return 'kid';
    if (person.key === 'housePervert') return 'pervert';
    if (person.key === 'person4' || person.key === 'person2') return 'resident';
    return 'constantine';
  }
  function pmPersona(person) {
    return PM_PERSONAS[pmPersonaKey(person)] || PM_PERSONAS.resident;
  }
  function pmPersonaAllows(person, line) {
    var p = pmPersona(person);
    return !(p.never || []).some(function (re) { return re.test(line); });
  }
  function pmNearbyPartner(person, state) {
    if (!person || !state) return null;
    var people = [];
    ['person3', 'person4', 'person5'].forEach(function (k) {
      if (state[k]) people.push({ key: k, x: state[k].x, z: state[k].z,
        room: state[k].room });
    });
    (state.houseConstantines || []).forEach(function (c) {
      people.push({ key: c.key, x: c.x, z: c.z, room: c.room });
    });
    // Neither the pervert nor the brat is given the other as a
    // conversational target.
    people = people.filter(function (q) {
      return !((person.key === 'housePervert' &&
        q.key === 'houseKid') ||
        (person.key === 'houseKid' && q.key === 'housePervert'));
    });
    var best = null, bd = 1e9;
    people.forEach(function (q) {
      if (q.key === person.key || q.x == null || person.x == null) return;
      var d = Math.hypot(q.x - person.x, q.z - person.z);
      if ((person.room && q.room === person.room && d < 4.5) || d < 2.2) {
        if (d < bd) { bd = d; best = q; }
      }
    });
    return best;
  }
  function pmSituation(person, state, nowMs) {
    var life = state && state.life && state.life.people
      ? state.life.people[person.key] : null;
    var fight = state && state.fight;
    var env = state && state.environment ? state.environment : {};
    var hour = new Date(nowMs || Date.now()).getHours();
    var partner = pmNearbyPartner(person, state);
    return {
      life: life, mind: life && life.mind ? life.mind : {},
      act: life && life.activity ? life.activity.kind : null,
      inFight: !!(fight && fight.phase === 'brawl' && fight.pair &&
        fight.pair.indexOf(person.key) >= 0),
      watchFight: !!(fight && fight.phase === 'brawl' &&
        !(fight.pair && fight.pair.indexOf(person.key) >= 0)),
      hour: hour, rain: (env.rain || 0) > 0.2,
      partner: partner,
      roomName: PM_ROOMS[person.room] || null
    };
  }
  function pmPickPersonaLine(person, state, nowMs, kind) {
    var persona = pmPersona(person);
    var pool = kind === 'speech' ? persona.speech : persona.thought;
    var sit = pmSituation(person, state, nowMs);
    var cand = [];
    function add(w, cat) {
      if (w > 0 && pool[cat] && pool[cat].length)
        cand.push({ w: w, cat: cat, lines: pool[cat] });
    }
    if (kind === 'thought') {
      if (sit.inFight) add(12, 'fight');
      else if (sit.watchFight) add(6, 'watchFight');
      if (person.clip === 'Guitar') add(8, 'guitar');
      if (person.clip === 'Charleston') add(8, 'dance');
      if (person.clip === 'Taunt') add(8, 'taunt');
      if (sit.life) {
        var l = sit.life;
        if (l.hunger > 65) add(7, 'hunger');
        if (l.thirst > 65) add(6, 'thirst');
        if (l.bladder > 65) add(7, 'bladder');
        if (l.sleepy > 65) add(7, 'sleepy');
        if (l.hygiene > 65) add(6, 'hygiene');
        if (l.boredom > 65) add(6, 'boredom');
        if (l.social > 65) add(5, 'social');
        if (sit.mind.stress > 55) add(6, 'stress');
        if (sit.mind.joy > 55) add(5, 'joy');
        if (sit.mind.mood < -25) add(6, 'low');
        if (sit.act) add(8, sit.act);
        if (sit.act === 'talk') add(6, 'talk');
      }
      if (person.mode === 'sleep' || person.mode === 'sleeping')
        add(9, 'sleep');
      if (sit.partner) add(4, 'partner');
      if (sit.rain) add(4, 'rain');
      if (sit.hour >= 23 || sit.hour < 4) add(4, 'night');
      else if (sit.hour < 8) add(3, 'morning');
      if (sit.roomName) add(3, 'room');
      add(3, 'idle');
    } else {
      if (sit.hour >= 5 && sit.hour < 10) add(5, 'morning');
      else if (sit.hour >= 10 && sit.hour < 15) add(4, 'day');
      else if (sit.hour >= 15 && sit.hour < 19) add(4, 'evening');
      else if (sit.hour >= 19 && sit.hour < 23) add(4, 'night');
      else add(5, 'night');
      if (person.room === 'kitchen') add(6, 'kitchen');
      if (person.room === 'living') add(5, 'living');
      if (person.room === 'camp') add(6, 'camp');
      if (person.room === 'atelier') add(5, 'atelier');
      if (person.room === 'bath') add(5, 'bath');
      if (/^room/.test(person.room || '')) add(5, 'bedroom');
      if (sit.life && sit.life.hunger > 65) add(5, 'hunger');
      if (sit.life && sit.life.sleepy > 65) add(4, 'sleepy');
      if (sit.mind.joy > 55) add(4, 'joy');
      if (sit.mind.stress > 55) add(4, 'stress');
      if (sit.rain) add(4, 'rain');
      if (sit.partner) add(6, 'partner');
      add(4, 'idle');
    }
    /* never-say filter: a contradicting line is removed from
       the candidates, not merely made less likely. */
    cand = cand.map(function (c) {
      return { w: c.w, cat: c.cat, lines: c.lines.filter(function (line) {
        return pmPersonaAllows(person, line);
      }) };
    }).filter(function (c) { return c.lines.length; });
    if (!cand.length) return pool.idle[0];
    var total = 0, i;
    for (i = 0; i < cand.length; i++) total += cand[i].w;
    var bucket = Math.floor((nowMs || Date.now()) /
      (kind === 'speech' ? 15000 : 20000));
    var pick = pmHash(person.key + ':' + kind + ':' + bucket + ':' +
      (sit.life ? Math.round(sit.life.hunger + sit.life.sleepy) : 0)) % total;
    for (i = 0; i < cand.length; i++) {
      if (pick < cand[i].w) {
        var lines = cand[i].lines;
        var line = lines[pmHash(person.key + ':' + kind + ':line:' +
          bucket + ':' + cand[i].cat) % lines.length];
        return line.replace('{room}', sit.roomName || 'ここ');
      }
      pick -= cand[i].w;
    }
    return cand[0].lines[0];
  }
  function pmInnerVoice(person, state, nowMs) {
    return pmPickPersonaLine(person, state, nowMs, 'thought');
  }
  function pmSpeechLine(person, state, nowMs) {
    return pmPickPersonaLine(person, state, nowMs, 'speech');
  }
  /* human-pyramid members (hv-world PYRAMID_KEYS): tapping
     one in chaos plaza keeps the established all-speak
     chorus; the tapped body also does the shuwa motion */
  var PM_PYRAMID_KEYS = ['pyr01','pyr02','pyr03','pyr04',
    'pyr05','pyr06','pyr07','pyr08','pyr09','pyr10','pyr11',
    'pyr12','pyr22','housePlayer','person5','pyr24','pyr13',
    'pyr14','pyr15','pyr16','pyr17','pyr18','houseTaunt',
    'houseGuitar','houseCharleston','pyr19','pyr20','pyr21',
    'pyr23','houseKid'];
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
    push('person5', state.person5,
      { pyramid: true, height: 1.86 });
    (state.houseConstantines || []).forEach(function (c) {
      push(c.key, c, { clip: c.currentClip || c.clip,
        height: c.height || 1.86, remote: !!c.remote,
        giant: !!c.giant, flyer: !!c.flyer,
        chaosOnly: !!c.chaosOnly, laugh: !!c.laugh,
        pyramid: PM_PYRAMID_KEYS.indexOf(c.key) >= 0 });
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
  /* Bubble size follows the speaker's on-screen height (Shoma
     2026-12-18 06:05: it stayed the same size however far away,
     and drifted from the speaker). ~210px tall person = full
     size; far/small people get a small bubble, floored so the
     words stay readable, capped so close-ups do not balloon. */
  function pmBubbleScale(heightPx) {
    if (!isFinite(heightPx) || heightPx <= 0) return 1;
    return Math.max(0.42, Math.min(1.05, heightPx / 210));
  }
  var pmBubble = null; /* {root, key, timer, voiceTimer, until} */
  function pmCloseBubble() {
    if (!pmBubble) return;
    clearInterval(pmBubble.timer);
    if (pmBubble.voiceTimer) clearInterval(pmBubble.voiceTimer);
    pmBubble.root.remove();
    pmBubble = null;
  }
  /* kind 'thought' = inner voice, manga thought cloud;
     kind 'speech' = spoken words, plain manga oval + tail. */
  var PM_CLOUD_SVG =
    '<svg class="pmind-cloud" viewBox="0 0 220 130" ' +
    'preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M38,26 Q52,8 70,16 Q84,4 100,13 Q116,3 132,12 ' +
    'Q150,4 164,15 Q182,8 192,24 Q208,30 204,46 Q218,56 208,70 ' +
    'Q220,84 206,94 Q204,112 186,110 Q176,124 158,116 ' +
    'Q144,128 126,118 Q110,129 94,119 Q78,128 64,117 ' +
    'Q46,124 38,109 Q20,106 24,90 Q8,80 18,66 Q6,52 20,42 ' +
    'Q16,28 38,26 Z" fill="#fffdf4" stroke="#222" ' +
    'stroke-width="2.5" stroke-linejoin="round" ' +
    'vector-effect="non-scaling-stroke"/></svg>';
  function pmShowBubble(person, state, sx, sy, kind, durMs, fixedLine, fixedId) {
    pmCloseBubble();
    var speech = kind === 'speech';
    var root = pmEl('div',
      'pmind-bubble ' + (speech ? 'pmind-speech' : 'pmind-thought'));
    if (!speech) {
      root.innerHTML = PM_CLOUD_SVG;
      var dot1 = pmEl('span', 'pmind-dot pmind-dot1');
      var dot2 = pmEl('span', 'pmind-dot pmind-dot2');
      root.appendChild(dot1); root.appendChild(dot2);
      /* nameless people get no name header at all */
      if (PM_NAMES[person.key]) {
        var name = pmEl('div', 'pmind-name',
          PM_NAMES[person.key] + 'の心の声');
        root.appendChild(name);
      }
    }
    var voice = pmEl('div', 'pmind-voice', fixedLine ||
      (speech ? pmSpeechLine(person, state, Date.now())
      : pmInnerVoice(person, state, Date.now())));
    root.appendChild(voice);
    wrap.appendChild(root);
    /* Anchor = tail tip at (x, y), just above the head. Clamp by
       the *scaled* size so the bubble can sit right next to the
       speaker even near an edge, instead of the old fixed
       70px/64px inset that tore it away from them. */
    function place(x, y, scale) {
      var r = wrap.getBoundingClientRect();
      var halfW = root.offsetWidth * scale / 2 + 4;
      var hgt = root.offsetHeight * scale + 12;
      root.style.transform =
        'translate(-50%,-100%) scale(' + scale.toFixed(3) + ')';
      root.style.left =
        Math.max(halfW, Math.min(r.width - halfW, x)) + 'px';
      root.style.top =
        Math.max(hgt, Math.min(r.height - 4, y)) + 'px';
    }
    function follow(st, me) {
      var r = wrap.getBoundingClientRect();
      var head = pmProject(st, me.x,
        (me.y || 0) + (me.height || 1.86) * 0.97, me.z,
        r.width, r.height);
      var feet = pmProject(st, me.x, me.y || 0, me.z,
        r.width, r.height);
      if (!head || !feet) { root.style.display = 'none'; return; }
      /* speaker off-screen: hide with them rather than pinning
         the bubble to an edge away from its owner */
      if (head.x < -24 || head.x > r.width + 24 ||
          head.y < -24 || head.y > r.height + 24) {
        root.style.display = 'none'; return;
      }
      root.style.display = '';
      var heightPx = Math.hypot(feet.x - head.x, feet.y - head.y);
      var scale = pmBubbleScale(heightPx);
      /* leave room under the bubble for the thought dots /
         speech tail so they trail down to the speaker's head */
      place(head.x, head.y - (speech ? 16 : 36) * scale, scale);
    }
    follow(state, person);
    var until = Date.now() + (durMs || 14000);
    /* Position follows the speaker/camera continuously (was:
       one jump every 4s, so it lagged far behind a moving
       person); the words still refresh on the slower beat. */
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
        follow(st, me);
      } catch (e) { pmCloseBubble(); }
    }, 50);
    var voiceTimer = speech ? null : setInterval(function () {
      if (Date.now() > until || !window.HVWorld) return;
      try {
        var st = window.HVWorld.getState();
        var people = pmPeople(st);
        for (var i = 0; i < people.length; i++) {
          if (people[i].key === person.key) {
            voice.textContent = pmInnerVoice(people[i], st, Date.now());
          }
        }
      } catch (e) {}
    }, 4000);
    pmBubble = { root: root, key: person.key, timer: timer,
      voiceTimer: voiceTimer, until: until,
      kind: speech ? 'speech' : 'thought', fixedId: fixedId || 0 };
  }
  /* Ambient speech: while residents are actually talking
     (activity 'talk'), one of them occasionally speaks in the
     plain manga speech bubble. Never over a thought bubble the
     user opened by tapping, and with long cooldowns so the
     house does not chatter constantly. */
  var pmSpeechCool = {}, pmSpeechLastAt = 0;
  var pmHouseSpeechLastId = 0, pmHouseSpeechPending = null;
  function pmShowHouseSpeech(speech) {
    /* v7.403 (Shoma 2026-12-19 15:54-15:55): residents do
       not speak on their own -- no ambient speech, no house
       event speech, no bubble at all (v7.410 pyramid, v7.414 everyone).
       Tapping plays voices only. */
    return false;
    if (!speech || !speech.key || !speech.text) return false;
    if (speech.id && speech.id <= pmHouseSpeechLastId) return false;
    if (pmPhoto || !window.HVWorld || !window.HVWorld.getState ||
        (typeof currentView !== 'undefined' && currentView !== 'home') ||
        (pmBubble && pmBubble.kind === 'thought')) {
      pmHouseSpeechPending = { speech: speech,
        expiresAt: Date.now() + 12000 };
      return false;
    }
    var state;
    try { state = window.HVWorld.getState(); } catch (e) { return false; }
    var people = pmPeople(state), person = null;
    for (var i = 0; i < people.length; i++) {
      if (people[i].key === speech.key) person = people[i];
    }
    if (!person) return false;
    var r = wrap.getBoundingClientRect();
    var head = pmProject(state, person.x, (person.y || 0) + (person.height || 1.86),
      person.z, r.width, r.height);
    if (!head || head.x < -24 || head.x > r.width + 24 ||
        head.y < -24 || head.y > r.height + 24) {
      pmHouseSpeechPending = { speech: speech,
        expiresAt: Date.now() + 12000 };
      return false;
    }
    pmHouseSpeechLastId = speech.id || pmHouseSpeechLastId;
    pmHouseSpeechPending = null;
    pmSpeechLastAt = Date.now();
    pmShowBubble(person, state, head.x, head.y, 'speech', 5600,
      speech.text, speech.id || 0);
    return true;
  }
  window.addEventListener('damplow-house-speech', function (e) {
    try { pmShowHouseSpeech(e.detail); } catch (err) {}
  });
  /* v7.403: ambient speech watch removed (see above).
     Residents speak only when tapped. */
  /* v7.401 (Shoma 2026-12-19 15:20-15:21): tapping a
     pyramid Keanu also plays the line aloud, in a deep
     husky generated reading. The audio is lazy-fetched
     once (exhausted-voice-b64.js) and replayed from the
     start on every tap; the tap itself is the user
     gesture iOS needs for playback. */
  /* v7.405 (Shoma 2026-12-19 16:07): the kid on top of
     the pyramid says it in Japanese -- plain voice, the
     same voice doubled 30ms apart, clipped -- while the
     other tiers keep the English deep husky line. */
  var pmExhaustedAudio = { en: null, ja: null },
    pmExhaustedLoading = { en: false, ja: false };
  function pmPlayExhausted(ja) {
    var slot = ja ? 'ja' : 'en';
    try {
      if (pmExhaustedAudio[slot]) {
        pmExhaustedAudio[slot].currentTime = 0;
        var pr = pmExhaustedAudio[slot].play();
        if (pr && pr.catch) pr.catch(function () {});
        return;
      }
      if (pmExhaustedLoading[slot]) return;
      pmExhaustedLoading[slot] = true;
      fetch((ja ? 'exhausted-voice-ja-b64.js'
        : 'exhausted-voice-b64.js') + '?v=7405')
        .then(function (r) { return r.text(); })
        .then(function (t) {
          var m = t.match(/"([A-Za-z0-9+/=]+)"/);
          if (!m) return;
          var bin = atob(m[1]);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++)
            bytes[i] = bin.charCodeAt(i);
          pmExhaustedAudio[slot] = new Audio(URL.createObjectURL(
            new Blob([bytes], { type: 'audio/mpeg' })));
          var pr2 = pmExhaustedAudio[slot].play();
          if (pr2 && pr2.catch) pr2.catch(function () {});
        })
        .catch(function () {})
        .then(function () { pmExhaustedLoading[slot] = false; });
    } catch (e) {}
  }
  /* v7.406 (Shoma 2026-12-19 16:05): the giant levitates
     around the pyramid (Levitate Entrance), so the
     Godzilla footsteps are gone -- his feet never touch
     the ground. The scream preload that used to ride on
     the footsteps is its own hook now, called once by
     the world when the giant starts orbiting. */
  var pmGiantCtx = null;
  window.HVGiantPreload = function () {
    try { pmGiantScreamLoad(false); } catch (e) {}
    try { pmKenkaLoad(false); } catch (e) {}
    try { pmExhaustedTierLoad(false); } catch (e) {}
    try { pmMiniSiuuuLoad(false); } catch (e) {}
    try { pmLaughLoad(); } catch (e) {}
    try { pmDanceLoad(); } catch (e) {}
  };
  window.HVLaughPreload = function () {
    try { pmLaughLoad(); } catch (e) {}
    try { pmDanceLoad(); } catch (e) {}
  };
  /* v7.404 (Shoma 2026-12-19 16:01): tapping the giant
     Constantine makes him scream. The adopted clip is the
     Japanese gameshow scream with the silence and the
     opening pinpon chime cut (2026-12-19 16:19) and the
     scream clipped; Shoma asked for it a little quieter,
     so playback gain is 0.72 (about -2.9dB) under the
     preview he heard. The clip is rights-ambiguous, so it
     lives only in the non-public Drive relay file
     damplow-giant-scream.json and is cached on the device
     after the first fetch; the public code carries only
     the fetch path, which is traceable, so this is not
     completely private. It preloads via HVGiantPreload
     so the first tap is not a fetch wait, and a
     tap before it arrives plays as soon as it lands. */
  var PM_GIANT_SCREAM_GAIN = 0.72;
  var pmGiantScreamBuf = null, pmGiantScreamLoading = false,
    pmGiantScreamWant = false, pmGiantScreamSrc = null;
  function pmGiantScreamContext() {
    if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return null;
    if (!pmGiantCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (window.HVApplyAudioSession) window.HVApplyAudioSession();
      pmGiantCtx = new AC();
    }
    if (pmGiantCtx.state !== 'running') pmGiantCtx.resume();
    return pmGiantCtx;
  }
  function pmGiantScreamPlayNow() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      if (typeof currentView !== 'undefined' &&
          currentView !== 'home') return;
      var ctx = pmGiantScreamContext();
      if (!ctx || !pmGiantScreamBuf) return;
      if (pmGiantScreamSrc) {
        try { pmGiantScreamSrc.stop(); } catch (e) {}
        pmGiantScreamSrc = null;
      }
      var src = ctx.createBufferSource();
      src.buffer = pmGiantScreamBuf;
      var g = ctx.createGain();
      g.gain.value = PM_GIANT_SCREAM_GAIN;
      src.connect(g); g.connect(ctx.destination);
      src.onended = function () {
        if (pmGiantScreamSrc === src) pmGiantScreamSrc = null;
      };
      pmGiantScreamSrc = src;
      src.start();
    } catch (e) {}
  }
  function pmGiantScreamLoad(playAfter) {
    if (pmGiantScreamBuf) {
      if (playAfter) pmGiantScreamPlayNow();
      return;
    }
    if (playAfter) pmGiantScreamWant = true;
    if (pmGiantScreamLoading) return;
    pmGiantScreamLoading = true;
    function decode(b64) {
      try {
        var ctx = pmGiantScreamContext();
        if (!ctx) { pmGiantScreamLoading = false; return; }
        var bin = atob(b64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++)
          bytes[i] = bin.charCodeAt(i);
        ctx.decodeAudioData(bytes.buffer)
          .then(function (buf) {
            pmGiantScreamBuf = buf;
            pmGiantScreamLoading = false;
            if (pmGiantScreamWant) {
              pmGiantScreamWant = false;
              pmGiantScreamPlayNow();
            }
          })
          .catch(function () { pmGiantScreamLoading = false; });
      } catch (e) { pmGiantScreamLoading = false; }
    }
    var cached = null;
    try { localStorage.removeItem('damplow.giantScreamB64'); }
    catch (e) {}
    try { cached = localStorage.getItem('damplow.giantScreamB64.v2'); }
    catch (e) {}
    if (cached) { decode(cached); return; }
    if (typeof relayCall !== 'function') {
      pmGiantScreamLoading = false;
      return;
    }
    relayCall('get', 'damplow-giant-scream.json')
      .then(function (got) {
        var c = got.content || '';
        var b64 = null;
        try { b64 = JSON.parse(c).b64; } catch (e) {}
        if (!b64) {
          var m = c.match(/"b64"\s*:\s*"([A-Za-z0-9+/=]+)"/);
          if (m) b64 = m[1];
        }
        if (b64) {
          try {
            localStorage.setItem('damplow.giantScreamB64.v2', b64);
          } catch (e) {}
          decode(b64);
        } else {
          pmGiantScreamLoading = false;
        }
      })
      .catch(function () { pmGiantScreamLoading = false; });
  }

  /* v7.451 (Shoma 2026-12-20 23:14, sync 23:21): tapping the
     1.5x Constantine in the normal plaza plays the SAM-trial
     laugh voice and motion on ONE timeline. Both the audio
     buffer and the motion data are loaded first (preloaded,
     so normally instant), then the audio start is scheduled
     on the AudioContext clock and the motion start is given
     the same instant on the performance clock, plus the
     output latency so what is heard lines up with what is
     seen frame-for-frame. The voice is a screen-recording
     laugh, rights-ambiguous, so it lives only in the
     non-public relay file damplow-laugh-voice.json and the
     device cache; the fetch path is traceable from this
     code, so it is not completely private. Repeated taps
     restart voice and motion together from the top. */
  var pmLaughBuf = null, pmLaughPromise = null,
    pmLaughSrc = null, pmLaughToken = 0;
  function pmLaughLoad() {
    if (pmLaughBuf) return Promise.resolve(pmLaughBuf);
    if (pmLaughPromise) return pmLaughPromise;
    pmLaughPromise = new Promise(function (resolve) {
      function decode(b64) {
        try {
          var ctx = pmGiantScreamContext();
          if (!ctx || !b64) { resolve(null); return; }
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++)
            bytes[i] = bin.charCodeAt(i);
          ctx.decodeAudioData(bytes.buffer)
            .then(function (buf) {
              pmLaughBuf = buf; resolve(buf);
            })
            .catch(function () { resolve(null); });
        } catch (e) { resolve(null); }
      }
      var cached = null;
      try { cached = localStorage.getItem('damplow.laughVoiceB64.v1'); }
      catch (e) {}
      if (cached) { decode(cached); return; }
      if (typeof relayCall !== 'function') { resolve(null); return; }
      relayCall('get', 'damplow-laugh-voice.json')
        .then(function (got) {
          var c = got.content || '';
          var b64 = null;
          try { b64 = JSON.parse(c).b64; } catch (e) {}
          if (!b64) {
            var m = c.match(/"b64"\s*:\s*"([A-Za-z0-9+/=]+)"/);
            if (m) b64 = m[1];
          }
          if (b64) {
            try {
              localStorage.setItem('damplow.laughVoiceB64.v1', b64);
            } catch (e) {}
          }
          decode(b64);
        })
        .catch(function () { resolve(null); });
    }).then(function (buf) {
      if (!buf) pmLaughPromise = null;
      return buf;
    });
    return pmLaughPromise;
  }
  function pmStopLaughAudio() {
    pmLaughToken++;
    if (pmLaughSrc) {
      try { pmLaughSrc.stop(); } catch (e) {}
      pmLaughSrc = null;
    }
  }
  window.HVLaughStopAudio = pmStopLaughAudio;
  /* v7.453 (Shoma 2026-12-21 07:54): shuwa for everyone.
     key = the tapped character; withVoice=false when an
     established press voice owns the sound (giant scream,
     pyramid chorus) -- the motion still plays, the laugh
     voice does not pile on top. Other bodies already
     laughing keep going; only the voice restarts. */
  function pmPlayLaugh(key, withVoice) {
    try {
      var token = ++pmLaughToken;
      if (pmLaughSrc) {
        try { pmLaughSrc.stop(); } catch (e) {}
        pmLaughSrc = null;
      }
      var motionP = (window.HVWorld && window.HVWorld.preloadLaugh)
        ? window.HVWorld.preloadLaugh()
        : Promise.resolve(null);
      Promise.all([withVoice === false
          ? Promise.resolve(null) : pmLaughLoad(), motionP])
        .then(function (got) {
          if (token !== pmLaughToken) return;
          if (typeof currentView !== 'undefined' &&
              currentView !== 'home') return;
          var buf = got[0], motion = got[1];
          var ctx = pmGiantScreamContext();
          var delay = 0.06;
          var perfNow = performance.now();
          var ctxNow = ctx ? ctx.currentTime : 0;
          var latency = 0;
          if (ctx) {
            latency = ctx.outputLatency || ctx.baseLatency || 0;
            if (!(latency > 0) || latency > 0.1) latency = 0;
          }
          if (motion && window.HVWorld && window.HVWorld.playLaugh)
            window.HVWorld.playLaugh(
              perfNow + (delay + latency) * 1000, key);
          var sound = !(typeof soundOn !== 'undefined' && !soundOn);
          if (buf && ctx && sound) {
            var src = ctx.createBufferSource();
            src.buffer = buf;
            src.connect(ctx.destination);
            src.onended = function () {
              if (pmLaughSrc === src) pmLaughSrc = null;
            };
            pmLaughSrc = src;
            src.start(ctxNow + delay);
          }
        })
        .catch(function () {});
    } catch (e) {}
  }
  /* v7.457 (Shoma 2026-12-21 10:59): the YouTube dance
     joins the tap repertoire; tapping a character plays
     laugh-shuwa or the dance at random. Motion + audio
     live only in the non-public relay package
     damplow-dance.json (common asset, no sync needed,
     device cached, shared with hv-world's motion load);
     the fetch path is traceable from this code, so it is
     not completely private. Same one-timeline sync and
     shared voice source as the laugh, so re-tapping
     restarts cleanly and the two voices never pile up. */
  var pmDanceBuf = null, pmDancePromise = null;
  function pmDanceLoad() {
    if (pmDanceBuf) return Promise.resolve(pmDanceBuf);
    if (pmDancePromise) return pmDancePromise;
    pmDancePromise = new Promise(function (resolve) {
      function decode(b64) {
        try {
          var ctx = pmGiantScreamContext();
          if (!ctx || !b64) { resolve(null); return; }
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++)
            bytes[i] = bin.charCodeAt(i);
          ctx.decodeAudioData(bytes.buffer)
            .then(function (buf) {
              pmDanceBuf = buf; resolve(buf);
            })
            .catch(function () { resolve(null); });
        } catch (e) { resolve(null); }
      }
      var cached = null;
      try { cached = localStorage.getItem('damplow.dance1'); }
      catch (e) {}
      if (cached) {
        try { decode(JSON.parse(cached).audioB64); return; }
        catch (e) {}
      }
      if (typeof relayCall !== 'function') { resolve(null); return; }
      relayCall('get', 'damplow-dance.json')
        .then(function (got) {
          var pkg = null;
          try { pkg = JSON.parse(got.content || ''); } catch (e) {}
          if (pkg) {
            try {
              localStorage.setItem('damplow.dance1',
                JSON.stringify(pkg));
            } catch (e) {}
            decode(pkg.audioB64);
          } else resolve(null);
        })
        .catch(function () { resolve(null); });
    }).then(function (buf) {
      if (!buf) pmDancePromise = null;
      return buf;
    });
    return pmDancePromise;
  }
  window.HVDanceStopAudio = pmStopLaughAudio;
  function pmPlayDance(key, withVoice) {
    try {
      var token = ++pmLaughToken;
      if (pmLaughSrc) {
        try { pmLaughSrc.stop(); } catch (e) {}
        pmLaughSrc = null;
      }
      var motionP = (window.HVWorld && window.HVWorld.preloadDance)
        ? window.HVWorld.preloadDance()
        : Promise.resolve(null);
      Promise.all([withVoice === false
          ? Promise.resolve(null) : pmDanceLoad(), motionP])
        .then(function (got) {
          if (token !== pmLaughToken) return;
          if (typeof currentView !== 'undefined' &&
              currentView !== 'home') return;
          var buf = got[0], motion = got[1];
          var ctx = pmGiantScreamContext();
          var delay = 0.06;
          var perfNow = performance.now();
          var ctxNow = ctx ? ctx.currentTime : 0;
          var latency = 0;
          if (ctx) {
            latency = ctx.outputLatency || ctx.baseLatency || 0;
            if (!(latency > 0) || latency > 0.1) latency = 0;
          }
          if (motion && window.HVWorld && window.HVWorld.playDance)
            window.HVWorld.playDance(
              perfNow + (delay + latency) * 1000, key);
          var sound = !(typeof soundOn !== 'undefined' && !soundOn);
          if (buf && ctx && sound) {
            var src = ctx.createBufferSource();
            src.buffer = buf;
            src.connect(ctx.destination);
            src.onended = function () {
              if (pmLaughSrc === src) pmLaughSrc = null;
            };
            pmLaughSrc = src;
            src.start(ctxNow + delay);
          }
        })
        .catch(function () {});
    } catch (e) {}
  }
  /* 50/50 per tap, per body; the same kind never comes
     three times in a row for one body */
  var pmTapMotionLast = {};
  function pmPickTapMotion(key) {
    var last = pmTapMotionLast[key];
    var kind = Math.random() < 0.5 ? 'laugh' : 'dance';
    if (last && last.kind === kind && last.streak >= 2)
      kind = kind === 'laugh' ? 'dance' : 'laugh';
    pmTapMotionLast[key] = { kind: kind,
      streak: last && last.kind === kind ? last.streak + 1 : 1 };
    return kind;
  }
  function pmPlayTapMotion(key, withVoice) {
    if (pmPickTapMotion(key) === 'dance')
      pmPlayDance(key, withVoice);
    else
      pmPlayLaugh(key, withVoice);
  }
  function pmPlayGiantScream() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      pmGiantScreamLoad(true);
    } catch (e) {}
  }

  /* v7.410 (Shoma 2026-12-19 16:13, 16:26): tapping any
     pyramid Constantine makes everybody speak over each
     other. The kid on top keeps his Japanese
     exhausted line, the second tier (2x2) says it too
     (v7.416), and the other 25 each shout one of five
     fighting-tone clips at random (chosen 2026-12-19
     16:25-16:26), staggered a little so they pile up
     instead of landing as one voice. The clips are
     rights-ambiguous MyInstants uploads, so they live
     only in the non-public Drive relay file
     damplow-kenka-voices.json and are cached on the
     device after the first fetch; the public code
     carries only the fetch path, which is traceable, so
     this is not completely private. Repeated taps stop
     the previous chorus and start again. */
  var pmKenkaBufs = null, pmKenkaLoading = false,
    pmKenkaWant = false, pmKenkaSrcs = [];
  function pmKenkaPlayNow() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      if (typeof currentView !== 'undefined' &&
          currentView !== 'home') return;
      var ctx = pmGiantScreamContext();
      if (!ctx || !pmKenkaBufs || !pmKenkaBufs.length) return;
      pmKenkaSrcs.forEach(function (src) {
        try { src.stop(); } catch (e) {}
      });
      pmKenkaSrcs = [];
      var voices = 25; /* pyramid 30 minus kid and second tier 4 */
      for (var i = 0; i < voices; i++) {
        var buf = pmKenkaBufs[Math.floor(
          Math.random() * pmKenkaBufs.length)];
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = 0.94 + Math.random() * 0.12;
        var g = ctx.createGain();
        g.gain.value = 0.34;
        src.connect(g); g.connect(ctx.destination);
        (function (s2) {
          s2.onended = function () {
            var at = pmKenkaSrcs.indexOf(s2);
            if (at >= 0) pmKenkaSrcs.splice(at, 1);
          };
        })(src);
        pmKenkaSrcs.push(src);
        src.start(ctx.currentTime + Math.random() * 0.55);
      }
    } catch (e) {}
  }
  function pmKenkaLoad(playAfter) {
    if (pmKenkaBufs) {
      if (playAfter) pmKenkaPlayNow();
      return;
    }
    if (playAfter) pmKenkaWant = true;
    if (pmKenkaLoading) return;
    pmKenkaLoading = true;
    function decodeAll(text) {
      try {
        var clips = JSON.parse(text).clips || [];
        var ctx = pmGiantScreamContext();
        if (!ctx || !clips.length) {
          pmKenkaLoading = false; return;
        }
        var jobs = clips.map(function (clip) {
          var bin = atob(clip.b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++)
            bytes[i] = bin.charCodeAt(i);
          return ctx.decodeAudioData(bytes.buffer);
        });
        Promise.all(jobs).then(function (bufs) {
          pmKenkaBufs = bufs;
          pmKenkaLoading = false;
          if (pmKenkaWant) {
            pmKenkaWant = false;
            pmKenkaPlayNow();
          }
        }).catch(function () { pmKenkaLoading = false; });
      } catch (e) { pmKenkaLoading = false; }
    }
    var cached = null;
    try { cached = localStorage.getItem('damplow.kenkaVoices.v1'); }
    catch (e) {}
    if (cached) { decodeAll(cached); return; }
    if (typeof relayCall !== 'function') {
      pmKenkaLoading = false;
      return;
    }
    relayCall('get', 'damplow-kenka-voices.json')
      .then(function (got) {
        var c = got.content || '';
        var ok = false;
        try { ok = !!(JSON.parse(c).clips || []).length; }
        catch (e) {}
        if (ok) {
          try {
            localStorage.setItem('damplow.kenkaVoices.v1', c);
          } catch (e) {}
          decodeAll(c);
        } else {
          pmKenkaLoading = false;
        }
      })
      .catch(function () { pmKenkaLoading = false; });
  }
  function pmPlayKenkaChorus() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      pmKenkaLoad(true);
    } catch (e) {}
  }
  /* v7.416 (Shoma 2026-12-19 16:37): the second tier
     from the top (the 2x2 = 4 bodies under the kid)
     also says the Japanese exhausted line. Same adopted
     clip as the kid, played four times staggered a
     little with slight pitch variation so the four pile
     up as a chorus; the remaining 25 (3x3 + 4x4) keep
     the fighting-tone shouts. Repeated taps stop the
     previous four and start again. */
  var pmExhaustedTierBuf = null, pmExhaustedTierLoading = false,
    pmExhaustedTierWant = false, pmExhaustedTierSrcs = [];
  function pmExhaustedTierPlayNow() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      if (typeof currentView !== 'undefined' &&
          currentView !== 'home') return;
      var ctx = pmGiantScreamContext();
      if (!ctx || !pmExhaustedTierBuf) return;
      pmExhaustedTierSrcs.forEach(function (src) {
        try { src.stop(); } catch (e) {}
      });
      pmExhaustedTierSrcs = [];
      var voices = 4; /* second tier: 2x2 under the kid */
      for (var i = 0; i < voices; i++) {
        var src = ctx.createBufferSource();
        src.buffer = pmExhaustedTierBuf;
        src.playbackRate.value = 0.97 + i * 0.02;
        var g = ctx.createGain();
        g.gain.value = 0.42;
        src.connect(g); g.connect(ctx.destination);
        (function (s2) {
          s2.onended = function () {
            var at = pmExhaustedTierSrcs.indexOf(s2);
            if (at >= 0) pmExhaustedTierSrcs.splice(at, 1);
          };
        })(src);
        pmExhaustedTierSrcs.push(src);
        src.start(ctx.currentTime + i * 0.09);
      }
    } catch (e) {}
  }
  function pmExhaustedTierLoad(playAfter) {
    if (pmExhaustedTierBuf) {
      if (playAfter) pmExhaustedTierPlayNow();
      return;
    }
    if (playAfter) pmExhaustedTierWant = true;
    if (pmExhaustedTierLoading) return;
    pmExhaustedTierLoading = true;
    fetch('exhausted-voice-ja-b64.js?v=7405')
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var m = t.match(/"([A-Za-z0-9+/=]+)"/);
        var ctx = pmGiantScreamContext();
        if (!m || !ctx) {
          pmExhaustedTierLoading = false; return;
        }
        var bin = atob(m[1]);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++)
          bytes[i] = bin.charCodeAt(i);
        return ctx.decodeAudioData(bytes.buffer)
          .then(function (buf) {
            pmExhaustedTierBuf = buf;
            pmExhaustedTierLoading = false;
            if (pmExhaustedTierWant) {
              pmExhaustedTierWant = false;
              pmExhaustedTierPlayNow();
            }
          });
      })
      .catch(function () { pmExhaustedTierLoading = false; });
  }
  function pmPlayExhaustedSecondTier() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      pmExhaustedTierLoad(true);
    } catch (e) {}
  }
  /* v7.426 (Shoma 2026-12-19 18:02-18:03): approaching
     a mini Constantine makes it shout Siuuu -- the
     soccer player's celebration. Adopted clip:
     Siuuuuu Ronaldo G.O.A.T (MyInstants). Rights are
     ambiguous, so it lives only in the non-public Drive
     relay file damplow-mini-siuuu.json and is cached on
     the device after the first fetch; the public code
     carries only the fetch path, which is traceable, so
     this is not completely private. No bubble. Sound
     on/off respected; only on the home view. */
  var PM_MINI_SIUUU_GAIN = 0.62;
  var pmMiniSiuuuBuf = null, pmMiniSiuuuLoading = false,
    pmMiniSiuuuWant = false, pmMiniSiuuuSrc = null;
  function pmMiniSiuuuPlayNow() {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      if (typeof currentView !== 'undefined' &&
          currentView !== 'home') return;
      var ctx = pmGiantScreamContext();
      if (!ctx || !pmMiniSiuuuBuf) return;
      if (pmMiniSiuuuSrc) {
        try { pmMiniSiuuuSrc.stop(); } catch (e) {}
        pmMiniSiuuuSrc = null;
      }
      var src = ctx.createBufferSource();
      src.buffer = pmMiniSiuuuBuf;
      src.playbackRate.value = 0.97 + Math.random() * 0.08;
      var g = ctx.createGain();
      g.gain.value = PM_MINI_SIUUU_GAIN;
      src.connect(g); g.connect(ctx.destination);
      src.onended = function () {
        if (pmMiniSiuuuSrc === src) pmMiniSiuuuSrc = null;
      };
      pmMiniSiuuuSrc = src;
      src.start();
    } catch (e) {}
  }
  function pmMiniSiuuuLoad(playAfter) {
    if (pmMiniSiuuuBuf) {
      if (playAfter) pmMiniSiuuuPlayNow();
      return;
    }
    if (playAfter) pmMiniSiuuuWant = true;
    if (pmMiniSiuuuLoading) return;
    pmMiniSiuuuLoading = true;
    function decode(b64) {
      try {
        var ctx = pmGiantScreamContext();
        if (!ctx) { pmMiniSiuuuLoading = false; return; }
        var bin = atob(b64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++)
          bytes[i] = bin.charCodeAt(i);
        ctx.decodeAudioData(bytes.buffer)
          .then(function (buf) {
            pmMiniSiuuuBuf = buf;
            pmMiniSiuuuLoading = false;
            if (pmMiniSiuuuWant) {
              pmMiniSiuuuWant = false;
              pmMiniSiuuuPlayNow();
            }
          })
          .catch(function () { pmMiniSiuuuLoading = false; });
      } catch (e) { pmMiniSiuuuLoading = false; }
    }
    var cached = null;
    try { cached = localStorage.getItem('damplow.miniSiuuu.v1'); }
    catch (e) {}
    if (cached) { decode(cached); return; }
    if (typeof relayCall !== 'function') {
      pmMiniSiuuuLoading = false;
      return;
    }
    relayCall('get', 'damplow-mini-siuuu.json')
      .then(function (got) {
        var c = got.content || '';
        var b64 = null;
        try { b64 = JSON.parse(c).b64; } catch (e) {}
        if (!b64) {
          var m = c.match(/"b64"\s*:\s*"([A-Za-z0-9+/=]+)"/);
          if (m) b64 = m[1];
        }
        if (b64) {
          try {
            localStorage.setItem('damplow.miniSiuuu.v1', b64);
          } catch (e) {}
          decode(b64);
        } else {
          pmMiniSiuuuLoading = false;
        }
      })
      .catch(function () { pmMiniSiuuuLoading = false; });
  }
  window.HVMiniSiuuu = function (key) {
    try {
      if (typeof soundOn !== 'undefined' && !soundOn) return;
      pmMiniSiuuuLoad(true);
    } catch (e) {}
  };
  var pmDown = null;
  wrap.addEventListener('pointerdown', function (e) {
    var picking = false;
    try {
      picking = !!(window.HVWorld && window.HVWorld.getPlayState &&
        window.HVWorld.getPlayState().picking);
    } catch (err) {}
    pmDown = { x: e.clientX, y: e.clientY, t: Date.now(),
      id: e.pointerId, picking: picking };
  }, true);
  wrap.addEventListener('pointerup', function (e) {
    var d = pmDown; pmDown = null;
    if (!d || d.id !== e.pointerId) return;
    /* Character-search tap: selection only. Without this
       the same tap also screamed (giant) or started the
       pyramid chorus; the picking flag is captured on
       pointerdown because possession clears it on up. */
    if (d.picking) return;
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
      if (p.remote) return; /* flyers tap too (v7.453) */
      /* normal plaza: hidden chaos bodies are not tap
         targets and never scream or chorus */
      if (!state.chaosPlaza && p.chaosOnly) return;
      if (state.chaosPlaza && p.laugh) return;
      var head = pmProject(state, p.x, (p.y || 0) + (p.height || 1.86) * 0.97, p.z,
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
      /* the giant is ten times tall: half his height as a
         tap width would swallow pyramid taps whole, so his
         width follows his body instead */
      var thresh = p.giant ? Math.max(36, heightPx * 0.22)
        : Math.max(30, heightPx * 0.5);
      if (dist > thresh) return;
      var score = dist + head.depth * 1.5;
      if (score < bestScore) {
        bestScore = score; best = { person: p, head: head };
      }
    });
    if (best && best.person.giant && state.chaosPlaza) {
      /* v7.404: the giant screams when tapped; no bubble.
         v7.453: he also does the shuwa motion (motion
         only -- the scream owns the sound) */
      pmCloseBubble();
      pmPlayGiantScream();
      /* v7.457: random laugh/dance motion; the scream
         still owns the sound either way */
      pmPlayTapMotion(best.person.key, false);
    }
    else if (best && state.pyramid && best.person.pyramid) {
      /* v7.410 (Shoma 2026-12-19 16:09, 16:13, 16:26):
         no speech bubble; whoever is tapped, everybody
         speaks over each other -- the kid on top in
         Japanese, the second tier under him saying it
         too, and the other 25 shouting fighting-tone
         clips at random */
      pmCloseBubble();
      pmPlayExhausted(true);
      pmPlayExhaustedSecondTier();
      pmPlayKenkaChorus();
      /* v7.453: the tapped pyramid body also does the
         shuwa motion; the chorus owns the sound.
         v7.457: the motion is random laugh/dance */
      pmPlayTapMotion(best.person.key, false);
    }
    else if (best) {
      /* v7.453 (Shoma 2026-12-21 07:54): every character,
         tapped, plays the laugh voice + shuwa motion on
         one timeline, final pose held 3s -- residents,
         road three, minis, flyers, chaos bodies alike.
         Mini proximity Siuuu is separate and unchanged. */
      pmCloseBubble();
      /* v7.457: random laugh-shuwa or dance, voice and
         motion on one timeline either way */
      pmPlayTapMotion(best.person.key, true);
    }
    else pmCloseBubble();
  }, true);

  window.DamplowPhotoMind = {
    gradePixels: pmGradePixels, clampGrade: pmClampGrade,
    innerVoice: pmInnerVoice, speechLine: pmSpeechLine,
    showHouseSpeech: pmShowHouseSpeech,
    personas: PM_PERSONAS, personaKey: pmPersonaKey,
    personaAllows: pmPersonaAllows,
    project: pmProject,
    bubbleScale: pmBubbleScale,
    openPhoto: pmOpenPhoto, closePhoto: pmClosePhoto,
    frameRect: pmFrameRect, frames: PM_FRAMES,
    curveLut: pmCurveLut, applyCurves: pmApplyCurves,
    clampCurves: pmClampCurves, outputSize: pmOutputSize
  };
})();

/* Playable character UI (Shoma 2026-12-18 16:11): the stick
   and buttons live shell-side because the world bundle is at
   the push size limit. hv-world owns the body, camera and
   collision; this only draws controls and forwards input
   through HVWorld.setPlayInput / togglePlayView /
   playSitToggle. */
(function () {
  if (window.__damplowPlayEnsure) return;
  var ui = null, knob = null, viewBtn = null, sitBtn = null,
      hint = null, hintTimer = 0, joyId = null, stickEl = null,
      picking = false;
  function ensure() {
    if (ui) return;
    var host = document.getElementById('hvRoomTap');
    if (!host) return;
    ui = document.createElement('div');
    ui.className = 'hv-play-ui';
    ui.style.cssText = 'position:absolute;inset:0;' +
      'pointer-events:none;z-index:30;display:none;' +
      '-webkit-touch-callout:none;user-select:none;' +
      '-webkit-user-select:none';
    hint = document.createElement('div');
    hint.style.cssText = 'position:absolute;left:50%;' +
      'bottom:172px;transform:translateX(-50%);' +
      'max-width:82%;padding:5px 9px;background:#c0c0c0;' +
      'color:#000;border:2px outset #fff;font-size:12px;' +
      'line-height:1.35;text-align:center;opacity:0;' +
      'transition:opacity .25s;pointer-events:none';
    ui.appendChild(hint);
    var stick = document.createElement('div');
    stick.setAttribute('aria-label', '移動スティック');
    stick.style.cssText = 'position:absolute;left:18px;' +
      'bottom:64px;width:112px;height:112px;border-radius:50%;' +
      'background:rgba(192,192,192,.58);' +
      'border:2px solid rgba(255,255,255,.85);' +
      'box-shadow:inset 0 0 0 2px rgba(0,0,0,.35);' +
      'pointer-events:auto;touch-action:none';
    knob = document.createElement('div');
    knob.style.cssText = 'position:absolute;left:50%;top:50%;' +
      'width:48px;height:48px;border-radius:50%;' +
      'background:#c0c0c0;border:2px outset #fff;' +
      'transform:translate(-50%,-50%);pointer-events:none';
    stickEl = stick;
    stick.appendChild(knob);
    ui.appendChild(stick);
    function mkBtn(label, bottom, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.className = 'hv-kenney-btn win95-btn';
      b.style.cssText = 'position:absolute;right:18px;' +
        'bottom:' + bottom + 'px;width:104px;height:44px;' +
        'font-size:14px;pointer-events:auto;touch-action:none';
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); fn();
      });
      ui.appendChild(b);
      return b;
    }
    viewBtn = mkBtn('視点:3人称', 120, function () {
      if (window.HVWorld) HVWorld.togglePlayView();
    });
    sitBtn = mkBtn('座る', 64, function () {
      if (window.HVWorld) HVWorld.playSitToggle();
    });
    function point(e) {
      var r = stick.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      var max = 38, m = Math.hypot(dx, dy);
      if (m > max) { dx = dx / m * max; dy = dy / m * max; }
      knob.style.transform = 'translate(calc(-50% + ' +
        dx + 'px),calc(-50% + ' + dy + 'px))';
      if (window.HVWorld)
        HVWorld.setPlayInput(dx / max, dy / max);
    }
    stick.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      joyId = e.pointerId;
      try { stick.setPointerCapture(e.pointerId); } catch (err) {}
      point(e);
    });
    stick.addEventListener('pointermove', function (e) {
      if (joyId !== e.pointerId) return;
      e.preventDefault(); e.stopPropagation(); point(e);
    });
    function end(e) {
      if (joyId !== e.pointerId) return;
      e.preventDefault(); e.stopPropagation();
      joyId = null;
      knob.style.transform = 'translate(-50%,-50%)';
      if (window.HVWorld) HVWorld.setPlayInput(0, 0);
    }
    stick.addEventListener('pointerup', end);
    stick.addEventListener('pointercancel', end);
    host.appendChild(ui);
  }
  window.__damplowPlayEnsure = ensure;
  window.__damplowPlaySync = function (visible, view, seated,
      sewerNear, pick) {
    ensure();
    if (!ui) return;
    picking = !!pick && !visible;
    ui.style.display = (visible || picking) ? '' : 'none';
    /* Searching for a body to possess (Shoma 2026-12-19
       13:45): keep the current viewpoint, show only the
       guide line -- no stick/buttons until possessed. */
    if (stickEl) stickEl.style.display = picking ? 'none' : '';
    if (viewBtn) viewBtn.style.display = picking ? 'none' : '';
    if (sitBtn) sitBtn.style.display = picking ? 'none' : '';
    if (picking && hint) {
      clearTimeout(hintTimer);
      hint.textContent =
        '乗り移る人をタップ。操作ボタンでもう一度押すとやめる。';
      hint.style.opacity = '1';
    } else if (hint && !visible) {
      hint.style.opacity = '0';
    }
    if (viewBtn) viewBtn.textContent =
      view === 'first' ? '視点:1人称' : '視点:3人称';
    /* Sewer (Shoma 2026-12-18 17:46): at the garden hatch /
       road manhole the button descends; at the ladder feet
       underground it climbs back up. */
    if (sitBtn) sitBtn.textContent =
      sewerNear && sewerNear.indexOf('down') === 0 ? '降りる'
      : sewerNear && sewerNear.indexOf('up') === 0 ? '上がる'
      : seated ? '立つ' : '座る';
  };
  window.__damplowPlayHint = function (text) {
    ensure();
    if (!hint) return;
    hint.textContent = text;
    hint.style.opacity = '1';
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      hint.style.opacity = '0';
    }, 2600);
  };
  window.__damplowPlayResetKnob = function () {
    joyId = null;
    if (knob) knob.style.transform = 'translate(-50%,-50%)';
  };
})();

/* Multiplayer prototype client (Shoma 2026-12-18 17:13):
   3 players in Damphouse. Developer-mode hidden switch;
   friends join with a join link (code stored per device,
   then stripped from the address bar) and keep the friend
   view with personal areas hidden. Only name, position,
   facing, speed and seated state leave the device. */
(function () {
  if (window.DamplowMP) return;
  var MP_WS = 'wss://damplow-multiplayer.absol-lab.workers.dev/room/';
  var CODE_KEY = 'damplow.mp.code.v1';
  var ON_KEY = 'damplow.mp.on.v1';
  var NAME_KEY = 'damplow.mp.name.v1';
  var NAMES = ['しょまん', 'とびた', 'ゆうき'];
  var ws = null, myId = null, peers = {}, status = 'オフ';
  var sendTimer = 0, retryTimer = 0, retryMs = 2000, lastSent = '';
  function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function code() {
    var c = lsGet(CODE_KEY);
    if (!/^[A-Za-z0-9-]{6,32}$/.test(c)) {
      c = 'room-' + Math.random().toString(36).slice(2, 10);
      lsSet(CODE_KEY, c);
    }
    return c;
  }
  function hasCode() { return /^[A-Za-z0-9-]{6,32}$/.test(lsGet(CODE_KEY)); }
  function name() {
    var n = lsGet(NAME_KEY);
    if (NAMES.indexOf(n) >= 0) return n;
    if (typeof feedbackPoster === 'function' &&
        NAMES.indexOf(feedbackPoster()) >= 0) return feedbackPoster();
    return '';
  }
  function isOn() { return lsGet(ON_KEY) === '1'; }
  function setStatus(s) {
    status = s;
    var el = document.getElementById('mpstatus');
    if (el) el.textContent = s;
    if (typeof renderSettingsMain === 'function' &&
        document.getElementById('settingsmain') &&
        document.getElementById('settingsmain').style.display !== 'none')
      renderSettingsMain();
  }
  function peerList() {
    return Object.keys(peers).map(function (id) { return peers[id]; })
      .filter(function (p) { return p && p.name && p.x != null; });
  }
  /* Online indicator (Shoma 2026-12-19 13:49): while
     multiplayer is on, the top strip carries a green dot
     and the names of everyone online (self + peers).
     Connecting shows a yellow dot; off removes it. */
  var onlineEl = null;
  function syncOnlineLine() {
    var strip = document.querySelector(
      '.hv-scstrip .sc-infostrip');
    if (!isOn()) {
      if (onlineEl) onlineEl.style.display = 'none';
      return;
    }
    if (!strip) return;
    if (!onlineEl || !onlineEl.isConnected) {
      onlineEl = document.createElement('span');
      onlineEl.id = 'mpOnlineLine';
      onlineEl.style.cssText = 'margin-left:auto;flex:none;' +
        'display:flex;align-items:center;gap:5px;' +
        'padding:2px 7px;box-sizing:border-box;' +
        'background:#c0c0c0;color:#111;' +
        'border:1px solid;border-color:#808080 #fff #fff #808080;' +
        'box-shadow:inset 1px 1px 0 #000,inset -1px -1px 0 #dfdfdf;' +
        'font-size:11px;line-height:1.25;white-space:nowrap;' +
        '-webkit-touch-callout:none;user-select:none;' +
        '-webkit-user-select:none;pointer-events:none';
      var env = strip.querySelector('.hv-top-env');
      if (env) env.style.marginLeft = '0';
      strip.insertBefore(onlineEl, env || null);
    }
    var connected = !!(ws && ws.readyState === 1);
    var names = [];
    if (name()) names.push(name());
    Object.keys(peers).forEach(function (id) {
      var p = peers[id];
      if (p && p.name && names.indexOf(p.name) < 0)
        names.push(p.name);
    });
    onlineEl.style.display = 'flex';
    onlineEl.innerHTML =
      '<span style="flex:none;width:9px;height:9px;' +
      'border-radius:50%;background:' +
      (connected ? '#2ecc40' : '#e6c200') +
      ';box-shadow:inset -1px -1px 0 rgba(0,0,0,.35),' +
      'inset 1px 1px 0 rgba(255,255,255,.7)"></span>' +
      '<span>' + (connected
        ? 'オンライン' + (names.length
            ? '：' + names.join('・') : '')
        : 'オンライン接続中…') + '</span>';
  }
  function syncOwnTag() {
    syncOnlineLine();
    if (window.HVWorld && HVWorld.setLocalPlayerTag)
      HVWorld.setLocalPlayerTag(name(),
        isOn() && !!(ws && ws.readyState === 1));
  }
  function pushPeers() {
    syncOwnTag();
    if (window.HVWorld && HVWorld.setRemotePlayers)
      HVWorld.setRemotePlayers(peerList());
    var names = peerList().map(function (p) { return p.name; });
    setStatus(isOn()
      ? (ws && ws.readyState === 1
          ? '接続中' + (names.length ? '：' + names.join('・') : '（相手待ち）')
          : '接続中…')
      : 'オフ');
  }
  function sendPos(force) {
    if (!ws || ws.readyState !== 1 || !window.HVWorld ||
        !HVWorld.getPlayState) return;
    var p = HVWorld.getPlayState();
    if (!p) return;
    var msg = JSON.stringify({ t: "pos", x: p.x, z: p.z,
      dir: p.dir, speed: p.speed, seated: p.seated });
    if (!force && msg === lastSent) return;
    lastSent = msg;
    try { ws.send(msg); } catch (e) {}
  }
  function connect() {
    if (!isOn() || ws) return;
    if (!name()) { setStatus('名前を選んでね'); return; }
    setStatus('接続中…');
    try { ws = new WebSocket(MP_WS + code()); }
    catch (e) { ws = null; scheduleRetry(); return; }
    ws.onopen = function () {
      retryMs = 2000;
      try { ws.send(JSON.stringify({ t: 'hello', name: name() })); } catch (e) {}
      sendPos(true);
      pushPeers();
    };
    ws.onmessage = function (ev) {
      var m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === 'welcome') {
        myId = m.id;
        (m.peers || []).forEach(function (p) {
          if (p.id !== myId && p.last)
            peers[p.id] = Object.assign({ id: p.id, name: p.name }, p.last);
        });
      } else if (m.t === 'roster') {
        (m.peers || []).forEach(function (p) {
          if (p.id !== myId && p.last && !peers[p.id])
            peers[p.id] = Object.assign({ id: p.id, name: p.name }, p.last);
        });
      } else if (m.t === 'join') {
        if (m.id !== myId && !peers[m.id])
          peers[m.id] = { id: m.id, name: m.name, x: null };
      } else if (m.t === 'pos') {
        if (m.id === myId) return;
        if (!isFinite(m.x) || !isFinite(m.z) ||
            m.x < -12 || m.x > 42 || m.z < -12 || m.z > 32) return;
        var prev = peers[m.id];
        if (prev && prev.x != null &&
            Math.hypot(m.x - prev.x, m.z - prev.z) > 3.5) return;
        peers[m.id] = { id: m.id, name: m.name, x: m.x, z: m.z,
          dir: m.dir, speed: m.speed, seated: !!m.seated };
      } else if (m.t === 'leave') {
        delete peers[m.id];
      } else return;
      pushPeers();
    };
    ws.onclose = function () {
      ws = null; myId = null; peers = {};
      if (window.HVWorld && HVWorld.clearRemotePlayers)
        HVWorld.clearRemotePlayers();
      if (isOn()) { setStatus('切れた。再接続中…'); scheduleRetry(); }
      else setStatus('オフ');
    };
    ws.onerror = function () {
      try { ws.close(); } catch (e) {}
    };
  }
  function scheduleRetry() {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(function () {
      retryMs = Math.min(15000, retryMs * 2);
      connect();
    }, retryMs);
  }
  function disconnect() {
    clearTimeout(retryTimer);
    if (ws) { var w = ws; ws = null; try { w.close(); } catch (e) {} }
    peers = {}; myId = null;
    if (window.HVWorld && HVWorld.clearRemotePlayers)
      HVWorld.clearRemotePlayers();
    syncOwnTag();
    setStatus('オフ');
  }
  // Join link: ?mp=CODE stores the code, then leaves the URL.
  try {
    var q = new URLSearchParams(location.search);
    var join = q.get('mp') || '';
    if (/^[A-Za-z0-9-]{6,32}$/.test(join)) {
      lsSet(CODE_KEY, join);
      q.delete('mp');
      var rest = q.toString();
      history.replaceState(null, '',
        location.pathname + (rest ? '?' + rest : '') + location.hash);
    }
  } catch (e) {}
  sendTimer = setInterval(function () {
    if (isOn()) { connect(); sendPos(false); }
  }, 100);
  setInterval(function () {
    if (isOn()) sendPos(true);
    syncOwnTag();
  }, 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && isOn()) { connect(); sendPos(true); }
  });
  window.addEventListener('beforeunload', function () {
    if (ws) try { ws.close(); } catch (e) {}
  });
  window.mpVisible = function () {
    return (typeof damplowDeveloperMode === 'function' &&
      damplowDeveloperMode()) || hasCode();
  };
  window.mpStatus = function () { return status; };
  window.mpSetOn = function (on) {
    lsSet(ON_KEY, on ? '1' : '0');
    if (on) { code(); connect(); } else disconnect();
    if (typeof renderSettingsPanel === 'function') renderSettingsPanel();
  };
  window.mpSetName = function (n) {
    if (NAMES.indexOf(n) < 0) return;
    lsSet(NAME_KEY, n);
    if (typeof feedbackSetPoster === 'function') feedbackSetPoster(n);
    if (isOn()) { disconnect(); lsSet(ON_KEY, '1'); connect(); }
    if (typeof renderSettingsPanel === 'function') renderSettingsPanel();
  };
  window.mpCopyJoinLink = function (btn) {
    var link = location.origin + location.pathname + '?mp=' + code();
    function done() { if (btn) btn.textContent = 'コピーした'; }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(link).then(done, function () {
        window.prompt('参加リンク', link);
      });
    else window.prompt('参加リンク', link);
  };
  window.mpPanelHTML = function () {
    var n = name();
    return '<div class="setbox">' +
      '<div class="setlabel">マルチプレイ試作（3人まで）</div>' +
      '<div class="segrow">' +
      '<button class="seg' + (isOn() ? ' on' : '') +
        '" onclick="mpSetOn(true)">オン</button>' +
      '<button class="seg' + (isOn() ? '' : ' on') +
        '" onclick="mpSetOn(false)">オフ</button></div>' +
      '<div class="setlabel" style="margin-top:18px">名前</div>' +
      '<div class="segrow">' + NAMES.map(function (x) {
        return '<button class="seg' + (n === x ? ' on' : '') +
          '" onclick="mpSetName(\'' + x + '\')">' + x + '</button>';
      }).join('') + '</div>' +
      '<div class="note" id="mpstatus">' + status + '</div>' +
      '<div class="setrow" style="margin-top:12px">' +
      '<button class="btn" onclick="mpCopyJoinLink(this)">参加リンクをコピー</button></div>' +
      '<div class="note">参加リンクを友人に送って開いてもらう。友人は友人用リンクのまま入れて、個人のものは見えない。家で「操作」を押してキャラに乗り移ると、自分のキャラの上にも相手の体にも、その人の名前が付く。住人の動きは3人の画面で一致しない。</div>' +
      '</div>';
  };
  window.DamplowMP = { connect: connect, disconnect: disconnect,
    status: function () { return status; },
    peers: peerList, isOn: isOn, name: name };
  if (isOn()) connect();
})();
