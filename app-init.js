/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= init ================= */
(function init(){
  const sp=$('splash');
  if(sp){
    const hideSplash=()=>{ if(!sp.classList.contains('hide')){ sp.classList.add('hide'); setTimeout(()=>{ try{ sp.remove(); }catch(e){} }, 260); } };
    sp.addEventListener('click', hideSplash);
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) hideSplash();
    setTimeout(splashGo, 1500); /* 保険：更新確認が終わらなくても開始する */
    setTimeout(hideSplash, 2800); /* 保険：何があっても必ず消す */
  }
  applyAppearance();
  loadTodo(); renderTodo();
  const authResult=checkAuthRedirect();
  renderList(); renderCalendar(); renderSyncStatus(); updateNavBellBadge();
  showView('home'); /* 初手はホーム（生活ハブの玄関, v2.56 翔万の決定 2026-12-09）。Todo起動の旧指定（2026-11-26）はホームに置き換え */
  if(relayReady()){
    /* v2.21: a configured relay needs no token — sync on open. */
    setTimeout(()=>syncNow('startup'), 300);
    /* 写真表示用にトークンを静かに戻す（同期はしない） */
    setTimeout(trySilentRefresh, 1200);
  } else if(authResult==='token'){
    /* 写真用トークンが戻っただけ：写真のアップロードだけ処理する */
    setTimeout(()=>{ uploadPendingPhotos(); }, 300);
  } else if(authResult==='error'){
    /* 認証エラーを表示したままにする（サイレント更新で上書きしない） */
  } else if(getClientId() && storeGet(LS_AUTH_ERR)){
    setSyncStatus('error', storeGet(LS_AUTH_ERR));
  } else if(getClientId()){
    /* 写真表示用にトークンを静かに戻す（同期はしない） */
    setTimeout(trySilentRefresh, 800);
  }
  checkForUpdate();
})();
