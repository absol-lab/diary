// Human Voyager world — wide box room (v4.69).
// Shoma asked for three times the room and Kenney UI Pack Adventure
// (CC0) applied to the app UI: one open space 24m x 13.5m (three
// times the floor area of v4.66's 12m x 9m), four exterior walls with windows,
// real wood floor + painted-plaster wall textures (Poly Haven CC0,
// embedded), no furniture at all. Dummy wanders the whole room.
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
  camera.lowerRadiusLimit = 1.2;
  camera.upperRadiusLimit = 44;
  camera.lowerBetaLimit = 0.15;
  camera.upperBetaLimit = 1.48;
  camera.panningSensibility = 250;
  camera.multiTouchPanAndZoom = false;
  camera.inertia = 0.85;
  camera.wheelPrecision = 30;
  camera.pinchPrecision = 50;
  camera.attachControl(canvas, true);

  var hemi = new HemisphericLight("hemi", new Vector3(0.2, 1, 0.1), scene);
  hemi.intensity = 0.85;
  hemi.groundColor = new Color3(0.45, 0.36, 0.26);
  var sun = new DirectionalLight("sun", new Vector3(-0.45, -1, 0.35), scene);
  sun.position = new Vector3(6, 12, -6);
  sun.intensity = 0.75;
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
      sun.intensity = daylight * (0.95 - cloud * 0.45);
      sun.diffuse = mix3(new Color3(1, 0.48, 0.22), new Color3(1, 0.96, 0.88),
        smoothstep(0, 28, elev * 180 / Math.PI));
      hemi.intensity = 0.2 + daylight * (0.72 - cloud * 0.2);
      hemi.diffuse = mix3(new Color3(0.34, 0.42, 0.66),
        new Color3(1, 0.96, 0.88), daylight);
      hemi.groundColor = mix3(new Color3(0.12, 0.1, 0.13),
        new Color3(0.45, 0.36, 0.26), daylight);
      lamp.intensity = (1 - daylight) * 1.25 + twilight * 0.18;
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
  // Real photo textures (Poly Haven CC0, 512px embedded): wood floor
  // and painted plaster walls. Diffuse colour stays near-white so the
  // photo itself carries the colour.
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
  MAT.ext.diffuseColor = new Color3(1, 0.98, 0.94);
  MAT.int.diffuseTexture = MAT.ext.diffuseTexture;
  MAT.int.diffuseColor = new Color3(1, 0.98, 0.94);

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
          m.diffuseTexture.uScale = len / 2.5; // plaster tile = 2.5m
          m.diffuseTexture.vScale = h / 2.5;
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
  floor(G, 0, 0, 24, 13.5, y, MAT.wood);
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
      return m.isEnabled() && !(m.metadata && m.metadata.noReflect);
    });
    reflectionTextures.forEach(function (tex) { tex.renderList = list; });
  }
  // Large framed mirror on the north wall, between the two windows.
  var mirrorTex = registerReflection(new MirrorTexture("wallMirror", 512, scene, true));
  mirrorTex.mirrorPlane = new Plane(0, 0, -1, -(OZ - 0.13)); // normal into the mirror
  var mirrorMat = mat("mirror", 0.08, 0.1, 0.12);
  mirrorMat.reflectionTexture = mirrorTex;
  mirrorMat.specularColor = new Color3(1, 1, 1); mirrorMat.specularPower = 128;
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

  var dummy = {
    x: 12, z: 7.2, y: 0, node: "center", targetRoom: null, path: [], wp: null,
    state: "idle", idleUntil: 0, speed: 0.85, phase: 0, heading: Math.PI, autoBoth: false
  };
  function dummyPlanToWorld() {
    dummyRoot.position.set(OX - dummy.x, dummy.y, dummy.z - OZ);
  }
  function pickTarget(forceRoom) {
    var names = Object.keys(ROOMS).filter(function (r) { return r !== dummy.node; });
    var room = forceRoom || names[Math.floor(Math.random() * names.length)];
    var rect = ROOMS[room];
    var dest = {
      x: rect[0] + Math.random() * (rect[2] - rect[0]),
      z: rect[1] + Math.random() * (rect[3] - rect[1]),
      y: NODES[room][2]
    };
    dummy.targetRoom = room;
    dummy.path = route(dummy.node, room).slice(1).map(function (n) {
      return { x: NODES[n][0], z: NODES[n][1], y: NODES[n][2], node: n };
    });
    dummy.path.push({ x: dest.x, z: dest.z, y: dest.y, node: room });
    dummy.state = "walk";
  }
  function updateDummy(dt, now) {
    if (dummy.state === "idle") {
      dummy.phase += dt * 1.6;
      legL.rotation.x = legR.rotation.x = armL.rotation.x = armR.rotation.x = 0;
      dummyBody.position.y = Math.sin(dummy.phase) * 0.008;
      dummyBody.rotation.y = Math.sin(now * 0.00035) * 0.5; // looking around
      if (now >= dummy.idleUntil) pickTarget();
    } else {
      dummyBody.rotation.y = 0;
      var wp = dummy.path[0];
      if (!wp) {
        dummy.state = "idle";
        dummy.idleUntil = now + 2500 + Math.random() * 4500;
      } else {
        var dx = wp.x - dummy.x, dz = wp.z - dummy.z, dy = wp.y - dummy.y;
        var dh = Math.hypot(dx, dz);
        var onStairs = Math.abs(dy) > 0.01 && dh < 1.2;
        var sp = dummy.speed * (onStairs ? 0.62 : 1);
        var step = sp * dt;
        if (dh <= Math.max(step, 0.02)) {
          dummy.x = wp.x; dummy.z = wp.z; dummy.y = wp.y;
          if (wp.node) dummy.node = wp.node;
          dummy.path.shift();
        } else {
          dummy.x += dx / dh * step; dummy.z += dz / dh * step;
          dummy.y += dy * (step / dh);
          var targetHeading = Math.atan2(-dx, dz); // plan -> world (x mirrored)
          var dh2 = targetHeading - dummy.heading;
          while (dh2 > Math.PI) dh2 -= Math.PI * 2;
          while (dh2 < -Math.PI) dh2 += Math.PI * 2;
          dummy.heading += dh2 * Math.min(1, dt * 7);
        }
        dummy.phase += dt * sp * 5.2;
        var sw = Math.sin(dummy.phase) * 0.55;
        legL.rotation.x = sw; legR.rotation.x = -sw;
        armL.rotation.x = -sw * 0.7; armR.rotation.x = sw * 0.7;
        dummyBody.position.y = Math.abs(Math.cos(dummy.phase)) * 0.035;
        dummyBody.rotation.x = onStairs ? 0.1 : 0.03;
      }
    }
    dummyRoot.rotation.y = dummy.heading;
    dummyPlanToWorld();
    // follow between floors: 1F view -> both while upstairs (only if we switched)
    if (dummy.y > 1.35 && floorMode === "1F") { dummy.autoBoth = true; setFloorMode("both"); }
    if (dummy.y < 0.4 && dummy.autoBoth && floorMode === "both") { dummy.autoBoth = false; setFloorMode("1F"); }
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
  var EMAT = {
    wall: MAT.ext, frame: mat("editFrame", 0.32, 0.24, 0.17),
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
  var FRONT_ALPHA = 0.07;
  function camPos() {
    var sb = Math.sin(camera.beta);
    return new Vector3(
      camera.target.x + camera.radius * sb * Math.cos(camera.alpha),
      camera.target.y + camera.radius * Math.cos(camera.beta),
      camera.target.z + camera.radius * sb * Math.sin(camera.alpha));
  }
  function updateWalls() {
    var cam = camPos();
    var sides = {};
    extWalls.forEach(function (w) {
      var coord = w.axis === "x" ? cam.z : cam.x;
      var beyond = w.dir > 0 ? coord > w.plane : coord < w.plane;
      var visible = floorMode === "both" || floorMode === w.group;
      var ghost = wallMode === "auto" && beyond && visible;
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

  var bar = document.getElementById("hvCamBar");
  var wallBtn = null, floorBtn = null, lightBtn = null, camBtns = {};
  function syncButtons() {
    if (wallBtn) wallBtn.textContent = "壁透過：" + (wallMode === "auto" ? "自動" : "なし");
    if (floorBtn) floorBtn.textContent = "階：" + (floorMode === "both" ? "両方" : floorMode);
    if (lightBtn) {
      lightBtn.textContent = "ライティング：" + (lightOn ? "ON" : "OFF");
      lightBtn.setAttribute("aria-pressed", lightOn ? "true" : "false");
      lightBtn.classList.toggle("on", lightOn);
    }
    Object.keys(camBtns).forEach(function (k) {
      camBtns[k].classList.toggle("on", k === camMode);
    });
  }
  if (bar) {
    bar.innerHTML = "";
    bar.style.flexWrap = "wrap";
    var btnStyle =
      "flex:1 1 21%;padding:7px 4px;border-radius:999px;border:1px solid var(--border,#8884);" +
      "background:var(--card);color:var(--text);font-size:calc(var(--fs)*.82);" +
      "-webkit-touch-callout:none;user-select:none;touch-action:manipulation;white-space:nowrap;";
    function mkBtn(label, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hv-kenney-btn"; b.style.cssText = btnStyle; b.textContent = label;
      b.addEventListener("click", fn); bar.appendChild(b); return b;
    }
    [["person", "人物"], ["doll", "ドールハウス"], ["surveil", "監視カメラ"], ["free", "自由"]].forEach(function (pair) {
      camBtns[pair[0]] = mkBtn(pair[1], function () { window.HVWorld.setCamMode(pair[0]); });
    });
    wallBtn = mkBtn("", function () {
      window.HVWorld.setWallMode(wallMode === "auto" ? "none" : "auto");
    });
    mkBtn("視点リセット", function () { window.HVWorld.resetCamera(); });
    lightBtn = mkBtn("", function () { window.HVWorld.setLighting(!lightOn); });
    lightBtn.style.flex = "0 1 32%";
    syncButtons();
  // ---- building edit panel ----
  var editBtn = null, editPanel = null, editStatus = null, editToolBtns = {};
  syncEditPanel = function () {
    if (editBtn) {
      editBtn.textContent = "建物編集：" + (editMode ? "ON" : "OFF");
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
    editBtn = mkBtn("", function () { setEditMode(!editMode); });
    editBtn.style.flex = "0 1 32%";
    editPanel = document.createElement("div");
    editPanel.id = "hvEditPanel";
    // fixed overlay so opening the panel never shrinks the 3D view
    editPanel.style.cssText = "display:none;position:fixed;left:10px;right:10px;bottom:88px;z-index:80;" +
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
