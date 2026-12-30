/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= 家計簿 (v2.67, とりあえず版) =================
   データは diary.json の money 配列に同乗して同期する（中継の許可リストを増やさないため）。
   マージは日記エントリと同じ方式（id単位・新しい方・削除は墓石）。 */
const MN_CATS_OUT=['食費','日用品','交通','家賃・光熱','娯楽','その他'];
const MN_CATS_IN=['給料','その他収入'];
let mnKind='out', mnCat='食費';
function mnYen(n){ return '¥'+Math.abs(n).toLocaleString('ja-JP'); }
function mnSetKind(k){
  mnKind=k;
  mnCat=(k==='in'?MN_CATS_IN:MN_CATS_OUT)[0];
  $('mnKindOut').classList.toggle('on', k==='out');
  $('mnKindIn').classList.toggle('on', k==='in');
  mnRenderCats();
}
function mnRenderCats(){
  const cats=mnKind==='in'?MN_CATS_IN:MN_CATS_OUT;
  $('mnCats').innerHTML=cats.map(c=>'<button type="button" class="mn-cat'+(c===mnCat?' on':'')+'" onclick="mnPickCat(\''+c+'\')">'+esc(c)+'</button>').join('');
}
function mnPickCat(c){ mnCat=c; mnRenderCats(); }
function mnAdd(){
  const amt=Math.round(Number(String($('mnAmount').value).replace(/[^0-9]/g,'')));
  if(!amt || amt<=0){ $('mnAmount').focus(); return; }
  const now=Date.now();
  DB.money.push({ id:genId(), date:todayStr(), kind:mnKind, cat:mnCat, amount:amt,
    memo:$('mnMemo').value.trim(), createdAt:now, updatedAt:now, deleted:false });
  saveDB(); scheduleSync();
  $('mnAmount').value=''; $('mnMemo').value='';
  renderMoney();
}
function mnDelete(id){
  const m=DB.money.find(x=>x.id===id);
  if(m){ m.deleted=true; m.updatedAt=Date.now(); saveDB(); scheduleSync(); }
  closeSheet(); renderMoney();
}
function mnRowTap(id){
  const m=DB.money.find(x=>x.id===id && !x.deleted);
  if(!m) return;
  openSheet('<h3>'+esc(m.cat)+'　'+(m.kind==='in'?'+':'−')+mnYen(m.amount)+'</h3>'
    +'<div class="msg">'+esc(m.date)+(m.memo?'　'+esc(m.memo):'')+'</div>'
    +'<button class="sheetbtn danger" onclick="mnDelete(\''+m.id+'\')">この記録を消す</button>'
    );
}

/* 所持金と「今ならできること」(v2.68)。
   本人の言葉:「お金が無くなってから、あれだけあったんだからあれができたのに、
   あれが買えたのにってことがよくある」——金額のままでは可能性が見えないので、
   持っている間に「買えるもの／できること」の形に変換して見せる。 */
const MN_DO_BANDS=[
  { price:1500,  label:'上野で展覧会を1本見る（取手⇔上野の電車＋入館料）' },
  { price:3000,  label:'展覧会を見て、図録を持って帰る' },
  { price:5000,  label:'画材を補充する（絵具・筆・キャンバス）' },
  { price:8000,  label:'都内で映画＋飯＋本屋巡りの一日' },
  { price:12000, label:'鎌倉へ日帰り（電車＋昼飯＋寺を2つ）' },
  { price:15000, label:'横浜・みなとみらい＋中華街で食べ歩き' },
  { price:25000, label:'箱根に1泊（温泉＋美術館）' },
  { price:35000, label:'京都に1泊（新幹線＋宿＋寺巡り）' },
  { price:50000, label:'愛知に帰省する（新幹線往復）' },
  { price:80000, label:'直島・豊島を2泊3日で回る' },
  { price:120000,label:'北海道を2泊3日で回る' },
  { price:200000,label:'台湾に3泊4日で行く' },
];
function mnBalance(){
  const base=DB.moneyBase;
  if(!base) return null;
  let bal=base.amount;
  (DB.money||[]).forEach(m=>{
    if(m.deleted || m.createdAt<=base.at) return;
    bal += (m.kind==='in' ? m.amount : -m.amount);
  });
  return bal;
}
function mnEditBase(){
  const cur=DB.moneyBase ? DB.moneyBase.amount : '';
  openSheet('<h3>今持ってるお金</h3>'
    +'<div class="msg">財布と口座を合わせて、今いくら持ってる？　ここを基準に、以後の記録で増減する。</div>'
    +'<div class="mn-amt-row" style="margin-bottom:16px"><span class="mn-yen">¥</span>'
    +'<input id="mnBaseInput" type="text" inputmode="numeric" pattern="[0-9]*" value="'+cur+'" aria-label="所持金" style="flex:1;min-width:0;background:none;border:none;outline:none;color:var(--text);font-size:28px;font-weight:700;font-family:inherit"></div>'
    +'<button class="sheetbtn primary" onclick="mnSaveBase()">この金額で記録する</button>'
    +'<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
  setTimeout(()=>{ const el=$('mnBaseInput'); if(el) el.focus(); }, 80);
}
function mnSaveBase(){
  const amt=Math.round(Number(String($('mnBaseInput').value).replace(/[^0-9]/g,'')));
  DB.moneyBase={ amount:amt, at:Date.now() };
  saveDB(); scheduleSync(); closeSheet(); renderMoney();
}
function mnWishItems(){
  if(!TodoDB){ try{ loadTodo(); }catch(e){} }
  if(!TodoDB || !TodoDB.todos) return [];
  return TodoDB.todos
    .filter(t=>!t.done && t.price!=null && todoInPriceScope(t))
    .map(t=>{
      const p = typeof t.price==='number' ? t.price : parseInt(String(t.price).split('-')[0],10);
      return { title:t.title, price:p, img:t.img, genre:t.genre || 'その他' };
    })
    .filter(x=>isFinite(x.price) && x.price>0)
    .sort((a,b)=>a.price-b.price);
}
let mnSort='high', mnShowAll=false, mnGenreFilter='すべて', mnCardCols=2, mnGenreCounts={}, mnGenreOrder=[];
try{ mnCardCols=+localStorage.getItem('diaryStandalone.moneyCols.v1')||2; }catch(e){}
function mnOpenGenrePick(){
  const order=['すべて'].concat(mnGenreOrder);
  openPickSheet({ title:'ジャンルを選ぶ', current:mnGenreFilter,
    items:order.map(g=>({ value:g, label:g, sub:(g==='すべて'?'':(mnGenreCounts[g]||0)+'件') })),
    onDone:g=>mnSetGenre(g) });
}
function mnSetCols(n){ mnCardCols=n; try{ localStorage.setItem('diaryStandalone.moneyCols.v1',n); }catch(e){} renderMoney(); }
function mnSetGenre(g){ mnGenreFilter=g; renderMoney(); }
try{ const s=localStorage.getItem('diaryStandalone.moneySort.v1'); if(['high','low','genre'].includes(s)) mnSort=s; }catch(e){}
function mnSetSort(s){ mnSort=s; mnShowAll=false; try{ localStorage.setItem('diaryStandalone.moneySort.v1',s); }catch(e){} renderMoney(); }
function mnBuyRow(x, bal){
  const left = x.price>bal;
  return '<div class="mn-buy-row">'
    +(x.img?'<img src="'+escA(x.img)+'" alt="" loading="lazy">':'')
    +'<span class="mn-buy-tx">'+esc(x.title)+'</span>'
    +'<span class="mn-buy-price">'+mnYen(x.price)+(left?'<small class="mn-buy-left">あと '+mnYen(x.price-bal)+'</small>':'')+'</span></div>';
}
function mnBuyCard(x, bal){
  const left = x.price>bal;
  return '<div class="mn-card">'
    +(x.img?'<img src="'+escA(x.img)+'" alt="" loading="lazy">':'<div class="mn-card-noimg">◇</div>')
    +'<div class="mn-card-tx"><div class="mn-card-title">'+esc(x.title)+'</div>'
    +'<div class="mn-card-price">'+mnYen(x.price)+(left?'<small>あと '+mnYen(x.price-bal)+'</small>':'')+'</div></div></div>';
}
function mnGenreCards(items, bal){
  const groups={};
  items.forEach(x=>{ (groups[x.genre]=groups[x.genre]||[]).push(x); });
  const order=['本・書籍','画材・制作','音楽・楽器','服・身につけるもの','家電・ガジェット','家・暮らし','食べ物・飲み物','実験・素材','その他'].filter(g=>groups[g]);
  mnGenreOrder=order; mnGenreCounts={}; order.forEach(g=>{ mnGenreCounts[g]=groups[g].length; });
  if(mnGenreFilter!=='すべて' && !groups[mnGenreFilter]) mnGenreFilter='すべて';
  let h='<div class="mn-sort" style="flex-wrap:wrap;align-items:center">'
    +'<div class="mn-modebar">'
    +'<button type="button" class="'+(mnCardCols===1? 'on':'')+'" onclick="mnSetCols(1)" aria-label="表示サイズ1列"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.0" y="3.0" width="18.0" height="18.0" rx="1"/></svg></button>'+'<button type="button" class="'+(mnCardCols===2? 'on':'')+'" onclick="mnSetCols(2)" aria-label="表示サイズ2列"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.0" y="3.0" width="8.2" height="8.2" rx="1"/><rect x="12.8" y="3.0" width="8.2" height="8.2" rx="1"/><rect x="3.0" y="12.8" width="8.2" height="8.2" rx="1"/><rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1"/></svg></button>'+'<button type="button" class="'+(mnCardCols===3? 'on':'')+'" onclick="mnSetCols(3)" aria-label="表示サイズ3列"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.0" y="3.0" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="3.0" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="3.0" width="4.9" height="4.9" rx="1"/><rect x="3.0" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="9.5" width="4.9" height="4.9" rx="1"/><rect x="3.0" y="16.1" width="4.9" height="4.9" rx="1"/><rect x="9.5" y="16.1" width="4.9" height="4.9" rx="1"/><rect x="16.1" y="16.1" width="4.9" height="4.9" rx="1"/></svg></button>'+'<button type="button" class="'+(mnCardCols===4? 'on':'')+'" onclick="mnSetCols(4)" aria-label="表示サイズ4列"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.0" y="3.0" width="3.3" height="3.3" rx="1"/><rect x="7.9" y="3.0" width="3.3" height="3.3" rx="1"/><rect x="12.8" y="3.0" width="3.3" height="3.3" rx="1"/><rect x="17.7" y="3.0" width="3.3" height="3.3" rx="1"/><rect x="3.0" y="7.9" width="3.3" height="3.3" rx="1"/><rect x="7.9" y="7.9" width="3.3" height="3.3" rx="1"/><rect x="12.8" y="7.9" width="3.3" height="3.3" rx="1"/><rect x="17.7" y="7.9" width="3.3" height="3.3" rx="1"/><rect x="3.0" y="12.8" width="3.3" height="3.3" rx="1"/><rect x="7.9" y="12.8" width="3.3" height="3.3" rx="1"/><rect x="12.8" y="12.8" width="3.3" height="3.3" rx="1"/><rect x="17.7" y="12.8" width="3.3" height="3.3" rx="1"/><rect x="3.0" y="17.7" width="3.3" height="3.3" rx="1"/><rect x="7.9" y="17.7" width="3.3" height="3.3" rx="1"/><rect x="12.8" y="17.7" width="3.3" height="3.3" rx="1"/><rect x="17.7" y="17.7" width="3.3" height="3.3" rx="1"/></svg></button>'+'<button type="button" class="'+(mnCardCols===5? 'on':'')+'" onclick="mnSetCols(5)" aria-label="表示サイズ5列"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.0" y="3.0" width="2.3" height="2.3" rx="1"/><rect x="6.9" y="3.0" width="2.3" height="2.3" rx="1"/><rect x="10.8" y="3.0" width="2.3" height="2.3" rx="1"/><rect x="14.8" y="3.0" width="2.3" height="2.3" rx="1"/><rect x="18.7" y="3.0" width="2.3" height="2.3" rx="1"/><rect x="3.0" y="6.9" width="2.3" height="2.3" rx="1"/><rect x="6.9" y="6.9" width="2.3" height="2.3" rx="1"/><rect x="10.8" y="6.9" width="2.3" height="2.3" rx="1"/><rect x="14.8" y="6.9" width="2.3" height="2.3" rx="1"/><rect x="18.7" y="6.9" width="2.3" height="2.3" rx="1"/><rect x="3.0" y="10.8" width="2.3" height="2.3" rx="1"/><rect x="6.9" y="10.8" width="2.3" height="2.3" rx="1"/><rect x="10.8" y="10.8" width="2.3" height="2.3" rx="1"/><rect x="14.8" y="10.8" width="2.3" height="2.3" rx="1"/><rect x="18.7" y="10.8" width="2.3" height="2.3" rx="1"/><rect x="3.0" y="14.8" width="2.3" height="2.3" rx="1"/><rect x="6.9" y="14.8" width="2.3" height="2.3" rx="1"/><rect x="10.8" y="14.8" width="2.3" height="2.3" rx="1"/><rect x="14.8" y="14.8" width="2.3" height="2.3" rx="1"/><rect x="18.7" y="14.8" width="2.3" height="2.3" rx="1"/><rect x="3.0" y="18.7" width="2.3" height="2.3" rx="1"/><rect x="6.9" y="18.7" width="2.3" height="2.3" rx="1"/><rect x="10.8" y="18.7" width="2.3" height="2.3" rx="1"/><rect x="14.8" y="18.7" width="2.3" height="2.3" rx="1"/><rect x="18.7" y="18.7" width="2.3" height="2.3" rx="1"/></svg></button>'+''
    +'</div>'
    +'<button type="button" class="mn-fold dpwheel-open-btn" style="margin-left:2px" onclick="mnOpenGenrePick()" aria-label="ジャンルを選ぶ">'+esc(mnGenreFilter)+' ⌄</button>'
    +'</div>';
  order.filter(g=>mnGenreFilter==='すべて' || mnGenreFilter===g).forEach(g=>{
    const its=groups[g].slice().sort((a,b)=>b.price-a.price);
    h+='<div class="mn-genre" style="padding-left:2px">'+esc(g)+'　'+its.length+'件</div>';
    h+='<div class="mn-cards" style="grid-template-columns:repeat('+mnCardCols+',1fr)">'+its.map(x=>mnBuyCard(x,bal)).join('')+'</div>';
  });
  return h;
}
let mnPossTab='buy';
function mnSetPossTab(k){ mnPossTab=k; renderMoney(); }
function mnRenderPossibility(bal){
  const box=$('mnPossibility');
  if(!box) return;
  if(bal===null){ box.innerHTML=''; return; }
  const wish=mnWishItems();
  const canBuy=wish.filter(x=>x.price<=bal);
  const almost=wish.filter(x=>x.price>bal);
  const canDo=MN_DO_BANDS.filter(b=>b.price<=bal);
  let h='';
  h+='<div class="mn-sort" style="flex-wrap:wrap">'
    +[['buy','今買える物'],['almost','あと少しで買える'],['do','今ならできること']].map(([k,lb])=>
      '<button type="button" class="'+(mnPossTab===k?'on':'')+'" onclick="mnSetPossTab(\''+k+'\')">'+lb+'</button>').join('')
    +'</div>';
  if(mnPossTab==='buy'){
    h+= canBuy.length ? mnGenreCards(canBuy,bal)
      : '<p class="mn-empty">今の金額で買えるものは、ほしいものの中にない。</p>';
  } else if(mnPossTab==='almost'){
    h+= almost.length ? mnGenreCards(almost,bal)
      : '<p class="mn-empty">ほしいものは全部、今の金額で買える。</p>';
  } else {
    if(canDo.length){
      h+='<section class="hv-card mn-list-card">';
      h+=canDo.map((b,i)=>'<div class="mn-do-row'+(i===canDo.length-1?' top':'')+'"><span>'+esc(b.label)+'</span><span class="mn-do-price">'+mnYen(b.price)+'〜</span></div>').join('');
      h+='</section>';
    }
  }
  box.innerHTML=h;
}

/* 毎月の固定費 (v2.68): 本人が2026-11-23に教えてくれた家賃・光熱費の分担を初期値にする。
   家賃19,000円（総額6万のうち本人の分）、電気・ガス/5階電気/水道は秀太と折半（10月分実績）。 */
const MN_FIXED_DEFAULT=[
  { name:'家賃', amount:19000 },
  { name:'電気・ガス（折半）', amount:3411 },
  { name:'5階の電気（折半）', amount:862 },
  { name:'水道（折半・2ヶ月分）', amount:3528 },
];
function mnFixed(){
  if(!Array.isArray(DB.moneyFixed) || !DB.moneyFixed.length){
    DB.moneyFixed=MN_FIXED_DEFAULT.map(f=>({name:f.name, amount:f.amount}));
    DB.moneyFixedAt=Date.now();
  }
  return DB.moneyFixed;
}
function mnFixedRecordedThisMonth(){
  const mk=todayStr().slice(0,7);
  return (DB.money||[]).some(m=>!m.deleted && m.date.indexOf(mk)===0 && m.memo.indexOf('固定費：')===0);
}
function mnRenderFixed(){
  const list=mnFixed();
  $('mnFixedList').innerHTML=list.map((f,i)=>
    '<button type="button" class="mn-row" onclick="mnEditFixed('+i+')">'
    +'<span class="mn-memo">'+esc(f.name)+'</span>'
    +'<span class="mn-amt">'+mnYen(f.amount)+'</span></button>').join('');
  $('mnFixedTotal').textContent=mnYen(list.reduce((a,f)=>a+f.amount,0));
  const done=mnFixedRecordedThisMonth();
  const btn=$('mnFixedBtn');
  btn.disabled=done;
  btn.textContent=done ? '今月分は記録済み' : '今月分をまとめて記録する';
  btn.style.opacity=done ? '.45' : '';
}
function mnEditFixed(i){
  const f=mnFixed()[i];
  if(!f) return;
  openSheet('<h3>'+esc(f.name)+'</h3>'
    +'<div class="msg">今月の金額に直せる。次に「まとめて記録」する時からこの金額になる。</div>'
    +'<div class="mn-amt-row" style="margin-bottom:16px"><span class="mn-yen">¥</span>'
    +'<input id="mnFixedInput" type="text" inputmode="numeric" pattern="[0-9]*" value="'+f.amount+'" aria-label="金額" style="flex:1;min-width:0;background:none;border:none;outline:none;color:var(--text);font-size:28px;font-weight:700;font-family:inherit"></div>'
    +'<button class="sheetbtn primary" onclick="mnSaveFixed('+i+')">この金額にする</button>'
    +'<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
  setTimeout(()=>{ const el=$('mnFixedInput'); if(el) el.focus(); }, 80);
}
function mnSaveFixed(i){
  const amt=Math.round(Number(String($('mnFixedInput').value).replace(/[^0-9]/g,'')));
  if(amt>0){ mnFixed()[i].amount=amt; DB.moneyFixedAt=Date.now(); saveDB(); scheduleSync(); }
  closeSheet(); renderMoney();
}
function mnRecordFixed(){
  if(mnFixedRecordedThisMonth()) return;
  const now=Date.now();
  mnFixed().forEach(f=>{
    DB.money.push({ id:genId(), date:todayStr(), kind:'out', cat:'家賃・光熱', amount:f.amount,
      memo:'固定費：'+f.name, createdAt:now, updatedAt:now, deleted:false });
  });
  saveDB(); scheduleSync(); renderMoney();
}

/* 家計簿トップは「記録」(Shoma 2026-12-18 14:11)。
   選択は保存せず、家計簿へ入るたび記録へ戻す。画面内での
   固定費／可能性への切替は、離れるまでそのまま使える。 */
let mnTab='record';
function mnSetTab(t){
  mnTab=t;
  mnApplyTab();
}
function mnEnterMoney(){ mnTab='record'; renderMoney(); }
function mnApplyTab(){
  [['possibility','mnPanePossibility','mnTabPossibility'],
   ['record','mnPaneRecord','mnTabRecord'],
   ['fixed','mnPaneFixed','mnTabFixed'],
   ['future','mnPaneFuture','mnTabFuture']].forEach(([k,pane,btn])=>{
    const p=$(pane), b=$(btn);
    if(p) p.style.display = mnTab===k ? '' : 'none';
    if(b) b.classList.toggle('on', mnTab===k);
  });
}

/* 買った (v2.70): 完了＋家計簿へ支出記録＋所持金から引かれる */
function todoBought(id){
  const t=TodoDB.todos.find(x=>x.id===id);
  if(!t) return;
  let amt='';
  if(t.price!=null){ const p=typeof t.price==='number' ? t.price : parseInt(String(t.price).split('-')[0],10); if(isFinite(p)) amt=p; }
  openSheet('<h3>買った</h3>'
    +'<div class="msg">'+esc(t.title)+'　いくらだった？　家計簿に支出として記録されて、所持金から引かれる。</div>'
    +'<div class="mn-amt-row" style="margin-bottom:16px"><span class="mn-yen">¥</span>'
    +'<input id="boughtAmt" type="text" inputmode="numeric" pattern="[0-9]*" value="'+amt+'" aria-label="金額" style="flex:1;min-width:0;background:none;border:none;outline:none;color:var(--text);font-size:28px;font-weight:700;font-family:inherit"></div>'
    +'<button class="sheetbtn primary" onclick="todoBoughtDone('+id+')">買ったことにする</button>'
    +'<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
  setTimeout(()=>{ const el=$('boughtAmt'); if(el) el.focus(); }, 80);
}
function todoBoughtDone(id){
  const t=TodoDB.todos.find(x=>x.id===id);
  if(!t){ closeSheet(); return; }
  const amt=Math.round(Number(String($('boughtAmt').value).replace(/[^0-9]/g,'')));
  t.done=true;
  saveTodoLocal(); scheduleTodoSync();
  if(amt>0){
    const now=Date.now();
    DB.money.push({ id:genId(), date:todayStr(), kind:'out', cat:'その他', amount:amt,
      memo:t.title, createdAt:now, updatedAt:now, deleted:false });
    saveDB(); scheduleSync();
  }
  closeSheet(); renderTodo();
}


/* 未来のお金マップ (v7.561, Shoma 2026-12-30 09:16「未来のお金マップ作って」)。
   背景は本人の気づき: 貯金を考えておらず、未来にどんな場面で
   どれだけ大金が必要か分からないため今際限なく使ってしまう。
   決めた場所は家計簿の新しいタブ「未来」。理由は、記録・固定費・
   可能性(今買える物)が全部「今」の話で、未来の場面は今と並べて
   見比べる場所が要るから。一覧はカード式、押したら下シートで
   細かいこと。確定額と推定は混ぜず、確度バッジで分ける。
   学費の負担者は未確認のまま明記し、決めつけない。 */
const MN_FUTURE_SNAPSHOT={ date:'2026-12-28', balance:57491, bank:53275, wallet:4216, janEnd:25000, free:32500 };
const MN_FUTURE=[
 { id:'baito', when:'2027年1月3日', title:'バイト最後の日', amount:null, amountLabel:'最後の給料 未確認', cert:'未確認',
   note:'収入が止まる日。最後の給料の額と入る日は未確認。',
   detail:['居酒屋バイトの最後の勤務日は2027年1月3日。','最後の給料がいくらで、いつ入るかは未確認。分かったらここが最初の確定数字になる。','1〜3月は、この給料と今の残高で回す期間になる。'] },
 { id:'janrent', when:'2027年1月末', title:'家賃・光熱', amount:25000, amountLabel:'約 ¥25,000', cert:'推定',
   note:'家賃分19,000円＋光熱折半。10月分の実績は合計26,801円。',
   detail:['家賃は総額60,000円のうち本人の分が19,000円/月。','電気・ガス・5階の電気・水道は秀太と折半。','2026年10月分の実績は合計26,801円だった。1月末分は約25,000円と見ておく。','今の残高57,491円から引くと、自由に使えるのは約32,500円。'] },
 { id:'febmar', when:'2027年2月末・3月末', title:'家賃・光熱（2か月分）', amount:50000, amountMin:50000, amountMax:54000, amountLabel:'約 ¥50,000', cert:'推定',
   note:'1月末と合わせて3か月で約75,000円。今の残高だけでは足りず、最後の給料が要る。',
   detail:['家賃分19,000円/月＋光熱折半が、2月末と3月末にも来る。','1月末分と合わせると3か月で約75,000円。','今の残高57,491円だけでは足りない。最後の給料の額と日が、ここを埋めるかどうかを決める。'] },
 { id:'exam', when:'2027年2〜3月', title:'受験の移動・滞在', amount:null, amountLabel:'金額 未確認', cert:'未確認',
   note:'藝大・多摩美・愛知県立芸大への移動。日数と宿で変わる。',
   detail:['試験日程と会場が決まると、電車代と宿代が確定する。','愛知は移動距離が大きく、宿が要る可能性が高い。','金額は未確認。決まったら家計簿に記録して、ここも更新する。'] },
 { id:'geidai', when:'2027年3月', title:'藝大油画 入学手続', amount:813060, amountLabel:'入学前 約 ¥813,060', cert:'公表額', branch:true,
   note:'入学前に払う額。手続時613,060円＋教材費200,000円（教材費の支払時期は未確認）。初年度合計は約1,456,020円。',
   detail:['入学手続時支払金613,060円（入学料338,400円を含む）。','教材費（油画）200,000円が別にかかる。','授業料まで入れた初年度合計は約1,456,020円。','数字は2026年度入学生の公表額。2027年度は合格時の書類で確認する。','学費の負担者は未確認（上の「次に確認すること」参照）。'],
   src:'https://www.geidai.ac.jp/life/entrance_fee/fine_arts', srcLabel:'東京藝術大学 入学料等' },
 { id:'tamabi', when:'2027年3月', title:'多摩美油画 入学手続', amount:1117500, amountLabel:'前期 ¥1,117,500', cert:'公表額', branch:true,
   note:'入学手続で払う前期分。初年度1,960,000円（前期＋後期842,500円）。',
   detail:['2027年入学・油画の初年度は1,960,000円。','前期1,117,500円、後期842,500円に分かれる。','入学金230,000円・授業料1,247,000円・施設費350,000円などを含む。','学費の負担者は未確認（上の「次に確認すること」参照）。'],
   src:'https://www.tamabi.ac.jp/for-students/school-fees/', srcLabel:'多摩美術大学 学費早見表' },
 { id:'aichi', when:'2027年3月', title:'愛知県立芸大油画 入学手続', amount:447000, amountLabel:'入学料＋教材 ¥447,000', cert:'公表額', branch:true,
   note:'入学料＋教材費等（古美術研究旅行10万円の支払時期は未確認）。授業料は年535,800円、初年度は約982,800円。',
   detail:['入学料282,000円、授業料は年額535,800円。','教材費等165,000円（古美術研究旅行100,000円＋基礎実技実習費65,000円）。','入学料・教材費・授業料を合わせた初年度は約982,800円。','学費の負担者は未確認（上の「次に確認すること」参照）。'],
   src:'https://www.aichi-fam-u.ac.jp/guide/support/05.html', srcLabel:'愛知県立芸術大学 学費' },
 { id:'move', when:'2027年4月', title:'引っ越し（多摩美・愛知なら）', amount:400000, amountMin:300000, amountMax:500000, amountLabel:'30〜50万円級', cert:'推定',
   note:'敷金・礼金・家具・引っ越し代。藝大なら取手から通学も選択肢。',
   detail:['多摩美は八王子で取手からは遠く、愛知は引っ越し自体が要る。','敷金・礼金・家具・引っ越し代を合わせると30〜50万円級という推定。確定額ではない。','藝大なら取手から通えるため、この場面は小さくなる。'] },
 { id:'make', when:'在学中〜卒業', title:'制作費・卒業制作・展示', amount:200000, amountMin:100000, amountMax:300000, amountLabel:'数十万円級', cert:'推定',
   note:'大きいキャンバス、絵具、額装、展示。作品の規模で変わる。',
   detail:['個人の画材・材料は自己負担が基本。','卒業制作や展示は、規模によって数十万円級になることがあるという推定。確定額ではない。','ここは「いい絵を描く自由」を金で買う部分。削る場所ではなく、備える場所。'] },
 { id:'accident', when:'いつでも', title:'事故の予備', amount:200000, amountMin:100000, amountMax:300000, amountLabel:'10〜30万円', cert:'推定',
   note:'最初の目標は10万円。iPhoneやMacの故障、病気、急な帰省で借りずに済むための金。',
   detail:['壊れる・体調を崩す・急に帰る、は時期を選ばない。','10〜30万円あると、借りずに済むという推定。確定額ではない。','貯金の最初の目標として置くのに向いた場面。'] },
];
function mnFutureBar(x){
  if(!x.amount) return '';
  const pct=v=>Math.max(3, Math.min(100, (Math.log10(v)-4)/(Math.log10(1960000)-4)*100));
  if(x.amountMin && x.amountMax){
    return '<span class="mn-future-bar"><i style="width:'+pct(x.amountMin).toFixed(1)+'%"></i><i class="range" style="left:'+pct(x.amountMin).toFixed(1)+'%;width:'+(pct(x.amountMax)-pct(x.amountMin)).toFixed(1)+'%"></i></span>';
  }
  return '<span class="mn-future-bar"><i style="width:'+pct(x.amount).toFixed(1)+'%"></i></span>';
}
function mnFutureCard(x){
  return '<button type="button" class="mn-future-card'+(x.branch?' branch':'')+'" onclick="mnFutureOpen(\''+x.id+'\')">'
    +'<span class="mn-future-when">'+esc(x.when)+(x.branch?'　分岐・どれか1つ':'')+'<em class="mn-cert cert-'+esc(x.cert)+'">'+esc(x.cert)+'</em></span><span class="mn-future-chev" aria-hidden="true">›</span>'
    +'<span class="mn-future-title">'+esc(x.title)+'</span>'
    +'<span class="mn-future-amount">'+esc(x.amountLabel)+'</span>'
    +mnFutureBar(x)
    +'<span class="mn-future-note">'+esc(x.note)+'</span></button>';
}
function mnRenderFuture(){
  const box=$('mnFuture');
  if(!box) return;
  const s=MN_FUTURE_SNAPSHOT;
  const live=mnBalance();
  const bal=(live===null ? s.balance : live);
  const afterJan=bal-s.janEnd;
  const janPct=Math.max(0,Math.min(100,s.janEnd/Math.max(bal,1)*100));
  let h='<section class="hv-card mn-future-now" aria-label="今の残高と1月末">'
    +'<div class="mn-future-now-top"><span>今の残高'+(live===null?'（'+s.date+'時点）':'')+'</span><b>'+mnYen(bal)+'</b></div>'
    +'<div class="mn-future-stack" role="img" aria-label="残高のうち1月末の家賃・光熱約25,000円、払った後の残り約'+afterJan.toLocaleString('ja-JP')+'円">'
    +'<i class="jan" style="width:'+janPct.toFixed(1)+'%"></i><i class="free" style="width:'+(100-janPct).toFixed(1)+'%"></i></div>'
    +'<div class="mn-future-legend"><span><i class="dot jan"></i>1月末 家賃・光熱 約¥25,000</span><span><i class="dot free"></i>払った後の残り 約'+mnYen(afterJan)+'</span></div>'
    +'<p class="mn-future-sub">残りは自由分ではない。2月・3月の家賃と生活費はまだ引いていない。'+s.date+'時点は銀行'+mnYen(s.bank)+'＋財布'+mnYen(s.wallet)+'＝'+mnYen(s.balance)+'。1月末分は実績26,801円（10月分）より低めの見積もりで、冬の光熱で上がる可能性がある。</p>'
    +'<div class="mn-future-unknown"><b>次に確認すること</b><ul>'
    +'<li>最後の給料の額と入る日（未確認）</li>'
    +'<li>未確認：学費の負担者</li>'
    +'<li>奨学金・入学料免除・授業料減免の申請期限</li></ul></div></section>';
  h+='<p class="mn-future-scale">棒は金額の桁を見る図。左から1万円・10万円・100万円の位置で、長さそのままの比例ではない。斜線は推定の幅。</p>';
  h+='<div class="mn-future-rail">';
  let branchOpen=false;
  MN_FUTURE.forEach(x=>{
    if(x.branch && !branchOpen){
      branchOpen=true;
      h+='<div class="mn-future-branch"><div class="mn-future-branch-head">2027年3月　合格したら進む先（どれか1つ。合計しない）</div>';
    }
    if(!x.branch && branchOpen){ branchOpen=false; h+='</div>'; }
    h+=mnFutureCard(x);
  });
  if(branchOpen) h+='</div>';
  h+='</div>';
  box.innerHTML=h;
}
function mnFutureOpen(id){
  const x=MN_FUTURE.find(v=>v.id===id);
  if(!x) return;
  let h='<h3>'+esc(x.title)+'</h3>'
    +'<div class="msg">'+esc(x.when)+'　'+esc(x.amountLabel)+'　確度：'+esc(x.cert)+'</div>'
    +x.detail.map(d=>'<div class="msg">'+esc(d)+'</div>').join('');
  if(x.src) h+='<div class="msg">出典：<a href="'+escA(x.src)+'" target="_blank" rel="noopener">'+esc(x.srcLabel)+'</a></div>';
  openSheet(h);
}

/* renderMoney は家計簿モジュール側に置く (v7.33, BUG-025)。
   以前は遅延読み込みの app-notifications.js 側にあり、通知ベルを
   開く前に家計簿へ行くと renderMoney 未定義で画面が空白になった。
   app-money.js は起動時の必須モジュールなので、ここなら必ずある。 */
function renderMoney(){
  if(!$('mnList')) return;
  mnRenderCats();
  const bal=mnBalance();
  const wallet='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5A2.5 2.5 0 016.5 5h12v3"/><rect x="4" y="7.5" width="16.5" height="11.5" rx="2.5"/><circle cx="16.5" cy="13.2" r="1.1" fill="currentColor" stroke="none"/></svg>';
  if(bal===null){
    $('mnBalance').innerHTML=wallet+'<span style="font-size:19px;color:var(--muted)">タップして記録</span>';
  } else {
    $('mnBalance').innerHTML=wallet+'<span>'+(bal<0?'−':'')+mnYen(bal)+'</span><small>≈ $'+Math.round(Math.abs(bal)/159).toLocaleString('en-US')+'</small>';
  }
  mnRenderPossibility(bal);
  mnRenderFixed();
  mnRenderFuture();
  mnApplyTab();
  const now=new Date();
  const mk=now.getFullYear()+'-'+pad2(now.getMonth()+1);
  const alive=(DB.money||[]).filter(m=>!m.deleted);
  const month=alive.filter(m=>m.date.indexOf(mk)===0);
  const sumOut=month.filter(m=>m.kind==='out').reduce((a,m)=>a+m.amount,0);
  const sumIn=month.filter(m=>m.kind==='in').reduce((a,m)=>a+m.amount,0);
  const net=sumIn-sumOut;
  $('mnSumTitle').textContent=now.getFullYear()+'年'+(now.getMonth()+1)+'月';
  $('mnSumOut').textContent=mnYen(sumOut);
  $('mnSumIn').textContent=mnYen(sumIn);
  $('mnSumNet').innerHTML=(net<0?'−':'')+mnYen(net)+'<small>≈ $'+Math.round(Math.abs(net)/159).toLocaleString('en-US')+'</small>';
  $('mnListTitle').textContent='今月の記録';
  const rows=month.slice().sort((a,b)=> a.date!==b.date ? (a.date<b.date?1:-1) : b.createdAt-a.createdAt);
  $('mnList').innerHTML= rows.length ? rows.map(m=>{
    const d=m.date.slice(5).replace('-','/');
    return '<button type="button" class="mn-row" onclick="mnRowTap(\''+m.id+'\')">'
      +'<span class="mn-date">'+d+'</span><span class="mn-catname">'+esc(m.cat)+'</span>'
      +'<span class="mn-memo">'+esc(m.memo)+'</span>'
      +'<span class="mn-amt'+(m.kind==='in'?' in':'')+'">'+(m.kind==='in'?'+':'−')+mnYen(m.amount)+'</span></button>';
  }).join('') : '<p class="mn-empty">まだ記録がない。上の欄から最初の一件をどうぞ。</p>';
}
