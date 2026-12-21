/* chibi-voice.js (v7.450, Shoma 2026-12-20 18:13-18:15):
   Japanese speech from chibi-tts (simulacra-inc, Apache-2.0)
   for Dampcity conversation-log radio voices, station
   announcements and Damplow read-aloud.

   Design rules:
   - Nothing loads until the first speak() call: the model
     (~10MB: chibi-yomi 6.8MB + chibi-tts 3.1MB) downloads
     once into the browser cache, inside a Web Worker, so
     the page never freezes and public/friend devices that
     never trigger a voice never pay the download.
   - Any failure (CDN, model, wasm, audio) turns this module
     into a silent no-op. The app must never stop for a voice.
   - AudioContext is created only on first speak (always
     after a user tap in practice: city open / START / read
     button) and the audio session is left ambient, so other
     apps' music keeps playing. Priority voices (EEW) may
     hold the session through HVHoldAudioSession when present.
   - Spatial voices: pass spatial:{x,y} in world tiles and a
     listener provider; gain follows distance (near = clear,
     far = silent past max), pan follows left/right.
   - Concurrency cap: at most 2 voices at once; radio lines
     queue in order (cap 6, oldest dropped), spatial lines
     are dropped when busy instead of piling up. */
(function () {
  "use strict";
  if (window.ChibiVoice) return;

  var CDN = "https://cdn.jsdelivr.net/npm/chibi-runtime@0.2.0/js/tts.mjs";
  var state = "idle", lastError = ""; /* idle|loading|ready|failed */
  var worker = null, seq = 0, pending = {};
  var ctx = null, master = null;
  var playing = 0, queue = [], cache = new Map();
  var listenerFn = null;
  var MAX_PLAYING = 2, MAX_QUEUE = 6;

  function fail() {
    state = "failed";
    queue = [];
    Object.keys(pending).forEach(function (id) {
      pending[id].reject(new Error("chibi-voice failed"));
      delete pending[id];
    });
    if (worker) { try { worker.terminate(); } catch (e) {} worker = null; }
  }

  function ensureWorker() {
    if (worker || state === "failed") return;
    state = "loading";
    try {
      var src =
        "import { load } from " + JSON.stringify(CDN) + ";\n" +
        "let speaker=null, loading=null;\n" +
        "async function ready(){ if(speaker) return speaker;" +
        " if(!loading) loading=load('chibi-tts');" +
        " speaker=await loading; return speaker; }\n" +
        "self.onmessage=async function(e){ const m=e.data;\n" +
        " try{ const sp=await ready();\n" +
        "  const r=sp.speak(m.text,{voice:m.voice||'yamato',speed:m.speed||1});\n" +
        "  const buf=r.audio.buffer.slice(r.audio.byteOffset,r.audio.byteOffset+r.audio.byteLength);\n" +
        "  self.postMessage({id:m.id,ok:true,audio:buf,sampleRate:r.sampleRate},[buf]);\n" +
        " }catch(err){ self.postMessage({id:m.id,ok:false,error:String(err&&err.message||err)}); } };\n";
      worker = new Worker(URL.createObjectURL(
        new Blob([src], { type: "text/javascript" })), { type: "module" });
      worker.onmessage = function (e) {
        var m = e.data, p = pending[m.id];
        if (!p) return;
        delete pending[m.id];
        if (m.ok) { state = "ready"; p.resolve(m); }
        else p.reject(new Error(m.error || "speak failed"));
      };
      worker.onerror = function (e) { lastError = String((e&&e.message)||"worker error"); fail(); };
    } catch (e) { fail(); }
  }

  function synth(text, voice, speed) {
    var key = voice + "|" + speed + "|" + text;
    if (cache.has(key)) return Promise.resolve(cache.get(key));
    ensureWorker();
    if (state === "failed" || !worker)
      return Promise.reject(new Error("unavailable"));
    return new Promise(function (resolve, reject) {
      var id = ++seq;
      pending[id] = { resolve: resolve, reject: reject };
      var timer = setTimeout(function () {
        if (pending[id]) { delete pending[id]; reject(new Error("timeout")); }
      }, 90000);
      var wrap = pending[id];
      pending[id] = {
        resolve: function (m) {
          clearTimeout(timer);
          if (cache.size > 60) cache.delete(cache.keys().next().value);
          cache.set(key, m);
          resolve(m);
        },
        reject: function (e) { clearTimeout(timer); reject(e); }
      };
      void wrap;
      try { worker.postMessage({ id: id, text: text, voice: voice, speed: speed }); }
      catch (e) { delete pending[id]; clearTimeout(timer); reject(e); }
    });
  }

  function ensureCtx() {
    if (ctx && ctx.state !== "closed") return ctx;
    try {
      if (window.gzAudio && gzAudio.ctx && gzAudio.ctx.state !== "closed") {
        ctx = gzAudio.ctx;
      } else {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    return ctx;
  }

  function spatialGainPan(sp) {
    if (!sp || !listenerFn) return { gain: 1, pan: 0, dist: 0 };
    var l;
    try { l = listenerFn(); } catch (e) { l = null; }
    if (!l) return { gain: 1, pan: 0, dist: 0 };
    var dx = sp.x - l.x, dy = sp.y - l.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    var ref = sp.ref || 3, max = sp.max || 16;
    if (dist >= max) return { gain: 0, pan: 0, dist: dist };
    var gain = ref / (ref + dist);
    gain = Math.max(0, Math.min(1, gain * 1.6));
    var pan = Math.max(-0.8, Math.min(0.8, dx / (max * 0.7)));
    return { gain: gain, pan: pan, dist: dist };
  }

  function play(job, m) {
    var c = ensureCtx();
    if (!c) return Promise.resolve(false);
    if (c.state === "suspended") { var p = c.resume(); if (p && p.catch) p.catch(function () {}); }
    var samples = new Float32Array(m.audio);
    var buf = c.createBuffer(1, samples.length, m.sampleRate || 24000);
    buf.copyToChannel(samples, 0);
    var src = c.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = job.pitch || 1;
    var node = src;
    if (job.radio) {
      var hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 400;
      var lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2800;
      var comp = c.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 4;
      node.connect(hp); hp.connect(lp); lp.connect(comp); node = comp;
    }
    var g = c.createGain();
    var sg = spatialGainPan(job.spatial);
    g.gain.value = (job.volume == null ? 1 : job.volume) * sg.gain;
    node.connect(g);
    var out = g;
    if (c.createStereoPanner && sg.pan) {
      var pan = c.createStereoPanner(); pan.pan.value = sg.pan;
      g.connect(pan); out = pan;
    }
    out.connect(master);
    if (job.hold && window.HVHoldAudioSession) {
      try { HVHoldAudioSession(job.hold, true); } catch (e) {}
    }
    return new Promise(function (resolve) {
      var done = false;
      function finish() {
        if (done) return; done = true;
        if (job.hold && window.HVHoldAudioSession) {
          try { HVHoldAudioSession(job.hold, false); } catch (e) {}
        }
        if (job.onend) { try { job.onend(); } catch (e) {} }
        resolve(true);
        pump();
      }
      src.onended = finish;
      setTimeout(finish, (buf.duration / (job.pitch || 1)) * 1000 + 3000);
      try { src.start(); } catch (e) { finish(); }
    });
  }

  function pump() {
    while (playing < MAX_PLAYING && queue.length) {
      var job = queue.shift();
      (function (job) {
        synth(job.text, job.voice, job.speed).then(function (m) {
          var sg = spatialGainPan(job.spatial);
          if (job.spatial && sg.gain <= 0.01) {
            if (job.onend) { try { job.onend(); } catch (e) {} }
            pump(); return;
          }
          play(job, m);
        }).catch(function () {
          if (job.onend) { try { job.onend(); } catch (e) {} }
          if (job.onerror) { try { job.onerror(); } catch (e) {} }
          pump();
        });
      })(job);
      playing++; /* slot held from dequeue to job end */
      var origOnend = job.onend;
      job.onend = function () {
        playing--;
        if (origOnend) { try { origOnend(); } catch (e) {} }
      };
    }
  }

  function speak(text, opts) {
    if (window.__damplowAudioAllowed && !window.__damplowAudioAllowed()) return false;
    opts = opts || {};
    text = String(text || "").replace(/\s+/g, " ").trim();
    if (!text || state === "failed") return false;
    if (document.hidden && !opts.priority) return false;
    var job = {
      text: text,
      voice: opts.voice || "yamato",
      speed: opts.speed || 1,
      pitch: opts.pitch || 1,
      radio: !!opts.radio,
      spatial: opts.spatial || null,
      volume: opts.volume,
      hold: opts.hold || null,
      onend: opts.onend || null,
      onerror: opts.onerror || null
    };
    if (job.spatial) {
      var sg = spatialGainPan(job.spatial);
      if (sg.gain <= 0.01) return false; /* too far: silent */
      if (playing >= MAX_PLAYING) return false; /* busy: drop */
    }
    if (opts.priority) queue.unshift(job);
    else {
      queue.push(job);
      while (queue.length > MAX_QUEUE) queue.shift();
    }
    ensureWorker();
    pump();
    return true;
  }

  window.ChibiVoice = {
    speak: speak,
    setListenerProvider: function (fn) { listenerFn = fn; },
    spatialGainPan: spatialGainPan,
    stopAll: function () { queue = []; },
    get state() { return state; },
    get lastError() { return lastError; },
    get playing() { return playing; },
    get queued() { return queue.length; }
  };
})();
