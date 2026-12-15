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
    if(window.__damplowBoot) __damplowBoot.set(14);
    setTimeout(splashGo, 350); /* v5.80: update check runs in parallel from START; never trap the Loading dialog */
  }
  applyAppearance();
  loadTodo();
  const authResult=checkAuthRedirect();
  renderSyncStatus(); updateNavBellBadge();
  showView('home');
  /* v5.80: non-home renders wait for idle; showView renders
     each view on demand anyway. */
  const idleRender=()=>{
    /* v5.86: behind the title screen this rendered the
       full diary/todo/calendar DOM for nothing; wait
       until entered (showView renders on demand anyway) */
    if(window.__damplowBoot && !__damplowBoot.isDone()){
      setTimeout(idleRender,5000); return;
    }
    try{ renderTodo(); renderList(); renderCalendar(); }catch(e){}
  };
  if(window.requestIdleCallback) requestIdleCallback(idleRender,{timeout:4000});
  else setTimeout(idleRender,1200); /* 初手はホーム（生活ハブの玄関, v2.56 翔万の決定 2026-12-09）。Todo起動の旧指定（2026-11-26）はホームに置き換え */
  if(relayReady()){
    /* v2.21: a configured relay needs no token — sync on open. */
    setTimeout(()=>syncNow('startup'), 2500);
    /* 写真表示用にトークンを静かに戻す（同期はしない） */
    setTimeout(trySilentRefresh, 3500);
  } else if(authResult==='token'){
    /* 写真用トークンが戻っただけ：写真のアップロードだけ処理する */
    setTimeout(()=>{ uploadPendingPhotos(); }, 2500);
  } else if(authResult==='error'){
    /* 認証エラーを表示したままにする（サイレント更新で上書きしない） */
  } else if(getClientId() && storeGet(LS_AUTH_ERR)){
    setSyncStatus('error', storeGet(LS_AUTH_ERR));
  } else if(getClientId()){
    /* 写真表示用にトークンを静かに戻す（同期はしない） */
    setTimeout(trySilentRefresh, 3500);
  }
  /* v5.86: boot already runs the update check in parallel
     from START; a second one here only raced it */
  if(!window.__damplowBoot) checkForUpdate();
})();
