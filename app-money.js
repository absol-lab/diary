/* Damplow: split from index.html in v5.23 (本人 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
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
  { price:1500,  label:'展覧会を1本見る（電車＋入館料）' },
  { price:3000,  label:'展覧会を見て、図録を持って帰る' },
  { price:5000,  label:'画材を補充する（絵具・筆・キャンバス）' },
  { price:8000,  label:'都内で映画＋飯＋本屋巡りの一日' },
  { price:12000, label:'鎌倉へ日帰り（電車＋昼飯＋寺を2つ）' },
  { price:15000, label:'横浜・みなとみらい＋中華街で食べ歩き' },
  { price:25000, label:'箱根に1泊（温泉＋美術館）' },
  { price:35000, label:'京都に1泊（新幹線＋宿＋寺巡り）' },
  { price:50000, label:'帰省する（新幹線往復）' },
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

/* 毎月の固定費: 初期値は空。金額は本人が端末で入力し、保存済みデータが正。 */
const MN_FIXED_DEFAULT=[
  { name:'家賃', amount:0 },
  { name:'電気・ガス', amount:0 },
  { name:'電気（その他）', amount:0 },
  { name:'水道', amount:0 },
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

/* 家計簿トップは「記録」(本人 2026-12-18 14:11)。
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


/* 未来のお金マップ。未来に大きな支出が来る場面を、今の残高と
   並べて見比べるタブ。一覧はカード式、押したら下シートで
   細かいこと。金額はここに書かず、家計簿の記録と固定費が正。
   場面の文言は一般的なものだけを置く。 */
const MN_FUTURE_SNAPSHOT={ date:'', balance:0, bank:0, wallet:0, janEnd:0, free:0 };
const MN_FUTURE=[
 { id:'income', when:'収入が変わる時', title:'収入の変化', amount:null, amountLabel:'金額は記録で確認', cert:'未確認',
   note:'収入が止まる・変わる時期。最後の収入の額と入る日を確認する。',
   detail:['収入の変化がある月は、その月と翌月の固定費を先に押さえる。','額と日付が分かったら家計簿に記録する。'] },
 { id:'rent', when:'毎月末', title:'家賃・光熱', amount:null, amountLabel:'金額は固定費で確認', cert:'未確認',
   note:'家賃＋光熱費。金額は家計簿の固定費と記録が正。',
   detail:['金額は家計簿の固定費と記録が正。','季節で光熱費が上がる月は多めに見る。'] },
 { id:'travel', when:'試験・移動の時期', title:'移動・滞在', amount:null, amountLabel:'金額 未確認', cert:'未確認',
   note:'移動距離と宿泊の有無で変わる。',
   detail:['日程と場所が決まると、交通費と宿代が確定する。','金額は未確認。決まったら家計簿に記録する。'] },
 { id:'enroll', when:'進学が決まった時', title:'入学手続', amount:null, amountLabel:'金額は公表額で確認', cert:'未確認', branch:true,
   note:'入学前に払う額。進む先で大きく変わるので、合計しない。',
   detail:['入学料・教材費・授業料の支払時期を分けて確認する。','数字は進学先の公表額と合格時の書類で確認する。','負担者は決めつけず、確認してから記録する。'] },
 { id:'move', when:'住まいが変わる時', title:'引っ越し', amount:null, amountLabel:'金額 未確認', cert:'未確認',
   note:'敷金・礼金・家具・引っ越し代。通学できる場合は小さくなる。',
   detail:['敷金・礼金・家具・引っ越し代を分けて見積もる。','確定額ではない。物件が決まったら記録する。'] },
 { id:'make', when:'在学中〜卒業', title:'制作費・卒業制作・展示', amount:null, amountLabel:'金額 未確認', cert:'未確認',
   note:'大きいキャンバス、絵具、額装、展示。作品の規模で変わる。',
   detail:['個人の画材・材料は自己負担が基本。','ここは削る場所ではなく、備える場所。'] },
 { id:'accident', when:'いつでも', title:'事故の予備', amount:null, amountLabel:'金額 未確認', cert:'未確認',
   note:'機器の故障、病気、急な帰省で借りずに済むための金。',
   detail:['壊れる・体調を崩す・急に帰る、は時期を選ばない。','貯金の最初の目標として置くのに向いた場面。'] },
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
  let h='<section class="hv-card mn-future-now" aria-label="今の残高">'
    +'<div class="mn-future-now-top"><span>今の残高'+(live===null?'（'+s.date+'時点）':'')+'</span><b>'+mnYen(bal)+'</b></div>'
    +'<p class="mn-future-sub">この残りは自由分ではない。今月の固定費と生活費はまだ引いていない。金額は家計簿の記録が正。</p>'
    +'<div class="mn-future-unknown"><b>次に確認すること</b><ul>'
    +'<li>次の収入の額と入る日（未確認）</li>'
    +'<li>未確認：大きな支出の負担者</li>'
    +'<li>奨学金・入学料免除・授業料減免の申請期限</li></ul></div></section>';
  h+='<p class="mn-future-scale">棒は金額の桁を見る図。左から1万円・10万円・100万円の位置で、長さそのままの比例ではない。斜線は推定の幅。</p>';
  h+='<div class="mn-future-rail">';
  let branchOpen=false;
  MN_FUTURE.forEach(x=>{
    if(x.branch && !branchOpen){
      branchOpen=true;
      h+='<div class="mn-future-branch"><div class="mn-future-branch-head">合格したら進む先（どれか1つ。合計しない）</div>';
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
