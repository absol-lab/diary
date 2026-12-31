/* Damplow: split from index.html in v5.23 (2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= Google Drive sync ================= */
const DRIVE_SCOPE='https://www.googleapis.com/auth/drive.file';
const DRIVE_API='https://www.googleapis.com/drive/v3';
const UPLOAD_API='https://www.googleapis.com/upload/drive/v3';
let syncStatus='disconnected'; /* disconnected | syncing | synced | error */
let syncMsg='';
let lastSyncAt=+(localStorage.getItem('diaryStandalone.lastSyncAt')||0);
let todoDirty=false, todoEditSeq=0, lastRefreshTry=0;
const bootAt=Date.now();
let syncTimer=null;
let syncRunning=false;
let syncPromise=null; /* v7.53: boot loading awaits the real sync */

const DEFAULT_CLIENT_ID='386087008053-de53ufnkvcnbjslkuhmq2l2pm9fj4c2t.apps.googleusercontent.com';
function getClientId(){ return (storeGet(LS_CID)||'').trim() || DEFAULT_CLIENT_ID; }
function getValidToken(){
  const tok=storeGet(SS_TOKEN);
  const exp=+(storeGet(LS_TOKEN_EXP)||0);
  if(tok && exp && Date.now()<exp-15000) return tok;
  return null;
}
function isDriveConnected(){ return !!getValidToken(); }
function canSync(){ return damplowPersonalVisible(); } /* v6.95: guest/pre-sync never sync personal data */
function renderSyncDot(){
  const hd=$('syncdot');
  if(hd){
    /* v7.439 (2026-12-19 22:53): 公開用（通常表示）では
       同期の緑のマークを出さない。開発者モードでは従来通り。
       表示だけの変更で、同期そのものは変えない。 */
    hd.style.display=damplowDeveloperMode()?'':'none';
    hd.dataset.known='1'; /* v7.488: boot placeholder grey ends here */
    if(syncStatus==='syncing'){ hd.style.background='#e5484d'; hd.classList.add('pulsing'); }
    else { hd.classList.remove('pulsing'); hd.style.background=(syncStatus==='synced' && !todoDirty) ? '#46a758' : '#e5484d'; }
  }
  const tc=$('topcount');
  if(tc){ try{ tc.textContent=damplowPersonalVisible() ? '日記'+visibleEntries().length+'件' : ''; }catch(e){ tc.textContent=''; } }
  const el=$('tdsyncdot'); if(!el) return;
  /* v2.54: shared dot states — green only when synced with no
     unsaved Todo changes; red held otherwise; while syncing the
     red breathes softly (never a hard blink). */
  if(syncStatus==='syncing'){ el.style.background = '#e5484d'; el.classList.add('pulsing'); }
  else { el.classList.remove('pulsing'); el.style.background = (syncStatus==='synced' && !todoDirty) ? '#46a758' : '#e5484d'; }
}
function storeToken(tok, expiresInSec){
  storeSet(SS_TOKEN, tok);
  storeSet(LS_TOKEN_EXP, String(Date.now() + (expiresInSec||3600)*1000));
  storeDel(LS_AUTH_ERR);
}
function clearToken(){
  storeDel(SS_TOKEN);
  storeDel(LS_TOKEN_EXP);
  storeDel(LS_AUTH_ERR);
}
function setSyncStatus(st, msg){
  syncStatus=st; if(typeof msg==='string') syncMsg=msg;
  renderSyncStatus();
}
function renderSyncStatus(){
  let label, cls='';
  if(syncStatus==='synced') label='同期済み'+(lastSyncAt ? '（'+pad2(new Date(lastSyncAt).getHours())+':'+pad2(new Date(lastSyncAt).getMinutes())+'）' : '');
  else if(syncStatus==='syncing') label='同期中…';
  else if(syncStatus==='error'){ label='同期エラー'+(syncMsg ? '：'+syncMsg : ''); cls='err'; }
  else if(!damplowDeveloperMode()) label='通常表示';
  else if(damplowGuestMode()) label='友人用（素材取得だけ）';
  else if(relayReady() && !damplowPersonalVisible()) label='接続確認待ち';
  else if(relayReady()) label='中継で接続済み（未同期）';
  else label='中継未設定';
  if (todoDirty) label += '・未保存の変更あり';
  const bar=$('syncbar'); if(bar) bar.innerHTML='<span class="'+cls+'">'+esc(label)+'</span>';
  const st=$('syncstat'); if(st) st.innerHTML='<span class="'+cls+'">'+esc(label)+'</span>';
  renderSyncDot();
  if (typeof renderTodoSyncNote === 'function') renderTodoSyncNote();
  if (typeof renderMemoSyncNote === 'function') renderMemoSyncNote();
}
function scheduleSync(){
  if(!canSync()) return;
  if(syncTimer) clearTimeout(syncTimer);
  syncTimer=setTimeout(()=>{ syncNow('auto'); }, 1500);
}
function redirectUri(){ return location.origin + location.pathname; }

let __gsiPromise=null;
function loadGSI(){
  if(window.google && google.accounts && google.accounts.oauth2) return Promise.resolve(true);
  if(__gsiPromise) return __gsiPromise;
  __gsiPromise=new Promise(resolve=>{
    const sc=document.createElement('script');
    sc.src='https://accounts.google.com/gsi/client'; sc.async=true;
    sc.onload=()=>resolve(!!(window.google&&google.accounts&&google.accounts.oauth2));
    sc.onerror=()=>{ __gsiPromise=null; resolve(false); };
    document.head.appendChild(sc);
  });
  return __gsiPromise;
}

async function connectDrive(){
  const cid=getClientId();
  if(!cid){ sheetInfo('Drive接続', '先に OAuth クライアントID を入力してください。'); return; }
  storeSet(LS_CID, cid);
  if(!(await loadGSI())){
    sheetInfo('Drive接続', 'Googleのライブラリを読み込めませんでした。通信環境を確認して、もう一度お試しください。'); return;
  }
  try{
    const tc=google.accounts.oauth2.initTokenClient({
      client_id: cid,
      scope: DRIVE_SCOPE,
      ux_mode: 'popup',
      callback: function(resp){
        if(resp && resp.access_token){
          storeToken(resp.access_token, parseInt(resp.expires_in||'3600',10));
          storeDel(LS_PENDING);
          uploadPendingPhotos();
          if(currentEntryId) renderEntryPhotos();
          sheetInfo('写真用 Google 接続', '写真の表示・アップロードができるようになりました。');
        } else {
          setSyncStatus('error', 'トークンを取得できませんでした');
        }
      },
      error_callback: function(err){
        const t='認証エラー：'+((err && (err.type || err.message)) || 'unknown');
        storeSet(LS_AUTH_ERR, t);
        sheetInfo('写真用 Google 接続', t);
        storeDel(LS_PENDING);
      }
    });
    storeSet(LS_PENDING, String(Date.now()));
    tc.requestAccessToken();
  }catch(e){
    sheetInfo('Drive接続', '接続を開始できませんでした：'+(e && e.message ? e.message : e));
  }
}
function disconnectDrive(){
  const tok=getValidToken();
  if(tok && window.google && google.accounts && google.accounts.oauth2){
    try{ google.accounts.oauth2.revoke(tok, function(){}); }catch(e){}
  }
  clearToken(); renderSyncStatus();
  if(currentEntryId) renderEntryPhotos();
}
function checkAuthRedirect(){
  let handled=null;
  const hadPending=!!storeGet(LS_PENDING);
  if(location.hash && location.hash.indexOf('access_token')>=0){
    const p=new URLSearchParams(location.hash.slice(1));
    const tok=p.get('access_token');
    const exp=parseInt(p.get('expires_in')||'3600', 10);
    if(tok){ storeToken(tok, exp); storeDel(LS_PENDING); handled='token'; }
    try{ history.replaceState(null, '', location.pathname+location.search); }catch(e){}
  } else if(location.hash && location.hash.indexOf('error')>=0){
    const p=new URLSearchParams(location.hash.slice(1));
    const errTxt='認証エラー：'+(p.get('error')||'unknown')+((p.get('error_description')) ? '（'+p.get('error_description')+'）' : '');
    storeSet(LS_AUTH_ERR, errTxt);
    setSyncStatus('error', errTxt);
    storeDel(LS_PENDING);
    handled='error';
    try{ history.replaceState(null, '', location.pathname+location.search); }catch(e){}
  } else if(location.hash && location.hash.length>1){
    const noteTxt='認証の戻り（トークンなし）：'+location.hash.slice(0,120);
    storeSet(LS_AUTH_ERR, noteTxt);
    setSyncStatus('error', noteTxt);
    storeDel(LS_PENDING);
    handled='error';
    try{ history.replaceState(null, '', location.pathname+location.search); }catch(e){}
  }
  if(!handled && hadPending && !isDriveConnected()){
    const diagTxt='診断：接続ボタンは押されましたが、認証の戻り（URLの # 以降）が確認できませんでした';
    storeSet(LS_AUTH_ERR, diagTxt);
    setSyncStatus('error', diagTxt);
    storeDel(LS_PENDING);
    handled='error';
  }
  return handled;
}
async function trySilentRefresh(){
  const cid=getClientId(); if(!cid) return;
  if(!(await loadGSI())) return;
  try{
    const tc=google.accounts.oauth2.initTokenClient({
      client_id: cid,
      scope: DRIVE_SCOPE,
      ux_mode: 'popup',
      callback: function(resp){
        if(resp && resp.access_token){ storeToken(resp.access_token, parseInt(resp.expires_in||'3600',10)); uploadPendingPhotos(); if(currentEntryId) renderEntryPhotos(); }
      },
      error_callback: function(){ /* 写真用トークンを取れなかっただけ：同期状態には触らない */ }
    });
    tc.requestAccessToken({ prompt: '' });
  }catch(e){}
}

/* ---------- 中継（Apps Script）: v2.21 ----------
   A relay deployed under the user's own Google account reads and
   writes this app's JSON files (server-side name allowlist +
   shared secret). When configured, sync needs no Google token at
   all, so the connection can never lapse. URL + secret live only in
   this device's localStorage. As of v2.23 sync never falls back to
   GIS: GIS remains only for entry photos. In relay mode a file's
   "id" is its name.
   driveFetch is the single chokepoint for list + download calls in
   every flow (diary / todo / memo / price-check), so branching here
   covers them all; uploads route through driveUploadPatch /
   driveUploadCreate below. */
const LS_RELAY='diaryStandalone.relay';
/* 2026-12-31 two-key relay: guest secret lives only in the
   owner device localStorage, never in public code. */
const LS_RELAY_GUEST='diaryStandalone.relayGuestSecret';
function relayGuestSecret(){ try{ return (storeGet(LS_RELAY_GUEST)||'').trim(); }catch(e){ return ''; } }
function relayGuestSecretSave(){ if(!damplowDeveloperMode()) return; const g=$('relayguestsecret'); const v=(g?g.value:'').trim(); if(v) storeSet(LS_RELAY_GUEST,v); const st=$('sharelinkstat'); if(st) st.textContent=v?'友人用シークレットをこの端末に保存しました。':'友人用シークレットを入力してください。'; }
/* v2.22: the relay URL is not a secret (without the secret every
   call is rejected), so it is embedded as the default — the user
   pastes only the secret, once. The secret itself must never be
   embedded: this file is public, and whoever holds the secret can
   read and write the app's Drive files. */
const RELAY_URL_DEFAULT='https://script.google.com/macros/s/AKfycbziV1Wpv7AWSUJJgaKyRzFeBR81Td4CjryGGuq4avt1xAo-e2mbeyS2vBpCuqx4_KI/exec';
function relayCfg(){ try{ const r=JSON.parse(storeGet(LS_RELAY)||'null'); return (r && r.secret) ? { url: r.url || RELAY_URL_DEFAULT, secret: r.secret, guest: !!r.guest, verified: r.verified } : null; }catch(e){ return null; } }
function relayReady(){ return !!relayCfg(); }
/* v7.445 (2026-12-20 13:29: common public material
   must display and work with no sync connection; only
   personal data is owner-only). With no connection config,
   a get/stat of a damplow-*.json material file goes to the
   stream Worker's unsigned /asset route, whose allowlist
   holds only common assets (start photo, loading audio,
   video clips, pressed voices, lock sounds, Godzilla/city
   sounds). Developer-only BGM and personal files are not
   on that list and come back 403, exactly as before. */
const DAMPLOW_ASSET_BASE='https://damplow-bgm-stream.absol-lab.workers.dev/asset/';
/* v7.458 (2026-12-21 14:38): sound/video assets require a
   registered-device session (33RPM form, anonymous 401). The
   token is shared with 33RPM via localStorage (same origin);
   start/plaza photos stay public on the Worker side. */
function damplowAssetUrl(name){
  let st='';
  try{ st=localStorage.getItem('audio.session.v1')||''; }catch(e){}
  return DAMPLOW_ASSET_BASE+encodeURIComponent(name)+(st?('?st='+encodeURIComponent(st)):'');
}
async function damplowPublicAssetCall(op, name){
  if(op==='stat') return { ok:true, exists:true };
  const res=await fetch(damplowAssetUrl(name));
  if(!res.ok) throw new Error('素材取得 HTTP '+res.status);
  return { ok:true, content:await res.text() };
}
async function relayCall(op, name, content){
  const c=relayCfg();
  if(!c){
    if((op==='get' || op==='stat') && /^damplow-[a-z0-9._-]+\.json$/i.test(name||''))
      return damplowPublicAssetCall(op, name);
    throw new Error('中継が未設定です');
  }
  /* v6.95: a guest (or not-yet-verified) device may only read
     damplow-*.json material files. Personal files and every
     write require the verified owner state. */
  if(!damplowPersonalVisible()){
    const asset=/^damplow-[a-z0-9._-]+\.json$/i.test(name||'');
    /* v7.07: the one write a guest/pre-sync device may make is
       appending feedback (damplow-feedback.json). */
    if(!(op==='ping' || ((op==='get' || op==='stat') && asset) || (op==='put' && name==='damplow-feedback.json')))
      throw new Error('この端末では素材取得だけが使えます');
  }
  /* v7.06 (2026-12-16 11:26-11:27: the friend DID enter
     the secret and sync was confirmed, yet no app sound;
     make every sound audible). Sync being OK only proves a
     small diary file round-trips. The sound material is
     many multi-MB relay fetches on a device with no cache,
     and this fetch had NO timeout: one hung Apps Script
     request stalled the whole sequential sound load
     forever (loading flag stuck, no retry ever). Bound
     every relay call so a hang becomes a retryable error. */
  let ctrl=null, timer=null;
  try{ ctrl=new AbortController();
    timer=setTimeout(()=>{ try{ctrl.abort();}catch(e){} }, 30000);
  }catch(e){}
  let res;
  try{
    res=await fetch(c.url, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify({ secret:c.secret, op:op, name:name, content:content }), signal: ctrl ? ctrl.signal : undefined });
  } finally { if(timer) clearTimeout(timer); }
  /* v7.458: if the relay refuses (e.g. the device still holds
     the pre-rotation secret), a registered device can still
     read allowlisted sound/video assets with its session. */
  const assetFallback=async()=>{
    if(op==='get' && /^damplow-[a-z0-9._-]+\.json$/i.test(name||''))
      return damplowPublicAssetCall(op, name);
    return null;
  };
  if(!res.ok){
    const fb=await assetFallback().catch(()=>null);
    if(fb) return fb;
    throw new Error('中継 HTTP '+res.status);
  }
  const j=JSON.parse(await res.text());
  if(!j || !j.ok){
    const fb=await assetFallback().catch(()=>null);
    if(fb) return fb;
    throw new Error((j && j.error)==='unauthorized' ? 'リンクが更新されました。新しいリンクから開いてください。' : '中継エラー：'+((j && j.error) || 'unknown'));
  }
  return j;
}
function relayFakeRes(jsonObj, text){
  return { ok:true, status:200,
    json: async()=> jsonObj,
    text: async()=> (text !== undefined ? text : JSON.stringify(jsonObj)) };
}
async function relayDriveFetch(path){
  const listM=/^\/files\?q=/.exec(path);
  if(listM){
    const q=decodeURIComponent(path.slice('/files?q='.length).split('&')[0]);
    const nm=/name='([^']+)'/.exec(q);
    if(!nm) throw new Error('中継：解釈できない検索です');
    const st=await relayCall('stat', nm[1]);
    return relayFakeRes({ files: st.exists ? [{ id:nm[1], name:nm[1] }] : [] });
  }
  const dlM=/^\/files\/([^?]+)\?alt=media/.exec(path);
  if(dlM){
    const got=await relayCall('get', decodeURIComponent(dlM[1]));
    return relayFakeRes(null, got.content);
  }
  if(/^\/files\/[^?]+\?fields=headRevisionId/.test(path)) return relayFakeRes({ headRevisionId:null });
  throw new Error('中継：未対応のリクエストです');
}
async function driveUploadPatch(fileId, bodyStr, tok){
  if(canSync()){ await relayCall('put', fileId, bodyStr); return { ok:true, status:200 }; }
  throw new Error('中継が未設定です');
}
async function driveUploadCreate(name, bodyStr, tok){
  if(canSync()){ await relayCall('put', name, bodyStr); return { ok:true, status:200, json: async()=>({ id:name }) }; }
  throw new Error('中継が未設定です');
}
function relaySaveAndTest(){
  if(!damplowDeveloperMode()) return; /* v7.144: normal display never touches the relay key */
  const u=$('relayurl'), s=$('relaysecret'), st=$('relaystat');
  const before=relayCfg();
  const url=(u ? u.value : '').trim() || RELAY_URL_DEFAULT;
  const secret=(s ? s.value : '').trim() || (before && !before.guest ? before.secret : '');
  if(!secret){ if(st) st.textContent='シークレットを入力してください'; return; }
  const unchanged=!!(before && !before.guest && before.url===url && before.secret===secret);
  storeSet(LS_RELAY, JSON.stringify({ url:url, secret:secret, verified:unchanged ? before.verified : false }));
  damplowApplyPersonalVisibility();
  if(st) st.textContent='接続テスト中…';
  relayCall('ping').then(()=>{
    const now=relayCfg();
    if(now && now.url===url && now.secret===secret && !now.guest)
      storeSet(LS_RELAY, JSON.stringify({ url:url, secret:secret, verified:true }));
    damplowApplyPersonalVisibility();
    if(typeof TodoDB!=='undefined' && !TodoDB && typeof loadTodo==='function') loadTodo();
    if(currentView==='settings' && typeof renderSettings==='function') renderSettings();
    const st2=$('relaystat');
    if(st2) st2.textContent='接続OK — 中継で同期します。';
    renderSyncStatus();
    /* v7.06: the secret may have been entered AFTER boot had
       already tried (and failed / fallen back) to load the
       music and town sounds. Nothing used to retry them, so
       a synced friend device stayed silent until restart.
       Retry every sound now that the relay is verified. */
    try{ if(window.HVBGM && HVBGM.retryAfterRelay) HVBGM.retryAfterRelay(); }catch(e){}
    try{ if(window.gzRetryAudioAfterRelay) gzRetryAudioAfterRelay(); }catch(e){}
    try{ if(window.feedbackFlush) feedbackFlush(); }catch(e){}
    syncNow('relay');
  }).catch(e=>{
    damplowApplyPersonalVisibility();
    const st2=$('relaystat');
    if(st2) st2.textContent='接続に失敗しました：'+((e && e.message) || e);
    renderSyncStatus();
  });
}
function relayClear(){
  if(!damplowDeveloperMode()) return; /* v7.144 */
  const before=relayCfg();
  if(before && before.guest && window.__damplowGuestHashKey){
    try{ localStorage.setItem('diaryStandalone.guestCleared', window.__damplowGuestHashKey); }catch(e){}
  }
  storeDel(LS_RELAY);
  damplowApplyPersonalVisibility();
  if(currentView==='settings' && typeof renderSettings==='function') renderSettings();
  const st=$('relaystat'); if(st) st.textContent='未設定です（この間は端末内に保存されます）。';
  renderSyncStatus();
}
/* v6.95 friend share: the link carries the relay secret in the
   URL fragment and installs guest mode on the friend's device.
   App behaviour there is material-only (see relayCall guard);
   the link itself still has to be treated as a key. */
function damplowGuestShareLink(){
  const c=relayCfg();
  if(!c || c.guest || !damplowPersonalVisible()) return '';
  const guestSecret=relayGuestSecret();
  if(!guestSecret) return '';
  const payload=JSON.stringify({ url:c.url, secret:guestSecret });
  const b64=btoa(unescape(encodeURIComponent(payload)))
    .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  /* v7.143 (2026-12-17 21:16): the friend channel is
     pinned to a verified release (stable/index.html) while
     this owner build keeps updating experimentally. The
     friend link therefore points at stable/, never here. */
  const path=location.pathname.replace(/stable\/?$/,'');
  return location.origin + path + 'stable/#damplow-guest=' + b64;
}
async function damplowCopyGuestShareLink(){
  const st=$('sharelinkstat');
  const link=damplowGuestShareLink();
  if(!link){ if(st) st.textContent=relayGuestSecret()?'同期を設定してから作れます。':'先に友人用シークレットを入力して保存してください。'; return; }
  try{
    await navigator.clipboard.writeText(link);
    if(st) st.textContent='コピーしました。友人は開いたページをそのままホーム画面に追加してください。';
  }catch(e){
    if(st) st.textContent='コピーできませんでした。もう一度押してください。';
  }
}
/* Owner install link: same fragment-carried key idea as the
   guest link, but it installs the OWNER config. It exists so
   a fresh browser of 本人の starts with the secret already
   filled in, without embedding the secret in public code
   (which would hand personal sync to every visitor). Only a
   verified owner device can mint it, the receiving side
   strips the hash at once and stays unverified (personal
   hidden) until the relay ping below succeeds. This link is
   a full key: never send it to a friend -- friends get the
   guest link above. */
function damplowOwnerInstallLink(){
  const c=relayCfg();
  if(!c || c.guest || !damplowPersonalVisible()) return '';
  const payload=JSON.stringify({ url:c.url, secret:c.secret });
  const b64=btoa(unescape(encodeURIComponent(payload)))
    .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return location.origin + location.pathname + '#damplow-owner=' + b64;
}
async function damplowCopyOwnerInstallLink(){
  const st=$('ownerlinkstat');
  const link=damplowOwnerInstallLink();
  if(!link){ if(st) st.textContent='同期を設定してから作れます。'; return; }
  try{
    await navigator.clipboard.writeText(link);
    if(st) st.textContent='コピーしました。新しいブラウザで一度開くと、シークレットが記入済みの状態になります。ブックマークしておくと次からもそのままです。友人には送らないでください（友人は友人用リンクです）。';
  }catch(e){
    if(st) st.textContent='コピーできませんでした。もう一度押してください。';
  }
}
/* An owner config installed from the link (or typed but never
   tested) starts unverified with personal sections hidden.
   Verify it once on open so the fresh browser becomes a
   normal owner device by itself; a wrong secret simply stays
   unverified and material-only, exactly like a guest. */
let damplowOwnerVerifyTried=false;
function damplowVerifyOwnerIfNeeded(){
  if(damplowOwnerVerifyTried) return;
  const c=relayCfg();
  if(!c || c.guest || c.verified!==false) return;
  damplowOwnerVerifyTried=true;
  relayCall('ping').then(()=>{
    const now=relayCfg();
    if(!now || now.guest || now.url!==c.url || now.secret!==c.secret) return;
    storeSet(LS_RELAY, JSON.stringify({ url:c.url, secret:c.secret, verified:true }));
    damplowApplyPersonalVisibility();
    if(typeof TodoDB!=='undefined' && !TodoDB && typeof loadTodo==='function') loadTodo();
    if(currentView==='settings' && typeof renderSettings==='function') renderSettings();
    renderSyncStatus();
    try{ if(window.HVBGM && HVBGM.retryAfterRelay) HVBGM.retryAfterRelay(); }catch(e){}
    try{ if(window.gzRetryAudioAfterRelay) gzRetryAudioAfterRelay(); }catch(e){}
    try{ if(window.feedbackFlush) feedbackFlush(); }catch(e){}
    syncNow('relay');
  }).catch(()=>{ /* stays unverified: personal hidden */ });
}
setTimeout(damplowVerifyOwnerIfNeeded, 1200);

async function driveFetch(path, opts){
  /* v2.23: sync transport is relay-only. GIS no longer carries sync;
     it remains solely for entry photos (upload + display). */
  if(relayReady()) return relayDriveFetch(path);
  throw new Error('中継が未設定です');
}
function dataURLtoBlob(dataUrl){
  const m=/^data:([^;,]+)?(;base64)?,(.*)$/.exec(dataUrl||'');
  if(!m) return new Blob([]);
  if(m[2]){ const bin=atob(m[3]); const arr=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) arr[i]=bin.charCodeAt(i); return new Blob([arr], { type:m[1]||'image/jpeg' }); }
  return new Blob([decodeURIComponent(m[3])], { type:m[1]||'image/jpeg' });
}
async function uploadPendingPhotos(){
  const tok=getValidToken(); if(!tok) return;
  for(const entryId of Object.keys(LocalPhotos)){
    const e=entryById(entryId); if(!e) continue;
    const arr=LocalPhotos[entryId]||[];
    const remaining=[];
    const successIdx=[];
    for(let i=0;i<arr.length;i++){
      try{
        const name='photo_'+entryId+'_'+((e.photoFileIds||[]).length+ (arr.length-remaining.length)) +'.jpg';
        const meta={ name:name, mimeType:'image/jpeg' };
        const form=new FormData();
        form.append('metadata', new Blob([JSON.stringify(meta)], { type:'application/json' }));
        form.append('file', dataURLtoBlob(arr[i]), name);
        const res=await fetch(UPLOAD_API+'/files?uploadType=multipart&fields=id', { method:'POST', headers:{ Authorization:'Bearer '+tok }, body: form });
        if(!res.ok) throw new Error('photo upload HTTP '+res.status);
        const j=await res.json();
        if(j && j.id){ e.photoFileIds=(e.photoFileIds||[]).concat([j.id]); e.updatedAt=Date.now(); successIdx.push(i); }
        else remaining.push(arr[i]);
      }catch(err){ remaining.push(arr[i]); }
    }
    if(successIdx.length && (e.photosInline||[]).length===arr.length){ e.photosInline=e.photosInline.filter((_,idx)=>successIdx.indexOf(idx)<0); }
    if(remaining.length) LocalPhotos[entryId]=remaining; else delete LocalPhotos[entryId];
  }
  saveLocalPhotos(); saveDB();
}
async function findDiaryFile(){
  const q=encodeURIComponent("name='diary.json' and trashed=false");
  const res=await driveFetch('/files?q='+q+'&fields='+encodeURIComponent('files(id,name,createdTime,headRevisionId)')+'&orderBy=createdTime');
  if(!res.ok) throw new Error('files.list HTTP '+res.status);
  const j=await res.json();
  const files=(j.files||[]).filter(f=>f.name==='diary.json');
  return files.length ? files[0] : null;
}
async function downloadDiary(fileId){
  const res=await driveFetch('/files/'+encodeURIComponent(fileId)+'?alt=media');
  if(!res.ok) throw new Error('download HTTP '+res.status);
  const text=await res.text();
  return normalizeData(JSON.parse(text));
}
async function getHeadRevision(fileId){
  const res=await driveFetch('/files/'+encodeURIComponent(fileId)+'?fields=headRevisionId');
  if(!res.ok) return null;
  const j=await res.json(); return j.headRevisionId||null;
}
async function uploadDiaryUpdate(fileId, data){
  const tok=null; if(!relayReady()) throw new Error('中継が未設定です');
  const res=await driveUploadPatch(fileId, JSON.stringify(data), tok);
  if(!res.ok) throw new Error('update HTTP '+res.status);
}
async function createDiary(data){
  const tok=null; if(!relayReady()) throw new Error('中継が未設定です');
  const res=await driveUploadCreate('diary.json', JSON.stringify(data), tok);
  if(!res.ok) throw new Error('create HTTP '+res.status);
  return res.json();
}

/* v7.53 (2026-12-17 11:29): Loading must not reach
   100% until sync and data load are complete. The relay
   secret is already installed (owner link), so no input is
   needed here: verify an unverified owner config, then run
   the real sync and report whether it actually synced.
   Guest / unconfigured devices have no personal sync. */
async function damplowBootSync(){
  const c = relayCfg();
  if(!c || c.guest) return true;
  if(c.verified===false){
    try{ await relayCall('ping'); }
    catch(e){ return false; }
    const now = relayCfg();
    if(!now || now.guest || now.url!==c.url || now.secret!==c.secret) return false;
    storeSet(LS_RELAY, JSON.stringify({ url:c.url, secret:c.secret, verified:true }));
    damplowApplyPersonalVisibility();
    if(typeof TodoDB!=='undefined' && !TodoDB && typeof loadTodo==='function') loadTodo();
  }
  const ok = await syncNow('boot');
  return !!ok && syncStatus==='synced';
}

async function syncNow(reason){
  if(reason==='manual') audioCtx();
  if(syncRunning && syncPromise) return syncPromise;
  if(!canSync()){ setSyncStatus('disconnected', ''); return false; }
  syncRunning=true; setSyncStatus('syncing');
  syncPromise=(async()=>{
  try{
    /* v7.137 (2026-12-17 20:51: Loading stuck at 98%
       同期中…): the three files used to sync strictly one
       after another -- diary stat+get+put, then todo stat+get,
       then memo stat+get -- seven slow Apps Script relay round
       trips in a row, and the diary was re-uploaded in full
       every boot even when the merge changed nothing. The
       files are independent, so run them in parallel; skip the
       diary upload when merged == remote (todo/memo already
       did this). Entry still waits for the whole sync. */
    const syncDiaryFile=async()=>{
      await migrateInlinePhotos();
      await uploadPendingPhotos();
      let file=await findDiaryFile();
      if(!file){
        await createDiary(DB);
      } else {
        let remote=await downloadDiary(file.id);
        let merged=mergeData(DB, remote);
        const rev=await getHeadRevision(file.id);
        if(rev && file.headRevisionId && rev!==file.headRevisionId){
          remote=await downloadDiary(file.id);
          merged=mergeData(DB, remote);
        }
        DB=merged; saveDB(); applyAppearance();
        if(JSON.stringify(merged)!==JSON.stringify(remote))
          await uploadDiaryUpdate(file.id, DB);
      }
    };
    await Promise.all([syncDiaryFile(), syncTodo(), syncMemo(),
      (typeof syncPacking==='function' ? syncPacking() : Promise.resolve(true))]);
    lastSyncAt=Date.now(); try{ localStorage.setItem('diaryStandalone.lastSyncAt', String(lastSyncAt)); }catch(e){}
    setSyncStatus('synced'); if(reason==='manual') playSound('sync');
    /* v7.511: Human Voyager presence rides on sync -- the
       plaza re-reads damplow-hv-state.json here instead of
       polling on its own clock. */
    try{ if(window.HVPresenceRefresh) window.HVPresenceRefresh(); }catch(e){}
    /* v7.137: boot sync may finish before the home/notifications
       stages exist; guard every render it can race. */
    if(currentView==='list' && typeof renderList==='function') renderList();
    if(currentView==='calendar' && typeof renderCalendar==='function') renderCalendar();
    if(currentView==='entry' && typeof renderEntry==='function') renderEntry();
    if(currentView==='settings') renderSyncStatus();
    if(currentView==='home' && typeof renderHome==='function') renderHome();
    if(typeof updateNavBellBadge==='function') updateNavBellBadge();
    return true;
  }catch(e){
    setSyncStatus('error', (e && e.message) ? e.message : String(e));
    return false;
  }finally{
    syncRunning=false;
  }
  })();
  return syncPromise;
}

