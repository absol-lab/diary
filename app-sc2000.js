/* Damplow v5.45 (Shoma 2026-12-15 00:35-00:43): SimCity 2000
   format -- menu strip + place/date/funds strip on the map,
   Video Player window (The Shining car scene, clip lives only
   in Drive), icon-only world toolbar with the sliders tucked
   behind an icon. No fakes: every menu item and button works. */
(function () {
  "use strict";
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function msg(t) {
    var m = document.getElementById("scMsg");
    if (m) m.textContent = t;
  }

  /* ---------- Video Player window ---------- */
  var vp = null, vpVideo = null, vpSeek = null, vpTime = null,
      vpLoaded = false, vpLoading = false, vpDucked = false,
      vpPlayGen = 0, vpScrubbing = false;
  /* v6.91 (Shoma 10:10): the player is permanent at the
     top right of the city. With no event running it
     plays random film scenes (muted, so the BGM is not
     ducked forever); an event clip (beam / ship chase)
     takes over with sound and sync, and when the event
     ends the random scenes resume. It is anchored to
     the info strip and cannot be dragged or closed
     while the city is up; leaving the city stops it. */
  var vpMode = "manual"; /* idle | event | manual */
  var vpLive = null; /* live iframe container (idle only) */
  var vpYtPlayer = null, vpYtApiPromise = null;
  var vpIdleBad = {}; /* sources proven dead this session */
  var vpIdleWatchTimer = null;
  var vpIdleKind = null; /* hls | yt | clip */
  /* v6.92 (Shoma 10:16): the film was not moving -- a
     still frame for the whole charge. Causes stacked:
     pixelated scaling took the element off Safari's
     hardware video path (ui.css), the sync loop called
     play() every 200ms while a play() was still pending
     (each call aborts the last on iOS), and it rewrote
     playbackRate every 200ms. Now play attempts are
     guarded, rate changes are rare and quantized, and
     a watchdog restarts a film whose clock has stopped
     while the permanent city player should be running. */
  var vpPlayPending = false, vpPlayAttemptAt = 0;
  var vpWatchTimer = null, vpWatchT = -1, vpWatchAt = 0,
      vpWatchStage = 0;
  var vpSeekWait = false; /* event seek landing: hands off */
  var vpCity = false;
  /* (Shoma 2026-12-16 21:24): the film kept looping
     in the background after leaving the app. The v7.15
     pause-on-hide existed, but every restart path
     (watchdog, sync loop, canplay, ended->next scene,
     idle rotation timers, YouTube onReady) ignored the
     hidden state, so the watchdog simply pressed play
     again within 700ms. One central gate now: nothing
     in this player may start playback while the app is
     hidden, and hiding pauses every source (video
     element and YouTube iframe alike). */
  var vpAppHidden = false;
  var vpResumeOnShow = false;
  var vpOtherVideosPaused = []; /* e.g. muted boot movie */
  function vpCanPlay() {
    return !vpAppHidden && !document.hidden;
  }
  var vpIdleTimer = null, vpIdleLast = null, vpIdleFails = 0;
  var vpIdleIndex = 0;
  /* v6.93 (Shoma 10:26: the top-right picture was
     unrelated and strange; "a news caster actually
     speaking, or a town live camera"): idle is real
     live material -- news caster, NHK World caster,
     Tokyo Bay live camera -- with the Godzilla film
     scenes as fallback. No unrelated film scenes.
     Live streams are referenced, never copied into
     the public repository. Idle stays muted and never
     ducks the BGM or holds the audio session.
     v7.03 (Shoma 11:10 screenshot, "why put in a video
     that cannot be used / it says cannot play"): the
     v6.93 URLs were taken from search results without
     ever checking playback. The NEWS24 HLS address
     does not resolve, and the Tokyo Bay YouTube ID
     was an already-ended live stream, so the window
     sat on YouTube's "cannot play" error for the
     whole 50s rotation -- the iframe had no error
     detection at all. Now: sources verified live on
     2026-12-16 (ANN 24h news, running since 2019;
     NHK master playlist answering; the current Tokyo
     Bay camera, embedded on third-party pages), the
     YouTube player stays hidden until it is actually
     playing, and any source that errors or never
     starts is marked dead for the session and skipped
     at once instead of showing an error screen. */
  /* v7.12 (Shoma 13:30): once Godzilla has appeared,
     every channel is emergency news. vpEmergency
     restricts idle rotation to the news casters
     (news:true); the leisurely Tokyo Bay camera
     never shows until he is gone, and the window
     title stays on the emergency headline. The film
     scenes remain only as last-resort fallback if
     both news streams are dead, under the same
     emergency title. */
  var vpEmergency = false;
  var vpEmergencyTitle = "臨時ニュース";
  var VP_IDLE_SOURCES = [
    { kind: "yt", title: "テレ朝NEWS24 ライブ", news: true,
      videoId: "coYw-eVU0Ks" },
    { kind: "hls", title: "NHK WORLD-JAPAN ライブ", news: true,
      url: "https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8" },
    { kind: "yt", title: "東京湾ライブカメラ",
      videoId: "beGhDI8tJ0Y" },
    { kind: "clip", name: "damplow-video-godzilla-ship-chase.json",
      title: "ゴジラ-1.0 — 船を追う場面" },
    { kind: "clip", name: "damplow-video-godzilla-beam.json",
      title: "ゴジラ-1.0 — 放射熱線の場面" }
  ];
  /* v7.141 (Shoma 2026-12-17 21:06): one press on the
     Video Player lists up the channels / clips; a
     double click plays. On a list row, one press only
     selects it and a double click plays that source,
     which then stays (no auto-rotation away from a
     channel he chose). v7.203 (Shoma 2026-12-18 04:36
     "video selection still does not work"): emergency
     used to disable every non-news row, so during
     Godzilla -- most of the city time -- three of the
     five sources could not be selected at all. An
     explicit pick now wins over the emergency rule;
     auto-rotation still stays on the news. Outside
     the city the live rows cannot play, so only film
     clips pick. */
  /* vp-list-pure:start */
  function vpListRows(sources, current, emergency, inCity, selected) {
    return sources.map(function (src, i) {
      var live = src.kind !== "clip";
      return {
        index: i, title: src.title,
        kindLabel: live ? "ライブ" : "映画",
        current: i === current,
        selected: i === selected,
        disabled: live && !inCity
      };
    });
  }
  /* vp-list-pure:end */
  var vpListEl = null, vpUserPick = false;
  var vpToolbarPressAt = 0;
  var vpListSel = 0;
  /* v7.215: an explicit pick made while an event clip
     (ship chase / beam) is playing wins over that
     event: the city re-asserting the same clip must
     not steal the picture back. Cleared when the
     event clip closes or he picks the clip itself. */
  var vpPickOverEvent = null;
  function vpIdleResolve(idx) {
    var n = VP_IDLE_SOURCES.length;
    idx = ((idx % n) + n) % n;
    /* v7.203: a source he picked himself is never
       resolved away to the news, emergency or not. */
    if (vpUserPick && !vpIdleBad[idx]) return idx;
    if (vpEmergency) {
      /* news casters first, film fallback last,
         live camera never */
      var order = [idx, 0, 1, 3, 4];
      for (var a = 0; a < order.length; a++) {
        var j = order[a];
        if (j === 2 || vpIdleBad[j]) continue;
        if (!VP_IDLE_SOURCES[j].news &&
            (!vpIdleBad[0] || !vpIdleBad[1])) continue;
        return j;
      }
      vpIdleBad = {}; /* everything failed once: retry */
      return VP_IDLE_SOURCES[idx].news ? idx : 0;
    }
    for (var i = 0; i < n; i++) {
      var k = (idx + i) % n;
      if (!vpIdleBad[k]) return k;
    }
    vpIdleBad = {}; /* everything failed once: retry all */
    return idx;
  }
  function vpIdleFail(gen, idx) {
    if (!vpCanPlay()) return; /* never rotate off-screen */
    vpIdleBad[idx] = true;
    if (vpCity && vpMode === "idle" && gen === vpPlayGen)
      vpIdleNext();
  }
  function vpLoadYtApi() {
    if (window.YT && YT.Player) return Promise.resolve();
    if (vpYtApiPromise) return vpYtApiPromise;
    vpYtApiPromise = new Promise(function (resolve, reject) {
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (prev) { try { prev(); } catch (e) {} }
        resolve();
      };
      var s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = function () { vpYtApiPromise = null; reject(new Error("yt api")); };
      document.head.appendChild(s);
    });
    return vpYtApiPromise;
  }
  /* v6.74 (Shoma 08:17): the film and the model were out
     of sync. Root causes: the clip only started loading
     at the moment the scene began (relay fetch + decode
     lag), closing the window threw the loaded clip away,
     and nothing ever corrected drift afterwards. Now
     clips are preloaded into a per-clip cache, playback
     can be slaved to a clock the caller supplies (the
     model's own phase), and drift is corrected gently
     by playback rate, hard by seek when it is large. */
  var vpCache = {}; /* name -> {url, promise} */
  var vpSync = null; /* {getTime, onPlaying, onFail, timer, gen} */
  function vpStopSync() {
    if (vpSync && vpSync.timer) clearInterval(vpSync.timer);
    vpSync = null;
    if (vpVideo) { try { vpVideo.playbackRate = 1; } catch (e) {} }
  }
  function fmtT(s) {
    s = Math.max(0, Math.floor(s || 0));
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(Math.floor(s / 3600)) + ":" + p(Math.floor(s / 60) % 60) +
           ":" + p(s % 60);
  }
  function vpDuck(on) {
    /* v6.93: event-video sound also holds the playback
       session under its own name, so an alert ending
       cannot mute it and it cannot mute the alert. */
    if (window.HVHoldAudioSession)
      HVHoldAudioSession("video", !!on);
    if (on === vpDucked) return;
    vpDucked = on;
    if (window.HVBGM && HVBGM.duckForGodzilla) HVBGM.duckForGodzilla(on, "video");
  }
  function vpStopLive() {
    if (vpIdleWatchTimer) {
      clearTimeout(vpIdleWatchTimer); vpIdleWatchTimer = null;
    }
    if (vpYtPlayer) {
      try { vpYtPlayer.destroy(); } catch (e) {}
      vpYtPlayer = null;
    }
    if (vpLive) {
      vpLive.style.display = "none";
      vpLive.style.visibility = "";
      vpLive.innerHTML = "";
    }
    if (vpVideo) vpVideo.style.display = "";
    vpIdleKind = null;
  }
  var vpLoadPromise = null;
  /* v6.68 (Shoma 07:31): "here the video player finally
     comes alive -- while he actually chases the ship,
     play that film scene in the video player too."
     The player now takes a clip name: the default is
     still The Shining car scene; the Godzilla ship
     chase opens the same window with its own Drive
     relay clip. Rights-ambiguous film material lives
     only in the private Drive relay, never in the
     public repository (the fetch path is traceable
     from the code, so it is not fully private). */
  var vpClip = "damplow-video-godzilla-ship-chase.json";
  var vpClipTitle = "ゴジラ-1.0 — 船を追う場面";
  function vpSetClip(name, title) {
    if (vpClip === name) { vpClipTitle = title || vpClipTitle; return; }
    vpStopSync();
    vpClip = name; vpClipTitle = title || name;
    vpLoaded = !!(vpCache[name] && vpCache[name].url);
    vpLoading = false; vpLoadPromise = null;
    if (vpVideo && vpVideo.src) {
      vpVideo.pause();
      vpVideo.removeAttribute("src");
      try { vpVideo.load(); } catch (e) {}
    }
  }
  function vpLoadClip(name) {
    var ent = vpCache[name] || (vpCache[name] = { url: null, promise: null });
    if (ent.url) return Promise.resolve(ent.url);
    if (ent.promise) return ent.promise;
    function fromB64(b64) {
      return fetch("data:video/mp4;base64," + b64)
        .then(function (r) { return r.blob(); })
        .then(function (b) {
          if (window.caches) {
            caches.open("damplow-clips-v1").then(function (c) {
              return c.put(name,
                new Response(b, { headers: { "Content-Type": "video/mp4" } }));
            }).catch(function () {});
          }
          return URL.createObjectURL(b);
        });
    }
    function uncached() {
      var cached = null;
      try { cached = localStorage.getItem("damplow.vpB64." + name); } catch (e) {}
      var got = cached ? Promise.resolve(cached)
        : (typeof relayCall === "function" && relayReady()
            ? relayCall("get", name).then(function (g) {
                var c = g.content || "", m = c.indexOf('"b64"');
                var q1 = m >= 0 ? c.indexOf('"', c.indexOf(":", m) + 1) : -1;
                var q2 = q1 >= 0 ? c.indexOf('"', q1 + 1) : -1;
                var b64 = (q1 >= 0 && q2 > q1) ? c.slice(q1 + 1, q2) : null;
                if (!b64) throw new Error("empty");
                setTimeout(function () {
                  try { localStorage.setItem("damplow.vpB64." + name, b64); } catch (e) {}
                }, 800);
                return b64;
              })
            : Promise.reject(new Error("relay")));
      return got.then(fromB64);
    }
    var p = (window.caches
      ? caches.open("damplow-clips-v1").then(function (c) {
          return c.match(name);
        }).then(function (r) {
          if (!r) throw new Error("nocache");
          return r.blob();
        }).then(function (b) { return URL.createObjectURL(b); })
          .catch(function () { return uncached(); })
      : uncached());
    ent.promise = p.then(function (url) {
      ent.url = url; ent.promise = null;
      if (name === vpClip) vpLoaded = true;
      return url;
    }).catch(function (e) {
      ent.promise = null;
      throw e;
    });
    return ent.promise;
  }
  function vpLoad() {
    if (vpLoaded && vpVideo.src) return Promise.resolve();
    vpLoading = true;
    var name = vpClip;
    vpLoadPromise = vpLoadClip(name).then(function (url) {
      /* an event clip may have taken over while this
         one was loading: never overwrite its src */
      if (name !== vpClip) return;
      if (!vpVideo.src || vpVideo.src !== url) vpVideo.src = url;
      vpLoaded = true; vpLoading = false;
    }).catch(function (e) {
      vpLoading = false;
      if (vpTime) vpTime.textContent = "ERROR";
      throw e;
    });
    return vpLoadPromise;
  }
  /* v5.55 (Shoma 2026-12-15 07:43): sound from the first
     moment, and no "tap for sound" note. Root cause of the
     old fallback: play() was called only after the async
     clip load resolved, by which time iOS no longer counted
     the opening tap as user activation and refused unmuted
     playback. Fix: call play()
     synchronously inside the tap handler. If the clip is
     somehow not ready yet, load then play; if iOS still
     refuses unmuted, play muted and unmute on the next tap
     anywhere -- silently, with no note shown. */
  var vpUnmuteArmed = false;
  function vpArmUnmute() {
    if (vpUnmuteArmed) return;
    vpUnmuteArmed = true;
    document.addEventListener("pointerdown", function () {
      vpUnmuteArmed = false;
      if (vpCanPlay() && vpMode !== "idle" && vpVideo && vp &&
          vp.style.display !== "none") {
        vpVideo.muted = false; vpVideo.volume = 1;
        var pr = vpVideo.play(); if (pr && pr.catch) pr.catch(function () {});
      }
    }, { once: true, capture: true });
  }
  function vpIsOpen() { return !!vp && vp.style.display !== "none"; }
  function vpStartSync(gen) {
    if (!vpSync || vpSync.gen !== gen || !vpSync.getTime) return;
    if (vpSync.timer) clearInterval(vpSync.timer);
    vpSync.lastSeek = 0; vpSync.lastT = -1; vpSync.stallN = 0;
    vpSync.timer = setInterval(function () {
      if (!vpCanPlay() || !vpSync || vpSync.gen !== gen ||
          !vpIsOpen() || !vpVideo || vpVideo.ended) return;
      var want = null;
      try { want = vpSync.getTime(); } catch (e) {}
      if (want == null || !isFinite(want)) return;
      if (vpVideo.duration && want > vpVideo.duration - 0.05)
        want = vpVideo.duration - 0.05;
      /* v6.75 (Shoma 08:34): the beam film froze. Two
         causes: this loop returned forever once the
         element paused (iOS pauses on seek stalls), and
         hard-seeking every 200ms whenever drift passed
         0.4s kept restarting decode so it never played.
         Now: a paused element is restarted, hard seeks
         are throttled, and a stalled clock is kicked. */
      if (vpVideo.paused) {
        /* v7.98: restarting a paused film at a stale
           position then jump-cutting it onto the model
           read as desync. Seek while paused first; the
           next tick restarts it on the model's clock. */
        var pdiff = want - vpVideo.currentTime;
        if (Math.abs(pdiff) > 0.25 &&
            Date.now() - vpSync.lastSeek > 1200) {
          vpSync.lastSeek = Date.now();
          try { vpVideo.currentTime = Math.max(0, want); }
          catch (e) {}
          return;
        }
        vpTryPlay(gen);
        return;
      }
      if (Math.abs(vpVideo.currentTime - vpSync.lastT) < 0.01)
        vpSync.stallN++; else vpSync.stallN = 0;
      vpSync.lastT = vpVideo.currentTime;
      var diff = want - vpVideo.currentTime;
      var nowMs = Date.now();
      /* v6.81: hard seeks stall iOS decode and the
         film froze midway. The model clock is wall
         time now, so drift stays small: correct by
         rate, seek only on a real jump. */
      /* v7.12: the model now waits on the film, so a
         large diff means the film resumed behind a
         held phase -- seek it back onto the phase
         promptly instead of rate-crawling for seconds
         (the visible drift Shoma named). */
      if ((Math.abs(diff) > 0.45 ||
           (vpSync.stallN >= 10 && Math.abs(diff) > 0.35)) &&
          nowMs - vpSync.lastSeek > 1500) {
        vpSync.lastSeek = nowMs; vpSync.stallN = 0;
        try { vpVideo.currentTime = Math.max(0, want); } catch (e) {}
        try { vpVideo.playbackRate = 1; } catch (e) {}
      } else if (Math.abs(diff) > 0.10) {
        var rate = Math.round((1 + diff * 0.8) / 0.05) * 0.05;
        rate = Math.max(0.75, Math.min(1.35, rate));
        if (Math.abs(vpVideo.playbackRate - rate) > 0.03) {
          try { vpVideo.playbackRate = rate; } catch (e) {}
        }
      } else if (vpVideo.playbackRate !== 1) {
        try { vpVideo.playbackRate = 1; } catch (e) {}
      }
    }, 200);
  }
  function vpTryPlay(gen) {
    if (!vpCanPlay() || !vpVideo || !vpVideo.src ||
        vpPlayPending) return;
    var nowMs = Date.now();
    if (nowMs - vpPlayAttemptAt < 1500) return;
    vpPlayAttemptAt = nowMs; vpPlayPending = true;
    var pr = null;
    try { pr = vpVideo.play(); } catch (e) {}
    function done() { vpPlayPending = false; }
    if (pr && pr.then) pr.then(done).catch(function () {
      done();
      if (!vpVideo || vpVideo.ended) return;
      if (!vpVideo.muted) {
        vpVideo.muted = true;
        if (vpMode !== "idle") vpArmUnmute();
        vpPlayAttemptAt = 0;
        vpTryPlay(gen);
      }
    });
    else done();
  }
  function vpWatchStart() {
    if (vpWatchTimer) return;
    vpWatchT = -1; vpWatchAt = Date.now(); vpWatchStage = 0;
    vpWatchTimer = setInterval(function () {
      if (vpSeekWait) return; /* v7.98: do not play/nudge
         a film whose event seek has not landed yet */
      if (!vpCanPlay() || !vpCity || !vpVideo || !vpVideo.src ||
          vpMode === "manual" || vpVideo.ended ||
          (vpMode === "idle" && vpIdleKind === "yt")) return;
      var t = vpVideo.currentTime || 0, nowMs = Date.now();
      if (Math.abs(t - vpWatchT) > 0.05) {
        vpWatchT = t; vpWatchAt = nowMs; vpWatchStage = 0;
        return;
      }
      if (vpVideo.paused) { vpTryPlay(vpPlayGen); return; }
      var still = nowMs - vpWatchAt;
      if (still > 2200 && vpWatchStage === 0) {
        vpWatchStage = 1;
        try { vpVideo.playbackRate = 1; } catch (e) {}
        try {
          vpVideo.currentTime = Math.min(
            (vpVideo.duration || t + 1) - 0.05, t + 0.04);
        } catch (e) {}
        vpPlayAttemptAt = 0; vpTryPlay(vpPlayGen);
      } else if (still > 5000 && vpMode === "idle" &&
                 vpIdleKind === "hls") {
        /* a dead live stream hands to the next source */
        vpWatchStage = 2; vpWatchAt = nowMs;
        vpIdleNext();
      } else if (still > 5000 && vpWatchStage === 1) {
        /* reload the same blob at the same time: a wedged
           decode does not recover by asking again */
        vpWatchStage = 2; vpWatchAt = nowMs;
        var src = vpVideo.src, muted = vpVideo.muted;
        vpVideo.removeAttribute("src");
        try { vpVideo.load(); } catch (e) {}
        vpVideo.src = src; vpVideo.muted = muted;
        var seekBack = function () {
          vpVideo.removeEventListener("loadedmetadata", seekBack);
          try { vpVideo.currentTime = t; } catch (e) {}
          vpPlayAttemptAt = 0; vpTryPlay(vpPlayGen);
        };
        vpVideo.addEventListener("loadedmetadata", seekBack);
      }
    }, 700);
  }
  function vpWatchStop() {
    if (vpWatchTimer) { clearInterval(vpWatchTimer); vpWatchTimer = null; }
  }
  function vpPlayNow(gen) {
    if (!vpCanPlay()) { vpResumeOnShow = true; return; }
    if (!vpIsOpen() || (gen != null && gen !== vpPlayGen)) return;
    /* start on the model's clock, not at zero: if the
       load lagged, the film jumps to where the model
       already is instead of trailing behind it.
       v7.12: the seek must LAND before play() -- the
       old code played immediately, so the film ran
       from its stale position (previous scene's end)
       while the model clock started at onPlaying,
       and the two never agreed again. */
    if (vpSync && vpSync.gen === gen && vpSync.getTime) {
      var want = null;
      try { want = vpSync.getTime(); } catch (e) {}
      if (want != null && isFinite(want) &&
          Math.abs(want - vpVideo.currentTime) > 0.12) {
        /* v7.98 (Shoma 16:37: film no longer syncs):
           the old 900ms give-up re-entered here and
           re-seeked, restarting iOS decode and pushing
           the landing further out, while the watchdog
           could play the film from its stale position
           mid-seek. Now: pause, seek once, wait for the
           landing, verify it, re-seek only if it landed
           far, and only then play and release the model.
           A seek wedged over ~3.6s still falls through
           so the act never wedges. */
        var attempts = 0, waited = 0, doneSeek = false;
        vpSeekWait = true;
        try { vpVideo.pause(); } catch (e) {}
        var finish = function () {
          if (doneSeek) return; doneSeek = true;
          vpSeekWait = false;
          vpVideo.removeEventListener("seeked", onSeeked);
          if (vpCity || vpIsOpen()) vpPlayNow(gen);
        };
        var onSeeked = function () {
          var w2 = null;
          try { w2 = vpSync.getTime(); } catch (e) {}
          if (w2 != null && isFinite(w2) &&
              Math.abs(w2 - vpVideo.currentTime) > 0.35 &&
              attempts < 3) { seekOnce(w2); return; }
          finish();
        };
        var seekOnce = function (target) {
          attempts++;
          try { vpVideo.currentTime = Math.max(0, target); }
          catch (e) { finish(); }
        };
        vpVideo.addEventListener("seeked", onSeeked);
        var tick = function () {
          if (doneSeek) return;
          waited += 400;
          if (!vpVideo.seeking &&
              Math.abs(want - vpVideo.currentTime) <= 0.35) {
            finish(); return;
          }
          if (waited >= 3600) { finish(); return; }
          setTimeout(tick, 400);
        };
        setTimeout(tick, 400);
        seekOnce(want);
        return;
      }
    }
    vpVideo.muted = (vpMode === "idle");
    vpVideo.volume = 1;
    vpPlayAttemptAt = Date.now(); vpPlayPending = true;
    var pr = null;
    try { pr = vpVideo.play(); } catch (e) {}
    function started() {
      vpPlayPending = false;
      vpStartSync(gen);
      if (vpSync && vpSync.gen === gen && vpSync.onPlaying) {
        var cb = vpSync.onPlaying; vpSync.onPlaying = null; cb();
      }
    }
    if (pr && pr.then) pr.then(started).catch(function () {
      vpPlayPending = false;
      if (!vpIsOpen() || (gen != null && gen !== vpPlayGen)) return;
      vpVideo.muted = true;
      if (vpMode !== "idle") vpArmUnmute();
      vpPlayAttemptAt = Date.now(); vpPlayPending = true;
      var pr2 = null;
      try { pr2 = vpVideo.play(); } catch (e) {}
      if (pr2 && pr2.then) pr2.then(started).catch(function () {
        if (vpSync && vpSync.gen === gen && vpSync.onFail) {
          var cb2 = vpSync.onFail; vpSync.onFail = null; cb2();
        }
      });
      else started();
    });
    else started();
  }
  function vpPlayWithSound() {
    if (window.HVApplyAudioSession) window.HVApplyAudioSession();
    var gen = ++vpPlayGen;
    if (vpSync) vpSync.gen = gen;
    if (vpLoaded && vpVideo.src) { vpPlayNow(gen); return; }
    vpLoad().then(function () { vpPlayNow(gen); }).catch(function () {
      if (vpSync && vpSync.gen === gen && vpSync.onFail) {
        var cb = vpSync.onFail; vpSync.onFail = null; cb();
      }
    });
  }
  /* v5.88: no preload -- the clip loads on open, not
     behind the world at startup. */
  function buildVideoPlayer() {
    if (vp) return vp;
    vp = el("div", "hv-vp");
    vp.id = "hvVideoWin";
    vp.setAttribute("role", "dialog");
    vp.setAttribute("aria-label", "Video Player");
    vp.innerHTML =
      '<div class="hv-vp-titlebar">' +
        '<span class="hv-vp-x" aria-hidden="true">×</span>' +
        '<span class="hv-vp-title">Video Player</span>' +
        '<button type="button" class="hv-vp-tbtn" data-vp="min" aria-label="最小化">_</button>' +
        '<button type="button" class="hv-vp-tbtn" data-vp="max" aria-label="最大化">□</button>' +
        '<button type="button" class="hv-vp-tbtn" data-vp="close" aria-label="閉じる">×</button>' +
      '</div>' +
      '<div class="hv-vp-body">' +
        '<div class="hv-vp-main">' +
          '<video class="hv-vp-video" playsinline preload="auto"></video>' +
          '<div class="hv-vp-live" style="display:none" ' +
            'title="ライブ映像"></div>' +
          '<div class="hv-vp-side">' +
            '<button type="button" class="hv-vp-sbtn" data-vp="open" aria-label="開く" title="開く">' +
              '<img class="hv-vp-pixicon" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAkUlEQVR4nGNgGOqAEYn9nwg1ZFvw////BuwKGBsosoSJkAKoxf9JwKgOhJnz4oQDuY5EARIWB5DNZWBBlhQ330+R4S9POmKIsTAgeQubAjLBfwaoL1gYGBgYXpxwYBA3d6CKyS9OwIOJgYGBiEimFIxaMGoB5QCekw9OXEAVAzUsFFD48LKIKqZjmjsKRgEVAACE/yY6ywZ92gAAAABJRU5ErkJggg==" alt=""></button>' +
            '<button type="button" class="hv-vp-sbtn" data-vp="info" aria-label="情報" title="情報">' +
              '<img class="hv-vp-pixicon" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAhUlEQVR4nO2TyxGAIAxEdx0LgVKsBEvRUuzEUugkHvGSEBw/4wzvGrIPAgAPQ6MmN2SoRRHx5ZM0JaPVnHM2w0MI1Q2YAgCIMao1zymH6gpnkIZ5B9PqC9kXqndgCsjNZ8CsClwjKtYEkdTS0ia4QvUVnfGPrPD/EXVBlc9eEan//k7nZQ7Q6SRC3lMlJgAAAABJRU5ErkJggg==" alt=""></button>' +
            '<button type="button" class="hv-vp-sbtn" data-vp="mute" aria-label="音" title="音">' +
              '<img class="hv-vp-pixicon" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAkElEQVR4nO1UQQ7AIAjDZQ/re/cKH+JftsO2ZCIKzHkwWRNOhBahQvTjhwP7FV3FNYIq8WIk1/KhllxblQAK8hijmZwLeOenkhOxEQEgAE4dh8AIzC+QuYg55HMByREtZwUyOEm1mSDCa5oilh1oTdwvObHlDVmXHB4h55N8q/pdlDLSooH3Asl2Wub/aMNxAGAqIB+uiQVhAAAAAElFTkSuQmCC" alt=""></button>' +
            '<button type="button" class="hv-vp-sbtn" data-vp="full" aria-label="全画面" title="全画面">' +
              '<img class="hv-vp-pixicon" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAO0lEQVR4nGNgoDFgRGL/J0INMiBKPROpLqIE/GfA7Sqy9dHcB3QNolEwCkbBcACjhR1WMLxqtFGAFQAAc30MB/a36VUAAAAASUVORK5CYII=" alt=""></button>' +
          '</div>' +
        '</div>' +
        '<div class="hv-vp-seekrow">' +
          '<input class="hv-vp-seek" type="range" min="0" max="1000" value="0" aria-label="シーク">' +
          '<span class="hv-vp-time">00:00:00 / 00:00:00</span>' +
        '</div>' +
        '<div class="hv-vp-btns">' +
          '<button type="button" class="hv-vp-btn" data-vp="stop" aria-label="停止">■</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="back" aria-label="10秒戻る">◀◀</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="play" aria-label="再生">▶</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="pause" aria-label="一時停止">❚❚</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="fwd" aria-label="10秒進む">▶▶</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="prev" aria-label="頭へ">|◀</button>' +
          '<button type="button" class="hv-vp-btn" data-vp="next" aria-label="終わりへ">▶|</button>' +
        '</div>' +
        '<div class="hv-vp-note" style="display:none"></div>' +
      '</div>' +
      '<div class="hv-vp-list" style="display:none" ' +
        'role="listbox" aria-label="映像リスト"></div>';
    vp.style.display = "none";
    document.body.appendChild(vp);
    vpVideo = vp.querySelector(".hv-vp-video");
    vpLive = vp.querySelector(".hv-vp-live");
    vpSeek = vp.querySelector(".hv-vp-seek");
    vpTime = vp.querySelector(".hv-vp-time");
    var note = vp.querySelector(".hv-vp-note");
    vpListEl = vp.querySelector(".hv-vp-list");
    function syncTime() {
      var d = vpVideo.duration || 0, t = vpVideo.currentTime || 0;
      vpTime.textContent = fmtT(t) + " / " + fmtT(d);
      if (d > 0 && !vpScrubbing)
        vpSeek.value = String(Math.round(t / d * 1000));
    }
    vpVideo.addEventListener("timeupdate", syncTime);
    vpVideo.addEventListener("loadedmetadata", syncTime);
    vpVideo.addEventListener("canplay", function () {
      if (vpCanPlay() && vpCity && vpMode !== "manual" &&
          vpVideo.paused &&
          !vpVideo.ended) vpTryPlay(vpPlayGen);
    });
    vpVideo.addEventListener("play", function () {
      vpDuck(!vpVideo.muted);
    });
    vpVideo.addEventListener("pause", function () { vpDuck(false); });
    vpVideo.addEventListener("error", function () {
      vpDuck(false);
      if (!vpCanPlay() || !vpCity || vpMode !== "idle") return;
      var src = VP_IDLE_SOURCES[vpIdleIndex];
      if (src && src.kind === "hls") {
        if (vpVideo.src.indexOf(src.url) < 0) return;
        vpIdleBad[vpIdleIndex] = true;
      }
      vpIdleNext();
    }, true);
    vpVideo.addEventListener("ended", function () {
      vpDuck(false); syncTime();
      /* v6.91: a finished scene hands over to the next
         random one; a finished event clip does too.
         Never off-screen: that hand-over was the
         background loop. On return, idle restarts. */
      if (!vpCanPlay()) { vpResumeOnShow = true; return; }
      /* v7.98: an event clip that ends while its scene
         is still running (long chase past the 50s clip)
         restarts on the scene clock instead of cutting
         to the news caster mid-scene. */
      if (vpCity && vpMode === "event" && vpSync &&
          vpSync.getTime && vpVideo.duration) {
        var want = null;
        try { want = vpSync.getTime(); } catch (e) {}
        if (want != null && isFinite(want) &&
            (want < vpVideo.duration - 0.1 ||
             vpClip.indexOf("ship-chase") >= 0)) {
          try {
            vpVideo.currentTime =
              Math.max(0, want % vpVideo.duration);
          } catch (e) {}
          vpPlayAttemptAt = 0; vpTryPlay(vpPlayGen);
          return;
        }
      }
      if (vpCity && vpMode === "idle" && vpUserPick) vpPlayIdle();
      else if (vpCity && vpMode === "idle") vpIdleNext();
      else if (vpCity && vpMode !== "manual") vpPlayIdle();
    });
    vpSeek.addEventListener("pointerdown", function () { vpScrubbing = true; });
    vpSeek.addEventListener("input", function () {
      vpScrubbing = true;
      var d = vpVideo.duration || 0;
      if (d > 0) vpVideo.currentTime = d * (+vpSeek.value) / 1000;
    });
    /* lowpoly fix: focus left on the range after seeking made
       syncTime skip the thumb forever. End scrubbing and blur
       so the thumb follows playback again. */
    function vpSeekDone() {
      vpScrubbing = false;
      if (document.activeElement === vpSeek) vpSeek.blur();
      syncTime();
    }
    vpSeek.addEventListener("change", vpSeekDone);
    vpSeek.addEventListener("pointerup", vpSeekDone);
    vpSeek.addEventListener("pointercancel", vpSeekDone);
    /* v7.150 (Shoma 2026-12-17 22:14: the press list was
       "not applied"): only the picture overlay counted as
       a press, and a single press waited 300ms before
       listing, so tapping the title bar / frame did
       nothing and a quick second tap turned the wait
       into a double click -- the list never appeared.
       Now the whole player counts (title bar in the
       city, frame, body, picture; buttons, seek and
       list rows keep their own actions), one press
       toggles the list at once, and a second press
       inside 350ms is the double click that plays.
       Manual timing because iOS double-tap does not
       reliably deliver dblclick. A row press only
       selects. */
    var vpRowTimer = null, vpRowIdx = -1;
    /* v7.203 (Shoma 2026-12-18 04:36: selection still
       does not work on the iPhone). The press path was
       click-only, but the global title-bar drag handler
       (app-core) preventDefaults pointerdown in the
       capture phase, which suppresses the click on the
       title bar, and iOS does not reliably deliver
       click after the list re-renders under the finger.
       Presses are now taken on pointerup (movement
       under 14px), with click kept as a fallback and
       the duplicate click right after pointerup
       deduped by signature. Double-press windows are
       wider (player 500ms, row 600ms) for real thumbs.
       v7.215 (Shoma 2026-12-18 04:59: pressing still
       showed no list, only the ship chase): the click
       twin dedupe window was 120ms, but iOS can deliver
       the click well after pointerup; that late click
       then counted as the second press inside 500ms,
       so one tap opened the list and instantly closed
       it again into "play". The twin is now tracked by
       state, not by a clock: a press handled on
       pointerup arms vpClickTwin, the next click is
       swallowed whenever it arrives, and the next
       pointerdown disarms it. Shoma 06:16: no visible
       list button in the title bar; the press he meant
       is the Video Player button in the left toolbar
       (one press lists, double click plays).
       v7.240 (Shoma 06:16): the playing picture itself
       carries no tap function at all -- no press overlay
       and no whole-player press. Only list rows (select /
       double-press play) and the window buttons act here;
       selection/play timing lives on the left button. */
    var vpDownPos = null, vpClickTwin = false,
        vpClickTwinTimer = null;
    function vpPressSig(target) {
      if (!target || !target.closest) return "";
      var pick = target.closest("[data-vp-pick]");
      if (pick) return "pick:" + pick.getAttribute("data-vp-pick");
      return ""; /* picture/window: no tap function */
    }
    function vpHandlePress(target) {
      var sig = vpPressSig(target);
      if (!sig) return false;
      if (sig.indexOf("pick:") === 0) {
        var idx = +sig.slice(5);
        if (vpRowTimer && vpRowIdx === idx) {
          clearTimeout(vpRowTimer); vpRowTimer = null;
          vpPickSource(idx);
        } else {
          vpListSel = idx; vpRenderList();
          vpRowIdx = idx;
          if (vpRowTimer) clearTimeout(vpRowTimer);
          vpRowTimer = setTimeout(function () {
            vpRowTimer = null;
          }, 600);
        }
        return true;
      }
      return false;
    }
    vp.addEventListener("pointerdown", function (e) {
      if (e.isPrimary === false) return;
      vpClickTwin = false; /* a real new press */
      if (vpClickTwinTimer) {
        clearTimeout(vpClickTwinTimer); vpClickTwinTimer = null;
      }
      vpDownPos = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    vp.addEventListener("pointerup", function (e) {
      if (!vpDownPos || e.pointerId !== vpDownPos.id) return;
      var moved = Math.hypot(e.clientX - vpDownPos.x,
        e.clientY - vpDownPos.y);
      vpDownPos = null;
      if (moved < 28 && vpHandlePress(e.target)) {
        /* the click that follows is this same press,
           whenever iOS delivers it */
        vpClickTwin = true;
        if (vpClickTwinTimer) clearTimeout(vpClickTwinTimer);
        vpClickTwinTimer = setTimeout(function () {
          vpClickTwin = false; vpClickTwinTimer = null;
        }, 1200);
      }
    });
    vp.addEventListener("pointercancel", function () {
      vpDownPos = null;
    });
    vp.addEventListener("click", function (e) {
      if (vpClickTwin) {
        vpClickTwin = false;
        if (vpClickTwinTimer) {
          clearTimeout(vpClickTwinTimer); vpClickTwinTimer = null;
        }
        return; /* twin of the pointerup press */
      }
      if (vpHandlePress(e.target)) return;
      var b = e.target.closest ? e.target.closest("[data-vp]") : null;
      if (!b) return;
      var act = b.getAttribute("data-vp");
      if (act === "close") closeVideoPlayer();
      else if (act === "min") {
        var body = vp.querySelector(".hv-vp-body");
        body.style.display = body.style.display === "none" ? "" : "none";
      } else if (act === "max") vp.classList.toggle("hv-vp-wide");
      else if (act === "play") { vpPlayWithSound(); }
      else if (act === "pause") vpVideo.pause();
      else if (act === "stop") { vpVideo.pause(); try { vpVideo.currentTime = 0; } catch (err) {} syncTime(); }
      else if (act === "back") vpVideo.currentTime = Math.max(0, vpVideo.currentTime - 10);
      else if (act === "fwd") vpVideo.currentTime = Math.min(vpVideo.duration || 0, vpVideo.currentTime + 10);
      else if (act === "prev") vpVideo.currentTime = 0;
      else if (act === "next") vpVideo.currentTime = Math.max(0, (vpVideo.duration || 0) - 0.1);
      else if (act === "mute") {
        vpVideo.muted = !vpVideo.muted;
        b.classList.toggle("on", vpVideo.muted);
        vpDuck(!vpVideo.muted && !vpVideo.paused);
      } else if (act === "full") {
        if (vpVideo.requestFullscreen) vpVideo.requestFullscreen().catch(function () {});
        else if (vpVideo.webkitEnterFullscreen) vpVideo.webkitEnterFullscreen();
      } else if (act === "open") { vpPlayWithSound(); }
      else if (act === "info") {
        note.style.display = note.style.display === "none" ? "" : "none";
        note.textContent = vpClipTitle;
      }
    });
    document.addEventListener("pointerdown", function (e) {
      if (vpListEl && vpListEl.style.display !== "none" &&
          !(e.target.closest && e.target.closest(".hv-vp")))
        vpToggleList(false);
    });
    /* drag by the title bar */
    var bar = vp.querySelector(".hv-vp-titlebar");
    var drag = null;
    bar.addEventListener("pointerdown", function (e) {
      if (vpCity) return; /* permanent anchor in the city */
      if (e.target.closest && e.target.closest("button")) return;
      var r = vp.getBoundingClientRect();
      drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top };
      vp.style.left = r.left + "px"; vp.style.top = r.top + "px";
      vp.style.transform = "none";
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
    });
    bar.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      vp.style.left = Math.max(0, Math.min(innerWidth - 60, e.clientX - drag.dx)) + "px";
      vp.style.top = Math.max(0, Math.min(innerHeight - 40, e.clientY - drag.dy)) + "px";
    });
    function endDrag(e) { if (drag && e.pointerId === drag.id) drag = null; }
    bar.addEventListener("pointerup", endDrag);
    bar.addEventListener("pointercancel", endDrag);
    return vp;
  }
  function vpRenderList() {
    if (!vpListEl) return;
    var rows = vpListRows(VP_IDLE_SOURCES, vpIdleIndex,
      vpEmergency, vpCity, vpListSel);
    vpListEl.innerHTML =
      '<div class="hv-vp-list-head">映像リスト' +
      (vpEmergency ? "（臨時ニュース中）" : "") + "</div>" +
      rows.map(function (r) {
        return '<button type="button" class="hv-vp-list-row' +
          (r.current ? " on" : "") +
          (r.selected ? " sel" : "") +
          '" data-vp-pick="' + r.index +
          '"' + (r.disabled ? " disabled" : "") + ">" +
          '<span class="hv-vp-list-kind">' + r.kindLabel +
          '</span><span class="hv-vp-list-title">' + r.title +
          "</span>" + (r.current ? '<span>▶</span>' : "") +
          "</button>";
      }).join("");
  }
  function vpToggleList(force) {
    if (!vpListEl) return;
    var show = force != null ? force :
      vpListEl.style.display === "none";
    if (show) { vpListSel = vpIdleIndex; vpRenderList(); }
    vpListEl.style.display = show ? "" : "none";
  }
  function vpPickSource(i) {
    var src = VP_IDLE_SOURCES[i];
    if (!src) return;
    vpToggleList(false);
    vpUserPick = true;
    /* v7.215: picking away from a playing event clip
       sticks; picking that clip itself hands the
       event back its picture. */
    if (vpMode === "event" && vpClip &&
        !(src.kind === "clip" && src.name === vpClip))
      vpPickOverEvent = vpClip;
    else if (src.kind === "clip" && src.name === vpPickOverEvent)
      vpPickOverEvent = null;
    delete vpIdleBad[i];
    vpIdleIndex = i;
    if (vpCity) { vpPlayIdle(); return; }
    if (src.kind === "clip") {
      vpMode = "manual";
      vpStopLive();
      vpSetClip(src.name, src.title);
      vpPlayWithSound();
    }
  }
  function vpAnchorCity() {
    var city = document.getElementById("simCity");
    var info = city ? city.querySelector(".sc-infostrip") : null;
    if (!info || !city.classList.contains("open")) return false;
    var r = info.getBoundingClientRect();
    if (r.width <= 80) return false;
    /* v6.93 (Shoma 10:26: "the video player sticks out
       of its frame a bit"): width was fixed and height
       never measured, so the bottom border hung below
       the info/status rows into the map. Measure the
       rows, derive the widest player whose total
       height fits inside them (2px inset), and keep
       the reserved --vpw in step with the real width. */
    var status = city.querySelector(".sc-status");
    var sr = status ? status.getBoundingClientRect() : null;
    var availH = (sr && sr.bottom > r.top)
      ? sr.bottom - r.top - 4 : 104;
    var chromeH = 22, insetW = 8;
    if (vp.offsetHeight && vpVideo && vpVideo.offsetHeight) {
      chromeH = vp.offsetHeight - vpVideo.offsetHeight;
      insetW = vp.offsetWidth - vpVideo.offsetWidth;
    }
    var maxWbyH = Math.max(84,
      (availH - chromeH) * 16 / 9 + insetW);
    var vw2 = Math.floor(Math.min(
      innerWidth * 0.39, 150, maxWbyH));
    vp.style.width = vw2 + "px";
    city.style.setProperty("--vpw", vw2 + "px");
    /* v7.203: the global title-bar drag writes left/top
       with !important; a plain assignment here lost to
       it and the player stayed wherever a stray drag
       left it. Anchor with the same priority. */
    vp.style.setProperty("left",
      Math.round(r.right - vw2 - 6) + "px", "important");
    vp.style.setProperty("top",
      Math.round(r.top + 2) + "px", "important");
    vp.style.setProperty("right", "auto", "important");
    vp.style.setProperty("transform", "none", "important");
    return true;
  }
  function vpClearCitySize() {
    if (vp) { vp.style.width = "";
      vp.style.removeProperty("left");
      vp.style.removeProperty("top");
      vp.style.removeProperty("right");
      vp.style.removeProperty("transform"); }
    var city = document.getElementById("simCity");
    if (city) city.style.removeProperty("--vpw");
  }
  function vpIdleNext() {
    if (!vpCanPlay()) { vpResumeOnShow = true; return; }
    if (vpEmergency)
      vpIdleIndex = vpIdleIndex === 0 ? 1 : 0;
    else
      vpIdleIndex = (vpIdleIndex + 1) % VP_IDLE_SOURCES.length;
    vpPlayIdle();
  }
  function vpPlayIdle() {
    if (!vpCity) return;
    if (!vpCanPlay()) { vpResumeOnShow = true; return; }
    buildVideoPlayer();
    vpMode = "idle";
    vpStopSync();
    vpDuck(false); /* idle never ducks / holds session */
    if (vpIdleTimer) { clearTimeout(vpIdleTimer); vpIdleTimer = null; }
    vpIdleIndex = vpIdleResolve(vpIdleIndex);
    var idx = vpIdleIndex;
    var src = VP_IDLE_SOURCES[idx];
    vpIdleKind = src.kind;
    vpClipTitle = vpEmergency ? vpEmergencyTitle : src.title;
    var _t = vp.querySelector(".hv-vp-title");
    if (_t) _t.textContent =
      vpEmergency ? vpEmergencyTitle : "Video Player";
    vp.classList.add("hv-vp-city");
    vp.style.display = "";
    vpAnchorCity();
    var gen = ++vpPlayGen;
    /* rotate live sources so caster and live camera
       both appear; clips rotate on ended */
    if (src.kind !== "clip" && !vpUserPick)
      vpIdleTimer = setTimeout(function () {
        if (vpCity && vpMode === "idle" && gen === vpPlayGen)
          vpIdleNext();
      }, 50000);
    if (src.kind === "yt") {
      vpVideo.pause(); vpDuck(false);
      vpVideo.style.display = "none";
      vpStopLive(); vpIdleKind = "yt";
      if (vpLive) {
        vpLive.style.display = "";
        /* hidden until actually playing: an ended or
           embed-blocked stream must never show its
           "cannot play" screen (v7.03) */
        vpLive.style.visibility = "hidden";
      }
      vpAnchorCity();
      var playing = false;
      vpIdleWatchTimer = setTimeout(function () {
        vpIdleWatchTimer = null;
        if (!playing) vpIdleFail(gen, idx);
      }, 12000);
      vpLoadYtApi().then(function () {
        if (!vpCity || vpMode !== "idle" || gen !== vpPlayGen ||
            !vpLive) return;
        var host = document.createElement("div");
        vpLive.appendChild(host);
        vpYtPlayer = new YT.Player(host, {
          videoId: src.videoId,
          playerVars: { autoplay: 1, mute: 1, playsinline: 1,
            controls: 0, rel: 0, modestbranding: 1 },
          events: {
            onReady: function (e) {
              try {
                e.target.mute();
                if (vpCanPlay()) e.target.playVideo();
                else vpResumeOnShow = true;
              } catch (err) {}
            },
            onStateChange: function (e) {
              if (e.data === 1 && !vpCanPlay()) {
                /* started off-screen: stop it at once */
                vpResumeOnShow = true;
                try { e.target.pauseVideo(); } catch (err) {}
                return;
              }
              if (e.data === 1) { /* PLAYING */
                playing = true;
                if (vpIdleWatchTimer) {
                  clearTimeout(vpIdleWatchTimer);
                  vpIdleWatchTimer = null;
                }
                if (gen === vpPlayGen && vpLive)
                  vpLive.style.visibility = "";
              }
            },
            onError: function () { vpIdleFail(gen, idx); }
          }
        });
      }).catch(function () { vpIdleFail(gen, idx); });
      return;
    }
    vpStopLive(); vpIdleKind = src.kind;
    if (src.kind === "hls") {
      vpClip = "live:" + src.url; vpLoaded = true;
      vpLoading = false;
      vpVideo.muted = true;
      if (vpVideo.src !== src.url) {
        vpVideo.src = src.url;
        try { vpVideo.load(); } catch (e) {}
      }
      vpPlayAttemptAt = 0;
      vpTryPlay(gen);
      /* if the stream never starts, hand over */
      setTimeout(function () {
        if (vpCity && vpMode === "idle" && gen === vpPlayGen &&
            vpIdleKind === "hls" &&
            (vpVideo.paused || vpVideo.readyState < 2))
          vpIdleFail(gen, idx);
      }, 9000);
      return;
    }
    /* fallback: Godzilla film scene, muted */
    vpIdleLast = src.name;
    vpSetClip(src.name, src.title);
    vpAnchorCity();
    var play = function () {
      if (!vpCity || vpMode !== "idle" || gen !== vpPlayGen) return;
      vpIdleFails = 0;
      vpPlayNow(gen);
    };
    if (vpLoaded && vpVideo.src) play();
    else vpLoad().then(play).catch(function () {
      if (!vpCity || vpMode !== "idle" || gen !== vpPlayGen) return;
      vpIdleFails++;
      vpIdleTimer = setTimeout(vpIdleNext,
        vpIdleFails >= VP_IDLE_SOURCES.length ? 30000 : 1200);
    });
  }
  function vpStartCity() {
    buildVideoPlayer();
    if (vpCity) { vpAnchorCity(); return; }
    vpCity = true;
    vp.classList.add("hv-vp-city");
    vp.classList.remove("hv-vp-wide");
    var body = vp.querySelector(".hv-vp-body");
    if (body) body.style.display = "";
    vp.style.display = "";
    vpAnchorCity();
    vpWatchStart();
    if (vpMode === "event") vpPlayWithSound();
    else vpPlayIdle();
  }
  function vpStopCity() {
    if (!vpCity) return;
    vpCity = false;
    vpToggleList(false);
    vpResumeOnShow = false;
    vpWatchStop();
    if (vpIdleTimer) { clearTimeout(vpIdleTimer); vpIdleTimer = null; }
    vpPlayGen++;
    if (vpSync && vpSync.timer) clearInterval(vpSync.timer);
    if (vpVideo) vpVideo.pause();
    vpDuck(false);
    vpStopLive();
    if (vp) {
      vp.style.display = "none";
      vp.classList.remove("hv-vp-city");
    }
    vpClearCitySize();
    /* mode/sync survive a city exit so an event clip
       resumes on its clock if he comes straight back;
       closeClip/end still returns it to idle. */
  }
  function openVideoPlayer() {
    buildVideoPlayer();
    vp.style.display = "";
    /* v6.84 (Shoma 09:43 screenshot): embed the
       player at the top right, over the info strip,
       at the size he dragged it to there -- top edge
       on the info strip, right edge 6px in, width
       min(39vw,150px) from ui.css so its height fills
       the info/status rows above the map. v6.91: in
       the city it is permanent there; outside the
       city (home world) it keeps the CSS corner. */
    if (!vpAnchorCity()) vpClearCitySize();
    /* v5.86 exclusive (Shoma 13:29): video up = world
       stopped. BGM is already ducked by vpDuck. */
    if (window.HVWorld && HVWorld.setActive) HVWorld.setActive(false);
    vpPlayWithSound();
  }
  function closeVideoPlayer() {
    if (vpCity) return; /* permanent while the city is up */
    if (!vp) return;
    vpToggleList(false);
    vpResumeOnShow = false;
    vpMode = "manual";
    vpWatchStop();
    vpPlayGen++; vpScrubbing = false;
    var _syncFail = vpSync && vpSync.onFail;
    vpStopSync();
    if (_syncFail) _syncFail();
    /* Leftover check: no sound, no timer survives closing. */
    if (vpVideo) {
      vpVideo.pause();
      try { vpVideo.currentTime = 0; } catch (e) {}
    }
    vpDuck(false);
    vpStopLive();
    vp.style.display = "none";
    /* v6.74: the loaded clip stays in the per-clip cache
       so the next scene starts on the model's clock
       instead of after a reload. Only the element lets
       go of it. */
    if (vpVideo && vpVideo.src) {
      vpVideo.removeAttribute("src");
      try { vpVideo.load(); } catch (e) {}
      vpLoaded = !!(vpCache[vpClip] && vpCache[vpClip].url);
    }
    var home = document.getElementById("view-home");
    if (window.HVWorld && HVWorld.setActive)
      HVWorld.setActive(!!(home && home.classList.contains("active")) &&
        !window.__damplowCityOpen);
  }
  window.HVVideoPlayer = {
    open: openVideoPlayer, close: closeVideoPlayer,
    playClip: function (name, title, opts) {
      /* v7.215: he picked another source over this
         event clip; do not steal the picture back. */
      if (vpPickOverEvent === name) return;
      buildVideoPlayer();
      vpStopLive();
      vpMode = "event";
      if (vpIdleTimer) { clearTimeout(vpIdleTimer); vpIdleTimer = null; }
      vpSetClip(name, title);
      vpStopSync();
      if (opts && (opts.getTime || opts.onPlaying || opts.onFail))
        vpSync = { getTime: opts.getTime || null,
                   onPlaying: opts.onPlaying || null,
                   onFail: opts.onFail || null,
                   timer: null, gen: -1 };
      openVideoPlayer();
    },
    preloadClip: function (name) {
      /* fetch + decode ahead of the scene so playback can
         start on the model's clock (v6.74) */
      vpLoadClip(name).catch(function () {});
    },
    /* v6.82 (Shoma 09:30): when the beam ends, the
       film goes away with it. v6.91: the player itself
       is permanent in the city, so the event clip
       hands back to a random scene instead of closing.
       Only if that clip is the one showing. */
    closeClip: function (name) {
      if (vpPickOverEvent === name) vpPickOverEvent = null;
      if (!vp || vpClip !== name || vpMode !== "event") return;
      vpStopSync(); vpDuck(false);
      if (vpCity) vpPlayIdle();
      else closeVideoPlayer();
    },
    /* v6.94 (Shoma 10:37): post-landfall society
       uses the player too -- each beat (emergency
       broadcast, evacuation, traffic regulation,
       government announcement, JSDF deployment and
       attack, the news carrying it, citizens
       reacting) cuts the picture to the news caster
       or the live camera with the beat as the window
       title. Muted idle only: it never interrupts a
       beam / ship-chase event clip and never ducks
       the BGM or holds the audio session. */
    newsFlash: function (title, srcIndex) {
      if (!vpCity || vpMode === "event") return false;
      /* v7.203: society beats used to cut away from a
         channel he had just picked, so the selection
         looked broken. His pick stays until he picks
         another or the emergency state flips. */
      if (vpUserPick) return false;
      buildVideoPlayer();
      if (title) vpEmergencyTitle = title;
      vpIdleIndex = ((srcIndex == null ? 0 : srcIndex) %
        VP_IDLE_SOURCES.length + VP_IDLE_SOURCES.length) %
        VP_IDLE_SOURCES.length;
      vpPlayIdle();
      var t = vp.querySelector(".hv-vp-title");
      if (t && title) t.textContent = title;
      vpClipTitle = title || vpClipTitle;
      return true;
    },
    /* v7.12: all channels emergency news while he is
       here. Switching on cuts away from the live
       camera / film fallback at once; switching off
       restores the normal rotation title. */
    setEmergency: function (on) {
      on = !!on;
      if (on === vpEmergency) return;
      vpEmergency = on;
      if (on) vpUserPick = false;
      if (!vpCity || vpMode === "event" || !vp) return;
      if (on) {
        vpEmergencyTitle = "臨時ニュース";
        if (!VP_IDLE_SOURCES[vpIdleIndex] ||
            !VP_IDLE_SOURCES[vpIdleIndex].news) {
          vpIdleIndex = 0;
          vpPlayIdle();
          return;
        }
        var t = vp.querySelector(".hv-vp-title");
        if (t) t.textContent = vpEmergencyTitle;
        vpClipTitle = vpEmergencyTitle;
      } else {
        var t2 = vp.querySelector(".hv-vp-title");
        if (t2) t2.textContent = "Video Player";
      }
    },
    /* v7.12: the film's own clock, for the model to
       slave its phase to (beam sync). */
    eventTime: function (name) {
      if (vpMode !== "event" || vpClip !== name ||
          !vpVideo || !vpVideo.src) return null;
      return { t: vpVideo.currentTime || 0,
        muted: !!vpVideo.muted, paused: !!vpVideo.paused,
        seeking: !!vpVideo.seeking, ended: !!vpVideo.ended,
        /* v7.59: volume/readyState are part of audibility
           evidence; muted/paused alone let a silent film
           suppress the app's own charge/fin/fire clips. */
        volume: vpVideo.volume, readyState: vpVideo.readyState };
    },
    startCity: vpStartCity,
    stopCity: vpStopCity,
    clipReady: function (name) {
      return !!(vpCache[name] && vpCache[name].url);
    },
    /* v7.238/v7.240 (Shoma 06:16): the tap he meant is this
       left-toolbar Video Player button, not the player
       window and not a list button in its title bar.
       One press opens the player (a bit larger now)
       with the list up; a second press inside 500ms
       hides the list and plays. Closing stays on the
       window x. */
    toggle: function () {
      buildVideoPlayer();
      var now = Date.now();
      if (now - vpToolbarPressAt < 500) {
        vpToolbarPressAt = 0;
        vpToggleList(false);
        if (vpCity) { vpAnchorCity(); vpPickSource(vpListSel); return; }
        vpMode = "manual";
        if (vp.style.display === "none") openVideoPlayer();
        var sel = VP_IDLE_SOURCES[vpListSel];
        if (sel && sel.kind === "clip") vpPickSource(vpListSel);
        else vpPlayWithSound();
        return;
      }
      vpToolbarPressAt = now;
      if (vpCity) { vpAnchorCity(); vpToggleList(true); return; }
      vpMode = "manual";
      if (vp.style.display === "none") openVideoPlayer();
      vpToggleList(true);
    },
    isOpen: function () { return !!vp && vp.style.display !== "none"; }
  };

  /* ---------- map menu strip + info strip ---------- */
  function vpFundsJa(v) {
    v = Math.round(v || 0);
    if (v >= 1000000000000) {
      var cho = Math.floor(v / 1000000000000);
      var oku = Math.round((v - cho * 1000000000000) / 100000000);
      return cho + "兆" + (oku ? oku.toLocaleString("ja-JP") + "億" : "") + "円";
    }
    if (v >= 100000000)
      return Math.round(v / 100000000).toLocaleString("ja-JP") + "億円";
    return v.toLocaleString("ja-JP") + "円";
  }
  function updateInfoStrip() {
    var els = document.querySelectorAll(".sc-info-right");
    if (!els.length) return;
    var d = new Date();
    var funds = 0;
    try { funds = window.HVSimCity.getState().funds; } catch (e) {}
    /* v6.91 (Shoma 10:11): Japanese, like the rest.
       This is now the only date/funds display -- the
       duplicate on the status row below is gone.
       v7.181 (Shoma 2026-12-17 23:56): the house is not
       city scale -- no funds on the Damphouse strip,
       date only. City keeps date + funds. */
    var date = d.getFullYear() + "年" + (d.getMonth() + 1) + "月";
    els.forEach(function (s) {
      var house = !!(s.closest && s.closest("#hvWorldStrip"));
      s.textContent = date +
        (!house && funds ? "　資金 " + vpFundsJa(funds) : "");
    });
  }
  /* v5.79 (Shoma 12:26): Disasters opens a choice --
     Godzilla / King Ghidorah / King Kong / Ultraman */
  var disasterMenu = null;
  function closeDisasterMenu() {
    if (disasterMenu) { disasterMenu.remove(); disasterMenu = null; }
  }
  function showDisasterMenu(btn) {
    if (disasterMenu) { closeDisasterMenu(); return; }
    var menu = el("div", "sc-disaster-menu");
    [["godzilla", "ゴジラ"], ["ghidorah", "キングギドラ"],
     ["kong", "キングコング"], ["ultraman", "ウルトラマン"],
     ["loki", "ロキ襲来"]]
    .forEach(function (it) {
      var b = el("button", "sc-disaster-item", it[1]);
      b.type = "button";
      var evState = (window.HVSimCity && HVSimCity.eventState)
        ? HVSimCity.eventState() : null;
      var blocked = !!(evState && (
        evState.lokiActive ||
        (it[0] === "loki" &&
         (evState.godzillaActive || evState.otherKaijuActive)) ||
        (it[0] === "godzilla" && evState.godzillaActive)));
      if (blocked) {
        b.disabled = true;
        b.setAttribute("aria-disabled", "true");
        b.title = "別のイベントの間は始められない";
      }
      b.addEventListener("click", function () {
        closeDisasterMenu();
        if (window.HVSimCity && HVSimCity.summonKaiju) {
          HVSimCity.summonKaiju(it[0]);
          msg(it[0] === "ultraman" ? "空から何か降りてくる"
              : it[0] === "loki" ? "スタークタワーの上が光り始めた"
              : it[0] === "godzilla" ? "遠くの海で、何かが起き始めている"
                                   : "遠くで何か聞こえる");
        }
      });
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    disasterMenu = menu;
    if (btn && btn.getBoundingClientRect) {
      var r = btn.getBoundingClientRect();
      menu.style.left = Math.max(4, Math.min(r.left,
        window.innerWidth - 190)) + "px";
      menu.style.top = (r.bottom + 2) + "px";
    }
  }
  document.addEventListener("pointerdown", function (e) {
    if (disasterMenu && !disasterMenu.contains(e.target) &&
        !(e.target.classList &&
          e.target.classList.contains("sc-menu-item")))
      closeDisasterMenu();
  });
  function menuItems(world) {
    return [
      ["File", function () {
        if (typeof syncNow === "function") { syncNow("manual"); msg("同期してる"); }
        else msg("同期の準備ができていない");
      }],
      ["Speed", function () {
        if (world && window.openSimCity) openSimCity();
        var btns = document.querySelectorAll("#scTools .sc-tool");
        for (var i = 0; i < btns.length; i++) {
          if (btns[i].textContent.indexOf("速度") === 0) { btns[i].click(); break; }
        }
        updateInfoStrip();
      }],
      ["Options", function () {
        vpStopCity();
        if (window.HVSimCity) HVSimCity.close();
        if (typeof showView === "function") showView("settings");
      }],
      ["Disasters", function (e) {
        if (world && window.openSimCity) openSimCity();
        showDisasterMenu(e && e.currentTarget);
      }],
      ["Windows", function () { window.HVVideoPlayer.toggle(); }],
      ["Newspaper", function () {
        vpStopCity();
        if (window.HVSimCity) HVSimCity.close();
        if (typeof openNotices === "function") openNotices();
      }]
    ];
  }
  function buildStrip(world) {
    var wrap = el("div", world ? "hv-scstrip" : "");
    var menu = el("div", "sc-menubar");
    menuItems(world).forEach(function (it) {
      var b = el("button", "sc-menu-item", it[0]);
      b.type = "button";
      b.addEventListener("click", it[1]);
      menu.appendChild(b);
    });
    var info = el("div", "sc-infostrip");
    /* v7.181: place label matches the screen's scale --
       Damphouse at home, 東京湾 in the city. */
    info.innerHTML =
      '<span class="sc-info-place">' +
        (world ? "Damphouse" : "東京湾") + '</span>' +
      '<span class="sc-info-cloud" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 01-.6-7.95A5.5 5.5 0 0117.3 8.6 4.2 4.2 0 0117 18z" fill="#e8f2f8" stroke="#5a7a8a"/></svg>' +
      '</span>' +
      '<span class="sc-info-right"></span>';
    wrap.appendChild(menu);
    wrap.appendChild(info);
    return wrap;
  }
  /* v5.46 (Shoma 00:54): the strip belongs on the world screen
     too, same format, not only on the map. */
  function buildWorldStrip() {
    var card = document.querySelector(".hv-room-card");
    var wrap = document.getElementById("hvRoomTap");
    if (!card || !wrap || document.getElementById("hvWorldStrip")) return;
    var strip = buildStrip(true);
    strip.id = "hvWorldStrip";
    card.insertBefore(strip, wrap);
    updateInfoStrip();
  }
  function buildMenuStrip() {
    var root = document.getElementById("simCity");
    if (!root || document.getElementById("scMenuBar")) return;
    var titlebar = root.querySelector(".sc-titlebar");
    var strip = buildStrip(false);
    strip.id = "scMenuBar";
    if (titlebar && titlebar.nextSibling) {
      root.insertBefore(strip, titlebar.nextSibling);
    } else {
      root.insertBefore(strip, root.firstChild);
    }
    updateInfoStrip();
    var origOpen = window.openSimCity;
    if (origOpen && !origOpen._sc2000) {
      var wrapped = function () {
        origOpen(); updateInfoStrip(); vpStartCity();
      };
      wrapped._sc2000 = true;
      window.openSimCity = wrapped;
      if (window.HVSimCity) HVSimCity.open = wrapped;
    }
    /* v7.14: the top-right x is gone; leaving via the pill
       tabs closes the city, and the observer below stops the
       permanent player on that path too. */
    /* the very first city open goes through the lazy
       loader's saved opener, bypassing the wrapper
       above -- watch the open class itself so the
       permanent player starts/stops on every path */
    if (window.MutationObserver && !root._vpObs) {
      root._vpObs = true;
      new MutationObserver(function () {
        if (root.classList.contains("open")) vpStartCity();
        else vpStopCity();
      }).observe(root, { attributes: true,
                         attributeFilter: ["class"] });
    }
    if (root.classList.contains("open")) vpStartCity();
  }

  /* ---------- world toolbar: icons only, sliders tucked away ---------- */
  var ICONS = {
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" fill="#8a8a8a" stroke="#222"/><circle cx="12" cy="13.5" r="4" fill="#cfe8f8" stroke="#222"/><rect x="8" y="4" width="8" height="3" fill="#666" stroke="#222"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#e8f2f8" stroke="#36c"/><rect x="11" y="10" width="2.4" height="7" fill="#36c"/><rect x="11" y="6" width="2.4" height="2.4" fill="#36c"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" stroke="#333" stroke-width="2"/><rect x="14" y="4.5" width="4" height="5" fill="#c0c0c0" stroke="#222"/><rect x="8" y="9.5" width="4" height="5" fill="#c0c0c0" stroke="#222"/><rect x="16" y="14.5" width="4" height="5" fill="#c0c0c0" stroke="#222"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" fill="#222" stroke="#000"/><path d="M10 8.5v7l6-3.5z" fill="#e8e8e8"/></svg>'
  };
  function buildToolbar() {
    /* v5.65: no lower tabs/panel any more. The toolbar holds
       every world control; info is one icon in it, opening the
       info panel on the right like the other panels. */
    var panel = document.getElementById("hvToolbar");
    var bar = document.getElementById("hvCamBar");
    if (!panel || !bar || document.getElementById("hvSliderBox")) return;
    /* tuck the resolution + light rows behind one icon */
    var box = el("div", "hv-slider-box");
    box.id = "hvSliderBox";
    box.style.display = "none";
    // v5.78: this box is THE home settings panel (Shoma:
    // consolidate everything home-related beside the Video
    // Player button): resolution row + the world-built
    // camera/light controls (#hvHomeSettings).
    panel.querySelectorAll(".hv-res-row").forEach(function (row) {
      box.appendChild(row);
    });
    var homeSettings = document.getElementById("hvHomeSettings");
    if (homeSettings) box.appendChild(homeSettings);
    /* panels open in the empty right-hand space, not under
       the left toolbar (CSS places them top-right). */
    var card = document.querySelector(".hv-room-card");
    (card || panel).appendChild(box);
    var info = document.getElementById("hvPanelInfo");
    function mkBarBtn(icon, label, fn) {
      var b = el("button", "hv-kenney-btn win95-btn", icon);
      b.type = "button";
      b.setAttribute("aria-label", label);
      b.title = label;
      b.addEventListener("click", fn);
      bar.appendChild(b);
      return b;
    }
    /* v7.282 (Shoma 2026-12-18 11:34): the GPT sheet's
       settings glyph reads as a house, so this entry is back
       to the pre-v7.265 sliders glyph. Function unchanged. */
    var sliderBtn = mkBarBtn(ICONS.sliders, "Damphouse設定", function () {
      var open = box.style.display === "none";
      box.style.display = open ? "" : "none";
      sliderBtn.classList.toggle("on", open);
    });
    mkBarBtn(window.DamplowButtonIcons.html("video"), "Video Player", function () {
      window.HVVideoPlayer.toggle();
    });
    if (info) {
      var infoBtn = mkBarBtn(window.DamplowButtonIcons.html("info"), "情報", function () {
        var open = info.style.display === "none";
        info.style.display = open ? "" : "none";
        infoBtn.classList.toggle("on", open);
      });
    }
  }

  window.addEventListener("resize", function () {
    if (vpCity && vp) vpAnchorCity();
  });
  /* v7.15 (Shoma 14:37): the Video Player kept sounding
     after leaving the app. Pause it the moment the app
     is hidden (home screen / app switch / lock), and
     resume on return only if it was playing and the
     player is still up. Event clips slave the model
     to the video clock, so pausing holds the scene
     instead of desyncing it. */
  function vpAppHide() {
    vpAppHidden = true;
    /* rotation / fail timers must not fire off-screen;
       idle restarts fresh on return instead */
    if (vpIdleTimer) { clearTimeout(vpIdleTimer); vpIdleTimer = null; }
    if (vpIdleWatchTimer) {
      clearTimeout(vpIdleWatchTimer); vpIdleWatchTimer = null;
    }
    if (vpVideo && !vpVideo.paused && !vpVideo.ended) {
      vpResumeOnShow = true;
      try { vpVideo.pause(); } catch (e) {}
    }
    if (vpYtPlayer) {
      /* the YouTube iframe was never paused on hide */
      vpResumeOnShow = true;
      try { vpYtPlayer.pauseVideo(); } catch (e) {}
    }
    vpDuck(false);
    /* same-type sweep: any other <video> in the app
       (the muted looping boot/loading movie) also
       stops off-screen and resumes on return */
    vpOtherVideosPaused = [];
    document.querySelectorAll("video").forEach(function (v) {
      if (v !== vpVideo && !v.paused && !v.ended) {
        vpOtherVideosPaused.push(v);
        try { v.pause(); } catch (e) {}
      }
    });
  }
  function vpAppShow() {
    if (document.hidden) return; /* pageshow can precede visible */
    vpAppHidden = false;
    vpOtherVideosPaused.forEach(function (v) {
      if (v.isConnected && !v.ended) {
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
    });
    vpOtherVideosPaused = [];
    if (!vpResumeOnShow) return;
    vpResumeOnShow = false;
    if (!vp || vp.style.display === "none") return;
    if (vpCity && vpMode === "idle") {
      /* live/idle material is stale after a leave:
         restart the rotation instead of resuming it */
      vpPlayIdle();
      return;
    }
    /* event/manual clip resumes where it paused; the
       model clock held still with it (city rAF stops
       off-screen and dt is capped), so sync survives */
    if (vpVideo && vpVideo.src && !vpVideo.ended) {
      var pr = vpVideo.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) vpAppHide(); else vpAppShow();
  });
  window.addEventListener("pagehide", vpAppHide);
  window.addEventListener("pageshow", vpAppShow);
  /* iOS PWA / bfcache lifecycle: freeze means the page
     is being put away, resume means it is back */
  document.addEventListener("freeze", vpAppHide);
  document.addEventListener("resume", vpAppShow);
  buildMenuStrip();
  /* v5.81 (Shoma 12:42): Disasters button missing. city.js is
     lazy since v5.80, so #simCity does not exist when this file
     first runs and buildMenuStrip returned forever. Build the
     strip whenever #simCity appears, and expose the hook for
     app-core to call right after city.js lands. Idempotent:
     buildMenuStrip no-ops once #scMenuBar exists. */
  window.__damplowBuildScMenu = buildMenuStrip;
  if (window.MutationObserver && !document.getElementById("scMenuBar")) {
    var scObs = new MutationObserver(function () {
      if (document.getElementById("simCity")) {
        buildMenuStrip();
        if (document.getElementById("scMenuBar")) scObs.disconnect();
      }
    });
    scObs.observe(document.body, { childList: true });
  }
  buildWorldStrip();
  buildToolbar();
  /* v5.46 (Shoma 00:59): panels that open over the screen close
     when the outside is tapped -- Video Player and the slider
     box here; the music list and sheets already did. Closing
     leaves no sound/timer/touch-eating layer behind. */
  /* v6.81 (Shoma 09:18): the film must NOT vanish when
     the outside is tapped -- he is working the camera
     (focus/free-view, rotation) while it plays. It
     closes only from its x button. The slider box and
     info panel keep their outside-tap close. */
  document.addEventListener("pointerdown", function (e) {
    var box = document.getElementById("hvSliderBox");
    if (box && box.style.display !== "none" &&
        !box.contains(e.target) &&
        !(e.target.closest && e.target.closest("[aria-label='Damphouse設定']"))) {
      box.style.display = "none";
    }
    var info = document.getElementById("hvPanelInfo");
    if (info && info.style.display !== "none" &&
        !info.contains(e.target) &&
        !(e.target.closest && e.target.closest("[aria-label='情報']"))) {
      info.style.display = "none";
      var ib = document.querySelector("[aria-label='情報']");
      if (ib) ib.classList.remove("on");
    }
  }, true);
})();
