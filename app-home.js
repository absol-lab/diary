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
  function iconSvg(m) {
    var i = ICON_INDEX[m.icon];
    if (i == null) i = ICON_INDEX.cloud;
    return '<span class="damplow-weather-icon" ' +
      'data-weather-icon="' + m.icon + '" aria-hidden="true" ' +
      'style="display:block;width:32px;height:32px;' +
      'background-image:url(' + ICON_SPRITE + ');' +
      'background-size:416px 32px;background-repeat:no-repeat;' +
      'background-position:-' + (i * 32) + 'px 0;' +
      'image-rendering:pixelated"></span>';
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
  /* v7.223 (翔万 2026-12-18 05:16): 左の天候ボタン自体も
     アイコンだけにする（「天候」「雷雨」などの文字は出さない。
     現在の天気のアイコンがそのまま出て、名前は aria-label/
     title にだけ残す）。house と city の両方の左ボタンに効く。
     同じ天気の間は描き直さない（タップの邪魔をしない）。 */
  function buttonIconHtml(m) {
    return '<span style="color:' + m.color + ';display:flex;' +
      'align-items:center;justify-content:center;line-height:0">' +
      iconSvg(m) + '</span>';
  }
  function syncButton() {
    var m = getMode();
    var label = '天候を選ぶ：現在 ' + m.label + '（houseとcity共通）';
    ['damplowWeatherBtn', 'scWeatherBtn'].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b) return;
      if (b.getAttribute('data-weather-id') !== m.id) {
        b.innerHTML = buttonIconHtml(m);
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
   8+8コマ焼いたシートに差し替え。 */
(function () {
  if (window.__damplowDragonCity) return;
  window.__damplowDragonCity = 1;
  var SHEETS = [
    { src: 'data:image/webp;base64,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',
      lengthTiles: 8.8, cx: 72, cy: 50, rx: 58, laneAmp: 11,
      alt: 132, omega: 0.07, dir: 1, startPhase: 1.273,
      period: 2.4, phase: 0.13 },
    { src: 'data:image/webp;base64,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', frames: 16, flapDur: 0.708, glideDur: 1.958,
      lengthTiles: 6.8, cx: 78, cy: 66, rx: 46, laneAmp: 9,
      alt: 108, omega: 0.1, dir: -1, startPhase: 0.99,
      period: 2.666, phase: 0.57 }
  ];
  var imgs = SHEETS.map(function (d) {
    var im = new Image(); im.src = d.src; return im;
  });
  var cv = null, ctx = null, raf = 0, running = false, epoch = 0;
  function modeId() {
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
    try { tm = localStorage.getItem('damplow.timeMode'); } catch (e) {}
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
    '.pmind-stage{flex:1 1 auto;min-height:0;position:relative;' +
    'margin:4px 4px 0;display:flex;align-items:center;' +
    'justify-content:center;background:#000;overflow:hidden;' +
    'border:1px solid;border-color:var(--win-shadow,#808080) ' +
    'var(--win-light,#fff) var(--win-light,#fff) ' +
    'var(--win-shadow,#808080);' +
    'box-shadow:inset 1px 1px 0 var(--win-dark,#000)}' +
    '.pmind-photo canvas.pmind-shot{width:100%;height:100%;' +
    'object-fit:contain;image-rendering:pixelated;display:block}' +
    '.pmind-hint{position:absolute;left:50%;bottom:8px;' +
    'transform:translateX(-50%);font-size:11px;white-space:nowrap;' +
    'pointer-events:none;padding:2px 7px;color:var(--win-ink,#000);' +
    'background:var(--win-face,#c0c0c0);border:1px solid;' +
    'border-color:var(--win-light,#fff) var(--win-dark,#000) ' +
    'var(--win-dark,#000) var(--win-light,#fff);' +
    'box-shadow:inset 1px 1px 0 var(--win-hi,#dfdfdf),' +
    'inset -1px -1px 0 var(--win-shadow,#808080)}' +
    '.pmind-panel{flex:0 0 auto;margin-top:4px;' +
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
        pmGrade[selected[0]] = PM_GRADE_DEFAULT[selected[0]];
        pmSaveGrade(); syncPanel(false); pmQueueRender();
      });
      var foot = pmEl('div', 'pmind-foot');
      var resetAll = pmEl('button', 'win95-btn', '全部初期値に戻す');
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
  /* Spoken words (not inner voice): short lines a resident
     actually says while talking with someone, from the hour,
     the room and their state. Shown in the plain manga speech
     bubble; the thought cloud stays for inner voice only. */
  function pmSpeechLine(person, state, nowMs) {
    var cand = [];
    function add(w, lines) { if (w > 0) cand.push({ w: w, lines: lines }); }
    var life = state && state.life && state.life.people
      ? state.life.people[person.key] : null;
    var hour = new Date(nowMs || Date.now()).getHours();
    if (hour >= 5 && hour < 10) {
      add(4, ['おはよう、よく眠れた？', '朝ごはん、食べた？']);
    } else if (hour >= 10 && hour < 15) {
      add(3, ['お昼、どうする？', '今日はいい天気だね']);
    } else if (hour >= 15 && hour < 19) {
      add(3, ['夕ごはん、何にしようか', 'お茶でも飲む？']);
    } else if (hour >= 19 && hour < 23) {
      add(3, ['今日も一日お疲れさま', 'ゆっくりしていってね']);
    } else {
      add(3, ['そろそろ寝ようか', '夜更かししすぎだよ']);
    }
    if (person.room === 'kitchen') add(4, ['何か作ろうか', '冷蔵庫、見てみるね']);
    if (person.room === 'living') add(3, ['コーヒー淹れるね', '座って座って']);
    if (person.room === 'camp') add(4, ['火、あったかいね', '星が見えるね']);
    if (person.room === 'atelier') add(3, ['絵、見ていい？', 'いい色だね']);
    if (life && life.hunger > 65) add(4, ['お腹すいたね、何か食べよう']);
    if (life && life.sleepy > 65) add(3, ['眠そうだね、無理しないで']);
    if (life && life.mind && life.mind.joy > 55) {
      add(3, ['今日はなんか楽しいね']);
    }
    add(4, ['ねえ、聞いてる？', 'うんうん、それで？',
      'そういえばさ、', 'この家、落ち着くよね']);
    var total = 0, i;
    for (i = 0; i < cand.length; i++) total += cand[i].w;
    var bucket = Math.floor((nowMs || Date.now()) / 15000);
    var pick = pmHash(person.key + ':say:' + bucket) % total;
    for (i = 0; i < cand.length; i++) {
      if (pick < cand[i].w) {
        var lines = cand[i].lines;
        return lines[pmHash(person.key + ':sayline:' + bucket) %
          lines.length];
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
  function pmShowBubble(person, state, sx, sy, kind, durMs) {
    pmCloseBubble();
    var speech = kind === 'speech';
    var root = pmEl('div',
      'pmind-bubble ' + (speech ? 'pmind-speech' : 'pmind-thought'));
    if (!speech) {
      root.innerHTML = PM_CLOUD_SVG;
      var dot1 = pmEl('span', 'pmind-dot pmind-dot1');
      var dot2 = pmEl('span', 'pmind-dot pmind-dot2');
      root.appendChild(dot1); root.appendChild(dot2);
      var name = pmEl('div', 'pmind-name',
        (PM_NAMES[person.key] || '住人') + 'の心の声');
      root.appendChild(name);
    }
    var voice = pmEl('div', 'pmind-voice', speech
      ? pmSpeechLine(person, state, Date.now())
      : pmInnerVoice(person, state, Date.now()));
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
      var head = pmProject(st, me.x, (me.y || 0) + 1.8, me.z,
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
      voiceTimer: voiceTimer, until: until };
  }
  /* Ambient speech: while residents are actually talking
     (activity 'talk'), one of them occasionally speaks in the
     plain manga speech bubble. Never over a thought bubble the
     user opened by tapping, and with long cooldowns so the
     house does not chatter constantly. */
  var pmSpeechCool = {}, pmSpeechLastAt = 0;
  var pmSpeechWatch = setInterval(function () {
    try {
      if (pmBubble || pmPhoto || !window.HVWorld ||
          !window.HVWorld.getState) return;
      if (typeof currentView !== 'undefined' &&
          currentView !== 'home') return;
      var now = Date.now();
      if (now - pmSpeechLastAt < 9000) return;
      var state = window.HVWorld.getState();
      var life = state && state.life && state.life.people;
      if (!life) return;
      var people = pmPeople(state);
      for (var i = 0; i < people.length; i++) {
        var p = people[i];
        var l = life[p.key];
        if (!l || !l.activity || l.activity.kind !== 'talk') continue;
        if (now - (pmSpeechCool[p.key] || 0) < 30000) continue;
        var r = wrap.getBoundingClientRect();
        var head = pmProject(state, p.x, (p.y || 0) + 1.8, p.z,
          r.width, r.height);
        if (!head) continue;
        if (head.x < 0 || head.x > r.width ||
            head.y < 0 || head.y > r.height) continue;
        pmSpeechCool[p.key] = now;
        pmSpeechLastAt = now;
        pmShowBubble(p, state, head.x, head.y, 'speech', 5200);
        return;
      }
    } catch (e) {}
  }, 2000);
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
    innerVoice: pmInnerVoice, speechLine: pmSpeechLine,
    project: pmProject,
    bubbleScale: pmBubbleScale,
    openPhoto: pmOpenPhoto, closePhoto: pmClosePhoto,
    frameRect: pmFrameRect, frames: PM_FRAMES
  };
})();
