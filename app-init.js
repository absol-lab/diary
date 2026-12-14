/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= init ================= */
(function init(){
  const sp=$('splash');
  if(sp){
    /* v5.35: the boot screen is the loading screen. Tapping it or
       reduced-motion must not skip ahead of the load; reduced motion
       only stills the animation (CSS). splashGo now means "update
       check settled", and the screen leaves when boot scripts are
       also done. The 1.5s cap keeps a slow update check from
       trapping the user here. */
    if(window.__damplowBoot) __damplowBoot.set(14,'玄関を開けてる');
    setTimeout(splashGo, 1500); /* 保険：更新確認が終わらなくても開始する */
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
