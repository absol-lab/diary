/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= self update ================= */
const APP_VERSION='7.556';
{ const vb=$('verbadge'); if(vb) vb.textContent='v'+APP_VERSION; }
/* v5.39: bottom-right version badge removed (Shoma 2026-12-14).
   Header version (verbadge) and SimCity title-bar version remain. */
function splashGo(){
  /* v5.35: settled update check is one of two boot conditions; the
     boot controller hides the screen once scripts are done too. */
  if(window.__damplowBoot){ __damplowBoot.updateDone(); return; }
  const sp=$('splash'); if(!sp || sp.dataset.went) return; sp.dataset.went='1'; sp.classList.remove('wait'); sp.classList.add('hide');
  setTimeout(()=>{ try{ sp.remove(); }catch(e){} }, 520); }
/* v7.05 (Shoma 2026-12-16 11:22: the friend should open the
   latest version fastest, at the same speed as this side).
   Once entered an update must never reload (v5.86), but the
   new shell can be download-warmed in the background while
   the app is open: the service worker runtime-caches these
   versioned files, so the next restart -- friend included --
   loads the new version from cache at the same speed as a
   device that already has it, instead of downloading the
   whole shell behind Loading. Download only, once per
   version, never executed. */
function warmNewVersionShell(latest){
  try{
    if(localStorage.getItem('damplow.warmedVersion')===latest) return;
    localStorage.setItem('damplow.warmedVersion', latest);
  }catch(e){}
  const v=latest.replace('.','');
  const files=['app.css','ui.css','charm.css','app-core.js',
    'app-diary.js','app-display.js','app-capacity.js','app-settings.js','app-sync.js','app-memo.js',
    'app-update.js','app-button-icons.js','app-todo.js','app-home.js','app-money.js','app-packing.js',
    'app-init.js','hv-world.js','app-bgm.js','app-sc2000.js','app-assets.js',
    'app-bgm-tracks.js','app-notifications.js','hvpage.css','app-hvpage.js'];
  let i=0;
  function next(){
    if(i>=files.length) return;
    const f=files[i++];
    fetch(f+'?v='+v).then(r=>r.arrayBuffer()).catch(()=>null)
      .then(()=>next());
  }
  next(); next(); next(); /* three at a time, gentle */
}

/* v7.518 open-reload guards (see checkForUpdate) */
const updBootAt=Date.now();
let updUserTouched=false;
['pointerdown','keydown','touchstart','wheel'].forEach(t=>
  document.addEventListener(t, ()=>{ updUserTouched=true; }, {capture:true, passive:true}));
function updAnyAudioPlaying(){
  try{
    if(navigator.mediaSession && navigator.mediaSession.playbackState==='playing') return true;
    const be=window.__damplowBootAudioEl;
    if(be && !be.paused && !be.ended) return true;
    const ctx=window.__damplowBootAudioCtx;
    if(ctx && ctx.state==='running' && window.__damplowAudioHolds &&
       Object.keys(window.__damplowAudioHolds).length) return true;
    return Array.from(document.querySelectorAll('audio,video'))
      .some(m=>m && !m.paused && !m.ended);
  }catch(e){ return true; } /* fail-closed */
}
function updBusy(){
  if(editing || updUserTouched || updAnyAudioPlaying()) return true;
  try{
    if(document.querySelector('.tdmodal.open, .sheet.open, dialog[open]')) return true;
    const ae=document.activeElement;
    if(ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return true;
  }catch(e){ return true; }
  return false;
}
function updCanOpenReload(latest){
  if(document.hidden || updBusy()) return false;
  if(Date.now()-updBootAt > 5000) return false;
  try{ if(sessionStorage.getItem('damplow.updOnce')===latest) return false; }
  catch(e){ return false; } /* fail-closed: no storage, no reload */
  return true;
}
function checkForUpdate(){
  if(location.hash && location.hash.indexOf('access_token')>=0){ splashGo(); return; } /* 認証戻りの時は触らない */
  /* v7.04: settings opened from the title screen executes
     the essentials (and this check) while the user may be
     typing; never reload under them. Closing settings back
     to the title re-checks there (index.html boot). */
  if(document.body && (document.body.classList.contains('boot-settings-open') || document.body.classList.contains('boot-feedback-open'))){ splashGo(); return; }
  try{
    /* v5.89: the boot-time fetch promise is consumed once.
       Reusing it forever meant later checks never actually
       re-fetched and always compared against the boot value. */
    const bootFetch=window.__damplowUpdateFetch;
    if(bootFetch) window.__damplowUpdateFetch=null;
    (bootFetch || fetch(location.pathname+'?cv='+Date.now(), { cache:'no-store', headers:{ 'Range':'bytes=0-4095' }, signal:(typeof AbortSignal!=='undefined'&&AbortSignal.timeout)?AbortSignal.timeout(2500):undefined })
      .then(r=>r.text())
      .then(t=>{ const m=t.match(/name="app-version" content="([0-9.]+)"/); return m?m[1]:null; })
      .catch(()=>null))
      .then(latest=>{
        if(!latest){ splashGo(); return; }
        if(latest===APP_VERSION){
          try{ sessionStorage.removeItem('diary.updTo'); sessionStorage.removeItem('diary.updTry'); }catch(e){}
          splashGo(); return;
        }
        /* v7.05: entered = never reload, but warm the new
           shell so the next restart is instant (see above).
           v7.518 (Shoma 2026-12-24): on open, if a newer
           version is confirmed, reload exactly once -- but
           only in the first seconds after open, before any
           touch/key, never while audio/video is playing or
           editing. Later checks (1min / foreground) only
           warm, as before. sessionStorage damplow.updOnce
           pins it to one reload per version per session, so
           a stale cache can never loop. */
        if(window.__damplowBoot && __damplowBoot.isDone()){
          if(updCanOpenReload(latest)){
            try{ sessionStorage.setItem('damplow.updOnce', latest); }catch(e){}
            try{ if(__damplowBoot.isLoading())
              sessionStorage.setItem('damplow.autoStart','home'); }catch(e){}
            location.replace(location.pathname+'?u='+Date.now()+location.hash);
            return;
          }
          if(!document.hidden) warmNewVersionShell(latest);
          splashGo(); return;
        }
        if(editing){ splashGo(); return; } /* 編集中は再読み込みしない（次の定期確認で拾う） */
        /* v7.518: same guards on the pre-entry path, one
           counter for both paths (damplow.updOnce) */
        if(updBusy()){ if(!document.hidden) warmNewVersionShell(latest); splashGo(); return; }
        try{ if(sessionStorage.getItem('damplow.updOnce')===latest){ splashGo(); return; } }
        catch(e){ splashGo(); return; }
        /* v5.86 (Shoma 13:27: repeatedly dropped back to the
           start screen): once entered, NEVER auto-reload for
           an update. Shipments land many times a day; the
           3-minute / foreground check found a newer version
           mid-use and location.replace threw him back to the
           title screen. The new version is picked up on the
           next open instead. */
        if(window.__damplowBoot && __damplowBoot.isDone()){ splashGo(); return; }
        /* v2.55: 旧来の「同じ版は1回だけ」ガードは、再読み込みがキャッシュの旧版を掴むと
           アプデが飲み込まれて二度と入らなかった。目標版と試行回数を記録し、
           キャッシュを避けるURLで最大3回まで取り直す（Musilabo v3.231 と同じ仕組み）。 */
        let to=null, tries=0;
        try{ to=sessionStorage.getItem('diary.updTo'); tries=parseInt(sessionStorage.getItem('diary.updTry')||'0',10)||0; }catch(e){}
        if(to===latest && tries>=3){ splashGo(); return; }
        try{ sessionStorage.setItem('damplow.updOnce', latest);
             sessionStorage.setItem('diary.updTo', latest); sessionStorage.setItem('diary.updTry', String(to===latest ? tries+1 : 1)); }
        catch(e){ splashGo(); return; } /* fail-closed */
        /* v7.04: reloading mid-Loading (START already
           pressed) resumes loading on the new version
           instead of dropping back to the title screen */
        try{ if(window.__damplowBoot && __damplowBoot.isLoading())
          sessionStorage.setItem('damplow.autoStart','home'); }catch(e){}
        if(window.__damplowBoot) __damplowBoot.status();
        if(to===latest) location.replace(location.pathname+'?uv='+latest+'&try='+(tries+1)+location.hash);
        else location.replace(location.pathname+'?u='+Date.now()+location.hash);
      })
      .catch(()=>{ splashGo(); });
  }catch(e){ splashGo(); }
}
let hiddenAt=0;
document.addEventListener('visibilitychange', ()=>{
  if(document.hidden){ hiddenAt=Date.now(); if(todoDirty) attemptTodoRescue(); return; }
  /* 長く裏にいた後の復帰でも確認する（編集中は邪魔しない） */
  if(hiddenAt && Date.now()-hiddenAt>=10000 && !editing) checkForUpdate(); /* v7.05: foreground = check soon, warm only */
  /* 復帰時に取りに行く：裏で入った価格などを早く映す */
  if(!editing && canSync() && Date.now()-lastSyncAt>=30000) syncNow('foreground');
});
/* v2.55: 開いたままの間も3分ごとに新版を確認する（Musilabo v3.231 と同じ仕組み） */
setInterval(()=>{ if(!document.hidden && !editing) checkForUpdate(); }, 60*1000); /* v7.05: 1min, entered only warms */
/* 開いている間の定期同期：外部の書き込み（価格など）を約1分で映す */
setInterval(function(){
  if(document.hidden) return;
  renderSyncDot();
  renderTodoSyncNote();
  if(editing) return;
  if(todoDirty) { attemptTodoRescue(); return; }
  if(!canSync()) return;
  if(Date.now()-lastSyncAt < 45000) return;
  if(typeof todoEdit !== 'undefined' && todoEdit) return;
  if(document.querySelector('.tdmodal.open')) return;
  syncNow('interval');
}, 30000);

