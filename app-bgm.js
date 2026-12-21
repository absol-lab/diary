/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
/* BGM tracks:
   - "Danube Incident" by Le 4 Mains, from audio.com
     https://audio.com/le-4-mains/audio/danube-incident-1
     License was not stated on the page (API: license "none", downloadable).
     MP3 (80kbps, base64 text file ~1.6MB) fetched on load, cached by SW.
   - "Twin Peaks Theme - Instrumental" by Angelo Badalamenti, via audio.com
     https://audio.com/elena-perna/audio/spotifydowncom-twin-peaks-theme-instrumental
     License not stated (API: license "none", is_downloadable false).
     Rights-ambiguous, so per Shoma's standing rule (2026-12-14) the audio
     itself is NOT in the public repo: it lives only in Drive
     (damplow-bgm-twinpeaks.json, same private relay folder as the startup
     sound) and is fetched through the relay with the device-held secret.
     Public code carries no Twin Peaks audio.
   v5.38 (Shoma 2026-12-14): nine more tracks, same Drive-only rule
   (all audio.com, license "none" per API; 64kbps base64 JSON in Drive,
   fetched through the relay; public code carries no audio for them):
   - "I Want You To Love Me" by Fiona Apple
     https://audio.com/madison-wasai/audio/fiona-apple-i-want-you-to-love-me-official-audio
     (damplow-bgm-fiona-love.json, is_downloadable false)
   - "Criminal" by Fiona Apple
     https://audio.com/paula-thome/audio/fiona-apple-criminal
     (damplow-bgm-fiona-criminal.json, is_downloadable true)
   - "So Real" by Jeff Buckley
     https://audio.com/okky-1/audio/jeff-buckley-so-real
     (damplow-bgm-buckley-soreal.json, is_downloadable true)
   - "Hallelujah" by Jeff Buckley
     https://audio.com/filip-cudzis/audio/jeff-buckley-hallelujah-official-video
     (damplow-bgm-buckley-hallelujah.json, is_downloadable false)
   - "Every 27 Years" by Benjamin Wallfisch (IT soundtrack; identified
     by title + 2:36 duration)
     https://audio.com/leonorio-badillo/audio/every-27-years
     (damplow-bgm-every27.json, is_downloadable true)
   - "Laura Palmer's Theme (Instrumental)" by Angelo Badalamenti
     https://audio.com/marta-guinot/audio/laura-palmer-s-theme-instrumental
     (damplow-bgm-laura-palmer.json, is_downloadable true)
   - "Alberto Balsalm" by Aphex Twin, from archive.org
     https://archive.org/details/aphextwin_discography
     (RDJ/1995 - ...I Care Because You Do/10 - Alberto Balsalm.mp3,
     derivative VBR MP3, MD5 verified; damplow-bgm-alberto-balsalm.json)
   - "I've Told Every Little Star" by Linda Scott, from archive.org
     https://archive.org/details/098fourprepsmoremoneyforyouandme
     (074 - Linda Scott - I've Told Every Little Star.mp3, MD5 verified;
     damplow-bgm-linda-scott-star.json)
   - "Save Me" by Aimee Mann (live, Wilbur Theatre 2014-12-09),
     from archive.org https://archive.org/details/Mann-2014-12-09
     (track 29 derivative VBR MP3, MD5 verified;
     damplow-bgm-aimee-mann-save-me.json)
   Archive.org items carry no license statement either, so the same
   Drive-only rule applies. No paid sources were used.
   v5.40 (Shoma 2026-12-14 22:56-23:05): eleven more tracks, same
   Drive-only rule, no paid sources: The Bookhouse Boys / Dance of
   the Dream Man / Into the Night / Audrey's Dance (Angelo
   Badalamenti; the archive.org collection Shoma named lists them,
   audio taken from archive.org item
   the-complete-twin-peaks-soundtrack-s1-2, MD5 verified);
   Funny How Time Slips Away (Elvis Presley, archive.org Elvis
   Country FTD item, MD5 verified); Forever (The Little Dippers,
   archive.org Billboard 1960 item, MD5 verified); Killer Queen
   (Instrumental) (Queen, archive.org Top Of The Pops 1974 item,
   vocals removed by source separation); The Pink Panther Theme
   (Henry Mancini, archive.org worthastare item, MD5 verified);
   The Swan (Saint-Saens, archive.org Carnival of the Animals /
   Bernstein item -- not the Ray Chen recording Shoma linked);
   August 10 (Julie Doiron, free YouTube upload; Bandcamp is paid
   and was not used).
   v5.42 (Shoma 2026-12-15): Over the Rainbow (Instrumental)
   (Judy Garland, audio.com mia-lucarelli
   judy-garland-somewhere-over-the-rainbow-lyrics-1, vocals
   removed by source separation; damplow-bgm-over-the-rainbow-
   instrumental.json in Drive, same Drive-only rule).
   Home and non-home screens now have separate track choices
   (settings -> BGM); leaving home cuts to the away track.
   v5.36 (Shoma 2026-12-14): music switch button in the camera bar.
   Tapping it lists the tracks; tapping a track switches to it
   instantly -- no crossfade transition (v7.24, Shoma 2026-12-16;
   the ~0.8s crossfade from v5.68 is gone). The chosen track is
   remembered on-device.
   Autoplay + loop on open (Shoma 2026-12-13). If autoplay is blocked,
   the first tap anywhere starts it. Sound only while viewing the world. */
(function () {
  var bar = document.getElementById("hvCamBar");
  if (!bar) return;
  var TRACKS = window.DAMPLOW_BGM_TRACKS || [];
  if (!TRACKS.length) return;
  /* v5.40: home / non-home zones (Shoma 22:56-23:04). Home choice
     keeps the old key; away has its own. One-time v5.40 placement:
     home = The Pink Panther Theme (23:01), away = I've Told Every
     Little Star (23:04, moved there). After that the settings BGM
     panel owns both choices. */
  var LS_TRACK = "damplow.bgmTrack", LS_TRACK_AWAY = "damplow.bgmTrackAway";
  /* v5.59 (Shoma 2026-12-15 07:56): vocal versions that have an
     instrumental version were removed from the list; a saved
     home/away choice pointing at one moves to the instrumental. */
  var REMOVED_TRACKS = {
    "fiona-love": "i-want-you-to-love-me-instrumental",
    "fiona-criminal": "criminal-instrumental",
    "buckley-soreal": "so-real-instrumental",
    "buckley-hallelujah": "hallelujah-instrumental",
    "funny-how-time-slips-away": "funny-how-time-slips-away-instrumental",
    "forever-little-dippers": "forever-instrumental",
    "august-10": "august-10-instrumental",
    /* v7.337: the two songs that used to be listed twice
       (normal + instrumental) are one track with a
       normal/instrumental switch now. A saved pick of the
       old instrumental entry keeps that variant. */
    "blue-velvet-instrumental": "blue-velvet",
    "aimee-mann-save-me-instrumental": "aimee-mann-save-me"
  };
  var MIGRATED_VARIANT = {
    "fiona-love": "instrumental", "fiona-criminal": "instrumental",
    "buckley-soreal": "instrumental", "buckley-hallelujah": "instrumental",
    "funny-how-time-slips-away": "instrumental",
    "forever-little-dippers": "instrumental",
    "august-10": "instrumental",
    "blue-velvet-instrumental": "instrumental",
    "aimee-mann-save-me-instrumental": "instrumental"
  };
  function migrateId(id) { return REMOVED_TRACKS[id] || id; }
  var homeId = "danube", awayId = "linda-scott-star";
  var zone = (window.__hvWorldVisible === false) ? "away" : "home";
  var stopped = { home: false, away: false };
  function validId(id) { return TRACKS.some(function (t) { return t.id === id; }); }
  /* v7.135 (Shoma 2026-12-17 20:13): shuffle playback, and
     an order button -- press it, then press albums and the
     songs line up in pressed order. Pure helpers first so
     the regression test can run them for real. */
  /* bgm-order-pure:start */
  function bgmNextShuffleId(current, ids, rand) {
    if (!ids || !ids.length) return null;
    var pool = ids.filter(function (id) { return id !== current; });
    if (!pool.length) return current;
    var r = (typeof rand === "function" ? rand() : Math.random());
    var i = Math.floor(r * pool.length);
    if (i < 0) i = 0;
    if (i >= pool.length) i = pool.length - 1;
    return pool[i];
  }
  function bgmNextQueueId(queue, current) {
    if (!queue || !queue.length) return null;
    var i = queue.indexOf(current);
    if (i < 0) return queue[0];
    return queue[(i + 1) % queue.length];
  }
  function bgmToggleQueue(queue, id) {
    var q = (queue || []).slice();
    var i = q.indexOf(id);
    if (i >= 0) q.splice(i, 1); else q.push(id);
    return q;
  }
  /* bgm-order-pure:end */
  /* v7.139 (Shoma 2026-12-17 21:02): the list shows artist
     names only; pressing the blue artist bar pops that
     artist's songs out instantly. Searching opens matching
     groups by itself so found songs stay reachable. */
  /* bgm-artist-accordion-pure:start */
  function bgmArtistOpen(open, author, query) {
    if (query) return true;
    return !!(open && open[author]);
  }
  function bgmToggleArtist(open, author) {
    var next = {};
    Object.keys(open || {}).forEach(function (k) { next[k] = open[k]; });
    if (next[author]) delete next[author]; else next[author] = true;
    return next;
  }
  /* bgm-artist-accordion-pure:end */
  /* v7.241 (Shoma 2026-12-18 06:21): betcover!! and any
     other devOnly track exist only in 開発者モード. Normal
     display / friend devices never see them in a list or
     search, never reach them by shuffle, order queue, a
     saved selection or boot preparation. The saved choice
     and queue themselves are preserved, so returning to
     developer mode brings them back. Pure helpers first so
     the regression test can run them for real. */
  /* bgm-dev-only-pure:start */
  function bgmTrackVisible(track, developer) {
    return !track || !track.devOnly || !!developer;
  }
  function bgmVisibleTracks(tracks, developer) {
    return (tracks || []).filter(function (t) {
      return bgmTrackVisible(t, developer);
    });
  }
  function bgmEffectiveId(id, tracks, developer, fallback) {
    for (var i = 0; i < (tracks || []).length; i++) {
      if (tracks[i].id === id)
        return bgmTrackVisible(tracks[i], developer) ? id : fallback;
    }
    return fallback;
  }
  /* bgm-dev-only-pure:end */
  /* v7.337 (Shoma 2026-12-18 17:54): every song carries a
     normal and an instrumental version, chosen per track
     with a switch inside the one list row -- the same song
     is never listed twice. Only the chosen version is
     fetched. A song that is instrumental to begin with
     says so instead of pretending to have two versions.
     Pure helpers first so the regression test runs them. */
  /* bgm-variant-pure:start */
  function bgmVariantKinds(track) {
    if (!track) return [];
    if (track.instrumentalOnly) return ["instrumental"];
    var kinds = [];
    if (track.variants) {
      if (track.variants.normal) kinds.push("normal");
      if (track.variants.instrumental) kinds.push("instrumental");
      if (kinds.length) return kinds;
    }
    return [track.defaultVariant ||
      (track.sub === "Instrumental" ? "instrumental" : "normal")];
  }
  function bgmVariantVisible(track, kind, developer) {
    if (!track || bgmVariantKinds(track).indexOf(kind) < 0) return false;
    if (track.devOnly && !developer) return false;
    var v = track.variants && track.variants[kind];
    if (v && v.devOnly && !developer) return false;
    return true;
  }
  function bgmChosenVariant(track, prefs, developer) {
    var kinds = bgmVariantKinds(track);
    var pref = prefs && track ? prefs[track.id] : null;
    if (pref && bgmVariantVisible(track, pref, developer)) return pref;
    var def = (track && track.defaultVariant) || kinds[0];
    if (def && bgmVariantVisible(track, def, developer)) return def;
    for (var i = 0; i < kinds.length; i++)
      if (bgmVariantVisible(track, kinds[i], developer)) return kinds[i];
    return kinds[0] || "normal";
  }
  function bgmVariantTrack(track, kind) {
    var out = {}, k;
    for (k in track) out[k] = track[k];
    var v = track.variants && track.variants[kind];
    if (v) for (k in v) out[k] = v[k];
    out._variant = kind;
    if (v && v.sub) out.sub = v.sub;
    else if (kind === "instrumental")
      out.sub = (track.sub && track.sub !== "Instrumental")
        ? track.sub : "Instrumental";
    else out.sub = (track.sub === "Instrumental") ? "" : (track.sub || "");
    return out;
  }
  function bgmPlaybackKey(id, kind) { return id + "::" + kind; }
  function bgmKeyTrackId(key) {
    var i = String(key || "").indexOf("::");
    return i < 0 ? key : String(key).slice(0, i);
  }
  function bgmKeyVariant(key) {
    var i = String(key || "").indexOf("::");
    return i < 0 ? null : String(key).slice(i + 2);
  }
  /* bgm-variant-pure:end */
  function developerMode() {
    try {
      return typeof damplowDeveloperMode === "function"
        ? !!damplowDeveloperMode()
        : localStorage.getItem("damplow.appMode.v1") === "developer";
    } catch (e) { return false; }
  }
  var LS_BGM_VARIANT = "damplow.bgmVariant.v1";
  var variantPrefs = {};
  try {
    var savedVariants = JSON.parse(
      localStorage.getItem(LS_BGM_VARIANT) || "{}");
    if (savedVariants && typeof savedVariants === "object")
      variantPrefs = savedVariants;
  } catch (e) {}
  function saveVariantPrefs() {
    try {
      localStorage.setItem(LS_BGM_VARIANT, JSON.stringify(variantPrefs));
    } catch (e) {}
  }
  function noteMigratedVariant(id) {
    var kind = MIGRATED_VARIANT[id];
    if (!kind) return;
    var canonical = migrateId(id);
    if (!variantPrefs[canonical]) {
      variantPrefs[canonical] = kind;
      saveVariantPrefs();
    }
  }
  function variantKindFor(track) {
    return bgmChosenVariant(track, variantPrefs, developerMode());
  }
  function playbackKeyFor(id) {
    var track = null;
    for (var i = 0; i < TRACKS.length; i++)
      if (TRACKS[i].id === id) { track = TRACKS[i]; break; }
    return bgmPlaybackKey(id, track ? variantKindFor(track) : "normal");
  }
  function currentKey() { return playbackKeyFor(currentId()); }
  function trackVisible(track) {
    if (!track) return false;
    /* a track stays listed while at least one of its
       versions may be shown; a developer-only version of
       an ordinary song never leaks into normal display */
    return bgmVariantKinds(track).some(function (kind) {
      return bgmVariantVisible(track, kind, developerMode());
    });
  }
  function visibleTracks() {
    return TRACKS.filter(function (t) { return trackVisible(t); });
  }
  function effectiveId(zoneName) {
    return bgmEffectiveId(zoneName === "home" ? homeId : awayId,
      TRACKS, developerMode(),
      zoneName === "home" ? "danube" : "linda-scott-star");
  }
  function effectiveQueue() {
    return bgmQueue.filter(function (id) {
      return trackVisible(trackOf(id));
    });
  }
  try {
    var rawSaved = localStorage.getItem(LS_TRACK);
    noteMigratedVariant(rawSaved);
    var saved = migrateId(rawSaved);
    if (saved && validId(saved)) { homeId = saved; localStorage.setItem(LS_TRACK, saved); }
    else if (saved) localStorage.setItem(LS_TRACK, homeId);
    var rawSavedAway = localStorage.getItem(LS_TRACK_AWAY);
    noteMigratedVariant(rawSavedAway);
    var savedAway = migrateId(rawSavedAway);
    if (savedAway && validId(savedAway)) { awayId = savedAway; localStorage.setItem(LS_TRACK_AWAY, savedAway); }
    else if (savedAway) localStorage.setItem(LS_TRACK_AWAY, awayId);
    /* v5.87 (Shoma 13:38: erase a removed track without a
       trace): purge cached data for any track no longer in
       the list -- old localStorage base64 copies here, and
       Cache Storage entries in purgeStaleTrackCache below.
       Generic on purpose: no removed track is named. */
    var liveCacheKeys = {};
    TRACKS.forEach(function (t) {
      if (t.cacheKey) liveCacheKeys[t.cacheKey] = 1;
      if (t.variants) Object.keys(t.variants).forEach(function (kind) {
        if (t.variants[kind].cacheKey)
          liveCacheKeys[t.variants[kind].cacheKey] = 1;
      });
    });
    Object.keys(localStorage).forEach(function (k) {
      if ((k.indexOf("damplow.bgmB64.") === 0 || k === "damplow.bgmTwinB64") &&
          !liveCacheKeys[k]) localStorage.removeItem(k);
    });
    if (!localStorage.getItem("damplow.bgmV540")) {
      homeId = "pink-panther-theme"; awayId = "linda-scott-star";
      localStorage.setItem(LS_TRACK, homeId);
      localStorage.setItem(LS_TRACK_AWAY, awayId);
      localStorage.setItem("damplow.bgmV540", "1");
    }
  } catch (e) {}
  function currentId() { return effectiveId(zone); }
  /* v7.135: playback mode. "loop" is the old behaviour (the
     chosen track repeats). "shuffle" picks a different track
     at each track end. "order" plays bgmQueue in the order
     the albums were pressed, wrapping back to the first.
     Mode and queue are remembered on-device; a queue naming
     tracks that no longer exist is pruned on load, and an
     order mode with an empty queue falls back to loop. */
  var LS_BGM_MODE = "damplow.bgmMode", LS_BGM_QUEUE = "damplow.bgmQueue";
  var bgmMode = "loop", bgmQueue = [], orderEditing = false;
  try {
    var savedMode = localStorage.getItem(LS_BGM_MODE);
    if (savedMode === "shuffle" || savedMode === "order" ||
        savedMode === "loop") bgmMode = savedMode;
    var savedQueue = JSON.parse(localStorage.getItem(LS_BGM_QUEUE) || "[]");
    if (Array.isArray(savedQueue)) {
      bgmQueue = savedQueue.map(function (id) {
        noteMigratedVariant(id); return migrateId(id);
      }).filter(function (id, i, arr) {
        return validId(id) && arr.indexOf(id) === i;
      });
    }
    if (bgmMode === "order" && !bgmQueue.length) bgmMode = "loop";
  } catch (e) {}
  function saveBgmMode() {
    try {
      localStorage.setItem(LS_BGM_MODE, bgmMode);
      localStorage.setItem(LS_BGM_QUEUE, JSON.stringify(bgmQueue));
    } catch (e) {}
  }
  var on = false, loadingId = null, loadingKey = null, listOpen = false;
  /* v5.41 (Shoma 2026-12-14 23:42: switching music froze the map
     and every settings control). Root causes, all leftovers:
     the track panel stayed open over the screen until the new
     track finished loading (seconds, from Drive); the multi-MB
     base64 decode + localStorage cache write ran synchronously
     on the main thread; and if the load failed, "on" stayed true
     with nothing playing, so EVERY later tap re-ran the whole
     fetch+decode and froze the screen again. Fixes below: panel
     closes the moment a track is tapped, decode is async/chunked,
     cache write is deferred, a failed switch reverts to the
     track that was playing, and tap-retry has a cooldown. */
  var loadPromise = null, lastFailAt = 0, lastFailId = null,
      lastFailKey = null;
  /* v7.330 (Shoma 2026-12-18 17:31): while the next track is
     loading, the track already sounding keeps playing. It is
     cut only in the same step the new track starts, with no
     crossfade. pendingFromId is that audible previous track
     (which may differ from the previous selection after rapid
     picks); pendingToId is the track being prepared. */
  var pendingFromId = null, pendingToId = null, lastLoadError = "";
  var players = {}; /* id -> {audio, gain, routed, level, promise} */
  /* v7.113 (Shoma 2026-12-17 18:34): the track just switched
     away from stays resident (one extra player, bounded) so
     switching back is instant and a failed load can resume it. */
  var recentId = null;
  var bgmCtx = null, bgmEraInput = null;
  /* v5.71: true once a real tap (START / track pick / any
     pointerdown) has unlocked audio in this session. */
  /* v6.20: START was tapped before this file existed; the boot
     script unlocked a media element inside that click and
     stashed it. That counts as the unlocking tap. */
  var audioUnlocked = !!window.__damplowBootAudioEl ||
    !!(window.__damplowBootMusic && window.__damplowBootMusic.wanted);
  var fadeTimer = null, fadeGen = 0;
  /* v7.24 (Shoma 2026-12-16): track changes cut instantly.
     There is deliberately no crossfade duration constant for
     track switching any more; selectTrack passes 0. fadeTo
     itself stays for ducking / stop / restore, which are not
     track changes. Regression check:
     workspace/damplow-bgm-instant-switch/check-bgm-instant-switch.js */

  /* v5.46 jackets (Shoma 00:52): degraded 72px, 36px source,
     32 colours + speckle, stored in Drive image folder, shown
     at the right end of each track row. Danube Incident has no
     jacket found (iTunes/Deezer/MusicBrainz) -- note mark only. */
  var JACKETS = {
    "aimee-mann-save-me": "https://lh3.googleusercontent.com/d/1S9q_dwaWC0UFS1NUw4LYOxT8UP8be9k3=w72",
    "alberto-balsalm": "https://lh3.googleusercontent.com/d/1lvb54aSqcCzJOHm5EgXqYwaXfwdDZ9fv=w72",
    "audreys-dance": "https://lh3.googleusercontent.com/d/1ocILdTmjHouaywxJ2v5tUuIdY4vLreZV=w72",
    "bookhouse-boys": "https://lh3.googleusercontent.com/d/1C87g9vIwT_7_DrDwOfuCKAeN_M6pVybw=w72",
    "dance-dream-man": "https://lh3.googleusercontent.com/d/1G5LDXVcZOT59uBXOZAB5wdhvDp1Juc3E=w72",
    "every27": "https://lh3.googleusercontent.com/d/1BZjXPgHWkek0pFJa4UaBHLvo_cLHmBPw=w72",
    "into-the-night": "https://lh3.googleusercontent.com/d/1oTAj6B4cOXENSMtt7TCok1Xcz7HqpwwJ=w72",
    "killer-queen-instrumental": "https://lh3.googleusercontent.com/d/17_4K39Mo5yrdo3kxmXekN4XUBvQQzWf6=w72",
    "laura-palmer": "https://lh3.googleusercontent.com/d/1yvvbp411rYoIwWQ2JsRryLRImVrGNGBe=w72",
    "linda-scott-star": "https://lh3.googleusercontent.com/d/1GrrLbai6K83jj7LzEkGzvDDekQ3R4BPi=w72",
    "over-the-rainbow-instrumental": "https://lh3.googleusercontent.com/d/1jTvPJqzAWFvVDwqI7yEE1F43KB5DEKZT=w72",
    "pink-panther-theme": "https://lh3.googleusercontent.com/d/1wuK41kv7Bvg2aRY2-hJ9SLK7-Xnw5tvO=w72",
    "the-swan": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "magnolia-instrumental": "https://lh3.googleusercontent.com/d/1S9q_dwaWC0UFS1NUw4LYOxT8UP8be9k3=w72",
    "julee-cruise-floating-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "julee-cruise-i-remember-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "julee-cruise-mysteries-of-love-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "julee-cruise-i-float-alone-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "julee-cruise-the-nightingale-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "julee-cruise-the-world-spins-instrumental": "https://lh3.googleusercontent.com/d/1sSMfLjJOPRzp_7sYX6nltoU_R5aWg2DW=w72",
    "twinpeaks": "https://lh3.googleusercontent.com/d/1ink60Gf6TexQ38KsDznNz7sZbQlnC1xm=w72",
    "criminal-instrumental": "https://lh3.googleusercontent.com/d/1e4jKtmIAynmVzdN-pXPloWZTm4SfSCQc=w72",
    "i-want-you-to-love-me-instrumental": "https://lh3.googleusercontent.com/d/1FUh9n7P58R8GenXzk6njzdfiDReTrb7U=w72",
    "hallelujah-instrumental": "https://lh3.googleusercontent.com/d/19fkwCMNeJAYF718cdCMtcTvHnIYT2o3J=w72",
    "so-real-instrumental": "https://lh3.googleusercontent.com/d/1ZmiBLAxluuImjBNaUjohFqyLQ2hBAmVK=w72",
    "funny-how-time-slips-away-instrumental": "https://lh3.googleusercontent.com/d/108mXlQ774p9IRzVoEG_KJUqIluLCHu6X=w72",
    "forever-instrumental": "https://lh3.googleusercontent.com/d/16jfpXX656Q-IXiUkIlcoZI_XrgLHHb5F=w72",
    "august-10-instrumental": "https://lh3.googleusercontent.com/d/1jzUlhx9hljV2M-v5Z3qZ4R604-rvDDHH=w72",
    "good-old-fashioned-lover-boy-instrumental": "https://lh3.googleusercontent.com/d/1ToA-7fYVi3_dDUF-r6EvgKFFvGINf35Y=w72",
    "where-is-my-mind-instrumental": "https://lh3.googleusercontent.com/d/1AhBMBAGf_ru2gq9Vh7zEdMObEKPeeduT=w72",
    "bathroom-girl-instrumental": "https://lh3.googleusercontent.com/d/1XXzzhLiIn9nTPshtvfHodgJH4dG2n3pq=w72",
    "long-may-you-burn-instrumental": "https://lh3.googleusercontent.com/d/1TfRkyaTJNjMucJgfDdlZDVd1xBPAPPyX=w72",
    "blue-velvet": "https://lh3.googleusercontent.com/d/1NZd54oa8f3BWlfwaGJ9fJGFRrYwSio43=w72",
    "blue-velvet-main-title": "https://lh3.googleusercontent.com/d/1a5KbFn_uHsIPNmeFPKBq0kD9aWa4vRit=w72",
    "creepin-towards-the-door": "https://lh3.googleusercontent.com/d/1RuNvK9-pZMw0wLeQT1VH65YdKqWmW3Ct=w72",
    "seibo-tachi-no-lullaby-instrumental": "https://lh3.googleusercontent.com/d/1qLBp1g97iMObujRdxJZ_WXgRgi9omYrL=w72",
    "guitar-hiki-instrumental": "https://lh3.googleusercontent.com/d/1mV_I2xym4rTLDGRuOqZHiBCH9Ae6NqRg=w72",
    "ai-no-hana-saku-toki-instrumental": "https://lh3.googleusercontent.com/d/1qRVEzqO4PqFZ_da5JTBYnexQT51ADjW3=w72",
    "leisure-suit-preben": "https://lh3.googleusercontent.com/d/1qEsOApX2yJ_a8KWPOhsE9L0g3wS4PbDJ=w72",
    "jeff-buckley-grace-instrumental": "https://lh3.googleusercontent.com/d/19fkwCMNeJAYF718cdCMtcTvHnIYT2o3J=w72",
    "second-waltz-telepath-girl-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-telepath-2-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-yurei-ni-natta-tomodachi-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-good-morning-mademoiselle-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-hachigatsu-no-koibito-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-lily-e-no-kimochi-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-city-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-tv-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-telepath-mirai-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-suki-ni-nacchatta-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-bokutachi-no-seizon-senryaku-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "second-waltz-yume-wa-kanawanai-instrumental": "https://lh3.googleusercontent.com/d/1OqLv6Y221fKiRobbjClMOPuk3HbtvSOy=w72",
    "murder-by-numbers-instrumental": "https://lh3.googleusercontent.com/d/1ogMLkyiHsmPrW2Mj38idjBjF_7auNqUo=w72",
    "alex-isley-westside-instrumental": "https://lh3.googleusercontent.com/d/1MRm14JLjUOjSFWgSU3058fvVP_NxhDkb=w72",
    "boz-scaggs-lowdown-instrumental": "https://lh3.googleusercontent.com/d/1Wa6e4NDCUvQZbyyAIw45ju6GEqKKXjbi=w72",
    "jodeci-freekn-you-instrumental": "https://lh3.googleusercontent.com/d/1n9OS06DPGS1brSr_4NCWWJceF-WfnfHj=w72",
    "daniel-caesar-get-you-instrumental": "https://lh3.googleusercontent.com/d/17NLtsy4RCglLoBhAYqgXKRaPn5yhRh1E=w72",
    "sault-why-why-why-why-why-instrumental": "https://lh3.googleusercontent.com/d/1TCiqZflG-y_uT5Ms1lbiQzO1N9P8rxQ0=w72",
    "joy-crookes-feet-dont-fail-me-now-instrumental": "https://lh3.googleusercontent.com/d/1DNuATtD4yk6k1-r4_JmjmLcr-NKCoaq4=w72",
    "nirvana-the-man-who-sold-the-world-instrumental": "https://lh3.googleusercontent.com/d/1xo57ZP484DPO6CEHW-0_vOyjEQrLXTz6=w72",
    "nirvana-come-as-you-are-instrumental": "https://lh3.googleusercontent.com/d/1_Byy3iBprlR0gghR1eCMe10z5sOVIq-X=w72",
    "betcover-yurei-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-tooi-tooi-shinseki-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-bosen-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-yaen-instrumental": "https://lh3.googleusercontent.com/d/1v89S3XN9QJGa35woKh9G730ya6uHI7uE=w72",
    "betcover-wasureru-onna-instrumental": "https://lh3.googleusercontent.com/d/1v89S3XN9QJGa35woKh9G730ya6uHI7uE=w72",
    "betcover-aijin-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-enten-no-hi-instrumental": "https://lh3.googleusercontent.com/d/1mhM6eIqI6p7vZorZLnENKybZh6Xrwy4n=w72",
    "betcover-kaiten-tenshi-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-aidoru-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-shima-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-heiwa-no-taishi-instrumental": "https://lh3.googleusercontent.com/d/1ztuwukdESz7JEJLlWuT732GtIxNfjWAP=w72",
    "betcover-kumo-no-ue-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-nigen-no-mado-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-h-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-iseijin-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-summerland-instrumental": "https://lh3.googleusercontent.com/d/1v89S3XN9QJGa35woKh9G730ya6uHI7uE=w72",
    "nirvana-heart-shaped-box-instrumental": "https://lh3.googleusercontent.com/d/16drHlFH5JWXTxsseWMukMIun0xWAz_rf=w72",
    "nirvana-rape-me-instrumental": "https://lh3.googleusercontent.com/d/16drHlFH5JWXTxsseWMukMIun0xWAz_rf=w72",
    "nirvana-all-apologies-instrumental": "https://lh3.googleusercontent.com/d/16drHlFH5JWXTxsseWMukMIun0xWAz_rf=w72",
    "blood-on-the-rooftops-instrumental": "https://lh3.googleusercontent.com/d/1xjkE7Y61ZnNYXdhgK_PzOgsgQIu9HEwP=w72",
    "something-in-the-way-instrumental": "https://lh3.googleusercontent.com/d/1gwVjkC0z6hEh2SFhXjfN6d0bzQr6y8rI=w72",
    "fiona-apple-drumset-instrumental": "https://lh3.googleusercontent.com/d/1VO0nViqRgKtDQw1xeBg7D1bXd6EVtwn7=w72",
    "fiona-apple-get-gone-instrumental": "https://lh3.googleusercontent.com/d/1oieTdedZilJo9Gl_9zeHbs6OwEYmVay-=w72",
    "fiona-apple-fast-as-you-can-instrumental": "https://lh3.googleusercontent.com/d/1oieTdedZilJo9Gl_9zeHbs6OwEYmVay-=w72",
    "fiona-apple-a-mistake-instrumental": "https://lh3.googleusercontent.com/d/1oieTdedZilJo9Gl_9zeHbs6OwEYmVay-=w72",
    "aimee-mann-momentum-instrumental": "https://lh3.googleusercontent.com/d/1znqHwPtFraBCLp2KQ393F9H6Z3mHJp9d=w72",
    "aimee-mann-driving-sideways-instrumental": "https://lh3.googleusercontent.com/d/1znqHwPtFraBCLp2KQ393F9H6Z3mHJp9d=w72",
    "the-police-o-my-god-instrumental": "https://lh3.googleusercontent.com/d/1Q--SEu-JjMciePZRUulM3Mx3NF0ssOqV=w72",
    "nirvana-lithium-instrumental": "https://lh3.googleusercontent.com/d/1u9DH7teg36xUV2NH7dJH9bqQIs7P8qjQ=w72",
    "yes-owner-of-a-lonely-heart-instrumental": "https://lh3.googleusercontent.com/d/1-DAdOyMdO7Ir84W2ZBh28muBFCojyDPQ=w72",
    "yes-south-side-of-the-sky-instrumental": "https://lh3.googleusercontent.com/d/1XER7qHHH9mlLuJV6_8gwJaj4HJpthLNw=w72",
    "childish-gambino-sweatpants-instrumental": "https://lh3.googleusercontent.com/d/11dG3OvGDQxy9zAdm96QcXgRFiaUA9aRw=w72",
    "danny-brown-really-doe-instrumental": "https://lh3.googleusercontent.com/d/1WSks30xvKJGeneXdeSUqcG_QyKZrOz4o=w72",
    "geordie-greep-as-if-waltz-instrumental": "https://lh3.googleusercontent.com/d/1XObM_CBgtAh2u4TXSrx2_lc59w9dh_JC=w72",
    "jack-harlow-trade-places-instrumental": "https://lh3.googleusercontent.com/d/1CM4XE2GdXba-8IIXtFOV6wWuhPHnrjQm=w72",
    "jeff-buckley-lover-you-shouldve-come-over-instrumental": "https://lh3.googleusercontent.com/d/1frr9x_NakVfEperzh8D601xWMfdSr76A=w72",
    "king-crimson-red-instrumental": "https://lh3.googleusercontent.com/d/18Aq4nzVn12PKXHS2VzbXnls7rrnN43RK=w72",
    "the-marias-baby-one-more-time-instrumental": "https://lh3.googleusercontent.com/d/11YcbJnpZux4k-n50Z57TPq9cEFsqUeUr=w72",
    "the-marias-love-you-anyway-instrumental": "https://lh3.googleusercontent.com/d/1KQu6q7ewYX7kLeCsjHoMl_lNgvfMkI9q=w72",
    "c418-mellohi": "https://lh3.googleusercontent.com/d/1SB3tZ2FY2l8NW8_5vDRYbQhRrpfffbSN=w72",
    "momoe-yamaguchi-playback-part2-instrumental": "https://lh3.googleusercontent.com/d/16QcJTd0s3_LsOzatYlWy4dJCBlt93boM=w72",
    "the-ultraworld-instrumental": "https://lh3.googleusercontent.com/d/1c_nNFPdNqt_d6lAmemK8s4htM9dKVURv=w72",
    "jockstrap-acid-instrumental": "https://lh3.googleusercontent.com/d/13DvbKuXI_4Y3bRvMyAgGezVJOreQkEPU=w72",
    "jockstrap-the-city-instrumental": "https://lh3.googleusercontent.com/d/13DvbKuXI_4Y3bRvMyAgGezVJOreQkEPU=w72",
    "jackie-gleason-you-ve-changed-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-coquette-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-did-i-remember-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-guilty-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-it-s-the-talk-of-the-town-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-my-sin-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-it-was-so-beautiful-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-you-re-my-greatest-love-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-she-s-funny-that-way-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-all-by-myself-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-i-m-glad-there-is-you-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-you-and-the-night-and-the-music-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-dancing-in-the-dark-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-you-call-it-madness-but-i-call-it-love-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-take-me-in-your-arms-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-autumn-leaves-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-oo-what-you-do-to-me-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-lullaby-of-the-leaves-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-i-ve-got-my-love-to-keep-me-warm-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-the-third-man-theme-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-sweet-georgia-brown-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-five-foot-two-eyes-of-blue-has-anybody-seen-my-girl-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-september-song-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "jackie-gleason-i-can-t-believe-that-you-re-in-love-with-me-instrumental": "https://lh3.googleusercontent.com/d/16muqXMQzhOKc2_cz57uqv5e6YdUFk80A=w72",
    "sumireiro-no-namida-instrumental": "https://lh3.googleusercontent.com/d/1nYivGitEtGMdoMLA7FDOdJSVCao3mTdI=w72",
    "kruder-dorfmeister-swallowed-the-moon": "https://lh3.googleusercontent.com/d/143xIvCOnkpsDy_76P9Xxnno1S-qACR56=w72",
    "roy-budd-main-theme-carter-takes-a-train": "https://lh3.googleusercontent.com/d/18vGZ2pOqNhsSoJp-CpxP4WBdtgKIm7JE=w72",
    "tosca-suzuki": "https://lh3.googleusercontent.com/d/14lsPV76uB8wIWDGeutDYFDCn1bu0YKNr=w72",
    "tosca-ocean-beat": "https://lh3.googleusercontent.com/d/1AAZT0FUUnnOf-2voz-U_xNofAPuovEmf=w72",
    "portishead-all-mine": "https://lh3.googleusercontent.com/d/11jezfTguhtq2WiLSadpBNiUkPKdvbypB=w72",
      "betcover-iruka-shonen-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-himatsuri-no-odori-instrumental": "https://lh3.googleusercontent.com/d/1mhM6eIqI6p7vZorZLnENKybZh6Xrwy4n=w72",
    "betcover-fumei-no-kuni-instrumental": "https://lh3.googleusercontent.com/d/1mhM6eIqI6p7vZorZLnENKybZh6Xrwy4n=w72",
    "betcover-mexican-papa-instrumental": "https://lh3.googleusercontent.com/d/1mhM6eIqI6p7vZorZLnENKybZh6Xrwy4n=w72",
    "betcover-noboru-instrumental": "https://lh3.googleusercontent.com/d/1KaOngUx5thJWTknBGoQzTA-e4Ewt_ila=w72",
    "betcover-tokyo-instrumental": "https://lh3.googleusercontent.com/d/1KaOngUx5thJWTknBGoQzTA-e4Ewt_ila=w72",
    "betcover-toge-wo-nuite-aruku-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-popo-instrumental": "https://lh3.googleusercontent.com/d/1iA0Y0AyCVNmaUUYhBLMQDIYlE1lsLJ4C=w72",
    "betcover-chojin-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-kabe-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-ika-to-tako-no-samba-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-barabara-instrumental": "https://lh3.googleusercontent.com/d/1ni9y6Q7wAC_aiZVt0jqvdf4AjOfkFu0X=w72",
    "betcover-hane-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-suiei-kyoshitsu-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-sekai-wa-hiroi-yo-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-yumemichatta-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-chugakusei-instrumental": "https://lh3.googleusercontent.com/d/1NaOLTglPWhZgQYfVg1zkMc2rp2tJ9EK2=w72",
    "betcover-cosmo-instrumental": "https://lh3.googleusercontent.com/d/1aogNAbQ_tVcgs62dvJWA90ooDxRCgrmb=w72",
    "betcover-dance-no-wakusei-instrumental": "https://lh3.googleusercontent.com/d/1aogNAbQ_tVcgs62dvJWA90ooDxRCgrmb=w72",
    "betcover-umi-made-ikouze-instrumental": "https://lh3.googleusercontent.com/d/1aogNAbQ_tVcgs62dvJWA90ooDxRCgrmb=w72"
  };
  function jacketOf(t) { return JACKETS[t.id] || ""; }
  function trackOf(id) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
    return TRACKS[0];
  }
  function vol() { return (typeof bgmVol === "number" ? bgmVol : 0.55); }
  /* v5.49 (Shoma 01:14): ducking used to be only a fadeTo({}) --
     `on` stayed true, so the global tap listener (and zone
     switches, pageshow, in-flight track loads) restarted the
     BGM on the very next touch while Godzilla was roaring.
     Ducking is now a state, per source (godzilla / video):
     while any source holds it, nothing may start the BGM;
     releasing the last source restores the current zone. */
  var duckSources = {};
  function ducked() {
    for (var k in duckSources) if (duckSources[k]) return true;
    return false;
  }
  /* v7.322 (Shoma 2026-12-18 16:49): background playback
     on/off, saved per device. ON: leaving the app keeps
     the BGM playing (audio-session hold + mediaSession
     so iOS treats it as real playback). OFF: leaving
     stops it, as before.
     v7.461 (Shoma 2026-12-21 16:09): default OFF, both
     developer and public. Only a saved "1" is on, so a
     device that already chose keeps its choice and an
     unset device starts off. */
  function bgBackground() {
    try { return localStorage.getItem("damplow.bgmBackground.v1") === "1"; }
    catch (e) { return false; }
  }
  /* v7.330 (Shoma 2026-12-18 17:33): the on/off moved from
     settings > sound into the music panel itself, where
     tracks are picked. One setter for the panel buttons and
     HVBGM.setBackground; same per-device key, so the state
     chosen before the move carries over unchanged. */
  function setBackgroundValue(v) {
    try { localStorage.setItem("damplow.bgmBackground.v1", v ? "1" : "0"); }
    catch (e) {}
    if (!v && document.hidden) {
      if (window.HVHoldAudioSession) HVHoldAudioSession("bgmBackground", false);
      suspendBgm(true);
    }
    if (v && document.hidden && on && canPlay()) {
      if (window.HVHoldAudioSession) HVHoldAudioSession("bgmBackground", true);
      startBgm(true);
    }
    syncMediaSession(); sync();
  }
  function syncMediaSession() {
    try {
      if (!("mediaSession" in navigator)) return;
      var t = bgmVariantTrack(trackOf(currentId()),
        variantKindFor(trackOf(currentId())));
      if (window.MediaMetadata) {
        var art = jacketOf(t);
        navigator.mediaSession.metadata = new MediaMetadata({
          title: (t.title || "Damplow") +
            (t.sub ? " (" + t.sub + ")" : ""),
          artist: t.author || "Damplow",
          album: "Damplow",
          artwork: art ? [{ src: art, sizes: "72x72" }] : [] });
      }
      navigator.mediaSession.playbackState =
        (on && !stopped[zone] && !ducked()) ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", function () {
        on = true; if (canPlay()) startBgm(true); sync(); });
      navigator.mediaSession.setActionHandler("pause", function () {
        on = false; suspendBgm(); syncMediaSession(); sync(); });
    } catch (e) {}
  }
  function canPlay() {
    /* v6.28: Cancel on the Loading screen holds the boot
       music; nothing (watchdog included) restarts it until
       START is pressed again. */
    return !stopped[zone] && (!document.hidden || bgBackground()) && !ducked() &&
      !window.__damplowBootMusicHeld;
  }

  /* ---------- button + track list (old-Windows window) ---------- */
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "hv-kenney-btn win95-btn"; btn.id = "hvBgmBtn";
  btn.innerHTML = '<img alt="" width="24" height="24" style="image-rendering:pixelated;display:block" src="data:image/png;base64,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">';
  /* v7.222 (Shoma 2026-12-18 05:15): the new track may take
     seconds to arrive (relay fetch / cache read / decode),
     and the panel closes on pick. Since v7.330 the previous
     track keeps sounding through that load, and the load must
     still be visible until playback starts
     or fails. v7.236 (Shoma 06:12): not a spinning badge in
     the corner -- on this screen the speaker itself darkens
     along a circle. v7.237 (Shoma 06:13): the colour fills
     in gradually, turning round the centre of the speaker
     icon like a pie being coloured slice by slice, until
     the whole speaker is coloured in one turn
     (ui.css .hv-bgm-loadshade). */
  btn.insertAdjacentHTML("beforeend",
    '<span class="hv-bgm-loadshade" aria-hidden="true"></span>');
  var btnShadeEl = btn.querySelector(".hv-bgm-loadshade");
  /* The shade is the speaker silhouette itself (masked by the
     same icon image), revealed by a conic sector centred on
     the icon whose filled angle grows while loading: colour
     attaches gradually round the centre axis, a full turn
     in about 1.2s, then stays full while loading. */
  var shadeTimer = null, shadeAngle = 0, shadeDone = false;
  function paintShade() {
    if (!btnShadeEl) return;
    var img = btn.querySelector("img");
    if (!img || !img.src) return;
    var a = Math.min(shadeAngle, 360);
    var soft = Math.min(a + 14, 360);
    var g = "conic-gradient(from -90deg at 50% 50%," +
      " rgba(0,0,0,1) 0deg, rgba(0,0,0,1) " + a + "deg," +
      " rgba(0,0,0,0) " + soft + "deg," +
      " rgba(0,0,0,0) 360deg)";
    var m = 'url("' + img.src + '"), ' + g;
    btnShadeEl.style.webkitMaskImage = m;
    btnShadeEl.style.maskImage = m;
  }
  function syncShade(loading) {
    if (loading && !shadeTimer && !shadeDone) {
      shadeAngle = 0;
      paintShade();
      shadeTimer = setInterval(function () {
        if (document.hidden) return;
        shadeAngle = Math.min(360, shadeAngle + 15);
        paintShade();
        /* v7.368: one turn means the timer stops too. It used
           to repaint the full mask every 50ms for as long as
           loading lasted, next to the house render loop. */
        if (shadeAngle >= 360) {
          clearInterval(shadeTimer); shadeTimer = null;
          shadeDone = true;
        }
      }, 50);
    } else if (!loading) {
      if (shadeTimer) clearInterval(shadeTimer);
      shadeTimer = null; shadeDone = false;
      shadeAngle = 0;
    }
  }
  var panel = document.createElement("div");
  panel.id = "hvBgmPanel";
  panel.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);" +
    "bottom:calc(env(safe-area-inset-bottom,0px) + 150px);z-index:9998;width:min(320px,calc(100vw - 24px));" +
    "max-height:calc(100dvh - 190px);overflow-y:auto;-webkit-overflow-scrolling:touch;" +
    "display:none;color:#000;font-family:var(--win-font,'DotGothic16',sans-serif);" +
    "background:#c0c0c0;" +
    "border:1px solid;border-color:#dfdfdf #000 #000 #dfdfdf;" +
    "box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #808080,4px 4px 0 rgba(0,0,0,.35);" +
    "padding:2px;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;";
  panel.innerHTML =
    '<div style="display:flex;align-items:center;gap:6px;padding:3px 6px;color:#fff;' +
    'background:linear-gradient(90deg,#000080,#1084d0);font-size:14px;line-height:1.3">' +
    '<span style="flex:1">音楽</span>' +
    '<button type="button" id="hvBgmClose" aria-label="閉じる" style="width:20px;height:18px;padding:0;' +
    'font-family:inherit;font-size:12px;line-height:1;background:#c0c0c0;color:#000;cursor:pointer;' +
    'border:1px solid;border-color:#fff #000 #000 #fff;box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080">×</button></div>' +
    /* v7.285 (Shoma 2026-12-18 11:56): BGM volume bar at
       the very top of the house music panel, above search
       and the track list. It shares the one bgmVol value
       with settings > サウンド (setBgmVol saves it on the
       device and applies it at once); SE volume is separate
       and untouched. */
    '<div style="padding:6px 6px 2px">' +
    '<div style="display:flex;align-items:center;gap:6px;font-size:14px;line-height:1.3">' +
    '<span style="flex:1">BGM音量</span>' +
    '<span id="hvBgmVolVal"></span></div>' +
    '<input id="hvBgmVol" type="range" min="0" max="100" step="1" ' +
    'aria-label="BGM音量" style="width:100%;height:28px;margin:0;' +
    'accent-color:#000080;touch-action:pan-y"></div>' +
    '<div id="hvBgmBackground" style="display:flex;align-items:center;gap:4px;padding:2px 6px 4px">' +
    '<span style="flex:1;font-size:14px;line-height:1.3">バックグラウンド再生</span>' +
    '<button type="button" id="hvBgmBgOn" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オン</button>' +
    '<button type="button" id="hvBgmBgOff" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オフ</button></div>' +
    /* v7.333 (Shoma 2026-12-18 17:41): the needed parts of
       settings > sound also live here, where tracks are
       picked -- EQ (音質調節), sound on/off, manner-mode
       on/off -- folded away so the track list keeps its
       room. Every control reads/writes the same shared
       value as settings (setSoundOn / HVSetMannerMode /
       HVSetEQBand), so the two places never disagree and
       no second saved copy exists. */
    '<div style="padding:0 6px 2px"><button type="button" id="hvBgmSoundToggle" aria-expanded="false" ' +
    'style="width:100%;padding:6px 8px;font-family:inherit;font-size:14px;text-align:left;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">音質・サウンド ▸</button></div>' +
    '<div id="hvBgmSoundBody" style="display:none;padding:2px 6px 6px">' +
    '<div style="font-size:14px;line-height:1.3;padding:2px 0">イコライザー</div>' +
    '<div id="hvBgmEqRows"></div>' +
    '<div style="padding:4px 0 6px"><button type="button" id="hvBgmEqFlat" ' +
    'style="padding:6px 12px;font-family:inherit;font-size:13px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">フラットに戻す</button></div>' +
    '<div style="display:flex;align-items:center;gap:4px;padding:2px 0">' +
    '<span style="flex:1;font-size:14px;line-height:1.3">サウンド</span>' +
    '<button type="button" id="hvBgmSoundOn" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オン</button>' +
    '<button type="button" id="hvBgmSoundOff" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オフ</button></div>' +
    '<div style="display:flex;align-items:center;gap:4px;padding:2px 0">' +
    '<span style="flex:1;font-size:14px;line-height:1.3">マナーモードでも音を出す</span>' +
    '<button type="button" id="hvBgmMannerOn" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オン</button>' +
    '<button type="button" id="hvBgmMannerOff" aria-pressed="false" style="padding:6px 14px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">オフ</button></div>' +
    '</div>' +
    '<div style="padding:4px 4px 0"><input id="hvBgmSearch" type="search" placeholder="曲名・アーティストで検索" ' +
    'autocomplete="off" style="width:100%;box-sizing:border-box;padding:6px 8px;font-family:inherit;font-size:16px;' +
    'background:#fff;color:#000;border:1px solid;border-color:#808080 #fff #fff #808080;' +
    'box-shadow:inset 1px 1px 0 #000;outline:none"></div>' +
    '<div style="display:flex;gap:4px;padding:4px 4px 0">' +
    '<button type="button" id="hvBgmShuffle" style="flex:1;padding:7px 4px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">シャッフル</button>' +
    '<button type="button" id="hvBgmOrder" style="flex:1;padding:7px 4px;font-family:inherit;font-size:14px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">順番を決める</button></div>' +
    '<div id="hvBgmOrderBar" style="display:none;align-items:center;gap:4px;padding:4px 4px 0">' +
    '<span id="hvBgmOrderNote" style="flex:1;min-width:0;font-size:12px;line-height:1.35;color:#222"></span>' +
    '<button type="button" id="hvBgmOrderClear" style="padding:6px 8px;font-family:inherit;font-size:13px;cursor:pointer;' +
    'background:#c0c0c0;color:#000;border:1px solid;border-color:#fff #000 #000 #fff;' +
    'box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">全部消す</button>' +
    '<button type="button" id="hvBgmOrderPlay" style="padding:6px 8px;font-family:inherit;font-size:13px;cursor:pointer;' +
    'background:#000080;color:#fff;border:1px solid #000;box-shadow:inset 1px 1px 0 #1084d0;' +
    '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">この順で流す</button></div>' +
    '<div id="hvBgmLoading" role="status" aria-live="polite" ' +
    'style="display:none;align-items:center;gap:7px;padding:7px 8px 2px;' +
    'font-size:13px;line-height:1.35;color:#000"></div>' +
    '<div id="hvBgmList" style="padding:4px"></div>' +
    '<div id="hvBgmNote" style="padding:0 6px 5px;font-size:12px;color:#222;min-height:15px"></div>';
  document.body.appendChild(panel);
  var listEl = panel.querySelector("#hvBgmList");
  var loadingEl = panel.querySelector("#hvBgmLoading");
  var noteEl = panel.querySelector("#hvBgmNote");
  var searchEl = panel.querySelector("#hvBgmSearch");
  var searchQuery = "";
  var expandedArtists = {};
  var volEl = panel.querySelector("#hvBgmVol");
  var volValEl = panel.querySelector("#hvBgmVolVal");
  function syncVolume() {
    if (!volEl) return;
    var pct = Math.round(vol() * 100);
    if (document.activeElement !== volEl) volEl.value = pct;
    if (volValEl) volValEl.textContent = pct + "%";
  }
  if (volEl) volEl.addEventListener("input", function () {
    /* one shared value: setBgmVol (app-diary.js) saves
       diaryStandalone.bgmVol.v1 and calls HVBGM.setVolume,
       so playback changes at once and survives reload;
       the settings slider reads the same bgmVol. Changing
       volume never starts/stops a track by itself. */
    if (typeof setBgmVol === "function") setBgmVol(volEl.value);
    else {
      var v = Math.min(100, Math.max(0, +volEl.value || 0)) / 100;
      try { localStorage.setItem("diaryStandalone.bgmVol.v1",
        String(v)); } catch (e) {}
      if (window.HVBGM && window.HVBGM.setVolume)
        window.HVBGM.setVolume(v);
    }
    if (volValEl) volValEl.textContent =
      Math.round(vol() * 100) + "%";
  });
  if (searchEl) searchEl.addEventListener("input", function () {
    searchQuery = searchEl.value.trim().toLowerCase();
    renderList();
  });
  var bgOnEl = panel.querySelector("#hvBgmBgOn");
  var bgOffEl = panel.querySelector("#hvBgmBgOff");
  function syncBackground() {
    var bgOn = bgBackground();
    [[bgOnEl, bgOn], [bgOffEl, !bgOn]].forEach(function (pair) {
      var el = pair[0]; if (!el) return;
      el.setAttribute("aria-pressed", pair[1] ? "true" : "false");
      el.style.background = pair[1] ? "#000080" : "#c0c0c0";
      el.style.color = pair[1] ? "#fff" : "#000";
      el.style.borderColor = pair[1] ? "#000" : "#fff #000 #000 #fff";
      el.style.boxShadow = pair[1]
        ? "inset 1px 1px 0 #1084d0"
        : "inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080";
    });
  }
  if (bgOnEl) bgOnEl.addEventListener("click", function () {
    audioUnlocked = true; setBackgroundValue(true);
    noteEl.textContent = "バックグラウンド再生オン：アプリを離れてもBGMが続くよ";
  });
  if (bgOffEl) bgOffEl.addEventListener("click", function () {
    audioUnlocked = true; setBackgroundValue(false);
    noteEl.textContent = "バックグラウンド再生オフ：アプリを離れたらBGMが止まるよ";
  });
  var soundToggleEl = panel.querySelector("#hvBgmSoundToggle");
  var soundBodyEl = panel.querySelector("#hvBgmSoundBody");
  var soundOpen = false;
  if (soundToggleEl) soundToggleEl.addEventListener("click", function () {
    soundOpen = !soundOpen;
    if (soundBodyEl) soundBodyEl.style.display = soundOpen ? "block" : "none";
    soundToggleEl.setAttribute("aria-expanded", soundOpen ? "true" : "false");
    soundToggleEl.textContent = soundOpen ? "音質・サウンド ▾" : "音質・サウンド ▸";
    if (soundOpen) syncSoundSection();
  });
  /* EQ rows built from the shared band list so labels and
     order always match settings. */
  var eqRowsEl = panel.querySelector("#hvBgmEqRows");
  var eqSliderEls = [], eqValEls = [];
  if (eqRowsEl && window.HVEQBands) {
    window.HVEQBands().forEach(function (b, i) {
      var row = document.createElement("div");
      row.innerHTML =
        '<div style="display:flex;align-items:center;gap:6px;font-size:13px;line-height:1.3">' +
        '<span style="flex:1"></span><span></span></div>' +
        '<input type="range" min="-12" max="12" step="1" ' +
        'style="width:100%;height:24px;margin:0;accent-color:#000080;touch-action:pan-y">';
      row.firstChild.firstChild.textContent = b.label;
      var val = row.firstChild.lastChild;
      var sl = row.querySelector("input");
      sl.id = "hvEqSlider" + i; val.id = "hvEqVal" + i;
      sl.setAttribute("aria-label", "イコライザー " + b.label);
      sl.addEventListener("input", function () {
        if (window.HVSetEQBand) window.HVSetEQBand(i, sl.value);
        syncSoundSection();
      });
      eqRowsEl.appendChild(row);
      eqSliderEls.push(sl); eqValEls.push(val);
    });
  }
  var eqFlatEl = panel.querySelector("#hvBgmEqFlat");
  if (eqFlatEl) eqFlatEl.addEventListener("click", function () {
    if (window.HVResetEQ) window.HVResetEQ();
    syncSoundSection();
    noteEl.textContent = "イコライザーをフラットに戻したよ";
  });
  var soundOnEl = panel.querySelector("#hvBgmSoundOn");
  var soundOffEl = panel.querySelector("#hvBgmSoundOff");
  if (soundOnEl) soundOnEl.addEventListener("click", function () {
    if (typeof setSoundOn === "function") setSoundOn(true);
    syncSoundSection();
  });
  if (soundOffEl) soundOffEl.addEventListener("click", function () {
    if (typeof setSoundOn === "function") setSoundOn(false);
    syncSoundSection();
  });
  var mannerOnEl = panel.querySelector("#hvBgmMannerOn");
  var mannerOffEl = panel.querySelector("#hvBgmMannerOff");
  if (mannerOnEl) mannerOnEl.addEventListener("click", function () {
    if (window.HVSetMannerMode) window.HVSetMannerMode(true);
    syncSoundSection();
  });
  if (mannerOffEl) mannerOffEl.addEventListener("click", function () {
    if (window.HVSetMannerMode) window.HVSetMannerMode(false);
    syncSoundSection();
  });
  function paintSegBtn(el, pressed) {
    if (!el) return;
    el.setAttribute("aria-pressed", pressed ? "true" : "false");
    el.style.background = pressed ? "#000080" : "#c0c0c0";
    el.style.color = pressed ? "#fff" : "#000";
    el.style.borderColor = pressed ? "#000" : "#fff #000 #000 #fff";
    el.style.boxShadow = pressed
      ? "inset 1px 1px 0 #1084d0"
      : "inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080";
  }
  function syncSoundSection() {
    var snd = (typeof soundOn === "undefined") ? true : !!soundOn;
    paintSegBtn(soundOnEl, snd);
    paintSegBtn(soundOffEl, !snd);
    var man = window.HVMannerMode ? !!window.HVMannerMode() : true;
    paintSegBtn(mannerOnEl, man);
    paintSegBtn(mannerOffEl, !man);
    if (window.HVEQGains) {
      var gains = window.HVEQGains();
      (eqSliderEls || []).forEach(function (sl, i) {
        var g = gains[i] || 0;
        if (document.activeElement !== sl) sl.value = g;
        if (eqValEls[i])
          eqValEls[i].textContent = (g > 0 ? "+" : "") + Math.round(g) + "dB";
      });
    }
  }
  var shuffleEl = panel.querySelector("#hvBgmShuffle");
  var orderEl = panel.querySelector("#hvBgmOrder");
  var orderBarEl = panel.querySelector("#hvBgmOrderBar");
  var orderNoteEl = panel.querySelector("#hvBgmOrderNote");
  if (shuffleEl) shuffleEl.addEventListener("click", function () {
    audioUnlocked = true;
    orderEditing = false;
    bgmMode = (bgmMode === "shuffle") ? "loop" : "shuffle";
    saveBgmMode(); applyLoopMode();
    noteEl.textContent = bgmMode === "shuffle"
      ? "シャッフル再生：曲が終わるたびに次の曲へ変わるよ"
      : "シャッフルをやめたよ（同じ曲が繰り返される）";
    sync();
    /* pressing shuffle while stopped starts shuffle playback
       right away instead of only arming the next track end */
    if (bgmMode === "shuffle" && (!on || stopped[zone])) {
      var pick = bgmNextShuffleId(currentId(),
        visibleTracks().map(function (t) { return t.id; }), Math.random);
      if (pick) selectTrack(pick, zone, true);
    }
  });
  if (orderEl) orderEl.addEventListener("click", function () {
    audioUnlocked = true;
    orderEditing = !orderEditing;
    if (orderEditing) noteEl.textContent = "";
    sync();
  });
  var orderClearEl = panel.querySelector("#hvBgmOrderClear");
  if (orderClearEl) orderClearEl.addEventListener("click", function () {
    /* clearing in normal display clears only what is
       visible there; hidden devOnly entries stay saved */
    bgmQueue = bgmQueue.filter(function (id) {
      return !trackVisible(trackOf(id));
    });
    saveBgmMode(); sync();
  });
  var orderPlayEl = panel.querySelector("#hvBgmOrderPlay");
  if (orderPlayEl) orderPlayEl.addEventListener("click", function () {
    audioUnlocked = true;
    if (!effectiveQueue().length) {
      noteEl.textContent = "先にアルバムを押して曲を並べてね";
      return;
    }
    bgmMode = "order"; orderEditing = false;
    saveBgmMode(); applyLoopMode();
    var first = effectiveQueue()[0];
    var fp = players[playbackKeyFor(first)];
    if (fp && fp.audio) { try { fp.audio.currentTime = 0; } catch (e) {} }
    selectTrack(first);
  });
  /* v5.59: group by artist (first-appearance order), filtered by
     the search box (title / artist). */
  function groupedTracks() {
    var groups = [], byAuthor = {};
    visibleTracks().forEach(function (t) {
      if (searchQuery &&
          t.title.toLowerCase().indexOf(searchQuery) < 0 &&
          t.author.toLowerCase().indexOf(searchQuery) < 0 &&
          "通常 インスト instrumental".indexOf(searchQuery) < 0) return;
      if (!byAuthor[t.author]) { byAuthor[t.author] = []; groups.push(t.author); }
      byAuthor[t.author].push(t);
    });
    return groups.map(function (a) { return { author: a, tracks: byAuthor[a] }; });
  }

  function sync() {
    var t = trackOf(currentId());
    var lt = (loadingId && trackVisible(trackOf(loadingId)))
      ? trackOf(loadingId) : null;
    var label = lt ? "音楽：「" + lt.title + "」を読み込み中" :
      lastLoadError ? "音楽：" + lastLoadError :
      "音楽：" + t.title + (on ? "" : "（止まってる）") +
      (bgmMode === "shuffle" ? "（シャッフル）" :
       bgmMode === "order" ? "（決めた順番）" : "");
    btn.setAttribute("aria-label", label); btn.title = label;
    btn.classList.toggle("on", on);
    btn.classList.toggle("hv-bgm-loading", !!lt);
    btn.setAttribute("aria-busy", lt ? "true" : "false");
    if (btnShadeEl) btnShadeEl.style.display = lt ? "block" : "none";
    syncShade(!!lt);
    btn.setAttribute("aria-pressed", listOpen ? "true" : "false");
    syncVolume();
    syncBackground();
    syncSoundSection();
    if (loadingEl) {
      if (lt) {
        /* v7.239 (Shoma 06:14): the spinning mark itself sits
           on the album jacket in the list below; this line is
           just the words. */
        loadingEl.innerHTML = '<span></span>';
        loadingEl.lastChild.textContent =
          "「" + lt.title + "」" +
          (bgmKeyVariant(loadingKey) === "instrumental"
            ? "（インスト）" : "（通常）") + "を読み込み中…";
        loadingEl.style.display = "flex";
      } else {
        loadingEl.innerHTML = "";
        loadingEl.style.display = "none";
      }
    }
    renderList();
    /* settings BGM list mirrors the same spinner; it listens
       for this instead of polling or re-rendering wholesale */
    try {
      document.dispatchEvent(new CustomEvent("damplow-bgm-state"));
    } catch (e) {}
  }
  function renderList() {
    if (!listOpen) return;
    var shuffleOn = bgmMode === "shuffle" && !orderEditing;
    shuffleEl.style.background = shuffleOn ? "#000080" : "#c0c0c0";
    shuffleEl.style.color = shuffleOn ? "#fff" : "#000";
    shuffleEl.setAttribute("aria-pressed", shuffleOn ? "true" : "false");
    var orderOn = orderEditing || bgmMode === "order";
    orderEl.style.background = orderOn ? "#000080" : "#c0c0c0";
    orderEl.style.color = orderOn ? "#fff" : "#000";
    orderEl.setAttribute("aria-pressed", orderOn ? "true" : "false");
    orderBarEl.style.display = orderEditing ? "flex" : "none";
    if (orderEditing) {
      orderNoteEl.textContent = "アルバムを押した順に並ぶよ" +
        (effectiveQueue().length ? "（" + effectiveQueue().length + "曲）" : "") +
        "。もう一度押すと外れる";
    }
    var html = "";
    var groups = groupedTracks();
    if (!groups.length) {
      html += '<div style="padding:10px 8px;font-size:14px;color:#222">見つからなかった</div>';
    }
    groups.forEach(function (g) {
      var hasCurrent = g.tracks.some(function (t) { return t.id === currentId(); });
      var hasLoading = g.tracks.some(function (t) { return t.id === loadingId; });
      /* v7.239: the group holding the loading track opens by
         itself, so the album (and its spinner) is visible. */
      var artistOpen = hasLoading ||
        bgmArtistOpen(expandedArtists, g.author, searchQuery);
      var queuedHere = g.tracks.filter(function (t) {
        return effectiveQueue().indexOf(t.id) >= 0;
      }).length;
      html += '<button type="button" data-artist="' + encodeURIComponent(g.author) + '" ' +
        'aria-expanded="' + (artistOpen ? 'true' : 'false') + '" ' +
        'style="display:flex;align-items:center;gap:6px;width:100%;text-align:left;' +
        'margin:8px 0 4px;padding:7px 8px;font-family:inherit;font-size:14px;font-weight:bold;' +
        'color:#fff;background:linear-gradient(90deg,#000080,#1084d0);cursor:pointer;' +
        'border:1px solid #000;box-shadow:inset 1px 1px 0 #1084d0;' +
        '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">' +
        '<span style="flex:1;min-width:0">' + g.author +
        (hasCurrent && on && !artistOpen ? ' ▶' : '') +
        ((orderEditing || bgmMode === "order") && queuedHere && !artistOpen
          ? ' <span style="font-size:12px;font-weight:normal">（' + queuedHere + '曲）</span>' : '') +
        '</span><span aria-hidden="true">' + (artistOpen ? '▾' : '▸') + '</span></button>';
      if (!artistOpen) return;
      g.tracks.forEach(function (t) {
      var cur = t.id === currentId();
      var qIndex = effectiveQueue().indexOf(t.id);
      var queued = qIndex >= 0 && (orderEditing || bgmMode === "order");
      /* v7.239 (Shoma 06:14): グルグルはボタンの中のアルバム
         のところ -- the spinner sits on the album jacket at
         the right of the row, not in this left-hand mark.
         Only a track with no jacket keeps the mark spinner. */
      var jacket = jacketOf(t);
      var mark = (loadingId === t.id && !jacket)
        ? '<span class="hv-bgm-spinner' + (cur ? ' hv-bgm-spinner-light' : '') +
          '" role="status" aria-label="読み込み中"></span>' :
        (orderEditing && qIndex >= 0 ? String(qIndex + 1) :
         cur && on ? "▶" :
         queued ? String(qIndex + 1) : "♪");
      var kinds = bgmVariantKinds(t);
      var chosenKind = variantKindFor(t);
      var bothKinds = kinds.length > 1 &&
        kinds.every(function (kind) {
          return bgmVariantVisible(t, kind, developerMode());
        });
      var subLabel = bothKinds
        ? (t.sub && t.sub !== "Instrumental" ? t.sub : "")
        : t.instrumentalOnly ? "元々インスト"
        : kinds[0] === "instrumental" ? "インストのみ" : "通常のみ";
      if (!bothKinds && t.sub && t.sub !== "Instrumental")
        subLabel = t.sub + "・" + subLabel;
      /* v7.366 (Shoma 2026-12-19 06:50): switch inside the card.
         Shoma 2026-12-19 10:55: the two-button 通常/インスト
         switch becomes one "Vo." button left of the jacket;
         pressing toggles vocal on (normal) / off
         (instrumental). Pressed + navy = vocal on, muted +
         slash = vocal off. */
      html += '<div class="hv-bgm-track-card' +
        ((cur || (orderEditing && qIndex >= 0)) ? ' is-current' : '') + '">' +
        '<div class="hv-bgm-track-body">' +
        '<button type="button" class="hv-bgm-track-main" data-track="' + t.id + '"' +
        (loadingId === t.id ? ' aria-busy="true"' : '') + '>' +
        '<span style="flex:0 0 18px;text-align:center">' + mark + '</span>' +
        '<span style="flex:1;min-width:0">' + t.title +
        (subLabel ? ' <span style="font-size:12px;opacity:.8">(' + subLabel + ')</span>' : '') +
        '<br><span style="font-size:12px;opacity:.8">' + t.author + '</span></span>' +
        '</button>' +
        '</div>' +
        (bothKinds
          ? '<button type="button" class="hv-bgm-vo-btn" data-variant-track="' +
            t.id + '" data-variant-kind="' +
            (chosenKind === "normal" ? "instrumental" : "normal") +
            '" aria-pressed="' +
            (chosenKind === "normal" ? 'true' : 'false') +
            '" aria-label="' + t.title + ' のボーカル' +
            (chosenKind === "normal" ? '有り。押すと無しになる' :
              '無し。押すと有りになる') +
            '" title="ボーカル有り／無し">Vo.</button>'
          : '') +
        (jacket ? '<span class="hv-bgm-jacket">' +
          '<img alt="" loading="lazy" width="44" height="44" src="' + jacket + '" ' +
          'onerror="this.style.display=\'none\'">' +
          (loadingId === t.id
            ? '<span class="hv-bgm-jacket-spin" role="status" aria-label="読み込み中">' +
              '<span class="hv-bgm-spinner hv-bgm-spinner-light" aria-hidden="true"></span></span>'
            : '') +
          '</span>' : '') +
        '</div>';
      });
    });
    if (!orderEditing) html += '<button type="button" data-track="__stop" style="display:flex;align-items:center;gap:8px;width:100%;' +
      'text-align:left;padding:7px 8px;font-family:inherit;font-size:15px;line-height:1.35;cursor:pointer;' +
      'background:#c0c0c0;color:#000;' +
      'border:1px solid;border-color:#fff #000 #000 #fff;box-shadow:inset 1px 1px 0 #dfdfdf,inset -1px -1px 0 #808080;' +
      '-webkit-touch-callout:none;user-select:none;touch-action:manipulation">' +
      '<span style="flex:0 0 18px;text-align:center">■</span><span style="flex:1">止める</span></button>';
    listEl.innerHTML = html;
    Array.prototype.forEach.call(listEl.querySelectorAll("button[data-artist]"), function (b) {
      b.addEventListener("click", function () {
        expandedArtists = bgmToggleArtist(expandedArtists,
          decodeURIComponent(b.getAttribute("data-artist")));
        renderList();
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll("button[data-track]"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-track");
        if (id === "__stop") { stopBgm(); setList(false); return; }
        if (orderEditing) {
          bgmQueue = bgmToggleQueue(bgmQueue, id);
          saveBgmMode(); sync(); return;
        }
        selectTrack(id);
      });
    });
    Array.prototype.forEach.call(
      listEl.querySelectorAll("button[data-variant-track]"), function (b) {
        b.addEventListener("click", function () {
          setVariant(b.getAttribute("data-variant-track"),
            b.getAttribute("data-variant-kind"));
        });
      });
  }
  function setList(open) {
    listOpen = !!open;
    if (listOpen) {
      expandedArtists = {};
      if (searchQuery) { searchQuery = ""; searchEl.value = ""; }
    }
    panel.style.display = listOpen ? "block" : "none";
    if (!listOpen) { noteEl.textContent = ""; orderEditing = false; }
    sync();
  }
  btn.addEventListener("click", function () { setList(!listOpen); });
  var closeEl = panel.querySelector("#hvBgmClose");
  if (closeEl) closeEl.addEventListener("click", function () { setList(false); });
  document.addEventListener("pointerdown", function (e) {
    if (!listOpen) return;
    if (panel.contains(e.target) || btn.contains(e.target)) return;
    setList(false);
  }, true);
  bar.appendChild(btn);

  /* ---------- audio graph (era chain, one gain per track) ---------- */
  function ensureCtx() {
    /* Called synchronously inside tap handlers so the context is
       created/resumed within the user gesture (iOS only lets it run
       then). Safe to call repeatedly. */
    if (window.HVApplyAudioSession) window.HVApplyAudioSession();
    if (!bgmCtx) {
      try {
        /* v6.28: START already plays the prepared home track
           through a boot-built era chain. Adopt that context
           and chain (never capture the element twice), and
           splice EQ/FX in front of it below. */
        var bm = window.__damplowBootMusic;
        if (bm && !bm.invalid && bm.ensureGraph) bm.ensureGraph();
        var era;
        if (bm && !bm.invalid && bm.ctx && bm.eraInput) {
          bgmCtx = bm.ctx;
          era = { input: bm.eraInput, output: null };
        } else {
          bgmCtx = window.HVEraContext();
          era = window.HVEraAudio(bgmCtx);
          era.output.connect(bgmCtx.destination);
        }
        /* v5.73: BGM equaliser in front of the era chain, so
           tone shaping and the muffle coexist (EQ first, era
           band-limit last). Players connect to the EQ input;
           everything downstream is unchanged. */
        var eq = window.HVEQAudio ? window.HVEQAudio(bgmCtx) : null;
        var fx = window.HVFXAudio ? window.HVFXAudio(bgmCtx) : null;
        if (fx) fx.output.connect(era.input);
        if (eq) { eq.output.connect(fx ? fx.input : era.input); bgmEraInput = eq.input; }
        else bgmEraInput = fx ? fx.input : era.input;
        if (bm && !bm.invalid && bm.gain && !bm.eqSpliced) {
          try { bm.gain.disconnect(); } catch (e) {}
          bm.gain.connect(bgmEraInput);
          bm.eqSpliced = true; bm.eqInput = bgmEraInput;
        }
        /* v5.70: the moment the context starts running, pull any
           already-playing element into the era chain. */
        bgmCtx.onstatechange = function () {
          /* v5.81 (Shoma 12:42): sound sometimes vanished until
             the next tap. iOS moves the context to suspended /
             interrupted on route/session changes; nothing used
             to bring it back. React at once while visible. */
          if (bgmCtx.state !== "running") {
            /* v6.93: the context is shared with the theme,
               roar and alerts -- bring it back even while
               the BGM itself is ducked under them. */
            if (!document.hidden || bgBackground()) {
              try { var _rp = bgmCtx.resume();
                if (_rp && _rp.catch) _rp.catch(function () {}); }
              catch (e) {}
            }
            if (on && canPlay()) {
              setTimeout(function () { healAudio(); }, 120);
              setTimeout(function () { healAudio(); }, 700);
            }
            return;
          }
          Object.keys(players).forEach(function (id) {
            var q = players[id];
            if (!q.audio) return;
            if (q.routed) applyLevel(q);
            else reroutePlayer(q);
          });
        };
      } catch (e) { bgmCtx = null; bgmEraInput = null; return null; }
    }
    if (bgmCtx.state !== "running") {
      var pr = bgmCtx.resume();
      if (pr && pr.catch) pr.catch(function () {});
    }
    return bgmCtx;
  }
  function resumeCtx() {
    if (!bgmCtx || bgmCtx.state === "running") return Promise.resolve();
    return Promise.race([
      Promise.resolve(bgmCtx.resume()).catch(function () {}),
      new Promise(function (r) { setTimeout(r, 350); })
    ]);
  }
  function routePlayer(p) {
    /* v5.71 (Shoma 2026-12-15 10:43: the muffle is not off,
       but the highs still pierce -- v5.70 retry did not fix
       it). Root rethink: the era lowpass itself is strong
       (fc 3.6kHz, Q 0.3: about -10dB at 3.6kHz, -17dB at
       7kHz, -21dB at 10kHz), so filtered sound cannot
       pierce. What pierces is a RAW copy of the element
       leaking alongside the filtered one. That happens when
       createMediaElementSource captures an element that is
       ALREADY playing (the reopen path: element starts raw
       because routePlayer refused a suspended context, then
       v5.70 routed it mid-play) -- on iOS the element's own
       direct output is not reliably muted in that case, and
       routePlayer had just set audio.volume = 1, so the raw
       leak is at full volume over the filtered path. Picking
       a track by tap sounded right because the context was
       already running and capture happened before play().
       Fix, at the path level: capture ALWAYS happens while
       the element is paused, before any play(), and routing
       no longer refuses a suspended context (a suspended
       context is silent, never raw; it starts sounding,
       filtered only, when a tap resumes it). An element
       caught playing raw is paused, captured, then resumed
       from the same position. No raw interim, ever. */
    if (!p || !p.audio || p.routed) return !!(p && p.routed);
    if (p.routeFailed || !bgmCtx || !bgmEraInput) return false;
    if (!p.audio.paused) return false; /* never capture mid-play */
    try {
      p.gain = bgmCtx.createGain();
      p.gain.gain.value = p.level;
      p.gain.connect(bgmEraInput);
      var node = bgmCtx.createMediaElementSource(p.audio);
      p.srcNode = node; /* v5.86: kept so dispose can disconnect */
      node.connect(p.gain);
      p.audio.volume = 1;
      p.routed = true;
      return true;
    } catch (e) {
      /* One source per element, ever: a throw here means this
         element can never be filtered. Mark it so retries do
         not throw forever; playback falls back to raw rather
         than silence. */
      p.routeFailed = true;
      if (p.gain) { try { p.gain.disconnect(); } catch (e2) {} p.gain = null; }
      return false;
    }
  }
  function reroutePlayer(p) {
    /* Capture an element that is playing raw: pause first
       (position is kept), capture, resume if it was audible. */
    if (!p || !p.audio || p.routed || p.routeFailed) return !!(p && p.routed);
    var wasPlaying = !p.audio.paused;
    if (wasPlaying) p.audio.pause();
    var ok = routePlayer(p);
    applyLevel(p);
    if (wasPlaying && p.level > 0.001 && canPlay()) {
      var pr = p.audio.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
    return ok;
  }
  var routeTimer = null;
  function ensureRouted(p) {
    if (p && p.audio && reroutePlayer(p)) return;
    if (!bgmCtx || routeTimer) return;
    var tries = 0;
    routeTimer = setInterval(function () {
      tries++;
      ensureCtx();
      var pending = false;
      Object.keys(players).forEach(function (id) {
        var q = players[id];
        if (q.audio && !q.routed && !q.routeFailed) {
          if (!reroutePlayer(q)) pending = true;
        }
      });
      if (!pending || tries > 240) { /* ~60s cap; next tap re-arms */
        clearInterval(routeTimer); routeTimer = null;
      }
    }, 250);
  }
  function applyLevel(p) {
    if (!p || !p.audio) return; /* still loading: nothing to set yet */
    if (p.routed && p.gain) p.gain.gain.value = p.level;
    else p.audio.volume = Math.min(1, Math.max(0, p.level));
  }
  /* Crossfade every playing player toward its target level.
     targets: {id: level}; players not listed fade to 0 and pause. */
  function fadeTo(targets, ms) {
    var gen = ++fadeGen;
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    var starts = {};
    Object.keys(players).forEach(function (id) { starts[id] = players[id].level; });
    var t0 = Date.now();
    function step() {
      if (gen !== fadeGen) return;
      var k = ms > 0 ? Math.min(1, (Date.now() - t0) / ms) : 1;
      var e = k * k * (3 - 2 * k); /* smoothstep */
      Object.keys(players).forEach(function (id) {
        var p = players[id];
        var target = (id in targets) ? targets[id] : 0;
        p.level = starts[id] + (target - starts[id]) * e;
        applyLevel(p);
        if (k >= 1 && target === 0 && p.audio && !p.audio.paused) p.audio.pause();
      });
      if (k >= 1 && fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
      if (k >= 1) prunePlayers(Object.keys(targets));
    }
    step();
    if (ms > 0) fadeTimer = setInterval(step, 50);
  }

  /* v5.86 (stability first): players used to accumulate
     forever -- every track ever picked kept its Audio
     element, blob URL and decoded buffer resident next
     to the 3D world. Keep only the home/away selections
     and whatever is fading; dispose the rest properly
     (pause, disconnect, revoke blob URL, drop src). A
     disposed track reloads from Cache Storage on pick. */
  function disposePlayer(id) {
    var p = players[id];
    if (!p) return;
    delete players[id];
    if (p.bootMusic && window.__damplowBootMusic) {
      var bm = window.__damplowBootMusic;
      bm.adopted = false; bm.adoptedId = null;
      bm.invalid = true; bm.ready = false;
    }
    try { if (p.gain) p.gain.disconnect(); } catch (e) {}
    try { if (p.srcNode) p.srcNode.disconnect(); } catch (e) {}
    if (p.audio) {
      try { p.audio.pause(); } catch (e) {}
      try { p.audio.removeAttribute("src"); p.audio.load(); } catch (e) {}
    }
    if (p.url && p.url.indexOf("blob:") === 0) {
      try { URL.revokeObjectURL(p.url); } catch (e) {}
    }
  }
  function prunePlayers(keep) {
    var keepSet = {};
    (keep || []).forEach(function (id) { if (id) keepSet[id] = 1; });
    keepSet[playbackKeyFor(homeId)] = 1;
    keepSet[playbackKeyFor(awayId)] = 1;
    if (recentId) keepSet[recentId] = 1;
    Object.keys(players).forEach(function (id) {
      if (!keepSet[id] && !players[id].promise) disposePlayer(id);
    });
  }

  /* ---------- track loading ---------- */
  function b64ToBlob(b64) {
    /* Decode in 1M-char slices (multiple of 4), yielding
       between slices, no data: URL, no whole-file binary
       string -- a multi-MB base64 track must never exist
       in several full copies at once next to the 3D world. */
    return new Promise(function (resolve, reject) {
      var parts = [], i = 0, SLICE = 1048576;
      (function step() {
        try {
          var end = Math.min(b64.length, i + SLICE);
          var bin = atob(b64.slice(i, end));
          var bytes = new Uint8Array(bin.length);
          for (var k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
          parts.push(bytes);
          i = end;
          if (i < b64.length) { setTimeout(step, 0); return; }
          resolve(new Blob(parts, { type: "audio/mpeg" }));
        } catch (e) { reject(e); }
      })();
    });
  }
  function b64ToUrl(b64) {
    return b64ToBlob(b64).then(function (b) { return URL.createObjectURL(b); });
  }
  /* v7.440 (Shoma 2026-12-19 23:29, Musilabo chat): BGM streams.
     Press a track and it starts at once: audio lives as mp3 files
     in a private R2 bucket behind the damplow-bgm-stream Worker,
     which honours Range requests, so playback begins while the
     rest downloads. Developer-only tracks need a signed URL:
     HMAC-SHA256 over "<name>.<exp>" keyed with the relay secret
     this device already holds -- the secret itself never travels
     in a URL. Public (friend-visible) tracks stream unsigned,
     the same exposure musilabo-public already gives those files.
     The old base64-JSON relay load stays only as a fallback if
     streaming fails. New tracks are added as mp3 files the same
     way (standing rule; see app-bgm-tracks.js header). */
  var BGM_STREAM_BASE = "https://damplow-bgm-stream.absol-lab.workers.dev/bgm/";
  function streamNameFor(track) {
    if (!track) return null;
    if (track.id === "danube") return "damplow-bgm-danube.mp3";
    if (!track.file) return null;
    return track.file.replace(/\.json$/, ".mp3");
  }
  function streamSecret() {
    try {
      if (typeof relayCfg === "function") {
        var c = relayCfg();
        if (c && c.secret) return c.secret;
      }
      var r = JSON.parse(localStorage.getItem("diaryStandalone.relay") || "null");
      if (r && r.secret) return r.secret;
    } catch (e) {}
    return null;
  }
  /* Audio session (Shoma 2026-12-20): every track needs a
     registered-device session token issued by musilabo-public
     (only Shoma and Shuta devices can register; registration UI
     lives in 33RPM その他 > 音源の端末登録). Same origin, so the
     token in localStorage is shared between the two apps. A
     device holding the relay secret auto-registers as owner.
     No session = no stream (legacy relay load still needs the
     secret, so friend devices get no BGM audio). */
  var AUDIO_SESSION_KEY = "audio.session.v1";
  function audioSessionToken() {
    try { return localStorage.getItem(AUDIO_SESSION_KEY) || ""; }
    catch (e) { return ""; }
  }
  function hexOf(buf) {
    return Array.prototype.map.call(new Uint8Array(buf),
      function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  var enrollPromise = null;
  function ensureAudioSession() {
    if (audioSessionToken()) return Promise.resolve(true);
    if (enrollPromise) return enrollPromise;
    var secret = streamSecret();
    if (!secret || !window.crypto || !crypto.subtle)
      return Promise.resolve(false);
    enrollPromise = (function () {
      var bytes = new Uint8Array(32); crypto.getRandomValues(bytes);
      var token = hexOf(bytes);
      var enc = new TextEncoder();
      return crypto.subtle.digest("SHA-256", enc.encode(token))
        .then(function (hashBuf) {
          var tokenHash = hexOf(hashBuf);
          return crypto.subtle.importKey("raw", enc.encode(secret),
            { name: "HMAC", hash: "SHA-256" }, false, ["sign"])
            .then(function (key) {
              return crypto.subtle.sign("HMAC", key,
                enc.encode("enroll-owner." + tokenHash));
            }).then(function (mac) {
              return fetch("https://musilabo-public.absol-lab.workers.dev/auth/enroll-owner", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ tokenHash: tokenHash,
                  proof: hexOf(mac), label: "Damplow" })
              });
            });
        }).then(function (res) {
          return res.json().then(function (j) {
            if (!res.ok || !j || !j.ok) throw new Error("enroll");
            try {
              localStorage.setItem(AUDIO_SESSION_KEY, token);
              localStorage.setItem("audio.session.user.v1", j.user || "shoma");
            } catch (e) {}
            return true;
          });
        }).catch(function () { return false; })
        .then(function (ok) { enrollPromise = null; return ok; });
    })();
    return enrollPromise;
  }
  function streamUrlFor(track) {
    var name = streamNameFor(track);
    if (!name) return Promise.resolve(null);
    var st = audioSessionToken();
    if (st) return Promise.resolve(BGM_STREAM_BASE + name + "?st=" + st);
    return ensureAudioSession().then(function (ok) {
      var t = audioSessionToken();
      return (ok && t) ? BGM_STREAM_BASE + name + "?st=" + t : null;
    });
  }
  function loadDanubeEmbedded() {
    return (window.HV_BGM_B64
      ? Promise.resolve()
      : fetch("hv-bgm-b64.js?v=494").then(function (r) {
          if (!r.ok) throw new Error("bgm " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); })
    ).then(function () {
      if (!window.HV_BGM_B64) throw new Error("bgm payload");
      var b64 = window.HV_BGM_B64;
      try { delete window.HV_BGM_B64; } catch (e) { window.HV_BGM_B64 = null; }
      return b64ToUrl(b64);
    });
  }
  function loadDanube() {
    /* Danube is the one track already embedded in the public app,
       so its mp3 streams unsigned; embedded copy is the fallback
       if the stream itself fails (see recoverLegacyPlayer). */
    var st = audioSessionToken();
    if (st) return Promise.resolve(BGM_STREAM_BASE + "damplow-bgm-danube.mp3?st=" + st);
    return ensureAudioSession().then(function () {
      var t = audioSessionToken();
      /* no session: the already-embedded copy is the fallback
         (it has shipped in the public app all along) */
      return t ? BGM_STREAM_BASE + "damplow-bgm-danube.mp3?st=" + t
               : loadDanubeEmbedded();
    });
  }
  /* v5.60 (Shoma 2026-12-15 07:57: no sound for the first
     while after opening, BGM and Video Player both). Root
     causes found: (1) a track is 1.7-3.7MB of base64 and
     localStorage quota silently refused most cache writes,
     so nearly every launch refetched the track through the
     relay -- many seconds of silence; (2) when that load
     finally finished, play() without a tap was refused by
     iOS, and the refusal was recorded as a load failure,
     which armed the 20s no-retry cooldown -- so taps during
     the first ~20s did nothing at all. Fixes: tracks are
     cached in Cache Storage (real quota), an autoplay
     refusal is not a load failure, and a tap plays the
     element synchronously inside the gesture. */
  var BGM_CACHE = "damplow-bgm-v1";
  try {
    if (localStorage.getItem("audio.cache.purged.damplow.v1") !== "1") {
      localStorage.setItem("audio.cache.purged.damplow.v1", "1");
      if (window.caches) caches.delete(BGM_CACHE).catch(function () {});
    }
  } catch (e) {}
  /* v5.87: delete Cache Storage entries for tracks no
     longer in the list (removed track, no trace left). */
  (function purgeStaleTrackCache() {
    if (!window.caches) return;
    var liveFiles = {};
    TRACKS.forEach(function (t) {
      if (t.file) liveFiles[t.file] = 1;
      if (t.variants) Object.keys(t.variants).forEach(function (kind) {
        if (t.variants[kind].file) liveFiles[t.variants[kind].file] = 1;
      });
    });
    caches.open(BGM_CACHE).then(function (c) {
      return c.keys().then(function (reqs) {
        return Promise.all(reqs.map(function (r) {
          var base = new URL(r.url).pathname.split("/").pop();
          return liveFiles[base] ? null : c.delete(r);
        }));
      });
    }).catch(function () {});
  })();
  function cacheGetTrack(track) {
    if (!window.caches) return Promise.resolve(null);
    return caches.open(BGM_CACHE).then(function (c) {
      return c.match(track.file).then(function (r) {
        return r ? r.blob() : null;
      }).then(function (blob) {
        /* v5.76: a short cached copy (quota eviction / partial
           write) must never be played; drop it and refetch. */
        if (blob && track.bytes && blob.size !== track.bytes) {
          return c.delete(track.file).then(function () { return null; });
        }
        return blob;
      });
    }).catch(function () { return null; });
  }
  function checkBlob(track, blob) {
    if (track.bytes && blob.size !== track.bytes)
      throw new Error("曲データが途中で切れている");
    return blob;
  }
  function cachePutTrack(track, blob) {
    if (!window.caches || !blob) return;
    caches.open(BGM_CACHE).then(function (c) {
      return c.put(track.file, new Response(blob,
        { headers: { "Content-Type": "audio/mpeg" } }));
    }).catch(function () {});
  }
  function loadRelayTrack(track) {
    return cacheGetTrack(track).then(function (blob) {
      if (blob) return URL.createObjectURL(blob);
      return streamUrlFor(track).then(function (url) {
        if (url) return url;
        return loadRelayTrackUncached(track);
      });
    }).catch(function () {
      /* v7.05 (Shoma 2026-12-16 11:21: no app sound on the
         friend's phone): a device without the relay secret
         (normal link, not the guest link) can never fetch a
         file track, and the failure left the app silent.
         Fall back to the embedded track instead of silence;
         the saved selection is untouched, so a guest/owner
         device still plays the real selected track. */
      /* v7.06: remember this player is the embedded fallback,
         not the selected track, so a later relay verification
         (friend entered the secret after boot) can swap the
         real track in instead of leaving the fallback. */
      track._fallbackUsed = true;
      return loadDanube();
    });
  }
  function loadRelayTrackUncached(track, attempt) {
    attempt = attempt || 0;
    /* v5.86: multi-MB base64 in localStorage meant a huge
       string read + decode spike on every cache miss path
       and quota pressure for everything else. Cache
       Storage (binary) is the cache now; the old
       localStorage copy is only a last-resort fallback
       when the relay itself is unavailable, and is
       deleted after use. */
    if (typeof relayCall !== "function" || (!relayReady() && track.devOnly)) {
      var cached = null;
      try { cached = localStorage.getItem(track.cacheKey); } catch (e) {}
      if (!cached)
        return Promise.reject(new Error("中継が未設定で曲を取りに行けない"));
      return b64ToBlob(cached).then(function (blob) {
        checkBlob(track, blob);
        cachePutTrack(track, blob);
        try { localStorage.removeItem(track.cacheKey); } catch (e) {}
        return URL.createObjectURL(blob);
      });
    }
    try { localStorage.removeItem(track.cacheKey); } catch (e) {}
    return relayCall("get", track.file).then(function (got) {
      var c = got.content || "", m = c.indexOf('"b64"');
      var q1 = m >= 0 ? c.indexOf('"', c.indexOf(":", m) + 1) : -1;
      var q2 = q1 >= 0 ? c.indexOf('"', q1 + 1) : -1;
      var b64 = (q1 >= 0 && q2 > q1) ? c.slice(q1 + 1, q2) : null;
      if (!b64) { try { b64 = JSON.parse(c).b64; } catch (e) {} }
      if (!b64) throw new Error("曲データが空");
      /* v5.86: no localStorage stash at any size (see
         above); Cache Storage below is the only cache. */
      return b64ToBlob(b64).then(function (blob) {
        checkBlob(track, blob);
        cachePutTrack(track, blob);
        return URL.createObjectURL(blob);
      });
    }).catch(function (e) {
      /* One retry -- a large relay response is the one
         most likely to arrive truncated. */
      if (attempt < 1) return loadRelayTrackUncached(track, attempt + 1);
      throw e;
    });
  }
  /* v7.135: outside loop mode the element must not loop by
     itself -- the ended event is what moves to the next
     song (shuffle pick, or the next pressed album). */
  function applyLoopMode() {
    Object.keys(players).forEach(function (pid) {
      var p = players[pid];
      if (p.audio) p.audio.loop = (bgmMode === "loop");
    });
  }
  function advanceBgm(endedId) {
    /* endedId is a playback key (track::variant) */
    /* The previous track reached its end while its replacement
       is still loading: start it again instead of leaving
       silence until the replacement is ready. */
    if (pendingFromId === endedId && pendingToId &&
        pendingToId !== endedId && on && canPlay()) {
      var pp = players[endedId];
      if (pp && pp.audio) {
        try { pp.audio.currentTime = 0; } catch (e) {}
        pp.level = vol(); applyLevel(pp);
        var pr = pp.audio.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
      return;
    }
    if (bgmMode === "loop" || !on || !canPlay() ||
        endedId !== currentKey()) return;
    var next = null;
    if (bgmMode === "shuffle") {
      next = bgmNextShuffleId(bgmKeyTrackId(endedId),
        visibleTracks().map(function (t) { return t.id; }), Math.random);
    } else if (bgmMode === "order") {
      next = bgmNextQueueId(effectiveQueue(), bgmKeyTrackId(endedId));
    }
    if (!next) {
      /* queue emptied under a playing order: fall back to
         repeating the current track instead of silence.
         A queue holding only hidden devOnly tracks keeps
         order mode for developer mode's return. */
      if (!(bgmQueue.length && !effectiveQueue().length)) {
        bgmMode = "loop"; saveBgmMode(); applyLoopMode();
      }
      var ep = players[endedId];
      if (ep && ep.audio) { try { ep.audio.currentTime = 0; } catch (e) {} }
      startTrack(bgmKeyTrackId(endedId), 0).catch(function () { sync(); });
      return;
    }
    if (next === bgmKeyTrackId(endedId)) {
      var sp = players[endedId];
      if (sp && sp.audio) { try { sp.audio.currentTime = 0; } catch (e) {} }
      startTrack(next, 0).catch(function () { sync(); });
      return;
    }
    /* keepList: a song ending while the panel is open must
       not close the panel under the user's finger */
    selectTrack(next, zone, true);
  }
  function attachPlayerEnded(p, id, a) {
    if (a._damplowBgmEnded) return;
    a._damplowBgmEnded = true;
    a.addEventListener("ended", function () {
      if (players[id] !== p) return;
      advanceBgm(id);
    });
  }
  /* Streaming failed (Worker down, expired signature, network):
     fall back to the old whole-file load for this one player so
     the track still sounds. Only ever a fallback -- the normal
     path is the mp3 stream. */
  function recoverLegacyPlayer(p) {
    if (!p || p.legacyTried || !p.track) return Promise.reject(new Error("no legacy"));
    p.legacyTried = true;
    var track = p.track;
    return (track.file ? loadRelayTrackUncached(track)
                       : loadDanubeEmbedded()).then(function (url) {
      p.url = url; p.stream = false; p.fallback = !!track._fallbackUsed;
      track._fallbackUsed = false;
      try { p.audio.removeAttribute("crossorigin"); } catch (e) {}
      p.audio.src = url;
      try { p.audio.load(); } catch (e) {}
      return p;
    });
  }
  function attachPlayerError(p, id, a) {
    /* v5.76: a decode error mid-play used to leave the
       track "on" but broken forever. Rebuild the player
       once (fresh element, same position) instead. */
    a.addEventListener("error", function () {
      if (players[id] !== p || currentKey() !== id || !on) return;
      if (p.stream && !p.legacyTried) {
        var pos0 = a.currentTime || 0;
        recoverLegacyPlayer(p).then(function (np) {
          if (players[id] !== np || currentKey() !== id) return;
          try { np.audio.currentTime = pos0; } catch (e) {}
          if (canPlay()) startTrack(bgmKeyTrackId(id), 0).catch(function () {});
        }).catch(function () {});
        return;
      }
      var now = Date.now();
      if (p.recoveredAt && now - p.recoveredAt < 30000) return;
      var pos = a.currentTime || 0;
      disposePlayer(id);
      ensurePlayer(id).then(function (np) {
        np.recoveredAt = now;
        try { np.audio.currentTime = pos; } catch (e) {}
        if (canPlay()) startTrack(bgmKeyTrackId(id), 400).catch(function () {});
      }).catch(function () {});
    });
  }
  function ensurePlayer(id) {
    /* id is a playback key: one player per track version,
       so switching 通常/インスト loads the new version
       while the old one keeps sounding (v7.330 rule). */
    var p = players[id];
    if (p && p.audio) return Promise.resolve(p);
    if (p && p.promise) return p.promise;
    p = players[id] = { audio: null, gain: null, routed: false, level: 0, promise: null };
    var baseId = bgmKeyTrackId(id);
    var track = bgmVariantTrack(trackOf(baseId),
      bgmKeyVariant(id) || variantKindFor(trackOf(baseId)));
    function finishWithUrl(url, a) {
      /* CORS mode before src: the muffle chain routes the element
         through WebAudio, and a cross-origin stream without CORS
         would be silenced by the browser. The Worker sends
         Access-Control-Allow-Origin: *. */
      if (/^https:/.test(url)) a.crossOrigin = "anonymous";
      else try { a.removeAttribute("crossorigin"); } catch (e) {}
      a.src = url;
      a.loop = (bgmMode === "loop"); a.volume = p.routed ? 1 : 0;
      a.preload = "auto";
      p.audio = a; p.promise = null; p.url = url;
      p.stream = /^https:/.test(url); p.track = track;
      p.legacyTried = false;
      p.fallback = !!track._fallbackUsed; track._fallbackUsed = false;
      attachPlayerError(p, id, a);
      attachPlayerEnded(p, id, a);
      return p;
    }
    function loadInto(a) {
      return (track.file ? loadRelayTrack(track) : loadDanube())
        .then(function (url) { return finishWithUrl(url, a); });
    }
    function normalLoad() {
      /* v6.20 fallback: reuse the silent element unlocked in
         the START click when there is no prepared track. */
      var a = window.__damplowBootAudioEl || new Audio();
      if (window.__damplowBootAudioEl) {
        window.__damplowBootAudioEl = null;
        try { a.pause(); } catch (e) {}
      }
      return loadInto(a);
    }
    /* v6.28: adopt the element START is already playing.
       Same track ready: take it over as-is, position and
       level untouched, so entry does not restart or dip the
       music. Still arriving: wait for that one fetch instead
       of starting a second multi-MB load. A different track
       may steal the element only while boot music is not
       wanted (settings before START); while it is playing,
       a switch loads on a fresh element, then cuts instantly. */
    var bm = window.__damplowBootMusic;
    function adoptReady() {
      ensureCtx();
      bm.adopted = true; bm.adoptedId = id;
      p.bootMusic = true;
      p.audio = bm.audio; p.gain = bm.gain; p.srcNode = bm.srcNode;
      p.routed = !!bm.gain;
      p.level = bm.gain ? bm.gain.gain.value : bm.audio.volume;
      p.url = bm.url; p.promise = null; p.fallback = !!bm.fallback;
      p.stream = !!bm.stream; p.track = track; p.legacyTried = false;
      bm.audio.loop = (bgmMode === "loop");
      attachPlayerError(p, id, bm.audio);
      attachPlayerEnded(p, id, bm.audio);
      return p;
    }
    function stealAndLoad() {
      ensureCtx();
      bm.adopted = true; bm.adoptedId = id;
      p.bootMusic = true;
      p.gain = bm.gain; p.srcNode = bm.srcNode;
      p.routed = !!bm.gain; p.level = 0;
      if (bm.gain) bm.gain.gain.value = 0;
      try { bm.audio.pause(); } catch (e) {}
      return loadInto(bm.audio);
    }
    if (bm && !bm.invalid && !bm.adopted && bm.audio) {
      var bootKey = bm.key || (bm.id
        ? bgmPlaybackKey(bm.id, bm.variant ||
            variantKindFor(trackOf(bm.id))) : null);
      if (bootKey === id && bm.ready) return Promise.resolve(adoptReady());
      if (bootKey === id && bm.promise && !bm.failed) {
        p.promise = bm.promise.then(function (ok) {
          if (ok && bm.ready && !bm.adopted) return adoptReady();
          if (!bm.adopted) return stealAndLoad();
          return normalLoad();
        }).catch(function (e) { p.promise = null; throw e; });
        return p.promise;
      }
      if ((bootKey === id && bm.failed) || !bm.wanted) {
        p.promise = stealAndLoad()
          .catch(function (e) { p.promise = null; throw e; });
        return p.promise;
      }
    }
    p.promise = normalLoad()
      .catch(function (e) { p.promise = null; throw e; });
    return p.promise;
  }

  /* ---------- play / switch / stop ---------- */
  /* v7.330 (Shoma 2026-12-18 17:31): loading must not be
     silence. Keep the audible previous track sounding while
     the next one is fetched/decoded, then cut it in the same
     step the new track starts. This replaces the v7.113
     cut-at-pick behaviour; v7.24's no-crossfade rule remains.
     cutOthersExcept is now only for cases that must silence
     immediately (for example a developer-only track becoming
     hidden), not for an ordinary track pick. */
  function audibleIdExcept(id) {
    var found = null;
    Object.keys(players).forEach(function (pid) {
      var p = players[pid];
      if (!found && pid !== id && p.audio && !p.audio.paused &&
          p.level > 0.02) found = pid; /* pid is a playback key */
    });
    if (!found) {
      var bm = window.__damplowBootMusic;
      var bootKey2 = bm && (bm.key || (bm.id
        ? bgmPlaybackKey(bm.id, bm.variant ||
            variantKindFor(trackOf(bm.id))) : null));
      if (bm && !bm.adopted && bm.audio && bootKey2 !== id &&
          !bm.audio.paused) found = bootKey2;
    }
    return found;
  }
  function notePendingSwitch(id) {
    var from = audibleIdExcept(id);
    pendingFromId = from;
    pendingToId = from ? id : null;
    if (from) recentId = from;
  }
  function clearPendingSwitch(id) {
    if (!id || pendingToId === id) {
      pendingFromId = null; pendingToId = null;
    }
  }
  function cutBootMusicExcept(id) {
    var bm = window.__damplowBootMusic;
    var bootKey = bm && (bm.key || (bm.id
      ? bgmPlaybackKey(bm.id, bm.variant ||
          variantKindFor(trackOf(bm.id))) : null));
    if (bm && !bm.adopted && bm.audio && bootKey !== id && !bm.audio.paused) {
      if (bm.gain) bm.gain.gain.value = 0;
      try { bm.audio.pause(); } catch (e) {}
    }
  }
  function cutOthersExcept(id) {
    fadeGen++;
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    Object.keys(players).forEach(function (pid) {
      if (pid === id) return;
      var p = players[pid];
      p.level = 0; applyLevel(p);
      if (p.audio && !p.audio.paused) { try { p.audio.pause(); } catch (e) {} }
    });
    var bm = window.__damplowBootMusic;
    var bootKey = bm && (bm.key || (bm.id
      ? bgmPlaybackKey(bm.id, bm.variant ||
          variantKindFor(trackOf(bm.id))) : null));
    if (bm && !bm.adopted && bm.audio && bootKey !== id && !bm.audio.paused) {
      if (bm.gain) bm.gain.gain.value = 0;
      try { bm.audio.pause(); } catch (e) {}
    }
  }
  function startTrack(id, fadeMs) {
    ensureCtx(); /* synchronous when called from a tap */
    if (!canPlay()) return Promise.resolve(state());
    var key = playbackKeyFor(id);
    if (loadingKey === key && loadPromise) return loadPromise;
    loadingId = id; loadingKey = key; sync();
    var promise = ensurePlayer(key).then(function (p) {
      /* v7.440: loading spinner stays until play() actually
         starts -- with streaming the player resolves at once
         and the first sound arrives a moment later. The
         previous track keeps sounding until then (v7.330). */
      /* v7.24 leftover guard: while this track was loading the
         user may have picked another track (or crossed zones).
         A stale load must never start sounding over the track
         that replaced it -- that is how two sources overlapped. */
      if (!canPlay() || key !== currentKey()) {
        if (loadingKey === key) { loadingId = null; loadingKey = null; }
        if (p.audio && !p.audio.paused && key !== currentKey()) {
          p.level = 0; applyLevel(p);
          try { p.audio.pause(); } catch (e) {}
        }
        sync(); return state();
      }
      ensureCtx();
      /* v5.71: capture while paused, BEFORE play() -- always.
         If no tap has unlocked audio yet and the context is
         still suspended, do not play at all: playing into a
         suspended context would advance the track silently,
         and playing raw is the piercing-highs leak. The
         element stays paused at its position; START / the
         first tap plays it, filtered only. */
      if (!p.audio.paused && !p.routed) reroutePlayer(p);
      else routePlayer(p);
      if (!audioUnlocked && bgmCtx && bgmCtx.state !== "running") {
        if (loadingKey === key) { loadingId = null; loadingKey = null; }
        sync();
        return state();
      }
      var targets = {}; targets[key] = vol();
      function onPlaying() {
        if (loadingKey === key) { loadingId = null; loadingKey = null; }
        /* Same stale guard after play() resolves: a switch made
           during the play() call wins, this source stops. */
        if (key !== currentKey() || !canPlay()) {
          p.level = 0; applyLevel(p);
          try { p.audio.pause(); } catch (e) {}
          sync(); return state();
        }
        on = true;
        ensureRouted(p);
        /* The new track is actually playing now. Only at this
           point cut the previous/boot source. fadeMs 0 (track
           change): fadeTo clears any leftover fade timer, sets
           this track to full level and pauses every other
           player in the same step -- no crossfade or overlap. */
        cutBootMusicExcept(key);
        clearPendingSwitch(key);
        lastLoadError = "";
        fadeTo(targets, fadeMs);
        sync();
        return state();
      }
      return p.audio.play().then(onPlaying, function (e) {
        /* Stream could not start: one legacy whole-file attempt
           before giving up and reverting to the previous track. */
        if (p.stream && !p.legacyTried && key === currentKey() &&
            (!e || e.name !== "NotAllowedError"))
          return recoverLegacyPlayer(p).then(function () {
            return p.audio.play().then(onPlaying);
          });
        throw e;
      });
    }).catch(function (e) {
      if (loadingKey === key) { loadingId = null; loadingKey = null; }
      /* v5.60: iOS refusing play() without a tap is not a load
         failure. Recording it as one armed the 20s cooldown
         and made the first taps do nothing. */
      if (key === currentKey() && (!e || e.name !== "NotAllowedError")) {
        lastFailAt = Date.now(); lastFailId = id; lastFailKey = key;
        lastLoadError = "再生できなかった：" +
          ((e && e.message) || e);
      }
      clearPendingSwitch(key);
      sync();
      throw e;
    });
    loadPromise = promise;
    promise.then(function () { if (loadPromise === promise) loadPromise = null; },
                 function () { if (loadPromise === promise) loadPromise = null; });
    return promise;
  }
  function selectTrack(id, forZone, keepList) {
    audioUnlocked = true; /* a tap picked this track */
    noteMigratedVariant(id);
    id = migrateId(id);
    if (!validId(id) || !trackVisible(trackOf(id)))
      return Promise.resolve(state());
    forZone = (forZone === "away" || forZone === "home") ? forZone : zone;
    var prevId = effectiveId(forZone);
    var rawPrevId = forZone === "home" ? homeId : awayId;
    if (!keepList) setList(false); /* never leave the panel over the screen while loading */
    if (forZone === "home") homeId = id; else awayId = id;
    try { localStorage.setItem(forZone === "home" ? LS_TRACK : LS_TRACK_AWAY, id); } catch (e) {}
    stopped[forZone] = false;
    if (forZone !== zone) { sync(); return Promise.resolve(state()); }
    if (ducked()) { on = true; sync(); return Promise.resolve(state()); }
    lastLoadError = "";
    var key = playbackKeyFor(id);
    if (on && players[key] && players[key].audio && !players[key].audio.paused) {
      ensureRouted(players[key]);
      /* v7.24: already sounding, but a leftover fade (duck
         restore etc.) may still be ramping it or another
         source. Cut straight to full level, others paused. */
      cutBootMusicExcept(key); clearPendingSwitch();
      var now = {}; now[key] = vol(); fadeTo(now, 0);
      if (!keepList) setList(false); sync();
      return Promise.resolve(state());
    }
    on = true;
    ensureCtx();
    /* v7.330: do not cut the old track in this tap. It keeps
       sounding through the async load; startTrack cuts it only
       after the chosen track's play() has succeeded. */
    if (key !== playbackKeyFor(prevId)) notePendingSwitch(key);
    else clearPendingSwitch();
    var fromId = pendingFromId;
    var wasPlaying = !!fromId;
    sync();
    /* v7.24 (Shoma 2026-12-16): no transition on track change.
       0ms -- once loaded, the old track stops and the chosen
       one sounds at full level in the same step. */
    return startTrack(id, 0).then(function (st) {
      noteEl.textContent = "";
      return st;
    }).catch(function (e) {
      /* A newer pick already replaced this one: do not revert
         over it. */
      if ((forZone === "home" ? homeId : awayId) !== id) return state();
      /* Revert to the track that kept playing through the load:
         leaving the failed id current made every later tap
         retry the whole load. After rapid picks that audible
         track may not be the immediately previous selection. */
      var revertId = fromId ? bgmKeyTrackId(fromId) : rawPrevId;
      if (forZone === "home") homeId = revertId; else awayId = revertId;
      try { localStorage.setItem(forZone === "home" ? LS_TRACK : LS_TRACK_AWAY, revertId); } catch (e2) {}
      var pp = players[fromId || playbackKeyFor(revertId)];
      on = !!(pp && pp.audio && !pp.audio.paused) ||
        !!audibleIdExcept(id);
      lastLoadError = "再生できなかった：" + ((e && e.message) || e);
      noteEl.textContent = lastLoadError;
      sync();
      /* Normally the previous track never stopped, so there is
         nothing to restart. Only if it ended/paused during the
         failed load do we bring it back instead of silence. */
      if (wasPlaying && revertId !== id && canPlay() &&
          !(pp && pp.audio && !pp.audio.paused) &&
          !audibleIdExcept(key)) {
        on = true;
        startTrack(revertId, 0).catch(function () { sync(); });
      }
      return state();
    });
  }
  /* v7.337: switch one song between 通常 and インスト.
     The panel stays open so the switch is visible; if that
     song is sounding, the old version keeps playing while
     the new one loads, then cuts instantly (v7.330/v7.24).
     A failed load restores the previous choice. */
  function setVariant(id, kind) {
    audioUnlocked = true;
    noteMigratedVariant(id);
    id = migrateId(id);
    var track = trackOf(id);
    if (!validId(id) || !trackVisible(track) ||
        !bgmVariantVisible(track, kind, developerMode()))
      return Promise.resolve(state());
    var prevKind = variantKindFor(track);
    if (prevKind === kind) { sync(); return Promise.resolve(state()); }
    variantPrefs[id] = kind;
    saveVariantPrefs();
    var isCurrent = id === currentId();
    if (!isCurrent || stopped[zone] || ducked()) {
      noteEl.textContent = "「" + track.title + "」は" +
        (kind === "instrumental" ? "インスト" : "通常") + "で流れるよ";
      sync();
      return Promise.resolve(state());
    }
    on = true;
    ensureCtx();
    notePendingSwitch(playbackKeyFor(id));
    var fromKey = pendingFromId;
    lastLoadError = "";
    sync();
    return startTrack(id, 0).then(function (st) {
      noteEl.textContent = "「" + track.title + "」を" +
        (kind === "instrumental" ? "インスト" : "通常") + "に切り替えたよ";
      sync();
      return st;
    }).catch(function (e) {
      if (variantPrefs[id] === kind) {
        variantPrefs[id] = prevKind;
        saveVariantPrefs();
      }
      lastLoadError = "再生できなかった：" + ((e && e.message) || e);
      noteEl.textContent = lastLoadError;
      sync();
      return state();
    });
  }
  function stopBgm(forZone) {
    forZone = (forZone === "away" || forZone === "home") ? forZone : zone;
    stopped[forZone] = true;
    if (forZone === zone) {
      on = false; clearPendingSwitch(); fadeTo({}, 700);
    }
    sync();
    return Promise.resolve(state());
  }
  function startBgm(force) {
    if (!canPlay()) return Promise.resolve(state());
    var p = players[currentKey()];
    if (p && p.audio && !p.audio.paused) {
      /* already playing is not enough: if it is playing raw
         (unrouted), pause-capture-resume it (v5.71); if routed
         into a suspended context, resume the context. */
      on = true; ensureCtx();
      if (!p.routed) reroutePlayer(p);
      resumeCtx().then(function () {
        if (p.routed) applyLevel(p);
        if (p.level === 0) fadeTo((function () { var t = {}; t[currentKey()] = vol(); return t; })(), 600);
      });
      sync();
      return Promise.resolve(state());
    }
    if (loadingId) return Promise.resolve(state());
    if (!force && lastFailKey === currentKey() && Date.now() - lastFailAt < 20000) {
      return Promise.resolve(state()); /* no refetch freeze on every tap */
    }
    on = true;
    return startTrack(currentId(), 900).catch(function () {
      /* autoplay blocked: stay "on" so the first tap retries */
      sync();
      return state();
    });
  }
  function toggle() {
    audioUnlocked = true;
    var p = players[currentKey()];
    if (ducked()) {
      if (on) return stopBgm();
      stopped[zone] = false; on = true; sync();
      return Promise.resolve(state());
    }
    if (on && p && p.audio && !p.audio.paused) return stopBgm();
    stopped[zone] = false; on = true;
    return startBgm();
  }
  function state() {
    var p = players[currentKey()];
    var t = trackOf(currentId());
    return { on: on,
      loading: !!(loadingId && trackVisible(trackOf(loadingId))),
      loadingId: (loadingId && trackVisible(trackOf(loadingId)))
        ? loadingId : null,
      pendingFromId: pendingFromId ? bgmKeyTrackId(pendingFromId) : null,
      pendingToId: pendingToId ? bgmKeyTrackId(pendingToId) : null,
      pendingFromKey: pendingFromId, pendingToKey: pendingToId,
      variant: variantKindFor(t),
      variants: bgmVariantKinds(t).filter(function (kind) {
        return bgmVariantVisible(t, kind, developerMode());
      }),
      instrumentalOnly: !!t.instrumentalOnly,
      lastLoadError: lastLoadError,
      track: currentId(), zone: zone,
      homeTrack: effectiveId("home"), awayTrack: effectiveId("away"),
      stopped: { home: stopped.home, away: stopped.away }, title: t.title, author: t.author,
      source: t.source, license: t.license,
      tracks: visibleTracks().map(function (x) { return x.id; }),
      paused: p && p.audio ? p.audio.paused : null,
      duration: p && p.audio && isFinite(p.audio.duration) ? +p.audio.duration.toFixed(2) : null,
      currentTime: p && p.audio ? +p.audio.currentTime.toFixed(2) : null,
      loop: p && p.audio ? p.audio.loop : null,
      level: p ? +p.level.toFixed(3) : null,
      ctxState: bgmCtx ? bgmCtx.state : null,
      routed: p ? p.routed : null, routeFailed: p ? !!p.routeFailed : null,
      audioUnlocked: audioUnlocked, listOpen: listOpen, ducked: ducked(),
      bgmMode: bgmMode, bgmQueue: effectiveQueue(), background: bgBackground(),
      orderEditing: orderEditing };
  }
  sync();
  window.HVBGM = { toggle: toggle, getState: state, btn: btn,
    getTracks: function () { return visibleTracks().map(function (t) {
      var kinds = bgmVariantKinds(t).filter(function (kind) {
        return bgmVariantVisible(t, kind, developerMode());
      });
      return { id: t.id, title: t.title, sub: t.sub || "",
        author: t.author, jacket: jacketOf(t),
        variant: variantKindFor(t), variants: kinds,
        instrumentalOnly: !!t.instrumentalOnly }; }); },
    selectTrack: selectTrack, setVariant: setVariant,
    stopZone: stopBgm,
    /* v7.241: mode switched live (settings row). Cut whatever
       the new mode hides -- a devOnly track playing or loading
       must not keep sounding in normal display -- and start
       the now-effective selection if music was on. Entering
       developer mode likewise restores the saved selection. */
    refreshMode: function () {
      clearPendingSwitch();
      cutOthersExcept(currentKey());
      if (loadingId && !trackVisible(trackOf(loadingId))) {
        loadingId = null; loadingKey = null;
      }
      if (on && canPlay()) {
        var p = players[currentKey()];
        if (!p || !p.audio || p.audio.paused)
          startTrack(currentId(), 0).catch(function () { sync(); });
      }
      sync();
    },
    openList: function () { setList(true); },
    /* v5.47/v5.49 Godzilla (Shoma 01:02, 01:14): the roar cuts
       the BGM hard -- a slow fade has no tension -- and the
       duck is held as state so taps cannot restart it. The
       Video Player shares this through its own source name,
       so closing the video cannot restore music mid-roar. */
    duckForGodzilla: function (duck, source) {
      duckSources[source || "godzilla"] = !!duck;
      if (ducked()) { clearPendingSwitch(); fadeTo({}, 70); return; }
      if (on && canPlay()) {
        startTrack(currentId(), 1800).catch(function () { sync(); });
      }
    },
    setWorldVisible: function (v) { setWorldVisible(v); },
    /* v7.06 (Shoma 11:26-11:27): secret entered and sync
       confirmed on the friend's phone, still no sound.
       Boot had already failed / fallen back before the
       secret existed and nothing retried. Clear the fail
       cooldown, drop a fallback/silent player, and start
       the real selected track now. Respect an intentional
       stop and an active duck (theme/roar/alert). */
    retryAfterRelay: function () {
      lastFailAt = 0; lastFailId = null; lastFailKey = null;
      audioUnlocked = true;
      ensureCtx();
      if (!on || stopped[zone] || ducked()) return;
      var p = players[currentKey()];
      if (p && p.audio && !p.audio.paused && !p.fallback && p.level > 0.02) return;
      if (p && (p.fallback || !p.audio)) disposePlayer(currentKey());
      if (window.__damplowBootMusic && window.__damplowBootMusic.fallback)
        window.__damplowBootMusic.invalid = true;
      /* Secret entered on the title-screen settings: do not
         start music behind the title. The invalidated
         fallback makes START load the real track instead. */
      if (window.__damplowBoot && !__damplowBoot.isDone()) return;
      startBgm(true);
    },
    background: bgBackground,
    setBackground: setBackgroundValue,
    setVolume: function (v) {
      var g = Math.min(1, Math.max(0, +v || 0));
      if (!on || fadeTimer || ducked()) return;
      /* While the next track loads, the audible previous track
         is the one whose volume must follow the slider. */
      Object.keys(players).forEach(function (pid) {
        var p = players[pid];
        if (p.audio && !p.audio.paused) { p.level = g; applyLevel(p); }
      });
    } };
  /* Pause when the app leaves the screen or the world tab is left;
     resume on return only if it was on (v4.96 / v5.13 / v5.17). */
  function suspendBgm(turnOff) {
    /* v7.463: background playback OFF means leaving turns
       BGM off, so returning does not auto-resume over
       Apple Music the user started meanwhile. An explicit
       music tap restarts it. Saved background ON is
       respected above and never reaches here on hide. */
    if (turnOff) on = false;
    clearPendingSwitch();
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; fadeGen++; }
    Object.keys(players).forEach(function (id) {
      var p = players[id];
      if (p.audio && !p.audio.paused) p.audio.pause();
      p.level = 0; if (p.audio) applyLevel(p);
    });
  }
  function resumeBgm() { if (on) startBgm(); }
  function setWorldVisible(vis) {
    /* v5.40: leaving home switches to the away track,
       coming back switches to the home track. A stopped zone
       stays silent until its track is picked again. */
    var next = vis ? "home" : "away";
    if (!vis) setList(false);
    if (next === zone) { resumeBgm(); return; }
    var prevKey = currentKey();
    zone = next;
    if (ducked()) {
      if (!stopped[zone]) on = true;
      clearPendingSwitch(); fadeTo({}, 0); sync(); return;
    }
    /* v7.330: home <-> away also keeps the previous zone's
       track sounding while the next zone's track loads, then
       cuts instantly with no crossfade (v7.24). A stopped zone
       is the exception: crossing into it silences at once. */
    if (stopped[zone]) {
      on = false; clearPendingSwitch(); fadeTo({}, 0); sync(); return;
    }
    on = true;
    lastLoadError = "";
    if (currentKey() !== prevKey) notePendingSwitch(currentKey());
    startTrack(currentId(), 0).catch(function () { sync(); });
    sync();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (bgBackground() && on && !stopped[zone] && !ducked()) {
        /* keep playing: hold the playback session only while
           hidden, so foreground UI sounds stay ambient/manner */
        if (window.HVHoldAudioSession) HVHoldAudioSession("bgmBackground", true);
        syncMediaSession();
        if (bgmCtx && bgmCtx.state !== "running") {
          try { var _bp = bgmCtx.resume(); if (_bp && _bp.catch) _bp.catch(function () {}); }
          catch (e) {}
        }
      } else suspendBgm(true);
    } else {
      if (window.HVHoldAudioSession) HVHoldAudioSession("bgmBackground", false);
      syncMediaSession();
      resumeBgm();
    }
  });
  window.addEventListener("pagehide", function () {
    if (!bgBackground()) suspendBgm(true);
  });
  window.addEventListener("pageshow", resumeBgm);
  /* v7.463 (Shoma 2026-12-21 17:20): opening the app must
     not stop Apple Music (2026-12-11/12 rule). On the
     developer straight-in path there is no START tap, so
     BGM starts OFF and only an explicit music tap starts
     it. The public START path keeps autoplay at entry. */
  on = !window.DAMPLOW_BOOT_SCREENS_OFF;
  /* v5.86 (stability first): essential scripts execute
     behind the title screen, so this used to fetch +
     decode the home track before START was even pressed,
     competing with the world load. Wait for entry:
     boot's maybe() calls HVBGM.startGesture() then. */
  if (!window.__damplowBoot || __damplowBoot.isDone()) startBgm();
  /* v5.86 (stability first): the other zone's track is no
     longer warmed in the background. It was a multi-MB
     fetch + decode + resident player nobody asked for,
     landing right when the world was still loading.
     Crossing zones loads it then (Cache Storage makes
     repeats fast). */
  function gestureStart(e) {
      /* v5.71: any real tap unlocks audio and resumes the
         context inside the gesture, even if BGM is ducked or
         stopped right now -- later starts then never need a
         raw interim. */
      audioUnlocked = true;
      /* v7.463: an ordinary tap while BGM is off must not
         create/resume the context or claim the playback
         session (that stops Apple Music). The music tap
         itself creates it inside its own gesture. */
      if (!on || !canPlay()) return;
      ensureCtx(); /* synchronous, inside the gesture */
      if (e && e.target && panel.contains(e.target)) return;
      /* v5.60: if the element already exists, play() it right
         here inside the gesture -- going through the async
         load/resume chain first can lose iOS user activation,
         and the cooldown must never swallow a real tap. */
      var p = players[currentKey()];
      if (p && p.audio && p.audio.paused && !loadingId) {
        routePlayer(p);
        var pr = p.audio.play();
        if (pr && pr.then) pr.then(function () {
          ensureRouted(p);
          var t = {}; t[currentKey()] = vol();
          fadeTo(t, 600); sync();
        }).catch(function () { startBgm(true); });
        ensureRouted(p);
        resumeCtx().then(function () {
          if (p.routed) applyLevel(p);
        });
        return;
      }
      startBgm(true);
  }
  /* v5.81: watchdog. Once a second, while BGM is meant to be
     sounding (on, visible, not stopped, not ducked), repair
     the two silent states a tap used to fix by hand: a context
     iOS suspended/interrupted, and a current element paused
     behind our back. Intentional stop / duck / hidden / track
     switching are never fought. */
  var healing = false;
  function healAudio() {
    /* v6.93 (Shoma 10:24/10:28: app-wide sound gone,
       sounds coming and going): the watchdog only
       repaired a suspended context or a paused element.
       A track left PLAYING at level 0 (duck fade that
       never came back, session flipped under it) stayed
       silent forever. Repair that too, and reapply the
       session (holds included) every pass. Intentional
       stop / duck / hidden / Loading Cancel are still
       never fought: canPlay() gates all of it. */
    if (on && window.HVApplyAudioSession) window.HVApplyAudioSession();
    if (healing || !on || !canPlay() || loadingId || fadeTimer) return;
    var p = players[currentKey()];
    var ctxBad = bgmCtx && bgmCtx.state !== "running";
    var elBad = p && p.audio && p.audio.paused;
    var lvlBad = p && p.audio && !p.audio.paused && p.level < 0.02;
    if (!ctxBad && !elBad && !lvlBad) return;
    healing = true;
    try {
      ensureCtx(); /* reapplies audio-session type + resume() */
      if (elBad) {
        routePlayer(p); /* capture while paused, never raw */
        var pr = p.audio.play();
        if (pr && pr.then) pr.then(function () {
          ensureRouted(p);
          if (p.level === 0) {
            var t = {}; t[currentKey()] = vol(); fadeTo(t, 500);
          } else applyLevel(p);
          sync();
        }).catch(function () {});
        ensureRouted(p);
      } else if (lvlBad) {
        var t2 = {}; t2[currentKey()] = vol(); fadeTo(t2, 500);
      } else if (p && p.routed) applyLevel(p);
    } catch (e) {}
    setTimeout(function () { healing = false; }, 900);
  }
  setInterval(healAudio, 1000);
  ["pointerdown", "touchend", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, gestureStart, true);
  });
  /* v5.63: boot START button calls this inside its click */
  window.HVBGM.startGesture = function () { gestureStart(null); };
})();
