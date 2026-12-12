// Human Voyager world — wide box room (v4.84: person behaviour root fix).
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
  // ambientCG "Bricks094" walls (ambientcg.com/a/Bricks094, CC0).
  // Source tile is ca. 1.8m x 0.9m and repeats seamlessly; embedded
  // here at 1024x512. Diffuse colour stays near-white so the photo
  // carries the colour.
  var FLOOR_TEX = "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";
  var WALL_TEX = "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAIABAADASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAgMEAQUABv/EADwQAAICAQQBAwMDAwMDAwQBBQECAxEABBIhMUETIlEFYXEUMoEjQpFSobEVYsEzctEkQ+HwBoI0kvFT/8QAGAEBAQEBAQAAAAAAAAAAAAAAAQACAwT/xAAkEQACAgICAwEBAQEBAQAAAAAAAQIREiETMQNBUWEicTKBof/aAAwDAQACEQMRAD8Ak3pfBNeTWY88SjyTiFljUEOCfxgNb/tXaD988OTPfxxvocNUoblWFHxlEWqhYXua/g8ZDtrzhBF/nBSYvxRHya5R7abb9s2LUq5Bpx+VxIVa6zysV5GWQcUSwyCtxJBvni8F5wKpmP8AGTl/OCXvHIOIpOoA++GswPN1kgNAAY6IjeDxmk7My8aSGvIQPOYJpGUV485rASAgCiDWJkTYBbA/AxbSMRjboJjf945++YnR9w5+Tia81md+MzkdeFfSgKT1X+cID0yfeLHwcQl3V1jRsU/fFOzL8aQ0TyElhJ/g4sszn9xbGJVbvS4PAvzmMhG4gcVfAxObQpx6abpOAevvjNPtnKhVkF/A5yCbVmUqCaQGtvxj/wBUYinpWNhuieDg2bjBMsneGKhtYk/cHFrqEIsbhkwYSuSx7smsaqBW+xyNYId69Cqau/GYNUqpRuzngAfuMWy7RwP84Eoof+rX/SQD1zgSzmhxQ+/nFrHwCRgSAsePH26xSKSSNfVrGKEdHyA/GP0WoEynnYAez1eQysroBSj4OOhLLEFUe0mz/GbcVRy9l8jqj7Rtau2GeE6BdxNfJOc6TUHk1XOc/VaxjIEDEg+MzjZptI7zaliodSKHHGB67yeSfgZL9PljaJonVjIzX8UMe00mnhKoACSaJHOFUZpthq0u6gpDDnPKxaUr6iAjjls5suo1Lna0jHyRfeIWRlazQA6FYWdOLR3JleIKsrKD4tucxJkQ7jqEG3485x5Z3lIa78Yq939/PxiS8a9ndj1wYsv6hbJ66ykq4Tf6h/A8Zwf0cjKPAHjNGq1GmLRCRlJoe09jCicF6Z2TqJYvczBRV23RxQ+oRvIRJKWA8AWM5Uss2plBmsgL7R1X4wY5BsproHoecqRKB131+k9UBpVFj/8A53eLOq0cS0jbVJvhc5W5A+4ix8E5h9zWSCPthZrjR1V1cQN/qByb5FZQXRgpSQMD8G84rQH0iyjkZPA7wyl+q6xB+Nej6Ejmy3++YvP7ZFs+L6xZcSQsFHuK2t99Zyi+q27RXBsHFKzkkdt4JPT3Bg3/ALTxk+xyQAQx/OSRy63Zzso90aB/jKonJJLhVocADKzfG6sP05QaFX+c0+rFw1cjq+cS+oYX6fuJ7JxatLtZS5LN0FW6/nCzXEPHqnmgefnDAk/uT/GJig1LEbmcDrjjCX1lk2re0dD5yLjH+4f/AGmP8ZhYEgem1/jMuVT981Zm7fq8LHi+M1WUOAY24PPGODBjfpED75iysW3DrrHR7A1P1lZcVCWZRdw3iREha0T0ycukEIohN388ZPI53igOfjFMy4UrEPGUcKb56OaVIUFWH8nNlcSOFIBYCryURyLNtc0DQH2yMpWWB5AVZHWl7rNd9z0lWO8FWXTw7KQMjUwLXY+cybUx+qP059pIO4HCxxCICuu5wv8AHGA4UsNr2TzwMmkeWWTeJWfmiOhjNO1SUWJJsjzmgcR0mnIi9QGiLJsVi4/eoB4J6J6OULKfR3uQ6vYBHnJhbGt2374WZaMJCSEDmv8AfMk2SftLD7XgWzEuxv8AOGrKVIqviszkz0vxRowAIABI1d/jMJ5ssCT5zf3DgVWCVI6/zWWbM8MfoaOVfduseRfeekn3NdDBUEAkckZjUzDj+MVJk/FFGhi39orzjFjvm0r5OADssGrzC1nhavNZMzxIORVXtwT9hijXgmj3hhS/jNZQFAPfxWZyZpeKIqgObF54hmYmxx5wgtjrCRCGsecs2T8KoxBIELDpfIGGkgkk3EsOOibxiSsFZCtr54xXLOFUAGqGb7PO1i6DMcbv+084w6RBV0vn3XhtL6Q2/uoct5GTvJ6jcEt+TeZbOkfHYw6cxqVR1c1ZIBoYSq6AFtu4CyCbvAVqB9x6+cWdzE88eOcMja8IckDOtvVn4GLGmkCWWAsXycfbIdreR/nCKgj4OTmS8NiDHOa91jrCMDdBwQPGOQUvPfnM/b0f5yyFeFEggNnk3hDT7u3oZQQoF3ziiruCwNAeMsmXFEH0VXo2R+cKKP1BwwF9d854RP8AvbaQPGIb1S52G6+cVIy/EkUrG6vtAU/BB7z0kZv3V14zYlSNUM7EjyB2M2b0wgCtuLdG8UzEoYgqVigkZr4FggZOdWpHEXPyWN5XCN8El+K4znPGI2I3A35wf4a8aT7GjVmNwyCyPnDl+oK1sdOm9j4OS7aFXWYP2/OZtnXCIa6gk2VP8G6x6Tackh0ccdjrJlQ3Y4HxjY4wx758/fFNmXCKGqtgsAK8ZskayUZBV2Qcxf6S7ez/AMZk08iqFAGxlofnzm2zhGNuhLmJAdpJv+cUkiBvdx/Gesbif9sHaCa//TmMmd+KJUrxbTyftx3no/TfgyBb5HGJAb0lJArkA+czf71HJJxTMvxodsQ3T9fbNdIVQEykH4rxg7zdKOu/vmOomADoa+xzVmcETHXadGIKSUOiRV4+J0nW1PJ8HvAKBFom/A4wo1ZZbC0K5I8fnEy40gkhPqbeBfnHemqWCxJHA47zYIvWkJLABOaPnCf02FC73E4NlCKfYKuFXgG8zeLG4nnvMK8ffBEZ88ZjJnbiiORY3/uI/ODIUWQgEkfIwREQeOePGZs6GGbJeKIBcCvNZ5GUjrz84TRgnnvPUF584ZM1xx+GhgOSD34OaSlWu8c/N4Cm+xmgkNfGSmwfiiEGHNgkfN561J/aQPm8VJuI/pkA35+MxnI9o5P2xyZccV6HeqEQnawH/ODGyzE7QwodnBBZgLPWMiO1XIHurGL2ZnBKNmAMwAUXjW/pj3cfas9pm2uPP2xcr7rFi76zbdHKEcuzfW8c5u9dt7iD+MQLBqu8EyEEgmsxkztxxBUgsQPHeaGUnu8uGi0chBaIqB/pNY+PR6WGtsYvwTzg4ivKjmMoCjng4JPu6oV3edV9DpmJZybPJAPGJm+m6ZjcLsv3/wD95UXIiIg9+MC+fn7Z0B9OiPDSyUP9zjhoohFSPt+D5GGJcqOZVjM6Js185W305bO3Utf3AwT9JVgCdS7D+7jLEeWJNYJ4wkLKQctH0zSbNqlt3+q+Rim0CKaGpfaf3cC80kZfkRT+nSSISOwWwOPnJ3iTcFB/nHbgoABPHAzPUDNTD25qmcVKnaJZYHj4IP5HWe9LclhSB0ctdwSNq8AVzgKHCn+nak/xeCR05SQKy8BT+cZHA7kEA1feUrtLLaxrfi8MRBQaS78jxlZOegNRG4CkGyOhX/GGIWliMRsb1Is54NtHBbj+aw/VYWaIv7ZbOdnCTTD9SU3ikPFDg5WdMSeQTfJy8NGlAKCPuM9cRUja6k/6cTSnREuiiNGypHxmSD07Ab25R6W9gVldfFEA4L6JWNMzlh14rIckIEhQgEGj/tjd6sdtYDfTpObmJFeRWammkUjlAo7PeVFkj0moVCabgd3iTqQoZrsH/fKxpQ4AZ1WMGyB2cA6KMlt0tkmxxinQNpnN9dZTtBBN8V5ykzrFTUAlc89Zsf0hI6KTPvBu/H+MOTRD9MyFzZ8hc3aZzsmlcSwCyTVmiP8AGJ00DA20Yu7B+2Vx6cLGQ8ltXHHAzYoSg90rFiOT/wDGFjaYzToTK7lQK4N5bqpHOjAWNWVDbGuRgQqP03pBQQDe/wCcOOX02II5vm8wyvZwy5Zb2bfN4DKrEt0Rnf1SaTUsS6spqvZ5yNvpSyL/AE5HVT9hktnTNHK3sBRFcdjPKye0Nf3OddPoUKgF2Z68Fu8Z+g0caBGhtwKB+cqLkRH+sjH7AWbxxiH90oZlApbPnnLW+nafdwzpzfHIwho4hXuY/wCMQyRz5HaaUCrahYHNDM3xxExyxsQfI44+c7Ok02k0km9U8ecKRdLKSWjABPxh7LM4ErpuqMAqBwTgqjM9DdZ7+/4zrDSaW24avAAHGFEkMDeyPc1dsbORZoTpUZFAaJjY5Y9DJtYjRybOPcOx5zqxSSOTSAkdHBkm3G2hQuBW4jrIFPYOmP8ATiLdBQO8S8J9XhDWOZCOT+74zwndYwmQKVOxLApQIIxi7SqsBVec2SRZEG4Hj4wQFc1yB9hhR1XlVbGSRg2Qy9cg43RFN+3aLvgkc4ldMlcO9/JxkSNA1q1n75UPJGizUyFFBC0d1A5M1iQFdovyMxpGkYF/Hxm7/AVa+5yoF5IowAsSWNnx+cLUBSAtU48YJl2tzECPzimlkF1GB+cqLlXo8u9ULVjlnG2yecn9WUMSWH48ZgeRiWAUX5rCi5fo9paHJ4xcZcv7ro9AYADG7N/hc1lZ0UGxt8jFRoJeW/QFss5PI5xGollQgMpK9hq5rGnhv3En5w9xXk0y/Bxo5qVEck43llYLH1Q5POVaWNfTMgJc9EDPExNJvCAWbq8fGyKv7CDfNZMchSGT+pHIT8r0KwhGTGSjEEf3fb4zQsYk3UxLd2c0hU4N7fz4yCzyy+xYyeF/aAMTuJYkm77wgV3g0RXm82NF3EnxkDYrkHay8fJ4w6CilNj5rKt0bCiQQfGCYI6YgkeecHFHVeX2ydVLm88C9EhN1/7Y5diAFTZ+WzV5IUORfwMlGgl5b6EANR8fnCo2OefnHMxBVT7iOyRglyGooMVRlzbFLp7cuTZOUpFSg4O52O5EFDvAaaZ2oUvPHGJZIYF5NmqwlhJG5QWHk1gTExIHLKSSeB3iY9ZMoKB2onq8zjZp+WuhrjawHf2wGYKCOjfQGa+pLKoPNYtprINUfxlgXMNWN9vKmm5wQWinWiL+c2PVNHVDgc0eszerSbivJN1XGaOTd7N1Kkvx/dyTilQKbPBB6HnKf1C17k+3WJeQ+puVV/xmcTqvLSoKJLY7wSLq6zQNv9uCdXKRdir+O8w6gv7ioNYKJczsMlmIok/xh3yCRk7M9A1tvnMOplC0D/JGTgbXnXwtVgwIFZvBQEDn5yGPUux9yr+awv1UqigdwHQOGLHmXoqPvbaFPeeto4tqi9x6PnJVn1H7h2PtmieZn9ou+uMqB+VMfKrx1QFnmr6z0YUkM4APVgYj9RMZSaCn8Z7dICylhV/5yxLlWtDmqgit0fGLeiGP45IwEmaJgUABHkDDaeSeg43H7DFKmZn5FJVRRpwP0zA0DV3nPljV3LKnGUL6iuSOvjDCHdxyAOcTMZYkiwAjq+Lo55Y12lghr8ZcE3i6PHgZpmtdu3j4GFG+QiRAfgZoUKTRxk1ftCFebsHnFNa8bXB+TikD8gezfGZCwFcV5zAo1EXoj2sOQ2C7bz1VDxmKnO7n8g4nK92hf6OVVLNtu675OA67DR4PXOVH1LDbyT4vxmRQn1C1Ek8k95mjqvJ9QgQyuaCMb+2b6B4Gy86K7yBt3HPVJZcx2fkr1ktByN9kYiK8hT1hsh20RV+caZWXyazP1F0TRoVmzOYhYLsLf5GOWKMUpc98gDC9QryAP8YPq1fA5xSBzsAEI7bRfGAgN2v841WUGioI7u8IBbJFhW7FdZmUWahNJbEkjaOM1TuO09Y4LFz+/gf6eDmj9OGpgwvyMxizfLETtK9cZ4JtHu7IynbEEBDsxA7AzxeN1NXY8lccS5USlWY8eM8UIB4x5PAYLZ/GJZ5LopXOWDZcqFft5+cEjc10QPjGMCOStfkY2LUBLqNTYrnm8sGXNEH9OggDkkMeh/5xSxe6285WJoaIK1uPgYTmFYx6Q3G++ssWXKiZYrNLZ+TWekSlAsD848TyAFQqgfGK9pFtyx844MuZCwCj8HkdEZ5oXYlowL83jfYDybvCWQKTWdGjzptEQWQzD3UxNVXWDLGI3O6ifNnOiWD8g0Rgl1f/ANWKOT8jObidl5a9AaTUSSQmZlCKW2qL5rI21jxsQxk2k8NzlESSRIY/jog9YCxQNzIzMw6UZ0Rz1QqLVTNLuDHaDwD5HxWWDUuSOKB8VmIrKxVFFmyK8YmEziZmmAq+MaTAvjLAXI9ZiMGuiT4JzZ9RG8XqSAKq8c+MmYmJA5plYcEfGZo0kNfeGJLUB1kh1MyOQTXPV956VpHkG00CL4wE0zSsebrzeKROjoQMskYJoE/LVjUfSbA0hpjfHjIv0qiO5XVR9z0c87RmNfSPCcFv9WVIBs8unQj023/IIogZL+qdNSiekFUtW4ti5XEk25zfyfjAjUzfUUVjaL7lA84KikqR15Qf0zGhYG4EeM5gdj2x5zrE1p3qr2njOKHBQEdHrOR28fQRsAFjyesz1CpHJs9HMujfWedmboGh9sjqOeeTZ7mZvteGjSSPsLnj79DEvtrhrNjj7Z71WRCIzRIomu8g/wAGy6wglY5QQp8iz+MwauRkAvaBzYFZIhskMP8AGGP2HnnJsFFDhLIB+9uT84JmlVrEjX55zA9gWOOxeYzWAStccYGqK4/qE6D924eQcMav1ATSr5qshLEgGj8Zo9vGKYOKLk1cakl0DfArHvEGqWJrQ+M5pIRbLX+M6sSmHTBRZIUkbfJys5TihfAba3H85pQFaAX8nFB9wthZ/wCMIMRg5HReNJDVVWjHsU8fGYIY0O4C8UHZTwazVlYrTD8Y5Fgvg5WZAQpAU/AGYAJWYgEmrsYktfAz0c2wld21j1XnJMzKOujGQtKCpqz1j3cwJZkBFcVi0JGqbb0os/4yKeYyk2Krxm26OUIZMJ9arNyGav8AurCXWbWDRxgDxus5GAL7774x8vpxhWDggjjm8xbZ3wghqav1G9R41Ydc8XhnWMeFVV+KUZMJVeAqI/ffZGLV3X9yizg2xUI/Cv8AVFWsqrfxWEv1DaxPoIP/AIxJckqRt48Vmkhn3EAZWyUI/A31DSbdkaJfdDNGqkQk+mjEDglesW8gANV8YiWUg8dZDjH4XjXSoBWwWOQoydtaWHKJuuyTk4/qm14+2DtXgEc/bEsIlY1TMrEqpH4zRIeNsasSPjJlBADKe+xjlaiCDkThH4NR1ZGDxgMB2MFF7p65GEYWHuZaUju88rhIdu2ue/nNLo88knKkVehGqbncD8HvAmSNZFHBBFijk5lJAUUQeeM0OdwPNZG1BDSY9p/p/wCScAMQQQijmuTZyf15FsHodXnhqAeWNHxeVmsEVJJyb23fx5xgZFvgOfv1kbMtXk8usYEqvjs5aDBFhmCyVLErL9uKxoKzRXHSn4+M5N+pxuN/JzytKpCLI1jwpyKUEdiJUdXLMV2/23ROAZ4QwHNVzY4vIoi3/wBzeG/7jeA7sqBBxz2c0jlj9KfW3FqC19xhLIjgjYt/bzkihuThCQBwACD85k7YopMSliDx5AHnGMjelu3dnkX5xTSbIi0jAbThK4fTt7gQSOcTlKNDBEEolgx/4zQIyxDDcT8cYMkvoQBiCfHGFGd0ZYdnnMtmoQT7CkgV16IPffGeiiRTTc8cgnzmXtHPBPWYie4M4II6PzhZt+NBbV3Eqovus8s6FdrBhXBJwpjHsLHgjo5D+oDewC6sm+M0tnNpIpkoyra+081dYPqJEwRu/tiac7GYD3dV1kmvlZ9SSG5QUKHn4zS2c0tl82qCUUiu/k4lfqLFuYlORpK7RqSa/GDvO6hfPnMM9ChEtP1CUWI0Uj7jAP1Ai/8A6cEn75MxN1V5hV2sEAA5Jg4IpOuLmmh6+DmDXIpow2f5ydQ8Tdgg/wCc0A7rq78ZWSgioagOfbEE/PJxj6gsQ21ePFZILvoj84yxVf8AGSbHCK9D01cXAeL/ABxmtrIzysXt/wCMmZgeBxWKZgpokAfnrK2GETofqUaK9gDH4wV1EUknp7WW+mJyZGB/jBZixoKTk2ShFl7RbADt4+cTqdQmniUEHc54+M9CWMB3sSQaF4j6k6pHE71XP/jNp2cXGpUTNrGM4CSElvg8DCbXSoOHHtyFmO71UCixV9YSLu9zLYPNdXmmSVHZ0OrTUxt/TtgeSOsDV6pljK6XZuumNXkseseGAqiKRXNCiMyMoZw0rDb4VP8AzlQUM0LMJf6jAE8F2b+7LzLqVYsqhlTwOz+Dk0cOjDtIQVo0RWOWYRo8sBZ6+eBgyA10+oASRCUHn29DJB9S1sOo9OlkFCww/wDOVaPVyzl0cigL5wNZIgqxRH++OkHYR10zEVowb8huM1fqca8GHaes5r61U/cSAegMml1fpigN7KOdv/zlii67Z3v+oBuQFH5ybU/WJtKgKzcP+5azgnU6iSwpeiP2jEhJJ7JJ45LMccEDn8O4v/8AJXQKoBClhu/GdjR6uPURb1oqfHxnx8cIAAkQndxxn1H0qBY9ECF22LIIqsJRSQKTbK5mDuGA5yeTVtvIJBsUQcbPIoiDdG+KyA+T3fRzk9Hp8cU9scuqINcAffzlO+NIeOX8tkIC7hYsjnKmjJs0ayRtqKYW8+nZYMfg4KSAdWLNYkAoGJGYW6APGJaKQwVjtbrzh+udo3MRXzknqKiFu67xTTl1YRizXWJkoeYGZaZip4IGOi2wyl0BbjkEdZHo4ZWkqQkD75Y0bxguSVHRHzlJ6OdXJB+q1WWAvmhi2kLd1V/GEKKgV/OLYgZwtnrxXw8GYHkWPis312UnaAP4xYcecEuOxgpMnCPwMyyNRs3fjNLMyU3Y85gNrdV98agVgb5zasw0hPrMrCifjDDOQDZH84LJbdVhqOKNgZbLSPB37ZuPtmgkCx3hxi/2qP8AGE6EAnrNUwtGRlSB6iAi/OG0K8lAOOheIPt+DjdNIVfc3RzSlRzl409oFCpDAqL++A1xhmCbh4+2FKy+qzKKBOEJAInPQNZt9WeeP/VCklU/uUjPeqOAFH84tetx+cx5SRtHQPxnK2evCPwY81p7QAR9sV6rs12CB3xgE2f+cAo7KdrEH7ZWWMfhdE6yVxRHj5wdQTErSke1aushjMkcoYcvfji86eqieaDZ3dA5tM4Tgl0L1MGrVAvpowPJKuOsSsD9NC6k82MsLPZBQ8d8YBeuQL/Gbs52TF5tPIoRDIrNQsc46QTetTRlTXZBxoAMfqGRUX794RnjXgalj80DmXI0k36EywhIi8pLL8D74lZXkOxIztQUw4IGUiVHQky3z+0g5itGv9wUnx1eWSHGXwCOILIHdTQ4rDRVaNwqNvB6vxmijQDfwcLeL27k4HkYORU/gqVBMGLKVI4rMSJTDcY2gDkV5x4lo2GH3JGM9dSTyKHmsrFWvRyZtOSNxFkmgo857SaWRNVG7QFCLtlP/wC8Z05XVSGLgcWKGYv9RQ4l7+2Ng036DpXjKHm7BvjOfJoJlc+jtKHkbj1nQSIGMyPLQuhQsnALRIPc7AfjM6GOS6II1kvY8LGSxVLwf56y0QygFm06tX9t85qahTJtVj8dVjnjdD3f3vjEXKXsgcLECJ4tgYWtC/4xDJvQvEG2g82pFZ2Kk6NL9jxg/wBSmAYffnDsV5Gjgqybq3EHC9VeVDAn7Z1wu00FAJ+E7wajVgzKNw4BIAyxHl/DkxLM5JWJyg5JrjBllKHgbvtndSWPdSghv9IPOJMGkYljDTdk7csQ5WcmT11Vd68kXxzxmnT6t62xHrg/OdoGK1UEljwLObvRR+9LN2N3IypIuRvok0eilVxLqFG5eVW8vEgsDcPveZGilbY0CRzd8YDxqpZmUC/2ruq8tGG2yaaRUc7iVs9VeLE7O4CKzE/9pygzE0rbLPjeBhBhuG4hea5IyxR05GIEwqz4+cA6haO22PwO8rdEVTsC/kAc4tUmLA2qj53DBRQvyv4ISSV0tYHLfFYUMMu/dKtjujxz8Y91kX/7yknnhs30G9Iv6i0DX7sUkjDnJi4ywl3VYPf4xc2inUNKu1oz8d49IyTYBaj4OP2+nMCsqdWAzAWcnsItxOQsZIuqw49BLIN6oCPuc6ro0p3Ag2eQtHnESNNEQKPXxgonR+Z+kTPC0S0y1/OJJG78Z0GlLIN6qeKojEenA42+iv8AHGWJLzfUT71HFi8FpUHBYWfg50EqJdscAAJ/0+c0O2+jGL6qsMS5vwiEMjRep6ZZCeGGJaMMm8t5zsF5EISiteLz2yI3caEnvjEV5TlItR7hwSPGFHGJLYHjyc6e9eCU6HFjEyyNwREAfmstly/hC5WIeBfOZG29hs5JyozyFbdSfFEcYPqH+1QCf9IxoObXQ9wXNcj8nrJ5ISwMbEgHyO8eqyMu7b11eeUyMVAjP5rE4kiaFogGEjWeicF4tdx+xvIBNZ0JElAC7ebP8YLxyEKSLOBrKSOfulD1JAy19sFy0qkRsSqnkVnRRJShoNYzHLobAoffI1m36OcUuMiOm4slBdYekhdwHjjDKeG/GUqw9O7VfwRWHD6im6oH4ORObqqJ10R9YqpH3Ge9N4iGdCF+wyt5TRLOFK9c94Pq7upQ1cd9ZDk/hH+r0+7apLH7A55NJNLZVfZJz7hVZdsXg7Bf2zGdv2m+PnLszk0SfopoV4mRzfXx/OTsuqZtogNX3eXtLFHW+RUJHnDrdwpVm+bxouSRJHpnBqVwABZAF3j/AElSIqi7aN85pX5kQfPOMMTEKA4P3A8ZGW2+xcsfqaQxbj7zYr5ySF9TpBtmhkoH2unIrLhEwNkih5zfXjJ2owLfAOQptE0mrcLueKQf/wBH/OHFrYzHTNt82wq8o9TaNzdfc46La6HdtYt1yDWZZtTZDJq1dQEtifgZOkOqWZSiAIxs2f8AfLnSaNqXivjAcSNVix4zSRiUr9HtojkVPUDBfPjIfqehkkL6nTj2ityju/nLSpALema/OPhkJatyi/HBvK6Mo+eidgigKW8ZTGsjnbGjMfspztxgKxG2l6FCqxnPW/rMs6LyUjijTane26J//wDE4X6TUCNpGjKKvg9n+M67sQhJvaOecE6xT2GZq7+MKNZt+jjxpJI4VY2JP2xksDwsN6FDWdB9cgHBYn7YqXWK7qWjc1xZrKhzl8Oft9WwO/AJ7wvSlRQxiko/YnOnHqYZWG8GPjsjCcg2FctXxzikDnL4cIubdiOBzVdYYUbmZIWIkHB2Hk52FZVB912aIrGiUEi3CD5zV0Yts4QimiK3BICx49uUiCaMFmiNjnrjOm84jQu0vtHFgXZzny6uVnJRFK/9xzL32bjKXpDFMjacbx2T/GSfUNK+ohjdELGNiCB8HLI9TGYf6jCNgfi7xsWri27UcNf2xTo5uMrOGdDLKbhiJCEWoHWGdI0bgzC2Ha+TnfV2cA1f484MsxCAhPPfdY5MDgPp52UyrBtUCq81no2AG7aLriz1ncSZgCCOW4vC9NqG5EHPNVf5xyK2caH3EFSfcLpe/wCcc8LtppFjJFiqIzp+jGreqEjDDjgdYReO6VEDfbDIf9PlVgkVtrutKOGvgDKYtO/1HUCNnBVR+5fjO6Bp4iR6UYc9gVzjN7gbgq8fA4xcwo4mp+gBYTIJWkK+CCM402k2MfcaI44z7I6kudpBBxQaPlVVOeSaGSmzLij5xXKhRHC20UDS940aXUyO8iwHYRwmzi8+k9N9oIU0fjxnvTcAjY5/nHMsThfT/pMkOob1Y6r+4njO1IdybVBPPJz0kbRi2Qj7HPRv6bWIyWrjBuySon1MZOkO0EsvIHz8jIzLGuzedocWLzrllccxEEnFyRROnvhUfkZmjpGTjo5qTQ+odjhyPjKY9TIv7g1HxtymJEhBaOJVseBWGznygBOQSdgH05kIqm6sjjFHRREEF29vRFc47naTxfxijqdgNr7j/jDZZNCZNLBQsuB4HjGRQxBai5r7YBeJyWJYn4OVQkBbVAOeDmrozbYI07NKHPCjvCeGRlKkkrfYwzOi8kFAPJz3qEqDzz/vh2a2tkJDJxyCOwcMIrcXz844M2+ivnrNaVUILR8XwKrMqCNvzNomMKKf3XnkiLElACB85Ys4l/bGCPJOYJDftVbvHFFysldXAIZTfxmxysAAY9rfGHI7s/LBSPjjBIIY7mBI4u80omX5H8CY8AkUD5OAJVIIosPsMOjVAAk/fMEoQc8fjHEOR/DUmSPjcBhyapWQkMpA8g5kcjycE8ffrBeeOPcrSIGHjKqLNvdHowZFBVCwPxmbihKFSD1yM8NbCR/66gfAas9+oQxk/qFK383hiPJL4CbKgVWUww6abTlHdlk3cCrGLCJIqlXViR0GzShTta+5bNPao5K07Bk0cg4Vowo+2Kk+nzAFlKni6usqETEXuX8bszYxW+x1+7MYo6LySOU7SbaGnkJA7o55DKbVYZLIro51trHgBr/92YUfu2BHgtjih5ZfCPQafUNqQZEKIvPuGdKRQ6NH7SD5GJ2sOQQTfznrZTR28/cZUjMm5eiETyIAysfiicth1CyrvN+qBRFcZAEYpQR7B5tctjRoNMtqVcmzeZVnXyVVk/1J/TdBt7WzkYkSQ0hq8r1KNK7O3PPH4xC6UWTV/jrA1HSPJGwP/qmh4x/pmQDcB3xgKuxaoj+MYshCKAeT9sLN0MQFW7J/OYGANefk4jdLIxIvaD4GGJJpAEZdqjql5yIYXQA3Y5zylDGSPnzgmMSUCD9uMLYiqABV/fEgHJZRS0Pm8ZExruq7GBIxG3jiuM9UuwECr+3eQ+hzTqgJMnQxYcSfu5Bz0cK7SHP3FjBkBWM7VojJGXooDxKw9oIUddZXuSSKN1BCN2PjOWkTut2D/OVxTmFDC1E34Oa2cp1Rmpc+s4HPwD8YlbFBuvzjxDJNORVtXfwM14ET27rYZUaQlitACwR0bxTxEFXDeonmxyMo2Rh03XXnNA9OUgA198lYNJnCmVxO1ggbuxleh1Gq9YRly0bd34GP1CkofUWrfhq7xUJEU+0qSDxVZ0s51aOgdq7yRyP9smQKCSAbvs5QCWZiKpuecRuuMuQL+Mwah0YwLEruYkdfnGxkrwzWVHRPF4gkstWfnAKnb7V/zhZ0oY7qWtqZj3YwDP7gABQ6HznhppXUHb2OMlYHcSxwYpfCoanvcarAMzPwvAxFZgu7Bo4ZDiUIVQHoYz1KYAEfOQszN5zVJB88jCzVHUTVJFMC5s+a5xGrm/U6hmReDkour++PQncjIlG7sZq7M1R5U2sAG23wbNZ0NO/oMAshZN3VXeQsGK9XzjdGu2YC+/jzijEyichpXKkEA56TUrpkTb/TZlBJC3k5sSNzZOPVRLpzuBJIrvxmqR50yLU6ueUeojyADkW1k/fEwfUJxNukdgpHgZT6BJ2/f9vzmz6BxFujQ/J4zWjVk8kiTH1F3N8c9nFO4Cgsar4ajmz6WVlJMyIEFVXeBF9Ll1Kk7iKPfziAwT+1WDuKHRNjBfUM0ts7ceB1jF+mTpQFDjzzgS/TZxu4NeazJpNHmmlKqBK4o9XlD/UZ0H9NV4Flr7yYwPCm9gGZerPGYzrILVaVuxWNAyxfrEcce6Vt8hFkDxhab6s7yn1FX02F8DrIlYHfD6I3N0SMBIZIV2lwF/urxmWkaifQGX1EJjo0OgcnH1AJKsTQsGPHPzkDzJ6BaN6s9Dx98PRwlZfUFyEjkufOZNFssp9RVMhAPfNWMHVMJOAbUdffF6g7Z7YcgVgqBZI6wYeOrM9JL5HebHCimwMMLR3EfjM3gMRXWY2dtBKi/wCgVhjr2jrMtSl85ilt58YWNBKzbjYqscm1rLKPziN3u7w4ywVjztusVsxPSODrI5NRq5HK7E3UAfNY/TSz6dwQS1nnK9aod1YDiuFrAhSRkJZAR+c72cEhqTiQnewJPgeM2XVxRiub6+cmi08zaije0mr8CsZrNGI5A1cv5vrKzdIX67rGaJo+DgMEaNZATuPBHkZvpFF917j4xq6bdF3tNXdZk66FiO0jt7sE0eax6jZGaFG7sYlSqK42lWPC2eKwgTLGFeMlQexkDZmokBNiZ7P9vjJ5QKG0so/OUPpm3bUBbjgEYMekmY2V64AvzlsrQCzShfT3uR/tlETNCokZ9znxeB+mcvsoh75s3xhy6Z41BYjnrjAtDxq3C794J8qOcpWUahN68V5zl+kVpjQHkZTp921yoCR14+cl2YmlVlM+70GskiskZnHIo/k5erpS1zfxnPYsrsjgrR7PkYsPE9UeIAHQFdAZrkMLJAJ+eM8rArTLX3ODsVmN2CTmDseTeFscj7YxHKxEAH/NYvY0Y5I78HCeORYt5FvfAB7xRlsNGsjeSPvmlF3dsfzkYlnDbjA+zKEmlYHdGCvjbmqDJDNq7aa6HQGIALSEUFUdcdnDkfaNslKTyDnr3r7fjxgK2AYlkjILe4fbBAaIV0D1hGgdvnMLqfaW/AvMmx0ereIKEojzeWQzxzrQ5I74zlPJSlVPuPAGVaaJtJpgZLDyG+MVs5eSkWOqG+RxzmdLwtnFs5eJlsi1PWJh1fqIa42jkk5BCi9aKkFRX4wZFDe0AA9jJIteAa2mzxyMMu5Y2b5xscbHHYQbQEjBWT3FVHFZM8jFqBo/OMSbY1LRPyerzNnSkkOlkK7WPdV11iAxB3g0fxnpWZbV2DMeaHjBhBkYgC1rnNUee/60OWQgH39ffnM33yWO7x9sH0Rzt7HXOAVlFUAD557zLTPTGS9npru2Ytf3wVVmqmONVOKlU84wRBa2EceDkkLkvQsRsBxXGM2bv3H+MYFLkkcEcn74DE7vAPnExYLwqw7K/a8ARkEqHIGGWLigK++IVZFNse+M1RltWFtVQVUsCB384h+W5NDGENtJ5N/GA4dACR385UDp6YUUQZegzcixlETbU2NtB6UDxioWZT8X3xlbadUHqAe4nkjEuuhUqSKbJ/II8Zjatgdq7fvmyMXFg7iOe+MmlcoopbPjzkOvYz9RIG5a/keMdIS8acXY7yaKJ2pio5HzePdwV22faDXxgcptPommB3CgaPdYyPeYaD0oJ5POYVLqCCR9xhqxjVo2ND/UBd5sIvRJKjxsGjkLG7/GLllkeQE1VUQcbIURzT7g3V5rQstGRAN3Rvxg2jpQiBmYqGYcGgcpDIjiNySDyR8HJmXawCXZxkOhcf1ZGYN2R3xhYSSS2WM8SQM0a0W4GQMQR+0H+MrkI/SGOlJY8EDrI/TZDmJG/FVGbVu6HHisaqj4oV4wFU9jnGWdn7evjMnTQwe1dzCr6OAHB6NnMbdtA5r784K8N5s42FFCs1XuN/F55CRxgpwerzQ3ZJ58ViVGs+1q5rFNM97QxrMN7t3nAK0fz8Zls0kjzSMe2JzFawQecyjXWeAN0ByfjCypHTi1Dxm1Y9831gObNlibOYdW5TbuA+eBiPW9R/dI5A8XWdbPLxv6OFMdpB/jNDqooAkfGeTVKotgWA6+cYNYnpqGP34GWhxmgLDG9tD4zSp9M0hoYhtQxYMQABzfWYdQ5b2yEA898YWjWMvo8PtWtnGYkg3luWJ8HDpZdLvJLSeSOBkkmqiiWlAZz3z1itnNuXRXvuTkEfaswqW6T/Gc9vqBW9gS/k55fqfoEysPUkIoFjwMcSuR0TGJSCVY1xWbaoQCikXwDnBk+pzvJvXUMCf7V4AwBvkW2sn5J5yxFW/Z9EsoSUsI1/FXWA8hJ9oAPxWcjQN6OsUqSL4P3zsu1x+2vgnzWZeip3Vi0kk2lUpRXNYBRwQR/kYlpwrMGIjPg+c9BrG9RQzbtx5JPOZyFw/S5NRMqgenuN3u+cVM0rSWFC+azS6yzck0OO/tgPALDKzLY5tu81Y4y9MI6lQ24xAkChZ4zJNYxb3FdzVX2xO0hCEJP2OLpjMrMtH5+MdGWpfSwPJs2sbHfOeWNPU9Qglq+cVJq5GYRqTR8/bMfUhbAWyvxlYYsfbhTXHNYskPQPg8YKTiRaKjdXBHzng7HgoBR5+MrJRfoZtpNqsCfk55IVI98nN9DjMM6q24RLx+cS+oViCACzHmjkmjTzR0PUZFpSAPAyd41nYl0X7kd4Cku+29oHJPxhPPAsu1A9Mf3E5aMrJ7Qp9AWIEbADyWzzaAhNqspa+78ZQvpM5okAnhjmOFDG5KA8gZUjWcxQ+mdEyAYxNBCrWzWfvhJLp2NBndgPPAzDrEjl2tElV8+ctD/b9m/po0YsGQ385voAgbdoryMGRnQWVjANVhxO6i2VKYURXOVhjL6A0C1uLA+cwllB9Jgvg46adChLBTXjrJn+padRagUo9wAGVmaf0BVI7bCAO72mj8XkEn1slmWOGgOmI7xkn1d2S0UBl6K5BRcFkvz/nrK4Xm2EP/AFAf9XOcSL6lqnc7gx7AFcnLU1syQmqBq/cLP4waNJD3EiErtUqeaK4IllUXwaPVcYpJjrUjcD3vwQMqY+laqtLQBvnnIkrFHV6jobR+BgNNLZJonK4ZtOUbdFuI81lB1GmEfuUcmxxzgaxZyGIkADxoa+c0NCGHqQKfwctjl0Ab3RDaT5xw0ugdwyIpYGxzxlYYs57JDfEJAPXPOYSirRiFE9HHavVJFrNqoaH7tw7++JnkWUl91EGgoHGJnYO0XUahV/GYGdQQG/jKLCqNzAFfBwPUFezj713iKg2KVXYHat/xgjcOgcuDv6e66xsJRwQ5o1YvIeM5hZx0WNdXhozzPsSPmuxlskLSSAbuF8A+MS0S6eNtshDXeHYRuyf1CvalcwytwANv3xg1Lpe4C+uReeabgXRHkAZUjpU/p6MgcE7j5N4e8brVTziHmN7V3LYrGpK0a2je78WctBg2eYI5tlPGbEUCFVX/AJz2+V2DMzADx8/nBF+ry5oGxXGRLxsoEwo8fjjBLJMbcAlRwSM96i7xZ7/2zAVVio55I5yMyTibIyqoqMNfyMFG91+nQ+LxWsdw3pRNRHJrJhNMqk8sCf5yFRbVlzskgFacFr54whMie30jYGKgl3RbWkKEn5xglKWEkB8EZWDgxiajewX0lW+LOOXS+rN6QTYwFd94pzKSADSmujlrSRqokRZGeq93H++TsKaOdqIPSI9QqWU0VDdYz1FEDSGNX2+07jf+MNysh5gAo/OTPvaU7mWx425DTEHUKq7ViWj3fOPglBjKFbs9eMASem9iNT9iM9DJMSxUoh+a8YmcWxrs+mnKAcDnnMM7VyACfnnBl1WoJolSe7rE7pg24MAD2KGVjxsYzRsgd1sA1Q8YBEBYsqMR3W7jGaeZ5VmgaNbHKkcDEUQB0T5F5A21qxqSxA7THannNWaNVMYBUHux1jo40MAfYQD4XvBdYWbdsI45AbIkpBo6OPb767A7xTakI9GPr4ObEsMZJ2lj8k5p9MvYhv5snjHZYsUdSjggxDnoE8YyTTpFAX2MA3lTxhq0cLD04VNdkjNklSRKksnxzhTFJohb0mQi2Bqt184wR6f0wCgYj+49nMmhp7RdyfGGpiCWyk2P231loP6boBSkRJSNVP2GbJM0gG49ChhxSaYNzDf/APVjFliAH9FC33F4WOEib1GoAcV/vm2jLRjA/wDaMoYxyRsPRCt4Zc9AkSSbmJYfHWNhjJCxGDzsavtmNLR/bVdXl/6pioWJFUfjJnZixZxZP2wNVL6TtNuO5lBI+2C0pI4G01xj96oNvAv5GCJraiQR+MhUJV2I3M1EgmuLw1d1NpanK/WG2twsn/SM3dGwsvyOf242Z42TNqJLsED/ALfnDTVuBQRCa+O8GaQA2tEfJGeSWPaf6Sk/JwtDhMI6uQgA7OPthJqdvJFE8GsRJ6ZaxQLHlfjHxRoibmF/F46M/wBJ0ZLqDI3C19icBdUyjYY1zZJYQRSj85omCn2RIQeLbzlo1Uz361kuo0Fj5wTqt7XsF/GAZGXqNbB5oYLSMjglF/kWMLJRl9D/AFFn9gFffMaa1HkH5w0liIUyIOSboZsbxo1RpyPJxsMZACZ0YFRzXArrM9edd1yPyeu8Y8m9LK9cdUcCEbULNZYj/bCyxYtZSRd8/N54OQbvvG/0uxQ4/wB8n5MloBf4zVmGmiiOcItEkm81pUa/bRJ5OExjUilBNc4lp1DV6CcdYGlBsNJdq0vX3wxMQOQKOJE/toKDZ624YkdqBCDj4yseNhb1HSAH7Z7dE1j3KD3RzAXFMAh/IzCZCLJW/isrLjl9CqBSNi9cWcIybrBY0ewMWjuEIdYyOwFNYKSrYDxkX5B6yyQPxyNOwVVjnzgsgYmzx8YTMnrVHGzR12xzRt8oefvjaZKM10L2Ip4Br84SKlNbHrrGLGvbDj7HC9DcOFI+5ypfBua9i9kW5fcQP7hd3gD01awt198bJAUXcWAzCFUDd15rCkgyl1ZQk8LRFdoU1Zofu+2KVYRXB57+2A2oiDAwRbCo8m7OECZ732fNDgDL/DSjL2UqunljIKhQOiBzf5yaXSwoO3HwcIAoLFgfbPDUuSCQaU/5wo1/S6YkLGtUp3DyTjIXKBxGgG7vi6xfqEFmD37r/wDxhx6uWNiQ1HHSMuMn7Ob/AFA1E2vyO8cpDrtqiO6OVDTAPRIAPdZv6VFHD+77+cykbckT+mQAGNff4zHjdV4og91l3okIDs3G+aOZ+mLLd1fYscZUOZERdG6FecU8RkQgFkB/uHjLPQNELRC+fnBMSBxxuAPnzjQOaGx8aZQDtIHJPnORNFKAzBSQPNdZ1S3DWOD4wU06yFi77RX7T5zS/TkpbOAVYj9t/Y+cIxGY7V7I6HQztP8AS45R7X2/BDYI+myRzALMi7eAT8fOatDZw44nEtMhvqhljwNEFLceaGdYQbQxZkZv9QFYibTmU7ztZq+Tldsk0iPTtv1I9JOFs888Z1Ld4yqkBq4J+cVCi6daULz5A5/GFYr2ijmTLe7JtRCWHvQGQg8jrAgSMkDp/wA9msv2RyJ/Uam+44wZNJE4tGBJ78Zhx+G1P6SyaSRm3iSk8AmzlU0noaPdM5YcAkAnMi00plP7VSu77wNSk8I2qpZDyxXrKtmslQ1XFK0fkDjDhCsG4u+KrrEQgtGCUbjo1jUEiuNo2/c0MWiUkG6BgNoVj3yarFtpomJ2ij55vHkDd+9N3kjBeJVBYzck+MBtCBoyvIJHF84t9PMCa6PN5eJBE42sLAomrsZg9MA+4Gz1WOzDkrOex2AFvPYxAZRJV0fxnQ1KLIdySKK4C1iRo0dw0jWRzxlQ5IpEIWKWztJuz8cZFHPysYor01c+O86LyCSMowFHv74A0+n2bQm2+uKyozGSRMJFjkUCQDjmzfGKkl5ssQGNDzeG2jlRyxZGvwODjEieIMJQOeQAvX85HVSXYKRGrrbtPfk5kqxxv6kl8ngE4/T+vZb0hW7izyfvWe+oQBpANh2EdqLs/wDjAskSDWqVYsaKnrI3+rSCPcQDz0T/AOM2f6XqJmjCrSqvfXnz85ZD9FQRkMu4kd/GdKRxcmcv9ZLqJyYlYlgbQE0Mog0TbSXT3Pd2SazrwaJNPEVjVAeic1dMUcszWPj4wb+EjjN9NY7mYk+DYu8pTQJp4+I9zfAOdGSFWADEGuQLzdMoRizgc+My7NJolQMtb02k8LeKDW0hZt1cHb3nRlVJHFL0ejnl08cbFh+5v98hbJxp/SiBAqgK85Yyh0R9wDMORi2G0MT0fjB9VJNo5XaK/ORmLphglBtC7l81gsVZlNEHyMWZdq0hB+bx6SxKPeCwbxVnI6WjyxL1QY/bMYelTMQGHxjJNWgjJgG0laHFZG0rn96/mvORlyoXqZll5B5Jz0Sbj7rAHZHjBkHqP7UCj4GOjUqCGalPFZHNd7Pax/UCMeWI7wFBI7qvtgvp3HuhaxfCk4UcUzg7mVD+LyPQpqh6lkjN3xgmQm9poYUUTBSJXD8VfQzJljKEK21vBysM0YjustmzYrjFvGZmJogY1NRFFEqgnd5IGMVwqXu5PRIxDNXolbTMGFuSAOAMz9NOgBBFXY85eqGVi6kEn+34xc2qaFgoUE1+MtE5kxf5Xn585iyc9EY79Sso96VXgDvE71DElDXgDMs2vJFBRuGahweuc2SNzyF4HxgmU7dir7T2MXupiQTz98sQfmXo1ZEB955++MYsrmrsgGsWES94i/ybrN3Mz7rNjFKjl5J5dDv0xG4kGyfPnAkSNEYlfd0MadZwP6dsPJzyMNRdqAa6yo1GaI79QpfFCrONEZU3Z3HjN/SS1RIPPFHKNirEfcN19DzmKOuaDjcFAH4N85ovYTvNE8DMhgR198wWvt3jVUJasV56N3nSzk2rJHlZPzifUJayPdfZymWMXfB48HFJChJEj7b6I5/zhs1lE8+1lADUbqxi5LRWF4z0kJ90pFCqUXmNolMJCv6m4+eCMjKasnW+WB4GYz+7u8cv04IBvmC2eVHJzG0gWRhvWvBPGZOmUSfe6yySRtt4A3f+MeArMtXyLJxLaeV5qLD068MKvLjFFSsktGqbOjejzPsdEG9JQWB2+PzmshU2yj8fOIM5HsVg9Di+M8JmZlL0Kv8AabOSZq9DNqgWF/jPFQKK9+ckmt5dyTuoHQrjHGZgqD22R7ifGNjaGOCObsecDhnqsXHHK24nVe34KY+NAqsC+4kX1VYOQ5IGRipC8XRNDxmxxNJEjFeW6FYLx7n37wN3HGMj1hgX0iAwXo/GZMqVOwZYkWlCUa+MH0wvIJ++a8yuSxk5J+MUx3Giwr7HJnRSX0JmFAcm/wDbBWuwes8G428WPvgOu1gtg3/pOQ2vo3cWIqyRnmlYiiG481noUYMKbnxznjFK0nVL5OVhaAaW18GuzmRemTyAAca+kYg7CD9s8NJKoFEE/wDGApxoJkQLamyfnGQ/042ZiteOLwPQkJFmz+cYYRVMaoZInJfRcrQEV6bXV2DiaoXQGOKKD+42P8YsrI8gAZAo+R3lVkpxXQsBWr22Qe77xuqmVkGy0FVV9HPFSoUD+TmvCHTgizzWXo55LOyJmW63CznhIv8Aq47+BntTpWbhQQ/yOv8AOAmgn9PdtYtfQIr+cUjbmPgO6SxZA8no5UjR0GK9ffIiJjSelIt+a4xgWXTggi1JHuP/AM4mLKJIoHbggc+DxlCRKFqh+RkPoH1Gl9O6X7UcbFPMjbWStvRBsHLQ5WF9RbZEjeAeaHWRLIXG5ZQADRvqstjIkaQzISpFAZhi0xiYMnf/AG1gOdCCU2hgVa/jxmj04YjK1j+MX6KL7Yj7b8nHpYAV+R9uaxMOVs50moZpv3AR/Isk4+MqSDusf84yT6dHLJazbF+NueOgYR7I5wrA3ZHeWjopIdGBQrD2qG4GHBpFjQGV9zE9Ke8KTThF3RsSf9JyyCxLIb9vB+c8V49199jGFGXuj+DnqWhbAj4vLTHOhLIxHB4+K7wCoLBq6+Mr/pg8UfzxgMikkqwr7YUWaF+0IAe89Qoe7isYYVcHc9n/ALeMAQENxJx8Y0C8iAYsp45Jx6SM6AE1g/p/JfrwM8Yx/bzfg4ow5r0ZM39OmIYm+PjFsC6oDX3xhjLG2WuKsZoUAgq9EfONHO92SFPfwLB++aztHJsBaj/vlDxl2Mm3bXjAMIaju75JPjMUd1NVsX6zKCqryD5wGZnUtuN/bgZUdOhXdxfisD0LLC1YfmsqHJESJIsrNuNEDjDa2ohiD8ZUmkagF4HRYkcYTaMq1IQ3xRyaLJGLqKbb6d/POO2hhZWvtuyREk2VYCk8iuc802pU7I1jAHTHvEw4orja7HuUgcG8y33FTxk8at6g9R6JI4GOLF5K8L3+MjEl8CLcAfP+cM6YkE7xxxz5xccgklKqAWv2k+Ma88YjNO24j/GRpQ+mSaRljDLIG+R0RnotK2/bNYv4yWKR0O9ju/POUw/UCiVw7X+5jg7N8fwoGk0o9oLhz0CclIjZhW+vnzgzSESs6kKGPQPWKWQjvnIcEP2IeWLKPk5iRx+p/U3FR4BonPagsiqWG8EcUeMVvAbcTZOIKFjJIkDP7itDdsI5A/OJ3Kf2G77NYZb1P7vceDY8Z6NUDBhdj5GQ8aNWPxISAR2BmmEFPZZP/OVC5K4JYHmvAzzBBbE8DoDHQYolOwIDyjdEX5wkWQKrs5CXz+MYuwtsdAdw4vDilEgK7eF4rB6Objs50k6BmT3AA+TiX+o7B7YA1ffPTNHLqHaNfaSaGTbKO3kYWdVBUVR/Uomamio/AOG2uiLgBAQeOTnMMaqd3nrCiqSQCqGJYI6Y1qbCDpzY5sNYz0WphezZLA8qB3+MBYgEA2kEjz4wjpz6m5GAP/z3kZcUUh1sERf5OOhj3Rl5YowNwAIY2f4zn7nR6Z/aOhjt+50Ctf8Aqs8AZFii3WaV9JH6jha3UArc/nEiMsAf3Dse4HC+oaiGWBUIDOooX4yEUIvaKri/nJBiVzzIHIcUR2RRxfrwke2Ur+VOSJW2moD5HOawjChieAesaLFFod/avDceM8HIPIPHzgwuDGjLyKrrPSsA6yEkYGErdIbvLHkFb+45xzTxiBVTdYvgislm1ELqpTfvr3busUzWfivvmGz0R8arZVJqE27qNH4HWLE6sP30PPGHpo4pEYOwVt3RwNZpUhjFnkkigcrDCN0YH3ruV1cX4OOChQLbk91kGlgKzBg9KDZGW31/tmls5ziouhM2r/TahAgDse93QwJfqEjBAiKG/uvz+Ml1nqJqt5TfR9pH/GO427gPdV0caFJGvrZ1QgwqfvZzI9eghO+Mbh8DjMkVxHZFg8knA/Sl++F21xkkhaR5tdGzVHAWHyDhR6mKR+S0ZA884htPqIwoVQq3zzzlqQUm5woYj4yaBJMFpI1Yf1Rz1wcJWUmi5F+axQhX1dzCq64xjaiOFNzqpDcD7ZIHFJDQF9y+qNw8VWCWCSCPeC1WaHWTiaCQf0yWZT2AcfBFyHlXz/jGjI0R7mrfS13mGNo2/cQPJxOrQKzGKWiR0ejhzGRdNF/UDe0Xx3hRJCzqiWXYS43Vfxhs52kki/xkkUzhTuW97VRyknc3A8dYtUFiZNRHCwVhuLkCgOsr1ELGAGBvd2Ocl1EDALYpgbs/7Y/RLt4m5A+fOTJI9p9dqo4ZCwXivHGK/Xl2JkIPxxj9fp1kQem4W+1+c5ciyxrt9CjfBGZo6a6Km1fusRgeeMZDqI91yqW46vIj6rKCSq2KAr/nHIvtDNfA5JHGJUh6ToWP9BqxsXpyjYRtY9E8ZkckygSGMURSkec3S6afWTsJKjI8XRORlpDmqMlFCn457xE+qhSt5XgdKO8CWBo5qAquBZybWwCIjexIPIC+MtEkEdahcbR7W5qus8/1CSNeI1IHxkLIAKq76vusobTSnTeqkbSJ5I8V8/5y0NHQ0epXWQSu4CulUAO8NmEC+q3KqbIyX6bE4kdXUruW78fbD1+4aJhuohheJhrYbfWoldgID7jx7sRN9dSOM1EGY2aJzlyAAgJuL93imjZyVvvu/JxUULXw60H10ahCTAoAF+2+MYfq0N7TEdvdg1nHj0oKs7CwPA8fjGRgoOF3A9ecHXo2ofTrfrdO/IRj+DlUGp0sykxy7do9wY85wxFIJWa6XxzXOMQCI7dhdieSMxZt+NHdEZlFhhXg93kmpIhJ9Q+4jgDk/wA4/SzO2lG4bSOh8DJ9TCZdWzA3YBr+MTkkr2KjYyRgqpNHrq8osJH7EJYd7sFCpNg1Q5845ZS17xagXmhpfBIKyvtMTo1d+MJdOtn3nj7Z79SocAR1fVjxhSGmPxXY85A4izFtUsW4zRD6qF4iGUHyecTOZGFR82PnDitdOfB3c1gTikhixyLR9oHzmMWDbrzRFI8AqwvZ++JdAvZJ/nMtm4eNNWUNGAv/AKlkjgAZnpwUQXbd81eLSYrQrxgCUGQkjKzfEhyxxh/JA8jDUQbSWVyw654xKyDk1nvUW7GVlxxG+nDzStdf6sAJHt9zMCOxgFiKN9eMFnJb2i78ZWyfjiVkRcFGb/bPByqmnX493GSLIOK/k5pla+AK+crDiRWrGx7lo9nvMl1KowHPPkZKk7qTYs/OKlnJk3ACxjYcaRaspk5Qm75B8Z5mkDgXx1eKgDeoKbvvjsY1iN3fXWao4yVM1xGCVeRg48AdZnqRqPYzE+bGBqv2q4FM391YhJGLdD7nCzcYJqyzeCeWGa/phLWQrkyy2OsXJISRfWFo1xlEhT+yW/sRWMjWRhuBAv75z25/zxlKzssY7vGwfj3oawda5DYSq54sHJxMVF2TWb6+4izWFo1xDJgyAbpKJ6AGCiKyG5CD44wHkMg3bTWCstKfuOcbLjQ4KQCRIfgWO8cumd1B9WO/uckD7xY4rmhmNO/QN4NhxpjTGQGYgAA1fznk3Pwq3xf5GAoZgBvPd4GsX05EVTW4DzximYlDEo2SCrAXmuTi5pXiHtiWQ/Zsc7lm21QH++KcCvx8ZCoaHQj1UBa1I4o+MJ3VL3G/gYEclgc0cXqGphdVXnMsEt0zP1SFtu3n85jagXTR0L8HFSndRjFH7YsuXBBG385WdMYjW1iK1Mp/zhLOrcjcB/nIPS/qbiSxPnHK5UAEVjYKES6KVGanLgfNYZMQBYStx/25AZgD7cNJFaw3RwseNFXqxEE+owr/ALc8lN7izAfcc5KzvQVSNg4AI4wX1jAenQWzyRjZnBFm2O6ErEfjBLwoaJc+OAMk9d5GDGiBwKz2xnYhu16rzlY4RLVljb+9+O/aLwlCSEH1Co+SOsnDGrfodHC9QhQqjcSea8Y2DgihdM5kKWLAvvEamePTTCOQHdVkDrKdLMQNrgA3+7zWJ1kAl1TfFDmvthuzCSsGH6hEx4iaurHWG2qjN7QD/Oasgj0wgUIpBvcQDeQ+k4NWP8ZG8ULWaYnonnjHJI+73g8H4y1I4FYAgfi8e4S+E4rqsrJyRzw7PqFLD+7vKdOVDOHFq3BIwiKXx3njCyDd1jaMN3tE8qxQo7swVSaXnnv4yb9Yu8qgMt8dcjOiY+N3Br4N5lrH0Bz3kazfsjBU2u4Ak+TgUoJsVzlEi6dmJMStY8jAaGBgNsZB+d5yFeQFpkVOeB84ccUlHcOCLU13hNBptysY7r5JytdSi8CwD3WDHkI3dwmxmJUcgfGYaL2eQfjjOgXhlP7AfPWLMEIFkNYPg4WaXkRJQJoAjHxIoay1ULPtwvTgJ/dtPizjhFGq8E3lYPyL0StIyNauVBHZz0U5EUhtXVuLPz9sbKFdxdlb445wmWAABY1H8YlyCC17BGxsct/+MaLjjkYC3IsfnPM5qghA6FDBO/oqw/jE5ylbPntS86MEMDxlhwCDdYyDSayR1B30eORn0AjloHaa8Xm7pgDQ58nzkSkz56fTlNRIqN6pWuR+Ohmrp5o0G+I2TxXedtVjRi5jUMfPknDWYKN1Am/IyHM5Ik1UVGiQegeaxkc25C7t12PvnT/VhT+1f8ZIIIV1EkhQuHN7a4GRZkUgmncMkdkGhY7xrw6iNSxXbQJO3o/xnRGoUKEVAAP+3D9R5IyrRbkPisbM5HPLoYgxO012e/xgyToyABLA7I6GUjQwUZGWQ88LfGYkOmQN6cHfYJustDkc6WVIgdjhgfF4iXVKqcG/xnWXT6UJQhXi++8L9JpLV0gTcPFcDKwciT6Y80umfcrLFYK2Ks+cvaAzR/u2tVC/OM9OYguFtfPuAzN4FBgV+LweyUnF2cwmaE06FT9xlClToWlb2gGrOVs6t+6j+RgenEy+mYxsJsi+8zidl5iBdSGP77J83hGcyilY8fOVSRadH9kajb8DBDoD/wCkgN91liT8y+GQQ7m9UkKo8d3hksXIUHjq8IzeotGgPxmEKBY7zS0cJScnYUo3w71Ul18fOT6UrbhiTIDbKfGMQsP22SewDhP6bU7xe8jscHIYyoQ25mvcK6I+Mbu2IS1WerwkES8ekB/nNMMDNZUjjjngYG8kwFVpH3sB/nnGcdlrUYe6NR7fOesX12MiyEyN8UB5vIXWWZ2CRsVrz1nWVImvctg8EY4bUBAXHKgbs5WlWONhSWQfcR4yjUmT0wqLXPHOWKiblatov4rBleNm4AsfAvLK2BzE07zygOTQ++PeMRziNpDfa2OMo9baKKk899Yt/UDBid1fK5WFiG05Mvub2999YYIklAAoChhOZnG1iKPgDPAKlFmAN9k1k2FEpQS6uVJ5GBRqWjlEhMe1Q24HkfnKpGhaMFSrEG+CDii8NgbhgmbsxIpVj9R1XnwcE6dZOGG81zXjGNIOCzX8Z46/bWyhQo0M0mDaFjQQuxPIcec8ujaP4Zc39SWYtuI3d4wSNJSg9ffIzYqndgFQqAfOa6NHLuQgknn7Y1tyUsl954lAOa5+cLGxS6uSZFll95Q0GAo5O+mWaN5CxB/0nznQjVQlBRXxmllYbdqkeQRgyTZw10ju5UjjxXnLtNonWlk3Kh65r/bLPaaeNUDDogdYE0pkNbx+LGSFybGSRpBGIlIBB55s4ltMup0zbjYU3/Oe9IjjeGPdk854RTMx2A/hec0YIDoQbCXZ4Wx3k7fT5Uk2tEW89Z1i00cnps1kccngZ6KSdT5ZT/OVmlJo4IEqPtdWUrYoisdBFI5C7Sx8cZ3Wnd0EcsQKjoleRnv1KAgBaPyBWZas2vJRzk0rFgu03lq6XTQ36q2V781jDKu7dZLeMF5ozQPAPHDDJKglNyFs4DUlV4r4xxiJl9Qg0EAAA81io0gZiBKu6/nrKtyKgUuSDwQCcjKtEqoWPAA+c8WjDHcBx8Y0pEsjMm627IYg4r9OjKUVSL79x5xs1Yr3SHZGRXyfOLdSjJ6jAk9fGXn04o1BVQQeLzx2qQ5on7jrKyuiEljWxb8bfg56W4gI3Vdw5JXzlvqtZ9Mlv/bkhUK9NG1nycrMydlK6uL0Aq0KHR7GY0KmvbvLc91iDCv97qPGA8SRlanQjyR4wFN9GvGlkJZI7vBEG5Aw4Bw5IzEvqpIjL9jmRapwaCivsMqN8tCm2I21m/zmgFmBuh8kZSQHfcUQtXLHBGqRm2s4FHkVhQ8jfSAsEUCKB8ZscThiyKWNVR6OVIqshMbKT31iXmS7DixxwMaDN+kKj053DfSjPTQFaKWy+a7GGz+Cwr7YPqorEGXKkGc7J1BaTaUcc8cd5rQSWGCjaePvlJkSWQD1qJ+2Od4EQPva+jYxSSJzk/QGlGxiCQfiuc2SMVYNWe8P9bpY0UK5s83WJf6jCDQJP4GNnNxbCmhZ4lRWFKbN4j0fTiUh9xJ5Aw5NdEkdl7PwM9C8coGxyC5qjg6ZuLlEza4G/aa6GJfddgeOeMs2GFidxJPHV4yOMBDV+7u8zQ8v4c1I3NBUJN1jTBqVUs6EAGuctWNFB2kA8+MxiGKb5fBvcLyoeR/CNNJJIjOOgcHZzQy8pHJFsLWo/avxgGFARtP+DhRrk+kBOwkV/GOgiEn7lIH+rxlEscZ9zrfzR7wopo1XYsY2jqz1mkjMvImtEjD0QxYbRdA94CyCQUhsXyM6LMu0LtBwCIVbcAoYDvgVgS8lEyl1BASz81mSxvO/B6FcZQ0qt7QR/GD7uK/2xRiUrNkDGjzQGLazIB0SL5x0SuQxVeu+ec9UhbcFH84kpOhdbR988yeoAwF14x2xn8An4w007FGJIH+m/OWjNu7I2hYj2+35IxB0y+p/UtueaOdH3RHazDj/ALhizHduEWz5wo1k/hOmm5vZV/JxcmlZSS3N/fKY3LfsFkfBvMdtx9yG/vjRZkn6dhaf5AwdpTvLEVCDw1/nAMcYcFgzc+ThizXIhXpMU5awft1mehGwG7o/GVEpuFRmvgGhmDTqTazSj7WKyxLkTEpoQlsrEg81jeK2gcjv7ZR/SjiUBmYjycwlgOFAB8nGgzEhQDSgm/jNZZU9qrbfPjNpqsFSPsc8VfcLHeNIy5M2P1aG8DdZNL1myTMysvII7PkcZqeqrcKftWETuFvESSeaGBJ07ZHCu+Tk8Hznp7gO6wbPBHnKpEhiAG3aD2GOAy6dmBLKeP8AVgdHK2IkhVJKu80l9th2FfBOb7O2JvPGjwhN1zeB1Fe7duLFifk54+pIaYk1982gOSSM3dS0FJvA0CNTKrCiePOa+vlPLKHrBZDJdL/Az36ZhYeNySOhkjMqKk1A10RKgoY+LJ7zAGUHi/ucVp4niYiVNqbaq+cohUPwVJABsHNnmklejLsblK3dUBhLKxUhWUMTz7BeY8YLFgKs2BnoyUIpaJ+cgPes/pm3PBqusWfVL0lj75QsZBPA93is88fomm/ccBsyPSiSjI9kdVh7fR1IFNtbrm+cbGVCdHjrF6ja44NN3XxkXoVOY4pLBN91eZDqWaT9lk9AHgYqZhJVcEDFgvG1qSD9jg3R28cU0VS6uYy1u2hT0M2UtHtkdiQ3OSLKq2Dzfk56XUtKoDmwOBmTpQ8zgkkL7fHOCZbNLYH3yVpABQFZ5XDH5OJaOnppSwLSLuIqiwwZXAdlCLS4Oip43VyT4rFGRVkIkBq6xRypZMNJ42sbQK8V3niWV73djrBVlACRpQHfGYR3XuAxHFC5dcNm1F958Ac4ptTLIoDOQfgZQqqASIwK+RgFA5uvdd/GTNJIXE7AMPUINccnK4tfMI2j9Fdr1uI8/fEx6YtJZK0Olw/0xWyX5vKmDxZ4lZTwCviz1hIixjaJDdXQOFbAIlBhfnrCDKrEgAUK6xMJJEupLKLYkkGxzeHptShUl6NHi8ySLeQDCzgi+PGJGi4JiO37HJDJqtlzGKR12ivm+sYkKOzLvH2IzlenqYxTglQeNuOgkk3iwRt4YecTDiigpGWHuI5o4QWITFZSEjFEGsW4UzEq3B5/GHMFIRlO4jg1gZj3TGPSR/8A07bgfkc4u3Fk0G8jNjQR+7cSRzV8YTHd7kBN/wC2VHWqFCdw1bgPNjjCMqFtzO7V1yQM8yKRzZP36xISQzqpI291iDS7HCfimJAPVjGGb3Do4ptJfkgePOYY2jVQSST85EmmNbUFSSF5HWKEhYEsAD9sxkIQsoG4fOejAegx5+cDdIwzOpIF9ecA6iVutxIGMl3cgEGuucmcMOjmGbVDXQvtkMgY/wCg+Mz1ZFYUSAPHjFoSQdy8AeDj4o1lPA9/gHzl2TpIoM+9Rttgw5+2TRxtNIPVLUSaxjSbImhA5uywxwTZErMeRzmjzKrF/ofTI7I8Wcnn0UYUvZLD/UbA/GUHVuyDc1A3RrJZXZ5Vok7ftxmhVjNJFFHGz8bj3x4xxWOYqFFebA6z0AcQkNt4Fihin1EpcKo9JgOR8jBE3speFYoqla6/3ySKPfKFUbwf9sNZTKpjLFtg857SMY5CF7KkHIw9sJmWNioiUnxYxkMoWiygEecXIpfsZqR2a7vI7VGtj5NQJH3bb4+MnlPqc0KB+MYVKN1eDIK4ArzkSpMYgRYvctD7HBGoRVZEQKSP84v1W/aRYz0aMx5/IrIjwmND38fHWKkVT4BPzlCaXcDd8d0cCTTjkD/fI1aJjGgWyLI6xMc2oU7iSni1OWGPYnVk4Hpg4WVJk0n9dgZHJr4x0e6NVEZKqvVYdRgkBbvzmhuPaMzbNUkbCZQ5ez37r5rGsws0bs9/OZCpblm2qe/ucHncb8eM3FaPP5Xsa0m21ocZK8ayWxABJ6ynUaaOQKY5Cj9gjrJZI5IpKazX93zkzUGno1IgshBBS/jgVlBBX+6xinkBUC7Nc5iEGyTXxlZuhoeSJS4IJPVc55dT6iBnQqa6HBxaK5HJ2j5OUPEiJ7zyB2PORl0CHif9w/F49UDCz4yXci1W4j79DHECRKJoHyOsQo19THECIv3jknJ2llla3Yfi+MZ+iRPfySeO8RPF6bCgFNcVgKr0JeQORFIQD5rxgNtVSqUT5Pxnpo96l26BonBbRhdKZV3KHqiTxkhYen3uYwU4F3jGjG0uDTHA0MDRoJfVBbcQQT2MokEYTzzz+MTixKtN6g6oeMS8D7md+L5secsjOmVt0yuwI6B7w6iIDIbQ8cnrCjqppdC9NDqCisHCKfHdjPDTuHPRB5AOXQiILuQqAPJN3jRLCXKKwYgf4yDI5w0+4kVX4zx08cZBdl+wx+s9QSVEeDz1kTRStJbXZ5s5WaSv2Yz7HJCrXjjEySM/LEnCeOQrYBPNYG1hYZDf44zOzoqANAWDgt7qUWfuMZ6DAh36PgHPD2Naih+cCFrCo/cx44PzmmwxVGbaf4w2io/vLA/bHwIix7iW79v5xC0NhlJhG4WfzlDTOyAKaOLDKdtAj5w6B7zdHFVYt5WQnvkdgd4Ucy7NsgtvvjFS6bs/brAAt2O0KPB+cqNWgZHLqDuqugMGP1WNhlHgX5zLDPQPPmus88TmmYkkGxXjIvQxpZI2II484iWcNYRSD8/OEys5BqyfJzAhVxuAPPYxM0I3zl7rb4sZQipsNqCSeTj1hQmyP98L0AOjQ++RWhAjjKM22q+PGP8AW9OEMi8Ed95MzbC1nz1hkSMCDYHwOsyygspDV1M3lvv1mSyyMbJoEfGArEkIea+cJkNUPAzKOzSNjkcdjcPzWefUOKVWoefvgCMkgG/xWbLGy1wT4xphqwA207iprznjIAAV6OEzMAVKgf8AzgRrbdVfeWybQIWM21Ub5Iw7TaW3H7gmzmmDaLJNDz1gLGzX3Xk5bCkxpchSFJYtz/7cS0cpJJdj+PGNiRUJ7J8ZTIY/SWwRx3WOzFJEqTSobamXKnRDGJARuPPGTttdeBQv4w0IohOtv8YqzM0jAx4a7GZM6vMPRsKBigxHB6wJi0clAEDwcpB4+x6kIbKgj/GZ6jueCAB4GTGfsWDxmrLXHR8EZiz0Y+ypGKjk/wCMPeGPH+byc+8UbP8A5zVFt+6r8YgNeISHdu3H74toV3VxZ7OF7kG4g1ni9gEcn/jIipvpbC+efjJv0TpZfz8ZqfV9bG/9RVf8ri2+rP61nTFgwslT1kkzm3JDBpVLdEAfOaNNydinN/WRhSwj6Hk1kk/1bWK7RwlUWgTtXmsaM5y+loSRFARdoU+MErK/Z6znSfU9c24CWyRYIUYn9f8AUI2a5N1eCLxpht9nXKSsQTbfF4UccyOWVe+DxmaT6udTpk9WJUYce09fxl8bMJTV1Vg5l2io5bAq5BlYEeDzWC0QJAE5F/AxLySLI+69xa/znmfctkAHNG+O/ZUy7UASVl8AkjNjV9lSakkn4GQOoI5J48Y6yVFMy0OCxvIH4/0cYWT/ANOc38k3ntzAkt7yeLxDPqKtZL4wItTMkhMjn8UKy2XGyxCt2yXWC0YlJUIU5v5yyH0pgrcqGF/bDaSGOnbaB4OY7BNroh/REgFg3P2x0H08A7hGT88gY/8A6hAASSSfgZ6H6pCVYEhfzj0LyfYC/ThuLBLvoXnj9JXklGv8jjCf6vBEwC248keMx/qyMduxwOz+MLGpIAaaWJaVW/OLfTyuwZoixHRrnKR9XiqiCB0DipfqYSGxa/g49GKbYtVl3f8ApNZ+2C2mN36b/gXj4/rUK16ho9jaMNvrcGzcqhfndxlbGpIkZNiVRAJ6+M9HAjtZWz89HHDX6HWkvI5jeuieDmmbTxSKY5SQe1HOVlUhawgEkO3+MNkjFbjjj9R06PQUt8ismn1UE01o6gjwQRWNl/QRljVQo3cdYl5FZgdnN/jKNLp4tSpZJlajyF8YEiRxO+1t7qao42Z2Ys53Ak81xhLLGGNLv3djzkK6tUN+mCetreML9VIy8RIhPkZl0jShJlm/0bb0Cw/7zxizOzkMsCqD8DJjq9QVpqYD85Vp9VKyUVTbR4A6yTsXCSEyM7OWPZ+2Pj1KxoR6fB85MdZNuJCxnn4zz62RxXpxgeQAcsiXikNUw7CWUhr6s4QnXkKnPzzk51BJ4jUfY4xPqEkJpYUG48kC8rQuEw2kY8+iQvxjUCLUpjNkf3DETfVGo+vGBXwCMYv1MTFGdSnHF8j/ABjkZxkMGpexQHHQzJZS4poywHOZ6+nVD72Vuia8ZrTQiFSrG/8AUBgGLNjaFQSYnJJ8nrPVBIW2PtbwGHnKdHJHLL6YDXt5vzk+uMWlZ9sW9qHJ6GVjckKlRI1oks3kjjMXStKu5ULL8g5z9ZrZ9TqC6nYKoBeABkaLqEJMUpQ/Y49m6l9O9+ndEH9P/JzRBqnTcFoV2BnBPqud0khLfnGpLIilVkK2KJB7wpli32zqnQahgWClr85SI3XTBZAS1cKRnIg1ssMdNK1X851NH9VjmHpS9k+0k95OzOFCWEpj2BAVvsjDOnkHt/TiiLPFHOkzLBEJGWyO+O8kk+piJt8SKSeDZs5m2Si2SpISSvpV+Dj09Qj3wEE5jfUlJtY03eSBk+o1uokfh9oB9oB6zVjxt9huGLMqxEeDxzgIjo42qQfHGTzajUldyliR8HvAWecC2Nt/xlkXF+l1zlaJPJ8jPKZhYAF/fJfWlkW5GJo8YJJPnM5Gl4n9L989GwvPZGCQz8BSD583kgehV54MQ5pjz98ch42vZTsNUVI+MZD/AEx557oXkyzOr7t5AHHHGaJXKbI2Km+zigakVGYrKKDhSfteOcQ0SfUb8LWSfqZv9a8cUV5yjTa5pZPTZRzyT85WZakjD+nZLAZeao4KmDlVjZier85SUjVWJUV2bzlarUtMw7UDpUNYWEVKQ8jkhoRfjGx6d1JOxQSOAReRJPJGAqOwU+DhpqpogVUll75PWSaZpwkl2WLpZa2vcQHIJHBxCaV2kZQCSPPjBGt1DRmF5LB+2LM5gBZWYEiqB7zSfow/G6tlXotpXV5SCt9H/wCM0zStuFBlPQIuhnPBdm9Qlia7J6xtmrvJumaj47XZUqhNw9FLIqsUsW59oUCueehiD3fxgOfdTEm/k5nI1xtey70JpE2ggqM8I5LV3cbRwQOckEzxRnbfPwcjkeZrUtS+ccg4md959JHtK6cMR85PNqdTqGJsAXe0LwM46iRTaswP5ztacpLAjemVJ757OCMzi4gPLqa52i/AXFn9SzVtsj7ZfHxGxAooaF5O31QxyNtjVyvkmqOWzKVkboChR4lVb54rnGId0axq3QpQTi310juZAqgk7ipHBxR1mqaQOPSAHP7Rjs1gywfTp3UMfaPnCX6ZM52lhQ4u8Uv1bUl7cqV8nbdYf/VZT7SwNngqtZWy4zZ/pTxoBuqz3WKOiA7lPHis6sWqllCL7Sa6Yc5i6UGVywq/FZWZo5a6ZmJCtxhJopA4KWWGXNq9Jo2ZTy1VSD/bPQ/U9MzlzGUNV8jKyxMUahR/6Nv8nFTRagg1p6v5yk/Wo1ZgIya6I84t/wD+QRItsHJ+AKytjTFRaec1uh/8VntRGEIIUdeTmSfX0F1Bye23DIpPrMCPuWKpfu1r9+MrZUXJDBNAPUXY/Vg91ipdKswURQlUXo9E57T/AFZtTH/WC0T7So5Axk+omYABqVetuQq+hcsU0nIhUc/HOa6TJCtoq+7sDMRncEb9p/5zCSgoC/knvEsG9WAdO6kMyGieecwmd2P9Hv45rD2NICSQAPv3gG1YAGiTg5CvH+mGaaM8RAH8Z4NPLwYwF/GMj3G/aLvycx2dCRYvogZZFxP6NBXbRi68hc1QhF7XIHyMmMzbbDEAeLxx1juApah54yyJ+JhSMqKu2M/zitxJNw7r5GNTWIV2yAOv24z0uuuPbDEEH9x8tjZnB2KLNYIjI+cYuoAjcNCSxHtN9ZMNTIgBViprkXwcoh+oHjeikebF3lYuEvoggXbLZ++es1QsZ0Y5oZi+2HmgavxgzsIYdwjongCssvwxi7IQXIH2+2EGkBF8j5rNj17oCCq99bM1/qMpa1Cj8qMsjfHIwTOre0eesL9RJ/owU17h7kRGX7KLwW1zkkqiAE8cYZDxzDEoU++Ox8YRmjZt3pbR3xif1UrNSIlnxtvDGrdoyPTXd/qrLIOOQ6SaNhYDkf6fjBDxsdoBjFcXk/qvYO8gnx1gPK/RckfY5ZGsJfSiRk9S13H74UcjrIH2lq8ZEZCxALE184SuykFGII+DlkXG37LHKyy7mRvkDMLFhsWOt3x5xba3UHksOP8AtxY+ozKboAgcEDLIzxSG+hJdbCL8ZpifaFZLHwc99NJMhJJKkElfvl2on9GISOm43tHPnHIw40yFtDHt3eiAfycQdLEJAaYEdi+Dly/U6U7oL54IbFtq4mcf0QLPd85WbxkL2ih7fzzxhQRqJNwQsR4w/wBdFAaGnRx53Wc2P6vtpFgjXm92FljML0dUQSRuHwRgLpZm59Lj7DDf6rqK42rfkLgf9U1LIEV1VlHBAytlgyVZWA3EAkHb11nn1oDEbFvo0Os2HS6iVtqgKf8Auwj9MmabZam/7srOuhS6hIi2yuDfuA93OTCaRtWZXULuPddjO1D9EaLc0m1+Ov8A4zz/AE9GIsWfA4OVmNHJ1scaRB4YaJPurrIhqGq2UgA9529RA23+nYF2QTQJGc0lpF2iIk7v2BbvNoLRLDqJP1QVGIVmo35z7FCnoqNxBI7PWfOaP6bqdTKkzIY1jJrcM+gEbSotAqoFHj/jMyMnB1Mu+ZmU2L4xZYjaFPfd4zU6RtFLtckg/tJ84CH3D3X9sTvFKtBNGeDYzwD2NzDvrNNXzIM0xig26z45wGjCzF9q8/bFu1sq1uJNHKE005XeFK2OCcu0n0kQkO7c/fs5WZk0hsZSLTpEVCuF5Gc3Wx7ZWJawRY+2dHUxhXPNGuzk8sJ1cZRd4YdUMEclKmclpAPvxV3nllYkhV3DyctT6Kje95rFdVmSfTGhF6eS6OWjpmifellTw3kZqsH4Hj74A0mo336T7geyMZHp9Szf+gRzzxg0bUl7MoldgJ2/nMeO1PZGVNpJ159Jq+2a2l1G6jEwIo1gVohbSqwFLV+RipIfZ6ewkE51Uhk316R+5YZQmhZ7JA752jNGHI+dAKL5vqqxnrBiADyOCTnYT6UHVi4bg8eLGef6FH2hKknonJ0WaOYjOTwSCeLHnNk3gdcecsP0jUCT+l18k1WVR/THaMRmRdw/ce8Bc0H9F0vpQNKrAs3j4zkazU//AFsp3Gw1cZ9JBpY4YfTj5o+fOcTV6B2nc+mTbE8c4o5p7skjdXYkC/uccprgHPNomRAw4OYIJVWwuLR0jJDBR+xwkWiaY0fAxO2W6CE/gZV+h1qLuCiu+8ykalJCitmusWV54xjidW2FSfuMWiyu37DeTRKS+hbfNYINHvGPBqIyGdH2+TifS1BBKq3+O8KFSQ+MIwJ4JGCygitoFdYv05FQ9g1Zv4zCWuwDz9u8tloIxgPZ5OYx2jgf7YZQlbJ4rmsph0m+ESWKP+cqByS9h/TW2yht3vAvnC+pB5L37aIsNWWppU0e2T095+45xesYzaOUrEVWxYIrnFdnnk7dnz2y6rknwMxVYPZPPXOU6ZD6u3bbE0Mon0sk7BolFg0VzR0y2QvtJtRt+2LUMLPFDK5fp2ojF8Ed/FYuHTzICVQ1fuJ5yG0TSMaKVa93mRMyutCiT3lc2mMgDJIpUePjH6H6U8xE0p9gPFcWcitdnT+quRowSCaPJB74zjRt6i2BQvwc7v1RW/TxUNyjv7Zw45I42KrYI54GYrRqDNNKa7/GBIXLhFU7v/GaXBJu7+cD1m4CiiuMUam2ugFlkjPvBAvi8pFFbHIrEUdZKLIYjvKE9ntYEV1eMomYSM4PXBOYR/8AtYRYKOM3bKxJEfHiucwkbboXYuzz9sJbo2vPg4x9OV/PZ/8A9YterHjFpoypJhOY1QXfHZGD6xUWlD754stdc4ABNII2Nn484qzMqCMhosBZOO0ccrTq8nsUHoZ6HQSBgzB1o8gjjOkoWJLZe/jFJHOU/gWp2+i+w3QPHznFPd+c6BeP1PYHo2DeQvHL6xCx7gPIPeDix8UkrszngnMPB4JH5xoVuQyEEfOZ6TEkVf45zOLO2aFl2HO7nNZ1kj54ONTRyTSbVH+eMTLC0TshHKmjWW0Fp6NjQbOX5B4wpOFuzQOZDC8w9OMck+eM2VJUWnBXmrrNbZnS0KeRbFHab6wuJOK5GTooc7R3fgYySNoWB22PtjQZIoVQEHj85M6U+5jeMWSSRNoHX25wSjFj+cw1s6pqtmjYRZHNdnLNPI8i+mhHHPJ6wodJDLCPWBG7ixxWOj+nnTgiEk7vk5taOE5J6KNMu6By19G842oG2QFeiP5zr/qWihEZj2v8no5ydbFMX9UIfT8EZGYNJiQ1sCeRmsxU0hod4LJJGV3oVv5wVP8AUNE0RycD0d9BupBBBBU/JwaI5+MMKW6awOKGE8bRi2U9ckDItFWnmLKjbqKkc/fOv+rk1ELbgAUPBXznD0A3atCASq8kHznbldUZAQACQTWT2cJKmfPyLI0hv2ckX1gcotbrI+Tlf1TSlXd41Mg75PWc4OhWz38A3j6NIojLE+D884qbTygA8e7wOTWeiINBFLMRRBGMMMqSKr1yOr6yJoieJkFMao9Y2OGAKu2t3zXeO1EXp3DMVbi7BusXBpAJm20dour7xAdAW9TaykbQPHGXSEb14Kgjk94lIJI9Pukssxsgf2/bDmWY7FjUmwOvGVGE/wCg5FjW2UttPxnjIzjaKIHk4G2WBaaIsG6sdYxUkAvbwP8ASDg0dk1QplYMfB+5zWb042JYMTXAwXSQyAKrfnaca+hl2huGPkDM0LkvoEe5hQIBPVnPFQhf1BtrrFtpdSPd6RH2vB26kihEx4rkXjQZDPT3Rkgjn74MOml1JKqdpU83nkkjjGyQEH4wjOqAlJAD5APeaqjLk3oWY3iYhmW/tmFmII3ZqSQsebJ5sjBN3ahm+1YNM0mvZ5LZsYYm2gg8X198z0pgQfQfnnrPFwFohgfgjzhQ2i/6cyxGaR+1AFYz6nMi6UbebHF4nQkm/UDAN3Q843WaRtREiK4DL9sn2cU/6s47SLVFwTmCUsPI8c5Uv0JNxf1iCPthv9NcKQG31/BrBo6ryJku/gcf5zd4Io1/jBZJVJAgkNeduLKylr9Fyn2B5ypm3JD2aNSASVJ8jPMpAVkmJBPFCjmRfTvVO9gVX79jBmgm0opFLLf8418MZIaV9w3dnzmbV3HnEGaQEb4z/OPi3SAsI2/NZUaTR4oDf28Zou+FFfbHLA7CwjffNMLIaI58ZUGSE3fZoHB9NJJAOaOVDTS0SYiR8jPDSSsw9gXigW4yLJHtEhTVute3aeftlGsRpdCrKa2vZ/GOggSFGJIdzwc8pMkUikFePbx8ZHFv+rOaAo9p5A7vFFSABvHPJyptLO7EKjL5J7xUkJKX6bBweePGTZ1jQlgD54+cS45tf4yoo6AIUYE+CMOPSkyf1Y3RQRYrk/OBuyQFk9xcEcCs8rAtx3eOkjj3OqBgoNqW7wKL8hP8YgdwMG5K7Sf2kYSSOG6Unyc+cWd0O0OSBjZNZI8ajgG7ORywZ9A+oZwQxo8gV0c8SsUUmpkNKBeQaNpg6pMQYyvs45H4OVa2QHRlKAvjkYUZEpr9NKGVtqhgBT8cn7+MpXUfTtO6qk8IdjVA3WfLzymNttg7Ti45FWIEJ5tWGaxsrPrv1Oi3k/rYz9iw/wBsVF9R0xWR9zfABFk58ws0S2zgmq5Iw3dZxS9AX7TRzNCd/Wa7Rzx7FYye3g7f2n+cgCQkbmMd1XCnJI5FKqu2zfP3GMlk6VBtYcd5tIPZ19GumEYWT0hu6BOCy6JL3GFiOgucv05Vi9VmBC8sMS2oi9KnHuJFMPGZo3SO+mo0mlUSPQo9XYGHL9Xhkk2krtHIK85wUkQbkAL/AHzyG7W6HwOBeVaMuOzry6tHQbydh78ZOZTEGMU3f++Qui2CXLMBdK3eaXJUDaR56xqipNlUYWaz6nv8W1Y2JHEh94YHyDk8MYlWiRuPj4yiGP0G29i7Xjo5XYOKXRYhPplSbHzWJdZHXaDtHkH/AMYzUOf0/sNH8ZytVLK62p37aHHeSQJWdSBTFZkPAHFtzii0q61pCg2PQFnxnLim1Ab3rStwR2f5w41sghg20/OVbFxpHafUQgH3Jzx4wZNasZ9IOhGyzbURnz2vDyMVWFyK7HAORsjhHlYuDVcg5rEKPrdNrG1KKPSP3awRj5WEaFuDWfIfQJJU+oxr6jbXtdpOfSagPZVnA44+cy1TKr0PH1CIKQeLHJrjIJNTqC5dDX2UY1V9ijsjzm+mEFAZjM7LwoFNbqBww3DzXBxaaoLJ7ww3+MYRkxiHrF1WzVWTkm36KXjjH2PGpBe2NpVBSKrKYJtOVbgX98hZAV2sOfnFSI5HtI4HjGw416KhMItUxDRlfHHWWDWIyElkJ+M40IkBph/N4csJdLU7CfONmeNHRkiSSLejGz1RrI4xqVLnft28Etix6qn9xsjnNMrFaYc1+BjkHEdOHWIyBHIvqr7wnauYoQw8nrOJ6jM4LNz84STSK9+owHwDxmbF+N1Z0goe2k9Ld3+3rFxvJRUoljpuMVpw8tvuLFurObp4WdgrAhR3zm6OTfozURyNH7oV76AwI45WIQIU/wD6cnmlEE7VOz88EHFDXssg2tY83ldG1CztHU69wFZo0A8k1eT++RgJZkI3ce+7zkPqJd1k8H7Yr1NzfvOZs1xHeli2hjBKhHgKR3i49XrRccRBbyVAs/znJTdYAY3j41UEE8n5yseI7kWoePRgzKWlNkqaxKS6mUOBEK+/9oznKqDxzjFKK1FmWx84Jk/H+l6zMsgWTTiqq65xs8gRCVKsB/aDWcwuB7kYhh9sGdiWVqI3DurrNVZhquzpQzmSRVcEBvnFzfSleR2Vas97sjg10yqC5J44vnDbXS7tw4w6YpSq0NX6DpwCzFm+xfJ5NBowSAX3X/qOUxaxvd4885RLDE4WYAWe/vjbRl2T6QaTSNSoTfmicbqXicMUgD/kZD9QlmZ2EW1NnDEDn8ZE2of0yG39URu4ONWSR0ZBIuz0o12kX4yyMldOp2gKB0pFHPm3kkcD+2vN9ZQNS4grkseKHnHEKZ231QvatLR5usQupV5GAiUjx0M58UgeOpEuT7ZscMcXvHJ7u8lEmdJEM0pZVQAeTmj1QKaI7Q3NC+MCIFI94/u5IObqJWUUGZV8gcXgBak8UkRAXaVNAN5yHX6lb9IsFJ5NC8nZ9gru/jxibqQkgkHC9m+N0eEvvCg8eWPGUjTxsC36hRt5u8jd4lNqDV+TmpOQrgCt3++Tl8JeO+x00gVizyIfuDiYpEkkamFgdjzgiPeQ7AbhyKON2oOkAJ7PnNZKjPG7KNNGHfdvojng84TK88rMSG4s85PVMKu8YkgRmFk8GyBmcmb4qGJpn9Fmp7BusZDG85XegdVNe7rnJQ7BSodgD2L4OL3vvrcxWur4yyJ+JlYiXTSEqqmh7bFjEtqQ5NqtXdHvEux3hVuiM11IWx3hmL8L+j1aMISppm7GBuCkfPwMHT+UNbbs8Y4RpB/VjYW1gA81mrOVO6HNM66b09lBm3Wf9hnklkFe47CBZB5xDTTmMhpARXB25mmDOADM6rV8nzlRrEZIrsWYWwHzhJOkcQFk017cD+opKepY+b7xEkXqtQa/jKhwK5Z1mjpUVh/cCOsCFYjG7vBGNo7A7yZoWKhRQA7AzFjZKSQMUB/bfBwosZHQ07aEEuQEYc8gVitVIu7dCFKt8jkfxinjTgCFRQ7vAWFwQwBPj3c8ZUVNj9O5XVK4ax5WqzpmJJLetr1wfjOQqstFAA3yRjhNq+/XIvvoYNMcC1NLaHcPceLvg5PqNOumgMw2EXRAFXk76rUMgUSEV3gS6p5VEcjErdmhlssHQyOWESCQoCR9spYabVwsTFyvxkcEmmMgjbcFPknjLpgEQCNTtPRBxZna7ID9LgDguXJb5OMOl08QBUE/9xyrUzDTRKNgLEdt4yIu7Izk0e+DkhpmPS2Sxro4sbt22JiOe8Q0iMfc7Mw8eMKIjteD8dZqjFFEDahbJI9wrlvGeLS7hTgH7HM2ADoV85jRGOmoUeQcLNKH6HG2oc8N/k5hkkB2+pZ+xwATQ9344xgmQKyMAT85C/GaPVIB9QE/+/GJ65G8LuA7o3k3qKr8gUPtm6fUy6aR5IqO4/3YMcC6BX1P/wBoEfjNjhgclGhSx44yWbVu0R2+xj2PGT7pY0/pmmJstfOVAoujpaiP0tQQsYVfHHeEC1n04rI7GL0WrWQP61s6+bJOK1B1AmJZ3jA/bX/OH4CQ4R6t6CxkWbHGUKNkA9YiMmzZqs45klT+o2pdmvoHEAHtiT9icmbUDpfqIWkK+snfJsXjFmEh2pKp/BzkrtWTcReGWtxtXr4yHjOr76G0BvnFmYoSCo++Req7USTQ6yqNfVjV23biau8jEoNIIal1NLfPdecdGZCpC2PNZLJqEgMiiMEoeCDiF+pvMhV4yjAe2jV/xmvRlRbOntf0+La/GI3y2VKc/nI1108RtJK8c+cqT6uSCJ0Qt8jjA04MIFnH7ej8YJldSQeB8Zk+vYqDCEjQDjziI3aRw7tuA7vFGcWUMHdDsoE/5OLigDv/AF5Qo8Fj5x877JQBwAvQGcrXyNPqrLcJQABwtko2zqD0tF7pZFo8D3YA1mnB2tqgR80c4wQycffzh0AKoXgdFA7K6jTKWrUhQOSADgSayNn/AP7lQAOgc5LUTyCPnNKEsaU0OzWA4I68God32w6pbPi+cNm1Mb0z/wCCM4SSyJuRWChjyxX/AM4ve5BZjbdVjRnHZ9Kru4U+qvfjk41ZtQjHe6kX2M+XWaSJCsVqT2RnvU1Eh3GVywHz1lRYs+naX3XKFT8kc4v19P61K8fVFbAN5wBPKIzdkjyeTi1InZjuIPQyocfp4wOG/q8H7+ce0NKp81YN50ptDBKwZiV/9ueWOIqqBN23yT3iWSJNG0h27magbB8Z1tRCsumJBBH7qxaqgRTsHAr7AY6MpFHtYgqwqxhZns+f1WgjZiOQW5sZKukk06/07ZB4rPpW0EU7eyXkdfBzx0hWkYqB8jOikjFNHyhPBRlPPxmuXE6kDea5Az6OX6fFI2wkc/bJJfoTI39GRVvwTmbRpM5wkoh0X3txXxjXitgFDFvJB4xifT9UhYPpro0rA/7nC/Qzqi1OpYGqXCvg2vYMTS3skiY7ud12M9PAkoFg2OOB1nQj0UxARTRB5BN8fOVJ9NWAGWYNIbvjgDG17Bt+jjRR+gwKoxauOeBhCMs5cAAses68+lSRVO9QfF9/jFj6f6QEjuq35vK0FsicbFWiq/kWTiwRYFE2eMrMSFzcgNHCfTRqgZpAFxtBbJ4tyyAqwJHzjllJ1UYZhtBJK/xgLHCKZZVY31nlUCzYLE2OesKQ5P2XG5IGUChfd85y5Imjl/aQhHJXKYZjGwtSf5yyQxy3VUBzYw6GLOPzu3hiw6oYkuVmsHjzXGXanSujFoB2esjbS6gvYRu+eOsVs62gn1cfpkjeGIrIJdTqtT7CihLzpxfTHdj6zACuD8Y1vp2mjhUmZg18kecbObcSHRIYPqGnJIFN4/GdrUODMK5CjvIYdLBG6sCxbwXPAyzUx+nCNrqzX0DmZKxjJZWYkoLGsOt2So5QUwVTlSFmO0bC56o5zxO3JE9+3kHBY+TgSAo7KzqCMUZmU0zfixmkmDnD2P3LVcYlyLod5iMtje20fjGQpFMm5pdpB5rg1lT9hnBdCruwOPnBYgmj2BjJIIo2sT8H5HJGe9BDINmoVgfkG8cQziKtiKs8eBmWa4s3zlg+ntIGPqUR1WC2gZQLZiR3WFE5xOeWLVS1fOeIN0bP2zpfotLYQSt6nm/nN/RwRsC7cj58Y0rLk0FpVG5U4FL1WJj3LM4ApeQRWP0jQF5GQ7mHXPQxTGQb9xsMe83Z5zj6uFlkqzz+2+8Wi0wY8m/Odt9EZItrpbf6vjIh9LmUEM458k5l/h3jJVsQYjI5LEUR/tgLCiG2BCjKj9P1SnbHIpF+cz9FqgCXRa+xwo0poWrRkhQaJPF5sm6K6YGvOGui1PiBu+MwrPG3pyRkH/24UatCfUsgknj+MYWcrdWPBwjANv7G/wAYC6Zy1rucfGNBaRp1DhK9NSPk5TA3rgWDvA6rxnl0eqZKaG7P+M2PT6mNz7Ct8GzjZl4tBOrKCCtqPjximO3zz8ZSFf1PTdQLPZYUMZJpGI3BVIJomxWQKVaI0O5q6OX6tvRgiBot4PxgwwRwgszKD55uszUNG8aqWEhBsfAwMzaZM4BYtfJ7vzgNAkg5HfWGUBcuL57BPWNh0uonWxtoH+c3aQd9EZ0pBG0/7XmrEFX3Hn/jLJ9NqY1BQBh2ftgjSBzuEihmI4IPz85WiEDaZCF4IHxhRRFjvJoA/wA5ev06PT8l1djzZ6/jGHS+pFxt3H46yyRlgRDet7eV8ffJNd/66i79vjLFRtLH7ujx/Pzik+mNqSWLFD/zmXsoPFkYBKEgXtxBdr6zrP8ASmjTcjcgdfOQto2LF9y8989YNHaM17JPTYGiw/LHPRxgqaAFdfc5S30/UA2sfqKfI6OAI5Ec7kv8HgYUxyX0xI5CwoA2MM2Ox1jYdNM70SFUf3E8YueORZSQB+QccbQZpPsBnN/+MF2F0pu8KKCXUAm1B8W3eMGmniG1lBB8gWMsWWaJiWo2c2Ic0WoDnnLF0LyAUwAJo0cOXRCAhowHA7s84UTmrImBDKxsjGlweP8Aa8MoZSOVUjwT3m6fTRFt2pehfCrliOaQMSgwsejfBObGu+x57A++GxjDFEUqvxeDHL6TArzWb9HnbuVniGZeEIv58ZtbFB5DfjK5FMrblKoa5o8YiSOZ4zt6Hkc3jZ0VEzOxZm28Ds5jDYRKhr7Z4LMhbagYkci+vvhqVk/p0V2+SMhtDEAY9ees1910VIA+cdF6ZIHsDecNjdlgPjg46BSJAT6hUL/N4bNIegAD3jFlid9vX8YZQUWsGhdXWFjkhZX2Djn7YBuhQIx5Sd1EkbxAV/c3jBOml/UlCQ7n4bjK0aTFqn7rH5wKBBNVlR0L8kEMB3sPAxAikN7YnPPYF5WhtMmcKZFUigWzsp7tpu1ri8hi04l1CkOtJRZfJymecI7JGfd4OZZzk12Sa1WWdVbm+bOIHXuPnL3D6tB4ZF/cfnJBFtf+pRUHmjkhUtUTNpkLFwKvsjCVFiQlmsf5OOkJJJXoeMHYHoEgcdnG7LSdgByQLXn/AIwHL1VEj5xxjCkFHUn4OHJHuX2svPNE5GbRMrVt54zzrz7WBIPOeOnmALIb4r9wrMiScW7IAQQCvyMhyMNg2Fu/OEQYxzYB56yhYw/7gV+ORWN2RzOqepvJFKOsiUiF23j7eBnnfZVjnLzoo0YLKwUnxeLOl0wNmQGvizhoXMDRIzQyyEcEgVlkkjTaJd0RIU1u+BiPWTZtVP8AOUpqEkh9JiUtaHxg2Y7Zyy13XWBs3Wf/ANOXH6cLAXURlm8AHjAOglW920KOLLDA9GUSQoNvuFjMIXxzlTabavMiD+cz9OpYBZFa/njIMo/ScEhCb48jK4JZpdMVUWI2ByiP6bdCR6BHIHeH6UWl0zxxAsx7c5GJtNEOvj2yRy+4CUcivPnELChBdV3H4zsGIavQqkntJNhq5ByV/pzxpSaoKpNe4Ypgnojbmvbd/Oe1KI5VFXa58Xd5S2gkclBKrf6qHOYmiiilPqzE7eBS842hckSRwm6qvtlMapERwCA3IB8ZXJpolUFJXYn7A4xdCVAPrrVcmqIxtGW7Bn0v6lxJGQFK3znO1ukorJHbCqoDo5fqJJIZqW3QLQ+OcyLURyAq5ccURWHownTs5SoV5bjwRnjsNFkHHgec67nSCkJCkcMzDvJRp9E0g3akkfZcv8Nqf0gAsUBz+cMoNoU9Z0P0uiDWupXdfAo5p+lq67llqxdVeFG80zlNDu9qvwT2cSYdjdmvtnXj+ltu3espXzxj10OmWIkyUD5IxByRwEjLMSXpfP3xjxRqfYx5HYyyTSAOFVgykcEZ7/pk9e2q7/8A34yK0c9VAUkMfzjNPpvWBKgkJyDeWx/S9zgSSEDul7zowiPSxCOJFAHZ8k4WDa9HjGxUmRgFX/jITrNGXag7FfgVeZrNQ0eilbd4A/znIjVi4BtlP9wzSjZhHf8A1umaIIVYf9t4B1mmsEoxFcUbznpER/6bA32DjCGBHFkfzxmaR1UfpX+r0oJX1JFPf7P9sxmjkYFdYpBPkkZM5DDjjBbbGdxogHr5+2NDgiwQSNIVjnRyDzTY6OCZ5tjOVIHHm8lSl1BX9jCitNYynSzMupUuxoYUcpJJmyGKFyJJJWa+gKGTvqNNCVf05CQb5bFzuDKzAkljYB+Di3KqOPPeao2oo6cP1rRvalSr12eaz0mvQNuVbBPNnvOHsRJLH+DjWlFAEG68HMpIXAtl1rFjsgRie75rBfVnURBZIVXaPB6yeBxXuNk94bbaNir/AN8aRYoyaRYiFELX2bbvKjPE8IUwld3wesim1AIX2iwKvBEjkfuNHxlocFRT6UVn3kAd8XmxmBvarsrHonrJC8ytxXOBukDng8nEzgjsbNMnbEn5GbHJA8npb2BPRI7znGNygdmBv/bH6ZQJBK1ADo5UZcUkOZCXNM3tPNrlBQKxYuNnQHk5O7AuGD9Hq+8NpoREsklkCztvDZzWwJX8vH7T1ZP+ckkaNm2gMtk8k8ZNPr5Z9QBW1R4rrMJCsSW3H4PjKzrx2dCLURojKYg6ji75w49VArkSx+yuwOftnNWZkDLYF0DmF7HHKjxiGGyyV4Wbh9jH7dZ79ZGJVKhtqn948/xnP9RgbAoeaxhJPJ4GVDgi6TWRytZ3MB5qrxkkukajtZPkd5zkF8gg5QYXlj9u0c83jRmkBNqNPf8A9xRXfeIl1GnEq7WlK7fAGMkiR02yt+3ogZN6C7gBQVeQfJwUicUWQz6JqZppeD0V/wDOUHU6LaoC8E0dtk5xhCN/9VjQ8D5yrSTRR8bQpHALec0Yo7EEumjbaGYOxFA9nHfrV3lbryeOs4Czn1/UQljfBBy1maSRmjFAnnnBxJMfLqVknZ41N/PVYkI7oS0jsW55rN2jnjjGj3fIH5zNnbBNBaVIETeZfd8EYqaQSNQ3BfkCxnnjrcQxBZeTmb6jC1ZI76ysMEWwa+JEETvu4/dWKmklcsUcMrdKDkqRgV1hwKFmBZjRasCcND440ZUuYifd0TxWMbX6WNnQjc6+b7OLcGPVbQwayCOPGcycM+olIGwBiTf5zSVnNdnUbWQjkalqbjaFPGOj07PpfUSYFWFh76/OcAM4FRbWF8k+M8GYIB7uexeVGmj6T9GWi2eqCygEt8YE+hT0aBVZB2Sw5zn6X6hNDGUDckVddYxdWzrxwR58nCmVIbGi6emklL0DYA4vETzpqLIQoVPYbxiJJ5mk/d7T84IQuSfaTXONBRXHBBOihJZGkvkBCaxLzaUjb+oYn4CHBoxEOktPXjJQjxOGZFcXXHeVElZWIopK2aoAn/UDjoo0aTb66XX9wrIS0bH4I8fBwC1E92D5xoKOrLouN4njAI4o5kMRjXekyMAa4e85/qvISpIAIxel0+xyWY8nisEv0DtwxyFt8ktAmgP/AMZ6U7GZ3BCgX1WQM7hFqvabBPeWamZm0rhgNwUXWZao0tuiaXX/ANP0xGAoPBJvFH6jOAFEgVT8CqxQ2uwBNeM06VStmQGzWSOzikO0+s1RY+8OALpuc6cX1dXHKVXBo9ZxkHoXusDbRPxiixY7lIof74mHBHW1P1gggQruvsHIv1m8e2ECvIOAIVMO71P5+MI8L2SavvIsUPE8AQmpiR0tgY2LWwRQFREdx5PORd3XVecW1L2eciwRVHqkKMpQtzwbrCaSBlG6NweiQ2RkJwD5xgiUCg5rvk4oHBFRaKAr6bttPdgE5QVE6gxShvFV1nLJA83WEkzovtJGDY8eixYgJGQSVVmusY0HqRgrJ7vg5Iko8m93eN0k3pSci+O7x7MOFHlg2hXk4UePJwZ5dOZ6QOBXZPnGoy6iCXc5Et2L8jIXi3UCbN85bKMU0UxamJCN0ZkPmzwMcmq0rE7wAPO3/wDOc/YwPtO0EVxinQoa7ODOmCZ0m1elc7Qkip/q7w5CFUCKQtGes5TOy8CiMPT6lo5FANi+QcAlDWjo6aZEldZAACO6xmoMCptK8dggcnETSI7LIophwRiPqGpe7JprAFeMTmlbodImrYq4jSNQOVJ5rNik0rShXkZAfJHGcx5Z5bEkrP8AYN398mmcqVXdyTxXjLZpRR3phpAjSrqwAv8AaRzgmFfTEh1KbD5Bv/8AOcJn2cE398AzM+oUAMeOwexkGJ1pX0yMN05Ivnap4yyD6n9PiiMoaVpf9RHX3z5kTlHKgmqIIOB6hvaoodc5UKR9F/1PTxyBonlZPLN7cePrGnI4WUIRW4Hr758spLIVDChZ++P0+ooBW5HkYUNH0cU+gD//AE+rAkIti9gD+czVfUNHDRS5ZOvb+3/OcmOTSqCrKEPeBqJNO+m2eoo29c95FRYv1Ukv6u9V/wBIH/nEP9VhsAIxPkEjjOe8yggL7zQ5J7ydhuJ22W85pIGkfQ6OYaiQBRtIHeOfSKpLNKBXwMn+nRJpdIGBuQjKCxYEv58ZEoX/AIAYowABIR+RmGLa9GSx81hEgnNW+r7+RmbOvFE96J28Srx3iVEjtSsL+DjZQFUHPRk71YLzfGNsy/HFAmOVeCCOeRhLKNJ/WFMw6GXSxq1+mwDMe2bvOFr1WDWyRMNxWuR4NYrZzUdnUb6v7UjkijksHk+M8v1GJIwf0and/wBxrOKWQCwTfXGH6xCi258Y4o3R0DryJdxSMKP7QDjP+prsFaYG/IJzjO5arNUeDj0n4/caPdZUio7EP1NY0eR9MNxNcHPf9U020epp3C+AOs436gg1yWGY+oLmjQ++GKA6D/UIHH/oGPnycUv1KB3IMZU/njIDuYm2PA6zLCxklbPg40go7TfWUWIRGK28EHxik10xAdWUD/Sy3nJ95INXXFDNPrtIFW+uABikgO9/1MCNg82wsOKXrFRfVHELFiG2/Pg5xB6xk2Nus/I6xbuQQHckg9g2McUDZ9F9N1v6rUSRsoDKLBGdAsI03OBZFfnOB9Fmb9dL+1rQc/g51/qMyCKOrVjz3nOS/oY7Nf6g0a7UVB82MRJ9RmVd/qAn4IHOQyzg8VXHfeIZia7IPRIxpHTE6Un1eQAjYgPhgOsT/wBTlLAjaGHwO8kTaLLck1X2wN240OAP9sNDijpNrjq5NkqjZtuwKo/nHfqtKr7Y9Oprvca/xnKSRgCKHPiswtZp7Hzt4x0Dhs6q6rT7rOms3zt54ymLV6MxFkLKQKquc4wnVFpK4wojG8m29t+cKQYHYOt0e2qcM3BsXWLZYQhjEgA7BHIOS7E27U5oc/fMmMiRhiAE8BTjVBjZQrREbTw1fvri8ZCCTUU4cngg8VkcEtoQF92bNIu3de1xxYOVFiWJA0UgMp/AOAsDSTM24Ko5znpq5/XDb7rzd5TG7FJCzMTfXjKjLjQOt0bSaKWKiCRd/fOCJG06CNhISvgDnPqTq19Bo2U7jwOOMl/TQyShnC8Dg1jFsz0ciNJ3UyRRybT88Y6KaeF9rgi+x9s6waMcI27BkjDEB1DXfjrJs1GVHPLc3QNDyMBWWRwGNc2AMoGjjD1652+Qe8L9DBVLIRWFG80JUj1UAqyef85cgUS72bgdg4nTaOFJFYkuym7Jy9li3FhTeWGTZiTs4kzyxSGZYx6XjjFPqRKyhLU+RneaVCrIYgY6oDznNfRadiWUsob+0eMjanRG552qwJ4NgYUbEErXNck+csj+macre1z80cf+hggjYiNmB7PdYUPIjmxks4KjkffN9YE2a/nLBoNNIN2+Sr+azYvpejd9tMx+CxyouREJkQ2dwA8XhRzR2VLA14vKpfpmghJ3ow8cMcAaP6cqkbWa/ueMaLlQh5owQd4/zgnVQo9M1n5HWOOl+nlt2xhXiyM9+m0BHCECuwcaDkQDauPaAr2D58YWn1Em0uE3ITXfJ/jDEGjsD0w1G+W4OVnVxvGIzGoVOqGWzLmmLcjeSqkDwMTqC8qrGinr85bHFHqFYxC6AsfGeUjTk0vJ6JGFmFp2coQgi2JJHfjBcRzR7kJFHz5zsjUq8T70Sx0RX/GK0f6MxEymMO10COvvgdMziuRwP3fP2zUWTdZegpvrvPoE0ui1Kq3pFDRNjjFvD9JQhC20rySDd/nKxyOXEtg0Cfmh3hrDtAZ14rLmn066cFN4e/8AbJjqQ1rZX4JF4qwckUxaeCGjXfzxgzMm40BXRrBMpIouu2vzgF4XjCupYkiz0MNsMonmCSe3gV4yZ0INlS3ih5y2TRQQqHEoYdgAck/nCjljNM0a0O7OWPsM/RCYXfltrDx8j84KaUqdwW2PWdiOTTliscSEH55wmbTKrExhCBVC8fYXo5Wnjg/U2wphe6vOVGIQ7wLIIsEYaRwqPUWMF2+MObUAArRZiKNjJy2CROXBFbeR5vBYsUBUc3gu5U16ZHPN4/1I6AWPk+FOTNqfoDcSK20T/vmMhv4+2dMfTx6Vu3JH+MnUaeN/6km+uNoBzJrJIlUWOB14GFArPMoC8g8/bKv1ej5X0iPwO8KXUxqqbU7NWPjEHO9Cpo2SVbHdc+ci1SGPVOStX4yyR9Oze6ZjXWL1MunlcEycrxuqrxTMEEzKu2NEAA5wT6dGwbyrUafTOyBJbN8k9Zo0ibton5PXGNqiXeyQs6kVYFeRxjBqTGtlCbylPp6RKWef1L5I+MI6BXUlWpTxWGSNUrImIkO7/YeMBJfTJQij9xlg+lgNccpHPPms9/0skBv1SqBwQw7yyQJN9iQxe+gfsOs0ruXbfX3wzo/TbmZGX5GG+njbmN9p8g42mG0QPEwc+T89YATUBrBB+xPWdP8ASRtFteQhj0RmRfT0DncS1cjnrM2jopHPJcmnG0/OGsuw2WsY+bRaYyUXbk/6rrDj0emRzcjMDwATmkzDaYpJX1U0aL+2+fvlvqCSeVObdaH5GBFBHAf6Dn3ebvDi06pIXMrEr5usG0zPTIjEwc7xRPOaDSf/ALxnQddPICXJPgUayN10x/tkHjk5lI7cirZ7cW5J5r/OAIwbQDv4ytY9IEBDOLFHkE5iRokquAeOyaIORZxJRGWTaOxm7iBQGUfpQ6MyE8f6eP8AOBFo1Ye8yH5C4hmhALUV8XgleOcrGjCMwGotPgr1nv8Ap6yMUMzbT5ArA0pxJwgK4KmwQezlf6UMo2yX8gCgM8dLDENx3OT8cUctlnEj21d3eaOhlAgismVmB+wzX/TqAnpOyjkMDzlRckRO2zwLHwMo04X3bgf2kcZofTqCVR+/LZqSxPKB6IUV/ZeK0YnJNaHaFNxkiCgllpb+cmeJldg/BHYOPTUwQSeogct4FYM2qM7F2iHHZDd43szF0StuV7+Ocxk9ReuPnKU9OT2mNg39pU3eOWOAIQ7ncvBHnC0bUkciX1L66P8AthxQsxFC/sMsMCEn9xvoDvKY5DBGqrDsCcMfk4C5/CRowm1VPXf5xf1Aerp432EsootlE0qylAE2V39zjI5Y00uwrucni+sTlbuz5yT2FkC0TyTgiYq3/pjvurP8Xncn+nQyksyenIOwp7xB+lF1DCaq79uNmtHKlHqRKUTaORybs4kRuptgbHnPoE+kxCMoNVbGu14xLfRGunnUfgE3hY2cVrYhqPPms0IAvd+es6y/S42URtMwIP8AauXr9I+n6cIHaSTiyQKvIskfNxxA1vBAPJH2wpKv2LS3V13edptHGzMkRtD1u7wl02mjNMjHxeRNo4KRSykhRurjvKINLsWmSt3IvOyY9IhFI22uhxhGXSiIxpAwJN7t3WIZI4D6VpZPYtn5qs1NNJ+0LTE9njO/AulZwBG6UOa5/nnPTenZX02cjyTWVhaA0+n2wbCwDjo3hLGxZd5Xb/nPLOdir6SgKDdd4FqsgK2V+DgiyaVHnhkEpMTblxm0hfcBR8YWml9bULHtCg+fOPaWATGIMGIPJrA6KetkwVasi68ZtFeAKPyfOPZ03FY4weLN4UCzSIQ69H2+3G6CUk+iUhH5JIZewBkuq0LTzGRWLM3YPFZ1P0Ejbiz+4+VxR+nziyjhhXfnJM57Rxf+nTRizyfv4x8GgjeHbLqQhYftAuj+ctfTzoSrg/xziTDaFlsmrrNZIbdUSS/S5kk3ofWU82oyR0kjba6EH4rrOtcoUIHpRzVYwTufCMaqyMsis4qiR5OBYJoGqvDkZmqNVAe/dQ/4ztlNPqI7li5QcBTWKjXSJtH6awDf7ucrK0cdoJY0uTk3yfOALvkceM7MsMDL7Wfnu+cQdJEx/u/2xtMU0ieCEGP3ggk8Vj/0ZckKWsjvKEVEA9rHwOesaNqnaiEg+b5yyRliv+lsIlBfY/JHycm1X0sogdpRZ4I8jLN+xuASLwjJv4IBF9nHMGQ/S4zDqrZT+w1xnR1MJ1UBK2JF6rPDUyR1sqh3fObNq3cKSqgH4zEnZJ0cUx6ktXpMGHNEd5k00ocfqNwHz3X8Z1Wkd23WKHQvPFw7bmCtX2yo6cjOWdQhUqQQTzzgLKpcDx3dZ12SBowuxCO629YUSaSOw8KEH4GRchzFqt4ZSFPNHPS6pWPuIo9DOhPptBKa2Kg/7OLwU+mfTxwEsnn9xyouRHNGoBO0jrz0MMOAAUcbvjvOqum0MRoRoB8HPBNLE2+OJFPV1lRcpDHrmj4mFECga7z2omVlTkEtzV5fMdNOtSRof4xQ02jU7hCp48jJoF5EjnJqFVdwV2ryuZG8kklUwXxzznVV4UXaqgD4A4zHSKRaX2fcY0XIRRKVl3Ej750dOwkgZa5Zu6xEcOnU8hnr5OVQywqpVI+Lvjxl0glJSCbVQagrcLDaeK84TmOaLagYEH/Vz+Miiq6pgp5BrMcMBu+ObBzFHXFBpLp0kUNG6t5a75x0skaM0bTsD3VX3zksGnM0+5CW81myNvdmVWJvm/tjRzlS6KIzoiRe5mPQ84xn0cYv3ivJXOY4IkdyaLGh+MN3VkMe8qfvzlRJIoUxSBishPPAVTjNMYGk/qTEAcXtoXnPLba2sNwHJBxLSzN79xK3V15xxLR2JzAhJDO5HQrjN0e2Rd4AcnsHwM5Ec/utmP8AOdD6aqPI59yNwAfBGDWio6Ms0emh3BQTVAfGRH6lOy8hADx+3GfVmRNOjAEHqvkZyULyEG6UeMyjrGKaOlHqCq7aTY3wveb+ojicPEBuHRrJAQBwecGT1B/aVNefOaLFWVPqQ9h40YeeCP5yVwhIG1hZ5IbMj3kdjHxw7iwY9/GKBwQOk02lnZwXkYhf2sKr+cM6GJgeHVlNBfnD+mxqmre3s9bfGVSJKdQSrA8cWe8vZxaRDEkakf0gD1zlG8Ae2PaPJ23k0jBI9oNN5vvB9VnUe0/jE1GJY2paNBsVV5qwO8Ea1gKZlYnywvJWY0LscdYlaDd1ho6Yl6y0GBSEKeSoW7xEjchkVEv4WsBVs/8AqVmnd+7tRkGKPTa3UugV5B7TwqrVY1JhW9oY2fza4tim6yKJ6vMLhA1MP/jJJFJaDbU6V2K6uMrf7TGKN/GAraCTULtSUc8qWBxMst0wHA81iopju3N4NihloMddHQleGRtoiRB4Nnn7YDLoqIbejeCvQyJrPK82evGHHppJ2XcKGROMfZQ2i3oDptUsvPKt7SMHSaRtRqGieRVI83d5VFp1VjfxQyQRgTAREiS6FYnF16Omuhj00bMJd7DrjziGmPpEmZVKi6K9nJdRN6U21rNHu+zkcgaee4QSo5JvgZls7Qh7ZT68scmxiw895b64U71o18i846mWV1Ww7g80MuW1UA9+cjrii1NWXtWijII545wEdIZDIiLZ6s9Yj1CqUGAB745wH2ke00PF4aM4q+i9dXPv3CiT8YE826nlUFvsMVBTOAfsM9OjI4SzVcn4xLFAmaNf3KgY9YyTUMtJQAHwMiGmlbUrIWBQHK69SN29UBv+7JgooSNckZYyxhweuao4qX6hpixdoSFHhcW+nLrbUB5IN5zNQxclQeAfHnBC4xLn1sbUywUPjdzWWRqJYhIi+xuwexnI0wbeHHFcZ9Bpo9n09DQNuePvmujlKOrBWLbCXINXQ57+M2FoFv1w6gi7U3RxkwP6UBgSNwPGKAG3iqPQy7GKVDpWjUgJbX5Y8YhmJILAH7VxgSOwPY/HxmrIGIJ4sfGOI6Gs0bRqGj288kH/AMYkLGs37wUB5PzhB1sXQs+cSxQ7nUijhQOKZ0RHFIt9V4ydmLSbVUiuKyaOZ45BtNL3fxnQMitIjAe7otXeBlqiY6iPTsFOlWQDsk8nBfULe59KoXwAaIzdTYlK7efB+Rgsu/ad11zWB1SjXQtzsUkw0SeOehhKRIAGoYRd/dbKxI91DEDfGvKmvnIsYjNsRf8AbYHXObKm+NVQgG+ieM8FYPyvB5xxpR4F+MU2DjH0Lj0cUYPqMWJ/0+MP9PElFd7A/uvjPeqForROZvtvcCT3i5GY+P6ODQrH6a7nNk8mgMBbDFmDKfs2LaibX/jrHIqtGDfu/PeZT2blCKR5+QGYWp7Axiag3wpo/wBowWCxpXmuMTE2+3Fius20jiluhx2Kt7GQEeOec9be6RTZX/bMcs68GwMWh9MP/wB3H5wNOKSsp1HCwq53BzbGus582rVx6cLhufcarG6mRjonPZVfbXecRASL/aT585dBGORXLrXBaKtu011eej10y+wHvsgYoRsUDN1fnGrCQpkBAFeTmbO6hGiqPXujAMFkjA6ZcxdcX1Bb9PHtP9vPGTCyOhXyM8rMHpRQvCxwiXJq39UjhBfAXxjRrJHc7ivJvlecnRQq2xo5rSBVu+PnNHOio/UZkWgVH/dWA/1KQxhXcPfihzkDHcbI9vnPEKdtCgBlosSqX6kRHHENMqOvZrvA/VsoBSNSQbJYYsgkBiLPf4z0ce9wt/PeRYqika1ifVJUFu+OsdHrIJBuFqPJI4ORuqxggPuIwBIS4BoAfbxkDidAmIyqAwq/3baxmoYQsWJ3E/2+MTLpyuwj9pUHjJddJ6dKlsWF8c1mjmkmypdVKsoYpEB0Dt6xkuseVGLMpIP7QOM5K6gzBYvTYEHgk1lASZWCoBu/5zOjtiOhZQ5LxEDsktwM6K6nSJpxG2lMgqw15xnM8lqCgXbZvgg4UUboiJIxc7fHFHLRYIqm1cRbYkAIqu8GRojRjJBHakf8HJ2tSoYsoA6q8dEFkVzfIA4+caMySoOJ1V2sqoAsmsnYu7FlclS3FCuMd6YdX39bTf4rI4H2jxX9oByRmCT7Kldl5U7T5od4YndaIPPzgqTvplKmus1lUdc46OtJDV1LhiT38+cSWEUhAo7jdkDjBLEsW62/OTyMWb+fOAUjpxRky2rcnv4wJ9R7wsbMAOLBPONiiIl9rdggZIAbPXHzmGc4qyvcAgZUB2j3EHnNTV6dImSlUnmwc549SmCNW7uv+cVZYs1mwa2gVlQ3RfJNBNCzRm9nfu5AyVybA3EAH5yURRiTcsbX5LecbDZZklX3DyDmWbQ1H3RbXADHhGuycFCQtODyc2PbHOAIyx8UM1lNkEdZ0j0cZ9jx6YXc0YIvjnCMiLyEQCuiMBw506N1XGKTa982fz1mXZ38ajVlA1KxxkGBGLdNWANUynhUNj/SOMBkFG2LbRxZ6xDb0I9pFjgkYG1GPwpGqV5CZAPn9tVmTa5pL9NVXnggc5JRZTuom+bOEQthjX3rNIy4pPoaJ5V5DL/K5r/URtC+jEvjnycVtLgdgDo1ip4oWVbYWDeROKocutO7aYV5+MoTWSkAbEFeSvjITKC26gPxhEm7VrvCyUEWqY5GIpAzeAOsf6ELWmyzxZ6znwk7lb9tZcNQW4H+M0jEo0AkQEpQKKGPk0unKFmJX7r1iGNOHex81gvJI8jKrmtpUAdYtHIYun0i7UUPK5/1HbQzzDSxoR6BBPy+cddXLHIyBGLj58ZrT2w3E7j5OB1wR0WTTMxID7R/OMcaJYv6TSO55A6yMOFqjdi6wlLGjt+wOFjxofIukLe5nFcWOTgqYCLd5CoNAcDFUm+23bT9+jhoqyIY0VgL3b+6xBwR55dMBwrWeeDxWOU6Sl3GQA+Vo1kcsYVlVKqvzebHarteqvmsqLGJ0Ihogwe5GHNfGeR9GpZljcv3d4o6dIlV0e94+esnO9hRf3KexwcqBRTK100ipvhmWSNuCp4I/wA406GVEZpGTnmiwrAY6Jm2rOwB8bcVNPpgSokfjk8XhYf0Mg08gYyKyqBwNrXhNHAWd1/fdd95M2ohMf8AREq35rvPRSQ2ANyiuT5ysnGT9CZWj9WYg3tagfOJZk228TixySOMoklLOSrEf+7KIhL6ZHqIxAvaObxHa7RzI0Rj7XF+bxVmJmTtT2ud+PRu8e/2ofAIxEqtHLtu+e6xyMt/hDpfp76h3Eh9JQBtYi7OdjQadItOaosDZZhkxSdhwQL/AN8IR6mMEO5X5DZl7CxX1JnmWM3S3WSKgqhf/wA51FWahYQKPkYEoCHcixqw7NjI2vJSFCGXRxK8katuNUDdYOoE0p3NARx484x5ZSQodf4OOjm1EYCqSQcSz30QwwTsxWNACO7GNbSatzsNEAeGvLYW1AskbQfFVilUjUFogQ3lusrBzYrSaOeKcSyD2oOlPJw5AY3V64v85QkUvfqqCeTXN4vVbNOC28Wx44u/4ysy97FfUNMNTCJokYMORnMR56EYhfcPjrK5NcIyR6je3nrkYo64ShUsgnyR3ikxU6F+hr2c7k9teOxjS7yBI5IgAgolcYhdCBuIsYSGQk+6q81mWrNLyP4S2QxQBiR8Kec1nCja/sPwwrOvHA2ymlHVn5GR6v1NMbOx1J4PeKLN+0QM6R8hwRfV4KLI259rGuwoxjTMW3CBd1+F5OO9fWaZeY2VWF1WJl+S/RKos0b5NZZoNPCZZEltGYUlji89A7TgssHIHYW+cyX9Wtf036sELhQvyWhckLwTFQbYdALjYjLXuDc/IzdOuscFiG7/AHNnQuaExkwrJfZHBGN0F36JfQdiKRgRyfxgS0s0RQEv/dtHIy//AKlpQxV5VRvPPWQ6x0m1G6CaPay8ncBhkZaAn0R1q0pCE8gt3nofp7RhkIFjsrzZx2i08byBXnUseqPWNXTGGWS5EHnvxl7HKVUcvTQ6l9XKHjZLNKAOcrMVvsdWD3185ksrgvWpEZIsDd3/AIyESxmQ7tSCy+ReRrOXwomiaNyP8ZkWmlkaircC7rrHQTM4I9WMCvaXI5x+meWN9yybtw5o2uZaN8joQ8DwyLtV3NWSB1ippJ3kpY3UeBX++Xal52baXH/AOLGmkrexB48nFaOcpNsGzGNjRNyB2MlnDk2Rwc68Ku2nG6VgFFDEyTLHEYgS6/6iPOB0U69HIlaRNPtUbUJsmuDkP6Z2YsnHHnO6ksiwsoYEN/bVgjG6WOMyFpVCUB0o5H5zS0Zc76ORpPps9AlGBq/jOzpoG/TNFKCGX3XlQl0JYMStr0esXP8AVIAQoG4N2AOSMHbBu1QiNRZjeQAYt9CrSVFLR+CeMCSWCRrTenwGGHDPp9M+9yzEjojgY7MrQr9FqVLpSyBu6wZ9C8Me7eQ3lT1nQXWabUNsSYxg/b/zi2eIMymdSpFK0neVs0cr12dNiKWYnhawHGpF3F18Z0RBPZKOhNcFaOM0rrp5GOqZLI4B5IOVlk7ItLpZ5FG9dorvLmISQI/AUf8AjKCdVOS0PpOB8Yh4dTJayRhCPn/xhYSdkmpRpHV03FT+3g4Ah1Kn3RMo/GPc6gxFFctGBXGLj1WpRNhY0B+axoeRpUCjenxtNn+cIubBIC8+fOG2qklA6BA7284XqSlBuFqerHGNMORChIt88A+bxbzRsxCsWHjHyRyCIbtOoTvdVZPsccov26woV5KBUg+4sDzhrMnBWz884B3KhUxqPuRnlZgpBRW+bwxNco7+o9baHnA3unIJ65rPQ6iSGzGo6o8Z79XMyCOkIu+saM8ho1AdwLJvvKtMiTgCMGh2bvnJEkbdRUHvzV4enMkcyqpKqf8AScfwzlux9sm5aog9ZrL/AE9rcE88jrGASMzkIWNdlsnKzljYN9dYKhlJtUeMTK68dfHnNl0UbUykLfPGeuUV8H7Z6SXZs9QH7UOsbMLQiTSSbVG0EA+PjJ3gnWQjbvQEcgZY8zqxFDn4OAZSDxx+POVJm15GhA0zp7djMD0azNro1mJqH26ykzSN8/bNEsvZN32KwURflYgL6hvdtH37OaE4Y7r/ACODjntmG5QTfHtzz+4UFo/NZqjObFBQRZXDRCwPs6F3jUjZiPbZr4zZfUMYQLXPPGFIsxAsgjbdHvEhWZ6VSec6IdPRpov6i8A3WatmNL0y93YHeDNKdHOlSQAErx+M2BDW5h56zqzHa1fpvb4J6xOlmZZAoQEXzxl+jn6Dh1jRQ7XQG+rGBqdOHUThb3DmvBxuplimcBxRHG1RwMUsrLEYlLbfArE5p0yZFhd2OzuufHGGBJvLhqDdg41WO3YEUE+axcjEN4JHByo3yG71q2UGhfXRwHZaEqMp8Eg9fONjnCEXCrE/OeAhijKpCqEm8rLJEzNuamNAng1hadSSavr47xsYsGNYgW+QOszbJY4YE/HdZA52qodFHcpDqxSqb8ZLHoJWbaqigSb85bE5SvW9sfQB4vPOrDc6RhlPVG6wsFaOe8erjY+mN1/OYYdcYS4UcCzlXqSKGZiBY4JOFFrGAKnaVA66F+MrFSZJFJLNF6axNuHJ4xp0r0N4qjbAjrPLrn07Cg8h5sqvH+cP9c06ktE63QG4cnIc2Nk/9cEq3HIK4GoDON0NM3kXRvFSSybtpBB6o+c8EkpnEZOyicqTMJtdBRwMQKJDA83htpBGRucBm5q+8R+rru7zxnMvJU8fbKkOTYbaZR+0gmur5w20hUg0VavjFFy5FKAfnzgtqZP/AExIefGVFZaE9GVTIo3XX4wJ4zuZkFjJTI9UWsDHRGeM+xqB8A4mXsKNZWiYKpb7YgL6JIK7T9/GO9bURvvFj/zg6jVtOKdQB8KMOzcZ4+jFQsNpRrzZNG4PPII4A5xKu5vkkEdZqrOtFHPB4rvLEeV/D3oGwotiPgY0aMlgtqzMLFG8rE+oaKpE2jbRa+TiBDK44cLR4wSF+RvoUdJqGFh19praCOcnfTSbtpQhu6rOhpgsLe+RR8mrJyjUTSSxr+mo+CR2MiU2jkJpXJIWNiOehhCBkN7GNd0Osu00WrJ3GmAayC3eAP1KuzFdg5vIuRkTKASC55PxWPRJY33hCVXyV7xy79QxDHco+cVPGNO3u1K8jw3X8ZVRclrocsQZN+pIjANgE2TkwlpiwANNdEYoywKwBnX3C+zjBNpK906Ano4/6c3bKV1CMSa2n5zXignDBnQN9xzk6Sad51hWZSzdYz9MH/bICwNfk5CrRHLE8FD03Nd0tjCg3ynbHG+49DbnRGn1Pp0zAAc8HrK9NQiZhyy/5wdG15GQfoJvSG7avHILc5sUDAn27bHIJyDXfVZBqioiVh4bdd4tfq7lvdAhX7E2f5zShIzynQOmNbmQ7R8DMj0jSyCgACeSTWDD9fKAqujQH/3nGt9U00nvkhKirHu5JwqXw1lodqNDIf8A0wAP+08HJTpZInpyI1P955wf16g2iSFe+xj01OlmKmaVxZ/btusN+y2ujn0w4pgc9KrhvcOuOsczmgb5/wCMxhZ7tRmWz01sWr8AHkDqsE99d/OHtAJ9185rLtNHurwEAGl5OMgchy9/tzIIjLKq0DfgnGNAEUlCPPZxXZmdVTLTqH9NXLcMOryY6g7uBdY5ULRIhB9o6yYgLJQB/wA51SR4WwdcVqORmZUUUQPnOe+omnJUyMwuhznVkdZF2Oo5HIGcqRfQ1LbTW3sVlRpMbB6unZ7YkE1XOGWmdjyarxif1DktRr885qaxigUrbV/kYOhGrEiud7HlRQP4wl1UkJIjmJVR1k8krmEKTRJyVAxewb/GZFHZ1P1XUxKEhcgVdsQcnl+oyage5waHQ4vJKksWvHWE0ey98Vn4++SFjo/qTQ2TfJ8Zja1p5CzMRXV85HKUIHtojusZCQaq6PPPnFGSoat/UKg8HwRYzypGyFmUtySCG6/jEsAu7wfAq89F7gfkZuyxTLNLqmEqo1sCaom86AZmVlYCgexnL0aXqADwEF8/OdiHTq6/Ni+8z/pSq6RHqGkVSt89AD4yVldje6m/OP1ysk+1uwOcmeTcpXMtnWK0C8siLuWQqx+DijqZ5JQrSFieLJ4ODI4EgJb+PnFE3ISSaPhc0TLtN9Ql07Exvdj+Dlmr12pT0pI2CxvzQHz2M5UcJMiyQhQh6s3ed2KGJ4PTILVlSRznvoLXah4oYZApUOgawerzkyaqcuTRJPVnvOvLH/8ATVdqoqvjOPNG372DEfOAx/SN4JXYk3f5xUgeOdb9v4OWOQzKAQt4nVRbwGPJj7++KZtqg3neSOyCrXX8ZiyTKaDE2f8AGejZZI/aar57GbGQo2iTaTwcvZUqEzOxfijt+MyNHY2I+fFZQY0Le3x3x5w95WEKoA/nnK9lWhPozS/uVl/4yaT9RGW2O6jpqy6HVMCdzWPjMncPGQu0Ke+POKMs5omkkJ3lmFeTj41kmC+4qoqyD1gSRuYyyr7VOO05VBTCgfubOQ+h0wnNL6zut1Yb/HGAk2o0stqxdL9wuw2IklMnG39vRPeLRyePvz98dGKZ9Lp4y0ay9AjdtJzNXNIkVMNsbCxQ7GL+nbl00U24kVXOM+ryTa/6XP6ZUKlGuiR9sx7A40/1EM5Cgniwb6wNNM0khsb2PJvxk8Wkcqdo9RwLI+Bj9HCTKHFAAjvNEdliFACkEiheI1LgOSVsVyMpl27iKa688ZNqkMgKoBuTncOjijSBiV03EHgCz9s2Xa1e7xhwA+lVgcc884BFyMLoj5yH2LDlG3LZFfOAXZquyBhsG298fGerb0o/nMmzyTSRAemzIfNE9Z6MvIxa7c2AQcFgoTgnceKz0fsS67+POKMsZ6rBbDEc/jGtqZGRVRhQ7od4godhsn8d3hRxltzHxVCv84E6OomoikkiAQICvuavP2xq6INKCGsC7GchZTEVDiuaH4++dOTUVKjwE/1OTeTVdHL2TSahnnKsRQNfY4o0APdaqevjBcqz7r/cf85rCidtH4wO6Qkjc1ksQf8AurHCQQgbS347wGV7BA/xzmFSTz/nIaQx55DRLAA87QKzBIgZbiXv3UavAFha+c8BQ++ROKZfE8JVm9MEX0fGMi0iKTJxVe3JdOGa+QAwrnKJy6jYjUKHuyOLSsGbUNA/9Pxyfvin1OqkXaylQf8ASoF4URWK3c2R1fWMBWQk3QPX/wCnAr+EI9YEsSVrju8z05Hr+sf5BGVNplZN9bqNVXAzIUV32v0PONhtiH1EsabHgSSu3Xg42ErqdOHQKrDsZswEe3Y1qWqj5z21dNqkkiACuP2/BxMhJRUL6YH3Jx80McUi+zeCt8HjB2pI3JHPj4zzo5pabZ4a8DS/R0bgRBWjQ+fmsjeT0CQFDA898DMllYARgix2RihbcEGsGztHx2rKk1jIiFo1IPddjPNrdxG9C4H9vWJjAU2Bf5w/R3i+sLFeJLsVJrZWld441Xito5rGp9RkUEFefvi304aJ2AYVkxDub6GVlgmP/USkAEgV3XnMEjhy6sDXNHzmqrFb6A7/ABniq3YIr5IxRYRPDVyu1kLV3W3GjWKUKSxBj2pXgjJG9re02PvgUSPaCW84WOEa6KzqI35WMqw45bjPRvJvtgu0+MkINA4+PdYA/wAZJ2DgkhyMyuaAAWzdYb62aRS7RJ17QF5zI7jdiUD8GxfGK2WjU1fFHN1ZwXQhtbqJNyybqH2/xeeuQKxqweiO8CSOdLZSa+ScGP1mABIUVQyOioaSyke4k+Qc1NSylqJXiiQe8EbSK554s4LWze0AD4I6w0aTZhmLP3xmb/cQDx+M8Vs9DcPjrNdPZ3RrKxoSpeRyiyEA9pfeWRacryRZ+LznrGyyEnvs/fOrpY5H2sr+1eCasjGzOl2JWWZSULXXVnisZ6r3TE31h6lIw4GzZt4P3yURPKRtZlyFUx5EfJVWB+POOjn/AE60irz/AHEWfxkXp6hGoncPn5zHlAT3hht6HeQNIvVUkikduJFNgjojMjjX1UYHgC+cRpWeSNyU2rdDHRnc0YbscfnA5Psr0yM0T2AAzcHBd/QqKYeqJHCoNvWGs8aRkqQDVUeOcMFJKcuPaOBibFyBNP8A+moBPQHGD67LHahSGPRUHnEfUNWUJVRfycmXVRspDRtYAI2+T8Znrs3SZ0VEMpLLGLBo0eDmqFiVmCEFfcRfWI0sUw08sotSBuA7N4vTSO727bWJ7+cTi9M2TX+qd7IxccCu6zItagsOj8izxnnjEczA1V8HCbYFNjjOlL0GX0CKXc5BiKjxzd5rvSgoaPwDV/nEvKsZ3cn4z0jhUJJB+TkX+DRqHWlLVZuhjYpzq9P7m9ymiRnMErCIkKGe7Wx3nR0WnMWmCsoDtywB84OiapbMk9SHTySRE2B0PznMGoIYsbLns9nO6KGmmOyq+M40ixGdiH7Pn5zPZvx0kFG6NICyKN3yMF4tOzswF0a44vNkTbCCAC3njisCHbtvv54yNaezY1iEgISq+Mu9VFcMw3L1XYyVKlJULx/acKag1DgV1fWRHQ0uoaQGJSdpPBPNfbH6aciWifNnnIPpLmPVrZpWBGNl92rdVcgMSAfjMtWYlpnF+oIi6qR1JNuWQDnj7jFKofv932NVlcX0qT9aquTtBom+cXO6xaqSFCSFaqq87p+jnVswR1tFbb4NnGLGrSBQeKux4+2BISjqWoWLwzuElhR7hYsUcEdDUBBADnaavKPTBIrnL9NBCdIVlQK5ra3z/wDjJHcLJ7QOPOcpM7wHwaQyVulQFugfOGfpk9+3ay+Bec6PXaWV6JKc+Rlc31caaMegd4J7J/8AGWJx5ZDX0RhBeZlA8C+cWsSOKUr3Q93Jw/8ArGlneMauJgWH705GVQf9PaY7NVFuU33/AMYVXY8jfRI/0yTt3Cgc+3vHRaDaB6zkk/tF3/nK/UTUbtkyOQeNvNDA1U8emjUkDc9gfGSYOTZ6SKloHyMln9JZioJFd4r/AKu0bkSKrWOAeB/nE/rtIZSNj8+d3WNNdmO+i6EQEkF9l8WRg6/Q6XUclSNv965z9T9SiWMCGNmYd2c8PqjMq+mDZFsN3GOxrRkf01olZROpDchiDZGFD9OQCxIN/wBwaGVw6waub0AgAqgT4x7/AP0qjeaF8UveZdErIZ9A7LtEiMSO76xI+mMhoUSBZN50W+pxWSkQBHk+cW+sjnKF4tt97T3gbxkTrpDs3I3XdjK9IsCrTIGP++ej1UexoygCt0Ov98xpoozSrdGzz3mujOLbB1Wg0cke4Ao9+4fIxUX02JQrGcKo645xj6yNwW9Jd35xfrhmFx0Pse8zZrjkBJ9MPqN6c0RX/uOYdHFDGE9a2Iv2rx/vlCNEn7lYg81fIGG8unmdUddiqK9ps1m7ZhJ1oSqwRKAgZiRyT5Pxl8BYEoIyEHn4yUT6IUvpua6N942LWITRB+wGZbscJdntd9POpYP6u07eCTxnJOin5AljJHedp51kjKSKwJ8g8DIl06s1tKAoPWK/S/pdHPX6dNK3DrQPPzlUH0g72ZZFaxTZbEsex4xIpJPFijnoYJNO5LnaDx+cbByl7Pab6aQ1bVodA85b6BQIVNtfjJ21npSUg64vCb6qmwr6X+Dg7KrHOgYgOAN3ajB1GiWSH+mQlf6skj+qFd39MMCLBvD0+uXVWZyUUHgKODmdmqDT6KposwHF0oyXU/SGDf0zySTyc6Q+pacBQLCk/u+MJ9at+wowug2SbJ6OZB9CiYgszB/sOM2T6U25vaK5Fk5TOWsP+oAvr3cn+MAsJoNr6ghfkA8/bG2Gzlto9TCxDxDZdBg2eTSGSySqnwGOdKSKGth1A2gCq7yd10asLleweq7x0ayn0gv+ggixKTY4AHnJ5PosiHYZEFdm86zaqARj02ZWUcXkM6TFTqL3A/6TZH5wTYNtEi/SGEq3KHjv3AdnMm+jkSbtOWKn+2/250tEj2spYqt+fOZPE8eoZ1bi7FeMbM2+zht9M1iEkxcXRIx+n/8A4/JLROoSj+6vGd2A7Yd80lrk0+s0if8Apq5+5NAY5NjswqNNolgSQOoNc8n84MciRAh6ZWHI23kg+oQSSKtbR8k3hSayBWAhHq/PgDCmA1tLo+WicxbuSPGJ/wCnlpC8TKyg/g3lEUsDf+upG4cFT1g7EMtRXXiz3l0aqQ8fTpZjcsg5HAHjEaj6fqIkV+GTzXdZVqJWWAeiWsLzz/nA0U0hG12LJ8fGCb7DInh0uokRtkRXb1u4w5dFOoBKrz5JBvOks0EcZMzKAR+cg1mtidSkbFuOOKrLNik30Il0syDmPteCDwc3SfT91PI1MDwt3eIMrlFViWrwRnS0OpjSEBRzd0crvoXkuxb/AE22ortFX1d4oaVInPqyKoX+T/gZVqtTI6syGvgDsZz4XDuQsW5h1f8A5xtoyk30UJpRJIVR1ru77zDEYxbptIbs+cSY3V62ENfG3Df1K2yRHdV2SbwyN4SEaiJC/ulssbZdvAynStCU2sf7SoJxb0buF1IHzgqqFLJIPxk5WZwn8Pek0aLuCj+cemllZVKBSWHhrOK2xsPczr96sYxTCkfEkiuvVDK0a/v4A/qAhSlYopO5oQud2ULpDMxYalWPfZyiCFX93q0F74ONmMmSLpNUz7RCRfFnrGQaJY5xHPKob47zoz62LTBWJLEjOXP9XEkpCxptPmslbHJlbNHFP6XW0cn5/GTTuA7RyJYI/wBsX+sJlLegCK7u8MzpKblhK0OCDlizJ5ZCT7pN6nxIt1+Kx3qrVNGlfbjNjfSAiombjuwLxrDTy3SlP98qHZm6JSrggcUKPWA0sW6whaxgtpN0o2SjZ5vxhx6VhRWRW2nnCkGxblJK3RHgcUawSokUMsZVlN34zTNpfUY7yx+BxmzavTxpujRQa/1XjRA2HPuPvGWLTIqvMoKnz8ZFptRHqGBUrvHPXjPS6wh2Hpq6jyeDlTGhssCyTgWNpP7x0MT6K+oVEqkA984o/UyYWiKIqbvaL84WnlEsyhVKA9+cq+ipyXRQIElpIJAzjsXV45NBqFk2sVUEEmz4xaq0eoDqNtH92e1n1B9TxCKA4L/OZNKcmbPotTESNu5BzYPeSSRsvDKVvm6z0k+rYhmkJCjbx8ZPvdH2n3fzmkDlJeh7ghCw4TrvvEurMQAexxRxrzetEp2bSOOPOUJDEVDspI+LxaoFOT0iFomUC63fnC9NVjBJFnwMrlQVarXPRyYDcOTeCpjKc1pgp6W5Qd5N+6vjLhLBHPG8MZXZ3uNnEGNFTdW0XwfnNQxsP3cnxWNIxlNhgkSlrBDdjHroohIqLIBfJ3Gzk8QjvcTYHQ8nHGTTJKWTduFECrwbJJm6nReghdpbW+BgJoROqPCWY9m89PrPXVY5CdpN1XRxmn1cUJKLKY+OyMN0O0yab6e6kszBfsRzeTtp5LLGhXXPedBtSrPueQOo8ZPLIPEgA++Q5yEjTSudqpz5JNDNOgnB9SQoB9jeNR2Ki5gpHVjM2yKCPXXdfQyHOXw0/TLQOXWu6ojMUPo4tqEOSea7/jPTPK6qr6jgDjjrExwB7IkG5e7NYoy3J+jSJpWDuKJNgP4zFXUyWA8K88fOPOkmVVd23buAPnKH+nNHGXDKCR0MbDJnLkGrR/3pKp/AwTp5HlDCOgPJI4yttMyEbwRiwlv5HzWVmlkVMESJUEwJI7/+cnRtle8ij8YccalCWsE9DMSFCx3sSPArC0C8cn6PH0pA5cUB/vgK8QJpWIP9pxkqxotEv7hdCqzRChW1v84pk8l2AZozz6Ib/wBxwlnAQ7RtP2AwQqKCATu6oC8oEECQC2FsRYrkZWjKyYI+oMI2SNdu7z5ycyEmlW/kYwiAA0nN956N0XnYCfvmLR04p0NCQ6lB6zGNhiZ9LEz7EkkUVwRVHNd/6tgBfkHDd42X/wBMg1ztPeasHCS9EsGnCrxKm9SSbPGA0P8ATZHkAJboHDVUutrhvuOMfp4lO4yDx0BiwTkDBqI9MqxxrbeT8ZW7+1WCKpHz84DxxOwKob+Wx6qiXa0fg84A4yb2EjXpXYAAnxif0mjMZIjDMf3X84MxdhwQR/jjABoEmxz/ABhdDg/QuTRxRSOnrkRV8WRk0UGnjJBllIPdAc5e4UqQ4JB6rjMEWmBNBmer242TUkSelAqjYHJHknrGeqfTCBV2jxt7wXnWOQKIhYIuz3ganVyTMKASvCjEKk/ZTFPGoNRU/hr4H8YIapAxW7ODCNmnDs17/JA/xmjVFDaharyt5UVNlc06vEBsNHgsTkC6HSKysoZD8jm88uoYycncD9s800gelqvuO8uixYGo0PrM0n6qxwKZecBdMysok1BZR1xnUGiSZFlhcMrizfg/GCdGkRBllRPPdZZBtMniZ/W9sikDycbNo4woKTox8m81tZotMURKm3fuNdZJqNdog4CI4/1cDCrNKckcRD7rBojMZzdt3jYopJ5zFEpJvknDOjaOUqffXVZ1szoSzMyBfdQFVfF4C+mL9QcePtnTk+nsEUg2Ctm/nNi0CsjDazGxZrgYWWiOLWSJJa2n3ByqbUGXbvlZyevODqNBJpyD7jfVjxik008agJwxPA7JzNoqPa1jHGFuyBfziot4Ce0UwstfWVx/Tp5gZHQgdWRZGLfRancSOABzm7TQK07CbVKQsUlEsaqucteNdOq2gHHJyN4U2xyAOsqi7PROPgg1epCxSOgVHDd2T9sw0as6P0qITancFAUKSD8Yf1bc0W3dYRqx+ngXSwFi9l+/teBI0DaBl9QM92t+cx7NJ72cUHirwxe8CxX+2MTS6iUEpExs+BhtoNSFUmPm+Fvk4Vs7uSoS/DVYND4zA/gnjHz6GXThTLe09kDrBMcKr7Xa/wAZNWUJJIFNnqAsLFcjrBkbatxqWtqr4zVRQWLE2M1rK0g3H79YIXfoep3gEcACucTI1SVX5zUjf3Cj+D5z2x5CPb9sm7CKSAADXxjUI/Fd3gmF1HY/zlEcSbQeeeecFFm3OIUYUqGNn454wFHvs9HPbgGCoOBzmhTK5Ynav4zdHJyQ7TpG8yowLAf7ZdNow7h/UYDaaA5s5Lo0/wDqOCEWuQOzjfqf1RdOKiVRwAeCawrejlJ2zj+oVO17dieSfnNjRhuLHr/jFLIN4L2wJvgYwKU1BnEgIKmxXJzbZtKjaIo7hZ4F55EEMTSM24g2xJ8/jPRbClgsX+Cec9PDLqE2MVUE9r5yK0B6sMbBA7NfPOMMhV12WAfg4S/THZbEjbBxVc/xgf1In9IxNQHe3v8AOBJoazKwAPtI5JHWaZG3Dwtcg/7Yn0JWZY62bj7eO8fJpZ0Yb4HN/wCnoZWToS3trnb8c3hFArKXflehV4uaMSqIhQW+jwRjYQwAhJJrgHzkWzzepKv9Ols93jAnpIEJLWaJHeY29N8QAUr19s0qxjFWzAclesQVsq0rhd6kGgLH2rGy6uJ6RVLFhz9smhQt6jtYk2gUeOMKGJmZXKAqDzfF5ml2c3p0R67WBW9GIEBD2BwTkPqLISSOAOsq+oRxpK7KxLMeeOsmaIxgh1KtwRfnH0dY0ti02jdsFX4ONVQEYsKPyMWELSc8GuAPONsNESq+LzcWEq9BxSAtZBJ6yyh6d/PWSRxe2yCOcraKRVVQCSeSPjMs0hrsqaaOMqS5Bo4On/oozE0a4++VCD+kBIRvrdQ8ZO8TGO193kjzWZOHsVOlFdz2WF3XWSyRMjE2CBzxl7+k2n3saPQs85IyvPIdiew8AKP/ABhVnpXkSoUCJAFUix5rH6X2rV9D/OMbSSxH3QtYHeYmnG61BN+DitdGZSvsbuVqNc4CHYSyqLII6xsGn3tvshRxZ8Y5tPRtW3EHrG/Rz0ZHqVWJUEIDAD3iucnn1CylD6iq4BBKiifzhuXWQxsm030fjJzJHGNshVCxo0ehhR0TGRHcHQSg2Ob85qwRrEC7HdyNvxgKsBlt5wFHN4z9RGvMRDAfNEVhRvIbptAZ5WHqBFVb58/bBn0y/qfTiKvuqypw118ZpGYVfA6o4lvqEena9tv8kZUCk7A1EZ0ZVkYqXWuT4yvSRskbs7gR1nLXSSahjNJKQGNgfGULI4d07RhR+/GaS0cZtNiJ5lnlaNZAGIocdDItTBPCv9Mir7+c9p2YSspiYyXQBHONlSbUSKGQbP3BQc69GB+jjMkAbcSb5xpKlmPDCqPHxjtDGEYIR7VHV8jFtGEkkVA25juLEd5m9iAkRUB1BAI66oYRnRPb+3w1m6wW02ok9zMYgbok9/bDi+kROA2o1FE+ADg2RLqPqQABjkAI8VkUmtZgWIkA8nq87g+iwLXZvn29HKX+lq0S3DdCiCOf5yyQOz446w7wBajzWMi1gilILb7yn679NSOWOKBSu4E8A1fxk30/6VPqNWBNEyhKLbuOM3aoFfsAax3Y7/ay8LfFDKdLOs+4mQxsBwR5zqaj6Akzkx1HxW0i+c47fR9fG5WNFYL224AHC0NjpNXEhIIAK+Se8P6drY1+oJGrcNYDD5OJP0LVOoPqxlj3ZOdH6P8ARxopzNK8cjV7QvjJtJBbZ0dU49IA3bcZmmjTYVvg4eqRnjPXfg5PGSzBRanznGtHeDotXTxN+2rxUugjaUSA1jImo0SePObJLtBodffMdM61a2Ji0fohw1EE2BhbSLDf4zzak0pVSQeBQ7wDITJt2uCRd+Bmm2znFRiC0y70h2Mb5JA4GK9NTql2kAM3GNdlHBBsZPJYnDACuOM1Do5+V2wtZuWUjbyODzkyb2f3UFGV6iB/XJjQ7SLo/wC+JkidALU9ZnZ2jjQp3IUhNwDmwa6xMchUkFvd8482qsoB47zySQugUxe4HsZpJszKSiAiyzTxspYAVdZ0EVe29xPyMl3mM2La+gBg/qgooWzE9DNHN/1tFiJCrHaos/OCYFDbk2geQf8AnCRVkjBAA/8AGCWAWg35OQbBMKH/ANQhj9sD09jkB7FcAjrM3KSPcQt8G81l9KXbuBavzgzcbTPGNuGLX3hLFV7qqrGZ71C2p+2OaQEc31WFHS7G6Mgrc3SG+brK5J9LqYSUlC1xTdjOYGbYFohCe8GRFJsKftjRwb/rQLzSNMyNft4HPjCRF+xJxawtvoAE5SsDg8kA1QGY2elOMUrNEgUAbbrjPPKhAAXnzi3jlUFtpr7YChnbgd+cy76Oqx7MeQGQIn7mymO9tDmhxi0gKPvc39h2cON6faiC/FnvOi6PL5JJsAq8khYsFHF15wZ1KtTHg/74xp2KcJtYHrJJJP1Eo2mieCD4xatGPHJRdsKroZ5k20eMWWljQlYtwH8X+Dnl1Uhr1IHUN5I4zHGenmTegqN3Vk+cbEPdw201gKytQUkj5wgjKfj4zKVM05WhpZCxsWT5zGATizYGLdSBxf5wSWuyTzmtmEkihZOV55+cxpGZjt5GAEVFLuC35zVWNgTe0X4xpmc0thG1ayp4/wAZ6O+/IxTs8f8AeWHgVhR6mqUxlj/uTl0N2rSG9qN4/wAYcCp6wZvcBi2WXrYbB5HxjdOp9UGVtu00BfeVGJS0S/UVrVbwAFdQOPtkspVmFeB/JOV/WlKrFICSbqhzxnKefqlY+B7Tyc3Howip3YxhOwOR9sWCCPjFRR6pgSVYX4K9YDyFSVfh/g5oVRSrmzY/Bwlm/qKGPBPP3yZS7kKis7Hwos509NoZEiGqlj9wPtj8/nM2TaRXp5DFpYyFtS5NZD9bkRiirZNWctkP/wBOQRTXYGcz6om303bgstk5JezldsgUtuqia/2xbkbSbq+rwzyDzy3j4wSm4C7FeM0Ko+th06aJysUMaow5AHJw0EbTkJDH9jsHGL3yaiXcvQ5o4jXauQS+nG2wUL293nJjGNujpHYVCSRo4P7Rt4zaghDXS3yR8Z86ZpiApleh0LzDvIFyMb75PGB04ztHVpN/Tn06MOdpbExTMJRsEYYdbVGczZvBLN0OycxRs5U18ViPH+nbOoOonETRqCDfK94brp1ktYQrg/xnGi1s0TgltwHFHOishmT1KoAcn4yOcouIbRQseIlv5zRGoJIAHg1kkevhVmUu3xwMb+ri9JnDA0P2A8nNbM0M1Easisea4Aus5wCMTbIoHdtiddqjNMHUFQq0AT1knqh+WP7ecFo3hZ2NKkZlAi1Cm/hsLVR/p5FInUsT0GsjOVE1uWIoVxmgo0z7XBkoFrOapg4o6jO/pEPIpLf2lrxQjcsGVBa/C1kTIoKsa3E8EnrDYEgkTMCOwD1lQYv6dZkR4lMqgsOwB1gHTCThV2qPnOUzugLI7AkfNXhQa+eJSWf1FHG1ucKFpo6SQoqHcq0OjZ5OIUhGIaJiD1d8YK/UY22l0rwvH/nM1f1By6hHQqRyAOjlsKZ0Uk0scK+wkkdAWQcclSRoZYl3AUOOhnIi1rRsHKxk+eKzq6ef9QFZvPx4zLRbQOon0sS0yx2O/b1kh1cO4lVU8cc95z9RMsjOtclsmUq/G3rNYik2dWWeWQD0wiMBVXiYxKwalLfNYmA0KsAjq+sW8pquB+MVosLKWh1KqG2lU8X4wbmRieGrimGLE7SqqOwG3585rS0Lq74ysF4ymBZGLAaeMgdiuMx9UFG4QoDdXt4xX6lh+1yPkYPqHu+fj5wHF/S319RMu9F2kDsmsKLVyLJUyKxA7yNJttB2tD3mpMpv2VfWVBizoSanVivaQL49oxx1jxRGSUX8fnIQ5aM2xqurxbSOYWTyeueDhiNBtPptVLuaD+oeLQ4RfRaRqKs0nHNftyZZSkpZVAYnsecdqjBqFSiY3vkDGgeSCeeCcWje9vlMDT7dO24OxPG4EcZiKkKFAqgjtiLOPhqRQX4b5GSCn7GSySoBKKII/bXjGJMhg3NSE8hScRJJIJvTWZiAATRwFkVmIolwaNnnDE1R6ZQ0m7chIHze7EyLbbn9J/gEjjHMVJsiq6xDFPjg4jggZYgVACKAO9oBzYdSI12tHGy/dcJ1oLtJF+BmRIvpF3YWvNHIw9OjxZ2NRoQCbAuh/vlitsCmYjddGznOZxISAbbENuLi6ur+2VWaxr2dI6ktMSZFpj7ecKYN7vTkBPbU2cnciqCf3XyRmLrRGxAO4nKixZ03O5VWSL3seCv/AJxo0rwf1UokcX5GccaqT1t6ow4oKDlkesajfTcEXycqYSVdnSZtZKpQkWQCLySSfUaaQholH/dVA4r9ZLHBIEZt3B/jOfNqZppSGct9ierwSJKzqSa/UMlEqLPQrnMMmrba3uBHwe8jhjJBVufkjCBRXOy1IIoY0LidPURaqSjRalvnI1j1JLD0xdeRnl1OthNpIxUjgHnBSXUkNJ6rp82ayphTAMc6GzEALqyuedlMpDwgP9uM2PVTg+pFI3t8HnNl1Wpk8K7VwQg6yHF/TfSQkIIjGfO3o5iqi20itIeh9sB9fMWANErxwo4xkX1GXbRKVd8KLOQ1IcusEYCrGp+9YsiYu0yxhQD34ycynkkEg/xi/wBQ7tTuxW+ryoMG+yySaVjuKFSOCRilnYMTsUmueMFlLC75OYYSte6lHdnnIsB++UjcqbQfIGOg9VgwLla7YnoYvSySGNwhPf8AAGTa/U7SI04YD3EebypmUtlE+oWV1TcSB29f+M8ZYlk905K/NG85Tal2UH47OJExc8k7hzeVHTFH0x1GngVSNU4LD4x8Oq0sdyvqgb+eznyjztKoVv2r4rC3ltvDEV4wcRUT6eXX6CRifVUAjyveTmeGSxCyUDwd1Z84HNGlJHk4fqFlOxqI6++VC4I+j3zpZux0TuByZo5omtgaPQIvOV+omZEO/n4sZ6bWSMadyW/PAxqjnhZ1HM1Dcn81WbGrElqYKP4zi/qHdvexIHm8oGulZ1t7UfbEHCjrEzE3yQcLeoItAx+2cfVaotJ7Hur6xUWqdR2d3j7YUhSa6O4dSqn2pRP8Z79SrcsnPz3nOj1zvKPUAlUjgDvLhEFXaoIv5OVIy7GfqifaiGvArBeebZSkBvjzmtqEgQhAQ91bDr+Mni1ciK/uBJ8kdZDi2bKJ2IDAfmsJ0PpqByQOc8NUTGXMre1fjvJf1BaSxbX3zkODK1mnBNP1x84tpZpDbSH29cZ6SZkk9pBodEXWCZW4aUjgeBiGDMZ5HjKbrU9/fFpGENheccmp4pZfb56P+MF9Q4ICji/Iy2GDNErAcDbt6rxmMEIAoDm7rm8KKVwpdkFHwwGY0jXy3FfGIYMq08sKIVdCQfjzgsdK7bmiCj4GIWS2A2hl4sDjGtJHR2xBfizmfZrFnvQ0ixMUa2r9rYnTwrHKZAhcDsMeMKLUoZKaMUevzjFdH0UikU1gnnj+MrYOLT2FJq2aLaRGnPLGsTp5Y/UKerGb8sc55H9RrbgGvzmhe6HVVYzWJbOsNRpCu31h/wD4msmfUxA+2cEePjEobHtFCuAOMlkQSNe091lRUdRNdCF3GZLPYrkHFnVU20TK19EHIVVSwAHH3xxVSaC9cjLEmilZmXtjX5wvXcCxYJ+DiHR/TjCKWIW+uKvOimn3aa3Kqyi7voZlsEiOSWWRRuJ485iHa4aqbrJp5Z1Ye+wD7aAxaa2dpP3qT2QyjjGmaxZ10WeRg+3mux5GTlWViOBRxX/U9YoveB8LXGI1n1GefiJUjDCjtHP5ySYOJWhkLbU4F9XwcrBdmUBLYc0fOcjQayTSX6lyk2BvOUP9bdHpYlUj8nKmWJ044EmZlaFTQ54qsTJGFB2Qg0eK4yGL6xIZSQgUn/bKR9VBG30kvvd/5zNMdhet6KlWgU/YjNh1aAc6eNv+cim+qzUAsCEeSReJ/wCtNGxPoRbv9O3IsZHTmmEvAirm6JyVz6iiMIFAPQxf/WJ3jcJFEhqrq6xEGuml1G2VYyF8kbb/AMYqwcWdOJ0EQR41ZR184z0oPUA9AqAL/ce8AalZNGsgiVSGI+N2NWUyKHI2gd5foK+ixJ2CheLPg5BrFkeX2rQ8AYH6spLSqKB7+cc8/qqGBHHfGS07NODJkaSjdmvjCSR62FRZ5Jwk1pB2wqEb8XmJqZHl3MSvHgDvLKw42ihtNMyblToWfxin0iygFo1BH9xOC/1BtzKWJHivOTCWQudznnxg50bj4mW6T6f+nnMg2oG4Ju7H2zpymMRstgX5OcUTyFdzO1eb6zHkfbufcwvg+Bg3Y8bOi6xSbEWQblHeZqYNNNGsTlWC3RNZyzIxYg95hNkAf4wyZrh/S4aP6fGNkkINdnycOLQ6KdiiacKvySchj1Eiba5A7Dc5WuucqNiBX8gdNinZzcGjSVhUKrmyPnINQSdQbPNDOhrI9u1wP28bcGZZf0qFUAfvjg1j6CMqlZzJdwonon5zQx9Mms0xSSSqFjar/u8Yw6aXcbQKPHPWB6FJClZtpJBocZ5Q7L7F4HH4zQs0jenRG7ycpk+nn0VeNvcf3A8DIHJIUmldpApBYk/250GZYdG4Rgze1TzxmaVG0ukkLBSQPPkZ4xVoZX2Ft4FAD/fE4uTbo57bBYNj/wA4CK6MxLAgH2mvGUJod6+o3t2/5OeaBQrR+k5o2D4zYkjh3O5V3AWSMUiqxIIoE9Ed50dPAqhvYzV+44qTTqIyUDFz4AwochKxqLJbnwwH3wd0RfauwMRzXZxyRO7BSrJ8kjjNP0tjNvJRvg34xMuVCWqQjbyPGCi+kKJ7PJPeXf8ATqB9J0av7Q1VgfoJN25xyPPeA5IkL2a5/JxZgo7g3BzpLpFUglju65vnA9DdqC0osf2jqsaDI5rKSygXS8jKEQszEgcdE5UYOQR5HRxfpgE+3m8DVpgspTySDyKGdfR3BpYxyCVux/xnPouoIH7SMtBM1KOgB3kzEmcfUlW1DtGCFY2BXIzwUVuO4fjKp/psskrSRSqAf7a5xDabVLfqBmPwq5aNKXo0G+GIHFjjJ2oWeT8Y7sBSGFfI8YEjAHiifAyNpmAXZApT1ntzBQvxzhrp9X6YkELkf6a7wn0OtjAYqACttR5AzI2jFYkWe82yHUjsZ6Eh2QL0TVYc0bQykMQR8jxiDBCEkDf34PeGqLZUfuB7vFEE0STXeLR3dqhjLH78ZD0XKWjQheb5PziSTdC+D3gJIQrCUrG6j9p84P6mIiwwI+/jEFVjRZN/750PpzpvshePnOWuoSQHYwJ+2VMjQRqfJ5OD+BJqrKJoVmZih4J4zAGAG1eu6wUYxwjZIu48+48YhpZ0PtmiYfe8kZUlWyxLDEg2fk5krEWSACfjJP1cl8lPxzmicy2N63/zi7JSiUAAjBKLfA/jFpKKO5qA/nNYe3cGXn71kGSCkHAJ6ByWaTZpHJHx+cojIUEuQeOr84jaC3hl8g4mG6dnPGoO/cAeRxmia0Io18ZcdNDv9lqM8dDAUGxyPn85HTOLIwQ5+wHNHNWOMGgB+Tjj9PmjJMTqV/NYA0E5BUbeeaJ6wHJfTfUCgheeOMzTy75kBPnr4xiaCcKoZoxR+fGUxaaCBiyndJ/qPONmG4pE2tlXTRc8lzxksMqCMFqH8d51J4odQoWZbF8fOSH6Npme1k4HjdkjKlQEGsVl8gfNd4LalPcqbi18GuMob6TITtjcKoNknGp9MRU2ObB6NZWatAJqGdK2gsRgeuf2MwBrkHNOnk0rBN4Ze+OsWOWJEdKf7shtDYWUqxZvtWCX2OVRivxR84oQqfajG784Sws5pQAAeWvIRTSkvbirHJ+cLaAqvYo/GdCT6e2pgIUg7uy3OLk+lTQMGWildecNEp/TCYytKRwOsU6kqeRx4AxkcUqggQmgf8479MzD2oSPP5yHJE0aAkly14bwqUa+SejfWWDSSbfTZeBzgvpkWg0i/wANlozkL+kadk1Eiu/DLz98i+qQt+vbanYGdSAw6b+9ma7vFalF1EnqIws9k4Lsy2cb9K12WKqfg46PRw2K5b7nK30cpsIVNffA/Ragmm2jjsG81ZZMnkRAGLAA3VZpCCOtxDXQHg486KagxrvkXmxaTUSG2CqB1z/+MhyI3i9/AIVuOcDUUI9qIt50jpZ1of0nAvzVY39EzxFd0ag/3FST+MrHI46Qn0wy9dUcCSEqxUjawzqT/TZxRjYOvQAXnESaRxtHpuD5sWf9shyIxEQRwRfxi2jKkru685030EjSAQ79hHJahzjoPokjsTI4of6R3loszjKyh65PjnCJJPA5/wB860v0hd39MNuHIuqwF+ktVyOEN+MdBkiAKy8gkZ39K7bYXZq4H85Gv0lyoDSBVU8Ec2MrjHpgJ7iqilGZaCUkySZrlJFm2sYOxShB7J5xzxEm1H3wQjgUSo+bzNM7qUa7A/apW+81IyWG0AD+7CAjvaWphzzjIdzEhaHnk4harsRyknPz84qZt18DKjGzDlbAPeL9CxwSbPGBpNCgVUed1Z71JGAobSp/cPOUxaAyEkElh8eMGTRzoSY6kU811xjZm0xCEnkEkfB6wZXfeCCB+cYweNgrAhrFDv8A3zRGx5ZCAemIy2FoWN49+7k+MJmkYHonzQzWGwlWX/cZiqruQWKp8/OVBkqFwKWkQXyT1eUSoyaN+wwo1XOO0+mji1SuWjKpzVc/bKJ9QsmkZHi3leBt7rD2Zk0zjEDYqqpFcknsnPRxO5s3x/vlAKNZEEn2Gw4X9V/2qIa6L/8AxnSzNibmjACqbHRrFelKgPBJIrLFXVgEiSHgeWOa6atUVmeAKejuvKys55l2cdkfGei1A9UCmJJ6vvK2ikcniBj37TWHAqQv6kkS7x1RusrCzf1MkcUaHjYtceMKSWaSJSUPp1wazNQyTe4imPdY9XaaBIBKq0KBrM0UZUzn0JXPjBlhUyHbSj8Y79FqYpGsq4vhgayoaSRlvYaI7rNaQ5WznUVINdZ5EBbkXZsnOmPpjuu4KawR9OYD9pytEvpGY1IsD8fbBEKq25gHseD1lv6JlUhlIzP0n7i1k1xgOSIFg3szBlHPF4DxlONp581nRXR0TwQD2DmnT0TtBORZHMaSwEfg4JSOQcHL5dEGo7L+TWJb6e8cfqohrtj9siUido/TT2kgkcHBRyVJNArybyp9JqJItkC2askisUPoUrqVm1AVe6X/AOcBcir6fIkv04kmgJDz8ZTqNSy6dQi7Q/Z/1Zmm+nHT6MQwKWQcsx8nK9VEG0Eawpvs3xmZfhmH/WznRIWANeecMqyKENhvjMT2Wrbr8AYczNsUlGB8kjvMHpb2AWCkggjBvaCfH3zTG7kbF/H3xg0Go6ZQB8k5UTkvZOrq0m5jyPnrMBF2AB+Tlsf0uo6kb3/Izw+mRMCJOiOiTWNHPkj2T2Y19wXnoZ71CVYe6vzmarQiUemdoCjinzFjcADZ0PJyx+GlNezRQ/tAzxYBuR/GEVN+2JsZDpZJT6kiMFH++FGnJCBVmu//ADjYiWmUeDYsYfpTsWKw1z5yiHRy7Kbsnx4zVGHJUbLr0mGwAg98rif1qRijHIw6JyCRiWoGv5xaluQxPJzWjnxnVH1KFu4yoUcXhfqY5jtjdWfyB2M5oQBRu5APXzgenGjeoBTZUTidj0nkIobbHJOedaNBza/JznfT5pW1aopYhjbX1nSeNFUyN0vx3kc2iYxe/dI52/GVjXxLHtIZQo7+2cszOy7yTV91/tiJJAzgg0Ks384yo3CB0D9WT1G9OGk/NZr/AFCCSMLtYE9n/T/85zY7YtwP4w/YGCk7vmsyjo4IvSbToCfVLfO0d54PpevWZU75W+cmEcLgkSba5pjgBQf6ZZQGPDE9YmcEWR+kWoTEeRam8KQCV6iZ2FdkVlcQICBxGdqUWHN/GKM8SMbYd/tBs3lRikTw6di59wXi7zbSzcq8ccmsasiySOEBJ2g38Z4wrt3MoCnmzjQUjH0rNyHUgHvdxhHSvGQHkVgBxkWrVo2bsL3d/wCMboJ/1BVGJPhecNi4rsqigYwszKOOq5xD6rS6NblIDNyOLyppF3RxOxB5sDgZ859YBnnZdu0KSFvs4rfZn/DonW6NQXM3BHgYtfqMDyP7mVB0R3/OcCNyn9N/ByiFRI9fuJ47xcRpHdfWJFGrRbnDeTnv+qROgAJQjg5zYy8JtWodYRgamO0mhfGYGjpJqIARtYt9vGNf0lCssahiO6GcW9pBu/sM6aXLp1YtzigapaL4tYyUWYhOhxgnWRF//UDA8cLxk53Lpq3VeIDbyVKhluuPGWJmyiT01kEsIRFHB4zJJVlO1hHID9skLBX2m9gPV4LMd1KPxjiaRa0DFPckfHV/GY0pjoKUH/t+cl9RyoDlmP3z24G1AuuaxxLZWYnkuRlQsO7z2yMtbwRWB5A6yJnYD9xN+TgOWJvr5OFColvtLUNigHuusmZS8h3ScX2cWzlaIWyOji3d2YncAD4HjLSJQbGvIAdhfcoPBwWYBST/AJOBs9tWCfnC2WpbihiWCNAJ4Hzxj4otrWw8eMRGivIL6PZOV6bTj1gFJogn/wCMGZaSGSJHBEySTHk3tA5v75IgV2P9ddndec3Xxlpz3wecjp47FUCfjCzovGmWhUAFMSM9GYmJDMRiAjUCDxjAFVnUWbHBPjC2a44msR/azV5JGOgSMuA81A/C4jgdnvCIZhx2MbYPxxOpN9JlAuN1r75MNJ/V2idaqybrEetO1KJWP84JNfN9GvOSbB+NFI0U5LEOtD/uvjMSBrI9RSa4IOTMWKWzN9gcSHdAPTNH4IytlxI6EWmdyQ7AHsc5p0IJbbuv58HITPIR6Q5YHs48aiVk27q+QDkHGwnimiAuSz8DnFjWsDV9dk4Y1csdLHIe76H/ADmanSiR/WZuW5IGJiUaGerJOOKY/jjGPDMISqKPmgMKF7ViV4UcV5wP1kqDbv67Fd4bFRsUsGpmTcqV44zz/TtQL3MKAs2cKXVySMCel6A4rFB2lRTZKnmyMtjiirT6SUoAzhfimGUELGpRtSu7olr4zmEspO1sAvu/cCa+cqNKKOoP04Df1bNg2LxWpjMslpqF21zZqs5+4qAwJBuiL6zTPGsjK0n9QePGVBSOm7xx6fb6x3N5BvELo4iDL6oH3J7OSh4ip55HFj/4wV3Akq3tPJw6HCyv9PJMRRU1xwcYNFLQC7LHm+8gWVwwCEjnnHLORx1XAyJ+Oh36bUgjog+QcCp1tSDx98VKWZrLX54OO0DsZwDyPO7kZWD8egvRnPLEqKsXijp2LE+qK85dqp4wgrkg91nMkJ3ghiDzeWQx8doa0SqoAfnLNMvpwt6jIg+C3f4znW3Bs8YaknnDKzfCkWIC+6mWm8k/twDHKSfTcuo7NdYpJiRlGmjZpgbNDkgecUzMvGkiSy0u1nKkmjY6zpQ6zRxExksR5au/4wdZNBLp5JIhUiLQJ8k+M4aAwsFckk84N32YUfh3m1UTNaxNXnjJ21WlMlMrn+OLxUc5KgLRPzjI2BctxuPjNKjLTAOqR2CiKQD78ZokicbQlH5JwJZHjutp+5HWRqW3jcbFnceqybo0oXspkkVWoFhxdEYr11ILc3+MNd5jAUBwOgeTiDKATQF3VXhcvQ4x9jNyMhctt55B7zN6AX7geuBg+kGWl5fbaqMUmnlmLJNKECf/AL3mqZn+R6NGe3IxkUKSvtEi7R2w5rJWOniIEab2r990L/GNSaIKJBGwcf2rwP8A840GihPQjLNHKzUe9pwjK8/UpYLwBnl1MKqrMgAP9oq8wTwx3GAQG/aMKGhqaRnb2vYIvnxipYZt/pm7PjDGrS+QwI4ypdckmoVgoVFB4PZw2VIgbSbb3OgoYoxKo3Ej4yyRIzJ6n5PeImjaSO0YWesdlij0EJm3H1AoUXdjDMS7SY9WNw7B4yIIyOQ5vx3j441rhRXnBuhUbGlZwu4yqV+bwZQIo1aWRffwAOTh+hEQSf4F4CRqbsA38DDIeMwwJ5kKjxYwHgHhwR81lTKo55xLqN26zR8Y2YoA6Su5FP4yhdHEx9sh66K+clEjLLtK7i3RUf8AOW6c/wBTg0B3hbNqKFajSpDEHdmH/wDTkzvHGpYSdePOWa2ffHtCFgM4jSABj9+srBpejo6bUDUSKiy0x8G86E2n1MUQqYtz+M4GgkC6tJGBoNzWd7V6qUyigCijgV/zl2VUSFphYLHjjjCiZ1u+Qcb6il1YELu4OMmIifbGwLHnq+Mt9BQH6qQKVK2PF+MWrkNfq1fn4zwmkZv3nrihWY8s6Re1wAT9s1ixoo9NntjqbFccHvJRLqITu9w5rkd5k8+o1B2yE7QOQPOJjDJe6V2rwW6yUWWJU+tZ6BUAjnvvPb5QASvB6xY1LIPeRbdFksnNXUkpuMjA/wCr5yphiE08lFCo6/kYn1WU+ScbLqCZF9zHxYxfqlSCCSerrFJliOXWziH01X2n7dZ0IJUSFNwIIHX3yFWd0syGj4ArBZ5AaMjAA8Vg42SRmu1ckktKhUL0QOTg6XVuNyupcnoV2c0tuP8A6hC+DeaAOG9Ug+ccdUFbLodwQMUVGPgHPapZXgqN6e7oHxkiSDdW8AGwGrrJ9Q7xstsWNXuPeZqmSVsoWfUlFSiWH7mbMaVWO2Wbr/GRpKdx3tZPnHiVJBtbb7R/nFUbwo9JDGys4lDbe9ovEoo3WZCB8kHGKVAtTRHNYG1uwO81RnFFMWmQSbZJq88Z0V1MUSbV6Ud1xnKBZtoYdCgcEO6krd4NEonUk10YIIpvwO8A/UqNiJu/jOazH93HPf2wWdgaBwo1iB6fILr3nvSb3bVv5ynYnADqfvmenxy1fzjQ5onZbA5s4vad1+cuGnL8bkqr7zP0ql6ZxeBZIn0Erpql44NjOnqmMMbuE3BxtrFQR6aKTc1ll6N8ZU5RxYZSD98mc292j5pzJHYVGP8A2A9/fH6WKPa76gE2OB2M6/8A9Hvtl3n7Z54dHKtM4Uf6a6waNclnKBXkgV8DFhkVyXPPxlx+nwgttlO3xzhp9P0YU7ls/wCom+caNciIt9jcieoo7PgZt7hYoCvGWppIYv2MR5rBfSaSWQOXc/IyJeREwkfb/wCoeOxmbpLN7t12cuOi0rgBHeNvnvFjRekbabcp85InNejNJqiAyyKEe6DfbLQxlhVwysAfdY5znfp0A2mdj3zXeOhaFIhFK7Fe/izlsy3Eg1uoYiQEk23QPjF6HUsky+mKPV3nROh028WxCOOq5/zjY/puljAO7dR45q/zlaFytHpiXlQsCtgXz/vnN1sAhmCyyFiees6squ77mo0KFYjVQLqnUyubA28dZJmFpnBcR8+0k1xZwYlMLK6nvgX4zpn6TKWLxyRtGeg3Bw9P9JkliYTugA/ZsN/5zVmm0JjieYKqncW+3Wdv/pbxaHb67CQLu9vnI9Non0unIGwuRRAbLpZp1gOxLLLQO7rjOUvwkz5pt24m+fkjO5o02aJBVnu/zkh0ak3Iyi/A5OVxorRFFOzaRVnxitFJ30bMm/SuUW+fGc5FkK/uIAOdWIuqNGHAvsjzi306bb3c+bzSkrBdHPCE2R14w1Q7ubGVegOOVF9E4Q0ku07tt+ftmrRWRHd5rvGEbEqucpOlYCg6/fjCXSfLr9zhZWc9iaDBSV85jP7QEG4+AcvmgZTUe0r5N4cWm07IWM1MByAmVlZzDTPZHvArAKLRWvP++WSQhZmAbcPBI5wJtPE0YouH+RxxlYponC0vAOePJHtrjGpDFt/ql9w/aRhewDaou65PeSJyXoRQDUGIzpKFURtW0EdZMCsZ/YLwzM0tllGTMNleu0oLidBwwur85zzCzPyCcqTWSgAcFRxRzW1HJYRgXmUvptTZJ6ZNg8VhLHusjkDGu8TLZU355xsc8QXYIv8AJ7xoeTRM0XHX+2CyspHBB/GXvLFxujjQgWB3iJNYSpOxT45yqw5GhGw7gAfceKAwZEKmgba+AeMphnUFWaMD4zWmgLuzx7WJ4AyFeQlYOBtYV57xD0P3KTfjL1mgZhvjLEfJ4zRLGj+osaE1xYwoV5NHMKAJWyn8gk8fnGxFmIWqA/nGzsJZPUdFJOeimZBSRKPnGi5NBppXkcWv+3eXGKtnIBAo3khfUOt0RXgDFb5GN2SPGRzcn7OhtSGIqh3szc+OMmkhsmQbiB4Ud4tGkJF3x8+MZHLJETT8XR84CnQHoKo3PYW/IwXWYuSsb0o+e8o1CTKLZqXwbwFlZVKk8nmjjYXTECObkmPgdjvFlJA9+Pg8Z04T6i/1FAs8EcYMmlijRZDvKk9g4WbTIIlAbc918YjX6SIasShlEe3oHnO1AujZd3sVuqYcHIl/TxSEppkNG7Iv/GKkYlsRDE50hYrwD385pNAcHKWkQsN6+0+4KBQvzipDExtdy10OwMzVnWM0lQkgk3RHHZx0cW6xtsf+cHdYJjDcfOP085I2hAfucic16BjiAmUNwL5+cpMa6ZZGS2vo3iGcMaVaPfGGZ7XaVHX+cjEpWBuaWIRu1KOReLlj2Ee8NfPGGxvhxQ8VmKINv76J+2DVnTxyUVti0piV7PzeEI3YlQpv4w19ONwSSwHPVZVNqdK9OlhgOK4GVMX5UnolEZjl2t3lcRdQzC66NeMmDReW5xqzQhSGtlvx85qgl5E0LZxsmuqIujnPWZDe4gk8A3yMvaaMPYuh1xzhBtPILeJT8WMnGzipURLqIUXggsRQrzlA+owpFsjQiRiOfj+cLZpmreoKjoVWCul0am1Uj45xosrME8JT03a2PRvETaYAb1c12cfJooJD/wCqwP4BxqaWAIVYl/ucqHL4cuCQxSNu9Rlbvbxno4y+oZHs3nT/AOnoFKh2CnsVeKTQBf2zAD5C8jG0FkKuYU9M0y7v8fjNdGcH+owBO6j0TlbfS/dazD+RjD9PVk2TTEjxtAwsSGKDj3ttI+ThXsDKrcXXXedeaHR/p9plbqgFHWcpYI1v9zfBusk7C6N9MtX+NvnBlLBowwAKirPJyiEdbsYVh3XtJP5ydlYoaeQtcg2G/wDOEkZEq3zz3hblZy55J++NR1Q7lCn84AHLCEkKr1g7SBxxf2x02sZhtATkeB1ifXCkMxB+2KYtipdORfFsfg5qqVUK1cDv74Q1MVlqIbrAYwk3R/GT2SlRs00SQopUiTd34IwkQFVI584pxE4ti7Af7Y3SNEre/eQvz1mWjamhsqs/tWvmsQ6jYSTTjzlEssCsSrH7be8mMo3WELDwCcTIiCT0iVkJNngjxlml2SbkbcWJ4o/+MQ2w8rHtPnk84/TSppmMm07q9vGVCpKqDk07AttD8muuvznK12ik3iRU3ENzt+c6c2ukmbeW2n7YsSs6sCRQ5PjKgyRNpNA4Ks5Ciwdo7OVhXaSRgDfPF+MUGKNas1/ObGx3A3uY3d5VQXYBYMwQdL/GU7WaEMCL64wY4lCGkBvzj4Sigo7UCf8AGV7FE52hTYs9gjvBAFhXPfPPjK209AncGBNisH00II3r983aGyci23VuXFOSx2hheVSIooI67fgnJ1i5ZlZV3Y2Vkbxyq9FwSfk9ZRKnoqhMik7Qa+MKXTewXLRv+0YU2j0rRbQzkmrYn/xg2isik+oKLG4mx4GHB9QK7iEDAirZesqT6XAFreCvHIGIP0x4mb0Zowp6BBP8YZIbRvqNtBvk/AwWmZasmvvhzfTppCJDqixAqmFCvzin0mpKLF6qEDyfGOSYaPNqAUIB5P2z0czItspH5xifTIlW5dRuNdDxjjptKsFOQ5/POVom0LSXdJdc7exmyMBtVz4xmmXTwq9btx5UHAl9GbUFizID8Cxg9sE0nYtlX06oc9HJiab7Z0RHpjF/6pB/5yeTTRj9sw5+czR0XkROHIHB841Zmbs/jjCTSsSSCpA83m+mOrUfzirFyiC0orhz9xWGkik887ubw0jjYbV22e7NZj6XkhWRgOuesbMWjSF59/Hg/OYw3EkcfjPCFfTKl6b8Y1Yo/TO1xdeRlZZIVppknnMKxMCBdkjjKf07DljQ8nI9DqVhamXeWNep2R+c6WvsaGUgckVmL+GMfTOc/wBW0cT7Iw0jfNcZNJ9cI9qwKx/xWQvAF3BmFd2OcLS6Zq7LFueB0M6YoDqaf6ikzKHgKKRZJ+cp/URSWrIyDyV5rIol9NHLi9gr54wjMxjBjIruyKrM6NKJS+xRwWI+awY5ITIVLNx5K5ExZxbNZ+2FExHmm++Fmn4zousCou5u+eBjPW0gj3OCl9Db3nN9X5rBlG8A77A65wLAvOvUA1GCPscS2tjUgmA8+LyMCyDdfOERalq64snJG8EVR/U4mN/pzQNH3c/8YUutVkASIAfc5CiKkZABLEkknNp2G7bS4hgiqOT1mAAAb4+2WGGGOMvJYC5zIbVgVNEc3nW1QD6DcVN1e3zgYlFJnOl+oRhwEhZlHmxjI9ak8u3btNeT1kJRFYcf4zQgVr6HxibwR09VqUgitdrE8UOcgP1SXda6YBPzeASKHyc8FAFVwcEOCKIvqSNG3qwkUeNp7yrSSwauOoldW8gjkZAAAu8rYs3nQ+kywiRwg7A5++L6MyikFHGobmX+arPGbT2d0jfgL4zNRZndd37jQvJZU9NiDRvmhhIvHFPssEWmZSQ7Fq6rAkkhiAVAzOfnislDVySRmkGUbW3AA3xwczZ140HDKN5LdD784cmqjDKAhYHIpGERFcW3OLl10UaWQSesVsHCKO7A0UpUrx+cyTVRIp2gmu7ziaXWvqptkAs/+BlQj1JY7o+PB3Y0YxjfZWusjWUFlJFf5xOpmijDSFm2/AHOcv6i7aR1MjbbrbtOcib6jqXcKsp3A0AFHH5zSTCSifUoYpFVlnZCf7WXGlqACynj9wrOXBLAkcYLsJGNi+bOLOrnch0QpGf3EismgUYtnWbURrZVTZHkXeGHgeAMzWSOCMgibZHuY1nQ0qwSaVZGF1d35zHo1OKRGzF5FVACvyfOa6ktYXYPPzhSlVkb0xtXwPjAeRifnHYKKoH0WawGYHxzmDegYOxJ+wGHR23XOFsHN39ssh40xSmWv3UPB23nmMwH7r+PbhVzx1eHdijyMsiXjQgmU/taj+M9/WIJvgefnH7VLX1h/wBMcbfzhmPEiS5r7v8AIx0cU+00wAPYxwdJG5QcdVmSC2u6HgYZs0vFEARSgcyf7dZjxHYSC1/Jw1NN8398Y8gERXDJjhEhRG9QbtxB+DlhZFXcVW6o2OsAsu0EUaxcoDsdpoebzdtmXCKCl9NptoBIP8YyOC5AXtQTXeDsIcOaoAY+SUM4XqhQGaZwirZrypVKrKK2isWuoWKBah3cHk94RUk+LPQOG2n2iuDmdHbjJf1OoUm9jK3IBXMeYzFdsUa8c0O8oMDBSDxuxLwEBlCgff5xtA4DUDBFkKLxxhrLK7eo+0vGK67GTpE8QKsWNE/4x0NfqmUdMCOPxg6OdUwW1xY1S1fIVesfHqmSEDaGX/S2RLA0TFZVoj5OATIDuUir+caR1xRa6RklzHS/6bxZlCio0Wvgi8SZztIJPHeekZCtIzEjvisdBirHLqkUENCpYdNgtOJXB9NFHXGTMx2X3WFujAHuIY1xhQtRRTZjbggfFZsUhMpJIUV/aPOSsa6N5u7avXOIUijUN/WBRhYFWB2c8kjlLY834HWTBmVhfIrGKw9S+QDloKHiYAbZED389jNiMBtpEI/nJXfdJQofzj4ja7eOusqKkMeIS0Iq2nwTyMQU2NtZKv8A3wmBT3f3DqsojdJUTcLI45yObiTJpyQSesWpWyN9C+6xmok2g0wCluBfWS2B7S133WZs6x8VrY5njVtrM38DADRswUswH4xLElShHWYVbonLJmuKJV/9Op4ZyB3jF9MmwxIyHY9VffeUJGQQRfAxsy/HEpiWFlZjKVro1d5vrrfHJ6+MkdSB0aGA67IvUJN/GVjxo6UeroU4Yg/7Zn6mILtRSa+Vq857zWm4ngjgfOTepKWHYvrnGkZxOok0Zdhv6PkZqbZJAPUVh8A85NCtrc1lfNYLPHvuJCq/c84N0K8dnVXQKytuk28WObrOcxVWoi8JNXIZArEtfi8OeLcfU4o9ZI5TjiafSWAyswQKOb/8ZH+uQqRHHvIHBJq8LXxmTSooUkb6u8j/AEojrcb+KOTOkIpopinkZwAioB2DlZ18PUumjLDndZFj7ZCj7Btr3AXi5gTz15/jA6OESqPVRFtoUKbsWTzmbi9mozf5xem9No6ba5UWAw6xLyI8zFQVUcGur+2bMYq6ocJQoPqIOD0Ccu0GnGuT+k5W/DLnJYliDG9fnOrpX1GjiMzstNxx/wDvGZ9GZxSKT9Nkisu4FHA1LwaYCNCXYjmsyfWy6jSWz0RV/fIZGU1Xj5wt+zUIJ7GrqEZwHQqoP9vxlG/TbdwLD7GjnOtiCarPEEDvKzo/FE6cfoO3Eho/IrNaPkjerEeL6zmh2B4aj98U88i33z4GNow/F8OoIgQLIJPx0MH0T020Af3C8k02ucEIwG1j48ZW8hEEu0D9vnLs5tOL2LeWKPtW/wA4LfVNHEQAGY+QBnGnld5GLsTZ5rEM24g1VfGNDR9HF9Y0zginT85R+t0bcl7bjxznzS/1FuqOCjSK+4XxhiNH0z/UNLH2zc+AMCOTTT3chT7kZxotkhG5v85QVULS8WaA+cx0awOgJdKr8ykr4G03hnW6RUZUR2Zf985xalFksVHAxMsqrbFaGVhhReNQJSTsr45zd7D3bFNnwc58bvZs0vmjjxOWobWoDu+8kyxRS+vjCldhDAfPeAuuSthLAfNYshCtMOTiVhVZAQ3B6BGaUkD8ZZ+riJAEp/kY30nlTcq2PkdZEI6Yh1r7/OdMIyaKMIxS73ffFsw40c5pVSQgiyODR4wd7EFyvtvxmKqhgGFj5H/OZsat12t1WVnRQVbKv6LRBiXBPius8IYGJHrbf/dgKeOP98x1937cEyfjQ/0IoxbzgePaLzDphKf6MwehfPGKlkdjtHQ4ArBR2iKuK3eTjbM8aorKeltSgwr/ADiJvTiYggmjyRlTlxS1d8g/bOfMVOpcK3t8/nExFWyjdCiWiFyeLJzw1IVtqxCxx13i1kMdEfxhrJ6gDEivIzNnTFI9+tWto0w9S6smgMWdU0UirKqsjXyh5/3zWRfUNA0RziGmR1IY8KaNcc4J/QcCOdZX1XowMPcQtXn1EuyPSXN70RRY7zkQ6aCKYSsC8o/u+P4ywTBgdwJB7Fd5to55bs5DlJJ2ZKVCTwBxWPEYEnrBgBxQHnPTfTdPI7FJJI93JAPGYNH6b1HOdtdMt1m3sotJmbnAMnQbAjJXm6H3yn9IpUD15K+CvnBbQXtA1JsedvnObR05EJLELSrbfnFNKR2GYnjjxlA0D+qL1XF80uUS/SwyhvWYDwCOMqHNEXrqfaT0cbv9Q8HjzWYv0V3drmB54PXHzhD6ZqoCRGUkHjmjjSLNGmVY49ho/BPjG/0tp3ODY4AxJ+k6l2JlkRAOaBuzhj6PKSGbVAfIA7y0GQIIRufnjKBLGsUihSS/X2yc/SdQKZpkFHgVxWZ+g1Ba/wBXGAOejlQuaAmn9Iotmz1QztCR3+nblQszJ1d3nNTQp6hM82++PatCs6UMixRrHGtKornxg0YcrOKzWwOBLKI1H/xnXMMVllhVSDfAzzosqhJEBUGwKyOnJ8ONDKJHtuAPnLo2ZhfpEp81lIijQ2Ik+OVGNV5VUbRQ8VkZ5Pw507L+nFAKb5vzjvpkRjVi60OK+4x7F34q+PjNCOAODR+2JlzbVD5oFZg/rBSvk5yX3WQHbdZO4+c63bce3jPNGuznaT9xmdDGTRxI5pY3ANSkHq6OPTUK1mjGw4Ksb5y86SIgl0H24zJtLppIyGiUg9X2P5xdM0vI0c+SVJFKuPcovcOKzkawHb7Hrm7u8+mfSRjTKDAogbsKeTil0v0+Hj0BzySxJOS0L8lk3/8AH/Sgjbe6mRgCPnO4ArLYH3yJYNKh9SNIgTyKPWWK4jG0miMrOUu7RL9Q0cU2mf1Y1NA0SOR+M4Mf0tRKTS89EDn+fjPp5CJVKVuv+RkbakQMVEaV54rLfoYySWz5rUab6jFIV0isqKfcNv8A5zywagbS6Mibid1+T4OfQH6oVv28EcGsz9QZENwqL6pc3sMkcyGCeakUlwPN9fnOydI+nESpyK+OMxElWIyeltD/AB2c0yTxIA0bBb4vMk5Weni2Ss9Btw89ZJK5Varj8ZWZpzdxkjzYvB3IQfYQSecyk0bzTWxERdlBshAfPnGTBVlqNtwB4Jx51IaPa1AeAPGeaCJhuDFcGmbj5F7J3QmyRR+PGCvuS1IYf9uXJHGiqLLsO7GYumh3kqlEnmszQvyKyIKQNxAAHzmvfTVz5vK/Ri53LuHwxsZs0cSou72A9ZYlyI59lDV4XqgqAbP4xxhhZ6Uk/FDMaNVI3pyfJ8f4zVWY5KEBqbo10MO1ZTwd3jKQEk4RApU9+DmtCG3MKP8APJ/GGI8hCQD1d9nGpyxZuu7A7x8dwigrKa53dYlpqJAIZvBHxm4pmZTTRr3Y4q/FZSBzXBvo/OKDPIAGSwfNf+caG2DlRtX5yezMZY7R7ayke2sFpwGK/fs579SGcEOoF13mTSxP7VCE+eRmKZ15PqGKwI3HrMkdVHYrM9Ox7FA47vEuJOAoUr2RikL8q9BJ/WlUDkX4xkykanfGAD/5wf1E0cQNKCeqHWL3M7FmYUeecaOLlY3XkNH6hHIHNZzROqg3f29pyp5WQgLICT982OTUM3zXPWaoV5GiUzCVAIwWN8gA2M1WBUguL+Bl0E44HbnvFTjTMxJiBbyaw9muQQAq8nnjxhJAS28gNfycEwwsw5lX/wBrf/ONjQR/tLMSOmOaoORMWV9P3EZgVZADdgG/5xyswY2pK/BwSw52JRPfGQZo8KUc1Z6GKkmjjJDyUSP8ZQH3AK8Ybb0K6x+ncb+IFqv9OBZnMjjCBWEzO9XTfGVRgX6h7y7V7TQ9EE10BksYhsrLGynv25XeyUkCULniyRyMyFikh3Gs1pGDewFQvVYuR3kYuVI/A6xMylYn6hJ6WoKyAqh/a1cVkhnVY9ytuYdAec6IlZ1KMNyn/ULwgyIwIhUH8ZnFG15XVEcS741aySe8cdkYAdwPjKPTickqhQHsqaxTaPTvJ7tzH7tjQ8hO2ojJNHCTVIibyQb4q+sqj0OlUhjGTX3wH02nDEiEX9zhSHkEPOpUkyWzDgA9YCzJtp2IGWDTwKhDadAT1xi20elJ5Qj8EjGkHKJkaNlA2jvjycBAA46BHk504Fg0yB4kUEeK5xGp9HUMGeAWeyDWVhmvZgkCIAAX47yZnBam7+DhxRIrFmdyl8Ld4QjhKE7SXY8k91g1ZpeRISlbwQaJIq860hWONIivtHxkken04KyvC21TyL4J+cc5L3K60CeKyRicrMniT+mbO1ST/NZPIgDknrofbKdTJHIIkRCoX9zEd4naN5JXcCeby7GM1FUAYIo79pvzfziJk9QvHFt3gCr852Xh0SwGYWK4G4i8hklKPuR1YvyaH+2SF+QkXRsw2ytsY8jb5GT6gGJ3hB3DiiOeM6P6ia7FXXxgksLIVabsgd4meQ5npN+4MOOs6mmaSfTKshsk0a811g7FZt9AkDj240KzkAXf/GRSnkUbE9B02e08g+c5e6iftnRjmloqjqV8g1m6eGAylyVFffvMtGvH5FFUc9WscZ5lbrOwi/TlcF1Fji0NYudNF6txOCvww5wSOvMjlbLoX339sAqTYvrOr6WkdACnR8GicwxRxxlEhVlI4J7/AM4tWHMjnxaRyyMK23zZy4qSXSva/eAyslKV4GbHMytwB98UqRwnNyZzZ/p/vIVgCDyvzk0WnKv/AFQaHfGd1oodU6+sKbreprjNOlhQAlWKDjk3lbNqSo4bL6fSGr4wnBK+0D71nV9OAsAy38XgPpNOLBUi/jLZZo5BX22eK4/OYGYfIv5ztpp9Io/Zv/8Ad2Myb6dppqJZhfdHvEM0c2J96BQwu+sbIFifcPepFEVzj/8ApMLuPTLoB3Rwv+nJG1epK3/GVIMiFJKUhjXOOh3WCKr5zoQaCAgb1ZwRyGOeb6fBto7lB6AOc6N5ilr7X+M1I2ll7Cjq/jGelEhqNSx+SbwZA/Qpc0oA/L8CZERvTWWwOz850HmiEIjSiGFtfNZxQpLWaP8AOXaZkWA7hyes00ckznyWHah5woiBJbLf2OXPGkkdshVh1XnJwqC9wNno5dnRTVUzGVQfavf+2FR22aAGZasDZI/GGrQqoBQsfk5UXIkqQoq39qnFuDwCKPkZeuo2ivRBv57zJZl79EBsKDMxtwCktuIAzn6nSPHqTqEY7GNlSPOXGRhRMYpusySTfEY2UURmjmnTskbqz8YMciI3EgB8g5q6NGQIZ5aB46zB9JXc2zUML+V5zONHXkTN/WoJtllmPBPjDqOiVZTu5FHC/wClRxxgK5DDz84g/S/fvE5VueQvWGKZZ0UBSKN3eNVwAQCRY+cWOFNZqHttvX2wtnZwQRVGHjMRAg3Mfb0KzN5v7eRnv7b/ANsrZYIKzZ2vY++FuvtuvjjFhbH3zwU3d5WywQbc9HrycJGAX3C684shr4zRdcfGNhgigSpGKCgn89Z71t9VwByRfeTkhqAFYYUlDR92FlighMzSj9oFeca0jKooI3NHE+mau/4w72LwxFjnFGWkbIDKlpQPxiRARudwQFFteErMrexufzntU8rwHgtR5A85raOGnIAaiOyFh3LXBY1RzPXmI5ICjqhk5lUDkUThLJuXavJ8Vkd1FIa+ok6DGj3zijqmQ/vND5xYmI3BQbqusD0mUD1Dtv5ws1SHvrmLBrP+MH9e4J97m+gMlZnLAKOvJwvcDZI/jAsfhU/1d4kFQUSKF5M2onlkLNKw8kXxhKWAJu/gVeYRI4IYVeVko0H6OtkQNEwQMPnPRJrQG3y7Frkhu8KP1NvDOoqqvv8A/GeMZC0HJN9AcZqwUX7Gx63Uqmz1g/mmF50oZY9XpiGRRIvYH/Izi+htfu1q7+cp0SSRys4PsK1WHYTSSHavdpwRExIccZw9RKs2oYybi1hbrOvqVDwli1FbK/nxkMESshaVCzEjzxml0cY9kTCRgY4i1MeAfHGUw/q4lU223o22VRaWpS7sCx+3WD9Qf0lRVkCcX5rCzpX0Wuu1aTgyOWUdIOziPqX1TUGcMoEYC8ngk57Rf/UamVX1CmlBFCv4x2q0kcgA7rzhdMqTFfSdc8+r26gGSJiBTeDn0vpht5VkCr+0DwM+a0MYOsTaCiKboDus7TzehCzNICHO0Vmuzm1ug5tXJEtlvHJAxEmsdh/Ud2BH3rESzI7ALbHwMEaxghXYT475y0dEqRQN5I2naPn7Y4u1BVah11k0cygD1KQdCz3lLyIBd9c15yoAQrbgwxiybRRI5PIOJeWgQDZ8fbFl2BF398ixsqeRudrBa+Bi/wBTMJDt2kV3VViN3utSQCObwgwu26I/2yoKQ4IxUk18nGRybmPqsXBFCzk0mtiWM7Wo9YCzWtowr4OWhoNJkilYIwDDuj1mtqTLRNXfeIcIzMYwzE8/c5nozBb2+Oa6AwF1WyybcPTJPDDvE65p4nqCRdhT/HzgeoWRfbwB/nF+lJK5G/alcg40cl2Jf6nPJpvS20SKL+Tk8YZFMiswPyMqfTqFIJpurzxT/wCnEag+eduFHdV6FJrNQQA07XXW6sJhNqUpnYqMEadA9tdgcHHy6gafTDg8niskti2kg44FSge/x1jQEQluCK85En1FNQ22tp522fODPK06Uki3GaYE9/jN0cHNsrk1qx06qTZqsk1P1aScBdKT3RsfuyaKAm9zEuw4UHmsUWHCqlsOBt4OCSBnQH1N/SCSR7NgoH75BL9RlZ6b3C+uv98d6Umo2pINlD28Y79JEFHsAK/74ppFi30c6IyTSbmta6IOdvQSsFPqOSf84hYlugvPisF0liYbQQSehg3Z0UKVHUkVlIdRQIBuvOCfqEOmVnZQ+3gArfODENQyCKUUQOiayeeBr/8AT9vZIF5mzMYpumULr4GQSbUZTyfGIl+rQltscYv5vI5FgU8mv4yZtNua4xuBNDjJbNuKXR021bGH1Hk4rgDjIH+rzg7QaHzeJCMrgM1jraeay2DQGce9ASVrd2DjSRn/AOC4frMokpi2wimKnnLtN9VeaYRIG2gUNxrjIT9MdVuNaF0R5x2ihaKQOtmRhV/Ax0FfSv6h9Ql0oBII+DfeKb6nqH0y6nlY7rirJwdZA0soJ3FVHArjI2hG/wDqWwPQ6F4UhSpWXaf6tLLIW/dxRA4GMbWuyh9p44sDgZyhpNkzqJCrJztH/jOno5WOlaOSMsoBpgeL+DhSNHn1odNxkBI6rxgJOzLYax33eSPMYbjaJWZeB8YKz/IoDsDKjSro7ug1DGUIwDI4o2OsYw07SuUBBXwM5enk30UO34y/SowiJYfu5wr2c5VdGIGY2STh+kvZ/wAZQIwR98CmFdZnZ1VVVGMoC0Sb8c9ZqRx2LWz8k3mbPt3h0VPV5NaBVfRky0QVjsea8YOyOMFyN64YDcmqs3zgTfsKljXxgrGSTIGO6UKBVtlXoemrKFO8/I8YCorTH37a5BHOVHWGGYAw71YUHYcDOjPPHbFvLKUEdbVPhVvAmmZG9OIsyHvcODgaqdZJ120AB4xPrC9m4f8AaScDuqH/AKhy1Mi7R9sKOcKCWVSOvjJixI7DEfGeIsDgm+ftkTSKZJNPJwE2jzXOIdoYypA3A9kmqxexiRyScFg1Ma+xGAYIJtVEXAERoD/V3hetTkqoBODDGjRWQDsHGAR7i4IW+h3mmCUb6GPrHLsVVRfX2zBq5ww27RXfHeLcFXBLA7vjGARso4C/js5k3UfgUWojLhXi3fO01jZdaI1HpQIFHRPORyRIRuiJ/wC4fOasbqh2sWBNkVmqZzeJSrJqPctKQORmEkClsHJVdoCe1PXIxXqvuLXfOWywTZ0ElIUi1seTximmYm/UN/GIabZ2oPFnB9YMAx8eLyZtIqTUShwzuSPzlDaiD9xjINcj5yCPdJuCpyOeDnvWBBsjdmeixTKp9UCEEY2d3R7x2m1yrGEmXcP9R/8AOcsyAgk8VnjJuIQcE+T0cuzTikqOtJGgYEAjz33gSMUQyEgkmhmW3pxArQC1npImki4JNG6HnNejzasXDIwcu6gZVvjCFqu/t1kdqwrr5w1KhSoNVmbOuK7Mllf0wyuVUfesmaWbr1DR/wC7KXNL4OIC1z3fxgdEjI43sBSb8c50IZJJImWTkj+7JY2W/NZTp5ZJHdEBKlaLeBmkcpmoiKQzkkj4xcuoXcbAofI6z0+nk/SuUf3CjnJKu3sYMef2g95MoRTWzrR6iAEKYgWI7HWH6pcnaEH4Gc2NlhG0luObIw1cbhbdnwcDooo6kWqNFW2kn4GJl1LkVsTj7ZD6rICUc5q6gs3KkH5vC0OCK0li7CqSQbvo5ra1qrbGB9l6yJeLZSbI5vrBLlWPPPz3k2S8aLZPqMg/Zt/NYK6xzuP7vPIvI+BY8fOeD0rAdHvM2bwjR0ItarP70XgeBjHngkUEDffdrVZzIxRBPIXk4bahVVjt2r9vGaTMSghzTosoGxQnXxlWnjR2ADH57vOKxGsCqoJa+CDnR0UUglWKvdwB9s1ZzlCPaOjIuwEcG+QTnNeWRnK7vb8AVnRnIkA2gAkUw++QGro4N6DxxthfpJpEDbxZF7T2MF1kgpG8jurxxPrE+k5Yjwe81fX3ftPGVFyNdku/cerObZABIOPVJgxYbbP2xsnqxxB3AA6JyoeX8JBIoam/xhIRYoj+cqWCR1DbVodH75PICkmxtpbzXjFIuX8NF2eQf5wbAIO7jrHRou4qHCkckDCMW0gjaxI4yxLlMSNAQC3+PGNdBQ2C/viJ3nKj2j+O8XFLMX27qHfOVGeQr/onaL2t1WC7xl6ALbewOsBVWRjcvFX+26zHiie3MrWo49vjFE22jAlsaYBe++sJSSD6lr8ZkUSoSGlBHjjNgWNJKcs9n+MrMU27INTodR6hKEOpPXeTnTaqMWYnI+wztbY45BulDhuQFxzSIOVs+CDkbUpHBjh1ZYKkDj5JFZ6ZNUZgnoSH544zuKdxC7ipq6+2Ln1CwgKAxY/OBpSkcUQzs9CCTgXyKxkcLO5CoTWdVdXCEFq/I5rvPLrYTuCqQKqj3gOciEaaVOSpr7DMaCeXmNf2jrLhNB/a7ofknjPBkm4SVb+5rEHKXwkRZH9vpsD5sV/vhehIgsr38G6ygxOjFSQfxzWENO7pYIv79Y6M8kiX0hf7SfxlERVIGBQrzwcoVGjgJ2gnqhiFdlDCRgAegT5ytA23ommh9UEAWR1k8GnlgjkDg7SPaGFHGy+oZrWRQPlcfEV6aXaT5I4xbVBFSXoBBQUcEkdYOo0XrFYjsLXYJbrC9E+oz2hU/tcN1ij6HrDZODJ5++FIcm/RRF9KjjJJlTeewMZN9O2OQ7qErg2DkczxxzAMzAVfBxLfUNOZAAsjJu2khuScKG5Ir9FdOnpoSXYdgePjEmNpYzH0QwNMOMujk0rRqJNy15vxhTyaBtQsaajmYcKD+6sVIy4yTtkY+mSwRpIWDBuOPAw00MkUZlZFAA8GzjvVgRDFudiOtp6wDql3oohY8Vwe8zlR0qT3QoQbxZjPHk4X6cSOdjKWrmjeVetHLA0RSgPHZzNPpY0qZDtq+Mb0ZbaZKNOZHZYzuYLVUa/Gb+kb0t0pEbDgAnvKDq107Ghf2HnEamcSruIodD7ZWP8AVCmCrGeQQOheCXSRjaHb1RwAEZrNlcoLRMQqllv+c1ZlxkLXQ6OalXep7vd3hLpYkcF3KL8MOcbIumXaqtZGKkeOU7gbI55OZ0SUqDL6dWPplmCjyeM8dUHj2KtHz98DfCLtR81iPXHq2IqH/dxjaLCTD3IfYb2jxePjm05AQpVcA4rcp9zKoA64xrelFsZUV93djrLIuOQ0QxsrbWBI7+cZ+lVRt4uuaN5IkmwkhVAJuq7ygTJNyRscfHnDI04SS2LOhDEl6HhRfJzRpfV9pjHt63eMeGogs3NcZvqxKP73554ytgk2c2f6eAbXTrvB4vo4L6EvH6noqh8jok50WmMhuMUPBbk4bajcKdFY42xwIR9K3AyNLsDDkKcyP6bDCv8ATAq/POdCLUQgFZEZAR8XiJacARkqoPZPeCbJxfwQ2lG8sTx4vGnRFkDmQCsoRFkCgRhiBZPfWL1cwYjaaBFmvnC6KKcnQkafTRsCTub/ALThNII/ckY56J8YClKPz85kjnoEGhxhkjb8U37PNqJGa3A+3GbFqHQkVYIojBUkmuyesJELuQtX1jkvhnhlfYT6CDVOJYiEYn3Lmf8AS3QMWcbXPtbvknCUekWD7ufKnNkmPtEXCr4u8rHGV0FL9M08aqzWHv8AcB/4yiGLTiP01JDf6ryIyuQBuOYu4GyxBPnM5IeOY9oTGCfWDD5rPRx6ZLeSQWegoxIQk/6h5zVCEDenWLmXGygwRS/sct8AHFS/T4WjW22sOdrCqwk2LXtAvBlYsKV6yUwfjaRE/wBPhaZmaUKpH9mDFoY9pjfUEJfAC5e6r6dkLwP84uBIpSVfdfis2csmRf8AS6nJWQPGebY84b/TY+wwBPjKw6QsAUoX0Tnmm054BcbjfK5GrkI00MWmkLAbz8Hxj1c/qA7DaL6zwaAbmLWa4WsOOaPcA6lfxzkZ2+ylnWOPfvDDogd54MsrUCLIsDESTRtaRKQvyRi01D6dix9PdXxx/OFOjSbLFjaiAh9tXYwzqYI9piUg9+/m85jfUXaQMzg0evGYuqbawWMEX3zxka2VPrhE5Ud1d4hp1dhfzeJb+oTS8keDjI0pgHscZUZeQaxIxLqdoJ4B7wpdTsQIvLDMkk00SW7BHTx/qxBaOuH3Ei7AyM0Eiwn9/t/HnFssPqkxk8/6h1gn9y7yQO7IzzK19VkieS7GqkKBWVjyK/nHiH1CAgvzWJCxJGCy2SOsCJg0hAdkFeRiP9PZUNOTyKJv9oObLpERWaVgn5xDmOEdux8lRgJNFM49RZQL6IytjTHNCrRARkEHyMSdJIBYogGu8x0Hrf02cKPF95SzRogZUN1/k5FUkSiAJQJQgfGPdNOyUOD4vrNTb6bblAvoj5wI4gwJ3UBySfGRluVhx6eLk0Gvus8saxHgk+eckfUrFLtDFh8jjGLqoWIsOLHnK0ixkxzqkhO4f7YH6bTg7tvOeWRe63LV8ZjSKBu23f3xbJQl6Fr9NVlYtIQfsOMnT6fLuoulA985ak+16HOGWEyngggZlNM01OPYWmSHTQlC242SeO8BtDop3L0QTx31mKeKrnDV0hG9gSB8YtGFJ2Ry6DYpSJ1YXdMeTjfp/wBO4EuoAD3wmUDVacAyemefvgxazTte8yLfxyMDf9FjqhO2l31YByeOQR/vWwcU0ySMBscfFnCO0AGv4OJnFgOsbPuUsL/twVSMIysxJPkZRFIrGjHuA8nNd9KhX+ia+fnIrZM0Yf2xkLQ6Y8YsRzl9oUWo5s95RMsYAkFjd4+MSjPE++wR5OFI0pSMtt3ICtXIsYehC6dZl3hTIQfccYyQyS7+abnEMYgzUSoB8DJKibk9UdKNIVhLNMGJHQyd1jttrWfA7ycNGTwTyfIrPbkBNTf7YmafwXqtFKDuibc1dE8ZPFpdY7UyxqPzdZWZZBWxywPkYSmQmwtn7DrLQ5yWhS6HUFtoeIjrrnNOjnhDHh2PwcsjDIQ37jhT+8g1WFCpyOaY9Qov9O/8Ec4CxTNwIHBvOmnA9x58c57egkosQAOCOcMTXJI5w0epbnaoHwTznn02rIpY1H45zohxuPJPzhwstE7WLDsHrLEuSRyl0mrUf+mee9xx8H0p3JadlUeFu86BlRzToaHlTWJZwrAlcqBzkKj+jRMwqQceR3l8OnTT2UYlxwbq8QJAo3cfH4zDqE3AMjE9mji0wtscZP3yFQCQSoHYzlGQ3yrXfVZedWLHpoAPk4Ek0QNl3vyAMqGLcUcxtS0c/rREhhznX0Gs/URNYpxW4Ad/fOKRZoC/tnR0ZOkUyFTytV8Y9oZ0XqwUN7gLPnsZMYiXJLEjv3HgZkjpKtsK4sG+sX6iKtlgL4vNwOTGiJiSFsj8mrxSkLuL8sGPeJfUeidqsSTyBkp1W513H0755BF5sKL2KRgyWTu7B4r8Z4TMJV2vuH9pro/GRiZHFHaBfFnv5wRrgsgRBuC9kHJjR3jJujWUqFYnxiiY2Mj7QFCUclXXGSBjFTKOwfnAOqLaMj0xuPBOcGqFbdC0BZmdQyr/AHUcYbYUJCCeARiom9NbZqH+n5w2AlUleBfB+32wPRQHqSI97+V45ysahSh7vz85C0YoC7/PeeCm6JIYcisipDj/AFZQFDBvFdY7TTOS8ZJpT2fOSRzAuKbaB+75OPk1W9iUA8DrGzNWWyMRMCpr8YuWZizAXtX/AHyUSSNJuU2RjHlAQ2eWFZWKiHSqoK9MMzajFaHI5/OAZh6dqCQBihMNokYmz8ZWTia6MVLVzdDF+gWUMrFfdRHzjHdVSyTXeDpC+p1IccRL88WcibSR0IIik1sWAz2q1DIxQEEgcHC3bjR4IyAsPXZTyxNnB2c/Gk2GDqmi4Bodm6xbmV33DYD9hWNUEH2t/jCaIqeQK/OFM9Gjn6tpIvcJNvA5Hzh6DUs1xzgOw68GsHXRPJHtjAJv/OR6WQjU7vTY0por4xStGG6Zn1c6hT/QDJZNlcT9L0OrfVB5SQnB58nO+npsga7B8HGxKA4JBPPAyydUWKuyTU6KbaTG7X9jitLp5ojJ6hjYO1/tsj55ztSx7Ob5IznSOkSlpG2Ac84W0aSi+xGqIjgZuFAFC+azjT6XVR6b10lYFWoknn+D8Z1tLr01WoYLGxRV7brPfVdMdaqIRwASfAA/85uEa7OM5W6QH06QvporIYsP3DLVJVh+ci+nwso2hfb0BVZ0f05CW7Bfyc5NbO6etgo2yXcOa7++WamlDADv9v3GJgVQA7rx4AzzNuVibHPF5pLRxm05JEhCx1Y4zTqAUWP0wVBvNADt9/v5zdlrwP8AGKNtEzSoLJvcOq6GLGpYMTsLKR2O8fJp7JzItOUNgXj0VAH+pTGxfg4QHt8WPtj/AEtq7iRZ8YUWlZgxCtYF9ZirZu0kIWz4PH2zQpuz/jHKttSjnrrCZRu2kURlRWJVdt0DjFIMZVjQzCQtd2ftnnAAtrBvqsaYWugCGPA8ZsAYEWTeU6eASvVsqn9x+M96TLZK8DFBJr2W/pW1EMb1TL1kbbkYoF5ujePh1shl2ftQcAZkm31XLMDz3krs5xpiQCKYiiPjrNVqkv8At++aziq/3GAsW9mdn2qPF5ps3r2HK4l52/tHg4CtxzwBmgNQ9v4++HCN0yLt5vqu8itUb7vRb03ILUKXyMXJCEgLHsGsoZ1LyJe0gdfGIZw0ewmueCfOD2cU1lZMRXfnMok49ozxxmJp/eWMwonkVnPE9L8sV7Fi754wxIVVV8Dn85pQ+oQRXgHwRhGMj9ymqypjkmrMSZlBrm/nC9UGiwBvv7YIQbbuvGOmCpCqHsc18fn74oHQpvTI/wBOCWB8Xno4y7ijx9880MiMQTQJ4sZYtmc0meCkKDXGNUFqHeJHtNMc8xdm2xML76zOLNuSqxrDngYIrm2r74oakAhWBDf8ZjSmwfTNHrKmVquxwAa1v2jkHFxgrNY4HnGFdkALCmJ58Z5GAYHgD5Od49HinWWiaXUq0hQDcFHfxiQytRuh+ecZP9OejJC3fO3u8kaDUi2EEhHxWWzpFxLI2XYCTZ842R/aDYHxnPjh1DHiFz/7uMZ+n1e/e0dUKoHsZIXRQJlrgLZHnx98kaVpWLsTR6B84SaWWQ/tJrHL9Lc8+o1/Hxh2VqIpZAq2x5H9tZ71pljqmbeOPAGMXS6iG1MalfkHPNKYZhvFVwt4dG7TNX1Au7awocnDeVhEWayPBOJGpCzWJNyVdHCl1qJD6bxgsTZ45yI8kkc0ZR9o4/c3nFNIIwVjGwDn5wG9WRbjhYqo5pcLRoGBL7g3xXN4WySimEZJHjDMeF+/eVBQSpkcgbbHH2xUsElARqDfZY1WMeJ1YccEcUeM0kc/JKwmc7kHHC4XBHBxTxyhtyxkggVWeDEKPv8AORqO0NJ2qOfznrHDUORgAkj284QZdtefisrNGWd3WGp3LQHOY0TgCq+ecKIMtEgkjqhiZu+h8HprFL+oWvAvzkzsixPRoHofOFqGtQOeDzifSklXagH84Uck/wCtnPlpuzmiSSeXe7XQquqGUyaOYt7kFea6zU0D1u9nH3zDiz0qcQQXKrRICng3hAM7e41+BhtHOkdpGCPthREUAQb/ABg0xTQWni9TdZArrPM4VwI+vN48VGKK0w+eOcAwrydw3E2c3FGJu7DHPjAZgHKefxmqH2lj0MU8LSSCRD12LzR5lV7EtGaIvrvM9B0KlhtHd47dLG/MRJuwau8YYXKEvdk8n5yO9g6eMO5BYk3wa4GO2Atd3WZHp3WIMopbo/OaQ44AJP8A7cjLaBUN6ovhT8ZqxQoxQvW4lueec303754746zH0zyFTGjEHi64xLTNeDjduqvveLkSMEgng/txrRtGreopUnkc1ilhJUMAbvm8BWhfoshKijfNY2WByVKhR8C8YEkWyyF2PA++K3+071KgeSSDeQ2TkG7fJy6rfGWemzWzBjGOLyWXRs77QrjngFecw0bi0HpHCyL2QfnLVlVbjUEj9wv5xOg0bKTJIhAUULFc4Q//ALg3zXHfGKOPkdy0eXXQu4UPy37QezjncEgkkUPnznO08TmRleNWC8qRyc6KQEjcXs3xtF5toxFiSbo7uD8YXpWN1sD+O8Ep7th+brKEWRkNqF+56zK0zp6EKWZ23cXV0OsNii2DNxfJGAVlEnscfcXhNomCLwST4+c1YaBV97klzXiuq+cZss8OL6r5yX0GjHJog8ZvrOko3i78j4wNUmOaBgTTWPjvBESuGAchj2KykM5WtlffJ5Y2e65bseMgQBjWJTuku+vjEjU0KcXWERS+nPzfn4wJEjUAhrXrg95Gk/o5I0i4VP5vC2EngV97yzUaZCu/cEQH3fbI11MCkjaziuLNZjI5qDkN/TsQPcv8nPPp1fhjH3fIrFDUNtCgJY+Ri5Na4tfT3fehQxyHjY/0EVt4kUMRXAzJI4JQqSMrBevbgxzeotMo/kVj02MptEsDjjvHIH42I9DT1R9KvnbhLHCpBHpd/wCn/fPSyRigY1FCzRzf6ZAtSp/OOQYSCUA2qFdhHIAwYoVQGMgMvfdf846HURRgqU/u7vMnaN3ajVdHCwxaBOmgYCMRsCfN5iaFeNquSp8NihsRwxYkjx85SuviIBaOh/vho6JTaFS6NdzNUhr48YiTSSF/YxA8grzloki1BpJWViOiaBOCYJY//uGj1yck0ZbkmSjQttsAhvnbd5v6Fgp2Bu/Ix8kbx16rsAfNk4g6hYfcUdlHPuoXl/IqcxixMhA3KD3mvD6nBdfxeIj1OmYFtzXV7arnEvro1WyDyexjSLKRc2nQIR7iK52kHEwx0xAUD/3HMjkM8ayRE8jo8EZWvqopZiDS3Tc1l0ZybBVgAXMcdnvjASXa11X2GJb6jExO5LPx1nl1un2kPGwbsFR3kBWJgTvoUPBzJI49QQwXaauxiItfC3Hpj72O86IQmEukVcXeZs0k1sh9EhbZyFvwOcYURVBYlwOgTm+qDwyA/a8D9QjUTGCo4NHnLobkygtpZIWV1VWP91Zz/wBHp2nbcxIINFeOcNtRGSWZfZ8Dsf8AzhRzRyLtQEGvaSORiqBuS0JI/TIyLGQeyX85keu1KU4ZQPAC9/zjdzyEAQsxFeO8ZHppJA+xgq7rq+vtmtGUpSOcv1HUpqfUIBsmxXeNMX6xvVGmN/IJAx/oT7rRIqI5O3nA1R1ZCxNMsKDwoonG0KhIyVJ4Y1aPTKFHgef/AJxiSSemJTpgCRVAZMHkjVQ0jFR0D3gxyzzEoAzAcCmoLlaHCRZp9QyGvSUWeRjJt7jcRQPR+ck2+gls1/Nnk4iWd2BonaPk3mG0bUH9Lk39KDX35wy05BG3gfbOZHqJCD2BlULyNGbYgfnDIuL9C2y7gRYP4x4M2naio5ANV3ghJmIYAkLVkZjsxUt2T3WNhx/owsWZiYhVdV1iiSvNAeKzIVYhpbsdUfGXSRomlJVQfi+ScqBpr2RESMxBUWPjKU1c8ZVW5Kihx4x+mMeniuUANV9ZONW4e5FDAnxwcv8Awzt+wnmCrfp7SfOTGRmboE3mz6xpHIQbFB4GDDq5YTYVZL4O4XihqQ3cRVqvfHGGWaZdxVePti21ZlKgKEA813j0vYF3eDYyZlClEjKWDVzVDNUH0yZZlB+N3QxE7GPSsyjaSQMilWV4xI7DcP7fNHKrDo6TyQD3DURgfO7vDeSMorCdaI4tuDnAnQxBbIIPP4xchf012Hjrg5YmvVn0JeMdzIB/7s8fTCBt4CnoluDnzq7nUUeD4zSQpLMCRt2gX1hQ0fRMqqvMii+vcMKBVWVWtXo8C/OfKSz01JZqh3mvqdQFaRTtCEAc4qLB6PrWhLzF1Gwf5zG0/gEGs+fb6lIYFHqMGH7ivxiXmZFR/UZt1dE44MzaPoZEMdbhy3QGEIW3UVIznR6940Uo/FfOAv1TXSNIUkQi6VSLJP2w2NI66pJW0LY/OZIzF6VDxgfT55tREXm76HGZq5TH7I7XdwSD5w9l6HQkKbmUj44yfUTMZXI3FSbF5IJSNu52b5JOL1Go2FNvJvjwc0axZ013Mg7ryDxgSAxmkcsD1WRLPJJwWJPg3hojlzR6wTLBjt7DgqbH2wvUY8EfxtxSxFZSwa2PdnrCCu0m4yFeK4zRnFmncQSL++Zw4Hd/m8PhZVSMlz3XdZ6WSaO9oCr8qOMLLBsVvawrEmur8YwAlQQD9+MmLFuz+4c4Qn9OLYK3Dz5ybFeNjd8i+2yPzjG9SMKd+4EePGRNqnNncTZ84a6uVlNFAKr9uGQ8bHXI/ZJ5x0SSSsQpFjmie85/6xwdvBJ+2VQ6ndG1oNwWrH/OVg4NBF2qy1G880hXkMT98wOCgYqLBPOPnQRwJaUX5v5yslG0I3sy2W4++KdS69hgOvNZ0NM8ARknQV2GA5GEq6bd/TRjuU8V5wscGcqmXkCiOuMZbk2x9w+cqk06KqymM7GPHjCaINqQFRS32xsMWS7pEXvFbwJDIFG7/VXOVamJhR20COsnRCeCO8TJ4bmAayQfOHvYigOsbGNist8fjKYpdOE2vH7vn5wbN8bJFlbdZvrrMskk2AfuMfvWFWIUAfDcnFOQ6qU2g+B85WWDqwFZqvrGerdEVuHmsCT27WVvf5GKGocNYrd11hkaXibWi1pyY+bBqrrEFpCpO+89+qcWpo3/ANuYJn7KrQ+2SYPxSBDtmhm7usJdQCSpSP7HbhJqVi4cIR8EY2HG0CWdh3ZzxtRX+2LkmO/du9p8AcYaupYHdR+wysV42eWaRCNrEcdZvrvzzX44ywS6abuKn+cRqoRG/t6IvjBbMyTiI3tusmyfPeGTxTVeYvABofA5z3qbaIH85qyUGwlchdtkXhRuvqBS6gnETTMxA3Ej75iiwT8ZmzovF9OiRSgrInXg4siVlDJIuQFjYFCr7wm3PzzwOhkGB1QSEsuAa5AOTyagDlZOT96vOfHI+xhsYAGrPGGidgg3fRyJQsvi1CsPay7vt3mpq5WtdpYr1WcidZFNw0CfBHGN0kksMfLbubLAVl6Jxp0iyabUps3sbPIBGLGok63At54wGkJk3HnwPtmbeSR3mMkjS8TfsdPqpW2lQQo/5xfrzseSTf2zPTkstX8Xjk1T7BGyhuK6xyQcT9C0/UBgwDfisMmaWdd+6x5w1ncScn/GMi1B/UbWPDfHjNXZzca0wJZJ0AXaSrcA5M8LxOA35x8upMWqAlcptI2xg1f5xE0kcsm0EWP7SDmkmDQZjVLlRa3G2o479buCLHGA46od5GsxRmCORZ5rPRTSrISpN3XIyocWXTJKCG2VfjMjlZ3AMYNeLyR98pLSSOPNXx+MBoSP7jwcGhSOsYZZX3hVQ+APjE+szIyNIjMTwGbnIH9WNR6ZK9mwesCOUMDuu18nChopddSk5eRTZ7GDuMlN6QJXrEOCBXYPm8BL3FVJG0cnrGiovimZSweLu+OqxYmKnrmvORb5BJ/6h2nMGocU24uAf2sL/jIqZZJsmUK6k/e8QdLF5DML493WYms9adUGnIXz8504YozyK2P8nrLaM7QjXOzaNASSPIvOfGpY9cgZd6oe/UAbd3xgGFC+4Gl+KzLidITSVEdjeaH2zF3kkURX++dEaWMGt/BH+nPPomtQh3A+TxWZo6KafsjV2U33jkb22po/GF+jkBO4AfzgmGUPSRlvgDzkkxcomozNuB5BzV3BhaFr6I8Z4ad2fjcvzfePjhVIx/U5rj85pGJSRO1AVt3LXNYDTMnFWDj5I3QFopN1/OIOllvsG+eDlv0ScX2AZtwIrj74G+m4GaIJrP8ATJr4zyqWJpSK7vM7Oio1yhNjjKdNqiCElO5D885KYpqBWM0eieBjtLAySB5mU7edozSTOc3GijUSloyDx/4yGdXOmIrgd50ZPSCbrsN48DAEIkjIokEZNbOUXo4wcjkcUKOCyEj2m/t851hoYwaKnnisKT6cYl3xgfkjrNrRhuybR7l4YUKo4YlkUtHvLgnoHx98bFEIgRJyzHxhCF1mFUyHmvGZbdnSNVsg1MZC7wFG0cisHSyhmLSAG/B6zpTRR7CZQAGH9vg4mPT6cx2jEheCVF4KT9k18JVhWYgCyLztQQvHpCkcj7iPP/GBAixi0ToC9zVf8Y2ISbmLERAdWbvBvZqKSWzlvM6MU3EEHusZG6VbIefjjKZdKJpGZ2Ug9UOcW2jAAqWk88c5tuLMbRGUXkFxX+azNNP6E4Y0y9MfnLjotMALYsT5vBX6fFQ9M3Q5v5zOh/0NJ98gKlwPBw9PKDGtHoG+K5xqRrB0VJ6BH/xkzaWQS7YvdG5tmutuVmoNK7KVZbA5IquM5urJaVhfXWVnTSqdqtvH55yWaPnY3tYfY5XZtV2S3vb3Nzz0MbBEIwaPJw1hIA9pP/8ASecbGk8nCQUK53ZC5IVJGHXrn74tNIW3HY1Djjzlz6eQGvSI/nMSoztO6M/e/wDnFGW/hMAFQqsZHg3hJEyhbHGGsT2xXlb57yra6x7iorxjVmcqGQsSu3bansZ5lPpn3KrHqx1g/wBeNRKUbjyMI6g0m7b32wxMoXHGAg3ncymzXXzjFLNsDhbbwMmklDXZCgePnB0su/VqDW2NeT55wY/6N1D7hSqRt4584hiAh4Ngf4yloiV5X8Zz9UJoHI2GiPA7yBUYSSQVPfkY8sEj4FtksckzgRRwsjsaFjgZsS6reUbTk7fJarxRMfCwdxvVl5sZYJSJdxG7d2cR/VBCtCVJ+4xx/onkiz/ODBtE/wBXAXQvSkgGxz1nGhnedNjMyseeB3nfnYywtCwDKwI78Zy1+kyItxsCw/1YxetmXtkLyb3AZWv74S6VmUlN445x0v0zU7lkUEkXwCM1dHrliLEdjkFuf8ZP8NJqtkrJTWoF4E7Epsc+fGOMWqkkBET2p8rgSQ6i9rRNya/bkhbXoT6Y3AxA1fZ+c1D+5pObPCjNk0s6XUUnB7rGRaXU0CdO9kd1mjF+jUhQy2SRYNUP4xrwumnDNJZ6UfGC36uJt8kZoCq+2FAg1ZEe4ogG4luhhYqiATsSyAVfn4zpfTtg3RqpJbpmFcYSfS5dPL+xZoyLBzoR6eZrdogh+LwbQUyrRSMAV4oH21i/qLjT6eSUrbdCx8nKINOUNkAH4HZxP1JPXhdFQnkEA+cz7E5G5XjVrKg+AcC15DksbHJOCmg1e47oyR45ArH/AKGSRSVUhj2OBizqpICOYxHoNfVY6PWEqwrk8ZsP0qeTksi8eW7xr/S5EUbXQ32AecwauIazoiFWWgRQB8Yr1SwBW1P3wzoGWztJA7vxhmB+7J/Ix2FxNimZS7MAPbXfeE7o49zkkDojDSANpiCPeG7u/wDGCkG5qZcQuJPIFIABA+3xi2ib+0dfbOj+mLn2Cz5vxi30zixv2eKJwaNZI5rRMos0D98GyqkBrPk5d+kWzcoI8/nFR6GRm7Ci+STxhRZJ+yMOL6oZfoNP60MxB8gCjmnSQxHk71B4+Cccs/pMojUKg5rNUc5TTVIXKoi01S+1gezmvrDqtKojU3+33fIHY+2PMqTMGZVavBPxiGEbyiXT8OSdwY8HKjKaCj9pT1RZ8gZR6xUMQSGC0L4IGJj3NOpCUdw4u6/nH9aslxdtZJ5rMnZOxVl122TXABPAwtzQsG3AXxxmzyxJIStlQAL21WK3ROQ5kJP+kDFIzJpIZNI0m12HeJWkZnK2ALxskiiL28/fAiJYMpA2mhZzfo4eyeGQs7D5Av7Y8sFA2ngDvJ5VeJykbKVPG09jM9DUqOlH/wDV3maZ6MosOeQOxIF/+cTaiIHcd18jDfR6yg+xaIvaGxBg1SEFtOxB6APGYabZ0U40E7LQ2lifk5qKXXeero5g0s7EFtqr5BOWRRpEoBpgfIOKizMvIl0JsmUrwPzmkLtIJs/OOWKOR6fv5OHJpFFEMoXvvGqM8iZJtro2QO6zxVCBvcAnrKniiC2JTx4AwfS0m4Fwxvs3zlRciJt0fp0CODxzmqb/AGg2R3lXo6Jvb6Zbng+cwaOONrUMF/03lixXlj7PaWL1huukU9/ON1IHqbl5GKWRlYR7QF6FYx7UlSRfms10cJSyEOiywMp+eOa5xcUMt7Fbco4O7gjH7V2G+74whqPRsBAb+cnvoYyxEtEQAT/vgijHVUSeDlP6kOaKgCsTM8UTLRJ81WFHReRNbAWMEX5vGqu1SQ9eKrA9WMruHBPd+MOCXThSGvd5Pg5UyziCqqT17R0M0rbWTX/nGq8LkAEKR1xWbII0S/UBN9A3kWaEOhHtrv45wmBTbu5NDMGphU16ZP5OKeeNh7QQ3x4GTiC8isceDXjx+cK1LWoND5yTeTQ3ijjEI3e9gF85nFnTOND6jA/c1nFFX38DAZ1WQ7GLL43djGh+OhR++DiyU19GrGWG4+O7zIoSZxXOGrbl2jgnk3hrP+kJ6dvuOM0k0cpyTRxp2nTUMr25B5JOe9cL7toYHiz2f5zpS/pZDvAKMT1fAxD6MKBQRg3N31nQymhAkQ8qgs8G8pRQqg2GB5q+sxdLp42LtKvH7aU4Y9Ip+5NwIom8kLkgzIpPI464xUh2htvB7snGIIlFMRz0L4zBHGi0Bu+4yC0CSAtAWSLOKC7n5WgescgQSNukoeLGOWFB7hKtHrnDQ5IlVD+34OY8ZPHgeRnQh0YnAb1ECr3XOIIi5HqBgOOMNE5CVgJ8+O88+mG0uBTH/bKxLGkPp/PNkcjFtNGqngsT1zjZlslTTm9u4f8AmspKtHAoHz1ixqbblBX5zW1Fm1Xi+ryZls//2Q==";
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
        var dir = axis === "x" ? (fixed > OZ ? 1 : -1) : (fixed > OX ? -1 : 1);
        extWalls.push({ mesh: mesh, material: m, side: side, plane: plane,
          axis: axis, dir: dir, glass: !!s.glass, group: group });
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
              axis: axis, dir: dir, glass: true, group: group });
          }
          if (s.lo < 1.55 && s.hi > 1.55) {
            var tm = frameBase.clone("winFrameMat" + (++seq));
            var tmesh = axis === "x"
              ? box(group, "winBar", len, 0.06, 0.09, mid, y + 1.55, fixed, tm)
              : box(group, "winBar", 0.09, 0.06, len, fixed, y + 1.55, mid, tm);
            tmesh.metadata = { noReflect: true };
            extWalls.push({ mesh: tmesh, material: tm, side: side, plane: plane,
              axis: axis, dir: dir, glass: true, group: group });
          }
        }
      }
      if (!s.glass) { setBrickUV(mesh, axis, s.a, len, s.lo, h);
        shadows.addShadowCaster(mesh); }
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
    { diameter: 0.12, segments: 18 }, scene);
  bulb.position.set(0, 2.72, 0); bulb.material = bulbMat; bulb.isPickable = false;
  groups["1F"].push(bulb);
  var cord = MeshBuilder.CreateCylinder("bulbCord",
    { height: 0.22, diameter: 0.012, tessellation: 8 }, scene);
  cord.position.set(0, 2.89, 0); cord.material = MAT.dummy; cord.isPickable = false;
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
  var mirrorFrame = box(G, "mirrorFrame", 1.9, 1.6, 0.06, 12, 1.45, 0.08,
    mat("mirrorFrame", 0.24, 0.17, 0.11));
  mirrorFrame.metadata = { noReflect: true };
  var wallMirror = MeshBuilder.CreatePlane("wallMirrorMesh",
    { width: 1.8, height: 1.5 }, scene);
  wallMirror.position.set(0, 1.45, -OZ + 0.13);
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
  var DIORAMA = { x: 19.6, z: 3.1, r: 0.58 }; // plan coords, obstacle for wander
  (function buildSurroundingsAndDiorama() {
    function P(px, pz) { return [OX - px, pz - OZ]; } // plan -> world xz
    function add(mesh, material, px, py, pz) {
      var w = P(px, pz); mesh.position.set(w[0], py, w[1]);
      mesh.material = material; mesh.isPickable = false;
      mesh.receiveShadows = true; shadows.addShadowCaster(mesh);
      groups["1F"].push(mesh); return mesh;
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
    ground.metadata = { neverGhost: true }; groups["1F"].push(ground);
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
    // ring of trees/bushes/rocks OUTSIDE the walls (plan rect 0..24 x
    // 0..13.5, kept >=1.6m clear of every wall so nothing pokes inside)
    var i, t;
    for (i = 0; i < 15; i++) { t = i / 14; tree(-3 + t * 30 + (rnd() - 0.5) * 1.6, -2.6 - rnd() * 3.2, 0.85 + rnd() * 0.45); }
    for (i = 0; i < 15; i++) { t = i / 14; tree(-3 + t * 30 + (rnd() - 0.5) * 1.6, 16.1 + rnd() * 3.2, 0.85 + rnd() * 0.45); }
    for (i = 0; i < 8; i++) { t = i / 7; tree(-2.8 - rnd() * 3, -1 + t * 15.5, 0.85 + rnd() * 0.45); }
    for (i = 0; i < 8; i++) { t = i / 7; tree(26.8 + rnd() * 3, -1 + t * 15.5, 0.85 + rnd() * 0.45); }
    for (i = 0; i < 26; i++) { // bushes hugging the outside of the walls
      var side = i % 4, u = rnd();
      if (side === 0) bush(u * 24, -1.15 - rnd() * 0.5, 0.75 + rnd() * 0.55);
      else if (side === 1) bush(u * 24, 14.65 + rnd() * 0.5, 0.75 + rnd() * 0.55);
      else if (side === 2) bush(-1.15 - rnd() * 0.5, u * 13.5, 0.75 + rnd() * 0.55);
      else bush(25.15 + rnd() * 0.5, u * 13.5, 0.75 + rnd() * 0.55);
    }
    for (i = 0; i < 14; i++) {
      var s2 = i % 4, u2 = rnd();
      if (s2 === 0) rock(u2 * 26 - 1, -1.9 - rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 1) rock(u2 * 26 - 1, 15.4 + rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 2) rock(-2 - rnd() * 2, u2 * 15 - 0.7, 0.65 + rnd() * 0.75);
      else rock(26 + rnd() * 2, u2 * 15 - 0.7, 0.65 + rnd() * 0.75);
    }
    // stepping stones south of the house
    for (i = 0; i < 6; i++) {
      var st = MeshBuilder.CreateCylinder("surStone" + (++seq),
        { height: 0.06, diameter: 0.55, tessellation: 9 }, scene);
      add(st, rockM, 10.2 + i * 0.75 + (rnd() - 0.5) * 0.3, 0.0, 15 + i * 0.95);
      surroundCount++;
    }
    // scattered grass tufts (flat cones) on the apron, outside only
    for (i = 0; i < 60; i++) {
      var gx = -6 + rnd() * 36, gz = -5 + rnd() * 23.5;
      if (gx > -1.4 && gx < 25.4 && gz > -1.4 && gz < 14.9) continue;
      var tuft = MeshBuilder.CreateCylinder("surTuft" + (++seq),
        { height: 0.18, diameterTop: 0.015, diameterBottom: 0.18, tessellation: 6 }, scene);
      add(tuft, grass2, gx, 0.05, gz); surroundCount++;
    }

    /* floor diorama: real Sketchfab model loaded by loadProps() below */
  })();



  /* Real props (v4.90): Sketchfab "Simple Things" (Andy Zarn, CC BY 4.0)
     + "Leafy Floor" (umii, CC BY 4.0, tiled outside the walls) and
     Poly Haven cigarette_pack / vintage_lighter / vintage_suitcase
     (CC0), lazy-loaded from hv-props-b64.js. Each model is normalised
     by its measured bounding box to real-world size (1 unit = 1m)
     and grounded at y=0. */
  var propsState = { loaded: [], error: null, leafyTiles: 0 };
  function loadProps() {
    var get = window.HV_PROPS_B64 ? Promise.resolve(window.HV_PROPS_B64)
      : fetch("hv-props-b64.js?v=490").then(function (r) {
          if (!r.ok) throw new Error("props " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_PROPS_B64; });
    function importOne(b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }
    function place(res, name, targetW, px, pz, ry, py) {
      var root = new TransformNode(name, scene);
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = root;
        m.isPickable = false; m.receiveShadows = true;
        if (m.getTotalVertices && m.getTotalVertices() > 0) shadows.addShadowCaster(m);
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
      propsState.loaded.push({ name: name, w: +(w * sc).toFixed(3),
        h: +((max.y - min.y) * sc).toFixed(3) });
      return root;
    }
    return get.then(function (all) {
      if (!all) throw new Error("props payload");
      var jobs = [
        ["simple", 0.95, DIORAMA.x, DIORAMA.z, 0.3, 0],
        ["suitcase", 1.45, 4.2, 12.35, 0.12, 0],
        ["cigarette", 0.062, 4.05, 11.55, -0.5, 0],
        ["lighter", 0.055, 4.32, 11.62, 0.9, 0]
      ];
      var chain = Promise.resolve();
      jobs.forEach(function (j) {
        chain = chain.then(function () {
          return importOne(all[j[0]]).then(function (res) {
            place(res, "prop-" + j[0], j[1], j[2], j[3], j[4], j[5]);
            if (j[0] === "simple") dioramaCount = res.meshes.length;
          });
        });
      });
      // Leafy Floor tiles around the outside (never inside the walls)
      chain = chain.then(function () {
        return importOne(all.leafy).then(function (res) {
          var spots = [];
          [2.5, 8.5, 14.5, 20.5].forEach(function (x) { spots.push([x, -2.1]); spots.push([x, 15.6]); });
          [3.2, 10.2].forEach(function (z) { spots.push([-2.1, z]); spots.push([26.1, z]); });
          spots.forEach(function (sp, idx) {
            var root = place(res, "prop-leafy-" + idx, 4.4, sp[0], sp[1], idx * 1.37, -0.06);
            if (idx < spots.length - 1) {
              // place() re-parents the same meshes; clone for next tile
              res = { meshes: res.meshes.map(function (m) { return m.clone(m.name + "-t" + idx, null); }),
                      transformNodes: [] };
            }
            propsState.leafyTiles++;
          });
          surroundCount += propsState.leafyTiles;
        });
      });
      return chain;
    }).then(function () { refreshReflectionLists(); })
      .catch(function (e) { propsState.error = String(e && e.message || e); });
  }
  loadProps();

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
  var constNode = null, constWalk = null, constIdle = null, constBones = {};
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
      res.animationGroups.forEach(function (g) {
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
  var WALK_RECT = { x1: BODY_R + 0.1, z1: BODY_R + 0.1, x2: 24 - BODY_R - 0.1, z2: 13.5 - BODY_R - 0.1 };
  var dummy = {
    x: 12, z: 7.2, y: 0, node: "center", targetRoom: null, path: [], wp: null,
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
    if (self !== dummy) list.push({ x: dummy.x, z: dummy.z, r: BODY_R * 2 });
    if (typeof person2 !== "undefined" && person2 && self !== person2)
      list.push({ x: person2.x, z: person2.z, r: BODY_R * 2 });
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
  function pickDestination() {
    var obs = obstacles(dummy);
    for (var tries = 0; tries < 40; tries++) {
      var x = 1.1 + Math.random() * (24 - 2.2);
      var z = 1.1 + Math.random() * (13.5 - 2.2);
      var d = Math.hypot(x - dummy.x, z - dummy.z);
      if (d < 3.5 || d > 15) continue;
      var bad = false;
      for (var i = 0; i < obs.length; i++)
        if (Math.hypot(x - obs[i].x, z - obs[i].z) < obs[i].r + 0.5) { bad = true; break; }
      if (bad) continue;
      return { x: x, z: z };
    }
    return { x: 12, z: 6.75 };
  }
  function startTrip(now, goal) {
    dummy.goal = goal;
    dummy.cruise = 0.78 + Math.random() * 0.34; // 0.78-1.12 m/s, near clip natural 1.164
    var want = Math.atan2(goal.z - dummy.z, goal.x - dummy.x);
    dummy.mode = Math.abs(angDiff(want, dummy.dir)) > 0.85 ? "turn" : "walk";
    dummy.state = dummy.mode;
  }
  function pickTarget(forceRoom) {
    if (forceRoom && ROOMS[forceRoom]) {
      var rect = ROOMS[forceRoom];
      dummy.targetRoom = forceRoom;
      startTrip(performance.now(), {
        x: rect[0] + Math.random() * (rect[2] - rect[0]),
        z: rect[1] + Math.random() * (rect[3] - rect[1]) });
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
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.55;
        if (od > 0.01 && od < orr) {
          var away = Math.atan2(oz, ox);
          var side = angDiff(away, dummy.dir) > 0 ? 1 : -1;
          var tangent = away + side * Math.PI / 2;
          dummy.dir += angDiff(tangent, dummy.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      // pace: cruise, easing down so he stops AT the destination
      var stopDist = dummy.speedCur * dummy.speedCur / (2 * 0.75) + 0.12;
      dummy.speedGoal = distGoal < stopDist
        ? Math.max(0, dummy.cruise * distGoal / stopDist)
        : dummy.cruise;
      if (distGoal < 0.18 && dummy.speedCur < 0.12) {
        dummy.goal = null; dummy.targetRoom = null;
        dummy.mode = "idle"; dummy.speedGoal = 0;
        dummy.modeUntil = now + 2500 + Math.pow(Math.random(), 1.4) * 9000;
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
      dummy.x = Math.max(WALK_RECT.x1, Math.min(WALK_RECT.x2, dummy.x));
      dummy.z = Math.max(WALK_RECT.z1, Math.min(WALK_RECT.z2, dummy.z));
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
    var best = dummy.node, bd = 1e9;
    Object.keys(NODES).forEach(function (n) {
      var d = Math.hypot(NODES[n][0] - dummy.x, NODES[n][1] - dummy.z);
      if (d < bd) { bd = d; best = n; }
    });
    dummy.node = best;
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
    if (constReady && constWalk) {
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
    x: 15.6, z: 8.6, dir: Math.random() * Math.PI * 2,
    mode: "idle", modeUntil: performance.now() + 3500, goal: null,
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
        if (m.getTotalVertices && m.getTotalVertices() > 0) shadows.addShadowCaster(m);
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
  function pickDestination2() {
    var obs = obstacles(person2);
    for (var tries = 0; tries < 40; tries++) {
      var x = 1.1 + Math.random() * (24 - 2.2);
      var z = 1.1 + Math.random() * (13.5 - 2.2);
      var d = Math.hypot(x - person2.x, z - person2.z);
      if (d < 3.5 || d > 15) continue;
      var bad = false;
      for (var i = 0; i < obs.length; i++)
        if (Math.hypot(x - obs[i].x, z - obs[i].z) < obs[i].r + 0.5) { bad = true; break; }
      if (bad) continue;
      return { x: x, z: z };
    }
    return { x: 7, z: 6.75 };
  }
  function startTrip2(goal) {
    person2.goal = goal;
    person2.cruise = 0.72 + Math.random() * 0.32; // 0.72-1.04 m/s
    var want = Math.atan2(goal.z - person2.z, goal.x - person2.x);
    person2.mode = Math.abs(angDiff(want, person2.dir)) > 0.85 ? "turn" : "walk";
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
        var od = Math.hypot(ox, oz), orr = obs[i].r + 0.55;
        if (od > 0.01 && od < orr) {
          var away = Math.atan2(oz, ox);
          var side = angDiff(away, p.dir) > 0 ? 1 : -1;
          var tangent = away + side * Math.PI / 2;
          p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 2.2) * (1 - od / orr + 0.3);
        }
      }
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(0, p.cruise * distGoal / stopDist) : p.cruise;
      if (distGoal < 0.18 && p.speedCur < 0.12) {
        p.goal = null; p.mode = "idle"; p.speedGoal = 0;
        p.modeUntil = now + 2500 + Math.pow(Math.random(), 1.4) * 9000;
      }
    }
    var accel = p.speedGoal > p.speedCur ? 0.55 : 0.85;
    p.speedCur += Math.max(-accel * dt, Math.min(accel * dt, p.speedGoal - p.speedCur));
    if (p.speedCur < 0.001 && p.speedGoal === 0) p.speedCur = 0;
    if (p.mode === "walk" && p.speedCur > 0.001) {
      p.x += Math.cos(p.dir) * p.speedCur * dt;
      p.z += Math.sin(p.dir) * p.speedCur * dt;
      p.x = Math.max(WALK_RECT.x1, Math.min(WALK_RECT.x2, p.x));
      p.z = Math.max(WALK_RECT.z1, Math.min(WALK_RECT.z2, p.z));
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

  /* Fight (v4.88): when the two come within 3.2m of each other
     (and the cooldown has passed) they stop, square up, walk to
     punching range (~0.9m apart) and trade blows for a while,
     then break off and walk away. Person2 uses the pack's real
     Punch/Kick/HitRecieve clips (kept in the GLB prune).
     Constantine's GLB only has a walk clip, so his guard/punch
     is a procedural bone offset applied after animation
     evaluation: in his rig the upper-arm local +Y runs down the
     arm and local +X points forward, so a negative local-Z
     rotation swings the arm forward/up (measured from the GLB). */
  var fight = { phase: "none", t: 0, dur: 0, cooldownUntil: performance.now() + 2500, seekAt: performance.now() + 20000,
    midX: 0, midZ: 0, axis: 0, cirDir: 1, strikeT: 9, nextStrike: 0,
    attacker: 0, clip: null, hitDone: true, hitT: 9, strikes: 0, bob: 0 };
  function fightDist() { return Math.hypot(dummy.x - person2.x, dummy.z - person2.z); }
  function faceToward(p, tx, tz, dt, rate) {
    var want = Math.atan2(tz - p.z, tx - p.x);
    p.dir += Math.max(-rate * dt, Math.min(rate * dt, angDiff(want, p.dir)));
  }
  function moveToward(p, tx, tz, dt, speed) {
    var dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
    if (d < 0.02) return d;
    var step = Math.min(d, speed * dt);
    p.x += dx / d * step; p.z += dz / d * step;
    p.x = Math.max(WALK_RECT.x1, Math.min(WALK_RECT.x2, p.x));
    p.z = Math.max(WALK_RECT.z1, Math.min(WALK_RECT.z2, p.z));
    return d - step;
  }
  function startFight(now) {
    fight.phase = "approach"; fight.t = 0; fight.strikes = 0;
    fight.midX = (dummy.x + person2.x) / 2; fight.midZ = (dummy.z + person2.z) / 2;
    fight.axis = Math.atan2(dummy.z - person2.z, dummy.x - person2.x);
    fight.cirDir = Math.random() < 0.5 ? -1 : 1;
    [dummy, person2].forEach(function (p) {
      p.mode = "fight"; p.goal = null; p.speedGoal = 0;
    });
    dummy.state = "fight";
  }
  function endFight(now) {
    fight.phase = "none";
    fight.cooldownUntil = now + 14000 + Math.random() * 12000; fight.seekAt = now + 30000;
    if (constNode) { constNode.rotation.x = 0; constNode.position.y = 0; }
    dummy.y = 0;
    Object.keys(qFight).forEach(function (k) { qFight[k].setWeightForAllAnimatables(0); });
    // break off in opposite directions
    var away = Math.atan2(dummy.z - person2.z, dummy.x - person2.x);
    startTrip(now, { x: Math.max(1.2, Math.min(22.8, dummy.x + Math.cos(away) * 4)),
                     z: Math.max(1.2, Math.min(12.3, dummy.z + Math.sin(away) * 4)) });
    startTrip2({ x: Math.max(1.2, Math.min(22.8, person2.x - Math.cos(away) * 4)),
                 z: Math.max(1.2, Math.min(12.3, person2.z - Math.sin(away) * 4)) });
  }
  function qClipWeight(name, w) {
    Object.keys(qFight).forEach(function (k) {
      qFight[k].setWeightForAllAnimatables(k === name ? w : 0);
    });
    if (qIdle) qIdle.setWeightForAllAnimatables(1 - w);
    if (qWalk) qWalk.setWeightForAllAnimatables(0);
  }
  function updateFight(dt, now) {
    if (fight.phase === "none") {
      if (constReady && qReady && now >= fight.cooldownUntil && fightDist() < 4.6)
        startFight(now);
      else if (constReady && qReady && now >= fight.seekAt && fightDist() >= 4.6) {
        // they kept avoiding each other forever (v4.88 bug report):
        // periodically one heads for the other so approach happens
        fight.seekAt = now + 26000;
        startTrip2({ x: Math.max(1.2, Math.min(22.8, dummy.x + 2.2)),
                     z: Math.max(1.2, Math.min(12.3, dummy.z + 1.2)) });
      }
      return;
    }
    fight.t += dt; fight.strikeT += dt; fight.hitT += dt;
    // spots either side of the midpoint, slowly circling
    if (fight.phase === "brawl") fight.axis += fight.cirDir * 0.22 * dt;
    var ax = Math.cos(fight.axis), az = Math.sin(fight.axis);
    var spotD = { x: fight.midX + ax * 0.46, z: fight.midZ + az * 0.46 };
    var spotP = { x: fight.midX - ax * 0.46, z: fight.midZ - az * 0.46 };
    faceToward(dummy, person2.x, person2.z, dt, 3.2);
    faceToward(person2, dummy.x, dummy.z, dt, 3.2);
    dummy.heading = Math.atan2(-Math.cos(dummy.dir), Math.sin(dummy.dir));
    dummyRoot.rotation.y = dummy.heading;
    var lunge = 0;
    if (fight.phase === "approach") {
      var rd = moveToward(dummy, spotD.x, spotD.z, dt, 0.9);
      var rp = moveToward(person2, spotP.x, spotP.z, dt, 0.9);
      dummy.speedCur = rd > 0.05 ? 0.9 : 0; person2.speedCur = rp > 0.05 ? 0.9 : 0;
      dummy.blend = Math.min(1, dummy.blend + dt / 0.3);
      person2.blend = Math.min(1, person2.blend + dt / 0.3);
      if (qWalk && qIdle) {
        qWalk.setWeightForAllAnimatables(person2.blend);
        qIdle.setWeightForAllAnimatables(1 - person2.blend);
        qWalk.speedRatio = Math.max(0.05, person2.speedCur / Q_WALK_NATURAL);
      }
      if ((rd < 0.07 && rp < 0.07) || fight.t > 5) {
        fight.phase = "brawl"; fight.t = 0;
        fight.dur = 7 + Math.random() * 4;
        fight.nextStrike = 0.35; fight.attacker = Math.random() < 0.5 ? 0 : 1;
        dummy.speedCur = 0; person2.speedCur = 0;
      }
    } else if (fight.phase === "brawl") {
      dummy.blend = Math.max(0, dummy.blend - dt / 0.3);
      person2.blend = Math.max(0, person2.blend - dt / 0.3);
      // hold range, small bounce
      moveToward(dummy, spotD.x, spotD.z, dt, 0.55);
      moveToward(person2, spotP.x, spotP.z, dt, 0.55);
      fight.bob += dt * 7;
      dummy.y = Math.abs(Math.sin(fight.bob)) * 0.03;
      // strike scheduling: mostly alternate, sometimes same again
      if (fight.t >= fight.nextStrike) {
        if (fight.strikes > 0 && Math.random() < 0.72) fight.attacker = 1 - fight.attacker;
        fight.strikeT = 0; fight.hitDone = false; fight.strikes++;
        fight.nextStrike = fight.t + 0.8 + Math.random() * 0.45;
        if (fight.attacker === 1) {
          fight.clip = (fight.strikes % 4 === 0) ? "Kick_Right"
            : (Math.random() < 0.5 ? "Punch_Left" : "Punch_Right");
          var g = qFight[fight.clip];
          // stop+start: play() on an already-looping group is a
          // no-op (the v4.75 frozen-walk lesson), so restart properly
          if (g) { g.stop(); g.start(true, 1.0, g.from, g.to); } // loop: weight envelope gates it to the strike window
        }
      }
      // hit lands part-way through the swing
      if (!fight.hitDone && fight.strikeT > 0.3) {
        fight.hitDone = true; fight.hitT = 0;
        var dirx = fight.attacker === 0 ? -ax : ax, dirz = fight.attacker === 0 ? -az : az;
        fight.midX = Math.max(1.4, Math.min(22.6, fight.midX + dirx * 0.13));
        fight.midZ = Math.max(1.4, Math.min(12.1, fight.midZ + dirz * 0.13));
        if (fight.attacker === 0) { // person2 takes the hit
          fight.clip = Math.random() < 0.5 ? "HitRecieve" : "HitRecieve_2";
          var hg = qFight[fight.clip];
          if (hg) { hg.stop(); hg.start(true, 1.0, hg.from, hg.to); }
        }
      }
      // person2 clip weights (attack or hit reaction, else idle guard)
      var pw = 0;
      if (fight.attacker === 1 && fight.strikeT < 0.75)
        pw = Math.sin(Math.PI * Math.min(1, fight.strikeT / 0.75));
      else if (fight.attacker === 0 && fight.hitT < 0.55)
        pw = Math.sin(Math.PI * Math.min(1, fight.hitT / 0.55));
      fight.pw = pw;
      qClipWeight(pw > 0.01 ? fight.clip : null, pw);
      // Constantine lunge on his own punch, recoil when hit
      if (fight.attacker === 0 && fight.strikeT < 0.6)
        lunge = Math.sin(Math.PI * fight.strikeT / 0.6) * 0.22;
      else if (fight.attacker === 1 && fight.hitT < 0.5)
        lunge = -Math.sin(Math.PI * fight.hitT / 0.5) * 0.14;
      if (fight.t >= fight.dur) { endFight(now); return; }
    }
    dummyPlanToWorld();
    if (lunge) {
      dummyRoot.position.x += -Math.cos(dummy.dir) * lunge;
      dummyRoot.position.z += Math.sin(dummy.dir) * lunge;
    }
    person2PlanToWorld();
    person2Root.position.y = Math.abs(Math.cos(fight.bob)) * 0.03;
  }
  // Constantine guard/punch bone offsets, after animation eval
  scene.onAfterAnimationsObservable.add(function () {
    if (fight.phase !== "brawl" || !constReady) return;
    var punch = (fight.attacker === 0 && fight.strikeT < 0.6)
      ? Math.sin(Math.PI * fight.strikeT / 0.6) : 0;
    var recoil = (fight.attacker === 1 && fight.hitT < 0.5)
      ? Math.sin(Math.PI * fight.hitT / 0.5) : 0;
    var guard = 0.8 + Math.sin(fight.bob) * 0.08;
    function rot(name, axis, ang) {
      var n = constBones[name]; if (!n) return;
      if (!n.rotationQuaternion) n.rotationQuaternion = n.rotation.toQuaternion();
      n.rotationQuaternion = n.rotationQuaternion.multiply(
        Quaternion.RotationAxis(axis, ang));
    }
    var Z = new Vector3(0, 0, 1), Y = new Vector3(0, 1, 0);
    // right arm: guard up, punch extends it forward
    rot("R_Upperarm", Z, -(guard + punch * 0.75 - recoil * 0.3));
    rot("R_Forearm", Z, -((1 - punch) * 0.95 + recoil * 0.4));
    // left arm stays in guard
    rot("L_Upperarm", Z, -(guard * 0.9 - recoil * 0.2));
    rot("L_Forearm", Z, -1.0);
    // torso twist into the punch, twist away on recoil
    rot("Spine02", Y, punch * 0.4 - recoil * 0.35);
    if (constNode) constNode.rotation.x = punch * 0.14 - recoil * 0.12;
  });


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
    shadows.addShadowCaster(m); return m;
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
        person2: window.HVWorld.getPerson2(),
        fight: { phase: fight.phase, strikes: fight.strikes, pw: +(fight.pw || 0).toFixed(2),
          attacker: fight.attacker, dist: +fightDist().toFixed(2),
          qClips: Object.keys(qFight),
          clip: fight.clip,
          clipFrame: fight.clip && qFight[fight.clip] && qFight[fight.clip].animatables[0]
            ? +qFight[fight.clip].animatables[0].masterFrame.toFixed(1) : null,
          clipWeight: fight.clip && qFight[fight.clip] && qFight[fight.clip].animatables[0]
            ? +qFight[fight.clip].animatables[0].weight.toFixed(2) : null },
        transparentSides: transparentSides.slice(),
        floorAlpha: MAT.wood.alpha,
        opaqueWallSides: ["N","S","E","W"].filter(function (sd) {
          return transparentSides.indexOf(sd) < 0; }),
        meshCount: scene.meshes.length,
        surroundCount: surroundCount, dioramaCount: dioramaCount, props: propsState,
        scale: { unit: "1m", personHeight: 1.86, room: [24, 13.5], wallHeight: WALL_H, sketchbook: [0.32, 0.23], mugHeight: 0.095 },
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
        mode: person2.mode, speed: +person2.speedCur.toFixed(2),
        dirDeg: +deg(person2.dir).toFixed(1),
        goal: person2.goal ? { x: +person2.goal.x.toFixed(2), z: +person2.goal.z.toFixed(2) } : null,
        blend: +person2.blend.toFixed(2),
        person: qReady ? "quaternius" : "loading",
        walkPlaying: !!(qWalk && qWalk.isPlaying),
        idlePlaying: !!(qIdle && qIdle.isPlaying),
        fightClip: fight.phase === "brawl" ? fight.clip : null,
        personError: qError };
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
      if (!ROOMS[room]) throw new Error("unknown room: " + room);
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
    updatePerson2(dt, now);
    updateFight(dt, now);
    if (camMode === "person") {
      var tx = OX - dummy.x, ty = dummy.y + 1.25, tz = dummy.z - OZ;
      var k = 1 - Math.exp(-dt * 4.5); // frame-rate independent
      camera.target.x += (tx - camera.target.x) * k;
      camera.target.y += (ty - camera.target.y) * k;
      camera.target.z += (tz - camera.target.z) * k;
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
