// Human Voyager world — HOUSE & ATELIER plan 02 (v4.95).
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
import { Vector3, Color3, Color4, Matrix, Quaternion } from "@babylonjs/core/Maths/math";
import { Plane } from "@babylonjs/core/Maths/math.plane";
import "@babylonjs/core/Culling/ray";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { PointLight } from "@babylonjs/core/Lights/pointLight";
import { SpotLight } from "@babylonjs/core/Lights/spotLight";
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

  // Plan coordinates: site x east 0..26, z south 0..18 (2D plan 02).
  // World: centred on the site, north = -z, plan east = world -x.
  var OX = 13, OZ = 9, WALL_H = 3.0, FLOOR2_Y = 3.0;
  // SCALE STANDARD (v4.82): 1 world unit = 1 metre. The person is
  // PERSON_H = 1.86m tall and every object is sized in real metres
  // against that height (sketchbook 0.32m, mug 0.095m, chair seat
  // 0.45m, table 0.75m, door head 2.0m, ceiling/wall 3.0m).
  // The room itself stays 24m x 13.5m because Shoma asked for a
  // room three times the original floor area; objects inside it
  // must NOT be enlarged to fill it.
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
  // v4.94 (Shoma approved trial): ACES tone mapping. Exposure up a
  // little to offset ACES darkening. Weak bloom needs
  // DefaultRenderingPipeline, which is not in the current bundle
  // (no rebuild route on this cell) — deferred, see report.
  scene.imageProcessingConfiguration.toneMappingEnabled = true;
  scene.imageProcessingConfiguration.toneMappingType = 1; // ACES
  scene.imageProcessingConfiguration.exposure = 1.7;
  scene.imageProcessingConfiguration.contrast = 1.0;

  var camera = new ArcRotateCamera("cam", 0.8, 0.78, 37, new Vector3(1, 0.7, -0.5), scene);
  camera.lowerRadiusLimit = 0.9; // v4.92: close-up zoom for small props
  camera.upperRadiusLimit = 42;
  camera.lowerBetaLimit = 0.18;
  camera.upperBetaLimit = 1.25;
  camera.minZ = 0.03;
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
  shadows.blurKernel = 16; shadows.bias = 0.0004; shadows.normalBias = 0.02;
  shadows.darkness = 0.22;
  // v4.93/v4.94: interior lights with shadows. v4.94 root fix: v4.93
  // added ~5x warm spot intensity with narrow angles, making hard
  // circular pools on the floor (Shoma). Now wide angle (2.9rad) +
  // high exponent soft falloff, no specular, total budget near v4.92,
  // spots mainly carry contact shadows. Until now the only
  // shadow came from the sun and shadowsEnabled turned OFF at
  // night, so chairs/people floated with no contact shadow at all
  // (Shoma, 2026-12-13). Ceiling bare bulb + hanging industrial
  // lamp + floor lamp each get a downward SpotLight with its own
  // shadow map; casters register into every generator.
  var shadowGens = [shadows];
  var shadowCasters = [];
  function addCaster(m) {
    shadowCasters.push(m);
    shadowGens.forEach(function (g) { g.addShadowCaster(m); });
  }
  function makeSpotShadow(light, size) {
    var g = new ShadowGenerator(size, light);
    g.useBlurExponentialShadowMap = true;
    g.blurKernel = 12; g.bias = 0.0004; g.normalBias = 0.02;
    g.darkness = 0.08;
    shadowCasters.forEach(function (m) { g.addShadowCaster(m); });
    shadowGens.push(g);
    return g;
  }
  // user light level (slider, v4.93), 0..2, default 1
  var lightLevel = 1;
  try { var ll0 = parseFloat(localStorage.getItem("hvLightLevel"));
    if (ll0 >= 0 && ll0 <= 2) lightLevel = ll0; } catch (e) {}
  // v4.95 house lights. Babylon feeds a material only the first
  // maxSimultaneousLights scene lights IN SCENE ORDER (no distance
  // sort), so creation order is importance order and mat() raises
  // the cap to 8: hemi, sun, living spot, table spot, floor-lamp
  // spot, red-corridor point, atelier point, kitchen point.
  // living bare bulb spot (plan 7.8,8.8)
  var bulbSpot = new SpotLight("bulbSpot",
    new Vector3(OX - 7.8, 2.66, 8.8 - OZ), new Vector3(0, -1, 0),
    2.9, 3.5, scene);
  bulbSpot.diffuse = new Color3(1, 0.84, 0.64);
  bulbSpot.specular = new Color3(0, 0, 0);
  bulbSpot.range = 22; bulbSpot.intensity = 0;
  makeSpotShadow(bulbSpot, 1024);
  // hanging industrial lamp over the living table (plan 10.0,8.6)
  var hangSpot = new SpotLight("hangSpot",
    new Vector3(OX - 10.0, 1.95, 8.6 - OZ), new Vector3(0, -1, 0),
    2.9, 3.5, scene);
  hangSpot.diffuse = new Color3(1, 0.84, 0.64);
  hangSpot.specular = new Color3(0, 0, 0);
  hangSpot.range = 14; hangSpot.intensity = 0;
  makeSpotShadow(hangSpot, 1024);
  // floor lamp (Kenney Lamp Round Floor, CC0) by the armchair, plan 5.75,6.95
  var FLOOR_LAMP = { x: 5.75, z: 6.95 };
  var floorSpot = new SpotLight("floorSpot",
    new Vector3(OX - FLOOR_LAMP.x, 1.42, FLOOR_LAMP.z - OZ),
    new Vector3(0, -1, 0), 2.9, 3.5, scene);
  floorSpot.diffuse = new Color3(1, 0.84, 0.64);
  floorSpot.specular = new Color3(0, 0, 0);
  floorSpot.range = 15; floorSpot.intensity = 0;
  makeSpotShadow(floorSpot, 1024);
  // red corridor: one warm-red point at the middle bare bulb
  // (plan 7.5,5.9); the three bulb visuals glow emissive
  var corridorPoint = new PointLight("corridorPoint",
    new Vector3(OX - 7.5, 2.4, 5.9 - OZ), scene);
  corridorPoint.diffuse = new Color3(1, 0.52, 0.38);
  corridorPoint.specular = new Color3(0, 0, 0);
  corridorPoint.range = 15; corridorPoint.intensity = 0;
  // atelier point between the two bare bulbs (plan 19,9.4)
  var atelierPoint = new PointLight("atelierPoint",
    new Vector3(OX - 19, 2.6, 9.4 - OZ), scene);
  atelierPoint.diffuse = new Color3(1, 0.88, 0.72);
  atelierPoint.specular = new Color3(0, 0, 0);
  atelierPoint.range = 19; atelierPoint.intensity = 0;
  // kitchen pendant point (plan 10.8,13.2)
  var kitchenPoint = new PointLight("kitchenPoint",
    new Vector3(OX - 10.8, 2.42, 13.2 - OZ), scene);
  kitchenPoint.diffuse = new Color3(1, 0.84, 0.64);
  kitchenPoint.specular = new Color3(0, 0, 0);
  kitchenPoint.range = 11; kitchenPoint.intensity = 0;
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
      hemi.intensity = 0.11 + daylight * (0.4 - cloud * 0.1); // ceiling premise: dim interior
      hemi.diffuse = mix3(new Color3(0.34, 0.42, 0.66),
        new Color3(1, 0.96, 0.88), daylight);
      hemi.groundColor = mix3(new Color3(0.12, 0.1, 0.13),
        new Color3(0.45, 0.36, 0.26), daylight);
      // interior lights: always on while lighting is ON, stronger
      // as daylight falls; slider scales all. Total budget kept at
      // the v4.94 level, spread over the rooms (wide angle + soft
      // falloff spots, so no round pools of light on the floor).
      var lampBase = (0.65 + (1 - daylight) * 1.05 + twilight * 0.2) * lightLevel;
      bulbSpot.intensity = lampBase * 0.55;
      hangSpot.intensity = lampBase * 0.32;
      floorSpot.intensity = lampBase * 0.3;
      corridorPoint.intensity = lampBase * 0.42;
      atelierPoint.intensity = lampBase * 0.45;
      kitchenPoint.intensity = lampBase * 0.32;
      scene.shadowsEnabled = true; // contact shadows day and night
    } else {
      hemi.intensity = 1.45; hemi.diffuse = new Color3(1, 1, 1);
      hemi.groundColor = new Color3(0.55, 0.5, 0.45);
      sun.intensity = 0; scene.shadowsEnabled = false;
      bulbSpot.intensity = 0; hangSpot.intensity = 0;
      floorSpot.intensity = 0; corridorPoint.intensity = 0;
      atelierPoint.intensity = 0; kitchenPoint.intensity = 0;
    }
    if (typeof bulbMats !== "undefined") {
      var glow = lightOn ? clamp01(0.45 + (1 - daylight) * 0.75 + twilight * 0.35) * Math.min(1.4, lightLevel) : 0;
      bulbMats.forEach(function (m, i) {
        m.emissiveColor = i === 0
          ? new Color3(glow, glow * 0.62, glow * 0.28)
          : new Color3(glow, glow * 0.3, glow * 0.22);
      });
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
    m.maxSimultaneousLights = 8;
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
  // Real photo textures (embedded): Poly Haven CC0 "old_wooden_floor_02" floor (v4.91), and
  // ambientCG "Bricks094" walls (ambientcg.com/a/Bricks094, CC0).
  // Source tile is ca. 1.8m x 0.9m and repeats seamlessly; embedded
  // here at 1024x512. Diffuse colour stays near-white so the photo
  // carries the colour.
  var FLOOR_TEX = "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";
  var WALL_TEX = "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";
  function photoTex(b64, uScale, vScale) {
    var t = new Texture("data:image/jpeg;base64," + b64, scene);
    t.wrapU = Texture.WRAP_ADDRESSMODE; t.wrapV = Texture.WRAP_ADDRESSMODE;
    t.uScale = uScale; t.vScale = vScale;
    return t;
  }
  MAT.wood.diffuseTexture = photoTex(FLOOR_TEX, 1, 1); // old_wooden_floor_02, UVs in metres (tile = 2m)
  MAT.wood.diffuseColor = new Color3(1, 1, 1);
  MAT.ext.diffuseTexture = photoTex(WALL_TEX, 1, 1);
  MAT.ext.diffuseColor = new Color3(1, 1, 1);
  // interior walls are warm plaster (brick stays outside + atelier
  // whitewash): brick in every small room read as dark brown mush
  MAT.int.diffuseColor = new Color3(0.87, 0.82, 0.74);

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


  /* ================= HOUSE & ATELIER plan 02 (v4.95) =================
     Plan coordinates are the 2D plan's site coordinates verbatim:
     x east 0..26, z south 0..18, north up. Main house x2..13 z2..15
     (11x13m), atelier x16..22 z3..15 (6x12m), bridge x13..16
     z9.8..11.2. World: wx = OX - x, wz = z - OZ (mirrored, as before).
     Two openings were added to the drawn plan so the house is actually
     connected (the drawing left the red corridor and the entrance with
     no way into the living room): corridor<->living at x9.0 and
     living<->entrance at x7.0. The bath door moved north (z12.0) so it
     does not open into the staircase. Interior walls are 2.55m (door
     head 2.0 + lintel) so rooms read from dollhouse angles without
     ghosting interior walls; exterior walls stay 3.0m. */
  var ROOM_RECTS = {
    roomA: [2, 2, 5.667, 5.2], roomB: [5.667, 2, 9.333, 5.2],
    roomC: [9.333, 2, 13, 5.2], corridor: [2, 5.2, 13, 6.6],
    secret: [2, 6.6, 5.2, 9.0], study: [2, 9.0, 5.2, 11.4],
    bath: [2, 11.4, 5.2, 15], living: [5.2, 6.6, 13, 11.4],
    entrance: [5.2, 11.4, 8.6, 15], kitchen: [8.6, 11.4, 13, 15],
    bridge: [13, 9.8, 16, 11.2], atelier: [16, 3, 22, 15]
  };
  var ROOM_LABEL = {
    roomA: "個室A", roomB: "個室B", roomC: "個室C", corridor: "赤い廊下",
    secret: "秘密の部屋", study: "書斎", bath: "浴室・洗濯",
    living: "音楽・リビング", entrance: "玄関・階段",
    kitchen: "キッチン", bridge: "渡り廊下", atelier: "アトリエ"
  };
  var ROOM_WEIGHT = { living: 5, atelier: 5, corridor: 2, kitchen: 2,
    roomA: 1.2, roomB: 1.2, roomC: 1.2, study: 1.2, secret: 0.7,
    bath: 0.7, entrance: 1, bridge: 0.6 };
  // doors: centre + the two rooms + unit normal from a to b
  var ROOM_VIA = { living: [9.3, 10.6], entrance: [7.6, 12.6],
    atelier: [19.8, 12.4] };
  var DOORS = [
    { x: 3.5, z: 5.2, a: "roomA", b: "corridor", nx: 0, nz: 1 },
    { x: 7.17, z: 5.2, a: "roomB", b: "corridor", nx: 0, nz: 1 },
    { x: 10.83, z: 5.2, a: "roomC", b: "corridor", nx: 0, nz: 1 },
    { x: 9.0, z: 6.6, a: "corridor", b: "living", nx: 0, nz: 1 },
    { x: 5.2, z: 8.0, a: "secret", b: "living", nx: 1, nz: 0 },
    { x: 5.2, z: 10.4, a: "study", b: "living", nx: 1, nz: 0 },
    { x: 5.2, z: 12.0, a: "bath", b: "entrance", nx: 1, nz: 0 },
    { x: 8.2, z: 11.4, a: "living", b: "entrance", nx: 0, nz: 1 },
    { x: 8.6, z: 12.6, a: "entrance", b: "kitchen", nx: 1, nz: 0 },
    { x: 13, z: 10.5, a: "living", b: "bridge", nx: 1, nz: 0 },
    { x: 16, z: 10.5, a: "bridge", b: "atelier", nx: 1, nz: 0 }
  ];
  var BLD_RECTS = { // plan rects, for wall ghosting per building
    main: [2, 2, 13, 15], bridge: [13, 9.8, 16, 11.2],
    atelier: [16, 3, 22, 15]
  };
  function doorOp(c) { return { a: c - 0.425, b: c + 0.425, sill: 0, top: 2.0, door: true }; }
  // wall runs: [axis, fixed, a1, a2, openings, side, building, matKey]
  // side null = interior (never ghosted, 2.55m). Openings use plan coords.
  var WALL_RUNS = [
    // main exterior (brick, 3.0m)
    ["x", 2, 2, 13, [win(2.7, 4.4, 0.85, 2.3), win(6.37, 8.07, 0.85, 2.3),
      win(10.03, 11.73, 0.85, 2.3)], "N", "main"],
    ["x", 15, 2, 13, [doorOp(6.93), win(9.6, 12.2, 0.85, 2.3)], "S", "main"],
    ["z", 2, 2, 15, [win(7.2, 8.4, 1.0, 2.1), win(12.2, 13.6, 1.0, 2.1)], "W", "main"],
    ["z", 13, 2, 15, [win(7.4, 9.2, 0.7, 2.4), doorOp(10.5),
      win(12.4, 14.2, 0.9, 2.2)], "E", "main"],
    // main interior (2.55m)
    ["x", 5.2, 2, 13, [doorOp(3.5), doorOp(7.17), doorOp(10.83)], null, "main"],
    ["z", 5.667, 2, 5.2, [], null, "main"],
    ["z", 9.333, 2, 5.2, [], null, "main"],
    ["x", 6.6, 2, 13, [doorOp(9.0)], null, "main"],
    ["z", 5.2, 6.6, 15, [doorOp(8.0), doorOp(10.4), doorOp(12.0)], null, "main", "secretSide"],
    ["x", 9.0, 2, 5.2, [], null, "main"],
    ["x", 11.4, 2, 13, [doorOp(8.2)], null, "main"],
    ["z", 8.6, 11.4, 15, [doorOp(12.6)], null, "main"],
    // bridge (glass sides)
    ["x", 9.8, 13, 16, [win(13.5, 15.5, 0.85, 2.25)], "N", "bridge"],
    ["x", 11.2, 13, 16, [win(13.5, 15.5, 0.85, 2.25)], "S", "bridge"],
    // atelier exterior (whitewashed brick, 3.0m)
    ["z", 16, 3, 15, [win(4.2, 8.6, 0.8, 2.5), doorOp(10.5),
      win(11.5, 13.5, 0.8, 2.5)], "W", "atelier", "atelierWall"],
    ["z", 22, 3, 15, [win(3.6, 9.0, 0.8, 2.5), win(10.0, 13.0, 0.8, 2.5)], "E", "atelier", "atelierWall"],
    ["x", 3, 16, 22, [win(17, 21, 1.0, 2.6)], "N", "atelier", "atelierWall"],
    ["x", 15, 16, 22, [doorOp(19.0), win(20.2, 21.6, 0.9, 2.3)], "S", "atelier", "atelierWall"]
  ];
  // collision segments = wall runs minus door openings (windows block)
  var WALL_SEGS = [];
  WALL_RUNS.forEach(function (r) {
    var axis = r[0], fixed = r[1], a1 = r[2], a2 = r[3];
    var cuts = (r[4] || []).filter(function (o) { return o.door; })
      .sort(function (p, q) { return p.a - q.a; });
    var cur = a1;
    cuts.forEach(function (o) {
      if (o.a > cur) WALL_SEGS.push(axis === "x"
        ? [cur, fixed, o.a, fixed] : [fixed, cur, fixed, o.a]);
      cur = Math.max(cur, o.b);
    });
    if (cur < a2) WALL_SEGS.push(axis === "x"
      ? [cur, fixed, a2, fixed] : [fixed, cur, fixed, a2]);
  });
  // static furniture obstacle circles (plan coords) people walk around
  var STATIC_OBS = [
    { x: 2.8, z: 3.35, r: 0.8 }, { x: 4.95, z: 2.6, r: 0.55 }, { x: 5.35, z: 4.15, r: 0.5 },
    { x: 6.47, z: 3.35, r: 0.8 }, { x: 8.62, z: 2.6, r: 0.55 }, { x: 9.02, z: 4.15, r: 0.5 },
    { x: 10.13, z: 3.35, r: 0.8 }, { x: 12.28, z: 2.6, r: 0.55 }, { x: 12.68, z: 4.15, r: 0.5 },
    { x: 3.6, z: 7.3, r: 0.55 },                    // secret table
    { x: 3.0, z: 10.55, r: 0.6 },                   // study desk
    { x: 3.05, z: 11.95, r: 0.8 }, { x: 4.55, z: 14.45, r: 0.45 },
    { x: 3.5, z: 14.5, r: 0.4 }, { x: 2.7, z: 14.5, r: 0.4 },   // bath
    { x: 12.6, z: 8.2, r: 0.55 },                   // piano
    { x: 6.05, z: 13.4, r: 0.65 }, { x: 6.05, z: 14.35, r: 0.6 }, // stair
    { x: 8.25, z: 14.2, r: 0.4 },                   // shoe shelf
    { x: 9.3, z: 11.75, r: 0.35 }, { x: 10.9, z: 11.75, r: 0.35 },
    { x: 8.95, z: 13.9, r: 0.45 }, { x: 12.5, z: 14.5, r: 0.5 },
    { x: 11.0, z: 13.7, r: 0.65 },                  // kitchen
    { x: 17.4, z: 4.6, r: 0.7 }, { x: 17.4, z: 6.6, r: 0.7 },
    { x: 17.4, z: 8.6, r: 0.7 },                    // easels
    { x: 21.3, z: 5.4, r: 0.75 }, { x: 21.3, z: 8.1, r: 0.55 },
    { x: 19.0, z: 10.55, r: 0.9 },                  // atelier work table
    { x: 17.35, z: 13.95, r: 0.8 }, { x: 20.85, z: 14.0, r: 0.8 }
  ];
  // physics support surfaces (table tops etc): rect + top height
  var SUPPORTS = [
    { x1: 8.9, z1: 7.9, x2: 11.1, z2: 9.3, top: 0.76 },   // living table
    { x1: 8.7, z1: 11.45, x2: 11.3, z2: 12.05, top: 0.9 }, // kitchen counter N
    { x1: 8.65, z1: 13.3, x2: 9.25, z2: 14.5, top: 0.9 },  // kitchen counter W
    { x1: 17.6, z1: 9.9, x2: 20.4, z2: 11.2, top: 0.86 },  // atelier work table
    { x1: 3.05, z1: 6.95, x2: 4.15, z2: 7.65, top: 0.74 }, // secret table
    { x1: 2.3, z1: 10.2, x2: 3.7, z2: 10.9, top: 0.75 }    // study desk
  ];

  // extra materials for the house (mat() caps simultaneous lights at 8:
  // Babylon only feeds the first N scene lights to a material, in scene
  // order, so the 8 house lights are ordered by importance)
  MAT.atelierWall = mat("atelierWall", 1.38, 1.32, 1.2);
  MAT.atelierWall.diffuseTexture = MAT.ext.diffuseTexture;
  MAT.secretSide = mat("secretSide", 0.45, 0.36, 0.43);
  MAT.redWall = mat("redWall", 0.4, 0.065, 0.09);
  MAT.redDark = mat("redDark", 0.27, 0.045, 0.07);
  MAT.doorLeaf = mat("doorLeaf", 0.34, 0.21, 0.13);
  MAT.doorRed = mat("doorRed", 0.48, 0.09, 0.12);
  MAT.woodDark = mat("woodDark", 0.3, 0.2, 0.12);
  MAT.woodMid = mat("woodMid", 0.48, 0.34, 0.2);
  MAT.woodPale = mat("woodPale", 0.72, 0.6, 0.44);
  MAT.white = mat("white", 0.92, 0.9, 0.86);
  MAT.black = mat("black", 0.08, 0.08, 0.09);
  MAT.metal = mat("metal", 0.55, 0.57, 0.6);
  MAT.ceramic = mat("ceramic", 0.88, 0.9, 0.9);
  MAT.canvas = mat("canvas", 0.94, 0.91, 0.83);
  MAT.rugRed = mat("rugRed", 0.36, 0.08, 0.11);
  MAT.rugBlue = mat("rugBlue", 0.16, 0.2, 0.3);
  MAT.fabricGreen = mat("fabricGreen", 0.32, 0.4, 0.32);
  MAT.concrete = mat("concrete", 0.62, 0.6, 0.56);
  // floor variants share the wood photo texture, tinted per room;
  // UVs are rewritten in metres by setFloorUV (tile = 2m)
  function woodFloorMat(name, r, g, b) {
    var m = mat(name, r, g, b);
    m.diffuseTexture = photoTex(FLOOR_TEX, 1, 1);
    return m;
  }
  MAT.floorLiving = woodFloorMat("floorLiving", 0.92, 0.84, 0.74);
  MAT.floorRoom = woodFloorMat("floorRoom", 0.85, 0.78, 0.68);
  MAT.floorRed = woodFloorMat("floorRed", 0.66, 0.17, 0.19);
  MAT.floorSecret = woodFloorMat("floorSecret", 0.42, 0.33, 0.32);
  MAT.floorAtelier = woodFloorMat("floorAtelier", 1.28, 1.2, 1.06);
  MAT.floorBridge = woodFloorMat("floorBridge", 0.8, 0.72, 0.62);
  // checkerboard kitchen floor + bath tile (drawn, real pattern scale:
  // kitchen check = 0.5m, bath tile = 0.25m)
  function patternTex(draw) {
    var tex = new DynamicTexture("pat" + (++seq), { width: 256, height: 256 }, scene, false);
    draw(tex.getContext()); tex.update();
    tex.wrapU = Texture.WRAP_ADDRESSMODE; tex.wrapV = Texture.WRAP_ADDRESSMODE;
    return tex;
  }
  MAT.floorChecker = mat("floorChecker", 1, 1, 1);
  MAT.floorChecker.diffuseTexture = patternTex(function (ctx) {
    ctx.fillStyle = "#e8e2d4"; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#232323";
    ctx.fillRect(0, 0, 128, 128); ctx.fillRect(128, 128, 128, 128);
    ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.strokeRect(0, 0, 256, 256);
  });
  MAT.floorBath = mat("floorBath", 1, 1, 1);
  MAT.floorBath.diffuseTexture = patternTex(function (ctx) {
    ctx.fillStyle = "#b9c8c4"; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "rgba(70,90,88,.55)"; ctx.lineWidth = 3;
    for (var i = 0; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(256, i * 64); ctx.stroke();
    }
  });
  // painted canvas faces for the easels (abstract colour fields)
  function canvasMat(c1, c2, c3) {
    var m = mat("painting" + (++seq), 1, 1, 1);
    m.diffuseTexture = patternTex(function (ctx) {
      ctx.fillStyle = c1; ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = c2; ctx.fillRect(0, 150, 256, 106);
      ctx.fillStyle = c3;
      ctx.beginPath(); ctx.ellipse(128, 105, 52, 74, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.25; ctx.fillStyle = "#000";
      for (var i = 0; i < 40; i++) ctx.fillRect(Math.random() * 256, Math.random() * 256, 26, 3);
      ctx.globalAlpha = 1;
    });
    return m;
  }

  // furniture helpers (plan coords, cast shadow, frozen once placed)
  function fbox(name, w, h, d, px, py, pz, material, ry) {
    var mesh = box("1F", name, w, h, d, px, py, pz, material);
    if (ry) mesh.rotation.y = ry;
    addCaster(mesh); mesh.freezeWorldMatrix();
    return mesh;
  }
  function fcyl(name, dia, h, px, py, pz, material, rx, rz) {
    var mesh = MeshBuilder.CreateCylinder(name + (++seq),
      { height: h, diameter: dia, tessellation: 14 }, scene);
    mesh.position.set(OX - px, py, pz - OZ);
    if (rx) mesh.rotation.x = rx;
    if (rz) mesh.rotation.z = rz;
    mesh.material = material; mesh.isPickable = false;
    mesh.receiveShadows = true;
    groups["1F"].push(mesh); addCaster(mesh); mesh.freezeWorldMatrix();
    return mesh;
  }
  function setFloorUV(mesh, x1, z1, x2, z2, tileM) {
    var pos = mesh.getVerticesData("position");
    var nor = mesh.getVerticesData("normal");
    if (!pos || !nor) return;
    var cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, uv = [];
    for (var i = 0; i < pos.length / 3; i++) {
      var lx = pos[i * 3], lz = pos[i * 3 + 2];
      uv.push((cx - lx) / tileM, (cz + lz) / tileM);
    }
    mesh.setVerticesData("uv", uv);
  }
  function roomFloor(x1, z1, x2, z2, material, tileM) {
    var mesh = floor("1F", x1, z1, x2, z2, 0, material);
    mesh.metadata = { neverGhost: true };
    if (tileM) setFloorUV(mesh, x1, z1, x2, z2, tileM);
    mesh.freezeWorldMatrix();
    return mesh;
  }

  // WALLPAPER RULE (Shoma, 2026-12-12): bricks run horizontally on
  // every wall. Babylon box UVs are rotated 90 degrees on the +/-x
  // faces, so a plain texture scale makes east/west walls show
  // vertical, crushed bricks. Rewrite wall UVs in real metres
  // (tile 1.8m x 0.9m) so u is always along the wall and v is
  // always height, on every face, whatever the wallpaper is.
  function setBrickUV(mesh, axis, a0, len, lo, h) {
    var pos = mesh.getVerticesData("position");
    var nor = mesh.getVerticesData("normal");
    if (!pos || !nor) return;
    var uv = [];
    for (var i = 0; i < pos.length / 3; i++) {
      var lx = pos[i * 3], ly = pos[i * 3 + 1], lz = pos[i * 3 + 2];
      var nx = nor[i * 3], ny = nor[i * 3 + 1], nz = nor[i * 3 + 2];
      var along = axis === "x" ? a0 + len / 2 - lx : a0 + len / 2 + lz;
      var heightAbove = lo + ly + h / 2;
      if (Math.abs(ny) > 0.5) {
        uv.push(along / 1.8, (axis === "x" ? lz : lx) / 0.9);
      } else if ((axis === "x" && Math.abs(nz) > 0.5) ||
                 (axis === "z" && Math.abs(nx) > 0.5)) {
        uv.push(along / 1.8, -heightAbove / 0.9);
      } else {
        uv.push((axis === "x" ? lz : lx) / 1.8, -heightAbove / 0.9);
      }
    }
    mesh.setVerticesData("uv", uv);
  }

  // Wall run along x (fixed z) or along z (fixed x), with openings.
  // openings: [{a: start, b: end, sill: bottom height, top: top height}]
  // side: "N"|"S"|"E"|"W" for exterior (ghostable), null for interior.
  function wall(group, axis, fixed, a1, a2, y, openings, side, opt) {
    opt = opt || {};
    var T = side ? 0.12 : 0.09;
    var WH = opt.h || WALL_H;
    var baseMat = opt.mat || (side ? MAT.ext : MAT.int);
    var cuts = (openings || []).slice().sort(function (p, q) { return p.a - q.a; });
    var spans = [], cur = a1;
    cuts.forEach(function (o) {
      if (o.a > cur) spans.push({ a: cur, b: o.a, lo: 0, hi: WH });
      if (o.sill > 0) spans.push({ a: o.a, b: o.b, lo: 0, hi: o.sill });
      if (o.top < WH) spans.push({ a: o.a, b: o.b, lo: o.top, hi: WH });
      // faint glass pane in window openings (sill > 0)
      if (o.sill > 0) spans.push({ a: o.a, b: o.b, lo: o.sill, hi: o.top, glass: true });
      cur = Math.max(cur, o.b);
    });
    if (cur < a2) spans.push({ a: cur, b: a2, lo: 0, hi: WH });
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
          // UVs are rewritten in metres by setBrickUV (tile
          // 1.8m x 0.9m), keeping courses aligned across openings
          m.diffuseTexture.uScale = 1;
          m.diffuseTexture.vScale = 1;
          m.diffuseTexture.uOffset = 0;
          m.diffuseTexture.vOffset = 0;
        }
        mesh = axis === "x"
          ? box(group, "wall", len, h, s.glass ? 0.02 : T, mid, y + s.lo + h / 2, fixed, m)
          : box(group, "wall", s.glass ? 0.02 : T, h, len, fixed, y + s.lo + h / 2, mid, m);
        var plane = axis === "x" ? fixed - OZ : OX - fixed;
        // outward direction from the side name (two buildings now, so
        // "beyond the centre" no longer identifies the outward side)
        var dir = side === "S" || side === "W" ? 1 : -1;
        extWalls.push({ mesh: mesh, material: m, side: side, plane: plane,
          axis: axis, dir: dir, glass: !!s.glass, group: group,
          bld: opt.bld || "main" });
        if (s.glass) {
          // Real-scale window framing: mullions every ~1.2m and a
          // transom at 1.55m, so a wide opening still reads against
          // the 1.86m person instead of one giant sheet of glass.
          // Bars ghost together with their wall (same extWalls rule).
          var frameBase = mat("winFrame", 0.23, 0.19, 0.15);
          var nPane = Math.max(1, Math.round(len / 1.2));
          for (var fi = 0; fi <= nPane; fi++) {
            var fa = s.a + len * fi / nPane;
            var fm = frameBase.clone("winFrameMat" + (++seq));
            var fmesh = axis === "x"
              ? box(group, "winBar", 0.06, h, 0.09, fa, y + s.lo + h / 2, fixed, fm)
              : box(group, "winBar", 0.09, h, 0.06, fixed, y + s.lo + h / 2, fa, fm);
            fmesh.metadata = { noReflect: true };
            extWalls.push({ mesh: fmesh, material: fm, side: side, plane: plane,
              axis: axis, dir: dir, glass: true, group: group, bld: opt.bld || "main" });
          }
          if (s.lo < 1.55 && s.hi > 1.55) {
            var tm = frameBase.clone("winFrameMat" + (++seq));
            var tmesh = axis === "x"
              ? box(group, "winBar", len, 0.06, 0.09, mid, y + 1.55, fixed, tm)
              : box(group, "winBar", 0.09, 0.06, len, fixed, y + 1.55, mid, tm);
            tmesh.metadata = { noReflect: true };
            extWalls.push({ mesh: tmesh, material: tm, side: side, plane: plane,
              axis: axis, dir: dir, glass: true, group: group, bld: opt.bld || "main" });
          }
        }
      }
      if (!s.glass) { setBrickUV(mesh, axis, s.a, len, s.lo, h);
        addCaster(mesh); mesh.freezeWorldMatrix(); }
    });
  }
  function door(a) { return { a: a, b: a + 0.8, sill: 0, top: 2.0 }; }
  function win(a, b, sill, top) { return { a: a, b: b, sill: sill, top: top }; }

  /* ================= HOUSE & ATELIER (v4.95) ================= */
  var G = "1F", y = 0;
  // floors per room (never ghosted)
  roomFloor(2, 2, 5.667, 5.2, MAT.floorRoom, 2);
  roomFloor(5.667, 2, 9.333, 5.2, MAT.floorRoom, 2);
  roomFloor(9.333, 2, 13, 5.2, MAT.floorRoom, 2);
  roomFloor(2, 5.2, 13, 6.6, MAT.floorRed, 2);            // red corridor
  roomFloor(2, 6.6, 5.2, 9.0, MAT.floorSecret, 2);        // secret room
  roomFloor(2, 9.0, 5.2, 11.4, MAT.floorRoom, 2);         // study
  roomFloor(2, 11.4, 5.2, 15, MAT.floorBath, 1);          // bath tile
  roomFloor(5.2, 6.6, 13, 11.4, MAT.floorLiving, 2);      // living
  roomFloor(5.2, 11.4, 8.6, 15, MAT.floorRoom, 2);        // entrance
  roomFloor(8.6, 11.4, 13, 15, MAT.floorChecker, 1);      // checker kitchen
  roomFloor(13, 9.8, 16, 11.2, MAT.floorBridge, 2);       // bridge
  roomFloor(16, 3, 22, 15, MAT.floorAtelier, 2);          // atelier
  // foundation slabs + porches
  fbox("slabMain", 11.5, 0.16, 13.5, 7.5, -0.1, 8.5, MAT.concrete);
  fbox("slabAtelier", 6.5, 0.16, 12.5, 19, -0.1, 9, MAT.concrete);
  fbox("slabBridge", 3.4, 0.14, 1.8, 14.5, -0.09, 10.5, MAT.concrete);
  fbox("porchMain", 1.9, 0.12, 0.9, 6.93, -0.04, 15.45, MAT.concrete);
  fbox("porchAtelier", 1.9, 0.12, 0.9, 19.0, -0.04, 15.45, MAT.concrete);
  // walls from the plan runs
  WALL_RUNS.forEach(function (r) {
    wall(G, r[0], r[1], r[2], r[3], y, r[4], r[5],
      { bld: r[6], mat: r[7] ? MAT[r[7]] : null, h: r[5] ? WALL_H : 2.55 });
  });
  // red corridor lining: red panels on both long sides + ends, with
  // gaps at the doors, black skirting. The rooms behind stay normal.
  (function redCorridor() {
    function panel(x1, x2, z) {
      fbox("redPanel", x2 - x1, 2.55, 0.03, (x1 + x2) / 2, 1.275, z, MAT.redWall);
      fbox("redSkirt", x2 - x1, 0.12, 0.04, (x1 + x2) / 2, 0.06, z, MAT.black);
    }
    // north side (z=5.2 wall, corridor face z=5.26), doors at 3.5/7.17/10.83
    panel(2.05, 3.02, 5.265); panel(3.98, 6.69, 5.265);
    panel(7.65, 10.35, 5.265); panel(11.31, 12.95, 5.265);
    // south side (z=6.6 wall, corridor face z=6.54), door at 9.0
    panel(2.05, 8.52, 6.535); panel(9.48, 12.95, 6.535);
    // ends
    fbox("redPanelW", 0.03, 2.55, 1.34, 2.065, 1.275, 5.9, MAT.redWall);
    fbox("redPanelE", 0.03, 2.55, 1.34, 12.935, 1.275, 5.9, MAT.redWall);
    // crooked portrait frames on the south wall between doors
    [[4.6, 0.05], [6.4, -0.04], [11.6, 0.07]].forEach(function (fr) {
      var f = fbox("portrait", 0.62, 0.82, 0.04, fr[0], 1.62, 6.5, MAT.woodDark);
      f.unfreezeWorldMatrix(); f.rotation.z = fr[1]; f.freezeWorldMatrix();
      fbox("portraitIn", 0.5, 0.7, 0.045, fr[0], 1.62, 6.5, MAT.rugBlue);
    });
  })();
  // door leaves: interior doors stand open flat against the wall,
  // exterior doors are closed. Corridor doors are red.
  (function doorLeaves() {
    DOORS.forEach(function (d) {
      var red = d.a === "corridor" || d.b === "corridor";
      var m = red ? MAT.doorRed : MAT.doorLeaf;
      if (d.nz === 1) { // wall along x, leaf flat on the b-side wall
        fbox("doorLeaf", 0.82, 2.0, 0.04, d.x + 0.86, 1.0, d.z + 0.1, m);
        fcyl("knob", 0.055, 0.05, d.x + 0.52, 1.02, d.z + 0.14, MAT.metal, Math.PI / 2);
      } else {          // wall along z
        fbox("doorLeaf", 0.04, 2.0, 0.82, d.x + 0.1, 1.0, d.z + 0.86, m);
        fcyl("knob", 0.055, 0.05, d.x + 0.14, 1.02, d.z + 0.52, MAT.metal, 0, Math.PI / 2);
      }
    });
    // closed exterior doors (entrance south, atelier south)
    [[6.93, 15], [19.0, 15]].forEach(function (d) {
      fbox("extDoor", 0.85, 2.0, 0.07, d[0], 1.0, d[1], MAT.doorLeaf);
      fbox("extDoorWin", 0.5, 0.6, 0.08, d[0], 1.55, d[1], MAT.glass);
      fcyl("knob", 0.06, 0.06, d[0] + 0.32, 1.02, d[1] - 0.07, MAT.metal, Math.PI / 2);
    });
  })();
  // bare bulbs: corridor x3, living, kitchen pendant, atelier x2.
  // Real point/spot lights sit at the living/corridor/kitchen/atelier
  // positions (see light setup); every bulb visual glows via bulbMats.
  bulbMat = mat("bulb", 0.92, 0.82, 0.62);
  var bulbMats = [bulbMat];
  function bareBulb(px, pz, py, red) {
    var m = red ? mat("bulbRed", 0.9, 0.5, 0.4) : bulbMat;
    if (red) bulbMats.push(m);
    var bulb = MeshBuilder.CreateSphere("bulb" + (++seq),
      { diameter: 0.12, segments: 14 }, scene);
    bulb.position.set(OX - px, py, pz - OZ);
    bulb.material = m; bulb.isPickable = false; groups["1F"].push(bulb);
    var cord = MeshBuilder.CreateCylinder("bulbCord" + (++seq),
      { height: 2.95 - py, diameter: 0.012, tessellation: 6 }, scene);
    cord.position.set(OX - px, (2.95 + py) / 2, pz - OZ);
    cord.material = MAT.black; cord.isPickable = false; groups["1F"].push(cord);
    fcyl("socket", 0.045, 0.07, px, py + 0.09, pz, MAT.metal);
  }
  bareBulb(3.8, 5.9, 2.42, true); bareBulb(7.5, 5.9, 2.42, true);
  bareBulb(11.2, 5.9, 2.42, true);                 // red corridor x3
  bareBulb(7.8, 8.8, 2.68, false);                 // living
  bareBulb(10.8, 13.2, 2.45, false);               // kitchen
  bareBulb(19, 6.2, 2.68, false); bareBulb(19, 12.6, 2.68, false); // atelier
  // room name labels on the floor (orientation, muted)
  Object.keys(ROOM_RECTS).forEach(function (k) {
    var r = ROOM_RECTS[k];
    label(G, ROOM_LABEL[k], (r[0] + r[2]) / 2,
      k === "atelier" ? 14.35 : r[3] - 0.42, 0.005,
      Math.min(2.2, (r[2] - r[0]) * 0.62));
  });

  /* ---- simple finished furniture (beds/desks/easels etc: no real
     models exist in the asset set for these; built to real size with
     proper materials, reported as such). Real-model furniture
     (sofa/table/chairs/bookshelf/lamp) is placed by loadProps. ---- */
  (function furnish() {
    var blanketCols = [[0.45, 0.2, 0.22], [0.25, 0.35, 0.3], [0.3, 0.28, 0.45]];
    [2, 5.667, 9.333].forEach(function (x0, i) { // private rooms A/B/C
      var cx = x0 + 0.8;
      fbox("bedFrame", 1.05, 0.28, 2.1, cx, 0.14, 3.35, MAT.woodDark);
      fbox("headboard", 1.05, 0.85, 0.07, cx, 0.55, 2.34, MAT.woodDark);
      fbox("mattress", 0.98, 0.18, 2.0, cx, 0.37, 3.38, MAT.white);
      fbox("pillow", 0.62, 0.13, 0.4, cx, 0.5, 2.62, MAT.white);
      fbox("blanket", 1.0, 0.09, 1.35, cx,
        0.47, 3.72, mat("blanket" + i, blanketCols[i][0], blanketCols[i][1], blanketCols[i][2]));
      // desk + chair, north-east
      fbox("deskTop", 1.1, 0.05, 0.6, x0 + 2.95, 0.73, 2.6, MAT.woodMid);
      [[-0.5, -0.24], [0.5, -0.24], [-0.5, 0.24], [0.5, 0.24]].forEach(function (o) {
        fbox("deskLeg", 0.05, 0.71, 0.05, x0 + 2.95 + o[0], 0.355, 2.6 + o[1], MAT.woodDark);
      });
      fbox("chairSeat", 0.42, 0.05, 0.42, x0 + 2.95, 0.45, 3.25, MAT.woodMid);
      fbox("chairBack", 0.42, 0.5, 0.04, x0 + 2.95, 0.72, 3.45, MAT.woodMid);
      [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(function (o) {
        fbox("chairLeg", 0.04, 0.45, 0.04, x0 + 2.95 + o[0], 0.225, 3.25 + o[1], MAT.woodDark);
      });
      // storage wardrobe on the east wall
      fbox("wardrobe", 0.55, 2.05, 1.5, x0 + 3.35, 1.025, 4.15, MAT.woodMid);
      fbox("wardrobeDoor", 0.03, 1.85, 0.68, x0 + 3.06, 1.0, 3.8, MAT.woodDark);
      fbox("wardrobeDoor", 0.03, 1.85, 0.68, x0 + 3.06, 1.0, 4.52, MAT.woodDark);
      fbox("rug", 1.5, 0.02, 1.1, x0 + 1.95, 0.012, 4.35, i === 1 ? MAT.rugBlue : MAT.rugRed);
    });
    // secret room: table, shelf, candle, crooked frame, rug
    fbox("secretTableTop", 1.1, 0.05, 0.7, 3.6, 0.72, 7.3, MAT.woodDark);
    [[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]].forEach(function (o) {
      fbox("secretTableLeg", 0.06, 0.7, 0.06, 3.6 + o[0], 0.35, 7.3 + o[1], MAT.woodDark);
    });
    fbox("secretShelf", 1.6, 0.05, 0.3, 3.6, 1.7, 6.82, MAT.woodDark);
    fbox("secretRug", 1.9, 0.02, 1.3, 3.6, 0.012, 8.1, MAT.rugRed);
    fcyl("candle", 0.07, 0.16, 3.95, 0.83, 7.15, MAT.white);
    var flame = MeshBuilder.CreateSphere("candleFlame", { diameter: 0.045, segments: 10 }, scene);
    flame.position.set(OX - 3.95, 0.95, 7.15 - OZ);
    flame.scaling.y = 1.7;
    flame.material = mat("flame", 1, 0.72, 0.3);
    flame.material.emissiveColor = new Color3(1, 0.55, 0.16);
    flame.isPickable = false; groups["1F"].push(flame);
    window.__hvFlame = flame;
    var sf = fbox("secretFrame", 0.7, 0.9, 0.04, 2.12, 1.65, 7.9, MAT.woodDark);
    sf.unfreezeWorldMatrix(); sf.rotation.x = 0.08; sf.freezeWorldMatrix();
    fbox("secretFrameIn", 0.58, 0.78, 0.045, 2.12, 1.65, 7.9, MAT.black);
    // study desk (bookshelf real model placed by loadProps)
    fbox("studyDeskTop", 1.4, 0.05, 0.7, 3.0, 0.73, 10.55, MAT.woodMid);
    [[-0.64, -0.29], [0.64, -0.29], [-0.64, 0.29], [0.64, 0.29]].forEach(function (o) {
      fbox("studyDeskLeg", 0.05, 0.71, 0.05, 3.0 + o[0], 0.355, 10.55 + o[1], MAT.woodDark);
    });
    fbox("studyChairSeat", 0.44, 0.05, 0.44, 3.0, 0.45, 11.05, MAT.woodMid);
    fbox("studyChairBack", 0.44, 0.52, 0.04, 3.0, 0.73, 11.26, MAT.woodMid);
    // bath: tub, washer, sink, wc
    fbox("tubOuter", 1.75, 0.58, 0.82, 3.05, 0.29, 11.95, MAT.ceramic);
    fbox("tubWater", 1.58, 0.04, 0.66, 3.05, 0.52, 11.95, mat("bathWater", 0.35, 0.5, 0.55));
    fbox("washer", 0.62, 0.85, 0.6, 4.55, 0.425, 14.45, MAT.white);
    fcyl("washerDoor", 0.42, 0.04, 4.55, 0.45, 14.13, MAT.black, Math.PI / 2);
    fcyl("sinkBasin", 0.5, 0.14, 3.5, 0.82, 14.5, MAT.ceramic);
    fcyl("sinkPost", 0.16, 0.78, 3.5, 0.39, 14.5, MAT.ceramic);
    fbox("wcTank", 0.44, 0.55, 0.16, 2.7, 0.72, 14.78, MAT.ceramic);
    fcyl("wcSeat", 0.44, 0.42, 2.7, 0.21, 14.42, MAT.ceramic);
    // living: rug, upright piano + speakers on the east wall
    fbox("livingRug", 3.6, 0.02, 2.6, 8.6, 0.012, 9.2, MAT.rugRed);
    fbox("pianoBody", 0.62, 1.28, 1.5, 12.6, 0.64, 8.2, MAT.black);
    fbox("pianoKeys", 0.34, 0.05, 1.24, 12.28, 0.72, 8.2, MAT.white);
    fbox("pianoTop", 0.66, 0.05, 1.54, 12.6, 1.31, 8.2, MAT.black);
    [7.15, 9.25].forEach(function (z) {
      fcyl("speakerStand", 0.05, 0.95, 12.55, 0.475, z, MAT.black);
      fbox("speaker", 0.34, 0.52, 0.3, 12.55, 1.22, z, MAT.black);
      fcyl("speakerCone", 0.2, 0.03, 12.36, 1.18, z, MAT.woodDark, 0, Math.PI / 2);
    });
    // entrance: staircase (11 steps to a landing + closed door; 2F
    // itself is still undecided in the plan), shoe shelf
    for (var si = 0; si < 11; si++) {
      var sh = (si + 1) * 0.273;
      fbox("stairStep", 1.0, sh, 0.27, 6.05, sh / 2, 14.56 - si * 0.27, MAT.woodMid);
    }
    fbox("stairLanding", 1.0, 0.12, 0.62, 6.05, 2.94, 11.72, MAT.woodMid);
    fbox("stairDoor", 0.85, 1.7, 0.06, 6.05, 2.15, 11.44, MAT.doorLeaf);
    var rail = fbox("stairRail", 0.05, 0.05, 3.6, 6.52, 2.35, 13.1, MAT.woodDark);
    rail.unfreezeWorldMatrix();
    rail.rotation.x = Math.atan2(3.0, 2.97); rail.freezeWorldMatrix();
    [14.4, 13.4, 12.4].forEach(function (z, i2) {
      fbox("railPost", 0.045, 0.95, 0.045, 6.52, 0.75 + i2 * 0.92, z, MAT.woodDark);
    });
    fbox("shoeShelf", 0.34, 0.95, 1.1, 8.32, 0.475, 14.2, MAT.woodMid);
    [0.28, 0.58, 0.88].forEach(function (yy) {
      fbox("shoeBoard", 0.36, 0.04, 1.12, 8.32, yy, 14.2, MAT.woodDark);
    });
    fcyl("umbrellaStand", 0.3, 0.55, 8.25, 0.275, 13.35, MAT.metal);
    // kitchen: L counter, sink, stove, fridge, small table + stools
    fbox("counterN", 2.6, 0.86, 0.62, 10.0, 0.43, 11.75, MAT.woodMid);
    fbox("counterNTop", 2.66, 0.05, 0.68, 10.0, 0.885, 11.75, MAT.white);
    fbox("counterW", 0.62, 0.86, 1.5, 8.95, 0.43, 13.9, MAT.woodMid);
    fbox("counterWTop", 0.68, 0.05, 1.56, 8.95, 0.885, 13.9, MAT.white);
    fbox("kitchenSink", 0.7, 0.06, 0.44, 9.5, 0.9, 11.75, MAT.metal);
    fcyl("faucet", 0.045, 0.3, 9.5, 1.05, 11.52, MAT.metal);
    fbox("stoveTop", 0.62, 0.04, 0.55, 8.95, 0.92, 13.55, MAT.black);
    [[-0.15, -0.13], [0.15, -0.13], [-0.15, 0.13], [0.15, 0.13]].forEach(function (o) {
      fcyl("burner", 0.17, 0.02, 8.95 + o[0], 0.945, 13.55 + o[1], MAT.woodDark);
    });
    fbox("fridge", 0.78, 1.82, 0.72, 12.5, 0.91, 14.5, MAT.ceramic);
    fbox("fridgeLine", 0.8, 0.03, 0.74, 12.5, 1.28, 14.5, MAT.metal);
    fcyl("kitchenTableTop", 1.05, 0.05, 11.0, 0.74, 13.7, MAT.woodPale);
    fcyl("kitchenTableLeg", 0.09, 0.72, 11.0, 0.36, 13.7, MAT.woodDark);
    [[10.25, 13.15], [11.75, 14.25]].forEach(function (s) {
      fcyl("stool", 0.34, 0.06, s[0], 0.46, s[1], MAT.woodMid);
      fcyl("stoolLeg", 0.06, 0.44, s[0], 0.22, s[1], MAT.woodDark);
    });
    // atelier: 3 easels with painted canvases facing east
    var paintMats = [canvasMat("#8a7a5c", "#4c4232", "#7e2434"),
      canvasMat("#b9ac8f", "#5c6650", "#2e2e3a"),
      canvasMat("#6b5c48", "#3a3f4a", "#c8b88a")];
    [4.6, 6.6, 8.6].forEach(function (ez, i) {
      var node = new TransformNode("easel" + i, scene);
      node.position.set(OX - 17.4, 0, ez - OZ);
      node.rotation.y = -Math.PI / 2 + (i - 1) * 0.1; // canvas faces east into the room
      function part(w, h, d, px, py, pz, m, rx) {
        var mesh = MeshBuilder.CreateBox("easelPart" + (++seq),
          { width: w, height: h, depth: d }, scene);
        mesh.position.set(px, py, pz);
        if (rx) mesh.rotation.x = rx;
        mesh.material = m; mesh.isPickable = false;
        mesh.receiveShadows = true; mesh.parent = node;
        groups["1F"].push(mesh); addCaster(mesh);
        return mesh;
      }
      part(0.06, 2.1, 0.06, -0.42, 1.0, 0.12, MAT.woodMid, 0.16);
      part(0.06, 2.1, 0.06, 0.42, 1.0, 0.12, MAT.woodMid, 0.16);
      part(0.06, 2.0, 0.06, 0, 0.95, -0.42, MAT.woodMid, -0.42);
      part(1.05, 0.07, 0.09, 0, 0.52, 0.3, MAT.woodDark);
      part(0.07, 0.5, 0.07, 0, 1.95, 0.02, MAT.woodMid, 0.16);
      part(1.12, 1.42, 0.045, 0, 1.28, 0.24, MAT.canvas, 0.1);
      var face = part(1.04, 1.34, 0.02, 0, 1.28, 0.275, paintMats[i], 0.1);
      face.material = paintMats[i];
    });
    // atelier shelf with paint cans + boxes (east wall)
    fbox("atelierShelfSide", 0.42, 2.1, 0.05, 21.55, 1.05, 3.85, MAT.woodMid);
    fbox("atelierShelfSide", 0.42, 2.1, 0.05, 21.55, 1.05, 6.95, MAT.woodMid);
    var canCols = [[0.7, 0.2, 0.2], [0.2, 0.35, 0.6], [0.85, 0.7, 0.25],
      [0.3, 0.5, 0.35], [0.9, 0.88, 0.82], [0.15, 0.15, 0.18]];
    for (var sh2 = 0; sh2 < 4; sh2++) {
      var yy2 = 0.35 + sh2 * 0.52;
      fbox("atelierShelfBoard", 0.42, 0.045, 3.15, 21.55, yy2, 5.4, MAT.woodMid);
      for (var ci = 0; ci < 5; ci++) {
        var cc = canCols[(sh2 * 5 + ci) % canCols.length];
        fcyl("paintCan", 0.15, 0.19, 21.55, yy2 + 0.12, 4.15 + ci * 0.62,
          mat("canCol" + sh2 + "_" + ci, cc[0], cc[1], cc[2]));
      }
    }
    // atelier sink, work table, canvas storage, simple sofa
    fbox("atelierSinkCab", 0.6, 0.82, 1.1, 21.6, 0.41, 8.1, MAT.white);
    fbox("atelierSinkBasin", 0.5, 0.07, 0.9, 21.6, 0.85, 8.1, MAT.metal);
    fcyl("atelierFaucet", 0.045, 0.32, 21.82, 1.02, 8.1, MAT.metal);
    fbox("workTableTop", 2.8, 0.07, 1.3, 19.0, 0.825, 10.55, MAT.woodPale);
    [[-1.3, -0.55], [1.3, -0.55], [-1.3, 0.55], [1.3, 0.55]].forEach(function (o) {
      fbox("workTableLeg", 0.08, 0.8, 0.08, 19.0 + o[0], 0.4, 10.55 + o[1], MAT.woodDark);
    });
    fbox("workTableShelf", 2.6, 0.04, 1.1, 19.0, 0.22, 10.55, MAT.woodMid);
    for (var cv = 0; cv < 4; cv++) {
      var lean = fbox("storedCanvas", 0.05, 1.25, 0.95,
        16.55 + cv * 0.16, 0.6, 13.95, cv % 2 ? MAT.canvas : MAT.woodPale);
      lean.unfreezeWorldMatrix(); lean.rotation.z = -0.18; lean.freezeWorldMatrix();
    }
    fbox("atelierSofaBase", 1.7, 0.42, 0.85, 20.85, 0.3, 14.35, MAT.fabricGreen);
    fbox("atelierSofaBack", 1.7, 0.55, 0.22, 20.85, 0.72, 14.72, MAT.fabricGreen);
    fbox("atelierSofaArm", 0.22, 0.3, 0.85, 20.08, 0.62, 14.35, MAT.fabricGreen);
    fbox("atelierSofaArm", 0.22, 0.3, 0.85, 21.62, 0.62, 14.35, MAT.fabricGreen);
    fbox("atelierRug", 2.6, 0.02, 1.9, 19.6, 0.012, 13.6, MAT.rugBlue);
  })();

  /* ================= mirror + glass reflections ================= */
  var reflectionTextures = [];
  function registerReflection(tex) {
    // v4.95 lightweight: the house has ~2x the meshes of the box
    // room, and five reflection targets re-render the scene; glass
    // reflections update every 8th frame, the mirror every 4th
    tex.refreshRate = tex.name === "wallMirror" ? 4 : 8;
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
  var mirrorTex = registerReflection(new MirrorTexture("wallMirror", 256, scene, true));
  mirrorTex.mirrorPlane = new Plane(0, 0, -1, -(6.6 - OZ + 0.13)); // living north wall
  var mirrorMat = mat("mirror", 0.08, 0.1, 0.12);
  mirrorMat.reflectionTexture = mirrorTex;
  mirrorMat.specularColor = new Color3(1, 1, 1); mirrorMat.specularPower = 128;
  mirrorMat.reflectionFresnelParameters = new FresnelParameters();
  mirrorMat.reflectionFresnelParameters.bias = 0.25;
  mirrorMat.reflectionFresnelParameters.power = 2;
  mirrorMat.backFaceCulling = false;
  var mirrorFrame = box(G, "mirrorFrame", 1.5, 1.25, 0.06, 11, 1.45, 6.68,
    mat("mirrorFrame", 0.24, 0.17, 0.11));
  mirrorFrame.metadata = { noReflect: true };
  var wallMirror = MeshBuilder.CreatePlane("wallMirrorMesh",
    { width: 1.4, height: 1.15 }, scene);
  wallMirror.position.set(OX - 11, 1.45, 6.6 - OZ + 0.13);
  wallMirror.rotation.y = Math.PI; // plane normal -z -> face into the room (+z)
  wallMirror.material = mirrorMat; wallMirror.isPickable = false;
  wallMirror.metadata = { noReflect: true };
  groups["1F"].push(wallMirror);
  // One planar reflection per exterior wall orientation for its glass.
  var glassReflection = {
    N: registerReflection(new MirrorTexture("glassNorth", 128, scene, true)),
    S: registerReflection(new MirrorTexture("glassSouth", 128, scene, true)),
    W: registerReflection(new MirrorTexture("glassWest", 128, scene, true)),
    E: registerReflection(new MirrorTexture("glassEast", 128, scene, true))
  };
  glassReflection.N.mirrorPlane = new Plane(0, 0, -1, -(2 - OZ));
  glassReflection.S.mirrorPlane = new Plane(0, 0, 1, -(15 - OZ));
  glassReflection.W.mirrorPlane = new Plane(1, 0, 0, -(OX - 2));
  glassReflection.E.mirrorPlane = new Plane(-1, 0, 0, -(OX - 22));
  extWalls.forEach(function (w) {
    if (!w.glass) return;
    w.material.reflectionTexture = glassReflection[w.side];
    w.mesh.metadata = { noReflect: true };
  });
  MAT.glass.reflectionTexture = mirrorTex; // edit-mode window units

  /* ================= surroundings + floor diorama (v4.81) =================
     Shoma asked for the Sketchfab "Simple Things" diorama on the floor
     and the house surrounded/covered by the skfb.ly/6nO9N model. Both
     Sketchfab downloads require an account login (official API 401,
     no connector), so the originals cannot be fetched here. Until he
     logs in / sends the files, these are honest in-scene stand-ins
     built from primitives: the same desk objects (sketchbook, purple
     pen, eraser, glasses, red mug with lemon) at REAL size on the
     floor (v4.82; they were ~5x enlarged before and dwarfed the
     1.86m person),
     and trees/bushes/rocks/ground wrapping the house outside the
     walls — nothing penetrates the interior. Swap in the real GLBs
     when the files arrive; positions/scale below are the landing spots. */
  var surroundCount = 0, dioramaCount = 0;
  var DIORAMA = { x: 18.2, z: 12.9, r: 0.58 }; // atelier floor, obstacle for wander
  // Real furniture placed in v4.90/v4.91 (plan coords) — people walk around it
  var PROP_OBS = [
    { x: 7.35, z: 14.45, r: 0.55 },  // suitcase (entrance)
    { x: 10.0, z: 8.6, r: 0.85 },    // living table
    { x: 11.8, z: 7.4, r: 0.34 },    // lounge chair (pushable)
    { x: 6.4, z: 7.35, r: 0.34 },    // arm chair (pushable)
    { x: 6.9, z: 10.85, r: 0.65 },   // sofa (living south wall)
    { x: 3.6, z: 9.4, r: 0.7 },      // bookshelf (study)
    { x: 12.6, z: 12.0, r: 0.3 },    // lpg tank (kitchen)
    { x: 2.75, z: 8.45, r: 0.42 },   // cardboard boxes (secret room)
    { x: 21.6, z: 11.3, r: 0.45 }    // ladder (atelier)
  ];
  (function buildSurroundingsAndDiorama() {
    function P(px, pz) { return [OX - px, pz - OZ]; } // plan -> world xz
    function add(mesh, material, px, py, pz) {
      var w = P(px, pz); mesh.position.set(w[0], py, w[1]);
      mesh.material = material; mesh.isPickable = false;
      mesh.receiveShadows = true;
      // outside only: seen directly through glass, never needed in
      // reflections or the shadow map -- excluding ~260 meshes from
      // those extra passes is the main v4.92 lightweight fix
      mesh.metadata = { neverGhost: true, noReflect: true };
      groups["1F"].push(mesh);
      mesh.freezeWorldMatrix();
      return mesh;
    }
    var grass = mat("surGrass", 0.32, 0.42, 0.24);
    var grass2 = mat("surGrass2", 0.38, 0.48, 0.27);
    var trunkM = mat("surTrunk", 0.32, 0.22, 0.14);
    var leafM = [mat("surLeaf1", 0.2, 0.38, 0.18), mat("surLeaf2", 0.27, 0.46, 0.2),
                 mat("surLeaf3", 0.16, 0.3, 0.16)];
    var rockM = mat("surRock", 0.52, 0.5, 0.46);
    // ground apron under/around the house (below floor slab, never ghosted)
    var ground = MeshBuilder.CreateBox("surGround",
      { width: 86, height: 0.1, depth: 64 }, scene);
    ground.position.set(0, -0.14, 0); ground.material = grass;
    ground.isPickable = false; ground.receiveShadows = true;
    ground.metadata = { neverGhost: true, noReflect: true }; groups["1F"].push(ground);
    // deterministic pseudo-random so the layout is stable between loads
    var seed = 1234567;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    function tree(px, pz, s) {
      var trunk = MeshBuilder.CreateCylinder("surTrunk" + (++seq),
        { height: 2.2 * s, diameterTop: 0.14 * s, diameterBottom: 0.24 * s, tessellation: 7 }, scene);
      add(trunk, trunkM, px, 1.1 * s, pz); surroundCount++;
      for (var i = 0; i < 3; i++) {
        var blob = MeshBuilder.CreateSphere("surLeaf" + (++seq),
          { diameter: (1.55 - i * 0.28) * s, segments: 9 }, scene);
        blob.scaling.y = 0.82;
        add(blob, leafM[(seq + i) % 3],
          px + (rnd() - 0.5) * 0.45 * s, (2.55 + i * 0.62) * s, pz + (rnd() - 0.5) * 0.45 * s);
        surroundCount++;
      }
    }
    function bush(px, pz, s) {
      var b = MeshBuilder.CreateSphere("surBush" + (++seq),
        { diameter: 0.72 * s, segments: 8 }, scene);
      b.scaling.y = 0.68; add(b, leafM[seq % 3], px, 0.22 * s, pz); surroundCount++;
    }
    function rock(px, pz, s) {
      var r = MeshBuilder.CreateSphere("surRock" + (++seq),
        { diameter: 0.46 * s, segments: 7 }, scene);
      r.scaling.set(1.25, 0.62, 0.9); r.rotation.y = rnd() * 3;
      add(r, rockM, px, 0.12 * s, pz); surroundCount++;
    }
    // trees/bushes/rocks around the site (plan 0..26 x 0..18),
    // kept clear of both buildings and the bridge
    var i, t;
    var treeSpots = [[1, 1], [4, 0.9], [7.5, 0.9], [11, 0.9], [14.5, 0.9],
      [19, 0.9], [23, 0.9], [25, 2], [25, 6], [25, 10], [25, 14],
      [23, 17], [19, 17.1], [14.5, 17.1], [10, 17.1], [5.5, 17.1],
      [1, 16.5], [0.9, 12], [0.9, 8], [0.9, 4], [14.5, 4],
      [-2.5, 4], [-2.5, 12], [28.5, 5], [28.5, 13], [6, -2.8], [18, -2.8],
      [7, 20.8], [19, 20.8]];
    treeSpots.forEach(function (tp) {
      tree(tp[0] + (rnd() - 0.5) * 0.7, tp[1] + (rnd() - 0.5) * 0.7,
        0.85 + rnd() * 0.45);
    });
    for (i = 0; i < 30; i++) { // bushes hugging exterior walls
      var side = i % 5, u = rnd();
      if (side === 0) bush(2.4 + u * 10.2, 0.95, 0.75 + rnd() * 0.55);
      else if (side === 1) bush(2.4 + u * 10.2, 16.05, 0.75 + rnd() * 0.55);
      else if (side === 2) bush(0.95, 2.4 + u * 12.2, 0.75 + rnd() * 0.55);
      else if (side === 3) bush(23.05, 3.4 + u * 11.2, 0.75 + rnd() * 0.55);
      else bush(16.4 + u * 5.2, 1.95, 0.75 + rnd() * 0.55);
    }
    for (i = 0; i < 14; i++) {
      var s2 = i % 4, u2 = rnd();
      if (s2 === 0) rock(u2 * 28 - 1, -1.6 - rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 1) rock(u2 * 28 - 1, 19.6 + rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 2) rock(-2 - rnd() * 2, u2 * 20 - 1, 0.65 + rnd() * 0.75);
      else rock(28 + rnd() * 2, u2 * 20 - 1, 0.65 + rnd() * 0.75);
    }
    // stepping stones to the entrance (south) and atelier door
    for (i = 0; i < 5; i++) {
      var st = MeshBuilder.CreateCylinder("surStone" + (++seq),
        { height: 0.06, diameter: 0.55, tessellation: 9 }, scene);
      add(st, rockM, 6.93 + (rnd() - 0.5) * 0.3, 0.0, 16.3 + i * 0.95);
      surroundCount++;
      var st2 = MeshBuilder.CreateCylinder("surStone" + (++seq),
        { height: 0.06, diameter: 0.55, tessellation: 9 }, scene);
      add(st2, rockM, 19.0 + (rnd() - 0.5) * 0.3, 0.0, 16.3 + i * 0.95);
      surroundCount++;
    }
    // scattered grass tufts on the apron, outside the buildings
    for (i = 0; i < 60; i++) {
      var gx = -6 + rnd() * 38, gz = -5 + rnd() * 28;
      if (gx > 1.2 && gx < 13.8 && gz > 1.2 && gz < 15.8) continue;
      if (gx > 15.2 && gx < 22.8 && gz > 2.2 && gz < 15.8) continue;
      if (gx > 12.2 && gx < 16.8 && gz > 9 && gz < 12) continue;
      var tuft = MeshBuilder.CreateCylinder("surTuft" + (++seq),
        { height: 0.18, diameterTop: 0.015, diameterBottom: 0.18, tessellation: 6 }, scene);
      add(tuft, grass2, gx, 0.05, gz); surroundCount++;
    }

    /* floor diorama: real Sketchfab model loaded by loadProps() below */
  })();



  /* Real props (v4.90/v4.91): Sketchfab "Simple Things" (Andy Zarn, CC BY 4.0)
     + "Leafy Floor" (umii, CC BY 4.0, tiled outside the walls) and
     Poly Haven (CC0) cigarette_pack / vintage_lighter / vintage_suitcase /
     dining_table / mid_century_lounge_chair / modern_arm_chair_01 / sofa_02 /
     Ottoman_01 (fabric_leather_02 diffuse) / wooden_bookshelf_worn /
     small_lpg_tank / cardboard_box_01 / hanging_industrial_lamp /
     wooden_ladder, lazy-loaded from hv-props-b64.js. Each model is normalised
     by its measured bounding box to real-world size (1 unit = 1m)
     and grounded at y=0. */
  var propsState = { loaded: [], error: null, leafyTiles: 0 };
  var propRoots = {};
  // v4.93 light physics, v4.94: chairs/ottoman get pushed and wobble
  // when a person bumps them, and STAY where pushed (no spring home).
  var dynFurn = [];
  function loadProps() {
    function fetchPayload(file, globalName) {
      return window[globalName] ? Promise.resolve(window[globalName])
        : fetch(file).then(function (r) {
            if (!r.ok) throw new Error("props " + r.status);
            return r.text();
          }).then(function (t) { (0, eval)(t); return window[globalName]; });
    }
    var get = Promise.all([
      fetchPayload("hv-props-b64.js?v=492", "HV_PROPS_B64"),
      fetchPayload("hv-props2-b64.js?v=492", "HV_PROPS2_B64")
    ]).then(function (parts) {
      var all = {};
      parts.forEach(function (part) {
        Object.keys(part || {}).forEach(function (k) { all[k] = part[k]; });
      });
      return all;
    });
    function importOne(b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }
    function place(res, name, targetW, px, pz, ry, py) {
      var root = new TransformNode(name, scene);
      var isLeafy = name.indexOf("prop-leafy") === 0;
      var tiny = /prop-(simple|cigarette|lighter)/.test(name);
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = root;
        m.isPickable = false; m.receiveShadows = true;
        if (isLeafy) m.metadata = { neverGhost: true, noReflect: true };
        // Leafy tiles are ~47k verts each x12: casting shadows and
        // reflecting them multiplied that cost several times over
        if (!isLeafy && !tiny && m.getTotalVertices && m.getTotalVertices() > 0)
          addCaster(m);
        groups["1F"].push(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = root; });
      root.computeWorldMatrix(true);
      var min = new Vector3(1e9, 1e9, 1e9), max = new Vector3(-1e9, -1e9, -1e9);
      res.meshes.forEach(function (m) {
        if (!m.getBoundingInfo || !m.getTotalVertices || !m.getTotalVertices()) return;
        m.computeWorldMatrix(true);
        var bb = m.getBoundingInfo().boundingBox;
        min = Vector3.Minimize(min, bb.minimumWorld); max = Vector3.Maximize(max, bb.maximumWorld);
      });
      var w = Math.max(max.x - min.x, max.z - min.z) || 1;
      var sc = targetW / w;
      root.scaling.set(sc, sc, sc);
      root.rotation.y = ry || 0;
      // centre on (px,pz) in plan coords, bottom at py (default floor)
      var cx = (min.x + max.x) / 2 * sc, cz = (min.z + max.z) / 2 * sc;
      var cos = Math.cos(ry || 0), sin = Math.sin(ry || 0);
      root.position.set((OX - px) - (cx * cos + cz * sin),
        (py || 0) - min.y * sc,
        (pz - OZ) - (-cx * sin + cz * cos));
      propRoots[name] = root;
      propsState.loaded.push({ name: name, w: +(w * sc).toFixed(3),
        h: +((max.y - min.y) * sc).toFixed(3) });
      root.metadata = { cx: cx, cz: cz, sc: sc, minY: min.y };
      if (!isLeafy) root.getChildMeshes().forEach(function (m) { m.freezeWorldMatrix(); });
      return root;
    }
    return get.then(function (all) {
      if (!all) throw new Error("props payload");
      var jobs = [
        ["simple", 0.95, DIORAMA.x, DIORAMA.z, 0.3, 0],
        ["suitcase", 1.45, 7.35, 14.45, 0.12, 0],
        ["cigarette", 0.062, 9.7, 8.35, -0.5, 0.76],
        ["lighter", 0.055, 9.95, 8.5, 0.9, 0.76],
        // v4.91 Poly Haven furniture (CC0), native real-metre size,
        // placed into the plan-02 rooms (v4.95)
        ["table", 2.26, 10.0, 8.6, 0, 0],
        ["lounge", 1.01, 11.8, 7.4, 2.6, 0],
        ["armchair", 0.97, 6.4, 7.35, -2.6, 0],
        ["sofa", 1.81, 6.9, 10.85, Math.PI, 0],
        ["ottoman", 0.88, 6.9, 9.7, 0.15, 0],
        ["bookshelf", 1.37, 3.6, 9.4, 0, 0],
        ["lpg", 0.41, 12.6, 12.0, 0.4, 0],
        ["cardboard", 0.52, 2.75, 8.45, 0.3, 0],
        ["lamp", 0.55, 10.0, 8.6, 0, 1.66],
        ["ladder", 0.96, 21.6, 11.3, Math.PI / 2, 0]
      ];
      // import in parallel: sequential loading left the room
      // half-empty for a long while once there were 15 props
      var chain = Promise.all(jobs.map(function (j) {
        return importOne(all[j[0]]).then(function (res) {
          place(res, "prop-" + j[0], j[1], j[2], j[3], j[4], j[5]);
          if (j[0] === "simple") dioramaCount = res.meshes.length;
        });
      }));
      // a second cardboard box stacked on the first
      chain = chain.then(function () {
        return importOne(all.cardboard).then(function (res) {
          place(res, "prop-cardboard-2", 0.52, 2.75, 8.45, -0.25, 0.34);
        });
      });
      // Leafy Floor tiles around the outside (never inside the walls).
      // v4.92 root fix: the old code cloned individual meshes after
      // place() had re-parented them under a scaled root, so every
      // tile after the first inherited a wrong transform and the
      // model effectively never showed. Now the placed template root
      // is cloned whole (geometry shared) and each clone is centred
      // with the same formula place() uses.
      chain = chain.then(function () {
        return importOne(all.leafy).then(function (res) {
          var spots = [
            [4.5, -0.6, 0], [10, -0.6, 0], [19, -0.6, 0],
            [4.5, 17.6, Math.PI], [10, 17.6, Math.PI], [19, 17.6, Math.PI],
            [-0.6, 5, Math.PI / 2], [-0.6, 11, Math.PI / 2],
            [24.6, 5, -Math.PI / 2], [24.6, 11, -Math.PI / 2]
          ];
          var template = place(res, "prop-leafy-0", 5.0,
            spots[0][0], spots[0][1], spots[0][2], -0.03);
          var md = template.metadata;
          var roots = [template];
          for (var idx = 1; idx < spots.length; idx++) {
            var sp = spots[idx];
            var root = template.clone("prop-leafy-" + idx, null);
            root.rotation.y = sp[2];
            var cos = Math.cos(sp[2]), sin = Math.sin(sp[2]);
            root.position.set((OX - sp[0]) - (md.cx * cos + md.cz * sin),
              -0.03 - md.minY * md.sc,
              (sp[1] - OZ) - (-md.cx * sin + md.cz * cos));
            root.getChildMeshes().forEach(function (m) {
              m.isPickable = false; m.receiveShadows = true;
              m.metadata = { neverGhost: true, noReflect: true };
              groups["1F"].push(m);
            });
            roots.push(root);
          }
          roots.forEach(function (r) {
            r.getChildMeshes().forEach(function (m) { m.freezeWorldMatrix(); });
          });
          propsState.leafyTiles = roots.length;
          surroundCount += propsState.leafyTiles;
        });
      });
      return chain;
    }).then(function () { refreshReflectionLists(); })
      .catch(function (e) { propsState.error = String(e && e.message || e); });
  }
  loadProps();
  // Floor lamp real model (Kenney "Lamp Round Floor", CC0, via
  // poly.pizza/m/8LiDIfXVLi), lazy payload hv-floorlamp-b64.js.
  (function loadFloorLamp() {
    var getB64 = window.HV_FLOORLAMP_B64 ? Promise.resolve(window.HV_FLOORLAMP_B64)
      : fetch("hv-floorlamp-b64.js?v=493").then(function (r) {
          if (!r.ok) throw new Error("floorlamp " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_FLOORLAMP_B64; });
    getB64.then(function (b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      var root = new TransformNode("prop-floorlamp", scene);
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = root;
        m.isPickable = false; m.receiveShadows = true;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
        groups["1F"].push(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = root; });
      root.computeWorldMatrix(true);
      var min = new Vector3(1e9, 1e9, 1e9), max = new Vector3(-1e9, -1e9, -1e9);
      res.meshes.forEach(function (m) {
        if (!m.getBoundingInfo || !m.getTotalVertices || !m.getTotalVertices()) return;
        m.computeWorldMatrix(true);
        var bb = m.getBoundingInfo().boundingBox;
        min = Vector3.Minimize(min, bb.minimumWorld); max = Vector3.Maximize(max, bb.maximumWorld);
      });
      var sc = 1.55 / Math.max(0.01, max.y - min.y); // real floor-lamp height
      root.scaling.set(sc, sc, sc);
      root.position.set((OX - FLOOR_LAMP.x) - (min.x + max.x) / 2 * sc,
        -min.y * sc, (FLOOR_LAMP.z - OZ) - (min.z + max.z) / 2 * sc);
      root.getChildMeshes().forEach(function (m) { m.freezeWorldMatrix(); });
      propRoots["prop-floorlamp"] = root;
      propsState.loaded.push({ name: "prop-floorlamp", w: 0.42, h: 1.55 });
      refreshReflectionLists();
    }).catch(function (e) { propsState.error = String(e && e.message || e); });
  })();
  // register pushable furniture once props arrive (poll briefly)
  (function registerDynFurn() {
    var defs = [["prop-lounge", 11.8, 7.4, 0.62], ["prop-armchair", 6.4, 7.35, 0.6],
                ["prop-ottoman", 6.9, 9.7, 0.55]];
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      defs.forEach(function (d) {
        if (propRoots[d[0]] && !dynFurn.some(function (f) { return f.name === d[0]; })) {
          var root = propRoots[d[0]];
          root.getChildMeshes().forEach(function (m) { m.unfreezeWorldMatrix(); });
          dynFurn.push({ name: d[0], root: root, hx: d[1], hz: d[2], r: d[3],
            x: d[1], z: d[2], vx: 0, vz: 0, rot: root.rotation.y, vrot: 0,
            wob: 0, wobT: 0,
            basePos: root.position.clone(), baseRot: root.rotation.y });
        }
      });
      if (dynFurn.length >= defs.length || tries > 60) clearInterval(iv);
    }, 500);
  })();
  function updateDynFurn(dt) {
    if (!dynFurn.length) return;
    var people = [dummy, person2, person3];
    if (typeof person4 !== "undefined" && person4) people.push(person4);
    if (typeof person5 !== "undefined" && person5) people.push(person5);
    dynFurn.forEach(function (f) {
      people.forEach(function (p) {
        var dx = f.x - p.x, dz = f.z - p.z;
        var d = Math.hypot(dx, dz), minD = f.r + 0.32;
        if (d > 0.001 && d < minD) {
          var push = (minD - d) * 3.2 + (p.speedCur || 0) * 0.55;
          f.vx += dx / d * push * dt * 3;
          f.vz += dz / d * push * dt * 3;
          f.vrot += ((dx * (p.speedCur ? Math.sin(p.dir) : 0) -
                      dz * (p.speedCur ? Math.cos(p.dir) : 0)) * 0.6 +
                     (Math.random() - 0.5) * 0.35) * dt * 3;
          f.wob = Math.min(0.06, f.wob + push * dt * 0.05); // impact wobble
        }
      });
      // friction only: pushed chairs stay where they land (Shoma v4.94)
      var fr = Math.exp(-dt * 2.6);
      f.vx *= fr; f.vz *= fr; f.vrot *= Math.exp(-dt * 2.2);
      f.x += f.vx * dt; f.z += f.vz * dt; f.rot += f.vrot * dt;
      // wall collision: chairs slide along walls, never through them
      var beforeX = f.x, beforeZ = f.z;
      collideWalls(f, f.r * 0.72);
      if (Math.abs(f.x - beforeX) > 0.001) f.vx *= -0.25;
      if (Math.abs(f.z - beforeZ) > 0.001) f.vz *= -0.25;
      f.wob *= Math.exp(-dt * 3.2); f.wobT += dt;
      f.root.position.set(f.basePos.x - (f.x - f.hx), f.basePos.y,
        f.basePos.z + (f.z - f.hz));
      f.root.rotation.y = f.rot;
      f.root.rotation.z = Math.sin(f.wobT * 17) * f.wob;
      f.root.rotation.x = Math.cos(f.wobT * 13) * f.wob * 0.7;
    });
  }


  /* Physics (v4.95): lightweight rigid-body-ish simulation for small
     props — gravity, velocity, floor/support landing with bounce,
     wall collision with restitution, ground friction, rolling for
     round things, tumbling + settle for books. People bump floor
     items and knock them; pushable chairs (dynFurn above) collide
     with walls and stay where pushed. The secret-room book slides
     off its table by itself every so often (thriller), then is
     quietly back on the table later. */
  var physItems = [];
  var physEvents = [];
  function physLog(type, name) {
    physEvents.push({ t: Math.round(performance.now()), type: type, item: name });
    if (physEvents.length > 60) physEvents.shift();
  }
  function addPhysItem(name, mesh, x, y, z, r, halfH, kind) {
    mesh.isPickable = false; mesh.receiveShadows = true;
    groups["1F"].push(mesh); addCaster(mesh);
    var it = { name: name, mesh: mesh, x: x, y: y, z: z, r: r, halfH: halfH,
      kind: kind, vx: 0, vy: 0, vz: 0, ax: 0, az: 0, spin: Math.random() * 6,
      rest: false, home: { x: x, y: y, z: z } };
    physItems.push(it);
    return it;
  }
  (function buildPhysItems() {
    function book(name, x, y, z, col, ry) {
      var m = MeshBuilder.CreateBox(name, { width: 0.24, height: 0.045, depth: 0.17 }, scene);
      m.material = mat(name + "Mat", col[0], col[1], col[2]);
      m.rotation.y = ry || 0;
      var it = addPhysItem(name, m, x, y, z, 0.15, 0.023, "book");
      it.spin = ry || 0;
      return it;
    }
    function can(name, x, y, z, col) {
      var m = MeshBuilder.CreateCylinder(name,
        { height: 0.13, diameter: 0.075, tessellation: 14 }, scene);
      m.material = mat(name + "Mat", col[0], col[1], col[2]);
      return addPhysItem(name, m, x, y, z, 0.055, 0.065, "can");
    }
    var ball = MeshBuilder.CreateSphere("physBall", { diameter: 0.32, segments: 18 }, scene);
    ball.material = mat("ballMat", 0.62, 0.14, 0.16);
    addPhysItem("ball", ball, 10.7, 0.16, 10.7, 0.16, 0.16, "ball");
    book("bookSecret", 3.92, 0.763, 7.35, [0.4, 0.1, 0.14], 0.4);
    book("bookStudy", 3.3, 0.773, 10.5, [0.16, 0.24, 0.4], -0.3);
    book("bookAtelier", 19.35, 0.883, 10.75, [0.75, 0.68, 0.5], 0.2);
    book("bookLiving", 10.45, 0.783, 8.25, [0.2, 0.36, 0.28], 0.9);
    can("canKitchen", 10.75, 0.965, 11.8, [0.75, 0.72, 0.7]);
    can("canAtelier", 18.25, 0.925, 10.35, [0.7, 0.25, 0.2]);
    var mug = MeshBuilder.CreateCylinder("physMug",
      { height: 0.1, diameter: 0.085, tessellation: 14 }, scene);
    mug.material = mat("mugMat", 0.75, 0.2, 0.2);
    addPhysItem("mug", mug, 9.35, 0.81, 9.0, 0.06, 0.05, "can");
    var tube = MeshBuilder.CreateCylinder("paintTube",
      { height: 0.16, diameter: 0.045, tessellation: 10 }, scene);
    tube.material = mat("tubeMat", 0.85, 0.82, 0.78);
    tube.rotation.z = Math.PI / 2;
    addPhysItem("paintTube", tube, 18.6, 0.03, 7.9, 0.06, 0.024, "can");
    physItems.forEach(syncPhysMesh);
  })();
  function syncPhysMesh(it) {
    it.mesh.position.set(OX - it.x, it.y, it.z - OZ);
    if (it.kind === "ball" || it.kind === "can") {
      it.mesh.rotation.x = it.ax; it.mesh.rotation.z = it.az;
      it.mesh.rotation.y = it.spin;
    } else {
      it.mesh.rotation.x = it.ax; it.mesh.rotation.z = it.az;
      it.mesh.rotation.y = it.spin;
    }
  }
  function supportTopAt(x, z, y) {
    var top = 0;
    for (var i = 0; i < SUPPORTS.length; i++) {
      var s = SUPPORTS[i];
      if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2 &&
          s.top <= y + 0.05 && s.top > top) top = s.top;
    }
    return top;
  }
  var haunted = { nextAt: performance.now() + 20000, phase: "waiting", resetAt: 0 };
  function updatePhysics(dt, now) {
    var people = [dummy];
    if (typeof person2 !== "undefined" && person2) people.push(person2);
    if (typeof person3 !== "undefined" && person3) people.push(person3);
    if (typeof person4 !== "undefined" && person4) people.push(person4);
    if (typeof person5 !== "undefined" && person5) people.push(person5);
    // haunted secret-room book
    var secretBook = physItems.filter(function (i) { return i.name === "bookSecret"; })[0];
    if (secretBook) {
      if (haunted.phase === "waiting" && now >= haunted.nextAt) {
        haunted.phase = "falling";
        secretBook.vx = 0.85; secretBook.vz = 0.45; secretBook.vy = 0.25;
        secretBook.rest = false;
        physLog("haunted-drop", "bookSecret");
      } else if (haunted.phase === "falling" && secretBook.rest &&
                 secretBook.y < 0.2) {
        haunted.phase = "down"; haunted.resetAt = now + 22000;
      } else if (haunted.phase === "down" && now >= haunted.resetAt) {
        secretBook.x = secretBook.home.x; secretBook.y = secretBook.home.y;
        secretBook.z = secretBook.home.z;
        secretBook.vx = secretBook.vy = secretBook.vz = 0;
        secretBook.ax = secretBook.az = 0; secretBook.rest = true;
        haunted.phase = "waiting";
        haunted.nextAt = now + 30000 + Math.random() * 25000;
        physLog("haunted-reset", "bookSecret");
      }
    }
    physItems.forEach(function (it) {
      // people knock floor-level items
      if (it.y < 1.0) people.forEach(function (p) {
        var dx = it.x - p.x, dz = it.z - p.z;
        var d = Math.hypot(dx, dz), minD = it.r + 0.34;
        if (d > 0.001 && d < minD) {
          var kick = 0.7 + (p.speedCur || 0) * 1.5;
          it.vx += dx / d * kick; it.vz += dz / d * kick;
          if (it.kind === "ball") it.vy = Math.max(it.vy, 0.9);
          it.rest = false;
          physLog("bump", it.name);
        }
      });
      var groundY = supportTopAt(it.x, it.z, it.y) + it.halfH;
      var airborne = it.y > groundY + 0.002 || it.vy > 0.01;
      if (airborne) {
        it.vy -= 9.8 * dt;
        it.y += it.vy * dt;
        it.ax += it.vz * dt * 2.2; it.az -= it.vx * dt * 2.2;
        if (it.y <= groundY) {
          it.y = groundY;
          if (it.vy < -1.1) {
            it.vy = -it.vy * 0.38;
            it.vx *= 0.75; it.vz *= 0.75;
            physLog("bounce", it.name);
          } else {
            if (it.vy < -0.5) physLog("land", it.name);
            it.vy = 0;
          }
        }
      } else {
        it.y = groundY;
      }
      it.x += it.vx * dt; it.z += it.vz * dt;
      // wall collision with restitution
      for (var i = 0; i < WALL_SEGS.length; i++) {
        var s = WALL_SEGS[i];
        if (it.x < Math.min(s[0], s[2]) - 0.6 || it.x > Math.max(s[0], s[2]) + 0.6 ||
            it.z < Math.min(s[1], s[3]) - 0.6 || it.z > Math.max(s[1], s[3]) + 0.6) continue;
        var hit = segDist(it.x, it.z, s);
        if (hit.d < it.r && hit.d > 1e-6) {
          var nx = (it.x - hit.cx) / hit.d, nz = (it.z - hit.cz) / hit.d;
          it.x = hit.cx + nx * it.r; it.z = hit.cz + nz * it.r;
          var vn = it.vx * nx + it.vz * nz;
          if (vn < 0) {
            it.vx -= 1.45 * vn * nx; it.vz -= 1.45 * vn * nz;
            physLog("wall-hit", it.name);
          }
        }
      }
      // ground friction + rolling / settling
      var onGround = it.y <= groundY + 0.002 && it.vy === 0;
      if (onGround) {
        var fr = Math.exp(-dt * (it.kind === "ball" ? 0.9 : 3.2));
        it.vx *= fr; it.vz *= fr;
        if (it.kind === "ball" || it.kind === "can") {
          it.ax += it.vz / Math.max(0.03, it.r) * dt;
          it.az -= it.vx / Math.max(0.03, it.r) * dt;
        } else {
          // books settle flat
          it.ax *= Math.exp(-dt * 6); it.az *= Math.exp(-dt * 6);
        }
        if (Math.hypot(it.vx, it.vz) < 0.02) {
          it.vx = 0; it.vz = 0; it.rest = true;
        } else it.rest = false;
      }
      syncPhysMesh(it);
    });
  }
  function physState() {
    return physItems.map(function (it) {
      return { name: it.name, x: +it.x.toFixed(2), y: +it.y.toFixed(2),
        z: +it.z.toFixed(2), vx: +it.vx.toFixed(2), vy: +it.vy.toFixed(2),
        vz: +it.vz.toFixed(2), rest: it.rest, room: roomAt(it.x, it.z) };
    });
  }

  /* ================= dummy person + random wandering ================= */
  var dummyRoot = new TransformNode("dummy", scene);
  var limbMat = mat("dummyLimb", 0.13, 0.12, 0.14);
  function capsule(name, h, r, px, py, pz, material, parent) {
    var m = MeshBuilder.CreateCapsule(name, { height: h, radius: r, tessellation: 10 }, scene);
    m.position.set(px, py, pz); m.material = material; m.isPickable = false;
    m.parent = parent; addCaster(m); return m;
  }
  var dummyBody = new TransformNode("dummyBody", scene); dummyBody.parent = dummyRoot;
  capsule("dummy-torso", 1.02, 0.19, 0, 1.04, 0, MAT.dummy, dummyBody);
  var dHead = MeshBuilder.CreateSphere("dummy-head", { diameter: 0.27, segments: 14 }, scene);
  dHead.position.set(0, 1.66, 0); dHead.material = MAT.head; dHead.isPickable = false;
  dHead.parent = dummyBody; addCaster(dHead);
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
  var constNode = null, constWalk = null, constIdle = null, constBones = {};
  var constFight = {}, constIdleClip = null; // v4.92 retargeted clips
  var constReady = false, constError = null, constRootFixed = false;
  // Walk clip facts measured from the GLB itself (v4.84): the clip is
  // a proper root-motion walk. Hip translation carries the travel:
  // +1.433 model units per 2.333s cycle, stance feet planted
  // (horizontal foot speed ~0.05m/s in armature space). Scaled to
  // the 1.86m figure that is 2.72m per cycle = 1.164m/s natural
  // speed, travelling toward +Z in armature space.
  var WALK_NATURAL = 1.164;
  function loadConstantine() {
    var getB64 = window.HV_CONSTANTINE_B64 ? Promise.resolve(window.HV_CONSTANTINE_B64)
      : fetch("hv-constantine-b64.js?v=492").then(function (r) {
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
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = constNode; });
      constNode.scaling.set(scale, scale, scale);
      // The model faces +Z (its root motion travels +Z). The old
      // rotation.y = PI flipped him to face -Z, so he walked
      // backwards relative to his movement (v4.84 root fix).
      constNode.rotation.y = 0;
      // Root motion lives on the Hip node, NOT on BoneRoot (whose
      // translation is constant). The old strip only removed
      // Armature/BoneRoot/__root__ position tracks, so the Hip
      // travel survived: every cycle the figure slid up to 2.72m
      // inside dummyRoot (through walls), then snapped back at the
      // loop, on top of the JavaScript movement. Detrend the Hip
      // translation keys: subtract the straight-line travel, keep
      // the residual hip sway/bob, so steering owns the position.
      // (walk only: fight clips keep their hip motion)
      res.animationGroups.forEach(function (g) {
        if (!/walk/i.test(g.name)) return;
        g.targetedAnimations.forEach(function (ta) {
          var nm = (ta.target && ta.target.name) || "";
          var prop = ta.animation && ta.animation.targetProperty;
          if (nm !== "Hip" || prop !== "position") return;
          var keys = ta.animation.getKeys();
          if (!keys || keys.length < 2) return;
          var f0 = keys[0].frame, f1 = keys[keys.length - 1].frame;
          var v0 = keys[0].value.clone(), v1 = keys[keys.length - 1].value;
          keys.forEach(function (k) {
            var t = f1 > f0 ? (k.frame - f0) / (f1 - f0) : 0;
            k.value = new Vector3(
              k.value.x - (v1.x - v0.x) * t,
              k.value.y - (v1.y - v0.y) * t,
              k.value.z - (v1.z - v0.z) * t);
          });
          constRootFixed = true;
        });
      });
      constWalk = res.animationGroups.filter(function (g) {
        return /walk/i.test(g.name);
      })[0] || res.animationGroups[0] || null;
      res.animationGroups.forEach(function (g) {
        var fm = g.name.match(/\|(Punch_Left|Punch_Right|Kick_Right|HitRecieve|HitRecieve_2)$/);
        if (fm) constFight[fm[1]] = g;
        if (/\|Idle$/.test(g.name)) constIdleClip = g;
      });
      Object.keys(constFight).forEach(function (k) {
        constFight[k].start(true, 1.0); constFight[k].setWeightForAllAnimatables(0);
      });
      if (constIdleClip) {
        constIdleClip.start(true, 1.0); constIdleClip.setWeightForAllAnimatables(0);
      }
      if (constWalk) {
        constWalk.start(true, 1.0);
        // Standing pose = the same clip frozen at its first frame,
        // where the feet pass each other (separation 0.17m, the
        // closest in the cycle). A cloned group lets walk and
        // stand crossfade by weight instead of snapping.
        try {
          constIdle = constWalk.clone("constantine-stand");
          constIdle.start(false, 1.0, constWalk.from, constWalk.from);
          constIdle.pause();
          constIdle.setWeightForAllAnimatables(0);
        } catch (e) { constIdle = null; }
      }
      res.transformNodes.forEach(function (n) { constBones[n.name] = n; });
      dummyBody.setEnabled(false);
      constReady = true;
      refreshReflectionLists();
    }).catch(function (e) { constError = String(e && e.message || e); });
  }
  loadConstantine();

  /* Navigation (v4.95): room graph + door waypoints. People choose a
     room, route through doors (approach -> centre -> exit points so
     they pass through the opening, not the wall beside it), and a
     hard circle-vs-wall-segment collision guarantees nobody crosses
     a wall even when obstacle steering or a fight shoves them. */
  var ROOM_ADJ = {};
  DOORS.forEach(function (d) {
    (ROOM_ADJ[d.a] = ROOM_ADJ[d.a] || []).push({ to: d.b, door: d, sgn: 1 });
    (ROOM_ADJ[d.b] = ROOM_ADJ[d.b] || []).push({ to: d.a, door: d, sgn: -1 });
  });
  function roomAt(x, z) {
    var keys = Object.keys(ROOM_RECTS);
    for (var i = 0; i < keys.length; i++) {
      var r = ROOM_RECTS[keys[i]];
      if (x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3]) return keys[i];
    }
    return null;
  }
  function roomCenter(k) {
    var r = ROOM_RECTS[k];
    return { x: (r[0] + r[2]) / 2, z: (r[1] + r[3]) / 2 };
  }
  function routeRooms(from, to) {
    if (from === to) return [];
    var prev = {}, seen = {}, q = [[0, from]];
    seen[from] = 0;
    while (q.length) {
      q.sort(function (a, b) { return a[0] - b[0]; });
      var cur = q.shift(), d = cur[0], n = cur[1];
      if (n === to) break;
      if (d > seen[n]) continue;
      (ROOM_ADJ[n] || []).forEach(function (e) {
        var c = roomCenter(e.to);
        var nd = d + Math.hypot(c.x - e.door.x, c.z - e.door.z) + 1;
        if (seen[e.to] == null || nd < seen[e.to]) {
          seen[e.to] = nd; prev[e.to] = { from: n, edge: e };
          q.push([nd, e.to]);
        }
      });
    }
    if (!prev[to]) return null;
    var hops = [], n2 = to;
    while (prev[n2]) { hops.unshift(prev[n2].edge); n2 = prev[n2].from; }
    return hops;
  }
  function segDist(px, pz, s) {
    var vx = s[2] - s[0], vz = s[3] - s[1];
    var len2 = vx * vx + vz * vz || 1e-9;
    var t = Math.max(0, Math.min(1, ((px - s[0]) * vx + (pz - s[1]) * vz) / len2));
    var cx = s[0] + vx * t, cz = s[1] + vz * t;
    return { d: Math.hypot(px - cx, pz - cz), cx: cx, cz: cz };
  }
  function collideWalls(p, r) {
    r = r || 0.34;
    for (var i = 0; i < WALL_SEGS.length; i++) {
      var s = WALL_SEGS[i];
      if (p.x < Math.min(s[0], s[2]) - 1 || p.x > Math.max(s[0], s[2]) + 1 ||
          p.z < Math.min(s[1], s[3]) - 1 || p.z > Math.max(s[1], s[3]) + 1) continue;
      var hit = segDist(p.x, p.z, s);
      if (hit.d < r && hit.d > 1e-6) {
        p.x = hit.cx + (p.x - hit.cx) / hit.d * r;
        p.z = hit.cz + (p.z - hit.cz) / hit.d * r;
      } else if (hit.d <= 1e-6) {
        p.x += r;
      }
    }
    p.x = Math.max(0.4, Math.min(25.6, p.x));
    p.z = Math.max(0.4, Math.min(17.6, p.z));
  }
  function losClear(a, b) {
    for (var i = 0; i < WALL_SEGS.length; i++) {
      var s = WALL_SEGS[i];
      var d1 = (b.x - a.x) * (s[1] - a.z) - (b.z - a.z) * (s[0] - a.x);
      var d2 = (b.x - a.x) * (s[3] - a.z) - (b.z - a.z) * (s[2] - a.x);
      var d3 = (s[2] - s[0]) * (a.z - s[1]) - (s[3] - s[1]) * (a.x - s[0]);
      var d4 = (s[2] - s[0]) * (b.z - s[1]) - (s[3] - s[1]) * (b.x - s[0]);
      if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) return false;
    }
    return true;
  }
  function sanitizeGoal(g) {
    var room = roomAt(g.x, g.z);
    if (!room) {
      var best = "living", bd = 1e9;
      Object.keys(ROOM_RECTS).forEach(function (k) {
        var c = roomCenter(k), d = Math.hypot(c.x - g.x, c.z - g.z);
        if (d < bd) { bd = d; best = k; }
      });
      return roomCenter(best);
    }
    var c = roomCenter(room), x = g.x, z = g.z;
    // candidates: goal, pulled toward room centre, then a spiral
    // (room centre itself can sit inside a furniture circle)
    var cand = [];
    for (var t = 0; t <= 1.0001; t += 0.125)
      cand.push([g.x + (c.x - g.x) * t, g.z + (c.z - g.z) * t]);
    for (var rr = 0.5; rr <= 1.51; rr += 0.5)
      for (var aa = 0; aa < 8; aa++)
        cand.push([g.x + Math.cos(aa * Math.PI / 4) * rr,
                   g.z + Math.sin(aa * Math.PI / 4) * rr]);
    for (var ci = 0; ci < cand.length; ci++) {
      x = cand[ci][0]; z = cand[ci][1];
      if (roomAt(x, z) !== room) continue;
      var bad = false;
      for (var i = 0; i < WALL_SEGS.length && !bad; i++)
        if (segDist(x, z, WALL_SEGS[i]).d < 0.45) bad = true;
      // goals inside big furniture circles are unreachable (the
      // obstacle push-out holds walkers at the circle edge forever)
      for (var j = 0; j < STATIC_OBS.length && !bad; j++)
        if (Math.hypot(x - STATIC_OBS[j].x, z - STATIC_OBS[j].z) <
            STATIC_OBS[j].r + 0.45) bad = true;
      for (var k2 = 0; k2 < PROP_OBS.length && !bad; k2++)
        if (Math.hypot(x - PROP_OBS[k2].x, z - PROP_OBS[k2].z) <
            PROP_OBS[k2].r + 0.45) bad = true;
      if (!bad) break;
    }
    return { x: x, z: z };
  }
  function setPath(p, goal) {
    goal = sanitizeGoal(goal);
    p.finalGoal = goal;
    var from = roomAt(p.x, p.z) || "living";
    var to = roomAt(goal.x, goal.z) || from;
    var hops = routeRooms(from, to) || [];
    var pts = [];
    hops.forEach(function (e, hi) {
      var d = e.door, s = e.sgn;
      pts.push({ x: d.x - d.nx * s * 0.62, z: d.z - d.nz * s * 0.62 });
      pts.push({ x: d.x, z: d.z });
      pts.push({ x: d.x + d.nx * s * 0.62, z: d.z + d.nz * s * 0.62 });
      // clear lane through big intermediate rooms (straight lines
      // between doors clip the sofa/table obstacle circles)
      if (hi < hops.length - 1 && ROOM_VIA[e.to])
        pts.push({ x: ROOM_VIA[e.to][0], z: ROOM_VIA[e.to][1] });
    });
    pts.push(goal);
    // drop waypoints already passed / duplicated
    p.path = pts.filter(function (pt, i) {
      return i === pts.length - 1 ||
        Math.hypot(pt.x - p.x, pt.z - p.z) > 0.3;
    });
    p.goal = p.path.shift() || goal;
    var want = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
    p.mode = Math.abs(angDiff(want, p.dir)) > 0.85 ? "turn" : "walk";
    p.stuckAt = performance.now(); p.stuckX = p.x; p.stuckZ = p.z;
  }
  function advanceWaypoint(p) {
    if (p.path && p.path.length) { p.goal = p.path.shift(); return true; }
    return false;
  }
  function pickDest(p) {
    var cur = roomAt(p.x, p.z);
    var keys = Object.keys(ROOM_RECTS);
    var total = 0;
    keys.forEach(function (k) { total += ROOM_WEIGHT[k] * (k === cur ? 0.35 : 1); });
    var obs = obstacles(p);
    for (var tries = 0; tries < 60; tries++) {
      var roll = Math.random() * total, room = "living";
      for (var i = 0; i < keys.length; i++) {
        roll -= ROOM_WEIGHT[keys[i]] * (keys[i] === cur ? 0.35 : 1);
        if (roll <= 0) { room = keys[i]; break; }
      }
      var r = ROOM_RECTS[room];
      var inset = Math.min(0.6, (r[2] - r[0]) / 3, (r[3] - r[1]) / 3);
      var x = r[0] + inset + Math.random() * Math.max(0.1, r[2] - r[0] - inset * 2);
      var z = r[1] + inset + Math.random() * Math.max(0.1, r[3] - r[1] - inset * 2);
      if (Math.hypot(x - p.x, z - p.z) < 2.2) continue;
      var bad = false;
      for (var j = 0; j < obs.length; j++)
        if (Math.hypot(x - obs[j].x, z - obs[j].z) < obs[j].r + 0.3) { bad = true; break; }
      if (bad) continue;
      return { x: x, z: z, room: room };
    }
    return roomCenter("living");
  }
  // if somebody has been walking without getting anywhere for 4s
  // (wedged on furniture / each other in a doorway), re-route
  function checkStuck(now) {
    var people = [dummy];
    if (typeof person2 !== "undefined" && person2) people.push(person2);
    if (typeof person3 !== "undefined" && person3) people.push(person3);
    if (typeof person4 !== "undefined" && person4) people.push(person4);
    if (typeof person5 !== "undefined" && person5) people.push(person5);
    people.forEach(function (p) {
      if (p.mode !== "walk" || !p.goal) return;
      if (!p.stuckAt) { p.stuckAt = now; p.stuckX = p.x; p.stuckZ = p.z; return; }
      if (now - p.stuckAt > 4000) {
        var moved = Math.hypot(p.x - p.stuckX, p.z - p.stuckZ);
        p.stuckAt = now; p.stuckX = p.x; p.stuckZ = p.z;
        if (moved < 0.12 && p.finalGoal) setPath(p, p.finalGoal);
      }
    });
  }

  /* Person behaviour (v4.84 root rebuild). The old controller
     re-rolled a random turn rate (up to +-2.0rad/s) and speed mood
     every 0.35-3.5s with no destination, so he veered, doubled
     back and changed pace constantly, and facing lagged behind
     travel (crab-walking). Now he behaves like a person in a room:
     stand a while -> choose a destination -> turn toward it if
     needed -> walk there at a steady pace, easing in and out ->
     arrive and stand. Facing always equals travel direction; the
     turn rate itself is limited, which is what makes it smooth.
     Walkable floor is explicit: the room inset by his body radius,
     minus the diorama and edit-mode furniture circles. */
  var BODY_R = 0.35;
  var WALK_RECT = { x1: 0.45, z1: 0.45, x2: 25.55, z2: 17.55 }; // site inset; walls do the real work
  var dummy = {
    x: 9.0, z: 10.3, y: 0, node: "living", targetRoom: null, path: [], wp: null,
    state: "idle", idleUntil: 0, speed: 0.95, phase: 0, heading: Math.PI,
    autoBoth: false,
    dir: Math.random() * Math.PI * 2, // plan-space heading (dx=cos, dz=sin)
    speedCur: 0, speedGoal: 0, cruise: 0.95,
    mode: "idle", modeUntil: 0, goal: null, lookPhase: Math.random() * 9,
    blend: 0 // 0 = standing pose, 1 = walk clip
  };
  function dummyPlanToWorld() {
    dummyRoot.position.set(OX - dummy.x, dummy.y, dummy.z - OZ);
  }
  function angDiff(a, b) {
    var d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }
  function obstacles(self) {
    var list = [{ x: DIORAMA.x, z: DIORAMA.z, r: DIORAMA.r + BODY_R }];
    PROP_OBS.forEach(function (o) { list.push({ x: o.x, z: o.z, r: o.r + BODY_R }); });
    STATIC_OBS.forEach(function (o) { list.push({ x: o.x, z: o.z, r: o.r + BODY_R }); });
    if (self !== dummy) list.push({ x: dummy.x, z: dummy.z, r: BODY_R * 2 });
    if (typeof person2 !== "undefined" && person2 && self !== person2)
      list.push({ x: person2.x, z: person2.z, r: BODY_R * 2 });
    if (typeof person3 !== "undefined" && person3 && self !== person3)
      list.push({ x: person3.x, z: person3.z, r: BODY_R * 2 });
    if (typeof person4 !== "undefined" && person4 && self !== person4)
      list.push({ x: person4.x, z: person4.z, r: BODY_R * 2 });
    if (typeof person5 !== "undefined" && person5 && self !== person5)
      list.push({ x: person5.x, z: person5.z, r: BODY_R * 2 });
    list.push({ x: FLOOR_LAMP.x, z: FLOOR_LAMP.z, r: 0.24 + BODY_R });
    if (typeof editItems !== "undefined" && editItems) {
      for (var i = 0; i < editItems.length; i++) {
        var it = editItems[i];
        if (it.floor !== "1F") continue;
        var s = EDIT_SIZE[it.type] || [0.8, 0.8];
        list.push({ x: it.x, z: it.z, r: Math.max(s[0], s[1]) / 2 + BODY_R });
      }
    }
    return list;
  }
  function pickDestination() { return pickDest(dummy); }
  function startTrip(now, goal) {
    dummy.cruise = 0.78 + Math.random() * 0.34; // 0.78-1.12 m/s, near clip natural 1.164
    setPath(dummy, goal);
    dummy.state = dummy.mode;
  }
  function pickTarget(forceRoom) {
    if (forceRoom && ROOM_RECTS[forceRoom]) {
      var rect = ROOM_RECTS[forceRoom];
      dummy.targetRoom = forceRoom;
      var inset = Math.min(0.6, (rect[2] - rect[0]) / 3, (rect[3] - rect[1]) / 3);
      startTrip(performance.now(), {
        x: rect[0] + inset + Math.random() * Math.max(0.1, rect[2] - rect[0] - inset * 2),
        z: rect[1] + inset + Math.random() * Math.max(0.1, rect[3] - rect[1] - inset * 2) });
    }
  }
  function updateDummy(dt, now) {
    if (dummy.mode === "idle") {
      dummy.speedGoal = 0;
      if (now >= dummy.modeUntil) startTrip(now, pickDestination());
    } else if (dummy.mode === "turn") {
      dummy.speedGoal = 0;
      var wantT = Math.atan2(dummy.goal.z - dummy.z, dummy.goal.x - dummy.x);
      var dd = angDiff(wantT, dummy.dir);
      var step = Math.max(-1.15 * dt, Math.min(1.15 * dt, dd));
      dummy.dir += step;
      if (Math.abs(dd) < 0.04 && dummy.speedCur < 0.05) dummy.mode = "walk";
    } else if (dummy.mode === "walk" && dummy.goal) {
      var gx = dummy.goal.x - dummy.x, gz = dummy.goal.z - dummy.z;
      var distGoal = Math.hypot(gx, gz);
      // steer toward the destination with a speed-dependent turn
      // limit: slower = can turn tighter, like a real walker
      var want = Math.atan2(gz, gx);
      var maxTurn = (1.05 - 0.5 * Math.min(1, dummy.speedCur / WALK_NATURAL)) * dt;
      dummy.dir += Math.max(-maxTurn, Math.min(maxTurn, angDiff(want, dummy.dir)));
      // obstacle steering: bend tangentially around circles ahead
      var obs = obstacles(dummy);
      for (var i = 0; i < obs.length; i++) {
        var ox = dummy.x - obs[i].x, oz = dummy.z - obs[i].z;
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.3;
        if (od > 0.01 && od < orr &&
            Math.cos(Math.atan2(-oz, -ox) - dummy.dir) > 0.15) {
          var away = Math.atan2(oz, ox);
          // tangent side that leads toward the goal (the old side
          // choice could steer straight into big furniture and trap)
          var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
          var tangent = Math.abs(angDiff(t1, want)) <
            Math.abs(angDiff(t2, want)) ? t1 : t2;
          dummy.dir += angDiff(tangent, dummy.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      // pace: cruise, easing down so he stops AT the destination
      var stopDist = dummy.speedCur * dummy.speedCur / (2 * 0.75) + 0.12;
      dummy.speedGoal = distGoal < stopDist
        ? Math.max(dummy.path.length ? 0.38 : 0,
            dummy.cruise * distGoal / stopDist)
        : dummy.cruise;
      if (distGoal < (dummy.path.length ? 0.38 : 0.45)) {
        if (!advanceWaypoint(dummy)) {
          dummy.goal = null; dummy.targetRoom = null;
          dummy.mode = "idle"; dummy.speedGoal = 0;
          dummy.modeUntil = now + 2500 + Math.pow(Math.random(), 1.4) * 9000;
        }
      }
    }
    dummy.state = dummy.mode;
    // acceleration limits (gentle start, firmer stop), dt-based
    var accel = dummy.speedGoal > dummy.speedCur ? 0.55 : 0.85;
    dummy.speedCur += Math.max(-accel * dt,
      Math.min(accel * dt, dummy.speedGoal - dummy.speedCur));
    if (dummy.speedCur < 0.001 && dummy.speedGoal === 0) dummy.speedCur = 0;
    if (dummy.mode === "walk" && dummy.speedCur > 0.001) {
      dummy.x += Math.cos(dummy.dir) * dummy.speedCur * dt;
      dummy.z += Math.sin(dummy.dir) * dummy.speedCur * dt;
      // hard collision: walls (explicit walkable rect) + circles
      collideWalls(dummy);
      var obs2 = obstacles(dummy);
      for (var j = 0; j < obs2.length; j++) {
        var px = dummy.x - obs2[j].x, pz = dummy.z - obs2[j].z;
        var pd = Math.hypot(px, pz);
        if (pd > 0.0001 && pd < obs2[j].r) {
          dummy.x = obs2[j].x + px / pd * obs2[j].r;
          dummy.z = obs2[j].z + pz / pd * obs2[j].r;
        }
      }
    }
    dummy.node = roomAt(dummy.x, dummy.z) || dummy.node;
    // facing == travel direction (plan x is mirrored into world)
    dummy.heading = Math.atan2(-Math.cos(dummy.dir), Math.sin(dummy.dir));
    dummyRoot.rotation.y = dummy.heading;
    dummyPlanToWorld();
    // animation: playback speed locked to ground speed through the
    // clip's measured natural speed, so stance feet do not slide.
    // No minimum clamp: as he eases to a stop the legs ease too,
    // then weight crossfades to the standing pose.
    var wantBlend = (dummy.mode !== "fight" && dummy.speedCur > 0.04) ? 1 : 0;
    dummy.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - dummy.blend));
    if (dummy.mode === "fight") {
      // fight controller sets clip weights
    } else if (constReady && constWalk) {
      if (!constWalk.isPlaying) constWalk.play(true);
      constWalk.speedRatio = dummy.speedCur / WALK_NATURAL;
      if (constIdle) {
        constWalk.setWeightForAllAnimatables(dummy.blend);
        constIdle.setWeightForAllAnimatables(1 - dummy.blend);
      } else if (dummy.blend <= 0 && constWalk.isPlaying) {
        constWalk.goToFrame(constWalk.from); constWalk.pause();
      }
      if (constNode) constNode.rotation.y = 0;
    } else {
      dummy.phase += dt * dummy.speedCur / WALK_NATURAL * Math.PI * 2 / 2.333;
      var sw = Math.sin(dummy.phase) * 0.55 * dummy.blend;
      legL.rotation.x = sw; legR.rotation.x = -sw;
      armL.rotation.x = -sw * 0.7; armR.rotation.x = sw * 0.7;
      dummyBody.position.y = Math.abs(Math.cos(dummy.phase)) * 0.035 * dummy.blend;
      dummyBody.rotation.y = 0;
      dummyBody.rotation.x = 0.03 * dummy.blend;
    }
  }
  dummy.modeUntil = performance.now() + 1800;
  dummyPlanToWorld();

  /* Second person (v4.86): Quaternius "Casual Character"
     (Ultimate Modular Men pack, CC0, hv-quaternius-b64.js).
     Same behaviour shape as Constantine (stand -> choose a
     destination -> turn -> walk at a steady pace -> arrive and
     stand), own destinations and timing, and the two avoid
     each other through obstacles(). The Walk clip is in-place
     (no root motion, measured from the GLB: Body translation
     only sways +-2cm), 1.333s cycle, foot travel 0.88m per
     stance half-cycle -> natural speed ~1.3m/s. Model faces
     +Z (eyes/toes on the -Y side of the mesh, mapped to +Z by
     the armature rotation), height 1.856m at scale 1; placed
     at 1.76m so the two read as different people. */
  var Q_WALK_NATURAL = 1.3;
  var person2Root = new TransformNode("person2", scene);
  var person2 = {
    x: 7.5, z: 5.9, dir: Math.random() * Math.PI * 2,
    mode: "idle", modeUntil: performance.now() + 3500, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.9, blend: 0
  };
  var qNode = null, qWalk = null, qIdle = null, qFight = {};
  var qReady = false, qError = null;
  function person2PlanToWorld() {
    person2Root.position.set(OX - person2.x, 0, person2.z - OZ);
    person2Root.rotation.y = Math.atan2(-Math.cos(person2.dir), Math.sin(person2.dir));
  }
  function loadQuaternius() {
    var getB64 = window.HV_QUATERNIUS_B64 ? Promise.resolve(window.HV_QUATERNIUS_B64)
      : fetch("hv-quaternius-b64.js?v=488").then(function (r) {
          if (!r.ok) throw new Error("quaternius " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_QUATERNIUS_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("quaternius payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      qNode = new TransformNode("quaternius", scene);
      qNode.parent = person2Root;
      var scale = 1.76 / 1.856; // model height 1.856m -> 1.76m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = qNode;
        m.isPickable = false;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = qNode; });
      qNode.scaling.set(scale, scale, scale);
      qNode.rotation.y = 0; // faces +Z, same convention as Constantine
      res.animationGroups.forEach(function (g) {
        if (/\|Walk$/.test(g.name)) qWalk = g;
        if (/\|Idle$/.test(g.name)) qIdle = g;
        var fm = g.name.match(/\|(Punch_Left|Punch_Right|Kick_Right|HitRecieve|HitRecieve_2)$/);
        if (fm) qFight[fm[1]] = g;
      });
      if (qWalk) { qWalk.start(true, 1.0); qWalk.setWeightForAllAnimatables(0); }
      if (qIdle) { qIdle.start(true, 1.0); qIdle.setWeightForAllAnimatables(1); }
      Object.keys(qFight).forEach(function (k) {
        qFight[k].start(true, 1.0); qFight[k].setWeightForAllAnimatables(0);
      });
      qReady = true;
      refreshReflectionLists();
    }).catch(function (e) { qError = String(e && e.message || e); });
  }
  loadQuaternius();
  function pickDestination2() { return pickDest(person2); }
  function startTrip2(goal) {
    person2.cruise = 0.72 + Math.random() * 0.32;
    setPath(person2, goal);
  }
  function updatePerson2(dt, now) {
    var p = person2;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil) startTrip2(pickDestination2());
    } else if (p.mode === "turn") {
      p.speedGoal = 0;
      var wantT = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
      var dd = angDiff(wantT, p.dir);
      p.dir += Math.max(-1.15 * dt, Math.min(1.15 * dt, dd));
      if (Math.abs(dd) < 0.04 && p.speedCur < 0.05) p.mode = "walk";
    } else if (p.mode === "walk" && p.goal) {
      var gx = p.goal.x - p.x, gz = p.goal.z - p.z;
      var distGoal = Math.hypot(gx, gz);
      var want = Math.atan2(gz, gx);
      var maxTurn = (1.05 - 0.5 * Math.min(1, p.speedCur / Q_WALK_NATURAL)) * dt;
      p.dir += Math.max(-maxTurn, Math.min(maxTurn, angDiff(want, p.dir)));
      var obs = obstacles(p);
      for (var i = 0; i < obs.length; i++) {
        var ox = p.x - obs[i].x, oz = p.z - obs[i].z;
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.3;
        if (od > 0.01 && od < orr &&
            Math.cos(Math.atan2(-oz, -ox) - p.dir) > 0.15) {
          var away = Math.atan2(oz, ox);
          // tangent side that leads toward the goal (the old side
          // choice could steer straight into big furniture and trap)
          var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
          var tangent = Math.abs(angDiff(t1, want)) <
            Math.abs(angDiff(t2, want)) ? t1 : t2;
          p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      if (distGoal < (p.path.length ? 0.38 : 0.45)) {
        if (!advanceWaypoint(p)) {
          p.goal = null; p.mode = "idle"; p.speedGoal = 0;
          p.modeUntil = now + 2500 + Math.pow(Math.random(), 1.4) * 9000;
        }
      }
    }
    var accel = p.speedGoal > p.speedCur ? 0.55 : 0.85;
    p.speedCur += Math.max(-accel * dt, Math.min(accel * dt, p.speedGoal - p.speedCur));
    if (p.speedCur < 0.001 && p.speedGoal === 0) p.speedCur = 0;
    if (p.mode === "walk" && p.speedCur > 0.001) {
      p.x += Math.cos(p.dir) * p.speedCur * dt;
      p.z += Math.sin(p.dir) * p.speedCur * dt;
      collideWalls(p);
      var obs2 = obstacles(p);
      for (var j = 0; j < obs2.length; j++) {
        var px = p.x - obs2[j].x, pz = p.z - obs2[j].z;
        var pd = Math.hypot(px, pz);
        if (pd > 0.0001 && pd < obs2[j].r) {
          p.x = obs2[j].x + px / pd * obs2[j].r;
          p.z = obs2[j].z + pz / pd * obs2[j].r;
        }
      }
    }
    person2PlanToWorld();
    if (p.mode === "fight") return; // fight controller sets anim weights
    var wantBlend = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - p.blend));
    if (qReady && qWalk) {
      if (!qWalk.isPlaying) qWalk.play(true);
      qWalk.speedRatio = Math.max(0.05, p.speedCur / Q_WALK_NATURAL);
      qWalk.setWeightForAllAnimatables(p.blend);
      if (qIdle) {
        if (!qIdle.isPlaying) qIdle.play(true);
        qIdle.setWeightForAllAnimatables(1 - p.blend);
      }
    }
  }
  person2PlanToWorld();


  /* Third person (v4.91): Constantine v2, the low-poly Tripo model
     Shoma sent (Constantine_v2_1000, hv-constantine2-b64.js). Its
     only clip is "shovel" (digging, 373 frames at 24fps), so he
     mostly stands and digs, then walks to a new spot and digs
     again. Height 1.0 model units -> 1.86m, faces +Z like v1. */
  var person3Root = new TransformNode("person3", scene);
  var person3 = {
    x: 19.0, z: 6.5, dir: Math.random() * Math.PI * 2,
    mode: "idle", modeUntil: performance.now() + 14000, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.72, blend: 0
  };
  var c2Node = null, c2Anim = null, c2Ready = false, c2Error = null;
  var c2Walk = null, c2Fight = {}, c2IdleClip = null; // v4.92 transplanted clips
  function person3PlanToWorld() {
    person3Root.position.set(OX - person3.x, 0, person3.z - OZ);
    person3Root.rotation.y = Math.atan2(-Math.cos(person3.dir), Math.sin(person3.dir));
  }
  function loadConstantine2() {
    var getB64 = window.HV_CONSTANTINE2_B64 ? Promise.resolve(window.HV_CONSTANTINE2_B64)
      : fetch("hv-constantine2-b64.js?v=492").then(function (r) {
          if (!r.ok) throw new Error("constantine2 " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_CONSTANTINE2_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("constantine2 payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      c2Node = new TransformNode("constantine2", scene);
      c2Node.parent = person3Root;
      var scale = 1.86; // model height 1.0 units -> 1.86m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = c2Node;
        m.isPickable = false;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = c2Node; });
      c2Node.scaling.set(scale, scale, scale);
      c2Node.rotation.y = 0; // faces +Z, same convention as v1
      // detrend Hip travel like v1 so steering owns the position
      // (walk/shovel only; fight clips keep their hip motion)
      res.animationGroups.forEach(function (g) {
        if (!/walk|shovel/i.test(g.name)) return;
        g.targetedAnimations.forEach(function (ta) {
          var nm = (ta.target && ta.target.name) || "";
          var prop = ta.animation && ta.animation.targetProperty;
          if (nm !== "Hip" || prop !== "position") return;
          var keys = ta.animation.getKeys();
          if (!keys || keys.length < 2) return;
          var f0 = keys[0].frame, f1 = keys[keys.length - 1].frame;
          var v0 = keys[0].value.clone(), v1 = keys[keys.length - 1].value;
          keys.forEach(function (k) {
            var t = f1 > f0 ? (k.frame - f0) / (f1 - f0) : 0;
            k.value = new Vector3(
              k.value.x - (v1.x - v0.x) * t,
              k.value.y - (v1.y - v0.y) * t,
              k.value.z - (v1.z - v0.z) * t);
          });
        });
      });
      c2Anim = res.animationGroups.filter(function (g) {
        return /shovel/i.test(g.name);
      })[0] || res.animationGroups[0] || null;
      res.animationGroups.forEach(function (g) {
        if (/\|walk$/i.test(g.name)) c2Walk = g;
        var fm = g.name.match(/\|(Punch_Left|Punch_Right|Kick_Right|HitRecieve|HitRecieve_2)$/);
        if (fm) c2Fight[fm[1]] = g;
        if (/\|Idle$/.test(g.name)) c2IdleClip = g;
      });
      if (c2Anim) c2Anim.start(true, 1.0);
      if (c2Walk) { c2Walk.start(true, 1.0); c2Walk.setWeightForAllAnimatables(0); }
      Object.keys(c2Fight).forEach(function (k) {
        c2Fight[k].start(true, 1.0); c2Fight[k].setWeightForAllAnimatables(0);
      });
      if (c2IdleClip) {
        c2IdleClip.start(true, 1.0); c2IdleClip.setWeightForAllAnimatables(0);
      }
      c2Ready = true;
      refreshReflectionLists();
    }).catch(function (e) { c2Error = String(e && e.message || e); });
  }
  loadConstantine2();
  function pickDestination3() { return pickDest(person3); }
  function startTrip3(goal) {
    person3.cruise = 0.78 + Math.random() * 0.3;
    setPath(person3, goal);
  }
  function updatePerson3(dt, now) {
    var p = person3;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil) startTrip3(pickDestination3());
    } else if (p.mode === "turn") {
      p.speedGoal = 0;
      var wantT = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
      var dd = angDiff(wantT, p.dir);
      p.dir += Math.max(-1.15 * dt, Math.min(1.15 * dt, dd));
      if (Math.abs(dd) < 0.04 && p.speedCur < 0.05) p.mode = "walk";
    } else if (p.mode === "walk" && p.goal) {
      var gx = p.goal.x - p.x, gz = p.goal.z - p.z;
      var distGoal = Math.hypot(gx, gz);
      var want = Math.atan2(gz, gx);
      var maxTurn = (1.05 - 0.5 * Math.min(1, p.speedCur)) * dt;
      p.dir += Math.max(-maxTurn, Math.min(maxTurn, angDiff(want, p.dir)));
      var obs = obstacles(p);
      for (var i = 0; i < obs.length; i++) {
        var ox = p.x - obs[i].x, oz = p.z - obs[i].z;
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.3;
        if (od > 0.01 && od < orr &&
            Math.cos(Math.atan2(-oz, -ox) - p.dir) > 0.15) {
          var away = Math.atan2(oz, ox);
          // tangent side that leads toward the goal (the old side
          // choice could steer straight into big furniture and trap)
          var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
          var tangent = Math.abs(angDiff(t1, want)) <
            Math.abs(angDiff(t2, want)) ? t1 : t2;
          p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      if (distGoal < (p.path.length ? 0.38 : 0.45)) {
        if (!advanceWaypoint(p)) {
          p.goal = null; p.mode = "idle"; p.speedGoal = 0;
          p.modeUntil = now + 9000 + Math.random() * 14000; // dig a while
        }
      }
    }
    var accel = p.speedGoal > p.speedCur ? 0.55 : 0.85;
    p.speedCur += Math.max(-accel * dt, Math.min(accel * dt, p.speedGoal - p.speedCur));
    if (p.speedCur < 0.001 && p.speedGoal === 0) p.speedCur = 0;
    if (p.mode === "walk" && p.speedCur > 0.001) {
      p.x += Math.cos(p.dir) * p.speedCur * dt;
      p.z += Math.sin(p.dir) * p.speedCur * dt;
      collideWalls(p);
      var obs2 = obstacles(p);
      for (var j = 0; j < obs2.length; j++) {
        var px = p.x - obs2[j].x, pz = p.z - obs2[j].z;
        var pd = Math.hypot(px, pz);
        if (pd > 0.0001 && pd < obs2[j].r) {
          p.x = obs2[j].x + px / pd * obs2[j].r;
          p.z = obs2[j].z + pz / pd * obs2[j].r;
        }
      }
    }
    person3PlanToWorld();
    if (p.mode === "fight") return; // fight controller sets anim weights
    var wantBlend3 = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend3 - p.blend));
    if (c2Ready) {
      // walk clip (transplanted from v1) while moving, shovel while
      // standing around -- he still digs, he just no longer glides
      if (c2Walk) {
        if (!c2Walk.isPlaying) c2Walk.play(true);
        c2Walk.speedRatio = Math.max(0.05, p.speedCur / WALK_NATURAL);
        c2Walk.setWeightForAllAnimatables(p.blend);
      }
      if (c2Anim) {
        if (!c2Anim.isPlaying) c2Anim.play(true);
        c2Anim.setWeightForAllAnimatables(1 - p.blend);
      }
      if (c2IdleClip) c2IdleClip.setWeightForAllAnimatables(0);
      Object.keys(c2Fight).forEach(function (k) {
        c2Fight[k].setWeightForAllAnimatables(0);
      });
    }
  }
  person3PlanToWorld();


  /* Fourth person (v4.93): the human from the old house
     (hv-human.glb, UE-style bones, idle/walk clips of its own).
     Punch/Kick/Hit retargeted from the Quaternius CC0 clips and
     shovel retargeted from Constantine v2, baked into
     hv-human4-b64.js. Height 1.658m model -> placed at 1.70m.
     Behaviour mirrors person2/person3; while standing he
     sometimes digs like person3. */
  var H_WALK_NATURAL = 1.25;
  var person4Root = new TransformNode("person4", scene);
  var person4 = {
    x: 10.2, z: 14.3, dir: Math.random() * Math.PI * 2,
    mode: "idle", modeUntil: performance.now() + 6000, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.85, blend: 0,
    digBlend: 0, digUntil: 0
  };
  var hNode = null, hWalk = null, hIdle = null, hShovel = null, hFight = {};
  var hReady = false, hError = null;
  function person4PlanToWorld() {
    person4Root.position.set(OX - person4.x, 0, person4.z - OZ);
    person4Root.rotation.y = Math.atan2(-Math.cos(person4.dir), Math.sin(person4.dir));
  }
  function loadHuman4() {
    var getB64 = window.HV_HUMAN4_B64 ? Promise.resolve(window.HV_HUMAN4_B64)
      : fetch("hv-human4-b64.js?v=493").then(function (r) {
          if (!r.ok) throw new Error("human4 " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_HUMAN4_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("human4 payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      hNode = new TransformNode("human4", scene);
      hNode.parent = person4Root;
      var scale = 1.70 / 1.658; // model height 1.658m -> 1.70m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = hNode;
        m.isPickable = false; m.receiveShadows = true;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = hNode; });
      hNode.scaling.set(scale, scale, scale);
      hNode.rotation.y = 0; // faces +Z like the others
      res.animationGroups.forEach(function (g) {
        if (/\|walk$/i.test(g.name)) hWalk = g;
        if (/\|Idle$/.test(g.name)) hIdle = g;
        if (/\|shovel$/i.test(g.name)) hShovel = g;
        var fm = g.name.match(/\|(Punch_Left|Punch_Right|Kick_Right|HitRecieve|HitRecieve_2)$/);
        if (fm) hFight[fm[1]] = g;
      });
      [hWalk, hIdle, hShovel].forEach(function (g) {
        if (g) { g.start(true, 1.0); g.setWeightForAllAnimatables(0); }
      });
      if (hIdle) hIdle.setWeightForAllAnimatables(1);
      Object.keys(hFight).forEach(function (k) {
        hFight[k].start(true, 1.0); hFight[k].setWeightForAllAnimatables(0);
      });
      hReady = true;
      refreshReflectionLists();
    }).catch(function (e) { hError = String(e && e.message || e); });
  }
  loadHuman4();
  function pickDestination4() { return pickDest(person4); }
  function startTrip4(goal) {
    person4.cruise = 0.74 + Math.random() * 0.32;
    setPath(person4, goal);
  }
  function updatePerson4(dt, now) {
    var p = person4;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil) startTrip4(pickDestination4());
    } else if (p.mode === "turn") {
      p.speedGoal = 0;
      var wantT = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
      var dd = angDiff(wantT, p.dir);
      p.dir += Math.max(-1.15 * dt, Math.min(1.15 * dt, dd));
      if (Math.abs(dd) < 0.04 && p.speedCur < 0.05) p.mode = "walk";
    } else if (p.mode === "walk" && p.goal) {
      var gx = p.goal.x - p.x, gz = p.goal.z - p.z;
      var distGoal = Math.hypot(gx, gz);
      var want = Math.atan2(gz, gx);
      var maxTurn = (1.05 - 0.5 * Math.min(1, p.speedCur / H_WALK_NATURAL)) * dt;
      p.dir += Math.max(-maxTurn, Math.min(maxTurn, angDiff(want, p.dir)));
      var obs = obstacles(p);
      for (var i = 0; i < obs.length; i++) {
        var ox = p.x - obs[i].x, oz = p.z - obs[i].z;
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.3;
        if (od > 0.01 && od < orr &&
            Math.cos(Math.atan2(-oz, -ox) - p.dir) > 0.15) {
          var away = Math.atan2(oz, ox);
          // tangent side that leads toward the goal (the old side
          // choice could steer straight into big furniture and trap)
          var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
          var tangent = Math.abs(angDiff(t1, want)) <
            Math.abs(angDiff(t2, want)) ? t1 : t2;
          p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      if (distGoal < (p.path.length ? 0.38 : 0.45)) {
        if (!advanceWaypoint(p)) {
        p.goal = null; p.mode = "idle"; p.speedGoal = 0;
        p.modeUntil = now + 4000 + Math.pow(Math.random(), 1.3) * 11000;
        // sometimes dig while standing (shovel transplanted from c2)
        p.digUntil = Math.random() < 0.45 ? now + 6000 + Math.random() * 9000 : 0;
        if (p.digUntil > p.modeUntil) p.modeUntil = p.digUntil + 800;
      }
        }
    }
    var accel = p.speedGoal > p.speedCur ? 0.55 : 0.85;
    p.speedCur += Math.max(-accel * dt, Math.min(accel * dt, p.speedGoal - p.speedCur));
    if (p.speedCur < 0.001 && p.speedGoal === 0) p.speedCur = 0;
    if (p.mode === "walk" && p.speedCur > 0.001) {
      p.x += Math.cos(p.dir) * p.speedCur * dt;
      p.z += Math.sin(p.dir) * p.speedCur * dt;
      collideWalls(p);
      var obs2 = obstacles(p);
      for (var j = 0; j < obs2.length; j++) {
        var px = p.x - obs2[j].x, pz = p.z - obs2[j].z;
        var pd = Math.hypot(px, pz);
        if (pd > 0.0001 && pd < obs2[j].r) {
          p.x = obs2[j].x + px / pd * obs2[j].r;
          p.z = obs2[j].z + pz / pd * obs2[j].r;
        }
      }
    }
    person4PlanToWorld();
    if (p.mode === "fight") return; // fight controller sets anim weights
    var wantBlend = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - p.blend));
    var wantDig = (p.mode === "idle" && now < p.digUntil) ? 1 : 0;
    p.digBlend += Math.max(-dt / 0.6, Math.min(dt / 0.6, wantDig - p.digBlend));
    if (hReady) {
      if (hWalk) {
        if (!hWalk.isPlaying) hWalk.play(true);
        hWalk.speedRatio = Math.max(0.05, p.speedCur / H_WALK_NATURAL);
        hWalk.setWeightForAllAnimatables(p.blend);
      }
      if (hShovel) {
        if (!hShovel.isPlaying) hShovel.play(true);
        hShovel.setWeightForAllAnimatables((1 - p.blend) * p.digBlend);
      }
      if (hIdle) {
        if (!hIdle.isPlaying) hIdle.play(true);
        hIdle.setWeightForAllAnimatables((1 - p.blend) * (1 - p.digBlend));
      }
      Object.keys(hFight).forEach(function (k) {
        hFight[k].setWeightForAllAnimatables(0);
      });
    }
  }
  person4PlanToWorld();


  /* Fifth person (v4.97): Shoma's finished Miles-method head
     (photo texture) on the Tripo clay body, balance A (head x0.85,
     ~5.3 heads tall), placed as-is at his instruction. No bones:
     walk = bob + sway synced to ground speed, dig = forward bend,
     fight = controller lunge/bob. Payload hv-person5-b64.js. */
  var person5Root = new TransformNode("person5", scene);
  var person5 = {
    x: 8.2, z: 9.2, dir: Math.random() * Math.PI * 2,
    mode: "idle", modeUntil: performance.now() + 3000, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.85, blend: 0,
    digBlend: 0, digUntil: 0, phase: 0
  };
  var p5Node = null, p5Ready = false, p5Error = null;
  function person5PlanToWorld() {
    person5Root.position.set(OX - person5.x, 0, person5.z - OZ);
    person5Root.rotation.y = Math.atan2(-Math.cos(person5.dir), Math.sin(person5.dir));
  }
  function loadPerson5() {
    var getB64 = window.HV_PERSON5_B64 ? Promise.resolve(window.HV_PERSON5_B64)
      : fetch("hv-person5-b64.js?v=497").then(function (r) {
          if (!r.ok) throw new Error("person5 " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_PERSON5_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("person5 payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      p5Node = new TransformNode("person5model", scene);
      p5Node.parent = person5Root;
      var scale = 1.86 / 0.9778; // model height 0.978 -> 1.86m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = p5Node;
        m.isPickable = false; m.receiveShadows = true;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
        if (m.material) {
          m.material.maxSimultaneousLights = 8;
          if (m.material.name && m.material.name.indexOf("face") >= 0) {
            // photo head: keep it unlit-looking like the blend
            if (m.material.emissiveColor) m.material.emissiveColor.set(1, 1, 1);
            if (m.material.albedoTexture) {
              m.material.emissiveTexture = m.material.albedoTexture;
              m.material.emissiveTexture.updateSamplingMode(1); // nearest
            }
          }
        }
      });
      res.transformNodes.forEach(function (n) { if (!n.parent) n.parent = p5Node; });
      p5Node.scaling.set(scale, scale, scale);
      p5Node.rotation.y = -Math.PI / 2; // model front +X -> +Z like others
      p5Ready = true;
      refreshReflectionLists();
    }).catch(function (e) { p5Error = String(e && e.message || e); });
  }
  loadPerson5();
  function startTrip5(goal) {
    person5.cruise = 0.74 + Math.random() * 0.32;
    setPath(person5, goal);
  }
  function updatePerson5(dt, now) {
    var p = person5;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil) startTrip5(pickDest(p));
    } else if (p.mode === "turn") {
      p.speedGoal = 0;
      var wantT = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
      var dd = angDiff(wantT, p.dir);
      p.dir += Math.max(-1.15 * dt, Math.min(1.15 * dt, dd));
      if (Math.abs(dd) < 0.04 && p.speedCur < 0.05) p.mode = "walk";
    } else if (p.mode === "walk" && p.goal) {
      var gx = p.goal.x - p.x, gz = p.goal.z - p.z;
      var distGoal = Math.hypot(gx, gz);
      var want = Math.atan2(gz, gx);
      var maxTurn = (1.05 - 0.5 * Math.min(1, p.speedCur / 1.1)) * dt;
      p.dir += Math.max(-maxTurn, Math.min(maxTurn, angDiff(want, p.dir)));
      var obs = obstacles(p);
      for (var i = 0; i < obs.length; i++) {
        var ox = p.x - obs[i].x, oz = p.z - obs[i].z;
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.3;
        if (od > 0.01 && od < orr &&
            Math.cos(Math.atan2(-oz, -ox) - p.dir) > 0.15) {
          var away = Math.atan2(oz, ox);
          var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
          var tangent = Math.abs(angDiff(t1, want)) <
            Math.abs(angDiff(t2, want)) ? t1 : t2;
          p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      if (distGoal < (p.path.length ? 0.38 : 0.45)) {
        if (!advanceWaypoint(p)) {
          p.goal = null; p.mode = "idle"; p.speedGoal = 0;
          p.modeUntil = now + 4000 + Math.pow(Math.random(), 1.3) * 11000;
          p.digUntil = Math.random() < 0.45 ? now + 6000 + Math.random() * 9000 : 0;
          if (p.digUntil > p.modeUntil) p.modeUntil = p.digUntil + 800;
        }
      }
    }
    var accel = p.speedGoal > p.speedCur ? 0.55 : 0.85;
    p.speedCur += Math.max(-accel * dt, Math.min(accel * dt, p.speedGoal - p.speedCur));
    if (p.speedCur < 0.001 && p.speedGoal === 0) p.speedCur = 0;
    if (p.mode === "walk" && p.speedCur > 0.001) {
      p.x += Math.cos(p.dir) * p.speedCur * dt;
      p.z += Math.sin(p.dir) * p.speedCur * dt;
      collideWalls(p);
      var obs2 = obstacles(p);
      for (var j = 0; j < obs2.length; j++) {
        var px = p.x - obs2[j].x, pz = p.z - obs2[j].z;
        var pd = Math.hypot(px, pz);
        if (pd > 0.0001 && pd < obs2[j].r) {
          p.x = obs2[j].x + px / pd * obs2[j].r;
          p.z = obs2[j].z + pz / pd * obs2[j].r;
        }
      }
    }
    person5PlanToWorld();
    if (p.mode === "fight") return;
    var wantBlend = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - p.blend));
    var wantDig = (p.mode === "idle" && now < p.digUntil) ? 1 : 0;
    p.digBlend += Math.max(-dt / 0.6, Math.min(dt / 0.6, wantDig - p.digBlend));
    if (p5Node) {
      // stride phase from ground speed so feet do not slide visually
      p.phase += dt * (2.2 + p.speedCur * 4.6) * p.blend;
      var bob = Math.abs(Math.sin(p.phase)) * 0.035 * p.blend;
      var sway = Math.sin(p.phase) * 0.045 * p.blend;
      var digBend = p.digBlend * (0.42 + Math.sin(now * 0.004) * 0.14);
      p5Node.position.y = bob;
      p5Node.rotation.x = digBend + p.blend * 0.05;
      p5Node.rotation.z = sway;
    }
  }
  person5PlanToWorld();

  /* Fight (v4.88, generalised v4.92): any two of the three people
     who come within 4.6m of each other (cooldown passed) square up,
     walk to punching range (~0.9m apart) and trade blows, then
     break off. All three now use real clips: person2 from its own
     pack, both Constantines from the same Punch/Kick/Hit clips
     retargeted onto their skeleton (the old procedural arm-bone
     hack for Constantine is gone). Periodically one person is sent
     toward another so approaches actually happen (they otherwise
     avoid each other forever -- the v4.88/v4.90 bug reports). */
  var FIGHTERS = [
    { key: "constantine", p: dummy, root: dummyRoot, sync: dummyPlanToWorld,
      ready: function () { return constReady; },
      clips: function () { return constFight; },
      idle: function () { return constIdleClip; },
      walk: function () { return constWalk; }, walkNatural: WALK_NATURAL,
      baseOff: function () { if (constIdle) constIdle.setWeightForAllAnimatables(0); },
      trip: function (goal) { startTrip(performance.now(), goal); } },
    { key: "quaternius", p: person2, root: person2Root, sync: person2PlanToWorld,
      ready: function () { return qReady; },
      clips: function () { return qFight; },
      idle: function () { return qIdle; },
      walk: function () { return qWalk; }, walkNatural: Q_WALK_NATURAL,
      baseOff: function () {},
      trip: function (goal) { startTrip2(goal); } },
    { key: "constantine2", p: person3, root: person3Root, sync: person3PlanToWorld,
      ready: function () { return c2Ready; },
      clips: function () { return c2Fight; },
      idle: function () { return c2IdleClip; },
      walk: function () { return c2Walk; }, walkNatural: WALK_NATURAL,
      baseOff: function () { if (c2Anim) c2Anim.setWeightForAllAnimatables(0); },
      trip: function (goal) { startTrip3(goal); } },
    { key: "human4", p: person4, root: person4Root, sync: person4PlanToWorld,
      ready: function () { return hReady; },
      clips: function () { return hFight; },
      idle: function () { return hIdle; },
      walk: function () { return hWalk; }, walkNatural: H_WALK_NATURAL,
      baseOff: function () { if (hShovel) hShovel.setWeightForAllAnimatables(0); },
      trip: function (goal) { startTrip4(goal); } },
    { key: "person5", p: person5, root: person5Root, sync: person5PlanToWorld,
      ready: function () { return p5Ready; },
      clips: function () { return {}; },
      idle: function () { return null; },
      walk: function () { return null; }, walkNatural: 1.1,
      baseOff: function () {},
      trip: function (goal) { startTrip5(goal); } }
  ];
  var fight = { phase: "none", t: 0, dur: 0, cooldownUntil: performance.now() + 2500,
    seekAt: performance.now() + 20000, seekIdx: 0, a: null, b: null,
    midX: 0, midZ: 0, axis: 0, cirDir: 1, strikeT: 9, nextStrike: 0,
    attacker: 0, clip: null, hitClip: null, hitDone: true, hitT: 9,
    strikes: 0, bob: 0, pw: 0 };
  function fighterDist(fa, fb) {
    return Math.hypot(fa.p.x - fb.p.x, fa.p.z - fb.p.z);
  }
  function fightDist() {
    return fight.a && fight.b ? fighterDist(fight.a, fight.b)
      : Math.hypot(dummy.x - person2.x, dummy.z - person2.z);
  }
  function faceToward(p, tx, tz, dt, rate) {
    var want = Math.atan2(tz - p.z, tx - p.x);
    p.dir += Math.max(-rate * dt, Math.min(rate * dt, angDiff(want, p.dir)));
  }
  function moveToward(p, tx, tz, dt, speed) {
    var dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    if (d < 0.02) return d;
    var step = Math.min(d, speed * dt);
    p.x += dx / d * step; p.z += dz / d * step;
    collideWalls(p);
    return d - step;
  }
  function fighterClipWeight(f, name, w) {
    var clips = f.clips();
    Object.keys(clips).forEach(function (k) {
      clips[k].setWeightForAllAnimatables(k === name ? w : 0);
    });
    var idle = f.idle();
    if (idle) idle.setWeightForAllAnimatables(1 - w);
    var walk = f.walk();
    if (walk) walk.setWeightForAllAnimatables(0);
    f.baseOff();
  }
  function fighterRestart(f, name) {
    var g = f.clips()[name];
    // stop+start: play() on an already-looping group is a no-op
    // (the v4.75 frozen-walk lesson), so restart properly
    if (g) { g.stop(); g.start(true, 1.0, g.from, g.to); }
    return g;
  }
  function startFight(now, fa, fb) {
    fight.a = fa; fight.b = fb;
    fight.phase = "approach"; fight.t = 0; fight.strikes = 0;
    fight.clip = null; fight.hitClip = null;
    fight.midX = (fa.p.x + fb.p.x) / 2; fight.midZ = (fa.p.z + fb.p.z) / 2;
    fight.axis = Math.atan2(fa.p.z - fb.p.z, fa.p.x - fb.p.x);
    fight.cirDir = Math.random() < 0.5 ? -1 : 1;
    [fa, fb].forEach(function (f) {
      f.p.mode = "fight"; f.p.goal = null; f.p.speedGoal = 0;
    });
    dummy.state = dummy.mode;
  }
  function endFight(now) {
    var fa = fight.a, fb = fight.b;
    fight.phase = "none"; fight.a = null; fight.b = null;
    fight.cooldownUntil = now + 14000 + Math.random() * 12000;
    fight.seekAt = now + 30000;
    dummy.y = 0;
    [fa, fb].forEach(function (f) {
      if (!f) return;
      var clips = f.clips();
      Object.keys(clips).forEach(function (k) {
        clips[k].setWeightForAllAnimatables(0);
      });
      var idle = f.idle();
      if (idle && f.key !== "quaternius") idle.setWeightForAllAnimatables(0);
      f.root.position.y = 0;
    });
    // break off in opposite directions
    var away = Math.atan2(fa.p.z - fb.p.z, fa.p.x - fb.p.x);
    fa.trip({ x: Math.max(2.6, Math.min(21.4, fa.p.x + Math.cos(away) * 4)),
              z: Math.max(2.6, Math.min(14.4, fa.p.z + Math.sin(away) * 4)) });
    fb.trip({ x: Math.max(2.6, Math.min(21.4, fb.p.x - Math.cos(away) * 4)),
              z: Math.max(2.6, Math.min(14.4, fb.p.z - Math.sin(away) * 4)) });
  }
  function updateFight(dt, now) {
    if (fight.phase === "none") {
      var pairs = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
      var best = null, bestD = 4.6;
      pairs.forEach(function (pr) {
        var fa = FIGHTERS[pr[0]], fb = FIGHTERS[pr[1]];
        if (!fa.ready() || !fb.ready()) return;
        if (fa.p.mode === "fight" || fb.p.mode === "fight") return;
        var d = fighterDist(fa, fb);
        if (d < bestD && losClear(fa.p, fb.p)) { bestD = d; best = [fa, fb]; } // no fighting through walls
      });
      if (best && now >= fight.cooldownUntil) startFight(now, best[0], best[1]);
      else if (now >= fight.seekAt) {
        fight.seekAt = now + 26000;
        var pr2 = pairs[fight.seekIdx++ % pairs.length];
        var seeker = FIGHTERS[pr2[1]], target = FIGHTERS[pr2[0]];
        if (seeker.ready() && target.ready() && seeker.p.mode !== "fight")
          seeker.trip({ x: Math.max(2.6, Math.min(21.4, target.p.x + 2.2)),
                        z: Math.max(2.6, Math.min(14.4, target.p.z + 1.2)) });
      }
      return;
    }
    var A = fight.a, B = fight.b;
    fight.t += dt; fight.strikeT += dt; fight.hitT += dt;
    if (fight.phase === "brawl") fight.axis += fight.cirDir * 0.22 * dt;
    var ax = Math.cos(fight.axis), az = Math.sin(fight.axis);
    var spotA = { x: fight.midX + ax * 0.46, z: fight.midZ + az * 0.46 };
    var spotB = { x: fight.midX - ax * 0.46, z: fight.midZ - az * 0.46 };
    faceToward(A.p, B.p.x, B.p.z, dt, 3.2);
    faceToward(B.p, A.p.x, A.p.z, dt, 3.2);
    dummy.heading = Math.atan2(-Math.cos(dummy.dir), Math.sin(dummy.dir));
    dummyRoot.rotation.y = dummy.heading;
    var lungeA = 0, lungeB = 0;
    if (fight.phase === "approach") {
      var ra = moveToward(A.p, spotA.x, spotA.z, dt, 0.9);
      var rb = moveToward(B.p, spotB.x, spotB.z, dt, 0.9);
      [[A, ra], [B, rb]].forEach(function (pair) {
        var f = pair[0];
        f.p.speedCur = pair[1] > 0.05 ? 0.9 : 0;
        f.p.blend = Math.min(1, f.p.blend + dt / 0.3);
        var walk = f.walk(), idle = f.idle();
        if (walk) {
          walk.setWeightForAllAnimatables(f.p.blend);
          walk.speedRatio = Math.max(0.05, f.p.speedCur / f.walkNatural);
        }
        if (idle) idle.setWeightForAllAnimatables(1 - f.p.blend);
        var clips = f.clips();
        Object.keys(clips).forEach(function (k) {
          clips[k].setWeightForAllAnimatables(0);
        });
        f.baseOff();
      });
      if ((ra < 0.07 && rb < 0.07) || fight.t > 5) {
        fight.phase = "brawl"; fight.t = 0;
        fight.dur = 7 + Math.random() * 4;
        fight.nextStrike = 0.35; fight.attacker = Math.random() < 0.5 ? 0 : 1;
        A.p.speedCur = 0; B.p.speedCur = 0;
      }
    } else if (fight.phase === "brawl") {
      A.p.blend = Math.max(0, A.p.blend - dt / 0.3);
      B.p.blend = Math.max(0, B.p.blend - dt / 0.3);
      moveToward(A.p, spotA.x, spotA.z, dt, 0.55);
      moveToward(B.p, spotB.x, spotB.z, dt, 0.55);
      fight.bob += dt * 7;
      var atk = fight.attacker === 0 ? A : B;
      var def = fight.attacker === 0 ? B : A;
      if (fight.t >= fight.nextStrike) {
        if (fight.strikes > 0 && Math.random() < 0.72)
          fight.attacker = 1 - fight.attacker;
        atk = fight.attacker === 0 ? A : B;
        def = fight.attacker === 0 ? B : A;
        fight.strikeT = 0; fight.hitDone = false; fight.strikes++;
        fight.nextStrike = fight.t + 0.8 + Math.random() * 0.45;
        fight.clip = (fight.strikes % 4 === 0) ? "Kick_Right"
          : (Math.random() < 0.5 ? "Punch_Left" : "Punch_Right");
        fighterRestart(atk, fight.clip);
      }
      if (!fight.hitDone && fight.strikeT > 0.3) {
        fight.hitDone = true; fight.hitT = 0;
        var dirx = fight.attacker === 0 ? -ax : ax;
        var dirz = fight.attacker === 0 ? -az : az;
        fight.midX = Math.max(1.4, Math.min(22.6, fight.midX + dirx * 0.13));
        fight.midZ = Math.max(1.4, Math.min(12.1, fight.midZ + dirz * 0.13));
        fight.hitClip = Math.random() < 0.5 ? "HitRecieve" : "HitRecieve_2";
        fighterRestart(def, fight.hitClip);
      }
      var pwA = 0, pwD = 0;
      if (fight.strikeT < 0.75)
        pwA = Math.sin(Math.PI * Math.min(1, fight.strikeT / 0.75));
      if (fight.hitT < 0.55)
        pwD = Math.sin(Math.PI * Math.min(1, fight.hitT / 0.55));
      fight.pw = pwA;
      fighterClipWeight(atk, pwA > 0.01 ? fight.clip : null, pwA);
      fighterClipWeight(def, pwD > 0.01 ? fight.hitClip : null, pwD);
      var lungeAtk = fight.strikeT < 0.6
        ? Math.sin(Math.PI * fight.strikeT / 0.6) * 0.18 : 0;
      var lungeDef = fight.hitT < 0.5
        ? -Math.sin(Math.PI * fight.hitT / 0.5) * 0.12 : 0;
      if (fight.attacker === 0) { lungeA = lungeAtk; lungeB = lungeDef; }
      else { lungeB = lungeAtk; lungeA = lungeDef; }
      if (fight.t >= fight.dur) { endFight(now); return; }
    }
    A.sync(); B.sync();
    if (lungeA) {
      A.root.position.x += -Math.cos(A.p.dir) * lungeA;
      A.root.position.z += Math.sin(A.p.dir) * lungeA;
    }
    if (lungeB) {
      B.root.position.x += -Math.cos(B.p.dir) * lungeB;
      B.root.position.z += Math.sin(B.p.dir) * lungeB;
    }
    A.root.position.y = Math.abs(Math.sin(fight.bob)) * 0.03;
    B.root.position.y = Math.abs(Math.cos(fight.bob)) * 0.03;
    if (A.p === dummy) dummy.y = A.root.position.y;
    if (B.p === dummy) dummy.y = B.root.position.y;
  }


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
    mirror: [1.25, 0.16, 2.0], stairs: [0.95, 3.9, 3.0],
    table: [1.4, 0.9, 0.75], chair: [0.5, 0.5, 0.9], bed: [1.1, 2.1, 0.55],
    shelf: [1.0, 0.35, 1.8], sofa: [1.9, 0.9, 0.85] };
  var editWallMat = MAT.ext.clone("editWallMat");
  editWallMat.diffuseTexture = MAT.ext.diffuseTexture.clone();
  editWallMat.diffuseTexture.uScale = 1; // UVs carry metres (setBrickUV)
  editWallMat.diffuseTexture.vScale = 1;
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
    addCaster(m); return m;
  }
  function buildEditObject(type) {
    var root = new TransformNode("edit-" + type, scene);
    if (type === "wall") {
      setBrickUV(ebox(root, 2.0, 2.4, 0.12, 0, 1.2, 0, EMAT.wall),
        "x", 0, 2.0, 0, 2.4);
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
      setBrickUV(ebox(root, 1.2, 0.85, 0.08, 0, 0.425, 0, EMAT.wall),
        "x", 0, 1.2, 0, 0.85); // wall below sill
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
      // real stair: 15 risers x 0.20m = 3.0m floor height,
      // tread 0.26m, total run 3.9m (was 10 x 0.27m, far too steep)
      for (var i = 0; i < 15; i++) {
        var sh = 0.20 * (i + 1);
        ebox(root, 0.9, sh, 0.26, 0, sh / 2, 1.82 - 0.26 * i, MAT.stair);
      }
      ebox(root, 0.05, 0.05, 4.4, -0.5, 2.35, 0, EMAT.dark, 0).rotation.x = -0.65; // handrail
      ebox(root, 0.05, 0.05, 4.4, 0.5, 2.35, 0, EMAT.dark, 0).rotation.x = -0.65;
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
    on = false; // v4.94: building edit entry removed (Shoma); code kept for later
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
    if (raw) {
      // v4.95: remap box-room (24x13.5) placements into the main
      // house footprint once, so saved edits are not lost in the move
      try {
        if (!localStorage.getItem("hvBuildEdits495")) {
          var parsed = JSON.parse(raw);
          (parsed.items || []).forEach(function (it) {
            it.x = 2 + it.x / 24 * 11; it.z = 2 + it.z / 13.5 * 13;
          });
          raw = JSON.stringify(parsed);
          localStorage.setItem("hvBuildEdits495", "1");
        }
      } catch (e) {}
      restoreEdit(raw);
    }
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
    camera.target.x = Math.max(-10.5, Math.min(12, camera.target.x));
    camera.target.z = Math.max(-8, Math.min(8, camera.target.z));
    camera.target.y = Math.max(0.15, Math.min(2.6, camera.target.y));
    camera.radius = Math.max(0.9, Math.min(42, camera.radius));
    camera.beta = Math.max(0.18, Math.min(1.25, camera.beta));
    if (!isFinite(camera.alpha)) camera.alpha = 0.8;
    if (!isFinite(camera.beta)) camera.beta = 0.95;
    if (!isFinite(camera.radius)) camera.radius = 37;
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
    // camera plan position; ghosting only from outside every
    // building, and only the near exterior walls of each building
    var camPlanX = OX - cam.x, camPlanZ = cam.z + OZ;
    function insideRect(r) {
      return camPlanX > r[0] && camPlanX < r[2] && camPlanZ > r[1] && camPlanZ < r[3];
    }
    var camInsideAny = Object.keys(BLD_RECTS).some(function (k) {
      return insideRect(BLD_RECTS[k]);
    });
    extWalls.forEach(function (w) {
      var coord = w.axis === "x" ? cam.z : cam.x;
      var beyond = w.dir > 0 ? coord > w.plane : coord < w.plane;
      var visible = floorMode === "both" || floorMode === w.group;
      var ghost = wallMode === "auto" && !camInsideAny &&
        !insideRect(BLD_RECTS[w.bld] || BLD_RECTS.main) && beyond && visible;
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
  var SURVEIL = [ // plan cam pos + look target, one per key space
    { x: 5.6, z: 7.0, tx: 10.5, tz: 10.2 },   // living
    { x: 2.45, z: 5.9, tx: 12.4, tz: 5.9 },   // red corridor
    { x: 21.6, z: 3.45, tx: 17.2, tz: 12.5 }, // atelier
    { x: 12.6, z: 14.6, tx: 9.2, tz: 11.9 }   // kitchen
  ];
  function setFloorMode(mode) { floorMode = mode; applyFloor(); updateWalls(); }
  function setCamMode(mode) {
    camMode = mode;
    if (mode === "doll") {
      setFloorMode("both");
      camera.alpha = 0.8; camera.beta = 0.7; camera.radius = 39;
      camera.target.set(1, 0.9, -0.5);
    } else if (mode === "person") {
      camera.radius = 4.2; camera.beta = 1.05;
    } else if (mode === "surveil") {
      var c = SURVEIL[surveilIdx % SURVEIL.length];
      camera.target.set(OX - c.tx, 0.8, c.tz - OZ);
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
    camera.target.x = 1;
    syncButtons();
  }

  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  var HOME_CAM = { alpha: 0.8, beta: 0.78, radius: 37 };
  window.HVWorld = {
    version: "house-atelier-v495",
    engine: "babylon-9.36.0",
    rooms: Object.keys(ROOM_RECTS),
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
        person2: window.HVWorld.getPerson2(),
        person3: window.HVWorld.getPerson3(),
        person4: window.HVWorld.getPerson4(),
        person5: window.HVWorld.getPerson5(),
        lightLevel: lightLevel,
        fight: { phase: fight.phase, strikes: fight.strikes, pw: +(fight.pw || 0).toFixed(2),
          attacker: fight.attacker, dist: +fightDist().toFixed(2),
          pair: fight.a && fight.b ? [fight.a.key, fight.b.key] : null,
          qClips: Object.keys(qFight),
          constClips: Object.keys(constFight),
          c2Clips: Object.keys(c2Fight),
          hClips: Object.keys(hFight),
          clip: fight.clip, hitClip: fight.hitClip,
          clipFrame: (function () {
            var f = fight.attacker === 0 ? fight.a : fight.b;
            var g = f && fight.clip && f.clips()[fight.clip];
            return g && g.animatables[0]
              ? +g.animatables[0].masterFrame.toFixed(1) : null;
          })(),
          clipWeight: (function () {
            var f = fight.attacker === 0 ? fight.a : fight.b;
            var g = f && fight.clip && f.clips()[fight.clip];
            return g && g.animatables[0]
              ? +g.animatables[0].weight.toFixed(2) : null;
          })() },
        transparentSides: transparentSides.slice(),
        floorAlpha: MAT.floorLiving.alpha,
        physics: physState(), physEvents: physEvents.slice(-12),
        opaqueWallSides: ["N","S","E","W"].filter(function (sd) {
          return transparentSides.indexOf(sd) < 0; }),
        meshCount: scene.meshes.length,
        surroundCount: surroundCount, dioramaCount: dioramaCount, props: propsState,
        scale: { unit: "1m", personHeight: 1.86, site: [26, 18], mainHouse: [11, 13], atelier: [6, 12], wallHeight: WALL_H, interiorWallHeight: 2.55 },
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
        node: dummy.node, room: roomAt(dummy.x, dummy.z), targetRoom: dummy.targetRoom, state: dummy.state,
        mode: dummy.mode, speed: +dummy.speedCur.toFixed(2),
        dirDeg: +deg(dummy.dir).toFixed(1),
        goal: dummy.goal ? { x: +dummy.goal.x.toFixed(2), z: +dummy.goal.z.toFixed(2) } : null,
        blend: +dummy.blend.toFixed(2), rootFixed: constRootFixed,
        walkRatio: constWalk ? +constWalk.speedRatio.toFixed(3) : null,
        person: constReady ? "constantine" : "dummy",
        walkPlaying: !!(constWalk && constWalk.isPlaying),
        walkFrame: constWalk && constWalk.animatables[0]
          ? +constWalk.animatables[0].masterFrame.toFixed(1) : null,
        personError: constError,
        floor: dummy.y > 1.35 ? "2F" : "1F" };
    },
    getPerson2: function () {
      return { x: +person2.x.toFixed(2), z: +person2.z.toFixed(2),
        room: roomAt(person2.x, person2.z), mode: person2.mode, speed: +person2.speedCur.toFixed(2),
        dirDeg: +deg(person2.dir).toFixed(1),
        goal: person2.goal ? { x: +person2.goal.x.toFixed(2), z: +person2.goal.z.toFixed(2) } : null,
        blend: +person2.blend.toFixed(2),
        person: qReady ? "quaternius" : "loading",
        walkPlaying: !!(qWalk && qWalk.isPlaying),
        idlePlaying: !!(qIdle && qIdle.isPlaying),
        fightClip: fight.phase === "brawl" ? fight.clip : null,
        personError: qError };
    },
    getPerson3: function () {
      return { x: +person3.x.toFixed(2), z: +person3.z.toFixed(2),
        room: roomAt(person3.x, person3.z), mode: person3.mode, speed: +person3.speedCur.toFixed(2),
        dirDeg: +deg(person3.dir).toFixed(1),
        goal: person3.goal ? { x: +person3.goal.x.toFixed(2), z: +person3.goal.z.toFixed(2) } : null,
        person: c2Ready ? "constantine2" : "loading",
        anim: c2Anim ? c2Anim.name : null,
        animPlaying: !!(c2Anim && c2Anim.isPlaying),
        animFrame: c2Anim && c2Anim.animatables[0]
          ? +c2Anim.animatables[0].masterFrame.toFixed(1) : null,
        blend: +person3.blend.toFixed(2),
        walkPlaying: !!(c2Walk && c2Walk.isPlaying),
        clips: Object.keys(c2Fight),
        personError: c2Error };
    },
    debugPerson3: function (o) {
      o = o || {};
      if (o.x != null) person3.x = o.x;
      if (o.z != null) person3.z = o.z;
      if (o.dirDeg != null) person3.dir = rad(o.dirDeg);
      person3.speedCur = 0;
      if (o.goalX != null && o.goalZ != null) startTrip3({ x: o.goalX, z: o.goalZ });
      else if (o.idle) { person3.mode = "idle"; person3.goal = null;
        person3.modeUntil = performance.now() + (o.idleMs || 30000); }
      person3PlanToWorld();
      return window.HVWorld.getPerson3();
    },
    getPerson4: function () {
      return { x: +person4.x.toFixed(2), z: +person4.z.toFixed(2),
        room: roomAt(person4.x, person4.z), mode: person4.mode, speed: +person4.speedCur.toFixed(2),
        dirDeg: +deg(person4.dir).toFixed(1),
        goal: person4.goal ? { x: +person4.goal.x.toFixed(2), z: +person4.goal.z.toFixed(2) } : null,
        blend: +person4.blend.toFixed(2), digBlend: +person4.digBlend.toFixed(2),
        person: hReady ? "human4" : "loading",
        walkPlaying: !!(hWalk && hWalk.isPlaying),
        shovelPlaying: !!(hShovel && hShovel.isPlaying),
        clips: Object.keys(hFight),
        personError: hError };
    },
    getPerson5: function () {
      return { x: +person5.x.toFixed(2), z: +person5.z.toFixed(2),
        room: roomAt(person5.x, person5.z), mode: person5.mode,
        speed: +person5.speedCur.toFixed(2), ready: p5Ready, error: p5Error,
        goal: person5.goal ? { x: +person5.goal.x.toFixed(2), z: +person5.goal.z.toFixed(2) } : null };
    },
    debugPerson4: function (o) {
      o = o || {};
      if (o.x != null) person4.x = o.x;
      if (o.z != null) person4.z = o.z;
      if (o.dirDeg != null) person4.dir = rad(o.dirDeg);
      person4.speedCur = 0;
      if (o.goalX != null && o.goalZ != null) startTrip4({ x: o.goalX, z: o.goalZ });
      else if (o.dig) { person4.mode = "idle"; person4.goal = null;
        person4.digUntil = performance.now() + (o.digMs || 20000);
        person4.modeUntil = person4.digUntil + 1000; }
      else if (o.idle) { person4.mode = "idle"; person4.goal = null; person4.digUntil = 0;
        person4.modeUntil = performance.now() + (o.idleMs || 30000); }
      person4PlanToWorld();
      return window.HVWorld.getPerson4();
    },
    setLightLevel: function (v) {
      lightLevel = Math.max(0, Math.min(2, +v || 0));
      try { localStorage.setItem("hvLightLevel", String(lightLevel)); } catch (e) {}
      updateEnvironment();
      return lightLevel;
    },
    physics: {
      items: function () { return physState(); },
      events: function () { return physEvents.slice(); },
      drop: function (name) {
        var it = physItems.filter(function (i) { return i.name === name; })[0];
        if (!it) return null;
        it.y += 1.3; it.vy = 0; it.vx = 0.35; it.vz = 0.2; it.rest = false;
        physLog("debug-drop", name);
        return physState();
      },
      kick: function (name, vx, vz) {
        var it = physItems.filter(function (i) { return i.name === name; })[0];
        if (!it) return null;
        it.vx = vx || 1.6; it.vz = vz || 0.8;
        if (it.kind === "ball") it.vy = 1.6;
        it.rest = false;
        return physState();
      }
    },
    debugPerson2: function (o) {
      o = o || {};
      if (o.x != null) person2.x = o.x;
      if (o.z != null) person2.z = o.z;
      if (o.dirDeg != null) person2.dir = rad(o.dirDeg);
      person2.speedCur = 0;
      if (o.goalX != null && o.goalZ != null) startTrip2({ x: o.goalX, z: o.goalZ });
      else if (o.idle) { person2.mode = "idle"; person2.goal = null;
        person2.modeUntil = performance.now() + (o.idleMs || 30000); }
      person2PlanToWorld();
      return window.HVWorld.getPerson2();
    },
    setDummyTarget: function (room) {
      if (!ROOM_RECTS[room]) throw new Error("unknown room: " + room);
      pickTarget(room); return window.HVWorld.getDummy();
    },
    setDummySpeed: function (v) { dummy.speed = v; return dummy.speed; },
    debugPerson: function (o) {
      o = o || {};
      if (o.x != null) dummy.x = o.x;
      if (o.z != null) dummy.z = o.z;
      if (o.dirDeg != null) dummy.dir = rad(o.dirDeg);
      dummy.speedCur = 0;
      if (o.goalX != null && o.goalZ != null) startTrip(performance.now(), { x: o.goalX, z: o.goalZ });
      else if (o.idle) { dummy.mode = "idle"; dummy.goal = null; dummy.modeUntil = performance.now() + (o.idleMs || 30000); }
      dummyPlanToWorld();
      return window.HVWorld.getDummy();
    },
    debugFight: function (aKey, bKey) {
      fight.cooldownUntil = 0; fight.seekAt = 0;
      if (aKey && bKey) {
        var fa = FIGHTERS.filter(function (f) { return f.key === aKey; })[0];
        var fb = FIGHTERS.filter(function (f) { return f.key === bKey; })[0];
        if (fa && fb && fa.ready() && fb.ready()) {
          fight.phase = "none"; fight.a = null; fight.b = null;
          startFight(performance.now(), fa, fb);
        }
      }
      return window.HVWorld.getState().fight;
    },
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
      camera.target.set(1, 0.7, -0.5);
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
  if (false) { // v4.94: building edit button/panel not created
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

  // light level bar (v4.93): scales every interior lamp
  if (resRow) {
    var lightRow = document.createElement("div");
    lightRow.className = "hv-res-row";
    lightRow.style.cssText = resRow.style.cssText;
    var lightLabel = document.createElement("span");
    lightLabel.textContent = "光";
    lightLabel.style.cssText = "-webkit-touch-callout:none;user-select:none;";
    var lightInput = document.createElement("input");
    lightInput.type = "range"; lightInput.min = "0"; lightInput.max = "200";
    lightInput.step = "5"; lightInput.value = String(Math.round(lightLevel * 100));
    lightInput.setAttribute("aria-label", "照明の強さ");
    lightInput.style.cssText = "flex:1;min-width:0;";
    var lightVal = document.createElement("span");
    lightVal.textContent = lightInput.value + "%";
    lightInput.addEventListener("input", function () {
      lightVal.textContent = lightInput.value + "%";
      window.HVWorld.setLightLevel(+lightInput.value / 100);
    });
    lightRow.appendChild(lightLabel);
    lightRow.appendChild(lightInput);
    lightRow.appendChild(lightVal);
    resRow.parentNode.insertBefore(lightRow, resRow.nextSibling);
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
  var frameNo = 0;
  engine.runRenderLoop(function () {
    var home = document.getElementById("view-home");
    if (document.hidden) return;
    if (home && !home.classList.contains("active")) return;
    var now = performance.now();
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    updateDummy(dt, now);
    updatePerson2(dt, now);
    updatePerson3(dt, now);
    updatePerson4(dt, now);
    updatePerson5(dt, now);
    updateDynFurn(dt);
    updatePhysics(dt, now);
    updateFight(dt, now);
    checkStuck(now);
    if (window.__hvFlame) {
      var fl = 0.85 + Math.sin(now * 0.013) * 0.12 + Math.sin(now * 0.047) * 0.08;
      window.__hvFlame.scaling.set(fl, 1.7 * (2 - fl) * 0.62, fl);
    }
    // GLB materials arrive with the default 4-light cap; raise them
    // to the house cap so corridor/atelier/kitchen lights reach them
    if ((frameNo++ % 240) === 0) scene.materials.forEach(function (m) {
      if (m.maxSimultaneousLights != null && m.maxSimultaneousLights < 8)
        m.maxSimultaneousLights = 8;
    });
    if (camMode === "person") {
      var tx = OX - dummy.x, ty = dummy.y + 1.25, tz = dummy.z - OZ;
      var k = 1 - Math.exp(-dt * 4.5); // frame-rate independent
      camera.target.x += (tx - camera.target.x) * k;
      camera.target.y += (ty - camera.target.y) * k;
      camera.target.z += (tz - camera.target.z) * k;
    }
    updateWalls();
    if ((frameNo % 240) === 0) refreshReflectionLists();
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
