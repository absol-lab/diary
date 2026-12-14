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
const HV_SPOTS=[
  {left:'26%', bottom:'13%', height:'60%', pose:'絵を描いてる', cls:'faceback'},
  {left:'47%', bottom:'16%', height:'58%', pose:'窓の外を見てる', cls:'faceback'},
  {left:'70%', bottom:'14%', height:'60%', pose:'本を読んでる', cls:'faceback'},
  {left:'82%', bottom:'20%', height:'52%', pose:'ベッドに寝転がってる', cls:'lying'},
  {left:'60%', bottom:'10%', height:'64%', pose:'観葉植物を眺めてる', cls:''},
  {left:'38%', bottom:'8%', height:'68%', pose:'部屋をうろうろしてる', cls:''},
  {left:'55%', bottom:'9%', height:'66%', pose:'しゃがんで床を見てる', cls:'crouch'},
  {left:'44%', bottom:'8%', height:'68%', pose:'手を振ってる', cls:'waving'}
];
let hvSpotIdx=-1, hvBehaviorTimer=null;
function hvBehavior(){
  const pos=$('hvPos'); if(!pos) return;
  let i; do{ i=Math.floor(Math.random()*HV_SPOTS.length); }while(i===hvSpotIdx);
  hvSpotIdx=i; const s=HV_SPOTS[i];
  const cur=parseFloat(pos.style.left)||47.4;
  pos.classList.toggle('faceleft', parseFloat(s.left)<cur);
  pos.classList.remove('lying','faceback','crouch','waving'); pos.classList.add('walking');
  pos.style.left=s.left; pos.style.bottom=s.bottom; pos.style.height=s.height;
  const label=$('hvPose'); if(label) label.textContent='移動中…';
  setTimeout(()=>{ pos.classList.remove('walking'); if(s.cls) pos.classList.add(s.cls);
    if(label) label.textContent=s.pose; }, 2700);
  hvBehaviorTimer=setTimeout(hvBehavior, 7000+Math.random()*7000);
}
function hvNextLine(){
  if(!hvLines.length) return;
  hvLineIdx=(hvLineIdx+1)%hvLines.length;
  const hk=$('hvHitokoto'); if(hk) hk.innerHTML=hvLines[hvLineIdx]; /* v5.08: element was removed from the card; tap threw */
  hvSpeak(false); /* v2.57: 切替後の新しいひとことを読み上げる（中で前の発話を cancel する） */
  const pos=$('hvPos'); if(!pos) return;
  pos.classList.remove('react'); void pos.offsetWidth; pos.classList.add('react');
}
function hvRenderPlan(){
  const box=$('hvPlan'), ul=$('hvPlanList'); if(!box || !ul) return;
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
  const days=hvExamDays();
  const el=$('hvDays'); if(el) el.textContent=(days>=0 ? days : 0);
  const wrote=visibleEntries().some(e=>e.date===todayStr());
  const td=$('hvTodayDiary');
  if(td) td.innerHTML=wrote ? '書いた' : 'まだ　<span class="hv-sub">寝る前に3行でいい</span>';
  hvBuildLines(wrote, days);
  hvRenderPlan();
  if(!hvBehaviorTimer) hvBehavior();
}

