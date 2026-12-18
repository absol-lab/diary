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
    /* v7.04: actually consume the update check. The old
       unconditional splashGo after 350ms marked the check
       settled without looking at it, so a stale cached HTML
       entered the old version and the friend's restart never
       picked up a new release. checkForUpdate settles the
       boot (splashGo) itself, or reloads once from before
       entry; the fetch is time-capped and the boot watchdog
       still forces entry, so Loading cannot trap. */
    setTimeout(()=>{ try{ checkForUpdate(); }catch(e){ splashGo(); } }, 350);
  }
  applyAppearance();
  damplowApplyPersonalVisibility();
  if(damplowPersonalVisible()) loadTodo();
  const authResult=checkAuthRedirect();
  renderSyncStatus(); updateNavBellBadge();
  showView('home');
  if(canSync()){
    /* v2.21: a configured relay needs no token — sync on open. */
    /* v7.53: while boot Loading is up, boot owns the sync
       (Loading waits for it); only schedule here after entry */
    if(!window.__damplowBoot || __damplowBoot.isDone())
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
  /* v7.04: with the boot controller present, the timer
     above consumes the check; without it, run it now */
  if(!window.__damplowBoot) checkForUpdate();
})();

/* v7.267 (Shoma 2026-12-18 09:38, urgent): PC operation.
   Number keys 1-7 switch the bottom taskbar tabs (only the
   visible ones, in order), Esc closes an open sheet. Typing
   in a field is never hijacked. Nav buttons also get a
   hover title from their aria-label so a mouse user can
   tell the icon-only buttons apart. */
(function(){
  try{
    document.querySelectorAll('#pillnav button').forEach(function(b,i){
      if(!b.title && b.getAttribute('aria-label'))
        b.title=b.getAttribute('aria-label')+'（キー '+(i+1)+'）';
    });
    document.addEventListener('keydown',function(e){
      var t=e.target;
      if(t && (t.tagName==='INPUT'||t.tagName==='TEXTAREA'||
               t.tagName==='SELECT'||t.isContentEditable)) return;
      if(e.metaKey||e.ctrlKey||e.altKey) return;
      if(e.key==='Escape'){
        if(typeof closeSheet==='function') closeSheet();
        return;
      }
      var n=parseInt(e.key,10);
      if(n>=1&&n<=7){
        var btns=[].filter.call(
          document.querySelectorAll('#pillnav button'),
          function(b){ return b.offsetParent!==null; });
        if(btns[n-1]) btns[n-1].click();
      }
    });
  }catch(err){}
})();
