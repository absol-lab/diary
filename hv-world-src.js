// Human Voyager world — wide box room (v4.78: wall/camera root fix).
// Shoma asked for three times the room and Kenney UI Pack Adventure
// (CC0) applied to the app UI: one open space 24m x 13.5m (three
// times the floor area of v4.66's 12m x 9m), four exterior walls with windows,
// real wood floor + painted-plaster wall textures (Poly Haven CC0,
// embedded), no furniture at all. Constantine (Tripo model Shoma made,
// photo texture, hv-constantine-b64.js) wanders irregularly / freely.
// Building edit mode / camera / lighting / resolution bar stay.
// Plan coordinates: x east 0..24, z south 0..13.5. World x is mirrored
// (wx = OX - x, wz = z - OZ), as in the previous Babylon worlds.
//
// Wall transparency rule: an exterior wall (and its window glass)
// is ghosted iff the camera is beyond that wall's plane on its
// outward side. Floor and dummy never become transparent.
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Vector3, Color3, Color4, Matrix } from "@babylonjs/core/Maths/math";
import { Plane } from "@babylonjs/core/Maths/math.plane";
import "@babylonjs/core/Culling/ray";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { PointLight } from "@babylonjs/core/Lights/pointLight";
import { MirrorTexture } from "@babylonjs/core/Materials/Textures/mirrorTexture";
import { FresnelParameters } from "@babylonjs/core/Materials/fresnelParameters";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { ShadowGenerator } from "@babylonjs/core/Lights/Shadows/shadowGenerator";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { VertexData } from "@babylonjs/core/Meshes/mesh.vertexData";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import { Mesh } from "@babylonjs/core/Meshes/mesh";
import "@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent";
import { SceneLoader } from "@babylonjs/core/Loading/sceneLoader";
import "@babylonjs/loaders/glTF"; // full loader: partial imports break Bone init (Babylon 9)

(function () {
  var wrap = document.getElementById("hvRoomTap");
  if (!wrap) return;

  // Plan coordinates: x east 0..24, z south 0..13.5.
  // World: centred, north = -z.
  var OX = 12, OZ = 6.75, WALL_H = 3.0, FLOOR2_Y = 3.0;
  var wallMode = "auto";           // "auto" | "none"
  var floorMode = "1F";            // "1F" | "2F" | "both"
  var transparentSides = [];

  var canvas = document.createElement("canvas");
  canvas.id = "hvWorldCanvas";
  canvas.style.cssText =
    "width:100%;height:100%;display:block;border-radius:10px;touch-action:none;outline:none;";
  canvas.setAttribute("aria-label", "部屋（ドラッグで回転）");
  wrap.appendChild(canvas);
  var envChip = document.createElement("div");
  envChip.id = "hvEnvChip";
  envChip.setAttribute("aria-label", "現在の時刻と取手の気温・湿度");
  envChip.style.cssText = "position:absolute;left:10px;top:10px;z-index:5;pointer-events:none;" +
    "padding:7px 10px;border-radius:10px;background:rgba(20,16,12,.58);color:#fff8ec;" +
    "font-size:13px;line-height:1.35;font-variant-numeric:tabular-nums;white-space:pre-line;" +
    "box-shadow:0 4px 16px rgba(0,0,0,.25);-webkit-touch-callout:none;user-select:none;";
  envChip.textContent = "--:--:--\n取手 気温・湿度を取得中";
  wrap.appendChild(envChip);

  var engine = new Engine(canvas, true, { antialias: true, stencil: false });
  engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, 2));
  var scene = new Scene(engine);
  scene.clearColor = new Color4(0.09, 0.075, 0.06, 1);

  var camera = new ArcRotateCamera("cam", 2.35, 0.95, 26, new Vector3(0, 0.6, 0), scene);
  camera.lowerRadiusLimit = 3.0;
  camera.upperRadiusLimit = 34;
  camera.lowerBetaLimit = 0.18;
  camera.upperBetaLimit = 1.25;
  camera.minZ = 0.08;
  camera.maxZ = 140;
  camera.panningSensibility = 250;
  camera.multiTouchPanAndZoom = false;
  camera.inertia = 0.85;
  camera.wheelPrecision = 30;
  camera.pinchPrecision = 50;
  camera.attachControl(canvas, true);

  var hemi = new HemisphericLight("hemi", new Vector3(0.2, 1, 0.1), scene);
  hemi.intensity = 0.38;
  hemi.groundColor = new Color3(0.45, 0.36, 0.26);
  var sun = new DirectionalLight("sun", new Vector3(-0.45, -1, 0.35), scene);
  sun.position = new Vector3(6, 12, -6);
  sun.intensity = 0.32;
  var shadows = new ShadowGenerator(1024, sun);
  shadows.useBlurExponentialShadowMap = true;
  var lamp = new PointLight("roomLamp", new Vector3(0, 2.72, 0), scene);
  lamp.diffuse = new Color3(1, 0.72, 0.42);
  lamp.specular = new Color3(0.35, 0.22, 0.12);
  lamp.range = 34; lamp.intensity = 0;
  var bulbMat = null;
  var glassBaseAlpha = 0.35;
  var envOverrideMinutes = null;
  var weather = { status: "loading", temperature: null, humidity: null,
    cloudCover: null, weatherCode: null, observedAt: null, fetchedAt: null };
  try {
    var cachedWeather = JSON.parse(localStorage.getItem("hvWeather1") || "null");
    if (cachedWeather && cachedWeather.temperature != null) {
      weather = cachedWeather; weather.status = "cached";
    }
  } catch (e) {}
  var envState = { time: null, minutes: null, sunElevationDeg: null,
    sunAzimuthDeg: null, daylight: null, weather: weather };
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function smoothstep(a, b, v) {
    var t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t);
  }
  function mix3(a, b, t) {
    return new Color3(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t,
      a.b + (b.b - a.b) * t);
  }
  function pad2(v) { return (v < 10 ? "0" : "") + v; }
  function updateEnvironment() {
    var now = new Date();
    var minutes = envOverrideMinutes == null
      ? now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60
      : envOverrideMinutes;
    var shownMinutes = ((Math.floor(minutes) % 1440) + 1440) % 1440;
    var timeText = pad2(Math.floor(shownMinutes / 60)) + ":" +
      pad2(shownMinutes % 60) + ":" +
      (envOverrideMinutes == null ? pad2(now.getSeconds()) : "00");
    // Approximate solar position for Toride (latitude 35.9): date gives
    // declination, local clock time gives hour angle. Enough for the
    // room light to follow morning / noon / dusk / night continuously.
    var start = new Date(now.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((now - start) / 86400000);
    var decl = -23.44 * Math.cos((360 / 365) * (dayOfYear + 10) * Math.PI / 180);
    var lat = 35.9 * Math.PI / 180, dec = decl * Math.PI / 180;
    var hourAngle = (minutes / 60 - 12) * 15 * Math.PI / 180;
    var sinElev = Math.sin(lat) * Math.sin(dec) +
      Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);
    var elev = Math.asin(Math.max(-1, Math.min(1, sinElev)));
    var azim = Math.atan2(Math.sin(hourAngle),
      Math.cos(hourAngle) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)) + Math.PI;
    var daylight = smoothstep(-7, 14, elev * 180 / Math.PI);
    var twilight = clamp01(1 - Math.abs(elev * 180 / Math.PI + 1) / 9);
    var cloud = weather.cloudCover == null ? 0.35 : clamp01(weather.cloudCover / 100);
    var east = Math.sin(azim) * Math.cos(elev);
    var north = Math.cos(azim) * Math.cos(elev);
    var up = Math.max(0.04, Math.sin(elev));
    // Plan east is world -x (mirrored plan), north is world -z.
    var sunVec = new Vector3(-east, up, -north).normalize();
    sun.position.copyFrom(sunVec.scale(34));
    sun.direction.copyFrom(sunVec.scale(-1));
    if (lightOn) {
      sun.intensity = daylight * (0.42 - cloud * 0.2); // ceiling premise: sun only through windows
      sun.diffuse = mix3(new Color3(1, 0.48, 0.22), new Color3(1, 0.96, 0.88),
        smoothstep(0, 28, elev * 180 / Math.PI));
      hemi.intensity = 0.08 + daylight * (0.34 - cloud * 0.1); // ceiling premise: dim interior
      hemi.diffuse = mix3(new Color3(0.34, 0.42, 0.66),
        new Color3(1, 0.96, 0.88), daylight);
      hemi.groundColor = mix3(new Color3(0.12, 0.1, 0.13),
        new Color3(0.45, 0.36, 0.26), daylight);
      lamp.intensity = 0.38 + (1 - daylight) * 0.95 + twilight * 0.18; // ceiling lamp is main interior light
      scene.shadowsEnabled = daylight > 0.03;
    } else {
      hemi.intensity = 1.45; hemi.diffuse = new Color3(1, 1, 1);
      hemi.groundColor = new Color3(0.55, 0.5, 0.45);
      sun.intensity = 0; lamp.intensity = 0; scene.shadowsEnabled = false;
    }
    if (bulbMat) {
      var glow = lightOn ? clamp01((1 - daylight) + twilight * 0.35) : 0;
      bulbMat.emissiveColor = new Color3(glow, glow * 0.62, glow * 0.28);
    }
    var sky = mix3(new Color3(0.025, 0.04, 0.09),
      new Color3(0.52, 0.72, 0.9), daylight);
    sky = mix3(sky, new Color3(0.98, 0.48, 0.24), twilight * 0.42);
    sky = mix3(sky, new Color3(0.48, 0.52, 0.56), cloud * daylight * 0.38);
    scene.clearColor = new Color4(sky.r, sky.g, sky.b, 1);
    // Humid air fogs the glass a little; dry air clears it.
    glassBaseAlpha = weather.humidity == null ? 0.35
      : 0.24 + clamp01((weather.humidity - 35) / 65) * 0.24;
    var weatherText = weather.temperature == null
      ? "取手 気温・湿度を取得中"
      : "取手 " + weather.temperature.toFixed(1) + "°C・湿度" +
        Math.round(weather.humidity) + "%" +
        (weather.status === "cached" ? "（前回値）" : "");
    envChip.textContent = timeText + "\n" + weatherText;
    envState = { time: timeText, minutes: +minutes.toFixed(2),
      sunElevationDeg: +(elev * 180 / Math.PI).toFixed(2),
      sunAzimuthDeg: +(azim * 180 / Math.PI).toFixed(2),
      daylight: +daylight.toFixed(3), twilight: +twilight.toFixed(3),
      cloudCover: weather.cloudCover, glassAlpha: +glassBaseAlpha.toFixed(3),
      lightOn: lightOn, weather: weather };
    return envState;
  }
  var weatherFetchBusy = false;
  function fetchWeather() {
    if (weatherFetchBusy || typeof fetch !== "function") return Promise.resolve(weather);
    weatherFetchBusy = true;
    var url = "https://api.open-meteo.com/v1/forecast?latitude=35.895&longitude=140.064" +
      "&current=temperature_2m,relative_humidity_2m,cloud_cover,weather_code,is_day" +
      "&timezone=Asia%2FTokyo";
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error("weather " + res.status);
      return res.json();
    }).then(function (data) {
      var c = data && data.current;
      if (!c || c.temperature_2m == null || c.relative_humidity_2m == null) {
        throw new Error("weather payload");
      }
      weather = { status: "live", temperature: +c.temperature_2m,
        humidity: +c.relative_humidity_2m,
        cloudCover: c.cloud_cover == null ? null : +c.cloud_cover,
        weatherCode: c.weather_code == null ? null : +c.weather_code,
        isDay: c.is_day == null ? null : !!c.is_day,
        observedAt: c.time || null, fetchedAt: new Date().toISOString(),
        place: "取手", source: "Open-Meteo" };
      try { localStorage.setItem("hvWeather1", JSON.stringify(weather)); } catch (e) {}
      updateEnvironment(); updateWalls();
      return weather;
    }).catch(function () {
      if (weather.temperature == null) weather.status = "unavailable";
      else weather.status = "cached";
      updateEnvironment();
      return weather;
    }).then(function (w) { weatherFetchBusy = false; return w; });
  }
  // Lighting ON/OFF restored from the old room: ON = sun + shadows +
  // warm ambient (dramatic), OFF = flat bright ambient, no shadows.
  var lightOn = true;
  try { lightOn = localStorage.getItem("hvLight") !== "off"; } catch (e) {}
  function applyLighting() {
    try { localStorage.setItem("hvLight", lightOn ? "on" : "off"); } catch (e) {}
    updateEnvironment();
  }

  function mat(name, r, g, b) {
    var m = new StandardMaterial(name, scene);
    m.diffuseColor = new Color3(r, g, b);
    m.specularColor = new Color3(0.03, 0.03, 0.03);
    return m;
  }
  var MAT = {
    ext:  mat("extWall", 0.84, 0.78, 0.68),
    int:  mat("intWall", 0.9, 0.86, 0.78),
    wood: mat("floorWood", 0.5, 0.36, 0.22),
    wood2:mat("floorWood2", 0.47, 0.34, 0.21),
    tile: mat("floorTile", 0.58, 0.57, 0.53),
    wet:  mat("floorWet", 0.62, 0.72, 0.74),
    wet2: mat("floorWet2", 0.78, 0.8, 0.76),
    closet:mat("floorCloset", 0.7, 0.62, 0.5),
    stair:mat("stair", 0.55, 0.4, 0.26),
    slab: mat("slab", 0.66, 0.58, 0.48),
    door: mat("door", 0.35, 0.24, 0.16),
    glass:mat("glass", 0.55, 0.7, 0.8),
    dummy:mat("dummy", 0.16, 0.15, 0.15),
    head: mat("head", 0.85, 0.68, 0.55)
  };
  MAT.glass.alpha = 0.35;
  MAT.glass.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
  MAT.glass.diffuseColor = new Color3(0.62, 0.78, 0.88);
  MAT.glass.specularColor = new Color3(0.9, 0.95, 1);
  MAT.glass.specularPower = 96;
  MAT.glass.reflectionFresnelParameters = new FresnelParameters();
  MAT.glass.reflectionFresnelParameters.bias = 0.08;
  MAT.glass.reflectionFresnelParameters.power = 2;
  // Real photo textures (embedded): Poly Haven CC0 wood floor, and
  // TextureLabs "Brick 146" walls (texturelabs.org/textures/brick_146).
  // TextureLabs terms: free for integrated use incl. commercial and
  // game scenes, credit not required, but NOT CC0 — the raw file may
  // not be redistributed or offered for download. Embedded here at
  // reduced size, lighting flattened and mirror-tiled so it repeats
  // seamlessly; one tile = 4.8m x 3.2m (brick ~25cm, course ~5.7cm).
  // Diffuse colour stays near-white so the photo carries the colour.
  var FLOOR_TEX = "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";
  var WALL_TEX = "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";
  function photoTex(b64, uScale, vScale) {
    var t = new Texture("data:image/jpeg;base64," + b64, scene);
    t.wrapU = Texture.WRAP_ADDRESSMODE; t.wrapV = Texture.WRAP_ADDRESSMODE;
    t.uScale = uScale; t.vScale = vScale;
    return t;
  }
  MAT.wood.diffuseTexture = photoTex(FLOOR_TEX, 8, 4.5); // one tile = 3m
  MAT.wood.diffuseColor = new Color3(1, 1, 1);
  MAT.ext.diffuseTexture = photoTex(WALL_TEX, 1, 1);
  MAT.ext.diffuseColor = new Color3(1, 1, 1);
  MAT.int.diffuseTexture = MAT.ext.diffuseTexture;
  MAT.int.diffuseColor = new Color3(1, 1, 1);

  var groups = { "1F": [], "2F": [] };
  var extWalls = []; // {mesh, material, side, plane}
  var seq = 0;
  function box(group, name, w, h, d, px, py, pz, material) {
    var mesh = MeshBuilder.CreateBox(name + (++seq), { width: w, height: h, depth: d }, scene);
    mesh.position.set(OX - px, py, pz - OZ);
    mesh.material = material;
    mesh.receiveShadows = true;
    mesh.isPickable = false;
    groups[group].push(mesh);
    return mesh;
  }
  // Room floor slab: plan rect x1,z1,x2,z2 at base height y
  function floor(group, x1, z1, x2, z2, y, material) {
    return box(group, "floor", x2 - x1, 0.08, z2 - z1,
      (x1 + x2) / 2, y - 0.04, (z1 + z2) / 2, material);
  }
  function label(group, text, px, pz, y, scale) {
    var tex = new DynamicTexture("label" + (++seq), { width: 256, height: 80 }, scene, false);
    tex.hasAlpha = true;
    var ctx = tex.getContext();
    ctx.clearRect(0, 0, 256, 80);
    ctx.font = "bold 34px sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(40,30,20,0.85)";
    ctx.fillText(text, 128, 42);
    tex.update();
    var m = new StandardMaterial("labelMat" + seq, scene);
    m.diffuseTexture = tex; m.emissiveColor = new Color3(0.55, 0.5, 0.45);
    m.disableLighting = true; m.backFaceCulling = false;
    var w = (scale || 1.5);
    var mesh = MeshBuilder.CreatePlane("labelMesh" + seq, { width: w, height: w * 0.31 }, scene);
    mesh.rotation.x = Math.PI / 2; mesh.rotation.z = Math.PI;
    mesh.position.set(OX - px, y + 0.012, pz - OZ);
    mesh.material = m; mesh.isPickable = false;
    groups[group].push(mesh);
    return mesh;
  }

  // Wall run along x (fixed z) or along z (fixed x), with openings.
  // openings: [{a: start, b: end, sill: bottom height, top: top height}]
  // side: "N"|"S"|"E"|"W" for exterior (ghostable), null for interior.
  function wall(group, axis, fixed, a1, a2, y, openings, side) {
    var T = side ? 0.12 : 0.09;
    var baseMat = side ? MAT.ext : MAT.int;
    var cuts = (openings || []).slice().sort(function (p, q) { return p.a - q.a; });
    var spans = [], cur = a1;
    cuts.forEach(function (o) {
      if (o.a > cur) spans.push({ a: cur, b: o.a, lo: 0, hi: WALL_H });
      if (o.sill > 0) spans.push({ a: o.a, b: o.b, lo: 0, hi: o.sill });
      if (o.top < WALL_H) spans.push({ a: o.a, b: o.b, lo: o.top, hi: WALL_H });
      // faint glass pane in window openings (sill > 0)
      if (o.sill > 0) spans.push({ a: o.a, b: o.b, lo: o.sill, hi: o.top, glass: true });
      cur = Math.max(cur, o.b);
    });
    if (cur < a2) spans.push({ a: cur, b: a2, lo: 0, hi: WALL_H });
    spans.forEach(function (s) {
      if (s.b - s.a < 0.01 || s.hi - s.lo < 0.01) return;
      var mid = (s.a + s.b) / 2, len = s.b - s.a, h = s.hi - s.lo;
      var material = s.glass ? MAT.glass : baseMat;
      var mesh;
      if (!side) {
        mesh = axis === "x"
          ? box(group, "wall", len, h, T, mid, y + s.lo + h / 2, fixed, material)
          : box(group, "wall", T, h, len, fixed, y + s.lo + h / 2, mid, material);
      } else {
        // exterior (incl. window glass): own material clone so ghosting
        // is per segment; record the exact outward test in world coords
        var m = material.clone("extMat" + (++seq));
        if (!s.glass && m.diffuseTexture) {
          m.diffuseTexture = m.diffuseTexture.clone();
          // brick tile = 4.8m x 3.2m; offsets keep courses aligned
          // across window openings within the same wall run
          m.diffuseTexture.uScale = len / 4.8;
          m.diffuseTexture.vScale = h / 3.2;
          m.diffuseTexture.uOffset = (axis === "x" ? -s.b : s.a) / 4.8;
          m.diffuseTexture.vOffset = s.lo / 3.2;
        }
        mesh = axis === "x"
          ? box(group, "wall", len, h, s.glass ? 0.02 : T, mid, y + s.lo + h / 2, fixed, m)
          : box(group, "wall", s.glass ? 0.02 : T, h, len, fixed, y + s.lo + h / 2, mid, m);
        var plane = axis === "x" ? fixed - OZ : OX - fixed;
        var dir = axis === "x" ? (fixed > OZ ? 1 : -1) : (fixed > OX ? -1 : 1);
        extWalls.push({ mesh: mesh, material: m, side: side, plane: plane,
          axis: axis, dir: dir, glass: !!s.glass, group: group });
      }
      if (!s.glass) shadows.addShadowCaster(mesh);
    });
  }
  function door(a) { return { a: a, b: a + 0.8, sill: 0, top: 2.0 }; }
  function win(a, b, sill, top) { return { a: a, b: b, sill: sill, top: top }; }

  /* ================= wide box room ================= */
  var G = "1F", y = 0;
  var roomFloor = floor(G, 0, 0, 24, 13.5, y, MAT.wood);
  roomFloor.metadata = { neverGhost: true };
  MAT.wood.alpha = 1;
  MAT.wood.transparencyMode = StandardMaterial.MATERIAL_OPAQUE;
  // four exterior walls with windows; nothing else (no furniture)
  wall(G, "x", 0, 0, 24, y, [win(3.6, 8.4, 0.8, 2.35),
    win(15.6, 20.4, 0.8, 2.35)], "N");
  wall(G, "x", 13.5, 0, 24, y, [win(8.0, 16.0, 0.45, 2.45)], "S");
  wall(G, "z", 0, 0, 13.5, y, [win(4.6, 8.9, 0.8, 2.35)], "W");
  wall(G, "z", 24, 0, 13.5, y, [win(4.6, 8.9, 0.8, 2.35)], "E");

  // Ceiling bulb: visible source for the warm night light.
  bulbMat = mat("bulb", 0.92, 0.82, 0.62);
  var bulb = MeshBuilder.CreateSphere("ceilingBulb",
    { diameter: 0.34, segments: 18 }, scene);
  bulb.position.set(0, 2.72, 0); bulb.material = bulbMat; bulb.isPickable = false;
  groups["1F"].push(bulb);
  var cord = MeshBuilder.CreateCylinder("bulbCord",
    { height: 0.3, diameter: 0.025, tessellation: 8 }, scene);
  cord.position.set(0, 2.92, 0); cord.material = MAT.dummy; cord.isPickable = false;
  groups["1F"].push(cord);

  /* ================= mirror + glass reflections ================= */
  var reflectionTextures = [];
  function registerReflection(tex) {
    tex.refreshRate = 2; // every second frame: live, but phone-friendly
    reflectionTextures.push(tex);
    return tex;
  }
  function refreshReflectionLists() {
    var list = scene.meshes.filter(function (m) {
      if (!m.isEnabled() || (m.metadata && m.metadata.noReflect)) return false;
      // Ghosted (alpha-blended) exterior walls in reflections turned
      // the mirror/glass into a flat blue slab and made far walls
      // look vanished. Reflections only ever see opaque geometry.
      var mt = m.material;
      return !mt || mt.alpha >= 0.99;
    });
    reflectionTextures.forEach(function (tex) { tex.renderList = list; });
  }
  // Large framed mirror on the north wall, between the two windows.
  var mirrorTex = registerReflection(new MirrorTexture("wallMirror", 512, scene, true));
  mirrorTex.mirrorPlane = new Plane(0, 0, -1, -(OZ - 0.13)); // normal into the mirror
  var mirrorMat = mat("mirror", 0.08, 0.1, 0.12);
  mirrorMat.reflectionTexture = mirrorTex;
  mirrorMat.specularColor = new Color3(1, 1, 1); mirrorMat.specularPower = 128;
  mirrorMat.backFaceCulling = false;
  var mirrorFrame = box(G, "mirrorFrame", 4.85, 2.32, 0.09, 12, 1.42, 0.1,
    mat("mirrorFrame", 0.24, 0.17, 0.11));
  mirrorFrame.metadata = { noReflect: true };
  var wallMirror = MeshBuilder.CreatePlane("wallMirrorMesh",
    { width: 4.55, height: 2.05 }, scene);
  wallMirror.position.set(0, 1.42, -OZ + 0.16);
  wallMirror.rotation.y = Math.PI; // plane normal -z -> face into the room (+z)
  wallMirror.material = mirrorMat; wallMirror.isPickable = false;
  wallMirror.metadata = { noReflect: true };
  groups["1F"].push(wallMirror);
  // One planar reflection per exterior wall orientation for its glass.
  var glassReflection = {
    N: registerReflection(new MirrorTexture("glassNorth", 256, scene, true)),
    S: registerReflection(new MirrorTexture("glassSouth", 256, scene, true)),
    W: registerReflection(new MirrorTexture("glassWest", 256, scene, true)),
    E: registerReflection(new MirrorTexture("glassEast", 256, scene, true))
  };
  glassReflection.N.mirrorPlane = new Plane(0, 0, -1, -OZ);
  glassReflection.S.mirrorPlane = new Plane(0, 0, 1, -OZ);
  glassReflection.W.mirrorPlane = new Plane(1, 0, 0, -OX);
  glassReflection.E.mirrorPlane = new Plane(-1, 0, 0, -OX);
  extWalls.forEach(function (w) {
    if (!w.glass) return;
    w.material.reflectionTexture = glassReflection[w.side];
    w.mesh.metadata = { noReflect: true };
  });
  MAT.glass.reflectionTexture = mirrorTex; // edit-mode window units

  /* ================= dummy person + random wandering ================= */
  var dummyRoot = new TransformNode("dummy", scene);
  var limbMat = mat("dummyLimb", 0.13, 0.12, 0.14);
  function capsule(name, h, r, px, py, pz, material, parent) {
    var m = MeshBuilder.CreateCapsule(name, { height: h, radius: r, tessellation: 10 }, scene);
    m.position.set(px, py, pz); m.material = material; m.isPickable = false;
    m.parent = parent; shadows.addShadowCaster(m); return m;
  }
  var dummyBody = new TransformNode("dummyBody", scene); dummyBody.parent = dummyRoot;
  capsule("dummy-torso", 1.02, 0.19, 0, 1.04, 0, MAT.dummy, dummyBody);
  var dHead = MeshBuilder.CreateSphere("dummy-head", { diameter: 0.27, segments: 14 }, scene);
  dHead.position.set(0, 1.66, 0); dHead.material = MAT.head; dHead.isPickable = false;
  dHead.parent = dummyBody; shadows.addShadowCaster(dHead);
  capsule("dummy-cap", 0.1, 0.145, 0, 1.76, 0.02, limbMat, dummyBody); // cap shows facing
  function limb(name, px, py, len, r) {
    var pivot = new TransformNode(name, scene);
    pivot.position.set(px, py, 0); pivot.parent = dummyBody;
    capsule(name + "-mesh", len, r, 0, -len / 2, 0, limbMat, pivot);
    return pivot;
  }
  var legL = limb("legL", -0.1, 0.8, 0.78, 0.075), legR = limb("legR", 0.1, 0.8, 0.78, 0.075);
  var armL = limb("armL", -0.27, 1.42, 0.62, 0.055), armR = limb("armR", 0.27, 1.42, 0.62, 0.055);

  /* Constantine swap (v4.74): Tripo model Shoma made + photo texture,
     walk clip included. Capsule dummy stays only until the GLB arrives
     (or if loading fails). Modelling tweaks happen on this figure in-room. */
  var constNode = null, constWalk = null, constReady = false, constError = null;
  function loadConstantine() {
    var getB64 = window.HV_CONSTANTINE_B64 ? Promise.resolve(window.HV_CONSTANTINE_B64)
      : fetch("hv-constantine-b64.js?v=474").then(function (r) {
          if (!r.ok) throw new Error("constantine " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_CONSTANTINE_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("constantine payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      constNode = new TransformNode("constantine", scene);
      constNode.parent = dummyRoot;
      var scale = 1.86 / 0.981; // model height 0.981 units -> 1.86m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = constNode;
        m.isPickable = false;
        if (m.getTotalVertices && m.getTotalVertices() > 0) shadows.addShadowCaster(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = constNode; });
      constNode.scaling.set(scale, scale, scale);
      constNode.rotation.y = Math.PI; // glTF model faces -Z; dummy faces +Z
      // Strip root-motion translation (forward travel) so our wander
      // steering owns the position; keep rotations + hip bob height.
      res.animationGroups.forEach(function (g) {
        g.targetedAnimations = g.targetedAnimations.filter(function (ta) {
          var nm = (ta.target && ta.target.name) || "";
          var prop = ta.animation && ta.animation.targetProperty;
          return !(prop === "position" && /^(Armature|BoneRoot|__root__)/.test(nm));
        });
      });
      constWalk = res.animationGroups.filter(function (g) {
        return /walk/i.test(g.name);
      })[0] || res.animationGroups[0] || null;
      if (constWalk) { constWalk.start(true, 1.0); }
      dummyBody.setEnabled(false);
      constReady = true;
      refreshReflectionLists();
    }).catch(function (e) { constError = String(e && e.message || e); });
  }
  loadConstantine();

  // Waypoint graph in plan coords (x east 0..24, z south 0..13.5).
  // Open empty room; the dummy roams the whole floor.
  var NODES = {
    center: [12, 7.2, 0], north: [12, 2.9, 0],
    northWest: [4.0, 2.7, 0], northEast: [20.0, 2.7, 0],
    west: [3.2, 6.75, 0], east: [20.8, 6.75, 0],
    southWest: [4.0, 11.1, 0], southEast: [20.0, 11.1, 0], south: [12, 11.4, 0]
  };
  var EDGES = [
    ["center", "north"], ["center", "west"], ["center", "east"],
    ["center", "south"], ["center", "southWest"], ["center", "southEast"],
    ["center", "northWest"], ["center", "northEast"],
    ["north", "northWest"], ["north", "northEast"],
    ["north", "west"], ["north", "east"],
    ["northWest", "west"], ["west", "southWest"], ["southWest", "south"],
    ["south", "southEast"], ["southEast", "east"], ["east", "northEast"]
  ];
  var ADJ = {};
  EDGES.forEach(function (e) {
    (ADJ[e[0]] = ADJ[e[0]] || []).push(e[1]);
    (ADJ[e[1]] = ADJ[e[1]] || []).push(e[0]);
  });
  // visitable spots: node -> jitter rect [x1,z1,x2,z2]
  var ROOMS = {
    center: [10.4, 6.2, 13.6, 8.2], north: [10.7, 1.8, 13.3, 4.1],
    northWest: [2.4, 1.7, 5.7, 3.7], northEast: [18.3, 1.7, 21.6, 3.7],
    west: [1.9, 5.7, 4.7, 7.8], east: [19.5, 5.7, 22.3, 7.8],
    southWest: [2.4, 10.0, 5.7, 12.2], southEast: [18.3, 10.0, 21.6, 12.2],
    south: [10.4, 10.5, 13.6, 12.3]
  };
  function dist(a, b) {
    var A = NODES[a], B = NODES[b];
    return Math.hypot(A[0] - B[0], A[1] - B[1]) + Math.abs(A[2] - B[2]) * 1.4;
  }
  function route(from, to) {
    var prev = {}, seen = {}, q = [[0, from]];
    seen[from] = 0;
    while (q.length) {
      q.sort(function (a, b) { return a[0] - b[0]; });
      var cur = q.shift(), d = cur[0], n = cur[1];
      if (n === to) break;
      if (d > seen[n]) continue;
      (ADJ[n] || []).forEach(function (m) {
        var nd = d + dist(n, m);
        if (seen[m] == null || nd < seen[m]) { seen[m] = nd; prev[m] = n; q.push([nd, m]); }
      });
    }
    var path = [], n2 = to;
    while (n2) { path.unshift(n2); n2 = prev[n2]; }
    return path;
  }

  /* Irregular free wander (v4.74): no fixed route or rhythm. He picks
     a mood every fraction of a second to a few seconds — drift in a
     curve, hurry, dawdle, stop and look around, turn on the spot,
     sometimes double back. Walls and edit-mode furniture steer him
     away; speed eases in and out so starts/stops are not robotic. */
  var dummy = {
    x: 12, z: 7.2, y: 0, node: "center", targetRoom: null, path: [], wp: null,
    state: "walk", idleUntil: 0, speed: 0.85, phase: 0, heading: Math.PI,
    autoBoth: false,
    dir: Math.random() * Math.PI * 2, // plan-space heading (dx=cos, dz=sin)
    speedCur: 0, speedGoal: 0.7, turnRate: 0, decideAt: 0,
    mode: "walk", modeUntil: 0, goal: null, lookPhase: Math.random() * 9
  };
  function dummyPlanToWorld() {
    dummyRoot.position.set(OX - dummy.x, dummy.y, dummy.z - OZ);
  }
  function pickTarget(forceRoom) {
    if (forceRoom && ROOMS[forceRoom]) {
      var rect = ROOMS[forceRoom];
      dummy.targetRoom = forceRoom;
      dummy.goal = { x: rect[0] + Math.random() * (rect[2] - rect[0]),
                     z: rect[1] + Math.random() * (rect[3] - rect[1]) };
      dummy.mode = "walk"; dummy.state = "walk"; dummy.decideAt = 0;
    }
  }
  function angDiff(a, b) {
    var d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
  function decide(now) {
    // next decision after an irregular interval
    dummy.decideAt = now + 350 + Math.pow(Math.random(), 1.6) * 3200;
    var r = Math.random();
    if (dummy.goal) { dummy.mode = "walk"; }
    else if (r < 0.13) { // stop, look around for a while
      dummy.mode = "idle";
      dummy.modeUntil = now + 900 + Math.pow(Math.random(), 1.5) * 6500;
      dummy.speedGoal = 0;
      return;
    } else if (r < 0.21) { // turn on the spot to a fresh heading
      dummy.mode = "turn";
      dummy.modeUntil = now + 600 + Math.random() * 1400;
      dummy.turnGoal = dummy.dir + (Math.random() - 0.5) * Math.PI * 1.7;
      dummy.speedGoal = 0;
      return;
    } else dummy.mode = "walk";
    // curved drift: mostly gentle, sometimes a sharp veer / double-back
    var t = Math.random();
    dummy.turnRate = t < 0.62 ? (Math.random() - 0.5) * 0.55
      : t < 0.9 ? (Math.random() - 0.5) * 1.5
      : (Math.random() < 0.5 ? -1 : 1) * (1.1 + Math.random() * 0.9);
    // speed mood: dawdle / stroll / brisk / rare hurry
    var v = Math.random();
    dummy.speedGoal = dummy.speed * (v < 0.3 ? 0.45 + Math.random() * 0.35
      : v < 0.78 ? 0.85 + Math.random() * 0.45
      : v < 0.96 ? 1.35 + Math.random() * 0.45
      : 1.9 + Math.random() * 0.5);
  }
  function updateDummy(dt, now) {
    if (now >= dummy.decideAt && dummy.mode === "walk") decide(now);
    if (dummy.mode !== "walk" && now >= dummy.modeUntil) { dummy.mode = "walk"; decide(now); }
    dummy.state = dummy.mode === "walk" ? "walk" : "idle";

    if (dummy.mode === "turn") {
      var dd = angDiff(dummy.turnGoal, dummy.dir);
      dummy.dir += Math.max(-1.7 * dt, Math.min(1.7 * dt, dd));
      if (Math.abs(dd) < 0.03) { dummy.mode = "walk"; decide(now); }
    } else if (dummy.mode === "walk") {
      dummy.dir += dummy.turnRate * dt
        + Math.sin(now * 0.0007 + dummy.lookPhase) * 0.12 * dt; // breathing wobble
      // goal bias (only when a target room was forced via the API)
      if (dummy.goal) {
        var gx = dummy.goal.x - dummy.x, gz = dummy.goal.z - dummy.z;
        if (Math.hypot(gx, gz) < 0.7) { dummy.goal = null; dummy.targetRoom = null; decide(now); }
        else dummy.dir += angDiff(Math.atan2(gz, gx), dummy.dir) * Math.min(1, dt * 1.6);
      }
      // wall avoidance: steer inward well before the wall
      var margin = 1.6, steer = 0;
      if (dummy.x < margin) steer += (margin - dummy.x) / margin;
      if (dummy.x > 24 - margin) steer -= (dummy.x - (24 - margin)) / margin;
      var inward = null;
      if (dummy.x < margin || dummy.x > 24 - margin)
        inward = Math.atan2(Math.sin(dummy.dir), steer > 0 ? 1 : -1);
      if (dummy.z < margin || dummy.z > 13.5 - margin) {
        var iz = dummy.z < margin ? 1 : -1;
        var cand = Math.atan2(iz, Math.cos(dummy.dir));
        inward = inward == null ? cand
          : Math.atan2(Math.sin(inward) + Math.sin(cand), Math.cos(inward) + Math.cos(cand));
      }
      if (inward != null)
        dummy.dir += angDiff(inward, dummy.dir) * Math.min(1, dt * 2.4);
      // edit-mode furniture avoidance (placed walls/furniture, 1F)
      if (typeof editItems !== "undefined" && editItems) {
        for (var i = 0; i < editItems.length; i++) {
          var it = editItems[i];
          if (it.floor !== "1F") continue;
          var fx = dummy.x - it.x, fz = dummy.z - it.z;
          var fd = Math.hypot(fx, fz), fr = 1.15;
          if (fd > 0.01 && fd < fr) {
            var away = Math.atan2(fz, fx);
            dummy.dir += angDiff(away, dummy.dir) * Math.min(1, dt * 3.2) * (1 - fd / fr + 0.35);
          }
        }
      }
    }
    // ease speed toward the mood (never instant start/stop)
    var accel = dummy.speedGoal > dummy.speedCur ? 0.9 : 1.6;
    dummy.speedCur += Math.max(-accel * dt,
      Math.min(accel * dt, dummy.speedGoal - dummy.speedCur));
    if (dummy.mode === "walk" && dummy.speedCur > 0.01) {
      dummy.x += Math.cos(dummy.dir) * dummy.speedCur * dt;
      dummy.z += Math.sin(dummy.dir) * dummy.speedCur * dt;
      dummy.x = Math.max(0.65, Math.min(23.35, dummy.x));
      dummy.z = Math.max(0.65, Math.min(12.85, dummy.z));
    }
    // nearest named spot, for getDummy() compatibility
    var best = dummy.node, bd = 1e9;
    Object.keys(NODES).forEach(function (n) {
      var d = Math.hypot(NODES[n][0] - dummy.x, NODES[n][1] - dummy.z);
      if (d < bd) { bd = d; best = n; }
    });
    dummy.node = best;

    // facing: plan dir -> world (x mirrored)
    var targetHeading = Math.atan2(-Math.cos(dummy.dir), Math.sin(dummy.dir));
    dummy.heading += angDiff(targetHeading, dummy.heading) * Math.min(1, dt * 5);
    dummyRoot.rotation.y = dummy.heading;
    dummyPlanToWorld();

    if (constReady && constWalk) {
      // walk clip natural speed ~1.2m/s; scale playback to actual speed,
      // freeze near a standing frame when stopped
      if (dummy.speedCur > 0.06) {
        // NOTE: AnimationGroup.start() is a no-op once started, even
        // when paused — that froze his legs at frame 0 in v4.74.
        // play(true) restarts a paused group (or starts a fresh one).
        if (!constWalk.isPlaying) constWalk.play(true);
        constWalk.speedRatio = Math.max(0.35, Math.min(1.9, dummy.speedCur / 1.2));
      } else if (constWalk.isPlaying) {
        constWalk.goToFrame(0); constWalk.pause();
      }
      if (constNode) constNode.rotation.y = Math.PI
        + (dummy.mode === "idle" ? Math.sin(now * 0.00045 + dummy.lookPhase) * 0.45 : 0);
    } else {
      // capsule fallback animation (until Constantine arrives)
      dummy.phase += dt * (2 + dummy.speedCur * 5.2);
      var sw = Math.sin(dummy.phase) * 0.55 * Math.min(1, dummy.speedCur);
      legL.rotation.x = sw; legR.rotation.x = -sw;
      armL.rotation.x = -sw * 0.7; armR.rotation.x = sw * 0.7;
      dummyBody.position.y = Math.abs(Math.cos(dummy.phase)) * 0.035 * Math.min(1, dummy.speedCur);
      dummyBody.rotation.y = dummy.mode === "idle"
        ? Math.sin(now * 0.00035) * 0.5 : 0;
      dummyBody.rotation.x = 0.03 * Math.min(1, dummy.speedCur);
    }
  }
  dummyPlanToWorld();


  /* ================= building edit mode (v4.62) =================
     Shoma can build/move walls, windows, stairs and furniture himself.
     User-added objects are saved to localStorage (hvBuildEdits5-box3);
     v4.67 placements (hvBuildEdits4-box2) are scaled into the new room.
     on every change and restored on load.
     // The base box room itself is not rewritten; editing adds a
     // layer on top of it (reset returns to the box room). */
  var EDIT_KEY = "hvBuildEdits5-box3";
  var editMode = false, editTool = "select", editItems = [], editSel = null;
  var syncEditPanel = function () {};
  var editSeq = 0, editUndo = [], editDrag = null, editTap = null;
  var EDIT_LABEL = { wall: "壁", window: "窓", mirror: "鏡", stairs: "階段",
    table: "テーブル", chair: "椅子", bed: "ベッド", shelf: "本棚", sofa: "ソファ" };
  var EDIT_SIZE = { wall: [2.0, 0.16, 2.4], window: [1.3, 0.18, 2.1],
    mirror: [1.25, 0.16, 2.0], stairs: [0.95, 2.6, 2.7],
    table: [1.4, 0.9, 0.75], chair: [0.5, 0.5, 0.9], bed: [1.1, 2.1, 0.55],
    shelf: [1.0, 0.35, 1.8], sofa: [1.9, 0.9, 0.85] };
  var editWallMat = MAT.ext.clone("editWallMat");
  editWallMat.diffuseTexture = MAT.ext.diffuseTexture.clone();
  editWallMat.diffuseTexture.uScale = 2.0 / 4.8; // 2m edit wall
  editWallMat.diffuseTexture.vScale = 2.4 / 3.2;
  var EMAT = {
    wall: editWallMat, frame: mat("editFrame", 0.32, 0.24, 0.17),
    wood: mat("editWood", 0.55, 0.4, 0.26), dark: mat("editDark", 0.3, 0.22, 0.16),
    cloth: mat("editCloth", 0.45, 0.52, 0.6), cloth2: mat("editCloth2", 0.72, 0.63, 0.5),
    white: mat("editWhite", 0.92, 0.9, 0.85), red: mat("editRed", 0.6, 0.3, 0.26),
    green: mat("editGreen", 0.35, 0.5, 0.38), blue: mat("editBlue", 0.32, 0.42, 0.62)
  };
  function ebox(root, w, h, d, px, py, pz, material, ry) {
    var m = MeshBuilder.CreateBox("editPart" + (++seq), { width: w, height: h, depth: d }, scene);
    m.position.set(px, py, pz); if (ry) m.rotation.y = ry;
    m.material = material; m.receiveShadows = true; m.parent = root;
    shadows.addShadowCaster(m); return m;
  }
  function buildEditObject(type) {
    var root = new TransformNode("edit-" + type, scene);
    if (type === "wall") {
      ebox(root, 2.0, 2.4, 0.12, 0, 1.2, 0, EMAT.wall);
      ebox(root, 2.0, 0.09, 0.16, 0, 0.045, 0, EMAT.dark); // skirting
    } else if (type === "window") {
      // window unit: frame + glass + sill; place it on/against a wall
      ebox(root, 0.09, 1.2, 0.1, -0.6, 1.45, 0, EMAT.frame);
      ebox(root, 0.09, 1.2, 0.1, 0.6, 1.45, 0, EMAT.frame);
      ebox(root, 1.3, 0.09, 0.1, 0, 2.05, 0, EMAT.frame);
      ebox(root, 1.36, 0.07, 0.18, 0, 0.85, 0, EMAT.frame); // sill
      ebox(root, 0.05, 1.15, 0.05, 0, 1.45, 0, EMAT.frame);
      ebox(root, 1.15, 0.05, 0.05, 0, 1.45, 0, EMAT.frame);
      var gl = ebox(root, 1.12, 1.12, 0.02, 0, 1.45, 0, MAT.glass);
      gl.isPickable = true; gl.metadata = { noReflect: true };
      ebox(root, 1.2, 0.85, 0.08, 0, 0.425, 0, EMAT.wall); // wall below sill
    } else if (type === "mirror") {
      ebox(root, 1.25, 2.0, 0.07, 0, 1.25, 0, EMAT.frame);
      var mTex = registerReflection(new MirrorTexture(
        "editMirror" + (++seq), 256, scene, true));
      var mMat = mat("editMirrorMat" + seq, 0.08, 0.1, 0.12);
      mMat.reflectionTexture = mTex;
      mMat.specularColor = new Color3(1, 1, 1); mMat.specularPower = 128;
      var mMesh = MeshBuilder.CreatePlane("editMirrorMesh" + seq,
        { width: 1.08, height: 1.82 }, scene);
      mMesh.position.set(0, 1.25, 0.045); mMesh.rotation.y = Math.PI;
      mMesh.material = mMat; mMesh.parent = root; mMesh.isPickable = true;
      mMesh.metadata = { noReflect: true };
      root.metadata = { mirrorTex: mTex };
    } else if (type === "stairs") {
      for (var i = 0; i < 10; i++) {
        var sh = 0.27 * (i + 1);
        ebox(root, 0.9, sh, 0.26, 0, sh / 2, 1.17 - 0.26 * i, MAT.stair);
      }
      ebox(root, 0.05, 0.05, 2.9, -0.5, 1.85, 0, EMAT.dark, 0).rotation.x = -0.81; // handrail
      ebox(root, 0.05, 0.05, 2.9, 0.5, 1.85, 0, EMAT.dark, 0).rotation.x = -0.81;
    } else if (type === "table") {
      ebox(root, 1.4, 0.06, 0.85, 0, 0.72, 0, EMAT.wood);
      [[-0.62, -0.35], [0.62, -0.35], [-0.62, 0.35], [0.62, 0.35]].forEach(function (p) {
        ebox(root, 0.07, 0.7, 0.07, p[0], 0.35, p[1], EMAT.dark);
      });
    } else if (type === "chair") {
      ebox(root, 0.46, 0.05, 0.44, 0, 0.45, 0, EMAT.wood);
      ebox(root, 0.46, 0.5, 0.05, 0, 0.72, -0.2, EMAT.wood);
      [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(function (p) {
        ebox(root, 0.05, 0.45, 0.05, p[0], 0.225, p[1], EMAT.dark);
      });
    } else if (type === "bed") {
      ebox(root, 1.05, 0.28, 2.05, 0, 0.2, 0, EMAT.dark);
      ebox(root, 0.98, 0.18, 1.95, 0, 0.42, 0, EMAT.white);
      ebox(root, 0.98, 0.1, 1.25, 0, 0.5, 0.32, EMAT.cloth);
      ebox(root, 0.6, 0.12, 0.38, 0, 0.55, -0.72, EMAT.white);
      ebox(root, 1.05, 0.75, 0.07, 0, 0.55, -1.02, EMAT.wood);
    } else if (type === "shelf") {
      ebox(root, 0.05, 1.8, 0.32, -0.48, 0.9, 0, EMAT.wood);
      ebox(root, 0.05, 1.8, 0.32, 0.48, 0.9, 0, EMAT.wood);
      var bookMats = [EMAT.red, EMAT.green, EMAT.blue, EMAT.cloth2];
      for (var s = 0; s < 4; s++) {
        var sy = 0.12 + s * 0.45;
        ebox(root, 1.0, 0.04, 0.32, 0, sy, 0, EMAT.wood);
        for (var b = 0; b < 6; b++) {
          if ((s * 7 + b * 3) % 5 === 4) continue;
          ebox(root, 0.09, 0.3, 0.22, -0.36 + b * 0.14, sy + 0.17, 0, bookMats[(s + b) % 4]);
        }
      }
      ebox(root, 1.0, 0.04, 0.32, 0, 1.82, 0, EMAT.wood);
    } else if (type === "sofa") {
      ebox(root, 1.9, 0.42, 0.88, 0, 0.32, 0, EMAT.cloth);
      ebox(root, 1.9, 0.62, 0.24, 0, 0.72, -0.34, EMAT.cloth);
      ebox(root, 0.24, 0.34, 0.88, -0.84, 0.68, 0, EMAT.cloth);
      ebox(root, 0.24, 0.34, 0.88, 0.84, 0.68, 0, EMAT.cloth);
      ebox(root, 0.78, 0.16, 0.62, -0.42, 0.58, 0.08, EMAT.cloth2);
      ebox(root, 0.78, 0.16, 0.62, 0.42, 0.58, 0.08, EMAT.cloth2);
    }
    return root;
  }
  function editFloorY(f) { return f === "2F" ? FLOOR2_Y : 0; }
  function placeEditRoot(rec) {
    rec.root.position.set(OX - rec.x, editFloorY(rec.floor), rec.z - OZ);
    rec.root.rotation.y = rec.rot;
    rec.root.setEnabled(floorMode === "both" || floorMode === rec.floor);
    var tex = rec.root.metadata && rec.root.metadata.mirrorTex;
    if (tex) {
      var nx = Math.sin(rec.rot), nz = Math.cos(rec.rot);
      var px = rec.root.position.x + nx * 0.045;
      var pz = rec.root.position.z + nz * 0.045;
      tex.mirrorPlane = new Plane(-nx, 0, -nz, nx * px + nz * pz); // normal into the mirror
    }
    refreshReflectionLists();
  }
  function disposeEditRoot(root) {
    var tex = root.metadata && root.metadata.mirrorTex;
    if (tex) {
      reflectionTextures = reflectionTextures.filter(function (t) { return t !== tex; });
      tex.dispose();
    }
    root.dispose();
  }
  function tagEditMeshes(rec) {
    rec.root.getChildMeshes().forEach(function (m) {
      m.isPickable = true; m.metadata = { editId: rec.id };
    });
  }
  function editSnapshot() {
    return JSON.stringify({ items: editItems.map(function (r) {
      return { id: r.id, type: r.type, x: r.x, z: r.z, floor: r.floor, rot: r.rot };
    }) });
  }
  function editSave() {
    try { localStorage.setItem(EDIT_KEY, editSnapshot()); } catch (e) {}
    syncEditPanel();
  }
  function editPushUndo() {
    editUndo.push(editSnapshot());
    if (editUndo.length > 40) editUndo.shift();
  }
  function clearEditObjects() {
    editItems.forEach(function (r) { disposeEditRoot(r.root); });
    editItems = []; editSel = null;
  }
  function restoreEdit(json) {
    var data = null;
    try { data = JSON.parse(json); } catch (e) {}
    clearEditObjects();
    ((data && data.items) || []).forEach(function (it) {
      if (!EDIT_LABEL[it.type]) return;
      var rec = { id: it.id || ("e" + (++editSeq)), type: it.type,
        x: +it.x || 0, z: +it.z || 0, floor: it.floor === "2F" ? "2F" : "1F",
        rot: +it.rot || 0, root: buildEditObject(it.type) };
      var n = parseInt(String(rec.id).replace(/\D/g, ""), 10);
      if (n > editSeq) editSeq = n;
      tagEditMeshes(rec); placeEditRoot(rec); editItems.push(rec);
    });
    updateEditHighlight();
  }
  function addEditObject(type, x, z, floor, rot) {
    editPushUndo();
    var rec = { id: "e" + (++editSeq), type: type,
      x: Math.round(Math.max(-1.5, Math.min(25.5, x)) * 10) / 10,
      z: Math.round(Math.max(-1.5, Math.min(15.0, z)) * 10) / 10,
      floor: floor === "2F" ? "2F" : "1F", rot: rot || 0, root: buildEditObject(type) };
    tagEditMeshes(rec); placeEditRoot(rec); editItems.push(rec);
    editSel = rec.id; editSave(); updateEditHighlight();
    return rec;
  }
  function findEdit(id) {
    for (var i = 0; i < editItems.length; i++) if (editItems[i].id === id) return editItems[i];
    return null;
  }
  function moveEdit(id, x, z) {
    var r = findEdit(id); if (!r) return null;
    r.x = Math.round(Math.max(-1.5, Math.min(25.5, x)) * 10) / 10;
    r.z = Math.round(Math.max(-1.5, Math.min(15.0, z)) * 10) / 10;
    placeEditRoot(r);
    updateEditHighlight(); return r;
  }
  // selection highlight: translucent footprint box
  var editHiMat = mat("editHi", 1, 0.78, 0.25);
  editHiMat.alpha = 0.28; editHiMat.emissiveColor = new Color3(0.6, 0.42, 0.05);
  editHiMat.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
  editHiMat.disableDepthWrite = true;
  var editHi = MeshBuilder.CreateBox("editHi", { width: 1, height: 1, depth: 1 }, scene);
  editHi.material = editHiMat; editHi.isPickable = false; editHi.setEnabled(false);
  editHi.renderingGroupId = 2;
  function updateEditHighlight() {
    var r = editSel ? findEdit(editSel) : null;
    if (!editMode || !r) { editHi.setEnabled(false); return; }
    var s = EDIT_SIZE[r.type] || [1, 1, 1];
    editHi.scaling.set(s[0] + 0.12, s[2], s[1] + 0.12);
    editHi.position.set(OX - r.x, editFloorY(r.floor) + s[2] / 2, r.z - OZ);
    editHi.rotation.y = r.rot;
    editHi.setEnabled(floorMode === "both" || floorMode === r.floor);
  }
  // invisible pick plane at the editing floor height
  var pickMat = mat("editPick", 1, 1, 1);
  pickMat.alpha = 0; pickMat.backFaceCulling = false; pickMat.disableLighting = true; pickMat.disableDepthWrite = true;
  pickMat.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
  var pickPlane = MeshBuilder.CreatePlane("editPickPlane", { width: 40, height: 40 }, scene);
  pickPlane.rotation.x = Math.PI / 2; pickPlane.material = pickMat;
  pickPlane.isPickable = false; pickPlane.renderingGroupId = 3;
  function editPickPlan(e) {
    var rect = canvas.getBoundingClientRect();
    var px = e.clientX - rect.left, py = e.clientY - rect.top;
    var hitObj = scene.pick(px, py, function (m) {
      return m.metadata && m.metadata.editId && m.isEnabled();
    });
    // floor point by ray/plane intersection (mesh picking an alpha-0
    // plane proved unreliable); plane height = editing floor
    var plan = null;
    var ray = scene.createPickingRay(px, py, Matrix.Identity(), camera);
    var py0 = pickPlane.position.y;
    var dist = ray.intersectsPlane(new Plane(0, 1, 0, -py0));
    if (dist != null && dist > 0) {
      var pt = ray.origin.add(ray.direction.scale(dist));
      plan = { x: OX - pt.x, z: pt.z + OZ };
    }
    return { id: hitObj && hitObj.hit && hitObj.pickedMesh
      ? hitObj.pickedMesh.metadata.editId : null, plan: plan };
  }
  function setEditMode(on) {
    editMode = !!on;
    pickPlane.isPickable = editMode;
    pickPlane.position.y = editFloorY(floorMode === "2F" ? "2F" : "1F") + 0.01;
    if (!editMode) { editSel = null; editDrag = null; camera.attachControl(canvas, true); }
    updateEditHighlight(); syncEditPanel(); syncButtons();
  }
  canvas.addEventListener("pointerdown", function (e) {
    if (!editMode) return;
    var hit = editPickPlan(e);
    editTap = { x: e.clientX, y: e.clientY, plan: hit.plan };
    if (hit.id) {
      var r = findEdit(hit.id);
      editSel = hit.id;
      if (r && hit.plan) {
        editPushUndo();
        editDrag = { id: hit.id, dx: r.x - hit.plan.x, dz: r.z - hit.plan.z, moved: false };
        camera.detachControl();
      }
      updateEditHighlight(); syncEditPanel();
    }
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!editMode || !editDrag) return;
    var hit = editPickPlan(e);
    if (hit.plan) {
      moveEdit(editDrag.id, hit.plan.x + editDrag.dx, hit.plan.z + editDrag.dz);
      editDrag.moved = true;
    }
  });
  function editPointerUp(e) {
    if (!editMode) return;
    if (editDrag) {
      if (!editDrag.moved) editUndo.pop();
      editDrag = null; camera.attachControl(canvas, true);
      editSave(); return;
    }
    // tap (not drag) on empty floor with a tool armed -> place it there
    if (editTap && editTool !== "select" &&
        Math.abs(e.clientX - editTap.x) + Math.abs(e.clientY - editTap.y) < 10) {
      var hit = editPickPlan(e);
      if (!hit.id && hit.plan) {
        addEditObject(editTool, hit.plan.x, hit.plan.z,
          floorMode === "2F" ? "2F" : "1F", 0);
      }
    } else if (editTap && editTool === "select" &&
        Math.abs(e.clientX - editTap.x) + Math.abs(e.clientY - editTap.y) < 10) {
      var hit2 = editPickPlan(e);
      if (!hit2.id) { editSel = null; updateEditHighlight(); syncEditPanel(); }
    }
    editTap = null;
  }
  canvas.addEventListener("pointerup", editPointerUp);
  canvas.addEventListener("pointercancel", function () {
    if (editDrag) { editDrag = null; camera.attachControl(canvas, true); editSave(); }
    editTap = null;
  });
  function rotateSelected() {
    var r = editSel ? findEdit(editSel) : null; if (!r) return;
    editPushUndo();
    r.rot = (r.rot + Math.PI / 4) % (Math.PI * 2);
    placeEditRoot(r);
    editSave(); updateEditHighlight();
  }
  function deleteSelected() {
    var r = editSel ? findEdit(editSel) : null; if (!r) return;
    editPushUndo();
    disposeEditRoot(r.root);
    editItems = editItems.filter(function (x) { return x.id !== r.id; });
    editSel = null; editSave(); updateEditHighlight();
  }
  function undoEdit() {
    var prev = editUndo.pop(); if (!prev) return;
    restoreEdit(prev); editSave();
  }
  function clearAllEdits() {
    editPushUndo();
    restoreEdit(JSON.stringify({ items: [] }));
    editSave();
  }
  // restore saved edits on load
  (function loadEdits() {
    var raw = null;
    try { raw = localStorage.getItem(EDIT_KEY); } catch (e) {}
    if (!raw) {
      // migrate v4.67 (18x12) placements into the 24x13.5 room
      try {
        var old = JSON.parse(localStorage.getItem("hvBuildEdits4-box2") || "null");
        if (old && old.items && old.items.length) {
          old.items.forEach(function (it) { it.x = it.x * 24 / 18; it.z = it.z * 13.5 / 12; });
          raw = JSON.stringify(old);
        }
      } catch (e) {}
    }
    if (raw) restoreEdit(raw);
  })();


  /* ================= view logic ================= */
  var FRONT_ALPHA = 0.16;
  // Camera sanitisation (root fix for the old-game slicing bug):
  // two-finger pan could drag the target outside/under the room and
  // pinch could push the camera through floor, walls and the person,
  // so the near plane sliced geometry open. The target now always
  // stays inside the room, radius/beta stay in a range where the
  // camera cannot go under the floor or inside a wall.
  function sanitizeCamera() {
    camera.target.x = Math.max(-10.5, Math.min(10.5, camera.target.x));
    camera.target.z = Math.max(-5.6, Math.min(5.6, camera.target.z));
    camera.target.y = Math.max(0.4, Math.min(2.2, camera.target.y));
    camera.radius = Math.max(3.0, Math.min(34, camera.radius));
    camera.beta = Math.max(0.18, Math.min(1.25, camera.beta));
    if (!isFinite(camera.alpha)) camera.alpha = 2.35;
    if (!isFinite(camera.beta)) camera.beta = 0.95;
    if (!isFinite(camera.radius)) camera.radius = 26;
  }
  function camPos() {
    var sb = Math.sin(camera.beta);
    return new Vector3(
      camera.target.x + camera.radius * sb * Math.cos(camera.alpha),
      camera.target.y + camera.radius * Math.cos(camera.beta),
      camera.target.z + camera.radius * sb * Math.sin(camera.alpha));
  }
  function updateWalls() {
    sanitizeCamera();
    var cam = camPos();
    var sides = {};
    // Ghosting is allowed ONLY when the camera is actually outside
    // the room rectangle. Inside the room every wall stays fully
    // opaque (previously panning inside still ghosted the far wall
    // on whichever plane the camera had crossed, so walls vanished).
    var camOutside = Math.abs(cam.x) > OX || Math.abs(cam.z) > OZ;
    extWalls.forEach(function (w) {
      var coord = w.axis === "x" ? cam.z : cam.x;
      var beyond = w.dir > 0 ? coord > w.plane : coord < w.plane;
      var visible = floorMode === "both" || floorMode === w.group;
      var ghost = wallMode === "auto" && camOutside && beyond && visible;
      if (ghost) sides[w.side] = true;
      w.material.alpha = ghost ? FRONT_ALPHA : (w.glass ? glassBaseAlpha : 1);
      w.material.transparencyMode = (ghost || w.glass)
        ? StandardMaterial.MATERIAL_ALPHABLEND : StandardMaterial.MATERIAL_OPAQUE;
      w.material.disableDepthWrite = ghost;
      w.mesh.renderingGroupId = ghost ? 1 : 0;
    });
    transparentSides = Object.keys(sides).sort();
  }
  var camMode = "free"; // free | person | doll | surveil
  var surveilIdx = 0;
  var SURVEIL = [
    { x: 23.3, z: 0.7, y: 2.6 }, { x: 0.7, z: 0.7, y: 2.6 },
    { x: 0.7, z: 12.8, y: 2.6 }, { x: 23.3, z: 12.8, y: 2.6 }
  ];
  function setFloorMode(mode) { floorMode = mode; applyFloor(); updateWalls(); }
  function setCamMode(mode) {
    camMode = mode;
    if (mode === "doll") {
      setFloorMode("both");
      camera.alpha = 2.35; camera.beta = 0.72; camera.radius = 29;
      camera.target.set(0, 0.9, 0);
    } else if (mode === "person") {
      camera.radius = 4.2; camera.beta = 1.05;
    } else if (mode === "surveil") {
      var c = SURVEIL[surveilIdx % SURVEIL.length];
      camera.target.set(0, 0.8, 0);
      var px = OX - c.x, pz = c.z - OZ;
      camera.alpha = Math.atan2(pz - camera.target.z, px - camera.target.x);
      camera.beta = 1.12;
      camera.radius = Math.hypot(px - camera.target.x, pz - camera.target.z) / Math.sin(camera.beta);
    }
    syncButtons(); updateWalls();
  }
  function applyFloor() {
    groups["1F"].forEach(function (m) { m.setEnabled(floorMode !== "2F"); });
    groups["2F"].forEach(function (m) { m.setEnabled(floorMode !== "1F"); });
    editItems.forEach(placeEditRoot);
    pickPlane.position.y = editFloorY(floorMode === "2F" ? "2F" : "1F") + 0.01;
    updateEditHighlight();
    camera.target.y = floorMode === "2F" ? FLOOR2_Y + 0.6 : 0.6;
    camera.target.x = 0;
    syncButtons();
  }

  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  var HOME_CAM = { alpha: 2.35, beta: 0.95, radius: 26 };
  window.HVWorld = {
    version: "wide-box-room-v469",
    engine: "babylon-9.36.0",
    rooms: ["center", "north", "northWest", "northEast", "west", "east",
      "southWest", "southEast", "south"],
    getState: function () {
      updateWalls();
      var p = camPos();
      return {
        camera: { alphaDeg: +deg(camera.alpha).toFixed(1), betaDeg: +deg(camera.beta).toFixed(1),
          radius: +camera.radius.toFixed(2),
          position: { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2) } },
        wallMode: wallMode, floorMode: floorMode, camMode: camMode, lightOn: lightOn,
        environment: envState,
        reflections: { textures: reflectionTextures.length,
          mirror: true, glassSides: Object.keys(glassReflection) },
        editMode: editMode, editTool: editTool, editCount: editItems.length, editSelected: editSel,
        dummy: window.HVWorld.getDummy(),
        transparentSides: transparentSides.slice(),
        floorAlpha: MAT.wood.alpha,
        opaqueWallSides: ["N","S","E","W"].filter(function (sd) {
          return transparentSides.indexOf(sd) < 0; }),
        meshCount: scene.meshes.length,
        fps: Math.round(engine.getFps())
      };
    },
    setCamera: function (o) {
      o = o || {};
      if (o.alphaDeg != null) camera.alpha = rad(o.alphaDeg);
      if (o.betaDeg != null) camera.beta = rad(o.betaDeg);
      if (o.radius != null) camera.radius = o.radius;
      if (o.target) camera.target.set(o.target.x, o.target.y, o.target.z);
      updateWalls();
      return window.HVWorld.getState();
    },
    setWallMode: function (mode) {
      if (mode !== "auto" && mode !== "none") throw new Error("wallMode: auto|none");
      wallMode = mode; updateWalls(); syncButtons();
      return window.HVWorld.getState();
    },
    setFloor: function (mode) {
      if (["1F", "2F", "both"].indexOf(mode) < 0) throw new Error("floor: 1F|2F|both");
      floorMode = mode; applyFloor(); updateWalls();
      return window.HVWorld.getState();
    },
    getDummy: function () {
      return { x: +dummy.x.toFixed(2), z: +dummy.z.toFixed(2), y: +dummy.y.toFixed(2),
        node: dummy.node, targetRoom: dummy.targetRoom, state: dummy.state,
        mode: dummy.mode, speed: +dummy.speedCur.toFixed(2),
        person: constReady ? "constantine" : "dummy",
        walkPlaying: !!(constWalk && constWalk.isPlaying),
        walkFrame: constWalk && constWalk.animatables[0]
          ? +constWalk.animatables[0].masterFrame.toFixed(1) : null,
        personError: constError,
        floor: dummy.y > 1.35 ? "2F" : "1F" };
    },
    setDummyTarget: function (room) {
      if (!ROOMS[room]) throw new Error("unknown room: " + room);
      pickTarget(room); return window.HVWorld.getDummy();
    },
    setDummySpeed: function (v) { dummy.speed = v; return dummy.speed; },
    getEnvironment: function () { return updateEnvironment(); },
    setTimeOverride: function (minutes) {
      envOverrideMinutes = minutes == null ? null : +minutes;
      updateEnvironment(); updateWalls();
      return window.HVWorld.getState();
    },
    refreshWeather: function () { return fetchWeather(); },
    setLighting: function (on) {
      lightOn = !!on; applyLighting(); syncButtons();
      return window.HVWorld.getState();
    },
    setCamMode: function (mode) {
      if (["free", "person", "doll", "surveil"].indexOf(mode) < 0) throw new Error("camMode");
      if (mode === "surveil" && camMode === "surveil") surveilIdx++;
      setCamMode(mode); return window.HVWorld.getState();
    },
    resetCamera: function () {
      camera.alpha = HOME_CAM.alpha; camera.beta = HOME_CAM.beta; camera.radius = HOME_CAM.radius;
      updateWalls();
      return window.HVWorld.getState();
    },
    edit: {
      setMode: function (on) { setEditMode(on); return window.HVWorld.getState(); },
      setTool: function (t) { editTool = t; syncEditPanel(); return editTool; },
      add: function (type, x, z, floor, rot) {
        var r = addEditObject(type, x, z, floor, rot);
        return { id: r.id, type: r.type, x: r.x, z: r.z, floor: r.floor, rot: r.rot };
      },
      list: function () { return JSON.parse(editSnapshot()); },
      move: function (id, x, z) { editPushUndo(); var r = moveEdit(id, x, z); editSave();
        return r ? { id: r.id, x: r.x, z: r.z } : null; },
      select: function (id) { editSel = id; updateEditHighlight(); syncEditPanel(); return editSel; },
      rotate: function () { rotateSelected(); return window.HVWorld.getState(); },
      remove: function () { deleteSelected(); return window.HVWorld.getState(); },
      undo: function () { undoEdit(); return window.HVWorld.getState(); },
      clear: function () { clearAllEdits(); return window.HVWorld.getState(); },
      pickAt: function (x, y) { return editPickPlan({ clientX: x, clientY: y }); }
    },
    command: function (cmd) {
      if (!cmd || !cmd.type) throw new Error("command needs {type}");
      if (cmd.type === "getState") return window.HVWorld.getState();
      if (cmd.type === "setCamera") return window.HVWorld.setCamera(cmd);
      if (cmd.type === "setWallMode") return window.HVWorld.setWallMode(cmd.mode);
      if (cmd.type === "setFloor") return window.HVWorld.setFloor(cmd.mode);
      if (cmd.type === "resetCamera") return window.HVWorld.resetCamera();
      if (cmd.type === "setCamMode") return window.HVWorld.setCamMode(cmd.mode);
      if (cmd.type === "setLighting") return window.HVWorld.setLighting(cmd.on);
      if (cmd.type === "getEnvironment") return window.HVWorld.getEnvironment();
      if (cmd.type === "setTimeOverride") return window.HVWorld.setTimeOverride(cmd.minutes);
      if (cmd.type === "setDummyTarget") return window.HVWorld.setDummyTarget(cmd.room);
      throw new Error("unknown command: " + cmd.type);
    }
  };


  // v4.72: room controls are icon-only (labels live in aria-label/title)
  // so the whole bar fits one row and the 3D view gets the height back.
  function hvIcon(paths) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var HV_ICON = {
    person: hvIcon('<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>'),
    doll: hvIcon('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>'),
    surveil: hvIcon('<path d="M3 8.5 15 6l1.2 5L4.2 13.5z"/><path d="M16.2 8.2 21 6.5v6l-4-1.2"/><path d="M8 13l-1 4h5"/>'),
    free: hvIcon('<path d="M12 3v18M3 12h18"/><path d="M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>'),
    wall: hvIcon('<path d="M4 5h16M4 12h16M4 19h16M4 5v14M20 5v14M9 5v7M15 12v7M9 12v7"/>'),
    reset: hvIcon('<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'),
    light: hvIcon('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>'),
    edit: hvIcon('<path d="M14.5 4.5 19.5 9.5 9 20H4v-5z"/><path d="M12.5 6.5l5 5"/>')
  };
  var bar = document.getElementById("hvCamBar");
  var wallBtn = null, floorBtn = null, lightBtn = null, camBtns = {};
  function syncButtons() {
    if (wallBtn) { var wl = "壁透過：" + (wallMode === "auto" ? "自動" : "なし");
      wallBtn.setAttribute("aria-label", wl); wallBtn.title = wl;
      wallBtn.classList.toggle("on", wallMode === "auto"); }
    if (floorBtn) { var fl = "階：" + (floorMode === "both" ? "両方" : floorMode);
      floorBtn.setAttribute("aria-label", fl); floorBtn.title = fl; }
    if (lightBtn) {
      var ll = "ライティング：" + (lightOn ? "ON" : "OFF");
      lightBtn.setAttribute("aria-label", ll); lightBtn.title = ll;
      lightBtn.setAttribute("aria-pressed", lightOn ? "true" : "false");
      lightBtn.classList.toggle("on", lightOn);
    }
    Object.keys(camBtns).forEach(function (k) {
      camBtns[k].classList.toggle("on", k === camMode);
    });
  }
  if (bar) {
    bar.innerHTML = "";
    bar.style.flexWrap = "nowrap";
    var btnStyle =
      "flex:1 1 0;min-width:0;height:38px;padding:2px;border-radius:10px;" +
      "border:1px solid var(--border,#8884);background:var(--card);color:var(--text);" +
      "display:flex;align-items:center;justify-content:center;" +
      "-webkit-touch-callout:none;user-select:none;touch-action:manipulation;";
    function mkBtn(label, fn, icon) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hv-kenney-btn"; b.style.cssText = btnStyle;
      if (icon) b.innerHTML = icon; else b.textContent = label;
      if (label) { b.setAttribute("aria-label", label); b.title = label; }
      b.addEventListener("click", fn); bar.appendChild(b); return b;
    }
    [["person", "人物"], ["doll", "ドールハウス"], ["surveil", "監視カメラ"], ["free", "自由"]].forEach(function (pair) {
      camBtns[pair[0]] = mkBtn(pair[1], function () { window.HVWorld.setCamMode(pair[0]); }, HV_ICON[pair[0]]);
    });
    wallBtn = mkBtn("壁透過", function () {
      window.HVWorld.setWallMode(wallMode === "auto" ? "none" : "auto");
    }, HV_ICON.wall);
    mkBtn("視点リセット", function () { window.HVWorld.resetCamera(); }, HV_ICON.reset);
    lightBtn = mkBtn("ライティング", function () { window.HVWorld.setLighting(!lightOn); }, HV_ICON.light);
    syncButtons();
  // ---- building edit panel ----
  var editBtn = null, editPanel = null, editStatus = null, editToolBtns = {};
  syncEditPanel = function () {
    if (editBtn) {
      var el2 = "建物編集：" + (editMode ? "ON" : "OFF");
      editBtn.setAttribute("aria-label", el2); editBtn.title = el2;
      editBtn.classList.toggle("on", editMode);
      editBtn.setAttribute("aria-pressed", editMode ? "true" : "false");
    }
    if (editPanel) editPanel.style.display = editMode ? "" : "none";
    Object.keys(editToolBtns).forEach(function (k) {
      editToolBtns[k].classList.toggle("on", k === editTool);
    });
    if (editStatus) {
      var r = editSel ? findEdit(editSel) : null;
      editStatus.textContent = r
        ? "選択中：" + EDIT_LABEL[r.type] + "（ドラッグで移動／回転・削除ボタン）・保存済み " + editItems.length + "点"
        : editTool === "select"
          ? "置いたものをタップして選択、ドラッグで移動。保存済み " + editItems.length + "点"
          : EDIT_LABEL[editTool] + "：床をタップした場所に置く（" +
            (floorMode === "2F" ? "2F" : "1F") + "）・保存済み " + editItems.length + "点";
    }
  };
  if (bar) {
    editBtn = mkBtn("建物編集", function () { setEditMode(!editMode); }, HV_ICON.edit);
    editPanel = document.createElement("div");
    editPanel.id = "hvEditPanel";
    // fixed overlay so opening the panel never shrinks the 3D view
    editPanel.style.cssText = "display:none;position:fixed;left:6px;right:6px;bottom:58px;z-index:80;" +
      "max-height:46vh;overflow:auto;padding:8px;border-radius:14px;" +
      "border:1px solid var(--border,#8884);background:var(--card);box-shadow:0 10px 34px rgba(0,0,0,.45);";
    // Back button INSIDE the panel: the panel overlays the bar that holds
    // the 建物編集 toggle, so without this there is no way out of edit mode.
    var headRow = document.createElement("div");
    headRow.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:7px;";
    var backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "hv-kenney-btn on";
    backBtn.textContent = "‹ 戻る";
    backBtn.setAttribute("aria-label", "建物編集を終わって戻る");
    backBtn.style.cssText = btnStyle +
      "flex:0 1 auto;padding:9px 18px;font-size:calc(var(--fs)*.95);font-weight:700;" +
      "background:var(--accent);color:#241a10;border-color:transparent;";
    backBtn.addEventListener("click", function () { setEditMode(false); });
    headRow.appendChild(backBtn);
    var headTitle = document.createElement("div");
    headTitle.textContent = "建物編集";
    headTitle.style.cssText = "font-size:calc(var(--fs)*.95);font-weight:700;color:var(--text);" +
      "-webkit-touch-callout:none;user-select:none;";
    headRow.appendChild(headTitle);
    editPanel.appendChild(headRow);
    var tools = [["select", "選択・移動"], ["wall", "壁"], ["window", "窓"],
      ["mirror", "鏡"], ["stairs", "階段"],
      ["table", "テーブル"], ["chair", "椅子"], ["bed", "ベッド"], ["shelf", "本棚"], ["sofa", "ソファ"]];
    var row1 = document.createElement("div");
    row1.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;";
    tools.forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hv-kenney-btn"; b.textContent = pair[1];
      b.style.cssText = btnStyle + "flex:0 1 auto;padding:7px 11px;";
      b.addEventListener("click", function () { editTool = pair[0]; syncEditPanel(); });
      editToolBtns[pair[0]] = b; row1.appendChild(b);
    });
    editPanel.appendChild(row1);
    var row2 = document.createElement("div");
    row2.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;";
    [["回転", rotateSelected], ["削除", deleteSelected], ["元に戻す", undoEdit],
     ["全部消す", function () {
        if (window.confirm("置いた壁・家具などを全部消して、元の箱部屋に戻す？")) clearAllEdits();
      }]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hv-kenney-btn"; b.textContent = pair[0];
      b.style.cssText = btnStyle + "flex:1 1 21%;";
      b.addEventListener("click", pair[1]); row2.appendChild(b);
    });
    editPanel.appendChild(row2);
    editStatus = document.createElement("div");
    editStatus.style.cssText = "margin-top:7px;font-size:calc(var(--fs)*.78);color:var(--muted,#aa9);" +
      "-webkit-touch-callout:none;user-select:none;line-height:1.5;";
    editPanel.appendChild(editStatus);
    var note = document.createElement("div");
    note.style.cssText = editStatus.style.cssText;
    note.textContent = "自動保存（この端末）。" +
      "箱部屋の壁はそのまま、その上に足していく形。";
    editPanel.appendChild(note);
    bar.parentNode.insertBefore(editPanel, bar.nextSibling);
    syncEditPanel();
  }
  }
  // resolution bar (restored): internal render width in px
  var resRow = document.querySelector(".hv-res-row");
  var resInput = document.getElementById("hvRes");
  var resVal = document.getElementById("hvResVal");
  function applyRes() {
    if (!resInput) return;
    var v = +resInput.value;
    if (resVal) resVal.textContent = v + "px";
    var w = wrap.getBoundingClientRect().width || 360;
    engine.setHardwareScalingLevel(Math.max(0.4, w / v));
    try { localStorage.setItem("hvRes", String(v)); } catch (e) {}
  }
  if (resRow && resInput) {
    resRow.style.display = "";
    var saved = 280;
    try { saved = +localStorage.getItem("hvRes") || 280; } catch (e) {}
    resInput.value = Math.min(800, Math.max(120, saved));
    resInput.addEventListener("input", applyRes);
  }

  var downX = 0, downY = 0, dragged = false;
  canvas.addEventListener("pointerdown", function (e) { downX = e.clientX; downY = e.clientY; dragged = false; });
  canvas.addEventListener("pointermove", function (e) {
    if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 8) dragged = true;
  });
  wrap.addEventListener("click", function (e) {
    if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
  }, true);

  function resize() {
    var r = wrap.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) { engine.resize(); applyRes(); }
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", function () { setTimeout(resize, 200); });

  var lastT = performance.now();
  engine.runRenderLoop(function () {
    var home = document.getElementById("view-home");
    if (document.hidden) return;
    if (home && !home.classList.contains("active")) return;
    var now = performance.now();
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    updateDummy(dt, now);
    if (camMode === "person") {
      var tx = OX - dummy.x, ty = dummy.y + 1.25, tz = dummy.z - OZ;
      camera.target.x += (tx - camera.target.x) * 0.08;
      camera.target.y += (ty - camera.target.y) * 0.08;
      camera.target.z += (tz - camera.target.z) * 0.08;
    }
    updateWalls();
    refreshReflectionLists();
    scene.render();
  });
  resize();
  applyFloor();
  applyLighting();
  updateWalls();
  refreshReflectionLists();
  fetchWeather();
  setInterval(function () { updateEnvironment(); updateWalls(); }, 1000);
  setInterval(fetchWeather, 10 * 60 * 1000);
})();
