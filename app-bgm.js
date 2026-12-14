/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
/* BGM (v4.94): "Danube Incident" by Le 4 Mains, from audio.com
   https://audio.com/le-4-mains/audio/danube-incident-1
   License was not stated on the page (API: license "none", downloadable).
   Autoplay + loop on open (Shoma 2026-12-13, overrides the old no-autoplay
   rule). If the browser blocks autoplay, the first tap anywhere starts it.
   The MP3 (80kbps, base64 text file ~1.6MB) is fetched on load and cached
   by the service worker. */
(function () {
  var bar = document.getElementById("hvCamBar");
  if (!bar) return;
  var audio = null, loading = false, on = false;
  var bgmCtx = null, bgmGain = null, bgmEraInput = null, bgmRouted = false;
  /* v5.17: exactly one BGM element, ever. Autoplay and the
     first-tap handler used to race while the payload fetched:
     both called ensureAudio(), both built an Audio element,
     and both looped (Shoma 2026-12-14: 曲が二重). The load
     and the start are each a single shared promise now. */
  var audioPromise = null, startPromise = null, audioCount = 0;
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "hv-kenney-btn"; btn.id = "hvBgmBtn";
  btn.style.cssText = "flex:1 1 0;min-width:0;height:38px;padding:2px;border-radius:10px;" +
    "border:1px solid var(--border,#8884);background:var(--card);color:var(--text);" +
    "display:flex;align-items:center;justify-content:center;" +
    "-webkit-touch-callout:none;user-select:none;touch-action:manipulation;";
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  function sync() {
    var bl = loading ? "BGM読込中" : "BGM：" + (on ? "ON" : "OFF");
    btn.setAttribute("aria-label", bl); btn.title = bl;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function ensureAudio() {
    if (audio) return Promise.resolve(audio);
    if (audioPromise) return audioPromise;
    audioPromise = (window.HV_BGM_B64
      ? Promise.resolve()
      : fetch("hv-bgm-b64.js?v=494").then(function (r) {
          if (!r.ok) throw new Error("bgm " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); })
    ).then(function () {
      if (!window.HV_BGM_B64) throw new Error("bgm payload");
      return makeAudio();
    }).catch(function (e) { audioPromise = null; throw e; });
    return audioPromise;
  }
  function makeAudio() {
    if (audio) return audio;
    var bin = atob(window.HV_BGM_B64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
    audio = new Audio(url); audioCount++;
    audio.loop = true; audio.preload = "auto";
    audio.volume = (typeof bgmVol === 'number' ? bgmVol : 0.55);
    /* v5.18: do NOT route through WebAudio yet unless the
       context is already running. v5.17 routed at autoplay
       time, when iOS creates the context suspended: the
       element then "plays" (paused=false, time advances)
       into a stopped context and is silent, and the tap
       handler saw !paused and never resumed the context
       (Shoma 2026-12-14: 音楽は聞こえない). Routing now
       happens only into a running context (first tap);
       until then the plain element is the audible path. */
    routeBgm();
    return audio;
  }
  function ensureBgmCtx() {
    /* Called synchronously inside tap handlers so the context
       is created/resumed within the user gesture (iOS only
       lets it run then). Safe to call repeatedly. */
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    if (!bgmCtx) {
      try {
        bgmCtx = window.HVEraContext();
        var era = window.HVEraAudio(bgmCtx);
        bgmGain = bgmCtx.createGain();
        bgmGain.gain.value = (typeof bgmVol === 'number' ? bgmVol : 0.55);
        bgmGain.connect(era.input);
        era.output.connect(bgmCtx.destination);
        bgmEraInput = era.input;
      } catch (e) { bgmCtx = null; bgmGain = null; bgmEraInput = null; return null; }
    }
    if (bgmCtx.state !== "running") {
      var pr = bgmCtx.resume();
      if (pr && pr.catch) pr.catch(function () {});
    }
    return bgmCtx;
  }
  function routeBgm() {
    /* v5.15 era chain (22.05kHz device, narrow speaker band,
       slight clip), applied only once the context runs. */
    if (bgmRouted || !audio || !bgmCtx || bgmCtx.state !== "running") return false;
    try {
      bgmGain.gain.value = (typeof bgmVol === 'number' ? bgmVol : 0.55);
      var node = bgmCtx.createMediaElementSource(audio);
      node.connect(bgmGain);
      audio.volume = 1;
      bgmRouted = true;
      return true;
    } catch (e) { return false; }
  }
  function resumeCtx() {
    if (!bgmCtx || bgmCtx.state === "running") return Promise.resolve();
    return Promise.race([
      Promise.resolve(bgmCtx.resume()).catch(function () {}),
      new Promise(function (r) { setTimeout(r, 350); })
    ]);
  }
  function canPlay() {
    return !userStopped && !document.hidden && window.__hvWorldVisible !== false;
  }
  function startBgm() {
    if (!canPlay()) return Promise.resolve(state());
    if (audio && !audio.paused) {
      /* v5.18: already "playing" is not enough — if routed
         into a suspended context it is silent. Resume and
         route on every tap until the chain really runs. */
      on = true; ensureBgmCtx();
      resumeCtx().then(function () { routeBgm(); });
      sync(); return Promise.resolve(state());
    }
    if (startPromise) return startPromise;
    on = true; loading = true; sync();
    startPromise = ensureAudio().then(function (a) {
      if (!canPlay()) { a.pause(); return state(); }
      ensureBgmCtx();
      return resumeCtx().then(function () {
        if (!canPlay()) { a.pause(); return state(); }
        routeBgm();
        return a.play();
      });
    }).then(function () {
      loading = false; sync(); return state();
    }).catch(function (e) {
      /* autoplay blocked: stay "on" so the first tap / return
         to the world retries through this same single path */
      loading = false; sync();
      btn.setAttribute("aria-label", "BGM：再生できず"); btn.title = "BGM：再生できず";
      return state();
    }).then(function (st) { startPromise = null; return st; });
    return startPromise;
  }
  function toggle() {
    if (on && audio && !audio.paused) { audio.pause(); on = false; sync(); return Promise.resolve(state()); }
    if (on && startPromise) return startPromise;
    on = true;
    return startBgm();
  }
  function state() {
    return { on: on, loading: loading,
      paused: audio ? audio.paused : null,
      duration: audio && isFinite(audio.duration) ? +audio.duration.toFixed(2) : null,
      currentTime: audio ? +audio.currentTime.toFixed(2) : null,
      loop: audio ? audio.loop : null, volume: audio ? audio.volume : null, audioCount: audioCount,
      ctxState: bgmCtx ? bgmCtx.state : null, routed: bgmRouted,
      gain: bgmGain ? +bgmGain.gain.value.toFixed(3) : null,
      title: "Danube Incident", source: "audio.com", author: "Le 4 Mains", license: "none (not stated)" };
  }
  btn.addEventListener("click", function () { userStopped = on; toggle(); });
  // v5.00 (Shoma): BGM autoplays, so no music-note button in the bar
  sync();
  window.HVBGM = { toggle: toggle, getState: state, btn: btn, setWorldVisible: function (v) { setWorldVisible(v); }, setVolume: function (v) { var g = Math.min(1, Math.max(0, +v || 0)); if (bgmGain) bgmGain.gain.value = g; if (audio && !bgmRouted) audio.volume = g; } };
  var userStopped = false;
  /* v4.96: pause BGM when the app leaves the screen (Shoma 2026-12-13
     report: music kept playing after leaving the app). Resume on return
     only if it was playing when hidden and the user has not stopped it. */
  function suspendBgm() { if (audio && !audio.paused) audio.pause(); }
  function resumeBgm() { if (on) startBgm(); }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) suspendBgm(); else resumeBgm();
  });
  /* v5.13: leaving the world tab stops BGM; returning resumes.
     v5.17: one gate (canPlay) for every resume path, so a
     pageshow/visibility return can never restart it off-world,
     and returning to the world starts it even if autoplay was
     blocked or the first tap happened on another tab. */
  function setWorldVisible(vis) {
    if (!vis) suspendBgm(); else resumeBgm();
  }
  window.addEventListener("pagehide", suspendBgm);
  window.addEventListener("pageshow", resumeBgm);
  on = true; /* autoplay + loop on open (Shoma 2026-12-13) */
  startBgm();
  ["pointerdown", "touchend", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (!on || !canPlay()) return;
      ensureBgmCtx(); /* synchronous, inside the gesture */
      startBgm();
    }, true);
  });
})();
