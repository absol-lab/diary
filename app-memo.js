/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= memo (integrated 2026-11-12; same memo.json + per-memo merge as the standalone memo app) ================= */
const MEMO_LS='diaryStandalone.memo.v1';
let MemoDB={ memos:[], deleted:{}, folders:[], trash:[] };
try{ const d=JSON.parse(localStorage.getItem(MEMO_LS)||'null'); if(d && Array.isArray(d.memos)) MemoDB={ memos:d.memos, deleted:d.deleted||{}, folders:Array.isArray(d.folders)?d.folders:[], trash:Array.isArray(d.trash)?d.trash:[] }; }catch(e){}
let memoDirty=false, memoEditSeq=0, memoSyncTimer=null;
let memoEditId=null, memoEditIsNew=false, memoLastDeleted=null, memoToastTimer=null, memoSearchQ='';
function saveMemoLocal(){ try{ localStorage.setItem(MEMO_LS, JSON.stringify(MemoDB)); }catch(e){} }
function memoById(id){ return MemoDB.memos.find(m=>m.id===id)||null; }
function memoSorted(){ return MemoDB.memos.slice().sort((a,b)=> (b.updatedAt||'').localeCompare(a.updatedAt||'')); }
function memoTitleOf(body){ const lines=(body||'').split('\n').map(s=>s.trim()).filter(Boolean); return lines.length?lines[0]:'（無題）'; }
function memoSnippetOf(body){ const lines=(body||'').split('\n').map(s=>s.trim()).filter(Boolean); return lines.slice(1).join(' '); }
function memoFmtDate(iso){
  if(!iso) return '';
  const d=new Date(iso), t=new Date();
  const hm=pad2(d.getHours())+':'+pad2(d.getMinutes());
  if(d.toDateString()===t.toDateString()) return '今日 '+hm;
  const y=new Date(t); y.setDate(t.getDate()-1);
  if(d.toDateString()===y.toDateString()) return '昨日 '+hm;
  return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()+' '+hm;
}
function memoNowISO(){ return new Date().toISOString(); }
let memoUidSeq=0;
function memoNewId(){ return 'm'+Date.now().toString(36)+(memoUidSeq++).toString(36)+Math.floor(Math.random()*1296).toString(36); }
/* Per-memo merge, identical semantics to the standalone memo app:
   newer updatedAt wins per id; a tombstone at/after updatedAt deletes. */
function mergeMemoData(local, remote){
  const deleted={};
  [local.deleted||{}, remote.deleted||{}].forEach(src=>{ Object.keys(src).forEach(id=>{ if(!deleted[id] || src[id]>deleted[id]) deleted[id]=src[id]; }); });
  const byId={};
  [local.memos||[], remote.memos||[]].forEach(list=>{ list.forEach(m=>{ const ex=byId[m.id]; if(!ex || (m.updatedAt||'')>(ex.updatedAt||'')) byId[m.id]=m; }); });
  const tById={};
  [local.trash||[], remote.trash||[]].forEach(list=>{ list.forEach(t=>{ const ex=tById[t.id]; if(!ex || (t.deletedAt||'')>(ex.deletedAt||'')) tById[t.id]=t; }); });
  Object.keys(tById).forEach(id=>{
    const t=tById[id];
    if(deleted[id] && deleted[id]>=(t.deletedAt||'')){ delete tById[id]; return; }
    const m=byId[id];
    if(m && (m.updatedAt||'')>(t.deletedAt||'')){ delete tById[id]; }
    else if(m){ delete byId[id]; }
  });
  const memos=Object.values(byId).filter(m=> !(deleted[m.id] && deleted[m.id]>=(m.updatedAt||'')));
  const trash=Object.values(tById).filter(t=> !(deleted[t.id] && deleted[t.id]>=(t.deletedAt||'')));
  const fById={};
  [local.folders||[], remote.folders||[]].forEach(list=>{ list.forEach(f=>{ const ex=fById[f.id]; if(!ex || (f.updatedAt||'')>(ex.updatedAt||'')) fById[f.id]=f; }); });
  const folders=Object.values(fById).filter(f=> !(deleted[f.id] && deleted[f.id]>=(f.updatedAt||'')));
  return { memos, deleted, folders, trash };
}
function touchMemo(){
  memoDirty=true; memoEditSeq++; saveMemoLocal(); renderMemoSyncNote();
  if(memoSyncTimer) clearTimeout(memoSyncTimer);
  memoSyncTimer=setTimeout(()=>{ syncNow('memo'); }, 2500);
}
let memoFolderFilter='all', memoTagFilter='', memoLastDeletedFolder=null, memoEditingFolderId=null;
function memoFolderById(id){ return (MemoDB.folders||[]).find(f=>f.id===id)||null; }
function memoEffFolderId(m){ return (m.folderId && memoFolderById(m.folderId)) ? m.folderId : null; }
function memoTagsOf(m){ return Array.isArray(m.tags) ? m.tags : []; }
function memoParseTags(str){
  const out=[];
  String(str||'').split(/[,、]/).forEach(t=>{ const v=t.trim().replace(/['"<>\\]/g,''); if(v && !out.includes(v)) out.push(v); });
  return out.slice(0,20);
}
function memoAllTags(){
  const counts={};
  MemoDB.memos.forEach(m=>memoTagsOf(m).forEach(t=>{ counts[t]=(counts[t]||0)+1; }));
  return Object.keys(counts).sort((a,b)=> (counts[b]-counts[a]) || a.localeCompare(b,'ja')).map(t=>({ tag:t, n:counts[t] }));
}
function memoSetFolderFilter(f){ memoFolderFilter=f; renderMemoList(); }
function memoSetTagFilter(t){ memoTagFilter=(memoTagFilter===t)?'':t; renderMemoList(); }
/* ===== memo v2.47: folders root + scoped list (Apple Notes style) ===== */
let memoScope={ kind:'all' }, memoReturnTo='memo', memoLpStamp=0, memoPinOpen=true;
const MEMO_FOLDER_SVG='<svg viewBox="0 0 24 24" fill="#c0c0c0" stroke="#000080" stroke-width="1.4" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 015.5 5h3L10 7h8.5A2.5 2.5 0 0121 9.5v8A2.5 2.5 0 0118.5 20h-13A2.5 2.5 0 013 17.5v-10z"/></svg>';
const MEMO_TRASH_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="#000080" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9.5 7V5.2A1.2 1.2 0 0110.7 4h2.6a1.2 1.2 0 011.2 1.2V7M6.5 7l.9 12.2A1.5 1.5 0 008.9 20.5h6.2a1.5 1.5 0 001.5-1.3L17.5 7"/></svg>';
const memoIcon17=(name,fallback)=>(window.DamplowButtonIcons?window.DamplowButtonIcons.html(name,'memo17'):fallback);
const MEMO_FOLDER_SM='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 015.5 5h3L10 7h8.5A2.5 2.5 0 0121 9.5v8A2.5 2.5 0 0118.5 20h-13A2.5 2.5 0 013 17.5v-10z"/></svg>';
function memoRowDate(iso){ if(!iso) return ''; const d=new Date(iso); return d.getFullYear()+'/'+pad2(d.getMonth()+1)+'/'+pad2(d.getDate()); }
function memoMonthKey(iso){ const d=new Date(iso||0); return d.getFullYear()+'-'+pad2(d.getMonth()+1); }
function memoMonthLabel(key){ const p=key.split('-'); return (+p[0]===new Date().getFullYear()) ? (+p[1])+'月' : p[0]+'年'+(+p[1])+'月'; }
function openMemoList(kind, id){ memoScope={ kind:kind, id:id||null }; showView('memolist'); }
function closeMemoList(){ showView('memo'); }
function openMemoSearch(){ memoScope={ kind:'search' }; memoSearchQ=''; const inp=$('memolistsearch'); if(inp) inp.value=''; showView('memolist'); setTimeout(()=>{ try{ $('memolistsearch').focus({ preventScroll:true }); }catch(e){} }, 380); }
function memoNewFolderPrompt(){
  openSheet('<h3>新規フォルダ</h3><div class="memosearchrow" style="padding:4px 0 10px"><input id="memofoldername" type="text" placeholder="フォルダ名" autocomplete="off"></div><button class="sheetbtn primary" onclick="memoCreateFolderFromSheet()">作成</button><button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
  setTimeout(()=>{ try{ $('memofoldername').focus(); }catch(e){} }, 120);
}
function memoCreateFolderFromSheet(){
  const inp=$('memofoldername'); const name=inp ? inp.value.trim() : ''; if(!name){ closeSheet(); return; }
  const ts=memoNowISO();
  if(!Array.isArray(MemoDB.folders)) MemoDB.folders=[];
  MemoDB.folders.push({ id: memoNewId(), name, createdAt: ts, updatedAt: ts });
  closeSheet(); touchMemo(); renderMemoRoot();
}
function renderMemoRoot(){
  if(!Array.isArray(MemoDB.trash)) MemoDB.trash=[];
  const cutoff=Date.now()-30*864e5; let purged=false;
  MemoDB.trash.slice().forEach(t=>{ if(new Date(t.deletedAt||0).getTime()<cutoff){ MemoDB.trash=MemoDB.trash.filter(x=>x.id!==t.id); MemoDB.deleted[t.id]=memoNowISO(); purged=true; } });
  if(purged) touchMemo();
  const box=$('memofolderlist2'); if(!box) return;
  const counts={ none:0 };
  MemoDB.memos.forEach(m=>{ const f=memoEffFolderId(m); if(f) counts[f]=(counts[f]||0)+1; else counts.none++; });
  const row=(icon,label,n,onclick)=>'<button class="mfrow2" onclick="'+onclick+'"><span class="mficon">'+icon+'</span><span class="mflabel">'+esc(label)+'</span><span class="mfcount">'+n+'</span><span class="mfchev">›</span></button>';
  let html='<div class="mcard">';
  html+=row(memoIcon17('memofolder',MEMO_FOLDER_SVG),'すべてのメモ',MemoDB.memos.length,"openMemoList('all')");
  (MemoDB.folders||[]).slice().sort((a,b)=> (a.createdAt||'').localeCompare(b.createdAt||'')).forEach(f=>{ html+=row(memoIcon17('memofolder',MEMO_FOLDER_SVG), f.name+(f.aiHidden?'（AIに見せない）':''), counts[f.id]||0, "openMemoList('folder','"+f.id+"')"); });
  html+=row(memoIcon17('memofolder',MEMO_FOLDER_SVG),'未分類',counts.none,"openMemoList('none')");
  html+=row(memoIcon17('memotrash',MEMO_TRASH_SVG),'最近削除した項目',MemoDB.trash.length,"openMemoList('trash')");
  html+='</div>';
  const due=MemoDB.memos.filter(m=>m.remindAt && new Date(m.remindAt)<=new Date()).sort((a,b)=>a.remindAt.localeCompare(b.remindAt));
  if(due.length) html='<div class="mcard orgdue">'+due.map(m=>'<button class="mfrow2" onclick="openMemo(\''+m.id+'\')"><span class="mflabel">期限：'+esc(memoTitleOf(m.body))+'</span><span class="mfcount">'+esc(memoFmtDate(m.remindAt))+'</span></button>').join('')+'</div>'+html;
  box.innerHTML=html;
  const tsec=$('memotagsec');
  if(tsec){
    const tags=memoAllTags();
    tsec.innerHTML = tags.length ? '<div class="msechead">タグ</div><div class="mtagchips">'+tags.map(x=>'<button class="mtchip" data-tag="'+esc(x.tag)+'">#'+esc(x.tag)+' <span class="n">'+x.n+'</span></button>').join('')+'</div>' : '';
    tsec.querySelectorAll('.mtchip').forEach(b=>{ b.addEventListener('click', ()=> openMemoList('tag', b.dataset.tag)); });
  }
  renderMemoSyncNote();
}
function memoScopeItems(){
  const k=memoScope.kind;
  if(k==='trash') return (MemoDB.trash||[]).slice().sort((a,b)=> (b.deletedAt||'').localeCompare(a.deletedAt||''));
  let items=memoSorted();
  if(k==='folder') items=items.filter(m=> memoEffFolderId(m)===memoScope.id);
  else if(k==='none') items=items.filter(m=> !memoEffFolderId(m));
  else if(k==='tag') items=items.filter(m=> memoTagsOf(m).includes(memoScope.id));
  else if(k==='search'){
    const q=memoSearchQ.trim().toLowerCase();
    if(q) items=items.filter(m=> (m.body||'').toLowerCase().includes(q) || memoTagsOf(m).some(t=> t.toLowerCase().includes(q)));
    else items=[];
  }
  return items;
}
function memoScopeTitle(){
  const k=memoScope.kind;
  if(k==='all') return 'すべてのメモ';
  if(k==='folder'){ const f=memoFolderById(memoScope.id); return f ? f.name : 'すべてのメモ'; }
  if(k==='none') return '未分類';
  if(k==='tag') return '#'+memoScope.id;
  if(k==='trash') return '最近削除した項目';
  if(k==='search') return '検索';
  return 'メモ';
}
function memoNoteRow(m, showFolder, isTrash){
  const t=memoTitleOf(m.body), s=memoSnippetOf(m.body);
  const date=memoRowDate(isTrash ? m.deletedAt : m.updatedAt);
  const ef=memoEffFolderId(m), f=ef ? memoFolderById(ef) : null;
  const org=(m.remindAt ? '<div class="mline3"><span>期限 '+esc(memoFmtDate(m.remindAt))+'</span></div>' : '')+(memoAiHidden(m) ? '<div class="mline3"><span>AIに見せない</span></div>' : '');
  return '<button class="mnote" data-id="'+m.id+'" onclick="memoNoteTap(\''+m.id+'\')"><div class="mtitle">'+esc(t)+'</div><div class="mline2">'+date+(s ? '　'+esc(s) : '　追加テキストなし')+'</div>'+org+(showFolder ? '<div class="mline3">'+MEMO_FOLDER_SM+'<span>'+esc(f ? f.name : '未分類')+'</span></div>' : '')+'</button>';
}
function memoNoteTap(id){
  if(Date.now()-memoLpStamp<600) return;
  if(memoScope.kind==='trash') openTrashNoteMenu(id);
  else openMemo(id);
}
function renderMemoList(){
  if(memoScope.kind==='folder' && !memoFolderById(memoScope.id)) memoScope={ kind:'all' };
  const el=$('memolist'); if(!el) return;
  const title=$('memolisttitle'); if(title) title.textContent=memoScopeTitle();
  const items=memoScopeItems();
  const sub=$('memolistsub'); if(sub) sub.textContent=items.length ? items.length+'件のメモ' : '';
  const srow=$('memolistsearchrow'); if(srow) srow.style.display = memoScope.kind==='search' ? '' : 'none';
  const sbar=$('memolistbar'); if(sbar) sbar.style.display = memoScope.kind==='search' ? 'none' : '';
  if(!items.length){
    el.innerHTML='<div class="memoempty">'+(memoScope.kind==='search' ? (memoSearchQ.trim() ? '見つかりませんでした' : '') : memoScope.kind==='trash' ? '削除したメモはありません' : 'このフォルダにはメモがありません')+'</div>';
    return;
  }
  const isTrash=memoScope.kind==='trash';
  const showFolder=(memoScope.kind==='all' || memoScope.kind==='search' || memoScope.kind==='tag');
  let html='';
  let rest=items;
  if(!isTrash && memoScope.kind!=='search'){
    const pinned=items.filter(m=> m.pinned);
    rest=items.filter(m=> !m.pinned);
    if(pinned.length){
      html+='<div class="mgrouphead"><span>ピン留め</span><button class="mpillbtn" style="height:30px;padding:0 10px;font-size:12.5px" onclick="memoPinOpen=!memoPinOpen;renderMemoList()">'+(memoPinOpen?'閉じる':'開く')+'</button></div>';
      if(memoPinOpen) html+='<div class="mnotecard">'+pinned.map(m=> memoNoteRow(m, showFolder, false)).join('')+'</div>';
    }
  }
  const groups={};
  rest.forEach(m=>{ const key=memoMonthKey(isTrash ? m.deletedAt : m.updatedAt); (groups[key]=groups[key]||[]).push(m); });
  Object.keys(groups).sort().reverse().forEach(key=>{
    html+='<div class="mgrouphead"><span>'+memoMonthLabel(key)+'</span></div><div class="mnotecard">'+groups[key].map(m=> memoNoteRow(m, showFolder, isTrash)).join('')+'</div>';
  });
  el.innerHTML=html;
  if(flashMemoId){ const w=el.querySelector('[data-id="'+flashMemoId+'"]'); if(w) w.classList.add('flash'); flashMemoId=null; }
  el.querySelectorAll('.mnote').forEach(b=>{
    let t=null;
    b.addEventListener('touchstart', ()=>{ t=setTimeout(()=>{ memoLpStamp=Date.now(); if(memoScope.kind==='trash') openTrashNoteMenu(b.dataset.id); else openMemoNoteMenu(b.dataset.id); }, 480); }, { passive:true });
    ['touchend','touchmove','touchcancel'].forEach(ev=> b.addEventListener(ev, ()=>{ if(t) clearTimeout(t); }, { passive:true }));
  });
}
function openMemoNoteMenu(id){
  const m=memoById(id); if(!m) return;
  openSheet('<h3>'+esc(memoTitleOf(m.body))+'</h3>'+
    '<button class="sheetbtn" onclick="memoTogglePin(\''+id+'\');closeSheet();renderMemoList()">'+(m.pinned ? 'ピン留めを外す' : 'ピン留めする')+'</button>'+
    '<button class="sheetbtn" onclick="openMemoMoveMenu(\''+id+'\')">フォルダへ移動</button>'+
    '<button class="sheetbtn danger" onclick="closeSheet();deleteMemoById(\''+id+'\',true);renderMemoList()">削除する</button>'+
    '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
function openMemoMoveMenu(id){
  let html='<h3>移動先のフォルダ</h3><button class="sheetbtn" onclick="memoMoveMemo(\''+id+'\',null)">未分類</button>';
  (MemoDB.folders||[]).slice().sort((a,b)=> (a.createdAt||'').localeCompare(b.createdAt||'')).forEach(f=>{ html+='<button class="sheetbtn" onclick="memoMoveMemo(\''+id+'\',\''+f.id+'\')">'+esc(f.name)+'</button>'; });
  html+='<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>';
  openSheet(html);
}
function memoTogglePin(id){ const m=memoById(id); if(!m) return; m.pinned=!m.pinned; touchMemo(); }
function memoMoveMemo(id, fid){
  const m=memoById(id); closeSheet(); if(!m) return;
  m.folderId=fid; touchMemo(); renderMemoList();
}
function openTrashNoteMenu(id){
  const t=(MemoDB.trash||[]).find(x=> x.id===id); if(!t) return;
  openSheet('<h3>'+esc(memoTitleOf(t.body))+'</h3>'+
    '<button class="sheetbtn" onclick="memoRestoreFromTrash(\''+id+'\');closeSheet();renderMemoList()">復元する</button>'+
    '<button class="sheetbtn danger" onclick="memoPurgeAsk(\''+id+'\')">完全に削除する</button>'+
    '<button class="sheetbtn" onclick="closeSheet()">キャンセル</button>');
}
async function memoPurgeAsk(id){
  const ok=await sheetConfirm('完全に削除', '元に戻せません。本当に削除しますか？', '削除する', true);
  if(!ok) return;
  memoPurgeFromTrash(id); renderMemoList();
}
function memoRestoreFromTrash(id){
  if(!Array.isArray(MemoDB.trash)) return;
  const t=MemoDB.trash.find(x=> x.id===id); if(!t) return;
  MemoDB.trash=MemoDB.trash.filter(x=> x.id!==id);
  const m=Object.assign({}, t); delete m.deletedAt;
  if(!memoById(id)) MemoDB.memos.push(m);
  touchMemo();
}
function memoPurgeFromTrash(id){
  if(!Array.isArray(MemoDB.trash)) return;
  MemoDB.trash=MemoDB.trash.filter(x=> x.id!==id);
  MemoDB.deleted[id]=memoNowISO();
  touchMemo();
}
function renderMemoSyncNote(){
  const el=$('memosyncbar'); if(!el) return;
  let html;
  if(syncStatus==='syncing') html='同期中…';
  else if(syncStatus==='error') html='<span class="err">同期エラー</span>';
  else if(!relayReady()) html='中継未設定（端末内に保存中）';
  else if(memoDirty) html='未保存の変更があります';
  else if(lastSyncAt) html='同期済み（'+pad2(new Date(lastSyncAt).getHours())+':'+pad2(new Date(lastSyncAt).getMinutes())+'）';
  else html='接続済み';
  el.innerHTML=html;
}
function memoSyncBarTap(){
  if(syncStatus==='syncing') return;
  if(!relayReady()){ sheetInfo('中継未設定', '設定タブの「同期と写真」で、中継のシークレットを貼ってください。'); return; }
  syncNow('manual');
}
function memoUpdatePinBtn(m){ const b=$('memopin'); if(b) b.classList.toggle('on', !!(m && m.pinned)); }
function fillMemoEditorControls(m){
  const sel=$('memofoldersel'); if(!sel) return;
  const cur = m ? memoEffFolderId(m) : (memoScope.kind==='folder' ? memoScope.id : null);
  sel.innerHTML='<option value="">未分類</option>'+(MemoDB.folders||[]).slice().sort((a,b)=> (a.createdAt||'').localeCompare(b.createdAt||'')).map(f=>'<option value="'+esc(f.id)+'">'+esc(f.name)+'</option>').join('');
  sel.value=cur||'';
  $('memotags').value = m ? memoTagsOf(m).join(', ') : '';
  memoUpdatePinBtn(m);
}
function renderMemoTagSug(m){
  const el=$('memotagsug'); if(!el) return;
  const have = m ? memoTagsOf(m) : memoParseTags($('memotags').value);
  const sug = memoAllTags().filter(x=> !have.includes(x.tag)).slice(0,12);
  el.innerHTML = sug.map(x=>'<button onclick="memoAddTagSug(\''+esc(x.tag)+'\')">＋ #'+esc(x.tag)+'</button>').join('');
}
function memoAddTagSug(tag){
  const cur=memoParseTags($('memotags').value);
  if(!cur.includes(tag)) cur.push(tag);
  $('memotags').value=cur.join(', ');
  applyMemoTags();
  renderMemoTagSug(memoEditId ? memoById(memoEditId) : null);
}
function applyMemoFolder(){
  if(!memoEditId) return;
  const m=memoById(memoEditId); if(!m) return;
  const v=$('memofoldersel').value||null;
  if((m.folderId||null)===v) return;
  m.folderId=v; m.updatedAt=memoNowISO(); touchMemo();
}
function applyMemoTags(){
  if(!memoEditId) return;
  const m=memoById(memoEditId); if(!m) return;
  const tags=memoParseTags($('memotags').value);
  if(JSON.stringify(memoTagsOf(m))===JSON.stringify(tags)) return;
  m.tags=tags; m.updatedAt=memoNowISO(); touchMemo();
}
/* ===== memo editor: rich text (v2.47) ===== */
let memoSavedRange=null;
function memoSanitizeHtml(html){
  const box=document.createElement('div'); box.innerHTML=String(html||'');
  const okTags={ DIV:1, P:1, BR:1, SPAN:1, B:1, STRONG:1, I:1, EM:1, U:1, S:1, STRIKE:1, UL:1, OL:1, LI:1, H1:1, H2:1, H3:1, PRE:1, IMG:1, FONT:1, BLOCKQUOTE:1 };
  const walk=(node)=>{
    Array.prototype.slice.call(node.childNodes).forEach(ch=>{
      if(ch.nodeType===3) return;
      if(ch.nodeType!==1){ ch.remove(); return; }
      if(!okTags[ch.tagName]){ const t=document.createTextNode(ch.textContent||''); ch.replaceWith(t); return; }
      walk(ch);
      Array.prototype.slice.call(ch.attributes||[]).forEach(a=>{
        const n=a.name.toLowerCase();
        if(ch.tagName==='IMG' && n==='src' && /^data:image\//.test(a.value)) return;
        if(ch.tagName==='FONT' && n==='color') return;
        if(ch.tagName==='SPAN' && n==='style'){ const m=/color\s*:\s*([^;]+)/i.exec(a.value||''); if(m){ ch.setAttribute('style','color:'+m[1].trim()); return; } }
        if(n==='class' && (ch.getAttribute('class')||'').split(/\s+/).indexOf('mchk')>=0){ ch.setAttribute('class','mchk'); return; }
        if(n==='data-done' && (a.value==='0' || a.value==='1')) return;
        ch.removeAttribute(a.name);
      });
      if(ch.tagName==='IMG' && !/^data:image\//.test(ch.getAttribute('src')||'')) ch.remove();
    });
  };
  walk(box);
  return box.innerHTML;
}
function memoTextToHtml(text){
  const lines=String(text||'').split('\n');
  if(!lines.some(l=> l.trim())) return '';
  return lines.map(l=> '<div>'+(l.trim() ? esc(l) : '<br>')+'</div>').join('');
}
function memoEditorText(){ const ed=$('memoeditor'); return ed ? (ed.innerText||'').replace(/ /g,' ') : ''; }
function memoEditorChanged(){
  const ed=$('memoeditor'); if(!ed) return;
  const text=memoEditorText();
  ed.classList.toggle('isEmpty', !text.trim() && !ed.querySelector('img'));
  const ts=memoNowISO();
  if(memoEditIsNew && memoEditId===null){
    if(!text.trim() && !ed.querySelector('img')) return;
    memoEditId=memoNewId();
    MemoDB.memos.push({ id:memoEditId, body:text, html:memoSanitizeHtml(ed.innerHTML), createdAt:ts, updatedAt:ts, folderId: $('memofoldersel').value||null, tags: memoParseTags($('memotags').value), pinned:false });
    $('memodel').style.display='';
  } else if(memoEditId){
    const m=memoById(memoEditId);
    if(m){ m.body=text; m.html=memoSanitizeHtml(ed.innerHTML); m.updatedAt=ts; }
  }
  $('memometa').textContent=memoFmtDate(ts)+' ・ '+text.length+'文字';
  touchMemo();
}
function memoSaveSel(){ try{ const s=window.getSelection(); if(s && s.rangeCount && $('memoeditor').contains(s.anchorNode)) memoSavedRange=s.getRangeAt(0).cloneRange(); }catch(e){} }
function memoRestoreSel(){
  const ed=$('memoeditor'); if(!ed) return;
  try{ ed.focus({ preventScroll:true }); }catch(e){ try{ ed.focus(); }catch(e2){} }
  if(memoSavedRange){ try{ const s=window.getSelection(); s.removeAllRanges(); s.addRange(memoSavedRange); }catch(e){} }
}
function memoCurBlock(){
  const ed=$('memoeditor'); if(!ed) return null;
  let n=null; try{ const s=window.getSelection(); n=s && s.rangeCount ? s.anchorNode : null; }catch(e){}
  if(!n || !ed.contains(n)) return ed.lastElementChild;
  while(n && n.parentNode!==ed) n=n.parentNode;
  return n && n.nodeType===1 ? n : null;
}
function memoFmtAfter(){ memoSaveSel(); memoEditorChanged(); memoFmtRefresh(); }
function memoFmtCmd(cmd){ memoRestoreSel(); try{ document.execCommand(cmd, false, null); }catch(e){} memoFmtAfter(); }
function memoFmtBlock(tag){
  memoRestoreSel();
  try{ document.execCommand('formatBlock', false, tag); }catch(e){}
  memoFmtAfter();
}
function memoFmtColor(c){
  memoRestoreSel();
  let col=c;
  if(!col){ try{ col=getComputedStyle($('memoeditor')).color; }catch(e){ col='#ffffff'; } }
  try{ document.execCommand('foreColor', false, col); }catch(e){}
  memoFmtAfter();
}
function memoFmtList(kind){ memoRestoreSel(); try{ document.execCommand(kind==='ol' ? 'insertOrderedList' : 'insertUnorderedList', false, null); }catch(e){} memoFmtAfter(); }
function memoToggleChecklistBlock(){
  const blk=memoCurBlock(); if(!blk) return;
  blk.classList.toggle('mchk');
  if(blk.classList.contains('mchk')){ if(!blk.dataset.done) blk.dataset.done='0'; }
  else blk.removeAttribute('data-done');
}
function memoFmtChecklistBtn(){ memoRestoreSel(); memoToggleChecklistBlock(); memoFmtAfter(); }
function memoFmtRefresh(){
  const bar=$('memofmtbar'); if(!bar) return;
  ['bold','italic','underline','strikeThrough'].forEach(cmd=>{
    const b=bar.querySelector('[data-cmd="'+cmd+'"]'); if(!b) return;
    let on=false; try{ on=document.queryCommandState(cmd); }catch(e){}
    b.classList.toggle('on', !!on);
  });
  const blk=memoCurBlock();
  const tag=blk ? blk.tagName : '';
  const map={ H1:'title', H2:'h', H3:'h3', PRE:'mono', P:'body', DIV:'body' };
  bar.querySelectorAll('[data-style]').forEach(b=> b.classList.toggle('on', map[tag]===b.dataset.style));
  const cl=bar.querySelector('[data-chk]'); if(cl) cl.classList.toggle('on', !!(blk && blk.classList.contains('mchk')));
}
function openMemoFmt(){
  memoSaveSel();
  const colors=['#f0564a','#f08c2e','#e8b93c','#4caf7d','#3e9bff','#b07fe8'];
  openSheet('<div id="memofmtbar"><h3>フォーマット</h3>'+
    '<div class="fmtstyles">'+
    '<button class="fmtchip" data-style="title" onpointerdown="event.preventDefault()" onclick="memoFmtBlock(\'H1\')">タイトル</button>'+
    '<button class="fmtchip" data-style="h" onpointerdown="event.preventDefault()" onclick="memoFmtBlock(\'H2\')">見出し</button>'+
    '<button class="fmtchip" data-style="h3" onpointerdown="event.preventDefault()" onclick="memoFmtBlock(\'H3\')">小見出し</button>'+
    '<button class="fmtchip" data-style="body" onpointerdown="event.preventDefault()" onclick="memoFmtBlock(\'P\')">本文</button>'+
    '<button class="fmtchip" data-style="mono" onpointerdown="event.preventDefault()" onclick="memoFmtBlock(\'PRE\')">等幅</button></div>'+
    '<div class="fmtrow">'+
    '<button class="fmtbtn" data-cmd="bold" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'bold\')"><b>B</b></button>'+
    '<button class="fmtbtn" data-cmd="italic" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'italic\')"><i>I</i></button>'+
    '<button class="fmtbtn" data-cmd="underline" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'underline\')"><u>U</u></button>'+
    '<button class="fmtbtn" data-cmd="strikeThrough" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'strikeThrough\')"><s>S</s></button></div>'+
    '<div class="fmtcolors"><button class="fmtcolor" style="background:var(--text)" onpointerdown="event.preventDefault()" onclick="memoFmtColor(null)" aria-label="標準の色"></button>'+
    colors.map(c=> '<button class="fmtcolor" style="background:'+c+'" onpointerdown="event.preventDefault()" onclick="memoFmtColor(\''+c+'\')" aria-label="文字色"></button>').join('')+'</div>'+
    '<div class="fmtrow">'+
    '<button class="fmtbtn" onpointerdown="event.preventDefault()" onclick="memoFmtList(\'ul\')">・リスト</button>'+
    '<button class="fmtbtn" onpointerdown="event.preventDefault()" onclick="memoFmtList(\'ol\')">1.リスト</button>'+
    '<button class="fmtbtn" data-chk="1" onpointerdown="event.preventDefault()" onclick="memoFmtChecklistBtn()">✓ チェック</button></div>'+
    '<div class="fmtrow">'+
    '<button class="fmtbtn" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'outdent\')">インデント減</button>'+
    '<button class="fmtbtn" onpointerdown="event.preventDefault()" onclick="memoFmtCmd(\'indent\')">インデント増</button></div>'+
    '<button class="sheetbtn" onclick="closeSheet()">閉じる</button></div>');
  memoFmtRefresh();
}
function memoPhotoPick(){ memoSaveSel(); const f=$('memofile'); if(f){ f.value=''; f.click(); } }
async function memoPhotoChosen(){
  const f=$('memofile'); const file=f && f.files && f.files[0]; if(!file) return;
  const dataUrl=await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>res(null); r.readAsDataURL(file); });
  if(!dataUrl) return;
  const small=await makeInlineCopy(dataUrl);
  memoRestoreSel();
  try{ document.execCommand('insertImage', false, small); }catch(e){}
  memoFmtAfter();
}
function memoBarFit(){
  if(currentView!=='memoedit') return;
  const bar=$('memoebar'); if(!bar) return;
  const vv=window.visualViewport;
  let kb=0;
  if(vv) kb=Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
  bar.style.bottom=kb+'px';
  bar.style.paddingBottom = kb>0 ? '8px' : 'calc(8px + env(safe-area-inset-bottom, 0px))';
}
function toggleMemoPinCurrent(){
  if(!memoEditId) return;
  const m=memoById(memoEditId); if(!m) return;
  m.pinned=!m.pinned; touchMemo(); memoUpdatePinBtn(m);
}
function openMemo(id){
  const m=memoById(id); if(!m) return;
  memoEditId=id; memoEditIsNew=false;
  memoReturnTo = currentView==='memolist' ? 'memolist' : 'memo';
  fillMemoEditorControls(m);
  const ed=$('memoeditor');
  ed.innerHTML = m.html ? memoSanitizeHtml(m.html) : memoTextToHtml(m.body);
  ed.classList.toggle('isEmpty', !(m.body||'').trim() && !ed.querySelector('img'));
  $('memometa').textContent=memoFmtDate(m.updatedAt)+' ・ '+(m.body||'').length+'文字';
  $('memodel').style.display='';
  showView('memoedit');
  setTimeout(memoBarFit, 60);
}
function newMemo(){
  memoEditId=null; memoEditIsNew=true;
  memoReturnTo = currentView==='memolist' ? 'memolist' : 'memo';
  fillMemoEditorControls(null);
  const ed=$('memoeditor');
  ed.innerHTML=''; ed.classList.add('isEmpty');
  $('memometa').textContent='新しいメモ';
  $('memodel').style.display='none';
  showView('memoedit');
  setTimeout(()=>{ try{ $('memoeditor').focus({ preventScroll:true }); }catch(e){} memoBarFit(); }, 380);
}
function memoBackFromEditor(){
  if(memoReturnTo==='memolist') showView('memolist');
  else showView('memo');
}
function closeMemoEditor(){
  const mWasNew = memoEditIsNew;
  memoEditorChanged();
  if(memoEditId){
    const m=memoById(memoEditId);
    const ed=$('memoeditor');
    const hasImg=!!(ed && ed.querySelector('img'));
    if(m && !(m.body||'').trim() && !hasImg) deleteMemoById(memoEditId, !memoEditIsNew);
  }
  if(memoEditId && memoById(memoEditId)) flashMemoId=memoEditId;
  memoEditId=null; memoEditIsNew=false;
  if(mWasNew) scrollWanted.memolist=false;
  memoBackFromEditor();
}
function deleteMemoCurrent(){
  if(memoEditId){ deleteMemoById(memoEditId, true); }
  memoEditId=null; memoEditIsNew=false;
  memoBackFromEditor();
}
function deleteMemoById(id, notify){
  const m=memoById(id); if(!m) return;
  const ts=memoNowISO();
  MemoDB.memos=MemoDB.memos.filter(x=>x.id!==id);
  if(!Array.isArray(MemoDB.trash)) MemoDB.trash=[];
  MemoDB.trash=MemoDB.trash.filter(x=>x.id!==id);
  MemoDB.trash.push(Object.assign({}, m, { deletedAt: ts }));
  memoLastDeleted={ memo:m, ts };
  memoLastDeletedFolder=null;
  touchMemo();
  if(notify) showMemoToast('削除しました');
}
function undoMemoDelete(){
  if(!memoLastDeleted) return;
  const memo=memoLastDeleted.memo, ts=memoLastDeleted.ts;
  if(Array.isArray(MemoDB.trash)){
    const t=MemoDB.trash.find(x=> x.id===memo.id);
    if(t && t.deletedAt===ts) MemoDB.trash=MemoDB.trash.filter(x=> x.id!==memo.id);
  }
  if(MemoDB.deleted[memo.id]===ts) delete MemoDB.deleted[memo.id];
  if(!memoById(memo.id)) MemoDB.memos.push(memo);
  memoLastDeleted=null;
  touchMemo();
  if(currentView==='memolist') renderMemoList();
  if(currentView==='memo') renderMemoRoot();
  hideMemoToast();
}
let memoToastMode='delete';
function showMemoToast(msg){ memoToastMode='delete'; const b=document.querySelector('#memotoast button'); if(b) b.style.display='';
  $('memotoastmsg').textContent=msg;
  $('memotoast').classList.add('on');
  if(memoToastTimer) clearTimeout(memoToastTimer);
  memoToastTimer=setTimeout(hideMemoToast, 5000);
}
function hideMemoToast(){ $('memotoast').classList.remove('on'); if(memoToastTimer) clearTimeout(memoToastTimer); }
function memoToastAction(){ if(memoToastMode==='organize'){ memoOrgUndo(); return; } if(memoLastDeletedFolder) undoMemoFolderDelete(); else undoMemoDelete(); }
function openMemoFolders(){ memoEditingFolderId=null; renderMemoFolderList(); showView('memofolders'); }
function closeMemoFolders(){ memoEditingFolderId=null; showView('memo'); }
function renderMemoFolderList(){
  const box=$('memofolderlist'); if(!box) return;
  const list=(MemoDB.folders||[]).slice().sort((a,b)=> (a.createdAt||'').localeCompare(b.createdAt||''));
  if(!list.length){ box.innerHTML='<div class="memoempty" style="padding:26px 12px">フォルダはまだありません</div>'; return; }
  box.innerHTML=list.map(f=>{
    const n=MemoDB.memos.filter(m=> memoEffFolderId(m)===f.id).length;
    if(memoEditingFolderId===f.id) return '<div class="mfrow"><input class="fnameedit" id="memofnameedit" value="'+esc(f.name)+'"><button onclick="memoSaveFolderRename(\''+esc(f.id)+'\')">保存</button><button onclick="memoCancelFolderRename()">取消</button></div>';
    return '<div class="mfrow"><span class="fname">'+esc(f.name)+(f.aiHidden?'（AIに見せない）':'')+'</span><span class="fcount">'+n+'件</span><button onclick="memoOrgToggleFolderAiHidden(\''+esc(f.id)+'\')">'+(f.aiHidden?'見せる':'見せない')+'</button><button onclick="memoRenameFolder(\''+esc(f.id)+'\')">名前変更</button><button class="fdel" onclick="memoDeleteFolder(\''+esc(f.id)+'\')">削除</button></div>';
  }).join('');
  if(memoEditingFolderId){ const inp=$('memofnameedit'); if(inp){ try{ inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }catch(e){} } }
}
function memoRenameFolder(id){ memoEditingFolderId=id; renderMemoFolderList(); }
function memoCancelFolderRename(){ memoEditingFolderId=null; renderMemoFolderList(); }
function memoSaveFolderRename(id){
  const f=memoFolderById(id); const inp=$('memofnameedit');
  const name=inp ? inp.value.trim() : '';
  memoEditingFolderId=null;
  if(f && name && name!==f.name){ f.name=name; f.updatedAt=memoNowISO(); touchMemo(); }
  renderMemoFolderList(); renderMemoList();
}
function memoCreateFolder(){
  const inp=$('memofoldernew'); const name=inp.value.trim(); if(!name) return;
  const ts=memoNowISO();
  if(!Array.isArray(MemoDB.folders)) MemoDB.folders=[];
  MemoDB.folders.push({ id: memoNewId(), name, createdAt: ts, updatedAt: ts });
  inp.value='';
  touchMemo(); renderMemoFolderList(); renderMemoList();
}
function memoDeleteFolder(id){
  const f=memoFolderById(id); if(!f) return;
  const ts=memoNowISO();
  const affected=MemoDB.memos.filter(m=> m.folderId===id);
  affected.forEach(m=>{ m.folderId=null; m.updatedAt=ts; });
  MemoDB.folders=MemoDB.folders.filter(x=>x.id!==id);
  MemoDB.deleted[id]=ts;
  memoLastDeletedFolder={ folder:f, ts, memoIds: affected.map(m=>m.id) };
  memoLastDeleted=null;
  if(memoFolderFilter===id) memoFolderFilter='all';
  if(memoScope.kind==='folder' && memoScope.id===id) memoScope={ kind:'all' };
  touchMemo(); renderMemoFolderList(); renderMemoList();
  showMemoToast('フォルダを削除しました');
}
function undoMemoFolderDelete(){
  if(!memoLastDeletedFolder) return;
  const rec=memoLastDeletedFolder; memoLastDeletedFolder=null;
  if(MemoDB.deleted[rec.folder.id]===rec.ts) delete MemoDB.deleted[rec.folder.id];
  if(!memoFolderById(rec.folder.id)) MemoDB.folders.push(rec.folder);
  const ts=memoNowISO();
  rec.memoIds.forEach(mid=>{ const m=memoById(mid); if(m && !m.folderId){ m.folderId=rec.folder.id; m.updatedAt=ts; } });
  touchMemo(); renderMemoFolderList(); renderMemoList(); hideMemoToast();
}
function memoFilePayload(){ return Object.assign({}, MemoDB, { updatedAt: memoNowISO() }); }
async function syncMemo(){
  const seq0=memoEditSeq;
  try{
    const q=encodeURIComponent("name='memo.json' and trashed=false");
    const res=await driveFetch('/files?q='+q+'&fields='+encodeURIComponent('files(id,name,createdTime)')+'&orderBy=createdTime');
    if(!res.ok) return false;
    const j=await res.json();
    const files=(j.files||[]).filter(f=>f.name==='memo.json');
    const tok=null; if(!relayReady()) return false;
    if(!files.length){
      const up=await driveUploadCreate('memo.json', JSON.stringify(memoFilePayload()), tok);
      if(!up.ok) return false;
      if(memoEditSeq===seq0 && memoDirty){ memoDirty=false; renderMemoSyncNote(); }
      return true;
    }
    const file=files[0];
    const dl=await driveFetch('/files/'+encodeURIComponent(file.id)+'?alt=media');
    if(!dl.ok) return false;
    const text=await dl.text();
    let remote={ memos:[], deleted:{}, folders:[], trash:[] };
    if(text && text.trim()){ const p=JSON.parse(text); remote={ memos:Array.isArray(p.memos)?p.memos:[], deleted:p.deleted||{}, folders:Array.isArray(p.folders)?p.folders:[], trash:Array.isArray(p.trash)?p.trash:[] }; }
    const snap=(d)=>JSON.stringify({ m:d.memos, d:d.deleted, f:d.folders||[], t:d.trash||[] });
    const remoteSnap=snap(remote);
    MemoDB=mergeMemoData(MemoDB, remote);
    saveMemoLocal();
    if(currentView==='memo') renderMemoRoot();
    if(currentView==='memolist') renderMemoList();
    if(currentView==='memoedit' && memoEditId){ const m=memoById(memoEditId); if(!m){ memoEditId=null; } }
    if(snap(MemoDB)!==remoteSnap){
      const up=await driveUploadPatch(file.id, JSON.stringify(memoFilePayload()), tok);
      if(!up.ok) return false;
    }
    if(memoEditSeq===seq0 && memoDirty){ memoDirty=false; renderMemoSyncNote(); }
    return true;
  }catch(e){ return false; }
}
$('memolistsearch').addEventListener('input', (e)=>{ memoSearchQ=e.target.value; if(memoScope.kind==='search') renderMemoList(); });
$('memoeditor').addEventListener('input', memoEditorChanged);
$('memoeditor').addEventListener('keyup', memoSaveSel);
$('memoeditor').addEventListener('mouseup', memoSaveSel);
$('memoeditor').addEventListener('touchend', memoSaveSel, { passive:true });
$('memoeditor').addEventListener('click', (e)=>{
  const ed=$('memoeditor');
  let n=e.target;
  while(n && n.parentNode!==ed) n=n.parentNode;
  if(n && n.nodeType===1 && n.classList && n.classList.contains('mchk')){
    const r=n.getBoundingClientRect();
    if(e.clientX - r.left < 38){ n.dataset.done = n.dataset.done==='1' ? '0' : '1'; memoEditorChanged(); }
  }
});
$('memofile').addEventListener('change', memoPhotoChosen);
document.querySelectorAll('#memoebar .mebtn').forEach(b=> b.addEventListener('pointerdown', (e)=>{ e.preventDefault(); }));
if(window.visualViewport){ visualViewport.addEventListener('resize', memoBarFit); visualViewport.addEventListener('scroll', memoBarFit); }
$('memofoldersel').addEventListener('change', applyMemoFolder);
$('memotags').addEventListener('input', ()=>{ applyMemoTags(); });


/* ===== memo organize v7.536 (Shoma 2026-12-24 23:58): Memoroの良い機能だけ適用。
   画面・名前・ロゴは写さず、Damplowの部品で作る。判定は端末内の規則で、
   外部AIへは送らない。提案は確認してから入れ、整える前へいつでも戻せる。
   「AIに見せない」メモ／フォルダは候補の材料にも行き先にも出さない。 */
function memoOrgNorm(s){ return String(s||'').toLowerCase().replace(/[\s　、。,.・:：;；!！?？「」『』()（）\[\]【】]/g,''); }
function memoOrgTokens(s){
  const t=memoOrgNorm(s), out=new Set();
  (t.match(/[a-z0-9]{2,}|[ァ-ヶー]{2,}|[一-龯]{2,}/g)||[]).forEach(w=>out.add(w));
  (t.match(/[一-龯]/g)||[]).forEach(w=>out.add(w));
  for(let i=0;i+1<t.length;i++){ const b=t.slice(i,i+2); if(!/^[ぁ-ん]{2}$/.test(b)) out.add(b); }
  return out;
}
function memoOrgScore(a,b){
  const A=memoOrgTokens(a), B=memoOrgTokens(b); let n=0;
  A.forEach(w=>{ if(B.has(w)) n+= w.length>2?3:1; });
  return n;
}
function memoFolderAiHidden(f){ return !!(f && f.aiHidden); }
function memoAiHidden(m){
  if(!m) return false;
  if(m.aiHidden) return true;
  const f=m.folderId ? memoFolderById(m.folderId) : null;
  return memoFolderAiHidden(f);
}
function memoOrgListItems(body){
  let text=String(body||'').trim();
  text=text.replace(/(を)?(買って|買う|用意して|準備して|お願い)[。．.]?$/,'');
  let parts=text.split(/\n+/).flatMap(l=>l.split(/[、,・\/]/));
  parts=parts.flatMap(l=>{
    const seg=l.split('と');
    return (seg.length>1 && seg.every(x=>x.trim().length<=8 && !/(て|する|ます|した|ある|いる)$/.test(x.trim()))) ? seg : [l];
  });
  return parts.map(s=>s.replace(/^[-・\s☐□✓✔]+/,'').replace(/(を)?(買って|買う)$/,'').trim()).filter(Boolean);
}
function memoOrgTitle(body){
  const t=String(body||'');
  if(/買|ヨーグルト|牛乳|卵|食パン|洗剤/.test(t)) return '買うもの';
  if(/旅行|宿|京都|飛行機|ホテル/.test(t)) return '旅行メモ';
  if(/病院|薬|健康|運動|歩/.test(t)) return '健康メモ';
  if(/絵|画材|キャンバス|油絵|デッサン/.test(t)) return '制作メモ';
  if(/仕事|バイト|シフト|給料/.test(t)) return '仕事メモ';
  const first=t.split('\n').map(s=>s.trim()).filter(Boolean)[0]||'メモ';
  return first.length>18 ? first.slice(0,18)+'…' : first;
}
function memoOrgParseRemind(body, now){
  const t=String(body||''); const base=now?new Date(now):new Date();
  if(/昨日|だった|でした/.test(t) && !/明日|明後日/.test(t)) return null;
  const after=t.match(/(\d{1,2})時間後/);
  if(after){ const d=new Date(base); d.setHours(d.getHours()+ +after[1]); return d.toISOString(); }
  let d=null;
  const md=t.match(/(\d{1,2})月(\d{1,2})日/);
  const hm=t.match(/(午前|午後)?\s*(\d{1,2})時(?:(\d{1,2})分)?/);
  if(md){ if(+md[1]<1||+md[1]>12||+md[2]<1||+md[2]>31) return null; d=new Date(base.getFullYear(), +md[1]-1, +md[2]); if(d.getMonth()!==+md[1]-1) return null; if(d<new Date(base.getFullYear(),base.getMonth(),base.getDate())) d.setFullYear(d.getFullYear()+1); }
  else if(/明後日/.test(t)){ d=new Date(base); d.setDate(d.getDate()+2); }
  else if(/明日/.test(t)){ d=new Date(base); d.setDate(d.getDate()+1); }
  else if(/来週/.test(t)){ d=new Date(base); d.setDate(d.getDate()+7); }
  else if(/今日|今夜/.test(t)){ d=new Date(base); }
  else if(hm){ d=new Date(base); }
  else return null;
  let hh=9, mm=0;
  if(hm){ if(+hm[2]>23||(hm[3]&&+hm[3]>59)) return null; hh=+hm[2]; mm=hm[3]?+hm[3]:0; if(hm[1]==='午後'&&hh<12) hh+=12; if(hm[1]==='午前'&&hh===12) hh=0; }
  else if(/朝/.test(t)) hh=9; else if(/昼/.test(t)) hh=12; else if(/夜|今夜/.test(t)) hh=20;
  d.setHours(hh,mm,0,0);
  if(!md && !/明日|明後日|来週/.test(t) && d<=base) d.setDate(d.getDate()+1);
  return d.toISOString();
}
function memoOrgFix(body, instr){
  const t=String(body||''), q=String(instr||'').trim();
  if(!q) return null;
  let m=q.match(/^(.+?)を(.+?)に(?:直して|変えて|置き換えて|して)$/);
  if(m && t.includes(m[1])) return { text:t.split(m[1]).join(m[2]), note:'「'+m[1]+'」を「'+m[2]+'」に置き換えた' };
  if(/リスト|箇条書き|チェック/.test(q)){
    const items=memoOrgListItems(t);
    if(items.length>1) return { text:items.map(i=>'☐ '+i).join('\n'), note:items.length+'件のリストにした' };
  }
  if(/タイトル|題名|見出し/.test(q)) return { text:memoOrgTitle(t)+'\n'+t, note:'タイトルを付けた' };
  if(/短く|要約|削って/.test(q)){
    const seen=new Set();
    const lines=t.split('\n').map(s=>s.trim()).filter(s=>s&&!seen.has(s)&&seen.add(s));
    return { text:lines.join('\n'), note:'空行と重複を削った（意味の要約は端末内ではしない）' };
  }
  if(/丁寧|ですます/.test(q)) return { text:t.replace(/だ。/g,'です。').replace(/である。/g,'です。').replace(/する。/g,'します。'), note:'語尾を丁寧にした' };
  if(/改行|整えて|きれいに/.test(q)) return { text:t.split('\n').map(s=>s.trim()).filter(Boolean).join('\n'), note:'空行を詰めた' };
  return null;
}
function memoOrgProposals(m){
  const body=m.body||'';
  const folders=(MemoDB.folders||[]).filter(f=>!memoFolderAiHidden(f) && f.id!==memoEffFolderId(m)).map(f=>{
    let score=memoOrgScore(body,f.name)*4;
    MemoDB.memos.filter(x=>x.id!==m.id && memoEffFolderId(x)===f.id && !memoAiHidden(x)).slice(0,30)
      .forEach(x=>{ score+=Math.min(memoOrgScore(body,x.body),12); });
    return { id:f.id, name:f.name, score };
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
  const related=MemoDB.memos.filter(x=>x.id!==m.id && !memoAiHidden(x))
    .map(x=>({ id:x.id, title:memoTitleOf(x.body), date:memoRowDate(x.updatedAt), folder:(memoEffFolderId(x)?memoFolderById(memoEffFolderId(x)).name:'未分類'), score:memoOrgScore(body,x.body)+((memoOrgTitle(body)===memoOrgTitle(x.body)&&/メモ$|もの$/.test(memoOrgTitle(body)))?4:0) }))
    .filter(x=>x.score>=4).sort((a,b)=>b.score-a.score).slice(0,3);
  return { folders, related, items:memoOrgListItems(body), title:memoOrgTitle(body), remind:memoOrgParseRemind(body) };
}
function memoOrgToast(msg){
  showMemoToast(msg); memoToastMode='organize';
  const b=document.querySelector('#memotoast button'); if(b) b.style.display='';
}
function memoOrgSnapshot(m, extra){
  if(!Array.isArray(m.organizeUndoStack)) m.organizeUndoStack=m.organizeUndo?[m.organizeUndo]:[];
  m.organizeUndoStack.push(Object.assign({ body:m.body||'', html:m.html||'', folderId:m.folderId||null,
    tags:memoTagsOf(m).slice(), remindAt:m.remindAt||null, aiHidden:!!m.aiHidden, at:memoNowISO() }, extra||{}));
  m.organizeUndoStack=m.organizeUndoStack.slice(-5);
  m.organizeUndo=m.organizeUndoStack[m.organizeUndoStack.length-1];
}
function memoOrgAfter(m){
  m.updatedAt=memoNowISO(); touchMemo();
  if(memoEditId===m.id){
    const ed=$('memoeditor'); if(ed) ed.innerHTML=m.html?memoSanitizeHtml(m.html):memoTextToHtml(m.body);
    fillMemoEditorControls(m);
    $('memometa').textContent=memoFmtDate(m.updatedAt)+' ・ '+(m.body||'').length+'文字'+(m.remindAt?' ・ 期限 '+memoFmtDate(m.remindAt):'')+(memoAiHidden(m)?' ・ AIに見せない':'');
  }
  if(currentView==='memolist') renderMemoList();
  if(currentView==='memo') renderMemoRoot();
}
function memoOrgApplyFolder(fid){
  const m=memoById(memoEditId); if(!m) return;
  memoOrgSnapshot(m); m.folderId=fid; memoOrgAfter(m); closeSheet(); memoOrgToast('フォルダへ入れた');
}
function memoOrgApplyAppend(targetId){
  const src=memoById(memoEditId), dst=memoById(targetId); if(!src||!dst||src.id===dst.id) return;
  memoOrgSnapshot(dst,{ source:Object.assign({},src) });
  dst.body=(dst.body||'').replace(/\s+$/,'')+'\n'+(src.body||'').trim();
  dst.html=(dst.html||memoTextToHtml(dst.body))+(src.html||memoTextToHtml(src.body)); dst.updatedAt=memoNowISO();
  MemoDB.memos=MemoDB.memos.filter(x=>x.id!==src.id);
  if(!Array.isArray(MemoDB.trash)) MemoDB.trash=[];
  MemoDB.trash=MemoDB.trash.filter(x=>x.id!==src.id);
  MemoDB.trash.push(Object.assign({},src,{ deletedAt:memoNowISO() }));
  memoEditId=dst.id; memoEditIsNew=false;
  touchMemo(); closeSheet(); openMemo(dst.id); memoOrgToast('関連メモの末尾へ追記した');
}
function memoOrgApplyList(){
  const m=memoById(memoEditId); if(!m) return;
  const items=memoOrgListItems(m.body); if(items.length<2) return;
  memoOrgSnapshot(m);
  m.body=items.map(i=>'☐ '+i).join('\n');
  m.html=items.map(i=>'<div class="mchk" data-done="0">'+esc(i)+'</div>').join('');
  memoOrgAfter(m); closeSheet(); memoOrgToast('リストにした');
}
function memoOrgApplyTitle(){
  const m=memoById(memoEditId); if(!m) return;
  memoOrgSnapshot(m);
  const title=memoOrgTitle(m.body);
  m.body=title+'\n'+(m.body||'');
  m.html='<h1>'+esc(title)+'</h1>'+(m.html||memoTextToHtml(m.body.split('\n').slice(1).join('\n')));
  memoOrgAfter(m); closeSheet(); memoOrgToast('タイトルを付けた');
}
function memoOrgApplyRemind(){
  const m=memoById(memoEditId); if(!m) return;
  const r=memoOrgParseRemind(m.body); if(!r) return;
  memoOrgSnapshot(m); m.remindAt=r; memoOrgAfter(m); closeSheet(); memoOrgToast('期限を付けた');
}
let memoOrgFixDraft=null;
function memoOrgPreviewFix(){
  const m=memoById(memoEditId); const inp=$('memoorgfix'); const out=$('memoorgfixout');
  if(!m||!inp||!out) return;
  const r=memoOrgFix(m.body, inp.value);
  memoOrgFixDraft=r;
  if(!r){ out.innerHTML='<div class="orgnote">その直し方は端末内ではできない。例：「牛乳を豆乳に直して」「リストにして」「短くして」「丁寧にして」</div>'; return; }
  out.innerHTML='<div class="orgnote">'+esc(r.note)+'</div><pre class="orgpre">'+esc(r.text)+'</pre>'+
    '<button class="sheetbtn primary" onclick="memoOrgApplyFix()">この修正を適用する</button>';
}
function memoOrgApplyFix(){
  const m=memoById(memoEditId); if(!m||!memoOrgFixDraft) return;
  memoOrgSnapshot(m); m.body=memoOrgFixDraft.text; m.html=memoTextToHtml(m.body);
  memoOrgFixDraft=null; memoOrgAfter(m); closeSheet(); memoOrgToast('修正した');
}
function memoOrgUndo(){
  const m=memoById(memoEditId); if(!m||!m.organizeUndo) return;
  const stack=Array.isArray(m.organizeUndoStack)?m.organizeUndoStack:[m.organizeUndo];
  const u=stack.pop();
  m.body=u.body; m.html=u.html; m.folderId=u.folderId; m.tags=u.tags||[]; m.remindAt=u.remindAt; m.aiHidden=!!u.aiHidden;
  m.organizeUndoStack=stack; m.organizeUndo=stack.length?stack[stack.length-1]:null;
  if(!m.organizeUndo) delete m.organizeUndo;
  if(u.source){
    const src=u.source;
    if(Array.isArray(MemoDB.trash)) MemoDB.trash=MemoDB.trash.filter(x=>x.id!==src.id);
    if(!memoById(src.id)) MemoDB.memos.push(src);
  }
  memoOrgAfter(m); closeSheet(); showMemoToast('整える前に戻した'); const b=document.querySelector('#memotoast button'); if(b) b.style.display='none';
}
function memoOrgToggleAiHidden(){
  const m=memoById(memoEditId); if(!m) return;
  m.aiHidden=!m.aiHidden; memoOrgAfter(m); openMemoOrganize();
}
function memoOrgToggleFolderAiHidden(fid){
  const f=memoFolderById(fid); if(!f) return;
  f.aiHidden=!f.aiHidden; f.updatedAt=memoNowISO(); touchMemo(); renderMemoFolderList(); renderMemoRoot();
}
function memoOrgVoice(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ sheetInfo('音声入力', 'この端末・ブラウザでは音声認識が使えない。キーボードのマイクで話す入力はそのまま使える。'); return; }
  closeSheet();
  const rec=new SR(); rec.lang='ja-JP'; rec.interimResults=false;
  rec.onresult=(e)=>{
    let text=''; for(let i=0;i<e.results.length;i++) text+=e.results[i][0].transcript;
    const ed=$('memoeditor'); const m=memoEditId?memoById(memoEditId):null; if(m) memoOrgSnapshot(m); if(ed&&text){ ed.innerHTML+=(ed.innerText.trim()?'<div><br></div>':'')+'<div>'+esc(text)+'</div>'; memoEditorChanged(); }
    memoOrgToast('話した内容を足した');
  };
  rec.onerror=()=>showMemoToast('音声入力が使えなかった');
  try{ rec.start(); showMemoToast('話して…'); }catch(e){ showMemoToast('音声入力が使えなかった'); }
}
function openMemoOrganize(){
  memoEditorChanged();
  const m=memoEditId?memoById(memoEditId):null;
  if(!m||!(m.body||'').trim()){ sheetInfo('整える', '先にメモを書いてほしい。書いた内容から、行き先・関連メモ・リスト化・タイトル・知らせる日時を提案する。'); return; }
  const p=memoOrgProposals(m);
  let html='<h3>整える</h3><div class="orgnote">提案はこの端末の中で作る。外部AIへは送らない（音声入力だけ、端末によっては外部で認識されることがある）。確認して押したものだけ入る。期限は通知ではなく、メモを開いた時に目立たせるだけ。</div>';
  if(memoAiHidden(m)){
    const byFolder=!m.aiHidden;
    html+='<div class="orgnote">このメモは「AIに見せない」'+(byFolder?'フォルダに入っている':'設定')+'ため、整理の提案は出さない。</div>'+
      '<button class="sheetbtn" onclick="memoOrgToggleAiHidden()">AIに見せない（メモ単体）：'+(m.aiHidden?'オン（押すとオフ）':'オフ（押すとオン）')+'</button>'+
      (byFolder?'<div class="orgnote">フォルダ側で隠れているので、メモ単体をオフにしても隠れたまま。フォルダ管理で切り替える。</div>':'')+
      '<button class="sheetbtn" onclick="closeSheet()">閉じる</button>';
    openSheet(html); return;
  }
  html+='<div class="orgsec">行き先の提案（近い順）</div>';
  html+= p.folders.length ? p.folders.map(f=>'<button class="sheetbtn" onclick="memoOrgApplyFolder(\''+f.id+'\')">'+esc(f.name)+'へ入れる</button>').join('')
    : '<div class="orgnote">近いフォルダは見つからなかった</div>';
  html+='<div class="orgsec">関連メモへ追記</div>';
  html+= p.related.length ? p.related.map(r=>'<button class="sheetbtn" onclick="memoOrgApplyAppend(\''+r.id+'\')">「'+esc(r.title)+'」（'+esc(r.date)+'・'+esc(r.folder)+'）の末尾へ追記して、このメモはゴミ箱へ</button>').join('')
    : '<div class="orgnote">関連メモは見つからなかった</div>';
  html+='<div class="orgsec">形を整える</div>';
  const hasImg=/<img/i.test(m.html||'');
  if(p.items.length>1) html+='<div class="orgnote">リスト化すると：'+p.items.map(i=>'☐ '+esc(i)).join('　')+(hasImg?'（写真と書式は消える）':'')+'</div><button class="sheetbtn" onclick="memoOrgApplyList()">リストにして（'+p.items.length+'件）</button>';
  if(memoTitleOf(m.body)!==p.title) html+='<button class="sheetbtn" onclick="memoOrgApplyTitle()">タイトルを付ける「'+esc(p.title)+'」</button>';
  if(p.remind) html+='<button class="sheetbtn" onclick="memoOrgApplyRemind()">期限を付ける（'+esc(memoFmtDate(p.remind))+'）</button>';
  html+='<button class="sheetbtn" onclick="memoOrgVoice()">話して足す</button>';
  html+='<div class="orgsec">言葉で直す</div>'+
    '<div class="memosearchrow" style="padding:4px 0 2px"><input id="memoorgfix" type="text" placeholder="例：牛乳を豆乳に直して／リストにして" autocomplete="off"></div>'+
    '<button class="sheetbtn" onclick="memoOrgPreviewFix()">修正案を見る</button><div id="memoorgfixout"></div>';
  html+='<div class="orgsec">見せない</div>'+
    '<button class="sheetbtn" onclick="memoOrgToggleAiHidden()">AIに見せない：'+(m.aiHidden?'オン（押すとオフ）':'オフ（押すとオン）')+'</button>'+
    '<div class="orgnote">オンのメモと、そのフォルダ全体は、整理の候補にも材料にも出ない。</div>';
  if(m.organizeUndo) html+='<button class="sheetbtn" onclick="memoOrgUndo()">整える前に戻す</button>';
  html+='<button class="sheetbtn" onclick="closeSheet()">閉じる</button>';
  openSheet(html);
}
