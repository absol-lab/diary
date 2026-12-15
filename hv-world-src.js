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
import { Vector3, Vector4, Color3, Color4, Matrix, Quaternion } from "@babylonjs/core/Maths/math";
import { Plane } from "@babylonjs/core/Maths/math.plane";
import { Space } from "@babylonjs/core/Maths/math.axis";
import "@babylonjs/core/Culling/ray";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { PointLight } from "@babylonjs/core/Lights/pointLight";
import { SpotLight } from "@babylonjs/core/Lights/spotLight";
import { MirrorTexture } from "@babylonjs/core/Materials/Textures/mirrorTexture";
import { FresnelParameters } from "@babylonjs/core/Materials/fresnelParameters";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { ShaderMaterial } from "@babylonjs/core/Materials/shaderMaterial";
import { MaterialPluginBase } from "@babylonjs/core/Materials/materialPluginBase";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { ShadowGenerator } from "@babylonjs/core/Lights/Shadows/shadowGenerator";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { VertexData } from "@babylonjs/core/Meshes/mesh.vertexData";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import { Mesh } from "@babylonjs/core/Meshes/mesh";
import "@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent";
import { DefaultRenderingPipeline } from "@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline";
import { SceneLoader } from "@babylonjs/core/Loading/sceneLoader";
import "@babylonjs/loaders/glTF"; // full loader: partial imports break Bone init (Babylon 9)

(function () {
  var wrap = document.getElementById("hvRoomTap");
  if (!wrap) return;

  // Plan coordinates: site x east 0..26, z south 0..18 (2D plan 02).
  // World: centred on the site, north = -z, plan east = world -x.
  var OX = 13, OZ = 9, WALL_H = 3.0, FLOOR2_Y = 3.0;
  // v5.05 camp (Shoma 2026-12-13): walled vacant lot east of the
  // atelier, bright bonfire in the middle, 10 chairs radially
  // around it facing the fire. Plan coords, metres.
  var CAMP = { x1: 22, z1: 2, x2: 34, z2: 16, cx: 28, cz: 9,
    chairR: 2.6, wallH: 2.2 };
  var CAMP_CHAIRS = [];
  for (var campChairI = 0; campChairI < 10; campChairI++) {
    // radial as asked, but placed by hand, not by compass: angle,
    // radius and facing all jittered per chair, every load
    var campAng = campChairI * Math.PI * 2 / 10 +
      (Math.random() - 0.5) * 0.1;
    var campR = CAMP.chairR + (Math.random() - 0.5) * 0.42;
    var campChairX = CAMP.cx + Math.cos(campAng) * campR;
    var campChairZ = CAMP.cz + Math.sin(campAng) * campR;
    CAMP_CHAIRS.push({ index: campChairI, x: campChairX, z: campChairZ,
      dir: Math.atan2(CAMP.cz - campChairZ, CAMP.cx - campChairX) +
        (Math.random() - 0.5) * 0.24 });
  }
  var campFlames = [];
  var bonfireBaseIntensity = 2.6;
  // Three newest Constantines start in the house, each performing a
  // different new clip (Taunt_Gesture + Mesh2Motion 113 library).
  var HOUSE_CLONES = [
    { key: "houseTaunt", clip: "Taunt", x: 8.7, z: 8.1,
      dir: -Math.PI / 2, room: "living" },
    { key: "houseGuitar", clip: "Guitar", x: 19.2, z: 7.2,
      dir: Math.PI, room: "atelier" },
    { key: "houseCharleston", clip: "Charleston", x: 9.95, z: 14.3,
      dir: -Math.PI / 2, room: "kitchen" }
  ];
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
  // v5.00 (Shoma): time + Toride weather moved out of the 3D
  // view into the Human Voyager card above it (#hvEnvLine)
  var envChip = document.getElementById("hvEnvLine");
  if (envChip) envChip.textContent = "--:--:--　取手 気温・湿度を取得中";

  var engine = new Engine(canvas, true, { antialias: true, stencil: false });
  engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, 2));
  var scene = new Scene(engine);
  scene.clearColor = new Color4(0.09, 0.075, 0.06, 1);
  // v4.94 (Shoma approved trial): ACES tone mapping. Exposure up a
  // little to offset ACES darkening.
  scene.imageProcessingConfiguration.toneMappingEnabled = true;
  scene.imageProcessingConfiguration.toneMappingType = 1; // ACES
  scene.imageProcessingConfiguration.exposure = 1.7;
  scene.imageProcessingConfiguration.contrast = 1.0;

  var camera = new ArcRotateCamera("cam", 0.8, 0.78, 45, new Vector3(-3.5, 0.7, -0.5), scene);
  camera.lowerRadiusLimit = 3; // v5.17: 0.9 let a pinch dive to the floor (Shoma 16:10)
  camera.upperRadiusLimit = 40; // v5.13: 55 let pinch+inertia blow out to fog/sky whiteout
  camera.lowerBetaLimit = 0.18;
  camera.upperBetaLimit = 1.25; // v5.15: 1.38 still let sky/fog fill the frame on device (Shoma 15:22 white world); 1.25 keeps ground in frame
  camera.minZ = 0.03;
  camera.maxZ = 140;
  camera.panningSensibility = 900; // v5.14: 450 panned the target into empty corners too easily (higher = slower)
  // v5.18 (Shoma 2026-12-14 16:27): finger right = the
  // furniture moves right. Measured sign: alpha increasing
  // moves the scene left on screen, and with sensibility
  // -1000 a rightward drag increased alpha -- furniture went
  // left, the opposite of the v5.12 comment. Positive
  // sensibility makes a rightward drag decrease alpha.
  // 1000 -> 700: a little faster, both axes (16:28).
  // Vertical sign unchanged (16:27: 上下は今のまま).
  camera.angularSensibilityX = 700;
  camera.angularSensibilityY = 700;
  camera.multiTouchPanAndZoom = false;
  camera.inertia = 0.25; // v5.17: pinch/wheel have no inertia at all (below)
  camera.wheelPrecision = 30;
  camera.pinchPrecision = 160; // unused: pinch is ours (below)
  camera.attachControl(canvas, true);
  /* v5.17 pinch, rebuilt (Shoma 2026-12-14 16:10: a small
     pinch dived to the floor, pinching back white-outed and
     froze). Babylon's pinch feeds squared finger distance
     into inertialRadiusOffset, so one gesture could spend
     tens of metres and inertia kept spending after release.
     Ours is proportional and boring by design: radius follows
     finger spacing ratio from where the gesture started,
     hard-clamped 3..40m, no inertia, and two-finger events
     never reach Babylon (no pinch-pan target drift). */
  (function ownPinch() {
    var pts = {}, startDist = 0, startRadius = 0, pinching = false;
    var pinchLock = false; // v5.63: swallow moves until every finger is up
    var lastCenter = null; // v5.18 two-finger pan (below)
    function center() {
      var k = Object.keys(pts); if (k.length < 2) return null;
      var a = pts[k[0]], b = pts[k[1]];
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    function dist() {
      var k = Object.keys(pts); if (k.length < 2) return 0;
      var a = pts[k[0]], b = pts[k[1]];
      return Math.hypot(a.x - b.x, a.y - b.y);
    }
    function clampR(r) { return Math.max(3, Math.min(40, r)); }
    canvas.addEventListener("pointerdown", function (e) {
      /* v5.40: a fresh primary touch clears stale pointer ids.
         A missed pointerup/cancel used to leave pinching=true
         forever and swallow every one-finger move (camera dead,
         Shoma 22:53). Window cleanup below is the other half. */
      if (e.isPrimary && !pinchLock) { pts = {}; pinching = false; startDist = 0; lastCenter = null; }
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pts).length === 2 && !pinching) {
        pinching = true; pinchLock = true;
        startDist = dist(); startRadius = camera.radius;
        lastCenter = center();
        /* v5.63 (Shoma video 08:48: zoom snapped in/out, view
           flew): Babylon still tracked the first finger while
           our pinch swallowed its moves, so when one finger
           lifted Babylon resumed from the stale pre-pinch
           position and the view jumped. Detach Babylon for
           the whole gesture and kill every inertia term. */
        try { camera.detachControl(canvas); } catch (err) {}
        camera.inertialAlphaOffset = 0; camera.inertialBetaOffset = 0;
        camera.inertialRadiusOffset = 0;
        camera.inertialPanningX = 0; camera.inertialPanningY = 0;
        e.stopPropagation(); e.preventDefault();
      } else if (pinching || pinchLock) { e.stopPropagation(); e.preventDefault(); }
    }, true);
    canvas.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (!pinching) {
        if (pinchLock) { e.stopPropagation(); e.preventDefault(); }
        return;
      }
      e.stopPropagation(); e.preventDefault();
      var d = dist();
      /* v5.63: fingers landing close together made the ratio
         explode (startDist tiny -> radius slammed to a clamp).
         Rebase until the spacing is meaningful. */
      if (d < 48) { startDist = d; startRadius = camera.radius;
        lastCenter = center(); return; }
      if (typeof camMode === "undefined" || camMode === "free" || camMode === "doll") {
        if (d > 10 && startDist > 10) {
          camera.radius = clampR(startRadius * startDist / d);
          camera.inertialRadiusOffset = 0;
        }
        /* v5.18 (Shoma 16:28-16:29): two-finger move, as
           before. v5.17 stopped two-finger events reaching
           Babylon and with them the pan, so the free camera
           could not move its target at all. Spacing change
           zooms (above); centre movement pans the target,
           both at once. v5.20 (Shoma 2026-12-14 19:54:
           rotation is ideal, movement is all reversed):
           the viewpoint/target moves the way the fingers
           move -- fingers right = target right along the
           screen-right vector; fingers down = target back
           toward the camera along the ground forward.
           Rotation (one finger) and pinch zoom unchanged.
           Scale is 1:1 at the target depth. Walls do not
           block it (v5.11 pass-through); sanitizeCamera
           keeps the target on site. */
        var c = center();
        if (c && lastCenter) {
          var dcx = c.x - lastCenter.x, dcy = c.y - lastCenter.y;
          if (dcx || dcy) {
            var fx = camera.target.x -
                  camera.radius * Math.sin(camera.beta) * Math.cos(camera.alpha);
            var fz = camera.target.z -
                  camera.radius * Math.sin(camera.beta) * Math.sin(camera.alpha);
            // forward (camera -> target), ground-projected
            var gx = camera.target.x - fx, gz = camera.target.z - fz;
            var gl = Math.hypot(gx, gz) || 1; gx /= gl; gz /= gl;
            // screen-right on the ground (Babylon left-handed)
            var rx = gz, rz = -gx;
            var scale = 2 * camera.radius *
              Math.tan((camera.fov || 0.8) / 2) /
              Math.max(200, canvas.clientHeight || 600);
            camera.target.x += (rx * dcx - gx * dcy) * scale;
            camera.target.z += (rz * dcx - gz * dcy) * scale;
            camera.target.x = Math.max(-23, Math.min(13, camera.target.x));
            camera.target.z = Math.max(-9, Math.min(26, camera.target.z));
            camera.inertialPanningX = 0; camera.inertialPanningY = 0;
          }
        }
        if (c) lastCenter = c;
      }
    }, true);
    function end(e) {
      var was = pinching || pinchLock;
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) { pinching = false; startDist = 0; lastCenter = null; }
      if (Object.keys(pts).length === 0 && pinchLock) {
        pinchLock = false;
        camera.inertialAlphaOffset = 0; camera.inertialBetaOffset = 0;
        camera.inertialRadiusOffset = 0;
        camera.inertialPanningX = 0; camera.inertialPanningY = 0;
        try { camera.attachControl(canvas, true); } catch (err) {}
      }
      if (was) { e.stopPropagation(); e.preventDefault(); }
      camera.inertialRadiusOffset = 0;
    }
    canvas.addEventListener("pointerup", end, true);
    canvas.addEventListener("pointercancel", end, true);
    window.addEventListener("pointerup", end, true);
    window.addEventListener("pointercancel", end, true);
    window.addEventListener("blur", function () {
      var wasLock = pinchLock;
      pts = {}; pinching = false; pinchLock = false;
      startDist = 0; lastCenter = null;
      if (wasLock) { try { camera.attachControl(canvas, true); } catch (err) {} }
    });
    canvas.addEventListener("wheel", function (e) {
      e.stopPropagation(); e.preventDefault();
      if (typeof camMode !== "undefined" && camMode !== "free" && camMode !== "doll") return;
      var f = Math.exp(Math.max(-0.12, Math.min(0.12, e.deltaY * 0.0012)));
      camera.radius = clampR(camera.radius * f);
      camera.inertialRadiusOffset = 0;
    }, { capture: true, passive: false });
  })();

  // v5.02 (Shoma): weak bloom. Only the brightest things (bare
  // bulbs, window light) bleed a little; the whole picture must
  // not go soft. High threshold + low weight + small kernel.
  // Lightweight set: bloom renders at 1/4 scale, no FXAA/sharpen/
  // grain/DOF, MSAA samples stay 1 (the world is deliberately
  // low-resolution). Internal render width is already capped by
  // the resolution bar, so the extra full-screen pass is small.
  // Toggle lives in settings -> light (hvBloom, default on).
  var bloomOn = true;
  try { bloomOn = localStorage.getItem("hvBloom") !== "off"; } catch (e) {}
  var pipeline = null;
  try {
    pipeline = new DefaultRenderingPipeline("hvPipeline", true, scene, [camera]);
    // v5.11 root fix (Shoma: bloom "not working at all"): the old
    // threshold 0.85 + weight 0.28 meant almost nothing in the
    // scene ever crossed it (pendant glow peaks below it after
    // ACES), so on/off looked identical. Lower threshold, real
    // weight; the lab's emissive spheres prove it on device.
    pipeline.bloomThreshold = 0.72; // v5.14: bright wall close-up flooded the frame
    pipeline.bloomWeight = 0.4; // v5.14: bloom must not white out the frame
    pipeline.bloomKernel = 64;
    pipeline.bloomScale = 0.25;
    pipeline.bloomEnabled = bloomOn;
    pipeline.fxaaEnabled = false;
    pipeline.sharpenEnabled = false;
    pipeline.grainEnabled = false;
    pipeline.chromaticAberrationEnabled = false;
    pipeline.depthOfFieldEnabled = false;
    pipeline.samples = 1;
  } catch (e) { pipeline = null; bloomOn = false; }
  function setBloom(on) {
    bloomOn = !!on;
    try { localStorage.setItem("hvBloom", bloomOn ? "on" : "off"); } catch (e) {}
    if (pipeline) pipeline.bloomEnabled = bloomOn;
    return bloomOn;
  }

  // v5.05 (Shoma): Miles Buckle / PS1-style vertex wobble. The
  // vertex shader rounds clip-space XY to a coarse grid, so
  // vertices jump between grid points as the camera or a person
  // moves. One tiny uniform + a few ALU ops per vertex; no extra
  // pass, texture, mesh or light. Applied to every material as
  // it is created (house StandardMaterials and GLB PBR alike),
  // so building, furniture and people all wobble together.
  // Shadow-depth and bloom passes are untouched.
  var vertexSnapOn = true, vertexSnapStrength = 0.35;
  try {
    var vs0 = JSON.parse(localStorage.getItem("hvVertexSnap") || "null");
    if (vs0) {
      if (vs0.on != null) vertexSnapOn = !!vs0.on;
      if (vs0.strength >= 0 && vs0.strength <= 1)
        vertexSnapStrength = +vs0.strength;
    }
  } catch (e) {}
  function vertexSnapGrid() {
    var st = Math.max(0, Math.min(1, vertexSnapStrength));
    // strength 0 -> 320 columns (barely there), 0.35 -> ~197
    // (subtle default), 1 -> 80 (strong PS1). Rows follow the
    // canvas aspect so grid cells stay roughly square.
    var gx = Math.max(48, Math.round(320 * Math.pow(0.16, st))); // v5.11: stronger mapping so 35% is visible, 100% is unmistakable
    var aspect = canvas.clientHeight > 0
      ? canvas.clientWidth / canvas.clientHeight : 1.25;
    aspect = Math.max(0.45, Math.min(2.2, aspect));
    var gy = Math.max(48, Math.round(gx / aspect));
    return { x: gx, y: gy };
  }
  class HvVertexSnapPlugin extends MaterialPluginBase {
    constructor(material) {
      super(material, "HvVertexSnap", 200, { HV_VERTEX_SNAP: false });
      this.doNotSerialize = true;
      this._enable(true);
    }
    prepareDefines(defines) {
      defines.HV_VERTEX_SNAP =
        vertexSnapOn && vertexSnapStrength > 0.001;
    }
    getUniforms() {
      return {
        ubo: [{ name: "hvSnapGrid", size: 2, type: "vec2" }],
        vertex: "#ifdef HV_VERTEX_SNAP\nuniform vec2 hvSnapGrid;\n#endif\n"
      };
    }
    bindForSubMesh(uniformBuffer) {
      if (vertexSnapOn && vertexSnapStrength > 0.001) {
        var g = vertexSnapGrid();
        uniformBuffer.updateFloat2("hvSnapGrid", g.x, g.y);
      }
    }
    getCustomCode(shaderType) {
      if (shaderType !== "vertex") return null;
      return {
        CUSTOM_VERTEX_MAIN_END:
          "#ifdef HV_VERTEX_SNAP\n" +
          "if (abs(gl_Position.w) > 0.00001) {\n" +
          "  vec2 hvNdc = gl_Position.xy / gl_Position.w;\n" +
          "  vec2 hvHalfGrid = hvSnapGrid * 0.5;\n" +
          "  hvNdc = floor(hvNdc * hvHalfGrid + 0.5) / hvHalfGrid;\n" +
          "  gl_Position.xy = hvNdc * gl_Position.w;\n" +
          "}\n#endif\n"
      };
    }
  }
  var vertexSnapMaterials = new Set();
  function ensureVertexSnap(m) {
    if (!m || vertexSnapMaterials.has(m)) return false;
    try {
      if (m.pluginManager && m.pluginManager.getPlugin &&
          m.pluginManager.getPlugin("HvVertexSnap")) {
        vertexSnapMaterials.add(m);
        return false;
      }
      new HvVertexSnapPlugin(m);
      vertexSnapMaterials.add(m);
      return true;
    } catch (e) { return false; }
  }
  if (scene.onNewMaterialAddedObservable)
    scene.onNewMaterialAddedObservable.add(ensureVertexSnap);
  if (scene.onMaterialRemovedObservable)
    scene.onMaterialRemovedObservable.add(function (m) {
      vertexSnapMaterials.delete(m);
    });
  function setVertexSnap(on, strength) {
    var wasEnabled = vertexSnapOn && vertexSnapStrength > 0.001;
    if (on != null) vertexSnapOn = !!on;
    if (strength != null)
      vertexSnapStrength = Math.max(0, Math.min(1, +strength || 0));
    try {
      localStorage.setItem("hvVertexSnap", JSON.stringify({
        on: vertexSnapOn, strength: vertexSnapStrength }));
    } catch (e) {}
    var nowEnabled = vertexSnapOn && vertexSnapStrength > 0.001;
    scene.materials.forEach(function (m) {
      ensureVertexSnap(m);
      // Strength alone is a uniform update (no recompile, slider
      // stays light); only on/off crossing recompiles defines.
      if (wasEnabled !== nowEnabled && m.markDirty) m.markDirty();
    });
    return { on: vertexSnapOn, strength: vertexSnapStrength,
      grid: vertexSnapGrid(), materials: vertexSnapMaterials.size,
      sceneMaterials: scene.materials.length };
  }

  var hemi = new HemisphericLight("hemi", new Vector3(0.2, 1, 0.1), scene);
  hemi.intensity = 0.38;
  hemi.groundColor = new Color3(0.45, 0.36, 0.26);
  var sun = new DirectionalLight("sun", new Vector3(-0.45, -1, 0.35), scene);
  sun.position = new Vector3(6, 12, -6);
  sun.intensity = 0.32;
  var shadows = new ShadowGenerator(1024, sun);
  shadows.usePercentageCloserFiltering = true;
  shadows.filteringQuality = ShadowGenerator.QUALITY_MEDIUM; // v4.99 lightweight: fewer PCF taps, shadow stays clear
  shadows.bias = 0.0004; shadows.normalBias = 0.02;
  // v4.98 shadow root fix (Shoma: no shadows at noon, light 200%):
  // darkness 0.22 + blur 16 + strong shadowless fill (hemi + point
  // lights) washed contact shadows out entirely. Darkness 0, tighter
  // blur, fixed ortho box over the site, less fill, stronger spots.
  shadows.darkness = 0;
  shadows.getShadowMap().refreshRate = 2; // v5.04 lightweight: 2-frame shadow update
  sun.autoUpdateExtends = false;
  sun.orthoLeft = -17; sun.orthoRight = 17;
  sun.orthoTop = 17; sun.orthoBottom = -17;
  sun.shadowMinZ = 1; sun.shadowMaxZ = 90;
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
    // PCF: blur-exponential at these cone widths erased thin
    // contact shadows (person = a few texels). Root cause of the
    // missing shadows was the 2.9rad cone: the 1024 shadow map
    // covered ~44m, so a person was ~9 texels and blur ate it.
    g.usePercentageCloserFiltering = true;
    g.filteringQuality = ShadowGenerator.QUALITY_MEDIUM;
    g.bias = 0.0004; g.normalBias = 0.02;
    g.darkness = 0;
    g.getShadowMap().refreshRate = 2; // v5.04 lightweight
    shadowCasters.forEach(function (m) { g.addShadowCaster(m); });
    shadowGens.push(g);
    return g;
  }
  // user light level (slider, v4.93), 0..2, default 1
  var lightLevel = 1;
  try { var ll0 = parseFloat(localStorage.getItem("hvLightLevel"));
    if (ll0 >= 0 && ll0 <= 2) lightLevel = ll0; } catch (e) {}
  // v5.00 light adjustment (settings UI, no Tweakpane): colour
  // temperature -1 (cool) .. +1 (warm), shadow strength 0..1.
  // Brightness reuses lightLevel above. Persisted on device.
  var lightTemp = 0, shadowStrength = 1;
  try { var la0 = JSON.parse(localStorage.getItem("hvLightAdjust") || "null");
    if (la0) {
      if (la0.temp >= -1 && la0.temp <= 1) lightTemp = la0.temp;
      if (la0.shadow >= 0 && la0.shadow <= 1) shadowStrength = la0.shadow;
    } } catch (e) {}
  // v5.11 (Shoma 2026-12-14): every room's lighting is now ONE
  // pendant lamp hung at the room centre, and it is the light
  // source. All previous room lighting is gone (living bare bulb,
  // hanging industrial lamp, floor lamp, corridor/atelier/kitchen
  // spots and their fixtures). Rooms were too dark because only
  // four rooms had a light at all; now all twelve interior rooms
  // have one. The fixture is the real model "765027 Loft Lightstar
  // pendant lamp" (LIGHTSTAR GROUP, CC BY 4.0, lazy payload
  // hv-pendant-b64.js, cloned per room, geometry shared).
  // Light/shadow boundary stays soft (Shoma: no hard outline even
  // with a shade): very wide cone + low exponent so there is no
  // circular cut on the floor, and contact-hardening shadows so
  // the penumbra widens with distance like a real shaded bulb.
  // Lightweighting: each pendant only affects meshes in/near its
  // own room (includedOnlyMeshes, reassigned by assignRoomLights
  // when membership changes), so a mesh is lit by hemi + sun +
  // bonfire + 1-3 pendants instead of all fifteen lights; shadow
  // maps are 256 (384 for the big rooms) and caster lists are
  // trimmed to the room radius.
  var PENDANT_ROOMS = [
    // room, rect x1,z1,x2,z2 (plan), ceiling Y, intensity scale,
    // shadow map size, watts (electricity meter)
    ["roomA",    2, 2, 5.667, 5.2,   2.95, 2.17, 256, 10],
    ["roomB",    5.667, 2, 9.333, 5.2, 2.95, 2.17, 256, 10],
    ["roomC",    9.333, 2, 13, 5.2,  2.95, 2.17, 256, 10],
    ["corridor", 2, 5.2, 13, 6.6,    2.95, 2.66, 384, 12],
    ["secret",   2, 6.6, 5.2, 9.0,   2.95, 1.89, 256, 8],
    ["study",    2, 9.0, 5.2, 11.4,  2.95, 2.03, 256, 10],
    ["bath",     2, 11.4, 5.2, 15,   2.95, 2.1, 256, 10],
    ["living",   5.2, 6.6, 13, 11.4, 2.95, 3.5, 384, 16],
    ["entrance", 5.2, 11.4, 8.6, 15, 2.95, 2.1, 256, 10],
    ["kitchen",  8.6, 11.4, 13, 15,  2.95, 2.66, 256, 12],
    ["bridge",   13, 9.8, 16, 11.2,  2.95, 1.89, 256, 8],
    ["atelier",  16, 3, 22, 15,      3.55, 4.34, 384, 18]
  ];
  var PENDANT_H = 0.9; // fixture height at real scale (shade dia 0.36m)
  var pendants = PENDANT_ROOMS.map(function (d) {
    var cx = (d[1] + d[3]) / 2, cz = (d[2] + d[4]) / 2;
    var bulbY = d[5] - PENDANT_H + 0.14; // bulb centre inside shade
    var light = new SpotLight("pendant-" + d[0],
      new Vector3(OX - cx, bulbY, cz - OZ), new Vector3(0, -1, 0),
      2.72, 1.05, scene);
    light.diffuse = new Color3(1, 0.84, 0.64);
    light.specular = new Color3(0, 0, 0);
    var diag = Math.hypot(d[3] - d[1], d[4] - d[2]);
    light.range = diag + 7; // long range: falloff never cuts a circle
    light.intensity = 0;
    light.includedOnlyMeshes = [];
    var gen = makeSpotShadow(light, d[7]);
    // PCF at 256/384 is itself soft-edged; contact-hardening
    // (PCSS) over twelve maps was far too heavy in verification
    // and would hitch on the phone. Softness comes from the
    // wide cone, low exponent, darkness floor and ambient fill.
    gen.getShadowMap().refreshRate = 3;
    return { room: d[0], rect: [d[1], d[2], d[3], d[4]], cx: cx, cz: cz,
      ceilY: d[5], bulbY: bulbY, scale: d[6], watts: d[8],
      radius: diag / 2 + 1.6, light: light, gen: gen, root: null };
  });
  var pendantByRoom = {};
  pendants.forEach(function (p) { pendantByRoom[p.room] = p; });
  // Assign each mesh to the pendants of the room(s) it sits in
  // (rect expanded a little so walls are lit from both sides).
  // Only changed lights are reassigned, so people crossing a room
  // boundary cost one resync, not a full rebuild.
  var pendantAssignSig = "";
  function assignRoomLights() {
    var sets = pendants.map(function () { return []; });
    scene.meshes.forEach(function (m) {
      if (!m.getTotalVertices || !m.getTotalVertices()) return;
      if (m.metadata && m.metadata.outdoorTree) return;
      var c = m.getBoundingInfo().boundingSphere.centerWorld;
      var px = OX - c.x, pz = c.z + OZ;
      // at most the two nearest pendants (walls lit from both
      // sides, but shader light-count variants stay at 1-2)
      var near = [];
      pendants.forEach(function (p, i) {
        var r = p.rect;
        if (px > r[0] - 0.45 && px < r[2] + 0.45 &&
            pz > r[1] - 0.45 && pz < r[3] + 0.45)
          near.push([Math.hypot(px - p.cx, pz - p.cz), i]);
      });
      near.sort(function (a, b) { return a[0] - b[0]; });
      near.slice(0, 2).forEach(function (n) { sets[n[1]].push(m); });
    });
    var sig = sets.map(function (a) { return a.length; }).join(",");
    // membership can change without counts changing (a person
    // swaps rooms with another mesh): include a cheap hash
    var hash = 0;
    sets.forEach(function (a, i) {
      a.forEach(function (m) { hash = (hash * 31 + m.uniqueId + i) | 0; });
    });
    sig += "|" + hash;
    if (sig === pendantAssignSig) return false;
    pendantAssignSig = sig;
    sets.forEach(function (a, i) {
      var cur = pendants[i].light.includedOnlyMeshes;
      var same = cur.length === a.length &&
        a.every(function (m) { return cur.indexOf(m) >= 0; });
      if (!same) pendants[i].light.includedOnlyMeshes = a;
    });
    return true;
  }
  // bonfire point light in the camp lot (plan 28,9): bright, warm,
  // soft distance falloff. v5.07: it now casts real shadows
  // (cube shadow map, 512/face) so every chair, person, stone
  // and log around the fire throws a shadow outward. Range is
  // long so the falloff never cuts in a visible circle.
  var bonfirePoint = new PointLight("bonfirePoint",
    new Vector3(OX - CAMP.cx, 1.3, CAMP.cz - OZ), scene);
  bonfirePoint.diffuse = new Color3(1, 0.58, 0.3);
  bonfirePoint.specular = new Color3(0, 0, 0);
  bonfirePoint.range = 19; bonfirePoint.intensity = bonfireBaseIntensity;
  bonfirePoint.shadowMinZ = 0.25; bonfirePoint.shadowMaxZ = 19;
  makeSpotShadow(bonfirePoint, 512);
  function applyLightAdjust() {
    function tint(base) {
      var cool = [0.7, 0.84, 1], warm = [1, 0.6, 0.36], t = lightTemp;
      var dst = t < 0 ? cool : warm, k = Math.abs(t);
      return new Color3(base[0] + (dst[0] - base[0]) * k,
        base[1] + (dst[1] - base[1]) * k,
        base[2] + (dst[2] - base[2]) * k);
    }
    var lamp = tint([1, 0.84, 0.64]);
    pendants.forEach(function (p) { p.light.diffuse = lamp; });
    if (labLight) {
      labLight.diffuse = lamp;
      labLight.intensity = labState.active ? 2.6 * lightLevel : 0;
    }
    (typeof labGlowMats !== "undefined" && labGlowMats ? labGlowMats : []).forEach(function (m) {
      m.emissiveColor = new Color3(lamp.r * 1.6, lamp.g * 1.6, lamp.b * 1.6);
    });
    // Shadow is never unrecognisable black (Shoma 2026-12-14:
    // painting shadows were crushed flat black; in reality
    // ambient and reflected light always wrap into shadow and
    // the form stays readable). darkness has a floor of 0.24
    // even at maximum shadow strength; the slider lightens
    // from there, capped so shadows never vanish entirely.
    var dk = 0.24 + (1 - shadowStrength) * 0.42;
    shadowGens.forEach(function (g) { g.darkness = dk; });
  }
  applyLightAdjust();
  var pendantMats = []; // bulb glass + shade interior, glow when on
  // v5.11 experiment lab + visible rain (Shoma 2026-12-14):
  // declared here, built later; lab light/meshes stay off until
  // the lab is entered so the house pays nothing for it.
  var labState = { active: false, built: false, rainForce: false,
    atmoForce: false, stations: [] };
  var labRoot = null, labLight = null, labLightGen = null;
  var LAB_READ = { x: 16.5, z: 28.2, dir: Math.PI / 2 };
  var labGlowMats = [], labSmoke = [], labFog = [], labUI = null;
  var weatherOverride = null; // verification / lab rain forcing
  var rainMesh = null, rainDrops = [], rainIntensity = 0;
  function effectiveWeather() {
    return weatherOverride || weather;
  }
  function weatherRainIntensity(w) {
    var c = w && w.weatherCode;
    if (c == null) return 0;
    if (c >= 51 && c <= 55) return 0.35;          // drizzle
    if (c === 56 || c === 57) return 0.45;        // freezing drizzle
    if (c === 61 || c === 66 || c === 80) return 0.6;
    if (c === 63 || c === 81) return 0.8;
    if (c === 65 || c === 67 || c === 82) return 1;
    if (c >= 95) return 1;                        // thunderstorm
    return 0;
  }
  function weatherLabel(w) {
    var c = w && w.weatherCode;
    if (c == null) return "";
    if (c === 0) return "晴れ";
    if (c === 1 || c === 2) return "晴れ時々曇り";
    if (c === 3) return "曇り";
    if (c === 45 || c === 48) return "霧";
    if (c >= 51 && c <= 57) return "霧雨";
    if (c >= 61 && c <= 67) return "雨";
    if (c >= 71 && c <= 77) return "雪";
    if (c >= 80 && c <= 82) return "にわか雨";
    if (c === 85 || c === 86) return "にわか雪";
    if (c >= 95) return "雷雨";
    return "";
  }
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
  function torideNow() {
    // The world's clock is Toride's, not the device's timezone:
    // a phone set elsewhere must not turn 9am into night.
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo", year: "numeric", month: "numeric",
        day: "numeric", hour: "numeric", minute: "numeric",
        second: "numeric", hour12: false }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = +p.value; });
      return o;
    } catch (e) {
      var d = new Date();
      return { year: d.getFullYear(), month: d.getMonth() + 1,
        day: d.getDate(), hour: d.getHours(), minute: d.getMinutes(),
        second: d.getSeconds() };
    }
  }
  function updateEnvironment() {
    var now = new Date();
    var tk = torideNow();
    var minutes = envOverrideMinutes == null
      ? (tk.hour % 24) * 60 + tk.minute + tk.second / 60
      : envOverrideMinutes;
    var shownMinutes = ((Math.floor(minutes) % 1440) + 1440) % 1440;
    var timeText = pad2(Math.floor(shownMinutes / 60)) + ":" +
      pad2(shownMinutes % 60) + ":" +
      (envOverrideMinutes == null ? pad2(tk.second) : "00");
    // Approximate solar position for Toride (latitude 35.9): date gives
    // declination, local clock time gives hour angle. Enough for the
    // room light to follow morning / noon / dusk / night continuously.
    var dayOfYear = Math.floor((Date.UTC(tk.year, tk.month - 1, tk.day) -
      Date.UTC(tk.year, 0, 0)) / 86400000);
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
    var effW = effectiveWeather();
    var cloud = effW.cloudCover == null ? 0.35 : clamp01(effW.cloudCover / 100);
    rainIntensity = labState.rainForce ? 0.85 : weatherRainIntensity(effW);
    if (rainIntensity > 0) cloud = Math.max(cloud, 0.75);
    var east = Math.sin(azim) * Math.cos(elev);
    var north = Math.cos(azim) * Math.cos(elev);
    var up = Math.max(0.04, Math.sin(elev));
    // Plan east is world -x (mirrored plan), north is world -z.
    var sunVec = new Vector3(-east, up, -north).normalize();
    sun.position.copyFrom(sunVec.scale(34).add(new Vector3(-5, 0, 0))); // shadow frustum centred on house+camp
    sun.direction.copyFrom(sunVec.scale(-1));
    if (lightOn) {
      // v5.11 root fix (Shoma: bright rainy morning looked dark,
      // no light coming through the windows): the sun was capped
      // at 0.62 and the brightness slider never touched sun/hemi
      // at all, so daytime was carried by the pendants. Sun is
      // now the daytime source (walls cast, glass does not, so
      // it enters through the window openings), hemi is sky
      // fill, pendants take over as daylight falls. Rain greys
      // and dims the sun but morning stays morning.
      var levelF = 0.35 + 0.65 * lightLevel;
      sun.intensity = daylight * (1.3 - cloud * 0.55) *
        (rainIntensity > 0 ? 0.72 : 1) * levelF;
      sun.diffuse = mix3(new Color3(1, 0.48, 0.22), new Color3(1, 0.96, 0.88),
        smoothstep(0, 28, elev * 180 / Math.PI));
      // ambient / reflected fill: always wraps into shadow so
      // forms stay readable there (never crushed black), while
      // the pendants carry the modelling and contact shadows
      hemi.intensity = (0.15 + daylight * (0.36 - cloud * 0.11)) * levelF;
      hemi.diffuse = mix3(new Color3(0.34, 0.42, 0.66),
        new Color3(1, 0.96, 0.88), daylight);
      hemi.groundColor = mix3(new Color3(0.34, 0.27, 0.2),
        new Color3(0.58, 0.48, 0.36), daylight); // warm bounce off floors/walls
      // interior lights: always on while lighting is ON, stronger
      // as daylight falls; slider scales all. Total budget kept at
      // the v4.94 level, spread over the rooms (wide angle + soft
      // falloff spots, so no round pools of light on the floor).
      var lampBase = (0.58 + (1 - daylight) * 1.22 + twilight * 0.2) * lightLevel;
      // v5.04: rooms nobody has been in for minutes dim down
      var lf = (typeof lifeState !== "undefined" && lifeState)
        ? lifeState.lampFactor : null;
      // every interior light casts shadows now (v5.07); hemi is
      // the only shadowless fill and stays dim so it cannot wash
      // contact shadows out
      pendants.forEach(function (p) {
        var f = lf && lf[p.room] != null ? lf[p.room] : 1;
        p.light.intensity = lampBase * p.scale * f;
      });
      // daytime fire is a small warm accent, not an orange flood
      // (Shoma's 09:01 screenshot: the whole camp ground was one
      // flat orange face at light 195%)
      bonfireBaseIntensity = (0.5 + (1 - daylight) * 2.1) *
        Math.min(1.15, Math.max(0.35, lightLevel));
      bonfirePoint.intensity = bonfireBaseIntensity;
      scene.shadowsEnabled = true; // contact shadows day and night
    } else {
      hemi.intensity = 1.45; hemi.diffuse = new Color3(1, 1, 1);
      hemi.groundColor = new Color3(0.55, 0.5, 0.45);
      sun.intensity = 0; scene.shadowsEnabled = false;
      pendants.forEach(function (p) { p.light.intensity = 0; });
      bonfireBaseIntensity = 1.6; bonfirePoint.intensity = 1.6;
    }
    if (pendantMats.length) {
      var glow = lightOn ? clamp01(0.45 + (1 - daylight) * 0.75 + twilight * 0.35) * Math.min(1.4, lightLevel) : 0;
      pendantMats.forEach(function (m) {
        m.emissiveColor = new Color3(glow, glow * 0.66, glow * 0.34);
      });
    }
    var sky = mix3(new Color3(0.025, 0.04, 0.09),
      new Color3(0.34, 0.48, 0.64), daylight); // v5.15: capped so a sky-filled frame is blue-grey, never white
    sky = mix3(sky, new Color3(0.98, 0.48, 0.24), twilight * 0.42);
    sky = mix3(sky, new Color3(0.40, 0.44, 0.48), cloud * daylight * 0.38);
    scene.clearColor = new Color4(sky.r, sky.g, sky.b, 1);
    // Humid air fogs the glass a little; dry air clears it.
    glassBaseAlpha = effW.humidity == null ? 0.35
      : 0.24 + clamp01((effW.humidity - 35) / 65) * 0.24;
    // weather state is always visible: condition word, and a
    // failed/stale fetch says so instead of silently pretending
    var wAgeMin = weather.fetchedAt
      ? (Date.now() - Date.parse(weather.fetchedAt)) / 60000 : null;
    var wStale = weather.status === "cached" ||
      (wAgeMin != null && wAgeMin > 30);
    var weatherText;
    if (weatherOverride) {
      weatherText = "取手 " + weatherLabel(effW) + "（実験中）";
    } else if (weather.temperature == null) {
      weatherText = weather.status === "unavailable"
        ? "取手 天候取得失敗（明るさは時刻のみ）"
        : "取手 天候を取得中";
    } else {
      weatherText = "取手 " + weatherLabel(weather) + " " +
        weather.temperature.toFixed(1) + "°C・湿度" +
        Math.round(weather.humidity) + "%" +
        (wStale ? "（前回値）" : "");
    }
    var lifeText = (typeof lifeState !== "undefined" && lifeState)
      ? "　電気代 今月¥" + Math.round(lifeState.kwhMonth * 31) : "";
    if (envChip) envChip.textContent = timeText + "　" + weatherText + lifeText;
    envState = { time: timeText, minutes: +minutes.toFixed(2),
      sunElevationDeg: +(elev * 180 / Math.PI).toFixed(2),
      sunAzimuthDeg: +(azim * 180 / Math.PI).toFixed(2),
      daylight: +daylight.toFixed(3), twilight: +twilight.toFixed(3),
      cloudCover: effW.cloudCover, glassAlpha: +glassBaseAlpha.toFixed(3),
      rain: +rainIntensity.toFixed(2), raining: rainIntensity > 0,
      weatherLabel: weatherLabel(effW),
      sunIntensity: +sun.intensity.toFixed(3),
      hemiIntensity: +hemi.intensity.toFixed(3),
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
    m.maxSimultaneousLights = 9;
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

  // v4.98 real textures (Poly Haven CC0, embedded 512px): interior
  // white wallpaper "painted_plaster_wall", atelier paint-stained
  // white plaster "worn_plaster_wall", piano "dark_wood", speaker
  // grille cloth "denim_fabric_03" (tinted charcoal). Exterior stays
  // the ambientCG brick; interior faces get lining panels (wall()).
  var INT_WALL_TEX = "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";
  var ATELIER_WALL_TEX = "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";
  var DARK_WOOD_TEX = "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";
  var SPEAKER_FABRIC_TEX = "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";
  MAT.int.diffuseTexture = photoTex(INT_WALL_TEX, 1, 1);
  MAT.int.diffuseColor = new Color3(1.06, 1.03, 0.98);
  MAT.atelierIn = mat("atelierIn", 1.42, 1.36, 1.26);
  MAT.atelierIn.diffuseTexture = photoTex(ATELIER_WALL_TEX, 1, 1);
  MAT.pianoWood = mat("pianoWood", 1.05, 0.88, 0.76);
  MAT.pianoWood.diffuseTexture = photoTex(DARK_WOOD_TEX, 1, 1);
  MAT.pianoWood.specularColor = new Color3(0.35, 0.3, 0.26);
  MAT.pianoWood.specularPower = 64;
  MAT.speakerFabric = mat("speakerFabric", 0.55, 0.55, 0.6);
  MAT.speakerFabric.diffuseTexture = photoTex(SPEAKER_FABRIC_TEX, 3, 3);
  MAT.speakerCone = mat("speakerCone", 0.16, 0.15, 0.16);
  MAT.speakerCone.diffuseTexture = photoTex(SPEAKER_FABRIC_TEX, 2, 2);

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
  // v5.02 (Shoma): floor room-name labels removed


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
    bridge: [13, 9.8, 16, 11.2], atelier: [16, 3, 22, 15],
    camp: [22, 2, 34, 16]
  };
  var ROOM_WEIGHT = { living: 5, atelier: 5, corridor: 2, kitchen: 2,
    roomA: 1.2, roomB: 1.2, roomC: 1.2, study: 0.001, secret: 0.7,
    bath: 0.7, entrance: 1, bridge: 0.6, camp: 0.001 };
  // doors: centre + the two rooms + unit normal from a to b
  var ROOM_VIA = { living: [9.3, 10.6], entrance: [7.6, 12.6],
    atelier: [19.8, 12.4] };
  var DOORS = [
    { x: 3.5, z: 5.2, a: "roomA", b: "corridor", nx: 0, nz: 1 },
    { x: 7.17, z: 5.2, a: "roomB", b: "corridor", nx: 0, nz: 1 },
    { x: 10.83, z: 5.2, a: "roomC", b: "corridor", nx: 0, nz: 1 },
    { x: 9.0, z: 6.6, a: "corridor", b: "living", nx: 0, nz: 1 },
    { x: 5.2, z: 8.0, a: "secret", b: "living", nx: 1, nz: 0 },
    { x: 5.2, z: 12.0, a: "bath", b: "entrance", nx: 1, nz: 0 },
    { x: 8.2, z: 11.4, a: "living", b: "entrance", nx: 0, nz: 1 },
    { x: 8.6, z: 12.6, a: "entrance", b: "kitchen", nx: 1, nz: 0 },
    { x: 13, z: 10.5, a: "living", b: "bridge", nx: 1, nz: 0 },
    { x: 16, z: 10.5, a: "bridge", b: "atelier", nx: 1, nz: 0 },
    { x: 22, z: 9, a: "atelier", b: "camp", nx: 1, nz: 0 }
  ];
  var BLD_RECTS = { // plan rects, for wall ghosting per building
    main: [2, 2, 13, 15], bridge: [13, 9.8, 16, 11.2],
    atelier: [16, 3, 22, 15], camp: [22, 2, 34, 16]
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
    // v5.12: study front wall removed (open stair hall to living);
    // secret-room and bath segments of this wall stay
    ["z", 5.2, 6.6, 9.0, [doorOp(8.0)], null, "main", "secretSide"],
    ["z", 5.2, 11.4, 15, [doorOp(12.0)], null, "main", "secretSide"],
    ["x", 9.0, 2, 5.2, [], null, "main"],
    ["x", 11.4, 2, 13, [doorOp(8.2)], null, "main"],
    ["z", 8.6, 11.4, 15, [doorOp(12.6)], null, "main"],
    // bridge (glass sides)
    ["x", 9.8, 13, 16, [win(13.5, 15.5, 0.85, 2.25)], "N", "bridge"],
    ["x", 11.2, 13, 16, [win(13.5, 15.5, 0.85, 2.25)], "S", "bridge"],
    // atelier exterior (whitewashed brick, 3.0m)
    ["z", 16, 3, 15, [win(4.2, 8.6, 0.8, 2.5), doorOp(10.5),
      win(11.5, 13.5, 0.8, 2.5)], "W", "atelier", "atelierWall", 3.6],
    ["z", 22, 3, 15, [win(3.6, 7.8, 0.8, 2.5), doorOp(9.0),
      win(10.0, 13.0, 0.8, 2.5)], "E", "atelier", "atelierWall", 3.6],
    ["x", 3, 16, 22, [win(17, 21, 1.0, 2.6)], "N", "atelier", "atelierWall", 3.6],
    ["x", 15, 16, 22, [doorOp(19.0), win(20.2, 21.6, 0.9, 2.3)], "S", "atelier", "atelierWall", 3.6],
    // camp lot walls (brick, 2.2m): west side is the atelier east
    // wall above, plus corner fillers north/south of the atelier
    ["x", 2, 22, 34, [], "N", "camp", "campWall", CAMP.wallH],
    ["x", 16, 22, 34, [], "S", "camp", "campWall", CAMP.wallH],
    ["z", 34, 2, 16, [], "E", "camp", "campWall", CAMP.wallH],
    ["z", 22, 2, 3, [], "W", "camp", "campWall", CAMP.wallH],
    ["z", 22, 15, 16, [], "W", "camp", "campWall", CAMP.wallH]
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
  // interior-only wall segments for camera collision (exterior
  // walls stay passable: dollhouse ghost view zooms through them)
  var WALL_SEGS_INT = [];
  WALL_RUNS.forEach(function (r) {
    if (r[5]) return;
    var axis = r[0], fixed = r[1], a1 = r[2], a2 = r[3];
    var cuts = (r[4] || []).filter(function (o) { return o.door; })
      .sort(function (p, q) { return p.a - q.a; });
    var cur = a1;
    cuts.forEach(function (o) {
      if (o.a > cur) WALL_SEGS_INT.push(axis === "x"
        ? [cur, fixed, o.a, fixed] : [fixed, cur, fixed, o.a]);
      cur = Math.max(cur, o.b);
    });
    if (cur < a2) WALL_SEGS_INT.push(axis === "x"
      ? [cur, fixed, a2, fixed] : [fixed, cur, fixed, a2]);
  });
  // camera collision segments: every wall (interior + exterior +
  // bridge glass) minus door openings, with real wall height.
  // v5.05 root fix: the old camera collision only knew interior
  // walls, so orbiting inside the house passed straight through
  // exterior walls, and a fast drag (>1.2m/frame) teleported
  // through interior ones.
  var WALL_SEGS_CAM = [];
  WALL_RUNS.forEach(function (r) {
    var axis = r[0], fixed = r[1], a1 = r[2], a2 = r[3];
    var ext = !!r[5];
    var h = r[8] || (!ext ? 2.55 : (r[6] === "bridge" ? 2.55 : 3.0));
    var cuts = (r[4] || []).filter(function (o) { return o.door; })
      .sort(function (p, q) { return p.a - q.a; });
    var cur = a1;
    cuts.forEach(function (o) {
      if (o.a > cur) WALL_SEGS_CAM.push({ seg: axis === "x"
        ? [cur, fixed, o.a, fixed] : [fixed, cur, fixed, o.a], ext: ext, h: h });
      cur = Math.max(cur, o.b);
    });
    if (cur < a2) WALL_SEGS_CAM.push({ seg: axis === "x"
      ? [cur, fixed, a2, fixed] : [fixed, cur, fixed, a2], ext: ext, h: h });
  });
  // static furniture obstacle circles (plan coords) people walk around
  var STATIC_OBS = [
    { x: 2.8, z: 3.35, r: 0.8 }, { x: 4.95, z: 2.6, r: 0.55 }, { x: 5.35, z: 4.15, r: 0.5 },
    { x: 6.47, z: 3.35, r: 0.8 }, { x: 8.62, z: 2.6, r: 0.55 }, { x: 9.02, z: 4.15, r: 0.5 },
    { x: 10.13, z: 3.35, r: 0.8 }, { x: 12.28, z: 2.6, r: 0.55 }, { x: 12.68, z: 4.15, r: 0.5 },
    { x: 3.6, z: 7.3, r: 0.55 },                    // secret table
    { x: 4.1, z: 10.82, r: 0.85 }, { x: 2.66, z: 10.2, r: 0.9 },
    { x: 4.1, z: 9.58, r: 0.85 },                   // switchback stair
    { x: 3.05, z: 11.95, r: 0.8 }, { x: 4.55, z: 14.45, r: 0.45 },
    { x: 3.5, z: 14.5, r: 0.4 }, { x: 2.7, z: 14.5, r: 0.4 },   // bath
    { x: 12.6, z: 8.2, r: 0.55 },                   // piano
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
  STATIC_OBS.push({ x: CAMP.cx, z: CAMP.cz, r: 0.85 }); // bonfire
  CAMP_CHAIRS.forEach(function (c) {
    STATIC_OBS.push({ x: c.x, z: c.z, r: 0.34 });
  });
  // physics support surfaces (table tops etc): rect + top height
  var SUPPORTS = [
    { x1: 8.9, z1: 7.9, x2: 11.1, z2: 9.3, top: 0.76 },   // living table
    { x1: 8.7, z1: 11.45, x2: 11.3, z2: 12.05, top: 0.9 }, // kitchen counter N
    { x1: 8.65, z1: 13.3, x2: 9.25, z2: 14.5, top: 0.9 },  // kitchen counter W
    { x1: 17.6, z1: 9.9, x2: 20.4, z2: 11.2, top: 0.86 },  // atelier work table
    { x1: 3.05, z1: 6.95, x2: 4.15, z2: 7.65, top: 0.74 }, // secret table
    { x1: 6.2, z1: 10.1, x2: 7.6, z2: 11.0, top: 0.55 }  // living sofa seat
  ];
  /* ================= zero-penetration collision (v5.04, Shoma) =================
     Acceptance standard: visible embedding is zero (within 2mm proxy
     tolerance) in normal walking, fixed-position activities, throwing
     and being launched. People are not points: the torso is a plan
     capsule (shoulder segment + radius, extruded over body height)
     and the head / upper arms / forearms+hands / thighs / calves /
     feet are capsule segments taken from the actual animated bones
     every frame (scene.onAfterAnimationsObservable, so the pose that
     is about to be drawn is the pose that gets pushed out). Furniture
     is registered as boxes / rotated boxes (OBB) with real heights;
     walls are boxes with their real thickness; door lintels and open
     door leaves are colliders too. Pushable chairs are dynamic OBBs:
     a person walking into one transfers most of the correction to
     the chair (it slides away), and chairs are themselves pushed out
     of walls / static furniture / each other. People separate from
     each other (body-body always, limbs against the other body
     except the two fighters, whose contact is surface-only by spot
     distance). Small props resolve against floor / supports / walls /
     furniture / people / each other, and fast things (thrown cushion,
     launched or knocked-back person) are sub-stepped so a single
     frame step is at most ~2.5cm: no tunnelling through a wall.
     Intended support contact (lying on the assigned bed, sitting on
     the WC, sitting on the sofa to read) is excluded from the solver
     and measured separately as intended contact, never hidden. */
  var BODY_R = 0.35; // navigation clearance radius (steering / goals)
  var COLLIDERS = [];
  var propColliders = {};
  var collisionStats = { frames: 0, lastMaxPen: 0, worstMaxPen: 0,
    worst: null, lastIntendedMaxPen: 0, worstIntendedMaxPen: 0,
    worstIntended: null, lastPropMaxPen: 0, worstPropMaxPen: 0,
    worstProp: null, lastFloorPen: 0, worstFloorPen: 0,
    lastSolveMs: 0, totalSolveMs: 0, lastSegments: 0, lastColliders: 0 };
  function addCollider(name, shape, x, z, hx, hz, y0, y1, rot, opts) {
    opts = opts || {};
    var c = { name: name, shape: shape, x: x, z: z, hx: hx, hz: hz,
      y0: y0, y1: y1, rot: rot || 0, cos: Math.cos(rot || 0),
      sin: Math.sin(rot || 0), supportTop: opts.supportTop,
      boundR: Math.hypot(hx, hz) };
    COLLIDERS.push(c); return c;
  }
  function boxC(name, x, z, hx, hz, y0, y1, rot, opts) {
    return addCollider(name, "box", x, z, hx, hz, y0, y1, rot, opts);
  }
  function cylC(name, x, z, r, y0, y1, opts) {
    return addCollider(name, "circle", x, z, r, r, y0, y1, 0, opts);
  }
  // walls: real thickness (interior 0.09 + lining, exterior 0.12)
  WALL_SEGS.forEach(function (sg) {
    var cx = (sg[0] + sg[2]) / 2, cz = (sg[1] + sg[3]) / 2;
    var hx = Math.max(0.065, Math.abs(sg[2] - sg[0]) / 2);
    var hz = Math.max(0.065, Math.abs(sg[3] - sg[1]) / 2);
    boxC("wall", cx, cz, hx, hz, 0, 3.2, 0);
  });
  DOORS.forEach(function (d) {
    // lintel above the 2.0m door head: a jumping / launched head
    // must not pass through it
    if (d.nz === 1) {
      boxC("doorLintel", d.x, d.z, 0.425, 0.065, 2.0, 3.2, 0);
    } else {
      boxC("doorLintel", d.x, d.z, 0.065, 0.425, 2.0, 3.2, 0);
    }
  });
  // v5.13: exterior doors are real opening leaves now; their
  // colliders are the dynamic doorLeaf colliders in doorStates
  cylC("bonfire", CAMP.cx, CAMP.cz, 0.82, 0, 1.05, { supportTop: 0.18 });
  CAMP_CHAIRS.forEach(function (c) {
    boxC("campChair:" + c.index, c.x, c.z, 0.25, 0.25, 0, 0.98,
      -c.dir, { supportTop: 0.46 });
  });
  // corridor portraits + living mirror (proud of the wall face)
  [4.6, 6.4, 11.6].forEach(function (px) {
    boxC("portrait", px, 6.5, 0.31, 0.035, 1.21, 2.03, 0);
  });
  boxC("mirror", 11, 6.68, 0.75, 0.04, 0.83, 2.08, 0);
  // bare bulbs (a raised arm / jumping head can reach them)
  [[3.8, 5.9, 2.42], [7.5, 5.9, 2.42], [11.2, 5.9, 2.42],
   [7.8, 8.8, 2.68], [10.8, 13.2, 2.45], [19, 6.2, 2.68],
   [19, 12.6, 2.68]].forEach(function (b) {
    boxC("bulb", b[0], b[1], 0.06, 0.06, b[2] - 0.06, b[2] + 0.06, 0);
  });
  // private rooms A/B/C: bed (assigned sleeper contact), desk, chair, wardrobe
  [2, 5.667, 9.333].forEach(function (x0, i) {
    var cx = x0 + 0.8, key = ["person3", "person4", "person5"][i];
    boxC("bed:" + key, cx, 3.35, 0.525, 1.05, 0, 0.52, 0,
      { supportTop: 0.52 });
    boxC("bed:" + key, cx, 2.34, 0.525, 0.04, 0, 0.98, 0);
    boxC("desk", x0 + 2.95, 2.6, 0.55, 0.3, 0, 0.76, 0,
      { supportTop: 0.76 });
    boxC("chair", x0 + 2.95, 3.28, 0.21, 0.23, 0, 0.97, 0,
      { supportTop: 0.48 });
    boxC("wardrobe", x0 + 3.35, 4.15, 0.28, 0.75, 0, 2.05, 0,
      { supportTop: 2.05 });
  });
  boxC("secretTable", 3.6, 7.3, 0.55, 0.35, 0, 0.75, 0, { supportTop: 0.75 });
  boxC("secretShelf", 3.6, 6.82, 0.8, 0.15, 1.68, 1.73, 0, { supportTop: 1.73 });
  boxC("secretFrame", 2.12, 7.9, 0.35, 0.03, 1.2, 2.1, 0);
  boxC("stairFlightA", 4.1, 10.82, 0.9, 0.5, 0, 1.4, 0);
  boxC("stairLanding", 2.66, 10.2, 0.61, 1.12, 0, 1.5, 0);
  boxC("stairFlightB", 4.1, 9.58, 0.9, 0.5, 0, 3.0, 0);
  boxC("tub", 3.05, 11.95, 0.88, 0.41, 0, 0.58, 0, { supportTop: 0.58 });
  boxC("washer", 4.55, 14.45, 0.31, 0.3, 0, 0.85, 0, { supportTop: 0.85 });
  cylC("sink", 3.5, 14.5, 0.25, 0, 0.89, { supportTop: 0.89 });
  cylC("wcSeat", 2.7, 14.42, 0.22, 0, 0.42, { supportTop: 0.42 });
  boxC("wcTank", 2.7, 14.78, 0.22, 0.08, 0.45, 1.0, 0, { supportTop: 1.0 });
  boxC("piano", 12.52, 8.2, 0.42, 0.77, 0, 1.34, 0, { supportTop: 1.34 });
  [7.15, 9.25].forEach(function (z) {
    boxC("speaker", 12.55, z, 0.17, 0.15, 0, 1.48, 0, { supportTop: 1.48 });
  });
  boxC("shoeShelf", 8.32, 14.2, 0.18, 0.56, 0, 0.95, 0, { supportTop: 0.95 });
  cylC("umbrellaStand", 8.25, 13.35, 0.15, 0, 0.55, { supportTop: 0.55 });
  boxC("counterN", 10.0, 11.75, 1.33, 0.34, 0, 0.91, 0, { supportTop: 0.91 });
  boxC("counterW", 8.95, 13.9, 0.34, 0.78, 0, 0.91, 0, { supportTop: 0.91 });
  boxC("fridge", 12.5, 14.5, 0.4, 0.37, 0, 1.82, 0, { supportTop: 1.82 });
  cylC("kitchenTable", 11.0, 13.7, 0.53, 0, 0.77, { supportTop: 0.77 });
  [[10.25, 13.15], [11.75, 14.25]].forEach(function (st) {
    cylC("stool", st[0], st[1], 0.17, 0, 0.49, { supportTop: 0.49 });
  });
  [4.6, 6.6, 8.6].forEach(function (ez, i) {
    boxC("easel", 17.4, ez, 0.56, 0.45, 0, 2.1, Math.PI / 2 - (i - 1) * 0.1);
  });
  boxC("atelierShelf", 21.55, 5.4, 0.21, 1.58, 0, 2.1, 0, { supportTop: 2.1 });
  boxC("atelierSink", 21.6, 8.1, 0.3, 0.55, 0, 0.89, 0, { supportTop: 0.89 });
  boxC("workTable", 19.0, 10.55, 1.4, 0.65, 0, 0.86, 0, { supportTop: 0.86 });
  boxC("storedCanvas", 16.79, 13.95, 0.49, 0.48, 0, 1.25, 0);
  boxC("atelierSofa", 20.85, 14.35, 0.85, 0.48, 0, 1.0, 0, { supportTop: 0.51 });
  // real-model furniture: approximate boxes until the GLB arrives,
  // then registerPropCollider replaces them with the measured AABB
  boxC("prop-table", 10.0, 8.6, 1.1, 0.7, 0, 0.76, 0, { supportTop: 0.76 });
  boxC("sofaLiving", 6.9, 10.85, 0.91, 0.45, 0, 0.92, 0, { supportTop: 0.55 });
  boxC("prop-suitcase", 7.35, 14.45, 0.73, 0.25, 0, 0.75, -0.12,
    { supportTop: 0.75 });
  boxC("prop-cardboard", 2.75, 8.45, 0.26, 0.26, 0, 0.68, -0.3,
    { supportTop: 0.68 });
  boxC("prop-lpg", 12.6, 12.0, 0.21, 0.21, 0, 0.85, -0.4, { supportTop: 0.85 });
  boxC("prop-ladder", 21.6, 11.3, 0.24, 0.48, 0, 1.9, 0);
  boxC("prop-simple", 18.2, 12.9, 0.48, 0.48, 0, 0.55, -0.3,
    { supportTop: 0.55 });

  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var _segTmp = {};
  function segSegClosest(ax, az, bx, bz, cx, cz, dx, dz, out) {
    var ux = bx - ax, uz = bz - az, vx = dx - cx, vz = dz - cz;
    var wx = ax - cx, wz = az - cz;
    var a = ux * ux + uz * uz, b = ux * vx + uz * vz;
    var c = vx * vx + vz * vz, d = ux * wx + uz * wz, e = vx * wx + vz * wz;
    var den = a * c - b * b, s = 0, t = 0;
    if (den > 1e-9) {
      s = clampN((b * e - c * d) / den, 0, 1);
      t = clampN((a * e - b * d) / den, 0, 1);
    } else if (c > 1e-9) t = clampN(e / c, 0, 1);
    for (var i = 0; i < 2; i++) {
      if (c > 1e-9) t = clampN((b * s + e) / c, 0, 1);
      if (a > 1e-9) s = clampN((b * t - d) / a, 0, 1);
    }
    out.ax = ax + ux * s; out.az = az + uz * s;
    out.bx = cx + vx * t; out.bz = cz + vz * t;
    out.d = Math.hypot(out.ax - out.bx, out.az - out.bz);
    return out;
  }
  var _penTmp = { pen: 0, nx: 0, nz: 0 };
  // penetration of a capsule (plan segment ax,az-bx,bz, height span
  // y0..y1, radius r) into a collider. out.nx/nz = push-out direction
  // in plan coords. pen <= 0 means separated / touching.
  function segmentColliderPen(ax, az, bx, bz, y0, y1, r, c, out) {
    out = out || { pen: 0, nx: 0, nz: 0 };
    out.pen = 0; out.nx = 0; out.nz = 0;
    var mx = (ax + bx) / 2, mz = (az + bz) / 2;
    var segHalf = Math.hypot(bx - ax, bz - az) / 2;
    if (Math.hypot(mx - c.x, mz - c.z) > c.boundR + segHalf + r + 0.02)
      return out;
    var yGap = Math.max(c.y0 - y1, y0 - c.y1, 0);
    if (yGap >= r) return out;
    var planD, nx = 0, nz = 0;
    if (c.shape === "circle") {
      var ux = bx - ax, uz = bz - az, len2 = ux * ux + uz * uz;
      var t = len2 > 1e-9
        ? clampN(((c.x - ax) * ux + (c.z - az) * uz) / len2, 0, 1) : 0;
      var px = ax + ux * t, pz = az + uz * t;
      var dc = Math.hypot(px - c.x, pz - c.z);
      planD = dc - c.hx;
      if (dc > 1e-6) { nx = (px - c.x) / dc; nz = (pz - c.z) / dc; }
      else {
        var md = Math.hypot(mx - c.x, mz - c.z) || 1;
        nx = (mx - c.x) / md; nz = (mz - c.z) / md;
      }
    } else {
      // to collider-local coords (rot = plan angle of local x axis)
      function locX(x, z) { return (x - c.x) * c.cos + (z - c.z) * c.sin; }
      function locZ(x, z) { return -(x - c.x) * c.sin + (z - c.z) * c.cos; }
      var lax = locX(ax, az), laz = locZ(ax, az);
      var lbx = locX(bx, bz), lbz = locZ(bx, bz);
      var lmx = (lax + lbx) / 2, lmz = (laz + lbz) / 2;
      var inside = (Math.abs(lax) <= c.hx && Math.abs(laz) <= c.hz) ||
                   (Math.abs(lbx) <= c.hx && Math.abs(lbz) <= c.hz);
      var bd = 1e9, bestAx = 0, bestAz = 0, bestBx = 0, bestBz = 0;
      for (var ei = 0; ei < 4; ei++) {
        var ex1 = ei === 0 || ei === 3 ? -c.hx : c.hx;
        var ez1 = ei < 2 ? -c.hz : c.hz;
        var ex2 = ei === 1 || ei === 2 ? c.hx : -c.hx;
        var ez2 = ei === 0 || ei === 1 ? -c.hz : c.hz;
        if (ei === 0) { ex1 = -c.hx; ez1 = -c.hz; ex2 = c.hx; ez2 = -c.hz; }
        if (ei === 1) { ex1 = c.hx; ez1 = -c.hz; ex2 = c.hx; ez2 = c.hz; }
        if (ei === 2) { ex1 = c.hx; ez1 = c.hz; ex2 = -c.hx; ez2 = c.hz; }
        if (ei === 3) { ex1 = -c.hx; ez1 = c.hz; ex2 = -c.hx; ez2 = -c.hz; }
        segSegClosest(lax, laz, lbx, lbz, ex1, ez1, ex2, ez2, _segTmp);
        if (_segTmp.d < bd) {
          bd = _segTmp.d;
          bestAx = _segTmp.ax; bestAz = _segTmp.az;
          bestBx = _segTmp.bx; bestBz = _segTmp.bz;
        }
      }
      if (inside || bd < 1e-9) {
        var exitX = c.hx - Math.abs(lmx), exitZ = c.hz - Math.abs(lmz);
        var lnx, lnz;
        if (exitX < exitZ) {
          planD = -Math.max(0, exitX);
          lnx = lmx >= 0 ? 1 : -1; lnz = 0;
        } else {
          planD = -Math.max(0, exitZ);
          lnx = 0; lnz = lmz >= 0 ? 1 : -1;
        }
        if (Math.abs(lmx) > c.hx && Math.abs(lmz) > c.hz) {
          // segment spears through a corner, midpoint outside:
          // push perpendicular to the segment, away from the centre
          var sx = bx - ax, sz = bz - az, sl = Math.hypot(sx, sz) || 1;
          nx = -sz / sl; nz = sx / sl;
          if (nx * (mx - c.x) + nz * (mz - c.z) < 0) { nx = -nx; nz = -nz; }
          planD = 0;
        } else {
          nx = lnx * c.cos - lnz * c.sin;
          nz = lnx * c.sin + lnz * c.cos;
        }
      } else {
        planD = bd;
        var lnx2 = (bestAx - bestBx) / bd, lnz2 = (bestAz - bestBz) / bd;
        nx = lnx2 * c.cos - lnz2 * c.sin;
        nz = lnx2 * c.sin + lnz2 * c.cos;
      }
    }
    var dist3 = planD > 0 ? Math.hypot(planD, yGap)
      : (yGap > 0 ? yGap : planD);
    out.pen = r - dist3;
    if (out.pen > 0) { out.nx = nx; out.nz = nz; } else out.pen = 0;
    return out;
  }
  function pointInCollider(x, z, c, pad) {
    pad = pad || 0;
    if (c.shape === "circle")
      return Math.hypot(x - c.x, z - c.z) <= c.hx + pad;
    var dx = x - c.x, dz = z - c.z;
    var lx = dx * c.cos + dz * c.sin, lz = -dx * c.sin + dz * c.cos;
    return Math.abs(lx) <= c.hx + pad && Math.abs(lz) <= c.hz + pad;
  }
  function registerPropCollider(name, root) {
    if (/leafy|simple|cigarette|lighter|lounge|armchair|ottoman/.test(name))
      return;
    root.computeWorldMatrix(true);
    var min = new Vector3(1e9, 1e9, 1e9), max = new Vector3(-1e9, -1e9, -1e9);
    root.getChildMeshes().forEach(function (m) {
      if (!m.getBoundingInfo || !m.getTotalVertices || !m.getTotalVertices())
        return;
      m.computeWorldMatrix(true);
      var bb = m.getBoundingInfo().boundingBox;
      min = Vector3.Minimize(min, bb.minimumWorld);
      max = Vector3.Maximize(max, bb.maximumWorld);
    });
    if (min.x > max.x) return;
    var key = name === "prop-sofa" ? "sofaLiving" : name;
    propColliders[key] = { name: key, shape: "box",
      x: OX - (min.x + max.x) / 2, z: (min.z + max.z) / 2 + OZ,
      hx: (max.x - min.x) / 2, hz: (max.z - min.z) / 2,
      y0: min.y, y1: max.y, rot: 0, cos: 1, sin: 0,
      supportTop: key === "sofaLiving" ? 0.55 : max.y,
      boundR: Math.hypot((max.x - min.x) / 2, (max.z - min.z) / 2) };
    colliderCache = null;
  }
  var colliderCache = null, colliderCacheKey = "";
  function dynamicCollider(f) {
    if (!f._collider) {
      f._collider = { name: f.name, shape: "box", x: f.x, z: f.z,
        hx: f._hx || f.r * 0.82, hz: f._hz || f.r * 0.72,
        y0: 0, y1: f._h || 0.9, rot: -f.rot, cos: 1, sin: 0,
        supportTop: f.name === "prop-ottoman" ? 0.45 : 0.48,
        boundR: Math.hypot(f._hx || f.r * 0.82, f._hz || f.r * 0.72),
        dyn: f };
    }
    return f._collider;
  }
  function updateDynamicCollider(c) {
    var f = c.dyn, th = f.rot, ox = f._ox || 0, oz = f._oz || 0;
    // model-local centre offset -> plan coords (world x is mirrored)
    c.x = f.x - ox * Math.cos(th) - oz * Math.sin(th);
    c.z = f.z - ox * Math.sin(th) + oz * Math.cos(th);
    c.rot = -th; c.cos = Math.cos(c.rot); c.sin = Math.sin(c.rot);
    c.hx = f._hx || f.r * 0.82; c.hz = f._hz || f.r * 0.72;
    c.y1 = f._h || 0.9;
    c.boundR = Math.hypot(c.hx, c.hz);
  }
  function allColliders() {
    var dyn = (typeof dynFurn !== "undefined" && dynFurn) ? dynFurn : [];
    var edits = (typeof editItems !== "undefined" && editItems) ? editItems : [];
    var key = Object.keys(propColliders).length + "|" + dyn.length +
      "|" + edits.length;
    if (!colliderCache || key !== colliderCacheKey) {
      colliderCacheKey = key;
      colliderCache = COLLIDERS.filter(function (c) {
        return !propColliders[c.name];
      });
      Object.keys(propColliders).forEach(function (k) {
        colliderCache.push(propColliders[k]);
      });
      dyn.forEach(function (f) { colliderCache.push(dynamicCollider(f)); });
      edits.forEach(function (r) {
        if (r.floor !== "1F") return;
        var sz = (typeof EDIT_SIZE !== "undefined" && EDIT_SIZE[r.type]) ||
          [0.8, 0.8, 1.0];
        colliderCache.push({ name: "edit:" + r.type, shape: "box",
          x: r.x, z: r.z, hx: sz[0] / 2, hz: sz[1] / 2, y0: 0, y1: sz[2],
          rot: -r.rot, cos: Math.cos(-r.rot), sin: Math.sin(-r.rot),
          supportTop: sz[2], boundR: Math.hypot(sz[0], sz[1]) / 2,
          edit: r });
      });
    }
    colliderCache.forEach(function (c) {
      if (c.dyn) updateDynamicCollider(c);
      else if (c.edit) {
        c.x = c.edit.x; c.z = c.edit.z; c.rot = -c.edit.rot;
        c.cos = Math.cos(c.rot); c.sin = Math.sin(c.rot);
      }
    });
    return colliderCache;
  }
  var LIMB_DEFS = {
    person3: [["head", "NeckTwist01", "Head", 0.14],
      ["upperArmL", "L_Upperarm", "L_Forearm", 0.08],
      ["forearmL", "L_Forearm", "L_Hand", 0.07],
      ["upperArmR", "R_Upperarm", "R_Forearm", 0.08],
      ["forearmR", "R_Forearm", "R_Hand", 0.07],
      ["thighL", "L_Thigh", "L_Calf", 0.11],
      ["calfL", "L_Calf", "L_Foot", 0.09],
      ["footL", "L_Foot", "L_ToeBase", 0.075],
      ["thighR", "R_Thigh", "R_Calf", 0.11],
      ["calfR", "R_Calf", "R_Foot", 0.09],
      ["footR", "R_Foot", "R_ToeBase", 0.075]],
    person4: [["head", "neck_01", "head", 0.14],
      ["upperArmL", "upperarm_l", "lowerarm_l", 0.08],
      ["forearmL", "lowerarm_l", "hand_l", 0.07],
      ["upperArmR", "upperarm_r", "lowerarm_r", 0.08],
      ["forearmR", "lowerarm_r", "hand_r", 0.07],
      ["thighL", "thigh_l", "calf_l", 0.11],
      ["calfL", "calf_l", "foot_l", 0.09],
      ["footL", "foot_l", "ball_l", 0.075],
      ["thighR", "thigh_r", "calf_r", 0.11],
      ["calfR", "calf_r", "foot_r", 0.09],
      ["footR", "foot_r", "ball_r", 0.075]],
    person5: [["head", "mixamorig:Neck", "mixamorig:Head", 0.14],
      ["upperArmL", "mixamorig:LeftArm", "mixamorig:LeftForeArm", 0.08],
      ["forearmL", "mixamorig:LeftForeArm", "mixamorig:LeftHand", 0.07],
      ["upperArmR", "mixamorig:RightArm", "mixamorig:RightForeArm", 0.08],
      ["forearmR", "mixamorig:RightForeArm", "mixamorig:RightHand", 0.07],
      ["thighL", "mixamorig:LeftUpLeg", "mixamorig:LeftLeg", 0.11],
      ["calfL", "mixamorig:LeftLeg", "mixamorig:LeftFoot", 0.09],
      ["footL", "mixamorig:LeftFoot", "mixamorig:LeftToeBase", 0.075],
      ["thighR", "mixamorig:RightUpLeg", "mixamorig:RightLeg", 0.11],
      ["calfR", "mixamorig:RightLeg", "mixamorig:RightFoot", 0.09],
      ["footR", "mixamorig:RightFoot", "mixamorig:RightToeBase", 0.075]]
  };
  function bonePlan(node) {
    var w = node.getAbsolutePosition();
    return { x: OX - w.x, y: w.y, z: w.z + OZ };
  }
  function bodySegment(key, p) {
    var fx = Math.cos(p.dir), fz = Math.sin(p.dir);
    var lx = -fz, lz = fx;
    var cx = p.x + (p._lungeX || 0), cz = p.z + (p._lungeZ || 0);
    var rootY = (p._rootY || 0) + (p._air ? p._air.y : 0) +
      (p._visualY || 0);
    var lying = (p._act && p._act.kind === "sleep" &&
        p._act.phase !== "go" && (p._posePitch || 0) > 0.55) ||
      p._down > 0 || (p.mode === "fight" && (p._pitch || 0) > 0.85);
    if (lying) {
      return { name: "body", ax: cx + fx * 0.12, az: cz + fz * 0.12,
        bx: cx - fx * 1.58, bz: cz - fz * 1.58,
        y0: rootY + 0.08, y1: rootY + 0.62, r: 0.29 };
    }
    var sitting = (p._act && p._act.kind === "toilet" &&
        p._act.phase !== "go") || p.readPhase === "read" ||
      p.readPhase === "campRead" || p._campSit;
    return { name: "body", ax: cx - lx * 0.16, az: cz - lz * 0.16,
      bx: cx + lx * 0.16, bz: cz + lz * 0.16,
      y0: rootY + (sitting ? 0.05 : 0.14),
      y1: rootY + (sitting ? 1.38 : 1.70), r: sitting ? 0.20 : 0.175 };
  }
  function personExceptions(key, p) {
    var ex = {};
    if (p._act && p._act.kind === "sleep" && p._act.phase !== "go")
      ex["bed:" + key] = true;
    if (p._act && p._act.kind === "toilet" && p._act.phase !== "go")
      ex.wcSeat = true;
    if (key === "person5" && (p.readPhase === "read" ||
        p.readPhase === "stand")) ex.sofaLiving = true;
    if (p._campSit && p._campChair != null)
      ex["campChair:" + p._campChair] = true;
    if (p._campPending && p._campPending.chair != null)
      ex["campChair:" + p._campPending.chair] = true;
    if (p._campChair != null) {
      var ownChair = CAMP_CHAIRS[p._campChair];
      if (ownChair && Math.hypot(p.x - ownChair.x, p.z - ownChair.z) < 0.85)
        ex["campChair:" + p._campChair] = true;
    }
    return ex;
  }
  function personEntries() {
    var defs = [
      { key: "person3", p: person3, root: person3Root,
        bones: (typeof c2Bones !== "undefined" && c2Bones) || {} },
      { key: "person4", p: person4, root: person4Root,
        bones: (typeof hBones !== "undefined" && hBones) || {} },
      { key: "person5", p: person5, root: person5Root,
        bones: (typeof p5Bones !== "undefined" && p5Bones) || {} }
    ];
    // Roaming house residents use moving body capsules, not spawn-point obstacles.
    if (houseConstantines) houseConstantines.forEach(function (c) {
      if (c.ready) defs.push({ key: c.key, p: c, root: c.root, bones: {} });
    });
    return defs.map(function (d) {
      var entry = { key: d.key, p: d.p, root: d.root, dx: 0, dz: 0, dy: 0,
        exceptions: personExceptions(d.key, d.p), segments: [] };
      entry.body = bodySegment(d.key, d.p);
      entry.segments.push(entry.body);
      (LIMB_DEFS[d.key] || []).forEach(function (ld) {
        var a = d.bones[ld[1]], b = d.bones[ld[2]];
        if (!a || !b) return;
        var pa = bonePlan(a), pb = bonePlan(b);
        if (Math.hypot((pa.x + pb.x) / 2 - d.p.x,
              (pa.z + pb.z) / 2 - d.p.z) > 1.25) return;
        var len = Math.hypot(pb.x - pa.x, pb.y - pa.y, pb.z - pa.z);
        var parts = Math.max(1, Math.min(3, Math.ceil(len / 0.24)));
        for (var i = 0; i < parts; i++) {
          var t0 = i / parts, t1 = (i + 1) / parts;
          var yA = pa.y + (pb.y - pa.y) * t0;
          var yB = pa.y + (pb.y - pa.y) * t1;
          entry.segments.push({ name: ld[0],
            ax: pa.x + (pb.x - pa.x) * t0, az: pa.z + (pb.z - pa.z) * t0,
            bx: pa.x + (pb.x - pa.x) * t1, bz: pa.z + (pb.z - pa.z) * t1,
            y0: Math.min(yA, yB), y1: Math.max(yA, yB), r: ld[3] });
        }
      });
      // a held cushion is part of the holder's silhouette: it must
      // not be carried through a wall or furniture either
      if (typeof cushionItem === "function") {
        var cit = cushionItem();
        var holderKey = cit && cit.held
          ? (cit.thrownBy === "constantine2" ? "person3"
            : cit.thrownBy === "human4" ? "person4" : "person5") : null;
        if (cit && holderKey === d.key) {
          entry.segments.push({ name: "heldCushion", ax: cit.x, az: cit.z,
            bx: cit.x, bz: cit.z, y0: cit.y - cit.halfH,
            y1: cit.y + cit.halfH, r: 0.23 });
        }
      }
      return entry;
    });
  }
  function isFightPair(a, b) {
    return typeof fight !== "undefined" && fight && fight.a && fight.b &&
      ((fight.a.p === a.p && fight.b.p === b.p) ||
       (fight.a.p === b.p && fight.b.p === a.p));
  }
  function pairPenetration(a, b, includeFightLimbs) {
    var worst = { pen: 0, segment: null, move: "both", nx: 0, nz: 0 };
    function segPen(ea, sa, eb, sb) {
      segSegClosest(sa.ax + ea.dx, sa.az + ea.dz, sa.bx + ea.dx, sa.bz + ea.dz,
        sb.ax + eb.dx, sb.az + eb.dz, sb.bx + eb.dx, sb.bz + eb.dz, _segTmp);
      var yGap = Math.max(sb.y0 - sa.y1, sa.y0 - sb.y1, 0);
      var dist3 = Math.hypot(_segTmp.d, yGap);
      return { pen: sa.r + sb.r - dist3,
        nx: _segTmp.d > 1e-6 ? (_segTmp.ax - _segTmp.bx) / _segTmp.d : 0,
        nz: _segTmp.d > 1e-6 ? (_segTmp.az - _segTmp.bz) / _segTmp.d : 0 };
    }
    var body = segPen(a, a.body, b, b.body);
    if (body.pen > worst.pen)
      worst = { pen: body.pen, segment: "body-body", move: "both",
        nx: body.nx, nz: body.nz };
    var fightPair = isFightPair(a, b);
    function striking(name) {
      return name.indexOf("forearm") === 0 || name.indexOf("foot") === 0;
    }
    for (var i = 1; i < a.segments.length; i++) {
      var sa = a.segments[i];
      // fighters: fist / foot contact is the strike itself (surface
      // contact by spot distance); head / upper arm / thigh / calf
      // must still never embed in the opponent
      if (fightPair && !includeFightLimbs && striking(sa.name)) continue;
      var ra = segPen(a, sa, b, b.body);
      if (ra.pen > worst.pen)
        worst = { pen: ra.pen, segment: sa.name + "-body", move: "a",
          nx: ra.nx, nz: ra.nz };
    }
    for (var j = 1; j < b.segments.length; j++) {
      var sb = b.segments[j];
      if (fightPair && !includeFightLimbs && striking(sb.name)) continue;
      var rb = segPen(b, sb, a, a.body);
      if (rb.pen > worst.pen)
        worst = { pen: rb.pen, segment: "body-" + sb.name, move: "b",
          nx: rb.nx, nz: rb.nz };
    }
    return worst;
  }
  function measurePenetration(entries, colliders, mode) {
    var worst = { pen: 0, person: null, segment: null, collider: null };
    entries.forEach(function (e) {
      e.segments.forEach(function (s) {
        (e.nearColliders || colliders).forEach(function (c) {
          var isEx = !!e.exceptions[c.name];
          if (mode === "normal" && isEx) return;
          if (mode === "intended" && !isEx) return;
          var info = segmentColliderPen(s.ax + e.dx, s.az + e.dz,
            s.bx + e.dx, s.bz + e.dz, s.y0 + e.dy, s.y1 + e.dy, s.r, c, _penTmp);
          if (info.pen > worst.pen)
            worst = { pen: info.pen, person: e.key, segment: s.name,
              collider: c.name };
        });
      });
    });
    for (var i = 0; i < entries.length; i++)
      for (var j = i + 1; j < entries.length; j++) {
        var pp = pairPenetration(entries[i], entries[j], mode === "intended");
        var isFight = isFightPair(entries[i], entries[j]);
        if (mode === "intended" && !isFight) continue;
        if (mode === "normal" && isFight &&
            pp.segment !== "body-body") {
          // striking-limb contact is intended; everything else counts
          pp = pairPenetration(entries[i], entries[j], false);
        }
        if (pp.pen > worst.pen)
          worst = { pen: pp.pen, person: entries[i].key + "/" + entries[j].key,
            segment: pp.segment, collider: "person" };
      }
    return worst;
  }
  function boxBoxPen(a, b, out) {
    out.pen = 0; out.nx = 0; out.nz = 0;
    if (a.y1 <= b.y0 || b.y1 <= a.y0) return out;
    var axes = [[a.cos, a.sin], [-a.sin, a.cos],
                [b.cos, b.sin], [-b.sin, b.cos]];
    var dx = a.x - b.x, dz = a.z - b.z;
    var minOverlap = 1e9, best = null;
    for (var i = 0; i < 4; i++) {
      var ax = axes[i][0], az = axes[i][1];
      var ra = a.hx * Math.abs(ax * a.cos + az * a.sin) +
               a.hz * Math.abs(-ax * a.sin + az * a.cos);
      var rb = b.hx * Math.abs(ax * b.cos + az * b.sin) +
               b.hz * Math.abs(-ax * b.sin + az * b.cos);
      var dist = dx * ax + dz * az;
      var overlap = ra + rb - Math.abs(dist);
      if (overlap <= 0) return out;
      if (overlap < minOverlap) {
        minOverlap = overlap;
        best = [ax * (dist >= 0 ? 1 : -1), az * (dist >= 0 ? 1 : -1)];
      }
    }
    out.pen = minOverlap; out.nx = best[0]; out.nz = best[1];
    return out;
  }
  function moveDynFurn(f, dx, dz) {
    f.x += dx; f.z += dz;
    f.root.position.x -= dx; f.root.position.z += dz;
    if (f._collider) updateDynamicCollider(f._collider);
  }
  function resolveDynamicFurniture(colliders) {
    var maxPen = 0;
    colliders.forEach(function (c, ci) {
      if (!c.dyn) return;
      colliders.forEach(function (o, oi) {
        if (o === c) return;
        if (o.dyn && oi < ci) return; // pair handled once
        var info = boxBoxPen(c, o, _penTmp);
        if (info.pen <= 0.0012) return;
        maxPen = Math.max(maxPen, info.pen);
        if (o.dyn) {
          moveDynFurn(c.dyn, info.nx * info.pen / 2, info.nz * info.pen / 2);
          moveDynFurn(o.dyn, -info.nx * info.pen / 2, -info.nz * info.pen / 2);
        } else {
          moveDynFurn(c.dyn, info.nx * info.pen, info.nz * info.pen);
          var vn = c.dyn.vx * info.nx + c.dyn.vz * info.nz;
          if (vn < 0) {
            c.dyn.vx -= 1.25 * vn * info.nx;
            c.dyn.vz -= 1.25 * vn * info.nz;
          }
        }
      });
    });
    return maxPen;
  }
  function resolveCollisions() {
    if (typeof person3 === "undefined" || !person3Root) return;
    var t0 = performance.now();
    var entries = personEntries();
    var colliders = allColliders();
    entries.forEach(function (e) {
      e.nearColliders = colliders.filter(function (c) {
        return Math.hypot(e.p.x - c.x, e.p.z - c.z) < c.boundR + 1.45;
      });
    });
    for (var iter = 0; iter < 8; iter++) {
      var maxPen = 0;
      entries.forEach(function (e) {
        e.segments.forEach(function (s) {
          e.nearColliders.forEach(function (c) {
            if (e.exceptions[c.name]) return;
            var info = segmentColliderPen(s.ax + e.dx, s.az + e.dz,
              s.bx + e.dx, s.bz + e.dz, s.y0, s.y1, s.r, c, _penTmp);
            // a wall must push back to the side the person came from,
            // never eject them through to the other side
            if ((c.name === "wall" || c.name === "extDoor" ||
                 c.name === "doorLintel") &&
                e.p._safeX != null && s.y1 > c.y0 && s.y0 < c.y1) {
              var thinX = c.hx < c.hz;
              var safeCoord = thinX ? e.p._safeX - c.x : e.p._safeZ - c.z;
              var curCoord = thinX
                ? (s.ax + s.bx) / 2 + e.dx - c.x
                : (s.az + s.bz) / 2 + e.dz - c.z;
              var half = thinX ? c.hx : c.hz;
              // A limb can cross the plane of a wall in a doorway.
              // Only apply the anti-tunnelling correction over the actual
              // wall span, not an infinite plane extending past each jamb.
              var across = thinX ? (s.az + s.bz) / 2 + e.dz - c.z
                                 : (s.ax + s.bx) / 2 + e.dx - c.x;
              var span = thinX ? c.hz + Math.abs(s.bz - s.az) / 2
                               : c.hx + Math.abs(s.bx - s.ax) / 2;
              if (Math.abs(across) <= span + s.r && Math.abs(safeCoord) > half &&
                  (safeCoord > 0) !== (curCoord > 0)) {
                var sign = safeCoord > 0 ? 1 : -1;
                info = { pen: Math.abs(sign * (half + s.r) - curCoord),
                  nx: thinX ? sign : 0, nz: thinX ? 0 : sign };
              }
            }
            if (info.pen <= 0.0012) return;
            maxPen = Math.max(maxPen, info.pen);
            if (c.dyn) {
              // pushable chair: most of the correction moves the
              // chair, the rest stops the person
              var move = info.pen * 0.74;
              moveDynFurn(c.dyn, -info.nx * move, -info.nz * move);
              c.dyn.vx -= info.nx * move * 2.4;
              c.dyn.vz -= info.nz * move * 2.4;
              e.dx += info.nx * info.pen * 0.26;
              e.dz += info.nz * info.pen * 0.26;
            } else {
              e.dx += info.nx * info.pen;
              e.dz += info.nz * info.pen;
            }
          });
        });
      });
      maxPen = Math.max(maxPen, resolveDynamicFurniture(colliders));
      for (var i = 0; i < entries.length; i++)
        for (var j = i + 1; j < entries.length; j++) {
          var a = entries[i], b = entries[j];
          var pp = pairPenetration(a, b, false);
          if (pp.pen <= 0.0012) continue;
          maxPen = Math.max(maxPen, pp.pen);
          var nx = pp.nx, nz = pp.nz;
          if (!nx && !nz) {
            var ddx = a.p.x - b.p.x, ddz = a.p.z - b.p.z;
            var dd = Math.hypot(ddx, ddz) || 1;
            nx = ddx / dd; nz = ddz / dd;
          }
          if (pp.move === "both") {
            a.dx += nx * pp.pen / 2; a.dz += nz * pp.pen / 2;
            b.dx -= nx * pp.pen / 2; b.dz -= nz * pp.pen / 2;
          } else if (pp.move === "b") {
            b.dx += nx * pp.pen; b.dz += nz * pp.pen;
          } else {
            a.dx += nx * pp.pen; a.dz += nz * pp.pen;
          }
        }
      if (maxPen <= 0.0012) break;
    }
    // feet must not sink through the floor (animation overshoot):
    // lift the whole person by the overshoot, except when sitting /
    // lying on a support where the pose owns the height
    var floorPen = 0;
    entries.forEach(function (e) {
      var p = e.p;
      // intended supports (bed / WC / sofa / camp chair) own the
      // height; everything else -- including knocked down, getting
      // up, staggering, drop-kicking -- must stay out of the floor
      if (p._act || p.readPhase === "read" || p.readPhase === "campRead" || p._campSit) return;
      var worst = 0;
      e.segments.forEach(function (s) {
        if (s.name === "body" || s.name === "heldCushion") return;
        if (s.name.indexOf("foot") === 0) {
          // foot bone centre sits ~3.5cm above the sole
          worst = Math.max(worst, 0.035 - s.y0);
        } else {
          // limb capsule underside: a pitched-down body rotates
          // around the feet, so head / thigh / calf capsules are
          // what actually sink through the floorboards
          worst = Math.max(worst, s.r - s.y0);
        }
      });
      if (worst > 0.015 && worst < 0.45) {
        e.dy = worst;
        floorPen = Math.max(floorPen, worst);
      }
    });
    entries.forEach(function (e) {
      var dLen = Math.hypot(e.dx, e.dz);
      collisionStats.worstDelta = Math.max(
        collisionStats.worstDelta || 0, dLen);
      if (dLen > 0.35) { e.dx *= 0.35 / dLen; e.dz *= 0.35 / dLen; }
      if (e.dx || e.dz || e.dy) {
        e.p.x += e.dx; e.p.z += e.dz;
        e.root.position.x -= e.dx;
        e.root.position.z += e.dz;
        e.root.position.y += e.dy;
        var fwd = e.dx * Math.cos(e.p.dir) + e.dz * Math.sin(e.p.dir);
        if (e.p.mode === "walk" && fwd < -0.018) e.p.speedCur *= 0.62;
      }
    });
    entries.forEach(function (e) {
      if (navRoom(e.p)) {
        e.p._safeX = e.p.x; e.p._safeZ = e.p.z;
      }
    });
    var after = measurePenetration(entries, colliders, "normal");
    var intended = measurePenetration(entries, colliders, "intended");
    collisionStats.frames++;
    collisionStats.lastMaxPen = after.pen;
    collisionStats.lastIntendedMaxPen = intended.pen;
    collisionStats.lastFloorPen = floorPen;
    collisionStats.worstFloorPen =
      Math.max(collisionStats.worstFloorPen, floorPen);
    if (after.pen > collisionStats.worstMaxPen) {
      collisionStats.worstMaxPen = after.pen;
      collisionStats.worst = after;
    }
    if (intended.pen > collisionStats.worstIntendedMaxPen) {
      collisionStats.worstIntendedMaxPen = intended.pen;
      collisionStats.worstIntended = intended;
    }
    collisionStats.lastSegments = entries.reduce(function (n, e) {
      return n + e.segments.length;
    }, 0);
    collisionStats.lastColliders = colliders.length;
    collisionStats.lastSolveMs = performance.now() - t0;
    collisionStats.totalSolveMs += collisionStats.lastSolveMs;
  }
  // body-only resolution for sub-stepped knockback / launch / fetch
  // movement, where bone poses are not yet evaluated for this frame
  function resolveBodyColliders(p) {
    var key = p === person3 ? "person3" : p === person4 ? "person4" : "person5";
    var seg = bodySegment(key, p);
    var ex = personExceptions(key, p);
    var colliders = allColliders();
    for (var iter = 0; iter < 3; iter++) {
      var moved = 0;
      colliders.forEach(function (c) {
        if (ex[c.name]) return;
        var info = segmentColliderPen(seg.ax, seg.az, seg.bx, seg.bz,
          seg.y0, seg.y1, seg.r, c, _penTmp);
        if (info.pen <= 0.0012) return;
        var dx = info.nx * info.pen, dz = info.nz * info.pen;
        if (c.dyn) {
          moveDynFurn(c.dyn, -dx * 0.74, -dz * 0.74);
          dx *= 0.26; dz *= 0.26;
        }
        p.x += dx; p.z += dz;
        seg.ax += dx; seg.az += dz; seg.bx += dx; seg.bz += dz;
        moved = Math.max(moved, info.pen);
      });
      if (moved <= 0.0012) break;
    }
  }
  function resolvePropColliders(it) {
    if (it.held) return 0;
    var colliders = allColliders();
    var worstAfter = 0;
    var near = colliders.filter(function (c) {
      return Math.hypot(it.x - c.x, it.z - c.z) < c.boundR + it.r + 0.35;
    });
    for (var iter = 0; iter < 3; iter++) {
      var moved = 0;
      near.forEach(function (c) {
        var bottom = it.y - it.halfH;
        if (c.supportTop != null && bottom >= c.supportTop - 0.035 &&
            pointInCollider(it.x, it.z, c, 0.02)) return; // resting on it
        var info = segmentColliderPen(it.x, it.z, it.x, it.z,
          bottom, it.y + it.halfH, it.r, c, _penTmp);
        if (info.pen <= 0.001) return;
        it.x += info.nx * info.pen;
        it.z += info.nz * info.pen;
        var vn = it.vx * info.nx + it.vz * info.nz;
        if (vn < 0) {
          it.vx -= 1.45 * vn * info.nx;
          it.vz -= 1.45 * vn * info.nz;
          it.vx *= 0.92; it.vz *= 0.92;
          if (typeof physLog === "function") physLog("collider-hit", it.name);
        }
        moved = Math.max(moved, info.pen);
      });
      if (moved <= 0.001) break;
    }
    near.forEach(function (c) {
      var bottom = it.y - it.halfH;
      if (c.supportTop != null && bottom >= c.supportTop - 0.035 &&
          pointInCollider(it.x, it.z, c, 0.02)) return;
      var info = segmentColliderPen(it.x, it.z, it.x, it.z,
        bottom, it.y + it.halfH, it.r, c, _penTmp);
      if (info.pen > worstAfter) {
        worstAfter = info.pen;
        if (info.pen > collisionStats.worstPropMaxPen) {
          collisionStats.worstPropMaxPen = info.pen;
          collisionStats.worstProp = { pen: info.pen, item: it.name,
            collider: c.name };
        }
      }
    });
    collisionStats.lastPropMaxPen = worstAfter;
    return worstAfter;
  }


  // extra materials for the house (mat() caps simultaneous lights at 8:
  // Babylon only feeds the first N scene lights to a material, in scene
  // order, so the 8 house lights are ordered by importance)
  MAT.atelierWall = mat("atelierWall", 1.38, 1.32, 1.2);
  MAT.atelierWall.diffuseTexture = MAT.ext.diffuseTexture;
  MAT.campWall = mat("campWall", 0.78, 0.62, 0.5);
  MAT.campWall.diffuseTexture = MAT.ext.diffuseTexture;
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
    var tones = ["#e8e2d4", "#ded4c2", "#262626", "#1d1d1f"];
    ctx.fillStyle = tones[0]; ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = tones[1]; ctx.fillRect(128, 128, 128, 128);
    ctx.fillStyle = tones[2]; ctx.fillRect(128, 0, 128, 128);
    ctx.fillStyle = tones[3]; ctx.fillRect(0, 128, 128, 128);
    for (var i = 0; i < 420; i++) { // wear, grit, scuffs
      ctx.fillStyle = Math.random() < 0.5 ? "#000" : "#fff";
      ctx.globalAlpha = 0.03 + Math.random() * 0.09;
      ctx.fillRect(Math.random() * 256, Math.random() * 256,
        1 + Math.random() * 7, 1 + Math.random() * 3);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.strokeRect(0, 0, 256, 256);
  });
  MAT.floorBath = mat("floorBath", 1, 1, 1);
  MAT.floorBath.diffuseTexture = patternTex(function (ctx) {
    ctx.fillStyle = "#b9c8c4"; ctx.fillRect(0, 0, 256, 256);
    for (var ty = 0; ty < 4; ty++) for (var tx = 0; tx < 4; tx++) {
      ctx.fillStyle = ["#b9c8c4", "#aec0ba", "#c2d0ca", "#a7bab2"]
        [Math.floor(Math.random() * 4)];
      ctx.fillRect(tx * 64, ty * 64, 64, 64);
    }
    for (var i = 0; i < 260; i++) {
      ctx.fillStyle = Math.random() < 0.6 ? "#5d7268" : "#eef4f1";
      ctx.globalAlpha = 0.04 + Math.random() * 0.08;
      ctx.fillRect(Math.random() * 256, Math.random() * 256,
        1 + Math.random() * 5, 1 + Math.random() * 3);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgba(70,90,88,.55)"; ctx.lineWidth = 3;
    for (var i = 0; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(256, i * 64); ctx.stroke();
    }
  });
  // v5.06 (Shoma): atelier canvases carry real works by favourite
  // artists from the encyclopedia (artists.json). Each work was
  // chosen so its image width/height ratio matches the canvas it
  // sits on (easel face 1.04x1.34m = 0.776, stored canvas
  // 0.95x1.25m = 0.76) within 1%, so nothing is stretched. Only the face texture changes:
  // the canvas geometry is untouched, so the painting cannot float
  // or protrude from the canvas surface. Images load straight from
  // Drive at w512 (small; the canvases are ~1m in a phone viewport).
  var easelNodes = []; // v5.13 real easel model anchors
  var ATELIER_ART = [
    // easels (canvas ratio 0.776; image ratios measured 0.773-0.782)
    { artist: "Gommaar Gilliams", title: "Calitea (2022)",
      ratio: 0.782, id: "1Mj5hycd0CQE2YLFxwmN0UOMsyIJV-QxC" },
    { artist: "Koji Nakazono", title: "Untitled (2014)",
      ratio: 0.777, id: "1JuMSvpGLyll_lzkJzO_HwgpYlwE4md8L" },
    { artist: "Mamma Andersson", title: "The Lost Paradise I (2020)",
      ratio: 0.773, id: "1Avgc6k-F0JgtbHZ9ePiQnLiAen1FVR1y" },
    // stored canvases leaning at the wall (canvas ratio 0.76;
    // image ratios measured 0.756-0.765)
    { artist: "Mark Rothko", title: "No. 3/No. 13 (1949)",
      ratio: 0.756, id: "1ULBMye9DYB-GcgbGM4VkzuwZXtRhGX57" },
    { artist: "Luc Tuymans", title: "Orchid (1998)",
      ratio: 0.762, id: "1r9RJHsV9nfy091hrFkikoMtiUXPEErh2" },
    { artist: "Michael Borremans", title: "The Talent (2023)",
      ratio: 0.765, id: "1XjJZ1pmzMFKHookH4PqL3nqKKHheetAb" },
    { artist: "Kazu Wakita", title: "Pigeon House (1967)",
      ratio: 0.763, id: "1Nj7f7z6OKjLnfw3ax5jqZPl1PlnI8Ih2" }
  ];
  var atelierArtMats = [];
  function artworkMat(art) {
    var m = mat("atelierArt" + (++seq), 1, 1, 1);
    var tex = new Texture(
      "https://lh3.googleusercontent.com/d/" + art.id + "=w512", scene);
    tex.wrapU = Texture.CLAMP_ADDRESSMODE;
    tex.wrapV = Texture.CLAMP_ADDRESSMODE;
    tex.anisotropicFilteringLevel = 4;
    m.diffuseTexture = tex;
    m.specularColor = new Color3(0.02, 0.02, 0.02);
    art.material = m; art.texture = tex;
    atelierArtMats.push(m);
    return m;
  }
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
  // GPT review (v5.04): static geometry merges by zone (room scale)
  // + material, never as one whole-house mesh; anything that moves
  // (people, props, pushable chairs, edit items) stays independent.
  var MERGE_PARTS = null; // every fbox/fcyl part is static furniture
  function fbox(name, w, h, d, px, py, pz, material, ry) {
    var mesh = box("1F", name, w, h, d, px, py, pz, material);
    if (ry) mesh.rotation.y = ry;
    // v5.04 lightweight: repeated static small parts merge by
    // material + zone at startup (draw calls, not appearance)
    mesh.metadata = { mergeStatic: true, mergeKeep: true };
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
    mesh.metadata = { mergeStatic: true, mergeKeep: true };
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
            addCaster(fmesh); fmesh.freezeWorldMatrix();
            extWalls.push({ mesh: fmesh, material: fm, side: side, plane: plane,
              axis: axis, dir: dir, glass: true, group: group, bld: opt.bld || "main" });
          }
          if (s.lo < 1.55 && s.hi > 1.55) {
            var tm = frameBase.clone("winFrameMat" + (++seq));
            var tmesh = axis === "x"
              ? box(group, "winBar", len, 0.06, 0.09, mid, y + 1.55, fixed, tm)
              : box(group, "winBar", 0.09, 0.06, len, fixed, y + 1.55, mid, tm);
            tmesh.metadata = { noReflect: true };
            addCaster(tmesh); tmesh.freezeWorldMatrix();
            extWalls.push({ mesh: tmesh, material: tm, side: side, plane: plane,
              axis: axis, dir: dir, glass: true, group: group, bld: opt.bld || "main" });
          }
        }
      }
      if (!s.glass) { setBrickUV(mesh, axis, s.a, len, s.lo, h);
        if (!side) mesh.metadata = { mergeStatic: true, mergeKeep: true };
        addCaster(mesh); mesh.freezeWorldMatrix(); }
      // v4.98: interior lining (white wallpaper / atelier stained
      // plaster) on the inside face of exterior walls; brick stays
      // outside. Ghosts together with its wall segment. Camp lot
      // walls stay brick on both faces (no lining in the lot).
      if (side && !s.glass && opt.bld !== "camp") {
        var linMat = ((opt.bld === "atelier") ? MAT.atelierIn : MAT.int)
          .clone("linMat" + (++seq));
        if (linMat.diffuseTexture) {
          linMat.diffuseTexture = linMat.diffuseTexture.clone();
          linMat.diffuseTexture.uScale = 1; linMat.diffuseTexture.vScale = 1;
        }
        var inward = (side === "N" || side === "W") ? 1 : -1;
        var off = inward * (T / 2 + 0.008);
        var lin = axis === "x"
          ? box(group, "lining", len, h, 0.012, mid, y + s.lo + h / 2, fixed + off, linMat)
          : box(group, "lining", 0.012, h, len, fixed + off, y + s.lo + h / 2, mid, linMat);
        setBrickUV(lin, axis, s.a, len, s.lo, h);
        lin.freezeWorldMatrix();
        extWalls.push({ mesh: lin, material: linMat, side: side,
          plane: axis === "x" ? fixed - OZ : OX - fixed, axis: axis,
          dir: side === "S" || side === "W" ? 1 : -1, glass: false,
          group: group, bld: opt.bld || "main" });
      }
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
  // v5.12 (Shoma 2026-12-14): ceilings exist for LIGHT, not for
  // sight. Invisible slabs over main house / bridge / atelier cast
  // the sun's shadow, so daylight enters only through the window
  // openings and rooms get their real ceiling darkness, while the
  // dollhouse view still sees straight in (no colour, no depth).
  // Rain likewise stops at the roof (updateRain). Pendant spots
  // hang below the slab, so it is a caster for the sun only.
  (function invisibleCeilings() {
    var cm = new StandardMaterial("ceilingShadowOnly", scene);
    cm.disableColorWrite = true;
    cm.disableDepthWrite = true;
    [[7.5, 8.5, 11.2, 13.2, 3.02],      // main house
     [14.5, 10.5, 3.2, 1.6, 3.02],      // bridge
     [19, 9, 6.2, 12.2, 3.62]].forEach(function (c, i) {  // atelier
      var slab = MeshBuilder.CreateBox("ceilingSlab" + i,
        { width: c[2], height: 0.08, depth: c[3] }, scene);
      slab.position.set(OX - c[0], c[4], c[1] - OZ);
      slab.material = cm;
      slab.isPickable = false;
      slab.receiveShadows = false;
      slab.metadata = { neverGhost: true, noReflect: true };
      shadows.addShadowCaster(slab);   // sun only, not pendants
      slab.freezeWorldMatrix();
    });
  })();
  // walls from the plan runs
  WALL_RUNS.forEach(function (r) {
    wall(G, r[0], r[1], r[2], r[3], y, r[4], r[5],
      { bld: r[6], mat: r[7] ? MAT[r[7]] : null, h: r[8] || (r[5] ? WALL_H : 2.55) });
  });
  // v5.08 floor-plan decisions (the decidable undecided points):
  // atelier ceiling 3.6m with exposed beams (north window stays
  // the main daylight), secret-room entrance is a sliding
  // bookshelf door on the living-room side. 2F use stays undecided.
  (function atelierBeams() {
    for (var bz = 4.2; bz <= 14.01; bz += 1.96)
      fbox("atelierBeam", 6.0, 0.18, 0.14, 19, 3.48, bz, MAT.woodDark);
    fbox("atelierRidge", 0.16, 0.2, 12.0, 19, 3.56, 9, MAT.woodDark);
  })();
  var secretDoor = { node: null, open: 0, x: 5.38, z: 8.0 };
  (function buildSecretDoor() {
    var node = new TransformNode("secretBookshelfDoor", scene);
    node.position.set(OX - secretDoor.x, 0, secretDoor.z - OZ);
    secretDoor.node = node;
    function part(w, h, d, lx, ly, lz, material) {
      var m = MeshBuilder.CreateBox("secretDoorPart" + (++seq),
        { width: w, height: h, depth: d }, scene);
      m.position.set(lx, ly, lz);
      m.material = material; m.isPickable = false;
      m.receiveShadows = true; addCaster(m);
      m.parent = node;
      return m;
    }
    // frame: depth x 0.26, width z 0.98, height 2.12
    part(0.26, 2.12, 0.05, 0, 1.06, -0.465, MAT.woodDark);
    part(0.26, 2.12, 0.05, 0, 1.06, 0.465, MAT.woodDark);
    part(0.26, 0.05, 0.98, 0, 2.095, 0, MAT.woodDark);
    part(0.26, 0.08, 0.98, 0, 0.04, 0, MAT.woodDark);
    part(0.03, 2.12, 0.98, -0.115, 1.06, 0, MAT.woodMid); // back panel
    var spineCols = [[0.42,0.12,0.14],[0.16,0.24,0.36],[0.2,0.32,0.2],
      [0.55,0.42,0.2],[0.3,0.2,0.36],[0.62,0.55,0.42],[0.14,0.14,0.16]];
    for (var sh = 0; sh < 4; sh++) {
      var sy = 0.14 + sh * 0.5;
      part(0.24, 0.035, 0.9, 0, sy, 0, MAT.woodDark);
      var zz = -0.42;
      var bi = 0;
      while (zz < 0.38) {
        var bw = 0.035 + ((sh * 7 + bi * 3) % 4) * 0.012;
        var bh = 0.3 + ((sh + bi) % 3) * 0.045;
        var col = spineCols[(sh * 3 + bi) % spineCols.length];
        part(0.17, bh, bw, 0.01, sy + 0.02 + bh / 2, zz + bw / 2,
          mat("spine" + sh + "_" + bi, col[0], col[1], col[2]));
        zz += bw + 0.006; bi++;
      }
    }
  })();
  function updateSecretDoor(dt) {
    if (!secretDoor.node) return;
    var near = false;
    var folks = [person3];
    if (typeof person4 !== "undefined" && person4) folks.push(person4);
    if (typeof person5 !== "undefined" && person5) folks.push(person5);
    folks.forEach(function (p) {
      if (Math.hypot(p.x - secretDoor.x, p.z - secretDoor.z) < 1.35)
        near = true;
    });
    var goal = near ? 1 : 0;
    var prev = secretDoor.open;
    secretDoor.open += Math.max(-dt * 1.4,
      Math.min(dt * 1.4, goal - secretDoor.open));
    if (secretDoor.open !== prev) {
      // slides south along the living-room wall (plan +z)
      secretDoor.node.position.z =
        secretDoor.z - OZ + secretDoor.open * 1.02;
      if (prev === 0 && secretDoor.open > 0)
        sePlay("creak", secretDoor.x, secretDoor.z, 0.4, 400);
    }
  }
  // ---- world SE (v5.08): real CC0 samples via window.HVSE
  // (index.html). v5.21 (Shoma): footsteps were far too loud --
  // a person far away was clearly audible. The old curve was
  // measured from the camera TARGET with a gentle 1/(1+0.22d)
  // falloff, so 20m away still played at ~1/5 volume and the
  // audibility threshold sat ~150m out. Realism rules now:
  // the ear is at the camera POSITION (zooming out really does
  // move you away), level falls with distance roughly like
  // sound pressure (near 1/d, a bit steeper indoors), each
  // wall between ear and source cuts level hard and muffles
  // (lowpass, passed to HVSE), and beyond a hard range the
  // sound simply does not exist. Footsteps are quiet, short-
  // range sounds; impacts/doors carry a little further.
  function seWallCount(x1, z1, x2, z2) {
    // count wall segments crossed by the ear->source line in
    // plan coords. WALL_SEGS already has door openings cut
    // out, so sound through an open doorway is unoccluded;
    // windows are not cut, so they occlude like wall.
    var n = 0;
    for (var i = 0; i < WALL_SEGS.length; i++) {
      var w = WALL_SEGS[i];
      var d1 = (x2 - x1) * (w[1] - z1) - (z2 - z1) * (w[0] - x1);
      var d2 = (x2 - x1) * (w[3] - z1) - (z2 - z1) * (w[2] - x1);
      var d3 = (w[2] - w[0]) * (z1 - w[1]) - (w[3] - w[1]) * (x1 - w[0]);
      var d4 = (w[2] - w[0]) * (z2 - w[1]) - (w[3] - w[1]) * (x2 - w[0]);
      if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) n++;
    }
    return n;
  }
  function sePlay(kind, px, pz, base, minGapMs) {
    if (!window.HVSE) return;
    // ear at the camera position, in plan coords + height
    var sb = Math.sin(camera.beta);
    var ex = OX - (camera.target.x +
      camera.radius * sb * Math.cos(camera.alpha));
    var ez = camera.target.z +
      camera.radius * sb * Math.sin(camera.alpha) + OZ;
    var ey = camera.target.y + camera.radius * Math.cos(camera.beta);
    var d = Math.hypot(px - ex, pz - ez, Math.max(0, ey - 0.1));
    var step = kind.indexOf("step") === 0;
    var range = step ? 16 : 30;      // beyond this: silence
    if (d > range) return;
    var ref = step ? 1.6 : 2.5;      // full level inside ref
    var fall = Math.pow(ref / Math.max(d, ref), step ? 1.7 : 1.35);
    var walls = seWallCount(ex, ez, px, pz);
    var gain = (base == null ? 0.6 : base) * fall *
      Math.pow(0.38, walls);
    if (gain < 0.012) return;
    // muffle: walls kill the top end; distance eats a little
    // air absorption too. Cutoff in Hz, 0 = no extra filter.
    var cutoff = 0;
    if (walls > 0) cutoff = [0, 900, 520, 360][Math.min(walls, 3)];
    if (d > 7) {
      var air = d > 12 ? 1800 : 2800;
      cutoff = cutoff ? Math.min(cutoff, air) : air;
    }
    window.HVSE.play(kind, gain, minGapMs || 0, cutoff);
  }
  var seStepAcc = {};
  function updateFootsteps(dt) {
    var folks = [["person3", person3]];
    if (typeof person4 !== "undefined" && person4)
      folks.push(["person4", person4]);
    if (typeof person5 !== "undefined" && person5)
      folks.push(["person5", person5]);
    folks.forEach(function (e) {
      var key = e[0], p = e[1];
      var st = seStepAcc[key] || (seStepAcc[key] =
        { x: p.x, z: p.z, acc: 0 });
      var moved = Math.hypot(p.x - st.x, p.z - st.z);
      st.x = p.x; st.z = p.z;
      if (moved > 0.5) { st.acc = 0; return; } // teleport/launch
      if ((p.speedCur || 0) < 0.25 || p._air) return;
      st.acc += moved;
      if (st.acc >= (st.stride || 0.72)) { // one stride, never metronomic
        st.acc = 0;
        st.stride = 0.6 + Math.random() * 0.28;
        var gravel = p.x > 22 || p.x < 2 || p.z < 2 || p.z > 15;
        var room = (typeof roomAt === "function") ? roomAt(p.x, p.z) : null;
        var wetOut = gravel && typeof PHYS !== "undefined" && PHYS &&
          PHYS.state.wet > 0.45;
        var kind = wetOut ? "stepWet" : gravel ? "stepGravel"
          : (room === "bath" || room === "kitchen") ? "stepTile"
          : (room === "living" || room === "roomA" || room === "roomB" ||
             room === "roomC" || room === "secret") ? "stepCarpet"
          : "stepWood";
        sePlay(kind, p.x, p.z, kind === "stepCarpet" ? 0.2 : 0.34, 90);
      }
    });
  }
  // Camp lot ground, bonfire and 10 radial chairs (v5.05).
  (function buildCamp() {
    var dirtM = mat("campDirt", 1, 1, 1);
    dirtM.diffuseTexture = patternTex(function (ctx) {
      ctx.fillStyle = "#6d5b43"; ctx.fillRect(0, 0, 256, 256);
      for (var b = 0; b < 46; b++) { // broad uneven patches
        ctx.fillStyle = ["#75634a", "#63523c", "#7d6c50"][b % 3];
        ctx.globalAlpha = 0.1 + Math.random() * 0.16;
        ctx.beginPath();
        ctx.ellipse(Math.random() * 256, Math.random() * 256,
          18 + Math.random() * 55, 10 + Math.random() * 34,
          Math.random() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      for (var i = 0; i < 1500; i++) {
        ctx.fillStyle = ["#7a684d", "#5d4d38", "#867354", "#4f4232"]
          [Math.floor(Math.random() * 4)];
        ctx.globalAlpha = 0.2 + Math.random() * 0.55;
        ctx.fillRect(Math.random() * 256, Math.random() * 256,
          1 + Math.random() * 4, 1 + Math.random() * 3);
      }
      ctx.globalAlpha = 1;
    });
    roomFloor(CAMP.x1, CAMP.z1, CAMP.x2, CAMP.z2, dirtM, 2);
    var ashM = mat("campAsh", 0.36, 0.33, 0.3);
    var stoneM = mat("campStone", 0.52, 0.5, 0.46);
    var logM = mat("campLog", 0.3, 0.19, 0.11);
    var charM = mat("campChar", 0.08, 0.06, 0.05);
    // v5.07: ash/gravel discs get a jittered, irregular rim --
    // the old perfect cylinders had a hard circular edge that
    // read as a round pool of light cut off mid-ground (Shoma).
    // (An alpha-gradient plane was tried first and rendered as a
    // black square in this material setup, so geometry it is.)
    function ashDisc(name, size, y, material, seed) {
      var p = MeshBuilder.CreateDisc(name + (++seq),
        { radius: size / 2, tessellation: 56 }, scene);
      var pos = p.getVerticesData("position");
      for (var i = 0; i < pos.length / 3; i++) {
        var vx = pos[i * 3], vy = pos[i * 3 + 1];
        var r = Math.hypot(vx, vy);
        if (r > size * 0.49) {
          var a = Math.atan2(vy, vx);
          var k = 0.8 + 0.2 * Math.abs(Math.sin(a * 3 + seed) *
            Math.cos(a * 5 - seed));
          pos[i * 3] = vx * k; pos[i * 3 + 1] = vy * k;
        }
      }
      p.setVerticesData("position", pos);
      p.rotation.x = Math.PI / 2;
      p.position.set(OX - CAMP.cx, y, CAMP.cz - OZ);
      p.material = material; p.isPickable = false;
      p.receiveShadows = true;
      p.metadata = { neverGhost: true, noReflect: true };
      groups["1F"].push(p); p.freezeWorldMatrix();
      return p;
    }
    ashDisc("campGravel", 5.4, 0.02, ashM, 1.7);
    ashDisc("campAshPit", 2.5, 0.035, charM, 4.2);
    for (var si = 0; si < 14; si++) {
      var sa = si * Math.PI * 2 / 14 + (Math.random() - 0.5) * 0.16;
      var sr = 0.82 + (Math.random() - 0.5) * 0.14;
      var stone = MeshBuilder.CreateSphere("campStone" + (++seq),
        { diameter: 0.24 + Math.random() * 0.18, segments: 7 }, scene);
      stone.scaling.set(0.9 + Math.random() * 0.55,
        0.45 + Math.random() * 0.35, 0.75 + Math.random() * 0.45);
      stone.rotation.set((Math.random() - 0.5) * 0.4,
        Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.4);
      stone.position.set(OX - (CAMP.cx + Math.cos(sa) * sr),
        0.07 + Math.random() * 0.06,
        CAMP.cz + Math.sin(sa) * sr - OZ);
      stone.material = stoneM; stone.isPickable = false;
      stone.receiveShadows = true;
      stone.metadata = { mergeStatic: true, mergeKeep: true };
      groups["1F"].push(stone); addCaster(stone);
      stone.freezeWorldMatrix();
    }
    for (var li = 0; li < 7; li++) {
      var la = Math.random() * Math.PI * 2;
      var log = fbox("campLog", 0.75 + Math.random() * 0.5,
        0.1 + Math.random() * 0.07, 0.11 + Math.random() * 0.08,
        CAMP.cx + (Math.random() - 0.5) * 0.3,
        0.1 + Math.random() * 0.22,
        CAMP.cz + (Math.random() - 0.5) * 0.3,
        Math.random() < 0.5 ? charM : logM,
        Math.atan2(-Math.cos(la), Math.sin(la)));
      log.unfreezeWorldMatrix();
      log.rotation.z = (Math.random() - 0.5) * 0.45;
      log.freezeWorldMatrix();
    }
    var emberM = mat("campEmber", 0.45, 0.12, 0.03);
    emberM.emissiveColor = new Color3(1.0, 0.32, 0.05);
    for (var ei = 0; ei < 12; ei++) {
      var ea = ei * 2.39996, er = 0.12 + (ei % 4) * 0.1;
      var ember = MeshBuilder.CreateSphere("campEmber" + (++seq),
        { diameter: 0.09 + (ei % 3) * 0.025, segments: 7 }, scene);
      ember.position.set(OX - (CAMP.cx + Math.cos(ea) * er),
        0.1 + (ei % 3) * 0.035, CAMP.cz + Math.sin(ea) * er - OZ);
      ember.material = emberM; ember.isPickable = false;
      ember.metadata = { mergeStatic: true, mergeKeep: true };
      groups["1F"].push(ember); ember.freezeWorldMatrix();
    }
    var flameOuterM = mat("campFlameOuter", 0.95, 0.36, 0.05);
    flameOuterM.emissiveColor = new Color3(1.0, 0.34, 0.04);
    flameOuterM.alpha = 0.86;
    flameOuterM.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
    flameOuterM.disableDepthWrite = true;
    var flameInnerM = mat("campFlameInner", 1.0, 0.72, 0.18);
    flameInnerM.emissiveColor = new Color3(1.0, 0.68, 0.14);
    flameInnerM.alpha = 0.92;
    flameInnerM.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
    flameInnerM.disableDepthWrite = true;
    [[0, 0, 0.62, 1.25, flameOuterM], [0.16, 0.08, 0.42, 0.92, flameOuterM],
     [-0.15, 0.1, 0.4, 0.86, flameOuterM], [0.05, -0.16, 0.38, 0.8, flameOuterM],
     [0, 0, 0.34, 0.82, flameInnerM]].forEach(function (fd, fi) {
      var flame = MeshBuilder.CreateCylinder("campFlame" + (++seq),
        { height: fd[3], diameterTop: 0.02, diameterBottom: fd[2],
          tessellation: 9 }, scene);
      flame.position.set(OX - (CAMP.cx + fd[0]), 0.16 + fd[3] / 2,
        CAMP.cz + fd[1] - OZ);
      flame.material = fd[4]; flame.isPickable = false;
      flame.metadata = { neverGhost: true, noReflect: true };
      groups["1F"].push(flame);
      campFlames.push({ mesh: flame, baseY: flame.position.y,
        baseH: fd[3], phase: fi * 1.7 });
    });
    // 10 wooden chairs, radial around the fire, facing the centre
    CAMP_CHAIRS.forEach(function (c) {
      var fx = Math.cos(c.dir), fz = Math.sin(c.dir);
      var rx = -fz, rz = fx;
      var ry = Math.atan2(-fx, fz);
      fbox("campChairSeat", 0.47, 0.055, 0.45, c.x, 0.45, c.z,
        MAT.woodMid, ry);
      fbox("campChairBack", 0.47, 0.58, 0.055,
        c.x - fx * 0.235, 0.74, c.z - fz * 0.235, MAT.woodDark, ry);
      [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]
        .forEach(function (o) {
          fbox("campChairLeg", 0.045, 0.45, 0.045,
            c.x + rx * o[0] + fx * o[1], 0.225,
            c.z + rz * o[0] + fz * o[1], MAT.woodDark, ry);
        });
    });
  })();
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

  // v5.13 (Shoma): real doors + real easels.
  // Door model: "Low-Poly PSX Style Essential Doors Pack" by
  // Icevanilla (CC BY). Shoma picked the 2nd from the right of
  // the 6-door preview = 5th from left, medium-dark brown,
  // 3 panels (1 upper, 2 lower), black lever handle on the
  // left. In the GLB that is node "Worn Door_004.001" +
  // "Door Handle.022" + "Worn Doorframe_004.001" (verified by
  // rendering the pack in preview order and by rendering the
  // pruned payload alone). It has NO glass part (glass exists
  // only on the pack's front door), so nothing to make
  // transparent/reflective here. The secret-room bookshelf
  // door is untouched. Doors swing on their hinge 0..100deg:
  // a person approaching opens (Open_Door_RT motion for the
  // Mixamo-rigged people, arm raise for the other two), walks
  // through, and the door closes behind them. Real CC0 door
  // samples (rubberduck) with distance attenuation.
  var doorStates = [];
  var doorState = { loaded: false, error: null, count: 0 };
  var easelState = { loaded: false, error: null, count: 0 };
  (function buildDoorStates() {
    DOORS.forEach(function (d) {
      if (d.a === "secret") return; // bookshelf door stays
      var openSide = (d.a === "roomA" || d.a === "roomB" ||
        d.a === "roomC" || d.a === "bath") ? -1 : 1;
      doorStates.push({ a: d.a, b: d.b, x: d.x, z: d.z,
        nx: d.nx, nz: d.nz, openSide: openSide, open: 0,
        target: 0, hinge: null, swingSign: 1, ext: false,
        collider: boxC("doorLeaf", d.x, d.z, 0.41, 0.025, 0, 2.0,
          d.nz === 1 ? 0 : Math.PI / 2) });
    });
    [[6.93, 15, "entrance"], [19.0, 15, "atelier"]].forEach(function (d) {
      doorStates.push({ a: d[2], b: "outside", x: d[0], z: d[1],
        nx: 0, nz: 1, openSide: -1, open: 0, target: 0,
        hinge: null, swingSign: 1, ext: true,
        collider: boxC("doorLeaf", d[0], d[1], 0.41, 0.025, 0, 2.0, 0) });
    });
  })();
  function loadPayloadGLB(globalName, file, cb) {
    var get = window[globalName] ? Promise.resolve(window[globalName])
      : fetch(file + "?v=513").then(function (r) { return r.text(); })
        .then(function (t) { eval(t); return window[globalName]; });
    get.then(function (b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes],
        { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(cb).catch(function (e) {
      doorState.error = String(e && e.message || e);
    });
  }
  function templateRoot(res, refSuffix) {
    var root = res.transformNodes.filter(function (n) {
      return !n.parent; })[0] || res.meshes[0];
    var min = null, max = null;
    // v5.13: door payload meshes sit ~17m from origin and one
    // bbox reaches the origin, so whole-model bbox centred the
    // doors 8m away from their openings. Centre on the frame.
    var meshes = res.meshes;
    if (refSuffix) {
      var ref = meshes.filter(function (m) {
        return m.name.endsWith(refSuffix); });
      if (ref.length) meshes = ref;
    }
    meshes.forEach(function (m) {
      m.computeWorldMatrix(true);
      var bb = m.getBoundingInfo().boundingBox;
      if (!min) { min = bb.minimumWorld.clone(); max = bb.maximumWorld.clone(); }
      else {
        min = Vector3.Minimize(min, bb.minimumWorld);
        max = Vector3.Maximize(max, bb.maximumWorld);
      }
    });
    return { root: root, min: min, max: max };
  }
  (function loadDoors() {
    loadPayloadGLB("HV_DOOR_B64", "hv-door-b64.js", function (res) {
      var t = templateRoot(res, "Worn Doorframe_004.001_Doors_0");
      var height = t.max.y - t.min.y, k = 2.0 / height;
      var cx = (t.min.x + t.max.x) / 2, cz = (t.min.z + t.max.z) / 2;
      // front = handle side, measured on the template
      var handle0 = null, leaf0 = null;
      res.transformNodes.concat(res.meshes).forEach(function (n) {
        if (n.name === "Door Handle.022") handle0 = n;
        if (n.name === "Worn Door_004.001") leaf0 = n;
      });
      var frontSign = 1;
      if (handle0 && leaf0) {
        handle0.computeWorldMatrix(true); leaf0.computeWorldMatrix(true);
        frontSign = Math.sign(handle0.getAbsolutePosition().z -
          leaf0.getAbsolutePosition().z) || 1;
      }
      doorState.frontSign = frontSign;
      doorState.debug = { height: height, k: k, cx: cx, cz: cz,
        min: [t.min.x, t.min.y, t.min.z], max: [t.max.x, t.max.y, t.max.z],
        root: t.root.name };
      doorState.names = res.transformNodes.concat(res.meshes).map(function (n) { return n.name; });
      var template = new TransformNode("doorTemplate", scene);
      t.root.parent = template;
      t.root.position.set(-cx, -t.min.y, -cz);
      template.scaling.setAll(k);
      template.setEnabled(false);
      doorStates.forEach(function (d, di) {
        var wrap = template.clone("doorWrap" + di, null);
        wrap.setEnabled(true);
        wrap.scaling.setAll(k);
        wrap.position.set(OX - d.x, 0, d.z - OZ);
        var wn = { x: -d.nx, z: d.nz }; // plan normal -> world
        wrap.rotation.y = Math.atan2(wn.x * frontSign, wn.z * frontSign);
        wrap.getChildMeshes().forEach(function (m) {
          m.isPickable = false; m.receiveShadows = true;
          m.metadata = { neverGhost: true };
          groups["1F"].push(m); addCaster(m);
        });
        if (di === 0) doorState.wrapNames = wrap.getDescendants().map(function (n) { return n.name; });
        var leaf = null, handle = null;
        // Babylon clone prefixes descendant names with the
        // full path (doorWrap0.__root__....Worn Door_004.001)
        wrap.getDescendants().forEach(function (n) {
          if (n.name.endsWith(".Worn Door_004.001")) leaf = n;
          if (n.name.endsWith(".Door Handle.022")) handle = n;
        });
        // Hinge setup deferred 2 rendered frames: world
        // matrices measured right after clone were stale
        // (hinge landed metres away, v5.13 verify).
        d._leaf = leaf; d._handle = handle; d.wrap = wrap;
      });
      doorState.loaded = true;
      doorState.count = doorStates.length;
      doorState.pendingHinge = 2;
    });
  })();
  var easelLoadStarted = false;
  function loadEasels() {
    if (easelLoadStarted) return;
    easelLoadStarted = true;
    loadPayloadGLB("HV_EASEL_B64", "hv-easel-b64.js", function (res) {
      var t = templateRoot(res);
      var height = t.max.y - t.min.y, k = 1.95 / height;
      var cx = (t.min.x + t.max.x) / 2, cz = (t.min.z + t.max.z) / 2;
      // front = away from the rear leg ("back" mesh centre)
      var back = null, legs = null;
      res.meshes.forEach(function (m) {
        if (m.name === "back") back = m;
        if (m.name === "legs") legs = m;
      });
      var frontSign = 1;
      if (back && legs) {
        var bc = back.getBoundingInfo().boundingBox.centerWorld;
        var lc = legs.getBoundingInfo().boundingBox.centerWorld;
        frontSign = Math.sign(lc.z - bc.z) || 1;
      }
      easelState.frontSign = frontSign;
      easelState.height = height * k;
      var template = new TransformNode("easelTemplate", scene);
      t.root.parent = template;
      t.root.position.set(-cx, -t.min.y, -cz);
      template.scaling.setAll(k);
      template.setEnabled(false);
      easelNodes.forEach(function (node, i) {
        var wrap = template.clone("easelWrap" + i, node);
        wrap.setEnabled(true);
        wrap.scaling.setAll(k);
        wrap.position.set(0, 0, 0);
        wrap.rotation.y = frontSign > 0 ? 0 : Math.PI;
        wrap.getChildMeshes().forEach(function (m) {
          m.isPickable = false; m.receiveShadows = true;
          m.metadata = { neverGhost: true };
          groups["1F"].push(m); addCaster(m);
        });
      });
      easelState.loaded = true;
      easelState.count = easelNodes.length;
    });
  }
  function doorKnobPlan(d) {
    var phi = d.open * 100 * Math.PI / 180;
    var cd = { x: d.x - d.hingePlan.x, z: d.z - d.hingePlan.z };
    var cl = Math.hypot(cd.x, cd.z) || 1;
    cd = { x: cd.x / cl, z: cd.z / cl };
    var on = { x: d.nx * d.openSide, z: d.nz * d.openSide };
    var dir = { x: cd.x * Math.cos(phi) + on.x * Math.sin(phi),
      z: cd.z * Math.cos(phi) + on.z * Math.sin(phi) };
    return { dir: dir, x: d.hingePlan.x + dir.x * 0.72,
      z: d.hingePlan.z + dir.z * 0.72, y: d.handleY || 1.0 };
  }
  function setupDoorHinges() {
    doorStates.forEach(function (d, di) {
      var leaf = d._leaf, handle = d._handle, wrap = d.wrap;
      if (!leaf || !wrap) return;
      wrap.computeWorldMatrix(true);
      leaf.computeWorldMatrix(true);
      var leafAbs = leaf.getAbsolutePosition().clone();
      var hinge = new TransformNode("doorHinge" + di, scene);
      hinge.parent = wrap;
      hinge.position.copyFrom(Vector3.TransformCoordinates(leafAbs,
        wrap.getWorldMatrix().clone().invert()));
      leaf.setParent(hinge);
      d.hinge = hinge;
      d.hingePlan = { x: OX - leafAbs.x, z: leafAbs.z + OZ };
      if (handle) {
        handle.computeWorldMatrix(true);
        var hAbs = handle.getAbsolutePosition().clone();
        var v = { x: hAbs.x - leafAbs.x, z: hAbs.z - leafAbs.z };
        var ow = { x: -d.nx * d.openSide, z: d.nz * d.openSide };
        d.swingSign = Math.sign(v.z * ow.x - v.x * ow.z) || 1;
        d.handleY = hAbs.y;
      }
    });
  }
  function updateDoors(dt, now) {
    loadEasels();
    if (doorState.pendingHinge > 0 &&
        --doorState.pendingHinge === 0) setupDoorHinges();
    var walkers = [];
    [typeof person3 !== "undefined" ? person3 : null,
     typeof person4 !== "undefined" ? person4 : null,
     typeof person5 !== "undefined" ? person5 : null
    ].forEach(function (p) { if (p) walkers.push(p); });
    houseConstantines.forEach(function (c) { if (c.ready) walkers.push(c); });
    walkers.forEach(function (p) { p._doorHold = false; });
    doorStates.forEach(function (d) {
      var near = null, nearDist = 1e9;
      walkers.forEach(function (p) {
        var dist = Math.hypot(p.x - d.x, p.z - d.z);
        if (dist < nearDist) { nearDist = dist; near = p; }
      });
      // Open before a walker steps into the swept arc of an outward
      // swinging door. Proximity alone (1.15 m) was too late for feet.
      var approaching = walkers.some(function (p) {
        return p.goal && p.goal.door === d.b && Math.hypot(p.x - d.x, p.z - d.z) < 2;
      });
      var want = approaching || nearDist < 1.15 ? 1 : 0;
      if (want !== d.target) {
        d.target = want;
        sePlay(want ? "doorOpen" : "doorClose", d.x, d.z, 0.5, 300);
        if (want && near.clips) near._doorPlayUntil = now + 1100;
      }
      var rate = d.target > d.open ? 1.5 : 1.1;
      d.open += Math.max(-rate * dt,
        Math.min(rate * dt, d.target - d.open));
      d.open = Math.max(0, Math.min(1, d.open));
      if (d.hinge)
        d.hinge.rotation.y = d.swingSign * d.open * 100 * Math.PI / 180;
      if (d.hingePlan) {
        var kp = doorKnobPlan(d);
        d.knob = kp;
        d.collider.x = d.hingePlan.x + kp.dir.x * 0.41;
        d.collider.z = d.hingePlan.z + kp.dir.z * 0.41;
        d.collider.rot = Math.atan2(kp.dir.z, kp.dir.x);
        d.collider.cos = Math.cos(d.collider.rot);
        d.collider.sin = Math.sin(d.collider.rot);
      }
      // hold the approaching walker until the door is open
      // enough; he faces the door and plays the open motion
      if (near && nearDist < (approaching ? 1.45 : 1.05) && d.open < (approaching ? 0.95 : 0.72) &&
          near.mode !== "fight" && near.speedGoal > 0.01) {
        var toDoor = Math.atan2(d.z - near.z, d.x - near.x);
        var facing = Math.cos(toDoor - near.dir);
        if (facing > 0.25) {
          if (!near._doorHold)
            near._doorClipUntil = now + 2800;
          near._doorHold = true;
          near._doorNear = d;
          near.dir = toDoor;
        }
      }
    });
    walkers.forEach(function (p) {
      p._doorW = Math.max(0, Math.min(1,
        (p._doorW || 0) + (p._doorHold ? dt * 3 : -dt * 3)));
    });
  }
  // person3/person4 have no Mixamo skeleton, so Open_Door_RT
  // cannot retarget cleanly; they raise the right arm toward
  // the knob instead (person5 + house clones play the clip).
  scene.onAfterAnimationsObservable.add(function () {
    [[typeof person3 !== "undefined" ? person3 : null,
      typeof c2Bones !== "undefined" ? c2Bones : {}, "R_Upperarm", "R_Forearm"],
     [typeof person4 !== "undefined" ? person4 : null,
      typeof hBones !== "undefined" ? hBones : {}, "upperarm_r", "lowerarm_r"]
    ].forEach(function (cfg) {
      var p = cfg[0];
      if (!p || !p._doorW || p._doorW < 0.02) return;
      var up = cfg[1][cfg[2]], fo = cfg[1][cfg[3]];
      if (!up) return;
      var axis = new Vector3(Math.sin(p.dir), 0, -Math.cos(p.dir));
      up.rotate(axis, -0.85 * p._doorW, Space.WORLD);
      if (fo) fo.rotate(axis, -0.35 * p._doorW, Space.WORLD);
    });
  });

  // v5.11: bare-bulb fixtures removed -- every room now has the
  // pendant lamp at its centre (see PENDANT_ROOMS / loadPendants).
  // v5.02 (Shoma): no text on the floor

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
    // v5.12 (Shoma 2026-12-14): study emptied and turned into a
    // switchback stair hall. Flight A (south) climbs west from the
    // living opening to a half landing at 1.5m; flight B (north)
    // turns back east and reaches the 2F floor height (3.0m) at
    // the opening. 16 risers x 0.1875m, treads 0.24m, width 1.0m.
    (function switchbackStair() {
      var riser = 3.0 / 16, tread = 0.24;
      for (var i = 0; i < 7; i++) {           // flight A, east -> west
        var topA = (i + 1) * riser;
        fbox("stairStepA", tread, topA, 1.0, 4.83 - i * tread,
          topA / 2, 10.82, MAT.woodMid);
      }
      fbox("stairLanding", 1.22, 1.5, 2.24, 2.66, 0.75, 10.2, MAT.woodMid);
      for (var j = 0; j < 7; j++) {           // flight B, west -> east
        var topB = 1.5 + (j + 1) * riser;
        fbox("stairStepB", tread, topB, 1.0, 3.39 + j * tread,
          topB / 2, 9.58, MAT.woodMid);
      }
      fbox("stairTopStep", 0.3, 3.0, 1.0, 5.05, 1.5, 9.58, MAT.woodMid);
      // handrails along the open centre gap + landing edge
      function railRun(x1, y1, x2, y2, z) {
        var len = Math.hypot(x2 - x1, y2 - y1);
        var r = fbox("stairRail", len, 0.05, 0.05, (x1 + x2) / 2,
          (y1 + y2) / 2, z, MAT.woodDark);
        r.unfreezeWorldMatrix();
        r.rotation.z = Math.atan2(y2 - y1, -(x2 - x1)); // plan x mirrors to world
        r.freezeWorldMatrix();
      }
      railRun(4.95, 0.95, 3.3, 2.35, 10.28);
      railRun(3.3, 2.45, 4.95, 3.85, 10.12);
      [[4.9, 0.5], [4.1, 0.95], [3.35, 1.4]].forEach(function (p) {
        fbox("railPost", 0.045, 0.95, 0.045, p[0], p[1] + 0.45, 10.28, MAT.woodDark);
      });
      [[3.35, 2.0], [4.1, 2.45], [4.9, 2.9]].forEach(function (p) {
        fbox("railPost", 0.045, 0.95, 0.045, p[0], p[1] + 0.45, 10.12, MAT.woodDark);
      });
    })();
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
    // upright piano: Poly Haven "dark_wood" (CC0) body, real key bed
    // with black keys, fallboard, music desk, pedals (v4.98)
    fbox("pianoBody", 0.62, 1.28, 1.5, 12.6, 0.64, 8.2, MAT.pianoWood);
    fbox("pianoTop", 0.66, 0.05, 1.54, 12.6, 1.31, 8.2, MAT.pianoWood);
    fbox("pianoFall", 0.1, 0.34, 1.34, 12.34, 0.95, 8.2, MAT.pianoWood);
    fbox("pianoKeys", 0.36, 0.045, 1.24, 12.26, 0.715, 8.2, MAT.white);
    for (var ki = 0; ki < 36; ki++) {
      if ([1, 2, 4, 5, 6].indexOf(ki % 7) < 0) continue; // black-key pattern
      fbox("pianoBlackKey", 0.17, 0.028, 0.02, 12.33, 0.752,
        7.63 + ki * 0.0325, MAT.black);
    }
    var desk = fbox("pianoDesk", 0.03, 0.42, 0.9, 12.42, 1.16, 8.2, MAT.pianoWood);
    desk.unfreezeWorldMatrix(); desk.rotation.z = 0.32; desk.freezeWorldMatrix();
    fbox("pianoPedalBox", 0.3, 0.09, 0.34, 12.42, 0.045, 8.2, MAT.pianoWood);
    [-0.07, 0, 0.07].forEach(function (o) {
      fbox("pianoPedal", 0.16, 0.025, 0.035, 12.3, 0.06, 8.2 + o, MAT.metal);
    });
    // speakers: dark-wood cabinet, fabric grille (denim_fabric_03
    // CC0 tinted charcoal), woofer + tweeter cones proud of the cloth
    [7.15, 9.25].forEach(function (z) {
      fcyl("speakerStand", 0.05, 0.95, 12.55, 0.475, z, MAT.black);
      fbox("speaker", 0.34, 0.52, 0.3, 12.55, 1.22, z, MAT.pianoWood);
      fbox("speakerGrille", 0.03, 0.46, 0.26, 12.375, 1.22, z, MAT.speakerFabric);
      fcyl("speakerWoofer", 0.21, 0.045, 12.36, 1.13, z, MAT.speakerCone, 0, Math.PI / 2);
      fcyl("speakerDustCap", 0.09, 0.05, 12.345, 1.13, z, MAT.black, 0, Math.PI / 2);
      fcyl("speakerTweeter", 0.085, 0.04, 12.365, 1.38, z, MAT.speakerCone, 0, Math.PI / 2);
    });
    // v5.12 (Shoma 2026-12-14): the entrance staircase is gone --
    // it stood in front of the bath door and nobody could get in.
    // The stair moved to the old study as a switchback (below).
    // shoe shelf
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
    var paintMats = ATELIER_ART.slice(0, 3).map(artworkMat);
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
        mesh.metadata = { mergeStatic: true, mergeKeep: true };
        mesh.receiveShadows = true; mesh.parent = node;
        groups["1F"].push(mesh); addCaster(mesh);
        return mesh;
      }
      // v5.13 (Shoma): the stick easel was upside down and the
      // painting floated. Real model "Easel Low Poly" by
      // Marcin.Kwiatkowski (CC BY) is loaded by loadEasels();
      // its own canvas mesh was removed from the payload.
      easelNodes.push(node);
      /* v5.33 (Shoma 21:11: キャンバスにイーゼルが貫通してる):
         measured from the easel GLB itself (scaled to 1.95m,
         front = +z local). The front legs/mast plane runs
         z ~ 0.39 - 0.165*y (z=0.30 at the shelf, 0.17 at the
         rail tops y=1.3), the shelf top is y~0.59 with its
         front lip at z~0.34, and the top clamp crossbar sits
         at y~1.68 reaching z~0.16. The old canvas (centre
         z=0.116, lean -0.1) lay BEHIND that plane, so the
         legs and mast poked through its face. Now the bottom
         edge rests on the shelf (bottom y~0.60), the back face sits
         just in front of the legs at the bottom and clears
         the clamp at the top: centre y=1.22, z=0.242,
         lean -0.13 (back plane z ~ 0.378 - 0.13*y). */
      part(0.98, 1.24, 0.045, 0, 1.22, 0.242, MAT.canvas, -0.13);
      var face = part(0.91, 1.17, 0.02, 0, 1.22, 0.277, paintMats[i], -0.13);
      face.material = paintMats[i];
    });
    // atelier shelf with paint cans + boxes (east wall)
    fbox("atelierShelfSide", 0.42, 2.1, 0.05, 21.55, 1.05, 3.85, MAT.woodMid);
    fbox("atelierShelfSide", 0.42, 2.1, 0.05, 21.55, 1.05, 6.95, MAT.woodMid);
    var canCols = [[0.7, 0.2, 0.2], [0.2, 0.35, 0.6], [0.85, 0.7, 0.25],
      [0.3, 0.5, 0.35], [0.9, 0.88, 0.82], [0.15, 0.15, 0.18]];
    var canMats = canCols.map(function (cc, ci) {
      return mat("canCol" + ci, cc[0], cc[1], cc[2]);
    });
    for (var sh2 = 0; sh2 < 4; sh2++) {
      var yy2 = 0.35 + sh2 * 0.52;
      fbox("atelierShelfBoard", 0.42, 0.045, 3.15, 21.55, yy2, 5.4, MAT.woodMid);
      for (var ci = 0; ci < 5; ci++) {
        fcyl("paintCan", 0.15, 0.19, 21.55, yy2 + 0.12, 4.15 + ci * 0.62,
          canMats[(sh2 * 5 + ci) % canMats.length]);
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
      // v5.13: stored canvases get a real stretcher frame on
      // the back (wood bars + cross bar) and canvas thickness
      var cnode = new TransformNode("storedCanvas" + cv, scene);
      cnode.position.set(OX - (16.55 + cv * 0.16), 0.6, 13.95 - OZ);
      cnode.rotation.z = -0.18;
      (function (node2, art) {
        function cpart(w, h, d, px, py, pz, m) {
          var mesh = MeshBuilder.CreateBox("storedCanvasPart" + (++seq),
            { width: w, height: h, depth: d }, scene);
          mesh.position.set(px, py, pz);
          mesh.material = m; mesh.isPickable = false;
          mesh.metadata = { mergeStatic: true, mergeKeep: true };
          mesh.receiveShadows = true; mesh.parent = node2;
          groups["1F"].push(mesh); addCaster(mesh);
          return mesh;
        }
        cpart(0.06, 1.25, 0.95, 0, 0, 0, artworkMat(art));
        // stretcher bars on the back face (plan west = +x local,
        // world x is mirrored; verified in screenshot v5.13)
        cpart(0.03, 1.17, 0.06, 0.045, 0, -0.42, MAT.woodPale);
        cpart(0.03, 1.17, 0.06, 0.045, 0, 0.42, MAT.woodPale);
        cpart(0.03, 0.06, 0.9, 0.045, -0.56, 0, MAT.woodPale);
        cpart(0.03, 0.06, 0.9, 0.045, 0.56, 0, MAT.woodPale);
        cpart(0.03, 0.05, 0.84, 0.045, 0, 0, MAT.woodPale);
      })(cnode, ATELIER_ART[3 + cv]);
    }
    // v5.62: primitive atelier sofa removed; Vintage Day Bed (real model) stands here
    fbox("atelierRug", 2.6, 0.02, 1.9, 19.6, 0.012, 13.6, MAT.rugBlue);
  })();

  /* ================= mirror + glass reflections ================= */
  var reflectionTextures = [];
  function registerReflection(tex) {
    // v4.95 lightweight: the house has ~2x the meshes of the box
    // room, and five reflection targets re-render the scene; glass
    // reflections update every 8th frame, the mirror every 4th
    tex.refreshRate = tex.name === "wallMirror" ? 6 : 12; // v4.99 lightweight
    reflectionTextures.push(tex);
    return tex;
  }
  function refreshReflectionLists() {
    var base = scene.meshes.filter(function (m) {
      if (!m.isEnabled() || (m.metadata && m.metadata.noReflect)) return false;
      // Ghosted (alpha-blended) exterior walls in reflections turned
      // the mirror/glass into a flat blue slab and made far walls
      // look vanished. Reflections only ever see opaque geometry.
      var mt = m.material;
      return !mt || mt.alpha >= 0.99;
    });
    // v5.04 lightweight: each 128/192px reflection target only draws
    // geometry near its plane (people/props are re-included by the
    // periodic refresh as they move); far rooms are invisible in it
    var centres = { wallMirror: [11, 6.68, 8.5], glassNorth: [7.5, 2, 9],
      glassSouth: [7.5, 15, 9], glassWest: [2, 8.5, 9],
      glassEast: [22, 9, 9] };
    reflectionTextures.forEach(function (tex) {
      var c = centres[tex.name];
      if (!c) { tex.renderList = base; return; }
      tex.renderList = base.filter(function (m) {
        var ctr = m.getBoundingInfo
          ? m.getBoundingInfo().boundingSphere.centerWorld : m.position;
        var px = OX - ctr.x, pz = ctr.z + OZ;
        return Math.hypot(px - c[0], pz - c[1]) < c[2];
      });
    });
  }
  // Large framed mirror on the north wall, between the two windows.
  var mirrorTex = registerReflection(new MirrorTexture("wallMirror", 192, scene, true));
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
  addCaster(mirrorFrame); mirrorFrame.freezeWorldMatrix();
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
  var surGroundMesh = null; // v5.62: ground texture applied by loadProps
  var treePlacements = []; // filled in buildSurroundingsAndDiorama
  var DIORAMA = { x: 18.2, z: 12.9, r: 0.58 }; // atelier floor, obstacle for wander
  // Real furniture placed in v4.90/v4.91 (plan coords) — people walk around it
  var PROP_OBS = [
    { x: 7.35, z: 14.45, r: 0.55 },  // suitcase (entrance)
    { x: 10.0, z: 8.6, r: 0.85 },    // living table
    { x: 11.8, z: 7.4, r: 0.34 },    // lounge chair (pushable)
    { x: 6.4, z: 7.35, r: 0.34 },    // arm chair (pushable)
    { x: 6.9, z: 10.85, r: 0.65 },   // sofa (living south wall)
    { x: 6.9, z: 9.7, r: 0.55 },     // low table (v5.62)
    { x: 6.9, z: 8.85, r: 0.38 },    // CRT television (v5.62)
    { x: 10.9, z: 11.05, r: 0.55 },  // bookshelf (v5.62)
    { x: 20.85, z: 14.35, r: 0.8 },  // day bed (atelier, v5.62)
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
      // outside only: never needed in reflections, but v5.07
      // (Shoma: shadows on everything) trees/bushes/rocks cast
      // real shadows too -- they merge by material+zone first,
      // so the shadow pass only draws the merged meshes
      mesh.metadata = { neverGhost: true, noReflect: true, mergeStatic: true };
      addCaster(mesh);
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
    surGroundMesh = ground;
    // deterministic pseudo-random so the layout is stable between loads
    var seed = 1234567;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    // v5.11 (Shoma 2026-12-14): the primitive cylinder+sphere trees
    // are gone. Real Poly Haven trees (tree_small_02 / jacaranda_tree
    // / pine_tree_01, CC0) are placed by loadTrees() below from the
    // lazy payload hv-trees-b64.js; here we only decide where each
    // tree stands, its species, height, facing, lean and tint, with
    // the same deterministic rnd() so the layout is stable. No two
    // neighbours share a species, heights/facings/tints all vary --
    // no impossible regularity (Shoma: copies must not read as copies).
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
      [19, 0.9], [23, 0.9], [36.5, 2], [36.5, 6], [36.5, 10], [36.5, 14],
      [23, 17], [19, 17.1], [14.5, 17.1], [10, 17.1], [5.5, 17.1],
      [1, 16.5], [0.9, 12], [0.9, 8], [0.9, 4], [14.5, 4],
      [-2.5, 4], [-2.5, 12], [37.5, 5], [37.5, 13], [6, -2.8], [18, -2.8],
      [7, 20.8], [19, 20.8]];
    var treeSpecies = ["tree_small_02", "pine_tree_01", "tree_small_02",
      "pine_tree_01", "tree_small_02", "pine_tree_01", "jacaranda_tree",
      "pine_tree_01", "jacaranda_tree", "tree_small_02", "pine_tree_01",
      "jacaranda_tree", "tree_small_02", "pine_tree_01", "tree_small_02",
      "jacaranda_tree", "pine_tree_01", "tree_small_02", "pine_tree_01",
      "jacaranda_tree", "tree_small_02", "jacaranda_tree", "pine_tree_01",
      "jacaranda_tree", "tree_small_02", "pine_tree_01", "jacaranda_tree",
      "tree_small_02", "pine_tree_01"];
    treeSpots.forEach(function (tp, ti) {
      var sp = treeSpecies[ti % treeSpecies.length];
      var h = sp === "jacaranda_tree" ? 5.8 + rnd() * 2.2
        : sp === "pine_tree_01" ? 5.2 + rnd() * 2.6
        : 4.0 + rnd() * 1.6;
      if (ti === 20) h = 3.6 + rnd() * 0.6; // between house and atelier
      treePlacements.push({
        species: sp,
        px: tp[0] + (rnd() - 0.5) * 0.9,
        pz: tp[1] + (rnd() - 0.5) * 0.9,
        h: h,
        yaw: rnd() * Math.PI * 2,
        tiltX: (rnd() - 0.5) * 0.045,
        tiltZ: (rnd() - 0.5) * 0.045,
        widthVar: 0.9 + rnd() * 0.22,
        tint: [0.86 + rnd() * 0.2, 0.9 + rnd() * 0.18, 0.82 + rnd() * 0.16]
      });
      surroundCount++;
    });
    for (i = 0; i < 30; i++) { // bushes hugging exterior walls
      var side = i % 5, u = rnd();
      if (side === 0) bush(2.4 + u * 10.2, 0.95, 0.75 + rnd() * 0.55);
      else if (side === 1) bush(2.4 + u * 10.2, 16.05, 0.75 + rnd() * 0.55);
      else if (side === 2) bush(0.95, 2.4 + u * 12.2, 0.75 + rnd() * 0.55);
      else if (side === 3) bush(35.05, 3.4 + u * 11.2, 0.75 + rnd() * 0.55);
      else bush(16.4 + u * 5.2, 1.95, 0.75 + rnd() * 0.55);
    }
    for (i = 0; i < 14; i++) {
      var s2 = i % 4, u2 = rnd();
      if (s2 === 0) rock(u2 * 28 - 1, -1.6 - rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 1) rock(u2 * 28 - 1, 19.6 + rnd() * 2, 0.65 + rnd() * 0.75);
      else if (s2 === 2) rock(-2 - rnd() * 2, u2 * 20 - 1, 0.65 + rnd() * 0.75);
      else rock(36 + rnd() * 2, u2 * 20 - 1, 0.65 + rnd() * 0.75);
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
      if (gx > 21.2 && gx < 34.8 && gz > 1.2 && gz < 16.8) continue; // camp lot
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

  /* ===== experiment lab (v5.11, Shoma 2026-12-14) =====
     A test yard a little way south of the buildings where every
     shipped feature can be checked on the phone: bloom, vertex
     wobble, shadow + light adjustment, rain/fog/smoke, reading
     with a real book, drop-kick. Built once, disabled until
     entered (lab button in the camera bar / settings), so the
     house pays nothing for it. Plan coords: platform x5..23,
     z25..33, stations along z=27.6 facing south. */
  var LAB = { x1: 5, z1: 25, x2: 23, z2: 33, cx: 14, cz: 29 };
  function labSign(text, sub, px, pz, w) {
    var tex = new DynamicTexture("labSign" + (++seq),
      { width: 512, height: 144 }, scene, false);
    var ctx = tex.getContext();
    ctx.fillStyle = "#20242a"; ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = "#c8a24a"; ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 500, 132);
    ctx.fillStyle = "#f2ead8"; ctx.textAlign = "center";
    ctx.font = "52px DotGothic16, sans-serif";
    ctx.fillText(text, 256, 66);
    ctx.fillStyle = "#b9c0c8"; ctx.font = "30px DotGothic16, sans-serif";
    ctx.fillText(sub, 256, 114);
    tex.update();
    var m = new StandardMaterial("labSignMat" + seq, scene);
    m.diffuseTexture = tex; m.emissiveTexture = tex;
    m.emissiveColor = new Color3(0.55, 0.55, 0.55);
    m.specularColor = new Color3(0, 0, 0);
    /* v5.33 (Shoma 21:12: 実験場の看板が逆さま): Babylon box
       UVs put v=1 at the BOTTOM of the +z face, so the sign
       texture read upside down from the front (and mirrored
       from the back). faceUV per face: +z upright, -z upright
       and unmirrored, the other four faces sample a plain
       dark corner of the texture so no text smears round
       the edges. */
    var darkUV = new Vector4(0.02, 0.02, 0.05, 0.05);
    var board = MeshBuilder.CreateBox("labSignBoard" + seq,
      { width: w || 1.9, height: 0.53, depth: 0.05,
        faceUV: [new Vector4(0, 1, 1, 0), new Vector4(1, 0, 0, 1),
          darkUV, darkUV, darkUV, darkUV] }, scene);
    board.position.set(OX - px, 1.05, pz - OZ);
    board.material = m; board.isPickable = false;
    board.receiveShadows = true; addCaster(board);
    board.parent = labRoot;
    [-0.7, 0.7].forEach(function (o) {
      var post = MeshBuilder.CreateBox("labSignPost" + (++seq),
        { width: 0.06, height: 1.05, depth: 0.06 }, scene);
      post.position.set(OX - (px + o), 0.52, pz - OZ - 0.05);
      post.material = mat("labPost", 0.25, 0.22, 0.2);
      post.isPickable = false; post.receiveShadows = true;
      addCaster(post); post.parent = labRoot;
    });
    return board;
  }
  function labBox(w, h, d, px, py, pz, material, ry) {
    var m = MeshBuilder.CreateBox("lab" + (++seq),
      { width: w, height: h, depth: d }, scene);
    m.position.set(OX - px, py, pz - OZ);
    if (ry) m.rotation.y = ry;
    m.material = material; m.isPickable = false;
    m.receiveShadows = true; addCaster(m); m.parent = labRoot;
    return m;
  }
  function labSphere(dia, px, py, pz, material) {
    var m = MeshBuilder.CreateSphere("lab" + (++seq),
      { diameter: dia, segments: 14 }, scene);
    m.position.set(OX - px, py, pz - OZ);
    m.material = material; m.isPickable = false;
    m.receiveShadows = true; addCaster(m); m.parent = labRoot;
    return m;
  }
  function buildLab() {
    if (labState.built) return;
    labState.built = true;
    labRoot = new TransformNode("experimentLab", scene);
    var concrete = mat("labConcrete", 0.62, 0.62, 0.6);
    var dark = mat("labDark", 0.22, 0.22, 0.24);
    var white = mat("labWhite", 0.92, 0.92, 0.9);
    // platform + edge stripe
    labBox(LAB.x2 - LAB.x1, 0.12, LAB.z2 - LAB.z1, LAB.cx, -0.03, LAB.cz, concrete);
    labBox(LAB.x2 - LAB.x1, 0.14, 0.18, LAB.cx, -0.02, LAB.z2 - 0.1,
      mat("labStripe", 0.85, 0.65, 0.2));
    // entrance sign
    labSign("実験場", "アップデート確認用", LAB.cx, LAB.z2 - 0.7, 2.6);
    var SZ = 27.4; // station row
    // 1. bloom: emissive spheres well past the threshold
    labSign("ブルーム", "設定でオン・オフ", 6.5, SZ + 1.5);
    labBox(1.7, 0.5, 0.6, 6.5, 0.25, SZ, dark);
    [[-0.55, 1, 0.95, 0.85], [0, 1, 0.62, 0.25], [0.55, 0.45, 0.8, 1]]
      .forEach(function (s) {
        var gm = new StandardMaterial("labGlow" + (++seq), scene);
        gm.diffuseColor = new Color3(s[1], s[2], s[3]);
        gm.emissiveColor = new Color3(s[1] * 2.4, s[2] * 2.4, s[3] * 2.4);
        gm.specularColor = new Color3(0, 0, 0);
        labSphere(0.42, 6.5 + s[0], 0.78, SZ, gm);
      });
    var lampGlow = new StandardMaterial("labLampGlow", scene);
    lampGlow.diffuseColor = new Color3(1, 0.85, 0.6);
    lampGlow.emissiveColor = new Color3(1.6, 1.34, 1.02);
    lampGlow.specularColor = new Color3(0, 0, 0);
    labGlowMats.push(lampGlow);
    // 2. vertex wobble: lattice tower + checker block
    labSign("頂点ゆらぎ", "強さ100%で一目瞭然", 9.3, SZ + 1.5);
    var latM = mat("labLattice", 0.75, 0.72, 0.68);
    for (var i = 0; i < 5; i++) {
      labBox(0.07, 2.2, 0.07, 8.85, 1.1, SZ - 0.45 + i * 0.225, latM);
      labBox(0.07, 2.2, 0.07, 9.75, 1.1, SZ - 0.45 + i * 0.225, latM);
      labBox(0.97, 0.07, 0.07, 9.3, 0.25 + i * 0.48, SZ - 0.45, latM);
      labBox(0.97, 0.07, 0.07, 9.3, 0.25 + i * 0.48, SZ + 0.45, latM);
    }
    labBox(0.8, 0.8, 0.8, 9.3, 0.4, SZ + 0.95, white);
    labBox(0.8, 0.8, 0.8, 9.3, 1.2, SZ + 0.95, dark);
    // 3. shadow + light adjustment: own spot lamp over white slab
    labSign("影・光の調整", "明るさ・色温度・影の濃さ", 12.1, SZ + 1.5);
    labBox(2.0, 0.08, 1.6, 12.1, 0.04, SZ, white);
    labSphere(0.55, 11.75, 0.42, SZ, mat("labOcc1", 0.7, 0.3, 0.25));
    labBox(0.5, 0.9, 0.5, 12.55, 0.45, SZ + 0.25, mat("labOcc2", 0.25, 0.4, 0.65));
    labBox(0.07, 2.6, 0.07, 12.1, 1.3, SZ - 0.85, dark);
    labBox(0.07, 0.07, 0.9, 12.1, 2.58, SZ - 0.42, dark);
    var shade = MeshBuilder.CreateCylinder("labShade" + (++seq),
      { height: 0.3, diameterTop: 0.16, diameterBottom: 0.52,
        tessellation: 14 }, scene);
    shade.position.set(OX - 12.1, 2.45, SZ - OZ);
    shade.material = dark; shade.isPickable = false;
    shade.receiveShadows = true; addCaster(shade); shade.parent = labRoot;
    labSphere(0.2, 12.1, 2.32, SZ, lampGlow);
    labLight = new SpotLight("labLight",
      new Vector3(OX - 12.1, 2.32, SZ - OZ), new Vector3(0, -1, 0),
      1.15, 1.1, scene);
    labLight.diffuse = new Color3(1, 0.84, 0.64);
    labLight.specular = new Color3(0, 0, 0);
    labLight.range = 12; labLight.intensity = 0;
    labLightGen = makeSpotShadow(labLight, 512);
    labLightGen.getShadowMap().refreshRate = 0; // off until lab entered
    // 4. rain / fog / smoke
    labSign("雨・霧・煙", "下のボタンで発生", 14.9, SZ + 1.5);
    var bowl = MeshBuilder.CreateCylinder("labBowl" + (++seq),
      { height: 0.35, diameterTop: 0.85, diameterBottom: 0.5,
        tessellation: 12 }, scene);
    bowl.position.set(OX - 14.9, 0.18, SZ - OZ);
    bowl.material = dark; bowl.isPickable = false;
    bowl.receiveShadows = true; addCaster(bowl); bowl.parent = labRoot;
    var ember = new StandardMaterial("labEmber", scene);
    ember.diffuseColor = new Color3(0.5, 0.15, 0.04);
    ember.emissiveColor = new Color3(1.8, 0.55, 0.1);
    ember.specularColor = new Color3(0, 0, 0);
    labSphere(0.55, 14.9, 0.38, SZ, ember);
    // soft round sprite texture: alpha falls to zero at the rim,
    // so wisps have no outline (never a board, never a disc)
    var puffTex = new DynamicTexture("labPuffTex",
      { width: 128, height: 128 }, scene, false);
    var pctx = puffTex.getContext();
    var grad = pctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, "rgba(255,255,255,0.85)");
    grad.addColorStop(0.55, "rgba(255,255,255,0.32)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    pctx.fillStyle = grad; pctx.fillRect(0, 0, 128, 128);
    puffTex.update();
    function puff(kind, px, py, pz, size, alpha, tint) {
      var m = new StandardMaterial("labPuff" + (++seq), scene);
      m.diffuseTexture = puffTex; m.opacityTexture = puffTex;
      m.diffuseColor = tint; m.emissiveColor = tint.scale(0.35);
      m.alpha = alpha; m.specularColor = new Color3(0, 0, 0);
      m.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
      m.disableDepthWrite = true; m.backFaceCulling = false;
      var p = MeshBuilder.CreatePlane("labPuff" + seq,
        { width: size, height: size }, scene);
      p.position.set(OX - px, py, pz - OZ);
      p.material = m; p.isPickable = false;
      p.billboardMode = 7; p.parent = labRoot;
      p.renderingGroupId = 1;
      return { mesh: p, kind: kind, age: Math.random() * 6,
        life: 5 + Math.random() * 7, vx: 0, vy: 0, vz: 0,
        x0: px, z0: pz, size: size, alpha: alpha };
    }
    for (var si = 0; si < 10; si++)
      labSmoke.push(puff("smoke", 14.9, 0.7 + si * 0.22, SZ,
        0.7 + si * 0.14, 0.34, new Color3(0.62, 0.62, 0.66)));
    for (var fi = 0; fi < 8; fi++)
      labFog.push(puff("fog", 13.6 + fi * 0.4, 0.32, SZ + 0.9,
        2.4 + (fi % 3) * 0.7, 0.16, new Color3(0.85, 0.88, 0.92)));
    // 5. reading chair
    labSign("読書", "本を持ってページを捲る", 17.7, SZ + 1.5);
    labBox(0.5, 0.06, 0.48, LAB_READ.x, 0.45, LAB_READ.z, mat("labChair", 0.45, 0.32, 0.2));
    labBox(0.5, 0.62, 0.06, LAB_READ.x, 0.78, LAB_READ.z - 0.24, mat("labChairB", 0.4, 0.28, 0.18));
    [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(function (o) {
      labBox(0.05, 0.45, 0.05, LAB_READ.x + o[0], 0.22, LAB_READ.z + o[1], dark);
    });
    labBox(0.34, 0.05, 0.26, 17.35, 0.52, LAB_READ.z,
      mat("labBookStack", 0.5, 0.16, 0.18));
    labBox(0.3, 0.05, 0.23, 17.35, 0.57, LAB_READ.z,
      mat("labBookStack2", 0.18, 0.3, 0.5));
    // 6. drop-kick sandbag
    labSign("ドロップキック", "下のボタンで開始", 20.5, SZ + 1.5);
    labBox(2.2, 0.06, 1.4, 20.5, 0.03, SZ + 0.3, mat("labMat", 0.3, 0.42, 0.55));
    var bag = MeshBuilder.CreateCylinder("labBag" + (++seq),
      { height: 1.5, diameter: 0.55, tessellation: 12 }, scene);
    bag.position.set(OX - 21.1, 0.85, SZ - OZ);
    bag.material = mat("labBagM", 0.62, 0.2, 0.16);
    bag.isPickable = false; bag.receiveShadows = true;
    addCaster(bag); bag.parent = labRoot;
    labBox(0.07, 2.1, 0.07, 21.1, 1.05, SZ - 0.55, dark);
    labBox(0.07, 0.07, 0.6, 21.1, 2.08, SZ - 0.28, dark);
    labState.stations = ["bloom", "vertex", "shadow-light",
      "rain-fog-smoke", "reading", "dropkick"];
    labRoot.setEnabled(false);
    buildLabUI();
  }
  // v5.12 (Shoma): old-Windows (95) window chrome. The v5.11
  // light panel covered most of the world and overlapped the lab
  // buttons; panels are now small draggable windows with a navy
  // title bar, minimize/maximize/close, and the world stays
  // visible around them. All styling is CSS (index.html .win95-*)
  // -- no image assets.
  function win95Window(id, title, icon) {
    var root = document.createElement("div");
    root.id = id; root.className = "win95-window";
    var bar = document.createElement("div");
    bar.className = "win95-titlebar";
    var t = document.createElement("span");
    t.className = "win95-title";
    t.textContent = (icon ? icon + " " : "") + title;
    bar.appendChild(t);
    var btns = {};
    [["min", "\u2013", "最小化"], ["max", "\u25a1", "最大化"],
     ["close", "\u00d7", "閉じる"]].forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "win95-tbtn";
      b.textContent = p[1]; b.setAttribute("aria-label", p[2]);
      bar.appendChild(b); btns[p[0]] = b;
    });
    var body = document.createElement("div");
    body.className = "win95-body";
    root.appendChild(bar); root.appendChild(body);
    // drag by the title bar (touch + mouse), clamped to the wrap
    bar.addEventListener("pointerdown", function (e) {
      if (e.target !== bar && e.target !== t) return;
      e.preventDefault(); e.stopPropagation();
      var r = root.getBoundingClientRect();
      var wr = wrap.getBoundingClientRect();
      var dx = e.clientX - r.left, dy = e.clientY - r.top;
      root.style.right = "auto";
      root.style.left = (r.left - wr.left) + "px";
      root.style.top = (r.top - wr.top) + "px";
      function mv(ev) {
        var x = ev.clientX - wr.left - dx, y = ev.clientY - wr.top - dy;
        x = Math.max(-r.width + 56, Math.min(wr.width - 56, x));
        y = Math.max(0, Math.min(wr.height - 28, y));
        root.style.left = x + "px"; root.style.top = y + "px";
      }
      function up() {
        document.removeEventListener("pointermove", mv);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", up);
      }
      document.addEventListener("pointermove", mv);
      document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", up);
    });
    var minimized = false;
    btns.min.addEventListener("click", function () {
      minimized = !minimized;
      body.style.display = minimized ? "none" : "";
      root.classList.toggle("win95-min", minimized);
    });
    var maximized = false, savedW = "";
    btns.max.addEventListener("click", function () {
      maximized = !maximized;
      if (maximized) { savedW = root.style.width; root.style.width = "min(320px,92%)"; }
      else root.style.width = savedW;
      root.classList.toggle("win95-max", maximized);
    });
    return { root: root, body: body, btns: btns,
      isMinimized: function () { return minimized; } };
  }
  function buildLabUI() {
    if (labUI) return;
    var win = win95Window("hvLabUI", "実験場 - 操作", "\u2697");
    var root = win.root;
    root.style.cssText = "position:absolute;right:8px;top:8px;z-index:9;" +
      "width:min(192px,58vw);display:none;";
    win.btns.close.addEventListener("click", function () { leaveLab(); });
    var grid = document.createElement("div");
    grid.className = "win95-grid";
    win.body.appendChild(grid);
    function btn(label, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = label;
      b.className = "win95-btn";
      b.addEventListener("click", fn);
      grid.appendChild(b); return b;
    }
    btn("読書を開始", function () { labRead(); });
    btn("ドロップキック", function () { labDropKick(); });
    var rainBtn = btn("雨を降らせる", function () {
      labState.rainForce = !labState.rainForce;
      rainBtn.textContent = labState.rainForce ? "雨を止める" : "雨を降らせる";
      updateEnvironment();
    });
    var atmoBtn = btn("霧・煙を出す", function () {
      labState.atmoForce = !labState.atmoForce;
      atmoBtn.textContent = labState.atmoForce ? "霧・煙を止める" : "霧・煙を出す";
    });
    var homeBtn = btn("家へ戻る", function () { leaveLab(); });
    homeBtn.style.gridColumn = "1 / -1";
    wrap.appendChild(root);
    labUI = root;
  }
  function goLab() {
    buildLab();
    labState.active = true;
    labRoot.setEnabled(true);
    if (labUI) {
      /* v5.52: always reopen in the right-hand space, even if
         it was dragged under the toolbar last time */
      labUI.style.left = "auto"; labUI.style.right = "8px";
      labUI.style.top = "8px"; labUI.style.display = "block";
    }
    camMode = "free";
    releaseSurveilCam();
    if (labLightGen) labLightGen.getShadowMap().refreshRate = 2;
    camera.target.set(OX - LAB.cx, 1.0, LAB.cz - OZ);
    camera.alpha = Math.PI / 2; camera.beta = 0.98; camera.radius = 15.5;
    prevCamPlan = null;
    applyLightAdjust(); updateEnvironment();
    syncButtons(); updateWalls();
    return labState;
  }
  function leaveLab() {
    labState.active = false;
    labState.rainForce = false; labState.atmoForce = false;
    if (labRoot) labRoot.setEnabled(false);
    if (labUI) labUI.style.display = "none";
    if (labLight) labLight.intensity = 0;
    if (labLightGen) labLightGen.getShadowMap().refreshRate = 0;
    camera.alpha = 0.8; camera.beta = 0.78; camera.radius = 36;
    camera.target.set(-3.5, 0.7, -0.5);
    prevCamPlan = null;
    updateEnvironment(); syncButtons(); updateWalls();
    return labState;
  }
  function labRead() {
    buildLab();
    var p = person5, now = performance.now();
    if (p.mode === "fight") return false;
    p._act = null; p._emote = null; p._camp = false; p._campSit = false;
    p.x = LAB_READ.x; p.z = LAB_READ.z; p.dir = LAB_READ.dir;
    p.mode = "idle"; p.goal = null; p.speedCur = 0; p.speedGoal = 0;
    p.readPhase = "labRead"; p.readUntil = now + 45000;
    p.nextFlip = now + 1800; p.flips = 0;
    p.modeUntil = p.readUntil + 60000;
    p.sitBlend = 1; p.readBlend = 1; holdBlend = 1; bookOpenBlend = 1;
    bookNode.setEnabled(true); resetFlipPages();
    person5PlanToWorld();
    return true;
  }
  function labDropKick() {
    buildLab();
    var p = person5, now = performance.now();
    if (p.mode === "fight" || !p5Ready || !p5Clips.DropKick) return false;
    cancelReading();
    p._act = null; p._camp = true; p._campSit = false;
    p.x = 19.9; p.z = 27.4; p.dir = 0; // facing the sandbag (plan +x)
    p.mode = "idle"; p.goal = null; p.speedCur = 0; p.speedGoal = 0;
    p.sitBlend = 0;
    p._emote = { clip: "DropKick", until: now + 2800 };
    var g = p5Clips.DropKick; g.stop(); g.start(true, 1.0, g.from, g.to);
    p.modeUntil = now + 6000;
    person5PlanToWorld();
    return true;
  }
  // visible rain: one thin-instanced streak mesh over the whole
  // site, only drawn while it is actually raining (real weather
  // code or lab forcing). Drops fall at varied speeds, slant
  // with a wandering gust, respawn at irregular heights -- no
  // pattern to read. Rain sound is the real CC0 loop sample.
  function buildRain() {
    if (rainMesh) return;
    var m = new StandardMaterial("rainStreak", scene);
    m.diffuseColor = new Color3(0.75, 0.85, 0.95);
    m.emissiveColor = new Color3(0.35, 0.42, 0.5);
    m.alpha = 0.5; m.specularColor = new Color3(0, 0, 0);
    m.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
    m.disableDepthWrite = true;
    rainMesh = MeshBuilder.CreateBox("rainStreaks",
      { width: 0.008, height: 0.42, depth: 0.008 }, scene);
    rainMesh.material = m; rainMesh.isPickable = false;
    rainMesh.alwaysSelectAsActiveMesh = true;
    rainMesh.renderingGroupId = 1;
    for (var i = 0; i < 800; i++) {
      rainDrops.push({
        x: -2 + Math.random() * 42, z: -2 + Math.random() * 38,
        y: Math.random() * 10, v: 6.5 + Math.random() * 4.5,
        len: 0.7 + Math.random() * 0.8 });
      rainMesh.thinInstanceAdd(Matrix.Identity());
    }
    rainMesh.thinInstanceCount = 0;
    rainMesh.setEnabled(false);
  }
  var rainGust = 0;
  function updateRain(dt) {
    var inten = labState.rainForce ? 0.85
      : weatherRainIntensity(effectiveWeather());
    rainIntensity = inten;
    if (window.HVSE && window.HVSE.setLoop)
      window.HVSE.setLoop("rain", inten > 0, 0.16 * inten);
    if (inten <= 0) {
      if (rainMesh) rainMesh.setEnabled(false);
      return;
    }
    buildRain();
    rainMesh.setEnabled(true);
    rainGust += ((Math.random() - 0.5) * 2.2 - rainGust) *
      Math.min(1, dt * 0.7);
    var active = Math.floor(800 * inten);
    rainMesh.thinInstanceCount = active;
    var slant = Math.atan2(rainGust, 8);
    var q = Quaternion.RotationAxis(new Vector3(0, 0, 1), slant);
    for (var i = 0; i < active; i++) {
      var d = rainDrops[i];
      d.y -= d.v * dt * (0.7 + inten * 0.5);
      d.x += rainGust * dt * 0.55;
      // v5.12: rain hits the (invisible) roof and respawns --
      // it never falls inside a room
      var roofY = (d.x > 2 && d.x < 13 && d.z > 2 && d.z < 15) ? 3.05
        : (d.x >= 13 && d.x < 16 && d.z > 9.8 && d.z < 11.2) ? 3.05
        : (d.x >= 16 && d.x < 22 && d.z > 3 && d.z < 15) ? 3.65 : 0;
      if (d.y < roofY) {
        d.y = 7 + Math.random() * 4;
        d.x = -2 + Math.random() * 42;
        d.z = -2 + Math.random() * 38;
      }
      var mat4 = Matrix.Compose(
        new Vector3(1, d.len, 1), q,
        new Vector3(OX - d.x, d.y, d.z - OZ));
      rainMesh.thinInstanceSetMatrixAt(i, mat4, false);
    }
    rainMesh.thinInstanceBufferUpdated("matrix");
  }
  function updateLab(dt, now) {
    if (!labState.active) return;
    var atmo = labState.atmoForce;
    labSmoke.forEach(function (s) {
      s.mesh.setEnabled(atmo);
      if (!atmo) return;
      s.age += dt;
      if (s.age > s.life) {
        s.age = 0; s.life = 5 + Math.random() * 7;
        s.mesh.position.set(OX - s.x0, 0.65, s.z0 - OZ);
        s.vx = 0; s.vz = 0;
      }
      // buoyant rise + wandering drift, swelling as it thins
      s.vx += ((Math.random() - 0.5) * 0.5 - s.vx) * Math.min(1, dt * 0.8);
      s.vz += ((Math.random() - 0.5) * 0.5 - s.vz) * Math.min(1, dt * 0.8);
      var p = s.mesh.position;
      p.x += s.vx * dt; p.z += s.vz * dt;
      p.y += dt * (0.42 - s.age / s.life * 0.2);
      var grow = 1 + s.age / s.life * 1.6;
      s.mesh.scaling.set(grow, grow, 1);
      s.mesh.material.alpha = s.alpha *
        Math.sin(Math.PI * Math.min(1, s.age / s.life));
    });
    labFog.forEach(function (s) {
      s.mesh.setEnabled(atmo);
      if (!atmo) return;
      s.age += dt;
      if (s.age > s.life) {
        s.age = 0; s.life = 7 + Math.random() * 9;
        s.mesh.position.set(OX - s.x0, 0.32, s.z0 - OZ);
      }
      s.vx += ((Math.random() - 0.5) * 0.24 - s.vx) * Math.min(1, dt * 0.5);
      s.mesh.position.x += s.vx * dt;
      s.mesh.material.alpha = s.alpha *
        Math.sin(Math.PI * Math.min(1, s.age / s.life));
    });
  }
  buildLab();

  /* ===== light adjustment panel ON the world (v5.11) =====
     Shoma 2026-12-14: inside settings you cannot watch the
     world while adjusting, so light adjustment moved out of
     settings onto the world screen itself (light button in the
     camera bar). Works in the house and in the lab alike. */
  var lightPanel = null, lightPanelOpen = false;
  function buildLightPanel() {
    if (lightPanel) return;
    var win = win95Window("hvLightPanel", "光の調整", "\u2600");
    var root = win.root;
    root.style.cssText = "position:absolute;right:6px;top:6px;z-index:7;" +
      "width:min(192px,53vw);display:none;";
    win.btns.close.addEventListener("click", function () {
      setLightPanel(false);
    });
    var bodyEl = win.body;
    var menu = document.createElement("div");
    menu.className = "win95-menubar";
    menu.innerHTML = "<span><u>フ</u>ァイル</span><span><u>表</u>示</span>" +
      "<span><u>ヘ</u>ルプ</span>";
    bodyEl.appendChild(menu);
    function row(label) {
      var d = document.createElement("div");
      d.style.cssText = "display:flex;justify-content:space-between;" +
        "align-items:baseline;font-size:12.5px;margin-top:7px;";
      var a = document.createElement("span"); a.textContent = label;
      var b = document.createElement("span");
      b.className = "win95-val";
      d.appendChild(a); d.appendChild(b); bodyEl.appendChild(d);
      return b;
    }
    function slider(min, max, step, fn) {
      var s = document.createElement("input");
      s.type = "range"; s.min = min; s.max = max; s.step = step;
      s.className = "win95-range";
      s.addEventListener("input", function () { fn(+s.value); });
      bodyEl.appendChild(s); return s;
    }
    function toggle(label, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "win95-btn win95-wide";
      b.addEventListener("click", fn);
      bodyEl.appendChild(b);
      b._label = label; b.textContent = label; return b;
    }
    var vLevel = row("明るさ");
    var sLevel = slider(0, 200, 5, function (v) {
      window.HVWorld.setLightAdjust({ level: v / 100 });
      vLevel.textContent = v + "%";
    });
    var vTemp = row("色温度（冷たい⇔暖かい）");
    var sTemp = slider(-100, 100, 5, function (v) {
      window.HVWorld.setLightAdjust({ temp: v / 100 });
      vTemp.textContent = v === 0 ? "標準" : (v < 0 ? "冷たい " + -v : "暖かい " + v);
    });
    var vShadow = row("影の濃さ");
    var sShadow = slider(0, 100, 5, function (v) {
      window.HVWorld.setLightAdjust({ shadow: v / 100 });
      vShadow.textContent = v + "%";
    });
    var bBloom = toggle("ブルーム", function () {
      window.HVWorld.setBloom(!bloomOn); refreshLightPanel();
    });
    var bVertex = toggle("頂点ゆらぎ", function () {
      window.HVWorld.setVertexSnap({ on: !vertexSnapOn,
        strength: vertexSnapStrength });
      refreshLightPanel();
    });
    var vVertex = row("ゆらぎの強さ");
    var sVertex = slider(0, 100, 5, function (v) {
      window.HVWorld.setVertexSnap({ on: vertexSnapOn, strength: v / 100 });
      vVertex.textContent = v + "%";
    });
    var bLight = toggle("ライティング", function () {
      window.HVWorld.setLighting(!lightOn); refreshLightPanel();
    });
    var bLab = toggle("実験場", function () {
      if (labState.active) window.HVWorld.leaveLab();
      else window.HVWorld.goLab();
      refreshLightPanel();
    });
    toggle("初期値に戻す", function () {
      window.HVWorld.setLightAdjust({ level: 1, temp: 0, shadow: 1 });
      window.HVWorld.setBloom(true);
      window.HVWorld.setVertexSnap({ on: true, strength: 0.35 });
      refreshLightPanel();
    });
    root._ui = { sLevel: sLevel, vLevel: vLevel, sTemp: sTemp,
      vTemp: vTemp, sShadow: sShadow, vShadow: vShadow,
      bBloom: bBloom, bVertex: bVertex, sVertex: sVertex,
      vVertex: vVertex, bLight: bLight, bLab: bLab };
    wrap.appendChild(root);
    lightPanel = root;
  }
  function refreshLightPanel() {
    if (!lightPanel) return;
    var u = lightPanel._ui;
    u.sLevel.value = Math.round(lightLevel * 100);
    u.vLevel.textContent = Math.round(lightLevel * 100) + "%";
    u.sTemp.value = Math.round(lightTemp * 100);
    u.vTemp.textContent = lightTemp === 0 ? "標準"
      : (lightTemp < 0 ? "冷たい " + Math.round(-lightTemp * 100)
                       : "暖かい " + Math.round(lightTemp * 100));
    u.sShadow.value = Math.round(shadowStrength * 100);
    u.vShadow.textContent = Math.round(shadowStrength * 100) + "%";
    u.bBloom.textContent = "ブルーム：" + (bloomOn ? "オン" : "オフ");
    u.bVertex.textContent = "頂点ゆらぎ：" + (vertexSnapOn ? "オン" : "オフ");
    u.sVertex.value = Math.round(vertexSnapStrength * 100);
    u.sVertex.disabled = !vertexSnapOn;
    u.vVertex.textContent = Math.round(vertexSnapStrength * 100) + "%";
    u.bLight.textContent = "ライティング：" + (lightOn ? "オン" : "オフ");
    u.bLab.textContent = labState.active ? "実験場から家へ戻る" : "実験場へ行く";
  }
  function setLightPanel(open) {
    buildLightPanel();
    lightPanelOpen = !!open;
    if (lightPanelOpen) {
      lightPanel.style.left = "auto"; lightPanel.style.right = "8px";
      lightPanel.style.top = "8px";
    }
    lightPanel.style.display = lightPanelOpen ? "block" : "none";
    if (lightPanelOpen) refreshLightPanel();
    syncButtons();
    return lightPanelOpen;
  }
  buildLightPanel();

  /* v5.15 (Shoma): floating windows close when you tap
     outside them. Tap, not drag: a camera orbit that starts
     outside the window must not close it, so only a short
     press with almost no movement counts. */
  (function () {
    var downAt = 0, downX = 0, downY = 0, downTarget = null;
    document.addEventListener("pointerdown", function (e) {
      downAt = e.timeStamp; downX = e.clientX;
      downY = e.clientY; downTarget = e.target;
    }, true);
    document.addEventListener("pointerup", function (e) {
      // No duration limit: movement alone separates tap from
      // camera drag. A duration cap measured over the limit
      // for a real tap under a busy main thread in
      // verification, and a long press outside closing the
      // window is fine anyway.
      if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 10)
        return;
      var t = downTarget;
      function inside(el) {
        return el && el.style.display !== "none" &&
          t && el.contains(t);
      }
      if (lightPanelOpen && !inside(lightPanel) &&
          !(t && t.closest && t.closest("#hvCamBar")))
        setLightPanel(false);
      if (labState.active && labUI && !inside(labUI) &&
          !(t && t.closest && t.closest("#hvCamBar")) &&
          !(lightPanelOpen && inside(lightPanel)))
        labUI.style.display = "none"; /* window only; flask button reopens, lab itself continues */
    }, true);
  })();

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
      fetchPayload("hv-props-b64.js?v=562", "HV_PROPS_B64"),
      fetchPayload("hv-props2-b64.js?v=562", "HV_PROPS2_B64"),
      fetchPayload("hv-props3-b64.js?v=562", "HV_PROPS3_B64")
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
        // Leafy tiles are ~47k verts each x12 of flat ground
        // foliage: casting them multiplied shadow-pass cost for
        // noise, so the carpet stays a receiver. Everything else,
        // tiny props included, casts (v5.07).
        if (!isLeafy && m.getTotalVertices && m.getTotalVertices() > 0)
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
      registerPropCollider(name, root);
      propsState.loaded.push({ name: name, w: +(w * sc).toFixed(3),
        h: +((max.y - min.y) * sc).toFixed(3) });
      root.metadata = { cx: cx, cz: cz, sc: sc, minY: min.y };
      if (!isLeafy) root.getChildMeshes().forEach(function (m) { m.freezeWorldMatrix(); });
      return root;
    }
    return get.then(function (all) {
      if (!all) throw new Error("props payload");
      // v5.62: mottled ground (Leafy Grass / Forest Ground 01 /
      // Forest Leaves 02, Poly Haven CC0 1K diffuse only, blended
      // offline into one tile so the apron is not flat green)
      if (all.ground && surGroundMesh) {
        var gtex = new Texture("data:image/jpeg;base64," + all.ground, scene);
        gtex.uScale = 16; gtex.vScale = 12;
        gtex.updateSamplingMode(Texture.NEAREST_NEAREST_MIPLINEAR);
        var gmat = new StandardMaterial("surGroundTex", scene);
        gmat.diffuseTexture = gtex;
        gmat.specularColor = new Color3(0, 0, 0);
        surGroundMesh.material = gmat;
      }
      var jobs = [
        ["simple", 0.95, DIORAMA.x, DIORAMA.z, 0.3, 0],
        ["suitcase", 1.45, 7.35, 14.45, 0.12, 0],
        ["cigarette", 0.062, 9.7, 8.35, -0.5, 0.76],
        ["lighter", 0.055, 9.95, 8.5, 0.9, 0.76],
        // v4.91 Poly Haven furniture (CC0), native real-metre size,
        // placed into the plan-02 rooms (v4.95)
        ["table", 2.26, 10.0, 8.6, 0, 0],
        ["lounge", 1.01, 11.8, 7.4, 2.6, 0],
        // v5.62 environment art: Poly Haven CC0 replacements,
        // decimated, diffuse-only, Nearest sampling (hv-props3)
        ["greenchair", 0.72, 6.4, 7.35, -2.6, 0, "prop-armchair"],
        ["sofa", 1.81, 6.9, 10.85, Math.PI, 0],
        ["lowtable", 1.35, 6.9, 9.7, 0.04, 0],
        ["tv", 0.62, 6.9, 8.85, 0, 0],
        ["bookshelf", 1.25, 10.9, 11.05, Math.PI, 0],
        ["daybed", 1.9, 20.85, 14.35, Math.PI, 0],
        ["lpg", 0.41, 12.6, 12.0, 0.4, 0],
        ["cardboard", 0.52, 2.75, 8.45, 0.3, 0],
        ["ladder", 0.96, 21.6, 11.3, Math.PI / 2, 0]
      ];
      // import in parallel: sequential loading left the room
      // half-empty for a long while once there were 15 props
      var chain = Promise.all(jobs.map(function (j) {
        return importOne(all[j[0]]).then(function (res) {
          place(res, j[6] || ("prop-" + j[0]), j[1], j[2], j[3], j[4], j[5]);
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
            [35.4, 5, -Math.PI / 2], [35.4, 11, -Math.PI / 2]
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
  // Pendant lamps (v5.11): real model "765027 Loft Lightstar
  // pendant lamp" by LIGHTSTAR GROUP (CC BY 4.0), lazy payload
  // hv-pendant-b64.js (UVs stripped, indices 16-bit: 299KB ->
  // 202KB). Imported once, cloned into every room centre with
  // shared geometry/materials; scaled to real size (shade
  // diameter 0.36m, total height 0.9m) and hung from the ceiling.
  var pendantState = { loaded: 0, error: null };
  (function loadPendants() {
    var getB64 = window.HV_PENDANT_B64 ? Promise.resolve(window.HV_PENDANT_B64)
      : fetch("hv-pendant-b64.js?v=511").then(function (r) {
          if (!r.ok) throw new Error("pendant " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_PENDANT_B64; });
    getB64.then(function (b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      var template = new TransformNode("pendant-template", scene);
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = template;
        m.isPickable = false; m.receiveShadows = true;
        if (m.material) m.material.maxSimultaneousLights = 9;
        // bulb glass + shade interior glow with the light
        if (m.material && /Glass|Plafon_vnytri/.test(m.material.name) &&
            pendantMats.indexOf(m.material) < 0)
          pendantMats.push(m.material);
      });
      res.transformNodes.forEach(function (n) {
        if (!n.parent) n.parent = template;
      });
      template.computeWorldMatrix(true);
      var min = new Vector3(1e9, 1e9, 1e9), max = new Vector3(-1e9, -1e9, -1e9);
      res.meshes.forEach(function (m) {
        if (!m.getBoundingInfo || !m.getTotalVertices || !m.getTotalVertices()) return;
        m.computeWorldMatrix(true);
        var bb = m.getBoundingInfo().boundingBox;
        min = Vector3.Minimize(min, bb.minimumWorld);
        max = Vector3.Maximize(max, bb.maximumWorld);
      });
      var sc = PENDANT_H / Math.max(0.01, max.y - min.y);
      var ccx = (min.x + max.x) / 2 * sc, ccz = (min.z + max.z) / 2 * sc;
      pendants.forEach(function (p, idx) {
        var root = idx === 0 ? template
          : template.clone("pendant-" + p.room, null);
        if (idx === 0) root.name = "pendant-" + p.room;
        root.scaling.set(sc, sc, sc);
        root.position.set((OX - p.cx) - ccx,
          p.ceilY - max.y * sc, (p.cz - OZ) - ccz);
        root.getChildMeshes().forEach(function (m) {
          m.isPickable = false; m.receiveShadows = true;
          m.metadata = { neverGhost: true };
          groups["1F"].push(m);
          // the fixture casts shadows from sun/other lights, but
          // never from its own bulb (the shade would blacken the
          // room); the light sits just below the shade rim
          if (m.getTotalVertices && m.getTotalVertices() > 0) {
            addCaster(m);
            p.gen.removeShadowCaster(m);
          }
          m.freezeWorldMatrix();
        });
        p.root = root;
        pendantState.loaded++;
      });
      assignRoomLights();
      refreshShadowCasterLists();
      updateEnvironment();
    }).catch(function (e) { pendantState.error = String(e && e.message || e); });
  })();
  // Trees (v5.11, Shoma 2026-12-14): Poly Haven tree_small_02 /
  // jacaranda_tree / pine_tree_01 (CC0), chosen by Shoma. The models
  // are millions of triangles (leaves/twigs alone 1.9M-4.1M), so the
  // payload GLB is rebuilt light: trunk/bark quadric-decimated with
  // the real bark photo texture, canopy rebuilt as a low-poly shell
  // from where the real leaves actually are, textured with a foliage
  // tile composited from the model's own leaf photo (decimating the
  // leaf geometry itself shreds it -- 30k disconnected components).
  // ~2.6k-2.8k tris per species, thin-instanced per zone (west /
  // central / east) with per-tree rotation, height, lean and tint,
  // so 29 trees cost ~24 draw calls and share geometry/materials.
  // Lazy payload hv-trees-b64.js, not in the initial load.
  var treeState = { loaded: 0, error: null, meshes: 0, tris: 0 };
  (function loadTrees() {
    var getB64 = window.HV_TREES_B64 ? Promise.resolve(window.HV_TREES_B64)
      : fetch("hv-trees-b64.js?v=511").then(function (r) {
          if (!r.ok) throw new Error("trees " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_TREES_B64; });
    getB64.then(function (b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      var XZ = { tree_small_02: 1.0, jacaranda_tree: 0.62, pine_tree_01: 0.92 };
      var bySpecies = {};
      res.transformNodes.forEach(function (n) { bySpecies[n.name] = n; });
      Object.keys(bySpecies).forEach(function (name) {
        var node = bySpecies[name];
        var prims = node.getChildMeshes();
        var min = new Vector3(1e9, 1e9, 1e9), max = new Vector3(-1e9, -1e9, -1e9);
        prims.forEach(function (m) {
          m.computeWorldMatrix(true);
          var bb = m.getBoundingInfo().boundingBox;
          min = Vector3.Minimize(min, bb.minimumWorld);
          max = Vector3.Maximize(max, bb.maximumWorld);
        });
        var natH = Math.max(0.01, max.y - min.y);
        var cx = (min.x + max.x) / 2, cz = (min.z + max.z) / 2;
        var spots = treePlacements.filter(function (t) { return t.species === name; });
        // zones keep shadow-map caster trimming meaningful: a zone
        // mesh's bounding sphere is site-quarter sized, not whole-site
        var zones = [[], [], []];
        spots.forEach(function (t) {
          zones[t.px < 8 ? 0 : t.px <= 24 ? 1 : 2].push(t);
        });
        prims.forEach(function (prim, pi) {
          if (prim.material) {
            prim.material.maxSimultaneousLights = 9;
            prim.material.backFaceCulling = false;
          }
          var usedOriginal = false;
          zones.forEach(function (zone, zi) {
            if (!zone.length) return;
            var mesh = usedOriginal ? prim.clone(name + "-z" + zi, null) : prim;
            usedOriginal = true;
            mesh.name = name + "_p" + pi + "_z" + zi;
            mesh.parent = null;
            mesh.position.set(0, 0, 0); mesh.scaling.set(1, 1, 1);
            mesh.rotation.set(0, 0, 0);
            var colors = new Float32Array(zone.length * 4);
            zone.forEach(function (t, ti) {
              var sy = t.h / natH;
              var sxz = sy * (XZ[name] || 1) * t.widthVar;
              var quat = Quaternion.RotationYawPitchRoll(t.yaw, t.tiltX, t.tiltZ);
              var m = Matrix.Translation(-cx, -min.y, -cz).multiply(
                Matrix.Compose(new Vector3(sxz, sy, sxz), quat,
                  new Vector3(OX - t.px, 0, t.pz - OZ)));
              mesh.thinInstanceAdd(m, false);
              colors[ti * 4] = t.tint[0]; colors[ti * 4 + 1] = t.tint[1];
              colors[ti * 4 + 2] = t.tint[2]; colors[ti * 4 + 3] = 1;
            });
            mesh.useVertexColors = true;
            mesh.thinInstanceSetBuffer("color", colors, 4, true);
            // thinInstanceAdd(..., false) defers the GPU buffer
            // upload; without this the instances never draw
            mesh.thinInstanceBufferUpdated("matrix");
            mesh.thinInstanceRefreshBoundingInfo();
            mesh.isPickable = false; mesh.receiveShadows = true;
            mesh.metadata = { neverGhost: true, noReflect: true, outdoorTree: true };
            groups["1F"].push(mesh);
            addCaster(mesh); // sun + bonfire shadows (pendants trimmed)
            mesh.freezeWorldMatrix();
            mesh.doNotSyncBoundingInfo = true;
            treeState.meshes++;
            treeState.tris += (mesh.getTotalIndices() / 3) * zone.length;
          });
        });
        treeState.loaded += spots.length;
      });
      refreshShadowCasterLists();
      refreshReflectionLists();
    }).catch(function (e) { treeState.error = String(e && e.message || e); });
  })();
  // register pushable furniture once props arrive (poll briefly)
  (function registerDynFurn() {
    var defs = [["prop-lounge", 11.8, 7.4, 0.62], ["prop-armchair", 6.4, 7.35, 0.6]];
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      defs.forEach(function (d) {
        if (propRoots[d[0]] && !dynFurn.some(function (f) { return f.name === d[0]; })) {
          var root = propRoots[d[0]];
          root.getChildMeshes().forEach(function (m) { m.unfreezeWorldMatrix(); });
          var rec = { name: d[0], root: root, hx: d[1], hz: d[2], r: d[3],
            x: d[1], z: d[2], vx: 0, vz: 0, rot: root.rotation.y, vrot: 0,
            wob: 0, wobT: 0,
            basePos: root.position.clone(), baseRot: root.rotation.y };
          // measured local extents for the OBB collider (v5.04)
          try {
            root.computeWorldMatrix(true);
            var inv = root.getWorldMatrix().clone(); inv.invert();
            var lmin = new Vector3(1e9, 1e9, 1e9);
            var lmax = new Vector3(-1e9, -1e9, -1e9);
            root.getChildMeshes().forEach(function (m) {
              if (!m.getBoundingInfo || !m.getTotalVertices ||
                  !m.getTotalVertices()) return;
              m.computeWorldMatrix(true);
              m.getBoundingInfo().boundingBox.vectorsWorld.forEach(function (v) {
                var lv = Vector3.TransformCoordinates(v, inv);
                lmin = Vector3.Minimize(lmin, lv);
                lmax = Vector3.Maximize(lmax, lv);
              });
            });
            var sc2 = root.scaling.x || 1;
            if (lmin.x <= lmax.x) {
              rec._hx = (lmax.x - lmin.x) * sc2 / 2;
              rec._hz = (lmax.z - lmin.z) * sc2 / 2;
              rec._h = (lmax.y - lmin.y) * sc2;
              rec._ox = (lmin.x + lmax.x) / 2 * sc2;
              rec._oz = (lmin.z + lmax.z) / 2 * sc2;
            }
          } catch (e) {}
          dynFurn.push(rec);
          colliderCache = null;
        }
      });
      if (dynFurn.length >= defs.length || tries > 60) clearInterval(iv);
    }, 500);
  })();
  function updateDynFurn(dt) {
    if (!dynFurn.length) return;
    var people = [person3];
    if (typeof person4 !== "undefined" && person4) people.push(person4);
    if (typeof person5 !== "undefined" && person5) people.push(person5);
    dynFurn.forEach(function (f) {
      people.forEach(function (p) {
        var dx = f.x - p.x, dz = f.z - p.z;
        var d = Math.hypot(dx, dz), minD = f.r + 0.18;
        if (d > 0.001 && d < minD) {
          var push = (minD - d) * 3.2 + (p.speedCur || 0) * 0.55;
          f.vx += dx / d * push * dt * 3;
          f.vz += dz / d * push * dt * 3;
          f.vrot += ((dx * (p.speedCur ? Math.sin(p.dir) : 0) -
                      dz * (p.speedCur ? Math.cos(p.dir) : 0)) * 0.6 +
                     (Math.random() - 0.5) * 0.35) * dt * 3;
          if (f.wob < 0.01 && push > 0.9)
            sePlay("creak", f.x, f.z, 0.38, 350);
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
    var cushion = MeshBuilder.CreateBox("throwCushion",
      { width: 0.42, height: 0.14, depth: 0.42 }, scene);
    cushion.material = mat("cushionMat", 0.55, 0.16, 0.18);
    var cit = addPhysItem("cushion", cushion, 6.55, 0.62, 10.55,
      0.24, 0.07, "cushion");
    cit.held = false; cit.thrownBy = null; cit.resetAt = 0;
    physItems.forEach(syncPhysMesh);
  })();
  function cushionItem() {
    return physItems.filter(function (i) { return i.name === "cushion"; })[0];
  }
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
          s.top <= y + 0.12 && s.top > top) top = s.top;
    }
    // every furniture collider with a usable top is a support too
    var colliders = allColliders();
    for (var j = 0; j < colliders.length; j++) {
      var c = colliders[j];
      if (c.supportTop == null) continue;
      if (c.supportTop <= y + 0.12 && c.supportTop > top &&
          pointInCollider(x, z, c, 0)) top = c.supportTop;
    }
    return top;
  }
  var haunted = { nextAt: performance.now() + 20000, phase: "waiting", resetAt: 0 };
  function updatePhysics(dt, now) {
    var people = [];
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
      if (it.held) { syncPhysMesh(it); return; }
      // thrown cushion quietly returns home after resting
      if (it.name === "cushion" && it.rest && it.resetAt &&
          now >= it.resetAt) {
        it.x = it.home.x; it.y = it.home.y; it.z = it.home.z;
        it.vx = it.vy = it.vz = 0; it.ax = it.az = 0;
        it.thrownBy = null; it.resetAt = 0; it.rest = true;
        physLog("cushion-reset", it.name);
      }
      it._px = it.x; it._py = it.y; it._pz = it.z;
      // continuous collision: sub-step so no step moves more than
      // ~2.5cm, however fast the item or however low the frame rate
      var speed = Math.hypot(it.vx, it.vy, it.vz);
      var steps = Math.max(1, Math.min(28, Math.ceil(speed * dt / 0.025)));
      var sdt = dt / steps;
      for (var step = 0; step < steps; step++) {
        // people knock floor-level items (once per frame, not per step)
        if (step === 0 && it.y < 1.0 && !it.thrownBy) people.forEach(function (p) {
          var dx = it.x - p.x, dz = it.z - p.z;
          var d = Math.hypot(dx, dz), minD = it.r + 0.34;
          if (d > 0.001 && d < minD) {
            var kick = 0.7 + (p.speedCur || 0) * 1.5;
            it.vx += dx / d * kick; it.vz += dz / d * kick;
            if (it.kind === "ball") it.vy = Math.max(it.vy, 0.9);
            it.rest = false;
            physLog("bump", it.name);
            sePlay("generic", it.x, it.z, 0.35, 140);
          }
        });
        var groundY = supportTopAt(it.x, it.z, it.y) + it.halfH;
        var airborne = it.y > groundY + 0.002 || it.vy > 0.01;
        if (airborne) {
          it.vy -= 9.8 * sdt;
          it.y += it.vy * sdt;
          it.ax += it.vz * sdt * 2.2; it.az -= it.vx * sdt * 2.2;
          if (it.y <= groundY) {
            it.y = groundY;
            if (it.vy < -1.1) {
              it.vy = -it.vy * 0.38;
              it.vx *= 0.75; it.vz *= 0.75;
              physLog("bounce", it.name);
              sePlay(it.kind === "can" ? "generic" : "wood",
                it.x, it.z, Math.min(0.8, -it.vy * 0.25), 90);
            } else {
              if (it.vy < -0.5) { physLog("land", it.name);
              sePlay("soft", it.x, it.z, 0.4, 90); }
              it.vy = 0;
            }
          }
        } else {
          it.y = groundY;
        }
        if (it.y < it.halfH) { it.y = it.halfH; if (it.vy < 0) it.vy = 0; }
        it.x += it.vx * sdt; it.z += it.vz * sdt;
        // walls + furniture boxes, resolved every sub-step
        resolvePropColliders(it);
        var onGround = it.y <= groundY + 0.002 && it.vy === 0;
        if (onGround) {
          var fr = Math.exp(-sdt * (it.kind === "ball" ? 0.9 : 3.2));
          it.vx *= fr; it.vz *= fr;
          if (it.kind === "ball" || it.kind === "can") {
            it.ax += it.vz / Math.max(0.03, it.r) * sdt;
            it.az -= it.vx / Math.max(0.03, it.r) * sdt;
          } else {
            it.ax *= Math.exp(-sdt * 6); it.az *= Math.exp(-sdt * 6);
          }
          if (Math.hypot(it.vx, it.vz) < 0.02) {
            it.vx = 0; it.vz = 0; it.rest = true;
          } else it.rest = false;
        }
      }
      // props do not embed in people (resting on furniture is contact,
      // a cushion in flight is resolved by the hit reaction)
      if (!(it.thrownBy && !it.hitDone)) {
        var supported = it.rest && supportTopAt(it.x, it.z, it.y) > 0.3;
        if (!supported) people.forEach(function (p) {
          var key = p === person3 ? "person3"
            : p === person4 ? "person4" : "person5";
          var seg = bodySegment(key, p);
          segSegClosest(it.x, it.z, it.x, it.z,
            seg.ax, seg.az, seg.bx, seg.bz, _segTmp);
          var yGap = Math.max(seg.y0 - (it.y + it.halfH),
            (it.y - it.halfH) - seg.y1, 0);
          var pen = it.r + seg.r - Math.hypot(_segTmp.d, yGap);
          if (pen > 0.001) {
            var nx = _segTmp.d > 1e-6
              ? (it.x - _segTmp.bx) / _segTmp.d : 1;
            var nz = _segTmp.d > 1e-6
              ? (it.z - _segTmp.bz) / _segTmp.d : 0;
            it.x += nx * pen; it.z += nz * pen;
            it.vx += nx * (0.35 + (p.speedCur || 0) * 0.7);
            it.vz += nz * (0.35 + (p.speedCur || 0) * 0.7);
            it.rest = false;
          }
        });
      }
      resolvePropColliders(it);
      syncPhysMesh(it);
    });
    // props do not embed in each other
    for (var pi = 0; pi < physItems.length; pi++)
      for (var pj = pi + 1; pj < physItems.length; pj++) {
        var ia = physItems[pi], ib = physItems[pj];
        if (ia.held || ib.held) continue;
        if (Math.abs(ia.y - ib.y) > ia.halfH + ib.halfH) continue;
        var pdx = ib.x - ia.x, pdz = ib.z - ia.z;
        var pd = Math.hypot(pdx, pdz), pmin = ia.r + ib.r;
        if (pd > 1e-6 && pd < pmin) {
          var push = (pmin - pd) / 2;
          ia.x -= pdx / pd * push; ia.z -= pdz / pd * push;
          ib.x += pdx / pd * push; ib.z += pdz / pd * push;
          syncPhysMesh(ia); syncPhysMesh(ib);
        }
      }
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
  // v5.00 removed by Shoma: Constantine v1 (Tripo) not loaded
  dummyRoot.setEnabled(false);

  /* Navigation (v4.95): room graph + door waypoints. People choose a
     room, route through doors (approach -> centre -> exit points so
     they pass through the opening, not the wall beside it), and a
     hard circle-vs-wall-segment collision guarantees nobody crosses
     a wall even when obstacle steering or a fight shoves them. */
  // Use the existing clear south porch. The main porch is obstructed
  // by a suitcase. Keep the garden out of indoor climate/save records.
  function navRoom(p) {
    return roomAt(p.x, p.z) || (p.z >= 15 && p.x >= 15 && p.x <= 22 ? "outside" : null);
  }
  var ROOM_ADJ = {};
  DOORS.concat(doorStates.filter(function (d) {
    return d.ext && d.a === "atelier";
  })).forEach(function (d) {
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
    if (k === "outside") return { x: 19, z: 16.5 };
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
    p.x = Math.max(0.4, Math.min(34.6, p.x));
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
    if (navRoom(g) === "outside") return { x: Math.max(16, Math.min(21, g.x)), z: 16.5 };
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
  function setPath(p, goal, raw) {
    // raw goals are activity anchors (bed side, sink, WC front)
    // that sit inside a furniture circle by design; the walker
    // stops at the circle edge, within arrival distance
    if (!raw) goal = sanitizeGoal(goal);
    p.finalGoal = goal;
    var from = navRoom(p) || "living";
    var to = navRoom(goal) || from;
    var hops = routeRooms(from, to) || [];
    var pts = [];
    // Step away from the fire first and skirt the ring of chairs.
    if (from === "camp" && to !== "camp" && p.x > CAMP.cx - 3.6) {
      var angle = Math.atan2(p.z - CAMP.cz, p.x - CAMP.cx);
      var arc = angDiff(Math.PI, angle), count = Math.ceil(Math.abs(arc) / 0.65);
      for (var k = 0; k <= count; k++) {
        var a = angle + arc * k / Math.max(count, 1);
        pts.push({ x: CAMP.cx + 4.2 * Math.cos(a), z: CAMP.cz + 4.2 * Math.sin(a) });
      }
    }
    hops.forEach(function (e, hi) {
      var d = e.door, s = e.sgn;
      // Line up clear of the swinging door before crossing its threshold.
      if (d.b === "camp" && s < 0 && (p.x > 23.5 || Math.abs(p.z - d.z) > 0.45))
        pts.push({ x: d.x + 1.5, z: d.z, align: true, door: d.b });
      pts.push({ x: d.x - d.nx * s * 0.62, z: d.z - d.nz * s * 0.62, door: d.b });
      pts.push({ x: d.x, z: d.z, door: d.b });
      pts.push({ x: d.x + d.nx * s * 0.62, z: d.z + d.nz * s * 0.62, door: d.b });
      // clear lane through big intermediate rooms (straight lines
      // between doors clip the sofa/table obstacle circles)
      if (hi < hops.length - 1 && ROOM_VIA[e.to])
        pts.push({ x: ROOM_VIA[e.to][0], z: ROOM_VIA[e.to][1] });
    });
    pts.push(goal);
    // v5.04 (Shoma): route AROUND furniture instead of into it.
    // Any leg that cuts through a furniture obstacle circle gets
    // a detour point pushed out to the circle edge + clearance.
    var detoured = [];
    var prevPt = { x: p.x, z: p.z };
    pts.forEach(function (pt) {
      var obsAll = STATIC_OBS.concat(PROP_OBS);
      for (var oi = 0; oi < obsAll.length; oi++) {
        var o = obsAll[oi], rr = o.r + BODY_R;
        if (p._campChair != null && from === "camp" && to !== "camp" &&
            o.x === CAMP_CHAIRS[p._campChair].x && o.z === CAMP_CHAIRS[p._campChair].z) continue;
        var vx = pt.x - prevPt.x, vz = pt.z - prevPt.z;
        var len2 = vx * vx + vz * vz;
        if (len2 < 0.04) continue;
        var t = ((o.x - prevPt.x) * vx + (o.z - prevPt.z) * vz) / len2;
        if (t < 0.12 || t > 0.88) continue;
        var cx = prevPt.x + vx * t, cz = prevPt.z + vz * t;
        var dc = Math.hypot(o.x - cx, o.z - cz);
        if (dc >= rr + 0.08) continue;
        // detour point: from obstacle centre through the closest
        // point, out to clearance radius (side the leg already favours)
        var ux = dc > 0.01 ? (cx - o.x) / dc : -vz / Math.sqrt(len2);
        var uz = dc > 0.01 ? (cz - o.z) / dc : vx / Math.sqrt(len2);
        var dp = { x: o.x + ux * (rr + 0.42), z: o.z + uz * (rr + 0.42) };
        var wallBad = false;
        for (var wi = 0; wi < WALL_SEGS.length && !wallBad; wi++)
          if (segDist(dp.x, dp.z, WALL_SEGS[wi]).d < 0.42) wallBad = true;
        if (!wallBad && roomAt(dp.x, dp.z)) detoured.push(dp);
        break; // one detour per leg is enough; steering handles rest
      }
      detoured.push(pt);
      prevPt = pt;
    });
    pts = detoured;
    // drop waypoints already passed / duplicated
    p.path = pts.filter(function (pt, i) {
      return i === pts.length - 1 ||
        Math.hypot(pt.x - p.x, pt.z - p.z) > 0.3;
    });
    p.goal = p.path.shift() || goal;
    var want = Math.atan2(p.goal.z - p.z, p.goal.x - p.x);
    p.mode = Math.abs(angDiff(want, p.dir)) > 0.85 ? "turn" : "walk";
    p.stuckAt = 0; // begin timing on the first walking tick, not during a turn
  }
  function advanceWaypoint(p) {
    if (p.path && p.path.length) {
      var align = p.goal.align;
      p.goal = p.path.shift();
      // Turn before moving into a tight bend instead of orbiting the waypoint.
      if (align || Math.abs(angDiff(Math.atan2(p.goal.z - p.z, p.goal.x - p.x), p.dir)) > 0.8)
        p.mode = "turn";
      return true;
    }
    return false;
  }
  function pickDest(p) {
    var here = navRoom(p);
    if (here === "outside") return { x: 19, z: 12.6 };
    if (here === "camp") return { x: 20.55, z: 9.2 };
    if (here === "atelier" && Math.random() < 0.45)
      return { x: 16 + Math.random() * 5, z: 16.5 };
    if (here === "atelier" && Math.random() < 0.28)
      return { x: 23.5 + Math.random() * 1.5, z: 7 + Math.random() * 4 };
    var cur = roomAt(p.x, p.z);
    var keys = Object.keys(ROOM_RECTS);
    var total = 0;
    // v5.04: smelly rooms are avoided when wandering
    function odorFactor(k) {
      if (typeof lifeState === "undefined" || !lifeState) return 1;
      var od = lifeState.rooms[k] ? lifeState.rooms[k].odor : 0;
      return od > 60 ? 0.22 : od > 40 ? 0.55 : 1;
    }
    keys.forEach(function (k) {
      total += ROOM_WEIGHT[k] * (k === cur ? 0.35 : 1) * odorFactor(k);
    });
    var obs = obstacles(p);
    for (var tries = 0; tries < 60; tries++) {
      var roll = Math.random() * total, room = "living";
      for (var i = 0; i < keys.length; i++) {
        roll -= ROOM_WEIGHT[keys[i]] * (keys[i] === cur ? 0.35 : 1) *
          odorFactor(keys[i]);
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
    var people = [];
    if (typeof person3 !== "undefined" && person3) people.push(person3);
    if (typeof person4 !== "undefined" && person4) people.push(person4);
    if (typeof person5 !== "undefined" && person5) people.push(person5);
    houseConstantines.forEach(function (c) { if (c.ready) people.push(c); });
    people.forEach(function (p) {
      if (p.mode !== "walk" || !p.goal) return;
      if (!p.stuckAt) { p.stuckAt = now; p.stuckX = p.x; p.stuckZ = p.z; return; }
      if (now - p.stuckAt > 3500) {
        var moved = Math.hypot(p.x - p.stuckX, p.z - p.stuckZ);
        var farGoal = p.finalGoal &&
          Math.hypot(p.finalGoal.x - p.x, p.finalGoal.z - p.z) > 0.8;
        p.stuckAt = now; p.stuckX = p.x; p.stuckZ = p.z;
        if (moved < 0.16 && !farGoal && !p._act && !p.readPhase && !p._campPending) {
          p.goal = null; p.mode = "idle"; p.speedCur = p.speedGoal = 0;
          p.modeUntil = now + 3500; p._until = now;
        } else if (moved < 0.16 && farGoal) {
          // v5.04 (Shoma): wedged on a wall/furniture/person --
          // step sideways/back first, then take the route again.
          // Never keep walking into the obstacle.
          p._stuckCount = (p._stuckCount || 0) + 1;
          var side = (p._stuckCount % 2 === 0) ? 1 : -1;
          var back = { x: p.x - Math.cos(p.dir) * 0.45 -
                         Math.sin(p.dir) * 0.85 * side,
                       z: p.z - Math.sin(p.dir) * 0.45 +
                         Math.cos(p.dir) * 0.85 * side };
          back = sanitizeGoal(back);
          var fg = p.finalGoal;
          setPath(p, fg, !!p._act);
          if (p.goal) p.path.unshift(p.goal);
          p.goal = back; p.mode = "walk";
          p.stuckAt = now + 2500; p.stuckX = p.x; p.stuckZ = p.z;
        }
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
  var NAV_OBS = null;
  function obstacles(self) {
    // v5.04 lightweight: static navigation circles are built once;
    // only people / edit items are appended per call
    if (!NAV_OBS) {
      NAV_OBS = [{ x: DIORAMA.x, z: DIORAMA.z, r: DIORAMA.r + BODY_R }];
      PROP_OBS.forEach(function (o) {
        NAV_OBS.push({ x: o.x, z: o.z, r: o.r + BODY_R });
      });
      STATIC_OBS.forEach(function (o) {
        NAV_OBS.push({ x: o.x, z: o.z, r: o.r + BODY_R });
      });
    }
    var list = NAV_OBS.slice();
    if (houseConstantines) houseConstantines.forEach(function (c) {
      if (c.ready && c !== self) list.push({ x: c.x, z: c.z, r: BODY_R * 2 });
    });
    // v5.00: removed people are not obstacles
    if (typeof person3 !== "undefined" && person3 && self !== person3)
      list.push({ x: person3.x, z: person3.z, r: BODY_R * 2 });
    if (typeof person4 !== "undefined" && person4 && self !== person4)
      list.push({ x: person4.x, z: person4.z, r: BODY_R * 2 });
    if (typeof person5 !== "undefined" && person5 && self !== person5)
      list.push({ x: person5.x, z: person5.z, r: BODY_R * 2 });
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
  // v5.04 (Shoma): walk AROUND walls, furniture and other people.
  // Tangent steering starts earlier (influence radius +0.55), wall
  // segments repel too, and speed eases when something is close
  // ahead so nobody shoves straight into an obstacle at full pace.
  function steerAvoid(p, want, dt) {
    p._avoidSlow = 1;
    // Steering around the edge of a door swings the walker into the jamb.
    // Keep the last metre in line with the centre of the narrow opening.
    if (p.goal && p.goal.door && Math.hypot(p.x - p.goal.x, p.z - p.goal.z) < 1.35) {
      p.dir += Math.max(-2 * dt, Math.min(2 * dt, angDiff(want, p.dir)));
      return;
    }
    // Ignore the repulsion of the seat being vacated until clear.
    if (p._campChair != null && !p._camp && navRoom(p) === "camp") {
      var seat = CAMP_CHAIRS[p._campChair];
      if (Math.hypot(seat.x - p.x, seat.z - p.z) < 1.15) return;
    }
    var obs = obstacles(p);
    for (var i = 0; i < obs.length; i++) {
      var ox = p.x - obs[i].x, oz = p.z - obs[i].z;
      var od = Math.hypot(ox, oz), orr = obs[i].r + 0.55;
      if (od > 0.01 && od < orr &&
          Math.cos(Math.atan2(-oz, -ox) - p.dir) > 0.05) {
        var away = Math.atan2(oz, ox);
        var t1 = away + Math.PI / 2, t2 = away - Math.PI / 2;
        var tangent = Math.abs(angDiff(t1, want)) <
          Math.abs(angDiff(t2, want)) ? t1 : t2;
        p.dir += angDiff(tangent, p.dir) * Math.min(1, dt * 3.0) *
          (1 - od / orr + 0.35);
        if (od < obs[i].r + 0.22)
          p._avoidSlow = Math.min(p._avoidSlow, 0.55);
      }
    }
    for (var wi = 0; wi < WALL_SEGS.length; wi++) {
      var seg = WALL_SEGS[wi];
      if (p.x < Math.min(seg[0], seg[2]) - 0.9 ||
          p.x > Math.max(seg[0], seg[2]) + 0.9 ||
          p.z < Math.min(seg[1], seg[3]) - 0.9 ||
          p.z > Math.max(seg[1], seg[3]) + 0.9) continue;
      var hit = segDist(p.x, p.z, seg);
      if (hit.d > 0.02 && hit.d < 0.72) {
        var toWall = Math.atan2(hit.cz - p.z, hit.cx - p.x);
        if (Math.cos(toWall - p.dir) > 0.25) {
          var awayW = Math.atan2(p.z - hit.cz, p.x - hit.cx);
          var tw1 = awayW + Math.PI / 2, tw2 = awayW - Math.PI / 2;
          var tanW = Math.abs(angDiff(tw1, want)) <
            Math.abs(angDiff(tw2, want)) ? tw1 : tw2;
          p.dir += angDiff(tanW, p.dir) * Math.min(1, dt * 2.6) *
            (1 - hit.d / 0.72 + 0.3);
          if (hit.d < 0.45) p._avoidSlow = Math.min(p._avoidSlow, 0.6);
        }
      }
    }
  }
  function pickDestination() { return pickDest(dummy); }
  function startTrip(now, goal) {
    dummy.cruise = 0.78 + Math.random() * 0.34; // 0.78-1.12 m/s, near clip natural 1.164
    setPath(dummy, goal);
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
  // v5.00 removed by Shoma: grey-clothes tied-hair person not loaded
  person2Root.setEnabled(false);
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
      steerAvoid(p, want, dt);
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      p.speedGoal *= (p._avoidSlow == null ? 1 : p._avoidSlow) * (p._doorHold ? 0 : 1); // v5.13 door hold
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
      // furniture / people push-out: resolveCollisions (bone capsules)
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
    x: CAMP_CHAIRS[0].x, z: CAMP_CHAIRS[0].z, dir: CAMP_CHAIRS[0].dir,
    mode: "idle", modeUntil: performance.now() + 25000, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.72, blend: 0,
    _camp: true, _campChair: 0, _campSit: true, _campPending: null,
    _rootY: -0.34
  };
  var c2Node = null, c2Anim = null, c2Ready = false, c2Error = null;
  var c2Hand = null, hHand = null, p5Hand = null;
  var c2Bones = {}, hBones = {}, p5Bones = {}; // limb capsule sources
  var c2Walk = null, c2Fight = {}, c2IdleClip = null; // v4.92 transplanted clips
  function person3PlanToWorld() {
    person3Root.position.set(OX - person3.x, person3._rootY || 0, person3.z - OZ);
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
      res.transformNodes.forEach(function (n) {
        if (!n.parent) n.parent = c2Node;
        c2Bones[n.name] = n;
        if (/RightHand|hand\.R|Hand_R/i.test(n.name)) c2Hand = n;
      });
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
  function startTrip3(goal, raw) {
    person3.cruise = 0.78 + Math.random() * 0.3;
    setPath(person3, goal, raw);
  }
  function updatePerson3(dt, now) {
    var p = person3;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil && !p._act) lifeDecideNext("person3", now);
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
      steerAvoid(p, want, dt);
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      p.speedGoal *= (p._avoidSlow == null ? 1 : p._avoidSlow) * (p._doorHold ? 0 : 1); // v5.13 door hold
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
      // furniture / people push-out: resolveCollisions (bone capsules)
    }
    if (!p._campSit && !p._act && (p._rootY || 0) < 0)
      p._rootY = Math.min(0, p._rootY + dt * 1.4); // stand back up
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
        c2Anim.setWeightForAllAnimatables(p._campSit ? 0 : 1 - p.blend);
      }
      if (c2IdleClip) {
        if (!c2IdleClip.isPlaying) c2IdleClip.play(true);
        c2IdleClip.setWeightForAllAnimatables(p._campSit ? 1 : 0);
      }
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
    x: CAMP_CHAIRS[3].x, z: CAMP_CHAIRS[3].z, dir: CAMP_CHAIRS[3].dir,
    mode: "idle", modeUntil: performance.now() + 8500, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.85, blend: 0,
    digBlend: 0, digUntil: 0,
    _camp: true, _campChair: 3, _campSit: true, _campPending: null,
    _rootY: -0.34
  };
  var hNode = null, hWalk = null, hIdle = null, hShovel = null, hFight = {};
  var hReady = false, hError = null;
  function person4PlanToWorld() {
    person4Root.position.set(OX - person4.x, person4._rootY || 0, person4.z - OZ);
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
      res.transformNodes.forEach(function (n) {
        if (!n.parent) n.parent = hNode;
        hBones[n.name] = n;
        if (/RightHand|hand\.R|Hand_R/i.test(n.name)) hHand = n;
      });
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
  function startTrip4(goal, raw) {
    person4.cruise = 0.74 + Math.random() * 0.32;
    setPath(person4, goal, raw);
  }
  function updatePerson4(dt, now) {
    var p = person4;
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (now >= p.modeUntil && !p._act) lifeDecideNext("person4", now);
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
      steerAvoid(p, want, dt);
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      p.speedGoal *= (p._avoidSlow == null ? 1 : p._avoidSlow) * (p._doorHold ? 0 : 1); // v5.13 door hold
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
      // furniture / people push-out: resolveCollisions (bone capsules)
    }
    if (!p._campSit && !p._act && (p._rootY || 0) < 0)
      p._rootY = Math.min(0, p._rootY + dt * 1.4); // stand back up
    person4PlanToWorld();
    if (p.mode === "fight") return; // fight controller sets anim weights
    var wantBlend = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - p.blend));
    var wantDig = (p.mode === "idle" && now < p.digUntil && !p.readPhase && !p._campSit) ? 1 : 0;
    p.digBlend += Math.max(-dt / 0.6, Math.min(dt / 0.6, wantDig - p.digBlend));
    var wantRead = (p.readPhase === "read" || p.readPhase === "toRead" ||
      p.readPhase === "return") ? 1 : 0;
    p.readBlend += Math.max(-dt / 0.7, Math.min(dt / 0.7, wantRead - p.readBlend));
    var wantSit = p.readPhase === "read" ? 1 : 0;
    p.sitBlend += Math.max(-dt / 0.8, Math.min(dt / 0.8, wantSit - p.sitBlend));
    var wantReach = (p.readPhase === "pick" || p.readPhase === "put") ? 1 : 0;
    p.reachBlend += Math.max(-dt / 0.5, Math.min(dt / 0.5, wantReach - p.reachBlend));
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


  /* Fifth person (v4.97 white clay, v4.98 Miles Constantine,
     v5.03 Shoma's own Mixamo rig): Shoma rigged the completed
     Miles Constantine himself in Mixamo (25 mixamorig bones,
     No Fingers) and downloaded the Walking clip (In Place).
     That clip is used as-is for walking. The other animations
     (idle / dig / guard / punch / kick / hit / read-sit / reach)
     were procedural pose formulas on the old 12-bone rig; they
     are baked into clips on the Mixamo skeleton (build script:
     hv-blender/shoma-rig/build_glb.py) and blended by weight
     like the other fighters. Payload hv-person5-b64.js. */
  var person5Root = new TransformNode("person5", scene);
  var person5 = {
    x: CAMP_CHAIRS[6].x, z: CAMP_CHAIRS[6].z, dir: CAMP_CHAIRS[6].dir,
    mode: "idle", modeUntil: performance.now() + 46000, goal: null, path: [],
    speedCur: 0, speedGoal: 0, cruise: 0.85, blend: 0,
    digBlend: 0, digUntil: 0, phase: 0,
    poseName: null, poseW: 0, guardW: 0,
    readPhase: null, readUntil: 0, readBlend: 0, sitBlend: 1,
    reachBlend: 0, flipStart: 0, nextFlip: 0, flips: 0,
    _camp: true, _campChair: 6, _campSit: true, _campPending: null,
    _rootY: 0
  };
  var p5Node = null, p5Ready = false, p5Error = null, p5Mesh = null;
  var p5PayloadUrl = null, p5MaterialsByName = {};
  var houseConstantines = HOUSE_CLONES.map(function (c, i) {
    return { key: c.key, clip: c.clip, x: c.x, z: c.z, dir: c.dir,
      mode: "idle", speedCur: 0, speedGoal: 0, cruise: 0.85,
      room: c.room, ready: false, error: null, root: null, node: null,
      clips: {}, weight: 0, dropWeight: 0, dropUntil: 0,
      nextDrop: performance.now() + 9000 + i * 5200 };
  });
  var p5Clips = {}; var P5_WALK_NATURAL = 0.85; // m/s, measured from clip foot travel
  function person5PlanToWorld() {
    person5Root.position.set(OX - person5.x, person5._rootY || 0, person5.z - OZ);
    person5Root.rotation.y = Math.atan2(-Math.cos(person5.dir), Math.sin(person5.dir));
  }
  // Held book (v5.00, rebuilt v5.05). Shoma's video showed the
  // book floating at chest height with hands on knees, pages
  // facing outward. Root causes: book tilt and V-opening were
  // both reversed (pages faced away from the reader), the book
  // did not drop with the sitting body, and nothing connected
  // the hands to it. Book local axes: +Z away from reader,
  // pages face -Z (toward the face), covers outside (+Z),
  // spine nearer the reader than the outer edges.
  var bookNode = new TransformNode("heldBook", scene);
  bookNode.parent = person5Root;
  bookNode.position.set(0, 1.02, 0.33);
  bookNode.rotation.x = 0.15;
  bookNode.setEnabled(false);
  var bookHalves = [];   // {pivot, sign}
  var flipPages = [];    // {pivot, mesh, side: right|flipping|left, z}
  var bookOpenBlend = 0; // 0 closed (carried) .. 1 open (reading)
  var holdBlend = 0;     // arm IK weight while holding/reaching
  (function buildBook() {
    var coverM = new StandardMaterial("bookCover", scene);
    coverM.diffuseColor = new Color3(0.42, 0.12, 0.14);
    coverM.emissiveColor = new Color3(0.1, 0.03, 0.03);
    coverM.specularColor = new Color3(0, 0, 0);
    var pageTex = new DynamicTexture("bookPageTex", { width: 256, height: 256 }, scene, false);
    var ctx = pageTex.getContext();
    ctx.fillStyle = "#f3ead6"; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "rgba(60,50,40,0.85)";
    for (var i = 0; i < 11; i++) {
      var w = 190 - (i % 3) * 34;
      ctx.fillRect(28, 30 + i * 19, w, 5);
    }
    pageTex.update();
    var pageM = new StandardMaterial("bookPage", scene);
    pageM.diffuseTexture = pageTex;
    pageM.emissiveColor = new Color3(0.42, 0.4, 0.36);
    pageM.emissiveTexture = pageTex;
    pageM.specularColor = new Color3(0, 0, 0);
    function half(sign, cover) {
      var pivot = new TransformNode("bookHalf", scene);
      pivot.parent = bookNode;
      pivot.rotation.y = -sign * 1.52; // closed at start
      var m = MeshBuilder.CreateBox("bookHalfMesh",
        { width: 0.17, height: 0.25, depth: cover ? 0.01 : 0.004 }, scene);
      m.position.set(sign * 0.085, 0, cover ? 0.004 : -0.004);
      m.material = cover ? coverM : pageM;
      m.isPickable = false; m.parent = pivot;
      m.receiveShadows = true; addCaster(m);
      if (cover) bookHalves.push({ pivot: pivot, sign: sign });
      else bookHalves.push({ pivot: pivot, sign: sign, page: true });
      return pivot;
    }
    half(-1, true); half(1, true); half(-1, false); half(1, false);
    // two loose pages that alternate: one sweeps right->left and
    // stays as the new left page; the covered bottom page then
    // reappears on the right as the next page (no visible pop)
    [-0.011, -0.008].forEach(function (z) {
      var pivot = new TransformNode("bookFlip", scene);
      pivot.parent = bookNode;
      pivot.rotation.y = -0.34;
      var fp = MeshBuilder.CreateBox("bookFlipPage",
        { width: 0.165, height: 0.245, depth: 0.002 }, scene);
      fp.position.set(0.0825, 0, z);
      fp.material = pageM; fp.isPickable = false;
      fp.parent = pivot;
      fp.receiveShadows = true; addCaster(fp);
      flipPages.push({ pivot: pivot, mesh: fp, side: "right", z: z });
    });
  })();
  function resetFlipPages() {
    flipPages.forEach(function (fp, i) {
      fp.side = "right"; fp.z = i === 0 ? -0.011 : -0.008;
      fp.pivot.rotation.y = -0.34;
      fp.mesh.position.z = fp.z;
    });
    person5._flipPage = null; person5._flipTheta = -0.34;
  }
  function loadPerson5() {
    var getB64 = window.HV_PERSON5_B64 ? Promise.resolve(window.HV_PERSON5_B64)
      : fetch("hv-person5-b64.js?v=513").then(function (r) {
          if (!r.ok) throw new Error("person5 " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_PERSON5_B64; });
    return getB64.then(function (b64) {
      if (!b64) throw new Error("person5 payload");
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: "model/gltf-binary" }));
      p5PayloadUrl = url;
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      p5Node = new TransformNode("person5model", scene);
      p5Node.parent = person5Root;
      var scale = 1.86 / 6.238; // Miles joined model height 6.238 -> 1.86m
      res.meshes.forEach(function (m) {
        if (!m.parent) m.parent = p5Node;
        m.isPickable = false; m.receiveShadows = true;
        if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
        if (m.material) {
          m.material.maxSimultaneousLights = 9;
          // Miles photo textures: unlit emissive + nearest, as made
          if (m.material.emissiveColor) m.material.emissiveColor.set(1, 1, 1);
          if (m.material.emissiveTexture) {
            m.material.emissiveTexture.updateSamplingMode(1); // nearest
          } else if (m.material.albedoTexture) {
            m.material.emissiveTexture = m.material.albedoTexture;
            m.material.emissiveTexture.updateSamplingMode(1);
          }
        }
      });
      res.transformNodes.forEach(function (n) {
        if (!n.parent) n.parent = p5Node;
        p5Bones[n.name] = n;
        if (/RightHand/i.test(n.name)) p5Hand = n;
      });
      p5Mesh = res.meshes.filter(function (m) { return m.skeleton; })[0] || res.meshes[0];
      // v5.03: clip-driven (Shoma's Walking + baked pose clips).
      // Bones stay linked to their transform nodes; animation
      // groups drive them. All clips loop at weight 0 except Idle.
      (res.animationGroups || []).forEach(function (g) {
        p5Clips[g.name] = g;
        g.start(true, 1.0);
        g.setWeightForAllAnimatables(g.name === "Idle" ? 1 : 0);
      });
      p5Node.scaling.set(scale, scale, scale);
      p5Node.rotation.y = 0; // Miles model front is +Z like the others
      res.meshes.forEach(function (m) {
        if (m.material && m.material.name)
          p5MaterialsByName[m.material.name] = m.material;
      });
      p5Ready = true;
      refreshReflectionLists();
      loadHouseConstantines();
    }).catch(function (e) { p5Error = String(e && e.message || e); });
  }
  loadPerson5();
  // House Constantines: same newest payload imported three more
  // times (no extra download; materials shared with person5 where
  // names match). Each has every clip; one new clip is primary.
  function loadHouseConstantines() {
    if (!p5PayloadUrl) return;
    houseConstantines.forEach(function (clone) {
      SceneLoader.ImportMeshAsync("", "", p5PayloadUrl, scene, null, ".glb")
        .then(function (res) {
          clone.root = new TransformNode(clone.key, scene);
          clone.root.position.set(OX - clone.x, 0, clone.z - OZ);
          clone.root.rotation.y =
            Math.atan2(-Math.cos(clone.dir), Math.sin(clone.dir));
          clone.node = new TransformNode(clone.key + "Model", scene);
          clone.node.parent = clone.root;
          var scale = 1.86 / 6.238;
          res.meshes.forEach(function (m) {
            if (!m.parent) m.parent = clone.node;
            m.isPickable = false; m.receiveShadows = true;
            if (m.getTotalVertices && m.getTotalVertices() > 0)
              addCaster(m);
            if (m.material && p5MaterialsByName[m.material.name])
              m.material = p5MaterialsByName[m.material.name];
            else if (m.material)
              m.material.maxSimultaneousLights = 9;
          });
          res.transformNodes.forEach(function (n) {
            if (!n.parent) n.parent = clone.node;
          });
          (res.animationGroups || []).forEach(function (g) {
            clone.clips[g.name] = g;
            g.setWeightForAllAnimatables(0);
          });
          var primary = clone.clips[clone.clip];
          if (primary) {
            primary.start(true, 1.0, primary.from, primary.to);
            primary.setWeightForAllAnimatables(1);
            clone.weight = 1;
          }
          clone.node.scaling.set(scale, scale, scale);
          clone.node.rotation.y = 0;
          clone.ready = true;
          refreshReflectionLists();
        }).catch(function (e) {
          clone.error = String(e && e.message || e);
        });
    });
  }
  function updateHouseConstantines(dt, now) {
    // v5.10 (Shoma): nobody loops one clip in one spot forever.
    // Each clone works through a shuffled repertoire with random
    // durations and speeds, rests in Idle/FoldArms, and turns to a
    // new facing while resting.
    // v5.11 (Shoma): no solo drop-kicks. A strike only exists
    // against a nearby opponent (the fight controller owns that);
    // a man alone in a room does not drop-kick the air.
    houseConstantines.forEach(function (clone) {
      if (!clone.ready) return;
      if (!clone._rep) {
        clone._rep = [clone.clip, "Idle", "FoldArms", "Taunt",
          "Guitar", "Charleston", "Dancing", "Idle"]
          .filter(function (n) { return clone.clips[n]; });
        clone._cur = clone.clip; clone._prev = null;
        clone._until = now + (clone.room === "atelier" ? 3500 : 8500 + Math.random() * 9000);
        clone._fade = 1;
        clone._baseRotY = clone.root ? clone.root.rotation.y : 0;
        clone._rotY = clone._baseRotY; clone._rotTarget = clone._rotY;
      }
      var drop = clone.clips.DropKick;
      clone.dropUntil = 0;
      if (clone.goal) {
        var dx = clone.goal.x - clone.x, dz = clone.goal.z - clone.z;
        var turn = angDiff(Math.atan2(dz, dx), clone.dir);
        clone.dir += Math.max(-2.5 * dt, Math.min(2.5 * dt, turn));
        clone.speedGoal = Math.abs(turn) > 0.5 ? 0 : clone.cruise;
        clone.speedCur = clone._doorHold ? 0 : clone.speedCur +
          Math.max(-2 * dt, Math.min(1.4 * dt, clone.speedGoal - clone.speedCur));
        var step = Math.min(Math.hypot(dx, dz), dt * clone.speedCur);
        clone.x += Math.cos(clone.dir) * step;
        clone.z += Math.sin(clone.dir) * step;
        collideWalls(clone);
        clone.mode = "walk";
        clone._rotY = clone._rotTarget = clone._baseRotY = clone.dir - Math.PI / 2;
        clone.clips.Walking.speedRatio = Math.max(0.05, clone.speedCur / P5_WALK_NATURAL);
        if (Math.hypot(dx, dz) < (clone.path.length ? 0.14 : 0.35) && !advanceWaypoint(clone)) {
          clone.goal = null; clone.mode = "idle"; clone._until = now;
          clone.speedCur = clone.speedGoal = 0;
        }
      }
      if (!clone.goal && now >= clone._until) {
        var pool = clone._rep.filter(function (n) {
          return n !== clone._cur;
        });
        clone._prev = clone._cur;
        clone._cur = pool[Math.floor(Math.random() * pool.length)];
        if (clone._prev !== "Walking" && clone.clips.Walking) {
          var dest = !clone._strolled && clone.room === "atelier"
            ? { x: 17, z: 16.5 } : pickDest(clone);
          clone._strolled = true;
          setPath(clone, dest);
          clone._cur = "Walking";
        }
        clone._fade = 0;
        var g = clone.clips[clone._cur];
        if (g) {
          g.stop();
          g.start(true, 0.9 + Math.random() * 0.18,
            clone.goal ? g.from : g.from + Math.random() * (g.to - g.from) * 0.4, g.to);
        }
        var rest = clone._cur === "Idle" || clone._cur === "FoldArms";
        clone._until = now + (rest ? 5000 + Math.random() * 9000
          : 10000 + Math.random() * 20000);
        if (rest)
          clone._rotTarget = clone._baseRotY +
            (Math.random() - 0.5) * 1.5;
      }
      clone._fade = Math.min(1, clone._fade + dt / 0.7);
      var target = 0; // DropKick weight decays to zero, never rises
      clone.dropWeight += Math.max(-dt / 0.16,
        Math.min(dt / 0.16, target - clone.dropWeight));
      var dw = Math.max(0, Math.min(1, clone.dropWeight));
      var doorDw = (clone._doorPlayUntil && now < clone._doorPlayUntil &&
        clone.clips.OpenDoor) ? 0.92 : 0;
      Object.keys(clone.clips).forEach(function (n) {
        var w = 0;
        if (n === "OpenDoor") w = doorDw;
        else if (n === clone._cur) w = clone._fade * (1 - doorDw);
        else if (n === clone._prev) w = (1 - clone._fade) * (1 - doorDw);
        clone.clips[n].setWeightForAllAnimatables(w * (1 - dw));
        if (w > 0 && !clone.clips[n].isPlaying)
          clone.clips[n].start(true, 1.0);
      });
      if (drop) drop.setWeightForAllAnimatables(dw);
      clone.weight = 1 - dw;
      if (clone.root) {
        clone.root.position.set(OX - clone.x, 0, clone.z - OZ);
        if (!clone.goal) clone.dir = clone._rotY + Math.PI / 2;
        clone.root.rotation.x = 0;
        clone._rotY += (clone._rotTarget - clone._rotY) *
          Math.min(1, dt * 0.55);
        clone.root.rotation.y = clone._rotY;
      }
    });
  }
  // v5.03 clip weight partition. Walking is Shoma's Mixamo clip;
  // the rest are baked from the old procedural pose formulas.
  // Weights sum to ~1 so Babylon blending does not dilute poses.
  function setPerson5ClipWeights(now) {
    var p = person5;
    var flipW = 0;
    if (p.flipStart && now - p.flipStart < 950)
      flipW = Math.sin((now - p.flipStart) / 950 * Math.PI);
    p._flipW = flipW;
    // debug limb-swing values (walk phase), kept for getPerson5()
    var sw = Math.sin(p.phase);
    person5._armL = -sw * 0.48 * p.blend;
    person5._armR = sw * 0.48 * p.blend;
    person5._legL = sw * 0.58 * p.blend;
    person5._legR = -sw * 0.58 * p.blend;
    if (!p5Ready || p.mode === "fight") return; // fight controller sets weights
    if (p._debugClip && p5Clips[p._debugClip]) {
      Object.keys(p5Clips).forEach(function (k) {
        if (!p5Clips[k].isPlaying) p5Clips[k].start(true, 1.0);
        p5Clips[k].setWeightForAllAnimatables(k === p._debugClip ? 1 : 0);
      });
      p._clipWeights = {}; p._clipWeights[p._debugClip] = 1;
      return;
    }
    // v5.04 emotes (Mixamo clips Shoma downloaded): scared in the
    // secret room, dancing when bored stiff, slipping on props
    if (p._emote && now < p._emote.until && p5Clips[p._emote.clip]) {
      Object.keys(p5Clips).forEach(function (k) {
        if (!p5Clips[k].isPlaying) p5Clips[k].start(true, 1.0);
        p5Clips[k].setWeightForAllAnimatables(k === p._emote.clip ? 1 : 0);
      });
      p._clipWeights = {}; p._clipWeights[p._emote.clip] = 1;
      return;
    }
    if (p._emote && now >= p._emote.until) p._emote = null;
    // v5.13: Open_Door_RT (Mesh2Motion 113, merged into the
    // person5 payload as "OpenDoor") while opening a door
    var doorW = 0;
    if (p._doorHold || (p._doorClipUntil && now < p._doorClipUntil))
      doorW = p5Clips.OpenDoor ? 0.92 : 0;
    p._doorW = doorW;
    var walkW = p.blend * (1 - doorW);
    // sleepiness at the limit: the walk itself goes drunk/stumbling
    var drunkW = (lifeState.people.person5.sleepy > 82 && p5Clips.DrunkWalk)
      ? walkW : 0;
    walkW -= drunkW;
    var rest = Math.max(0, 1 - walkW - drunkW - doorW);
    // v5.11 root fix (Shoma: "not even holding a book"): sitting
    // at the campfire used the ReadSit pose (arms held forward)
    // whether or not he was reading, and the book only exists
    // during campRead. Reading pose now requires an actual
    // reading phase; plain sitting keeps the pose but the arms
    // are IK'd down onto the knees (applyReadingIK).
    var isReading = p.readPhase === "read" || p.readPhase === "campRead" ||
      p.readPhase === "labRead";
    var readSitW = rest * p.sitBlend;
    var reachW = rest * p.reachBlend * (1 - p.sitBlend);
    var digW = rest * p.digBlend * (1 - p.sitBlend) * (1 - p.reachBlend);
    var idleW = Math.max(0, rest - readSitW - reachW - digW);
    var tiredW = (lifeState.people.person5.sleepy > 75 && p5Clips.Tired)
      ? idleW : 0;
    var W = { Walking: walkW, Idle: idleW - tiredW, Dig: digW,
      ReadSit: readSitW,
      Reach: reachW, Guard: 0, Punch_Left: 0, Punch_Right: 0,
      Kick_Right: 0, HitRecieve: 0, HitRecieve_2: 0,
      PickUp: 0, Slip: 0, Scared: 0, DrunkWalk: drunkW, Dancing: 0,
      Moonwalk: 0, Angry: 0, HeadHit: 0,
      Sleep: 0, Consume: 0, WalkCarry: 0, Tired: tiredW,
      FoldArms: 0, HitKnockback: 0, SitEnter: 0, SitExit: 0, OpenDoor: doorW,
      Taunt: 0, Guitar: 0, Charleston: 0 };
    Object.keys(W).forEach(function (k) {
      var g = p5Clips[k];
      if (!g) return;
      if (!g.isPlaying) g.start(true, 1.0);
      g.setWeightForAllAnimatables(W[k]);
    });
    if (p5Clips.Walking)
      p5Clips.Walking.speedRatio = Math.max(0.05, p.speedCur / P5_WALK_NATURAL);
    if (p5Clips.DrunkWalk)
      p5Clips.DrunkWalk.speedRatio = Math.max(0.05, p.speedCur / 0.8);
    p._clipWeights = W;
  }
  function startTrip5(goal, raw) {
    person5.cruise = 0.74 + Math.random() * 0.32;
    setPath(person5, goal, raw);
  }
  // v5.00 reading behaviour: walk to the study bookshelf, take a
  // book, carry it to the living sofa, sit and read flipping
  // pages, then return it to the shelf. Mixamo has no reading
  // clip, so the pose is hand-keyed on the bone rig.
  var SHELF_FRONT = { x: 5.9, z: 8.0 }; // v5.12: secret bookshelf door, living side
  var SOFA_FRONT = { x: 6.9, z: 9.92 };
  var SOFA_SEAT = { x: 6.9, z: 10.52 };
  function startReading(now) {
    var p = person5;
    p.readPhase = "toShelf"; p.digUntil = 0;
    startTrip5({ x: SHELF_FRONT.x, z: SHELF_FRONT.z });
  }
  function cancelReading() {
    var p = person5;
    p.readPhase = null; p.flipStart = 0;
    bookNode.setEnabled(false);
    resetFlipPages();
  }
  var FLIP_MS = 1500; // grab 0-30%, sweep 30-85%, release 85-100%
  function startFlip(now) {
    var p = person5;
    var cand = flipPages.filter(function (fp) { return fp.side === "right"; })
      .sort(function (a, b) { return a.z - b.z; })[0];
    if (!cand) { resetFlipPages(); cand = flipPages[0]; }
    cand.side = "flipping";
    p._flipPage = cand; p.flipStart = now; p.flips++;
    p._flipTheta = -0.34;
  }
  function updateReading(dt, now) {
    var p = person5;
    if (!p.readPhase) return;
    if (p.mode === "fight") { cancelReading(); return; }
    var arrived = p.mode === "idle" && p.speedCur < 0.05;
    if (p.readPhase === "toShelf" && arrived) {
      p.readPhase = "pick"; p.readUntil = now + 2600;
      p.modeUntil = p.readUntil + 60000;
    } else if (p.readPhase === "pick") {
      p.dir += angDiff(Math.PI, p.dir) * Math.min(1, dt * 3);
      if (now > p.readUntil - 900) bookNode.setEnabled(true);
      if (now >= p.readUntil) {
        p.readPhase = "toRead";
        startTrip5({ x: SOFA_FRONT.x, z: SOFA_FRONT.z });
      }
    } else if (p.readPhase === "toRead" && arrived) {
      p.readPhase = "read";
      p.readUntil = now + 24000 + Math.random() * 16000;
      p.nextFlip = now + 2600; p.flips = 0;
      p.modeUntil = p.readUntil + 60000;
    } else if (p.readPhase === "read") {
      // settle onto the sofa, facing north into the room
      p.x += (SOFA_SEAT.x - p.x) * Math.min(1, dt * 1.6);
      p.z += (SOFA_SEAT.z - p.z) * Math.min(1, dt * 1.6);
      p.dir += angDiff(-Math.PI / 2, p.dir) * Math.min(1, dt * 2.4);
      if (now >= p.nextFlip && now < p.readUntil - 2000) {
        startFlip(now);
        p.nextFlip = now + 4200 + Math.random() * 3200;
      }
      if (now >= p.readUntil) {
        p.readPhase = "stand"; p.readUntil = now + 1400;
      }
    } else if (p.readPhase === "campRead") {
      var campChair = CAMP_CHAIRS[p._campChair == null ? 6 : p._campChair];
      p.x += (campChair.x - p.x) * Math.min(1, dt * 1.8);
      p.z += (campChair.z - p.z) * Math.min(1, dt * 1.8);
      p.dir += angDiff(campChair.dir, p.dir) * Math.min(1, dt * 2.4);
      if (now >= p.nextFlip && now < p.readUntil - 2000) {
        startFlip(now);
        p.nextFlip = now + 4200 + Math.random() * 3200;
      }
      if (now >= p.readUntil) {
        p.readPhase = null; p.flipStart = 0;
        bookNode.setEnabled(false); resetFlipPages();
        p.modeUntil = now + 4000 + Math.random() * 6000;
      }
    } else if (p.readPhase === "labRead") {
      p.x += (LAB_READ.x - p.x) * Math.min(1, dt * 1.8);
      p.z += (LAB_READ.z - p.z) * Math.min(1, dt * 1.8);
      p.dir += angDiff(LAB_READ.dir, p.dir) * Math.min(1, dt * 2.4);
      if (now >= p.nextFlip && now < p.readUntil - 2000) {
        startFlip(now);
        p.nextFlip = now + 4200 + Math.random() * 3200;
      }
      if (now >= p.readUntil) {
        p.readPhase = null; p.flipStart = 0;
        bookNode.setEnabled(false); resetFlipPages();
        p._camp = true; p._campSit = false;
        campSitAt("person5", 6, now, 14000);
      }
    } else if (p.readPhase === "stand") {
      p.x += (SOFA_FRONT.x - p.x) * Math.min(1, dt * 1.8);
      p.z += (SOFA_FRONT.z - p.z) * Math.min(1, dt * 1.8);
      if (now >= p.readUntil) {
        p.readPhase = "return";
        startTrip5({ x: SHELF_FRONT.x, z: SHELF_FRONT.z });
      }
    } else if (p.readPhase === "return" && arrived) {
      p.readPhase = "put"; p.readUntil = now + 2200;
      p.modeUntil = p.readUntil + 60000;
    } else if (p.readPhase === "put") {
      p.dir += angDiff(Math.PI, p.dir) * Math.min(1, dt * 3);
      if (now > p.readUntil - 800) bookNode.setEnabled(false);
      if (now >= p.readUntil) {
        p.readPhase = null;
        p.modeUntil = now + 3000 + Math.random() * 6000;
      }
    }
  }
  // Book pose follows the body: closed and low while carried,
  // open over the lap while sitting (drops with sitBlend, which
  // the old fixed chest-height book never did).
  function updateHeldBook(dt, now) {
    var p = person5;
    var openWant = (p.readPhase === "read" || p.readPhase === "campRead" ||
      p.readPhase === "labRead") ? 1 : 0;
    // invariant: a reading phase ALWAYS has the book in hand
    if ((p.readPhase === "read" || p.readPhase === "campRead" ||
         p.readPhase === "labRead" || p.readPhase === "toRead" ||
         p.readPhase === "stand" || p.readPhase === "return") &&
        !bookNode.isEnabled()) bookNode.setEnabled(true);
    bookOpenBlend += Math.max(-dt / 0.55,
      Math.min(dt / 0.55, openWant - bookOpenBlend));
    var holdWant = (p.readPhase === "pick" || p.readPhase === "put" ||
      p.readPhase === "toRead" || p.readPhase === "read" ||
      p.readPhase === "campRead" || p.readPhase === "labRead" ||
      p.readPhase === "stand" || p.readPhase === "return") ? 1 : 0;
    holdBlend += Math.max(-dt / 0.45, Math.min(dt / 0.45, holdWant - holdBlend));
    var ob = bookOpenBlend;
    bookNode.position.set(0,
      1.02 - 0.20 * p.sitBlend - 0.02 * ob,
      0.33 + 0.05 * p.sitBlend);
    bookNode.rotation.x = 0.15 + 0.42 * ob; // top away, pages up to face
    bookHalves.forEach(function (h) {
      h.pivot.rotation.y = -h.sign * (1.52 - 1.18 * ob);
      h.pivot.position.z = h.sign * 0.007 * (1 - ob);
    });
    // page flip sweep (hand follows the corner in applyReadingIK)
    if (p.flipStart && p._flipPage) {
      var t = (now - p.flipStart) / FLIP_MS;
      if (t >= 1) {
        var fp = p._flipPage;
        fp.side = "left"; fp.z = 0.011; // landed: top of left stack
        fp.pivot.rotation.y = Math.PI - 0.34;
        fp.mesh.position.z = fp.z;
        flipPages.forEach(function (o) {
          if (o !== fp && o.side === "left") {
            // covered bottom page becomes the next right page
            o.side = "right"; o.z = -0.008;
            o.pivot.rotation.y = -0.34;
            o.mesh.position.z = o.z;
          }
        });
        p.flipStart = 0; p._flipPage = null; p._flipTheta = -0.34;
      } else {
        var s2 = Math.max(0, Math.min(1, (t - 0.3) / 0.55));
        var e = s2 * s2 * (3 - 2 * s2);
        p._flipTheta = -0.34 + e * (Math.PI - 0.68);
        p._flipPage.pivot.rotation.y = p._flipTheta;
      }
    }
    flipPages.forEach(function (fp) {
      fp.mesh.setEnabled(ob > 0.55);
    });
  }
  function quatFromTo(cur, des) {
    var axis = Vector3.Cross(cur, des);
    var sin = axis.length(), cos = Vector3.Dot(cur, des);
    if (sin < 1e-6) {
      if (cos > 0) return null;
      axis = Vector3.Cross(cur, new Vector3(0, 1, 0));
      if (axis.length() < 1e-6) axis = new Vector3(1, 0, 0);
      axis.normalize();
      return Quaternion.RotationAxis(axis, Math.PI);
    }
    axis.scaleInPlace(1 / sin);
    return Quaternion.RotationAxis(axis,
      Math.acos(Math.max(-1, Math.min(1, cos))));
  }
  function aimBone(node, child, targetPos, weight) {
    if (!node || !child || weight <= 0.001) return;
    node.computeWorldMatrix(true); child.computeWorldMatrix(true);
    var S = node.getAbsolutePosition(), C = child.getAbsolutePosition();
    var cur = C.subtract(S); if (cur.length() < 1e-6) return; cur.normalize();
    var des = targetPos.subtract(S); if (des.length() < 1e-6) return; des.normalize();
    var axis = Vector3.Cross(cur, des);
    var sin = axis.length(), cos = Vector3.Dot(cur, des);
    if (sin < 1e-6) return;
    axis.scaleInPlace(1 / sin);
    var angle = Math.acos(Math.max(-1, Math.min(1, cos)));
    // node.rotate in WORLD space handles the mirrored parent
    // chain (negative determinant from the glTF import), which
    // raw quaternion composition got backwards (arms raised)
    node.rotate(axis, angle * Math.min(1, weight), Space.WORLD);
    node.computeWorldMatrix(true);
  }
  function solveArm(side, target, weight) {
    var up = p5Bones["mixamorig:" + side + "Arm"];
    var fo = p5Bones["mixamorig:" + side + "ForeArm"];
    var ha = p5Bones["mixamorig:" + side + "Hand"];
    if (!up || !fo || !ha || weight <= 0.001) return null;
    up.computeWorldMatrix(true); fo.computeWorldMatrix(true);
    ha.computeWorldMatrix(true);
    var S = up.getAbsolutePosition().clone();
    var E = fo.getAbsolutePosition().clone();
    var H = ha.getAbsolutePosition().clone();
    var L1 = Vector3.Distance(S, E), L2 = Vector3.Distance(E, H);
    var toT = target.subtract(S);
    var d = Math.min(toT.length(), L1 + L2 - 0.015);
    if (toT.length() < 1e-6) return null;
    var dir = toT.clone().normalize();
    var T = S.add(dir.scale(d));
    var a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    var h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    // elbow pole: down, outward, slightly back
    var fwd = Vector3.TransformNormal(new Vector3(0, 0, 1),
      person5Root.getWorldMatrix()).normalize();
    var sideV = Vector3.TransformNormal(
      new Vector3(side === "Left" ? -1 : 1, 0, 0),
      person5Root.getWorldMatrix()).normalize();
    var pole = new Vector3(0, -1, 0).add(sideV.scale(0.55))
      .subtract(fwd.scale(0.35));
    pole = pole.subtract(dir.scale(Vector3.Dot(pole, dir)));
    if (pole.length() < 1e-6) pole = new Vector3(0, -1, 0);
    pole.normalize();
    var elbowT = S.add(dir.scale(a)).add(pole.scale(h));
    if (side === "Right") person5._ikDbg = {
      S: [S.x, S.y, S.z].map(function (v) { return +v.toFixed(2); }),
      E: [E.x, E.y, E.z].map(function (v) { return +v.toFixed(2); }),
      H: [H.x, H.y, H.z].map(function (v) { return +v.toFixed(2); }),
      T: [T.x, T.y, T.z].map(function (v) { return +v.toFixed(2); }),
      elbowT: [elbowT.x, elbowT.y, elbowT.z].map(function (v) { return +v.toFixed(2); }),
      L1: +L1.toFixed(3), L2: +L2.toFixed(3), d: +d.toFixed(3) };
    aimBone(up, fo, elbowT, weight);
    aimBone(fo, ha, T, weight);
    ha.computeWorldMatrix(true);
    return Vector3.Distance(ha.getAbsolutePosition(), target);
  }
  // Hands actually hold the book: two-bone IK onto the book's
  // bottom corners; during a flip the right hand grabs the page
  // top corner, carries it over the spine and returns.
  function applyReadingIK() {
    var p = person5;
    if (!p5Ready || p.mode === "fight") return;
    if (holdBlend <= 0.001) {
      // sitting with no book: hands rest on the knees, never
      // held out in front holding nothing
      if (p._campSit && p.sitBlend > 0.4 && !p.readPhase) {
        person5Root.computeWorldMatrix(true);
        var rm = person5Root.getWorldMatrix();
        var kneeL = Vector3.TransformCoordinates(
          new Vector3(-0.17, 0.60, 0.40), rm);
        var kneeR = Vector3.TransformCoordinates(
          new Vector3(0.17, 0.60, 0.40), rm);
        var kw = Math.min(1, p.sitBlend);
        p._handDistL = solveArm("Left", kneeL, kw);
        p._handDistR = solveArm("Right", kneeR, kw);
      }
      return;
    }
    bookNode.computeWorldMatrix(true);
    person5Root.computeWorldMatrix(true);
    var bm = bookNode.getWorldMatrix();
    var ob = bookOpenBlend;
    var cx = 0.055 + 0.10 * ob; // corner x: closed narrow, open wide
    // book local +X is the reader's right side (measured:
    // right shoulder world x < centre, book +X maps there)
    var cornerL = Vector3.TransformCoordinates(
      new Vector3(-cx, -0.105, -0.012), bm);
    var cornerR = Vector3.TransformCoordinates(
      new Vector3(cx, -0.105, -0.012), bm);
    var reach = p.readPhase === "pick" || p.readPhase === "put";
    var targetR = cornerR, targetL = cornerL, wL = holdBlend, wR = holdBlend;
    if (reach) {
      wL = 0;
      if (!bookNode.isEnabled())
        targetR = Vector3.TransformCoordinates(
          new Vector3(0.16, 1.34, 0.42), person5Root.getWorldMatrix());
    }
    if (p.flipStart && p._flipPage) {
      var t = (performance.now() - p.flipStart) / FLIP_MS;
      var th = p._flipTheta != null ? p._flipTheta : -0.34;
      var lx = 0.16, lz = p._flipPage.z;
      var pageCorner = Vector3.TransformCoordinates(new Vector3(
        lx * Math.cos(th) + lz * Math.sin(th), 0.115,
        -lx * Math.sin(th) + lz * Math.cos(th)), bm);
      var grab = t < 0.3 ? (t / 0.3) : 1;
      grab = grab * grab * (3 - 2 * grab);
      var back = t > 0.85 ? Math.min(1, (t - 0.85) / 0.15) : 0;
      back = back * back * (3 - 2 * back);
      // right hand turns the right page over the spine
      targetR = cornerR.scale(1 - grab).add(pageCorner.scale(grab));
      targetR = targetR.scale(1 - back).add(cornerR.scale(back));
    }
    p._handDistL = solveArm("Left", targetL, wL);
    p._handDistR = solveArm("Right", targetR, wR);
  }
  function updatePerson5(dt, now) {
    var p = person5;
    if (p.readPhase && !p._camp && p.mode !== "fight" &&
        lifeState.people.person5.bladder > 95 && !lifeBathReserved("person5")) {
      cancelReading();
      lifeStartActivity("person5", "toilet", now);
    }
    if (!p._act) updateReading(dt, now);
    if (p.mode === "idle") {
      p.speedGoal = 0;
      if (!p.readPhase && !p._act && now >= p.modeUntil)
        lifeDecideNext("person5", now);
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
      steerAvoid(p, want, dt);
      var stopDist = p.speedCur * p.speedCur / (2 * 0.75) + 0.12;
      p.speedGoal = distGoal < stopDist
        ? Math.max(p.path.length ? 0.38 : 0, p.cruise * distGoal / stopDist)
        : p.cruise;
      p.speedGoal *= (p._avoidSlow == null ? 1 : p._avoidSlow) * (p._doorHold ? 0 : 1); // v5.13 door hold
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
      // Match the other walkers: the capsule solver knows which chair
      // we are standing up from. A second circle push-out snaps us away.
    }
    if (!p._campSit && !p._act && (p._rootY || 0) < 0)
      p._rootY = Math.min(0, p._rootY + dt * 1.4); // stand back up
    person5PlanToWorld();
    if (p.mode !== "fight") {
      p.guardW = Math.max(0, p.guardW - dt * 1.5);
      p.poseW = Math.max(0, p.poseW - dt * 2);
    }
    var wantBlend = p.speedCur > 0.04 ? 1 : 0;
    p.blend += Math.max(-dt / 0.45, Math.min(dt / 0.45, wantBlend - p.blend));
    var wantDig = (p.mode === "idle" && now < p.digUntil && !p.readPhase) ? 1 : 0;
    p.digBlend += Math.max(-dt / 0.6, Math.min(dt / 0.6, wantDig - p.digBlend));
    // v5.03 fix: read/sit/reach blends were only updated in
    // updatePerson4 (wrong person), so person5 reading pose never
    // actually blended in. Update them here from readPhase.
    var wantRead = (p.readPhase === "read" || p.readPhase === "toRead" ||
      p.readPhase === "return" || p.readPhase === "campRead" ||
      p.readPhase === "labRead") ? 1 : 0;
    p.readBlend += Math.max(-dt / 0.7, Math.min(dt / 0.7, wantRead - p.readBlend));
    var wantSit = (p.readPhase === "read" || p.readPhase === "campRead" ||
      p.readPhase === "labRead" || p._campSit) ? 1 : 0;
    p.sitBlend += Math.max(-dt / 0.8, Math.min(dt / 0.8, wantSit - p.sitBlend));
    var wantReach = (p.readPhase === "pick" || p.readPhase === "put") ? 1 : 0;
    p.reachBlend += Math.max(-dt / 0.5, Math.min(dt / 0.5, wantReach - p.reachBlend));
    if (p5Node) {
      p.phase += dt * (2.2 + p.speedCur * 4.6) * p.blend;
      // Walking clip carries its own hip bob; only the sofa drop
      // is applied to the node.
      p5Node.position.y = -p.sitBlend * 0.38;
      // fight controller owns node pitch (stagger/launch/down);
      // resetting it here erased the pitch on hold frames
      if (p.mode !== "fight" && !p._act) {
        p5Node.rotation.x = 0; p5Node.rotation.z = 0;
      }
      setPerson5ClipWeights(now);
    }
    updateHeldBook(dt, now);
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
    { key: "constantine2", p: person3, root: person3Root, sync: person3PlanToWorld,
      node: function () { return c2Node; },
      hand: function () { return c2Hand; },
      ready: function () { return c2Ready; },
      clips: function () { return c2Fight; },
      idle: function () { return c2IdleClip; },
      walk: function () { return c2Walk; }, walkNatural: WALK_NATURAL,
      baseOff: function () { if (c2Anim) c2Anim.setWeightForAllAnimatables(0); },
      trip: function (goal) { startTrip3(goal); } },
    { key: "human4", p: person4, root: person4Root, sync: person4PlanToWorld,
      node: function () { return hNode; },
      hand: function () { return hHand; },
      ready: function () { return hReady; },
      clips: function () { return hFight; },
      idle: function () { return hIdle; },
      walk: function () { return hWalk; }, walkNatural: H_WALK_NATURAL,
      baseOff: function () { if (hShovel) hShovel.setWeightForAllAnimatables(0); },
      trip: function (goal) { startTrip4(goal); } },
    { key: "person5", p: person5, root: person5Root, sync: person5PlanToWorld,
      node: function () { return p5Node; },
      hand: function () { return p5Hand; },
      ready: function () { return p5Ready; },
      clips: function () { return { Punch_Left: p5Clips.Punch_Left,
        Punch_Right: p5Clips.Punch_Right, Kick_Right: p5Clips.Kick_Right,
        HitRecieve: p5Clips.HitRecieve, HitRecieve_2: p5Clips.HitRecieve_2,
        Guard: p5Clips.Guard, DropKick: p5Clips.DropKick,
        Throw: p5Clips.Throw, PickUp: p5Clips.PickUp,
        Angry: p5Clips.Angry, HeadHit: p5Clips.HeadHit,
        HitKnockback: p5Clips.HitKnockback }; },
      idle: function () { return p5Clips.Idle || null; },
      walk: function () { return p5Clips.Walking || null; },
      walkNatural: P5_WALK_NATURAL,
      baseOff: function () {
        ["Dig", "ReadSit", "Reach"].forEach(function (k) {
          if (p5Clips[k]) p5Clips[k].setWeightForAllAnimatables(0);
        });
      },
      trip: function (goal) { startTrip5(goal); } }
  ];
  var fight = { phase: "none", t: 0, dur: 0, cooldownUntil: performance.now() + 90000,
    seekAt: performance.now() + 20000, seekIdx: 0, a: null, b: null,
    midX: 0, midZ: 0, axis: 0, cirDir: 1, strikeT: 9, nextStrike: 0,
    attacker: 0, clip: null, hitClip: null, hitDone: true, hitT: 9,
    strikes: 0, bob: 0, pw: 0, hitPower: 0, staggerDur: 0.5 };
  function fighterDist(fa, fb) {
    return Math.hypot(fa.p.x - fb.p.x, fa.p.z - fb.p.z);
  }
  function fightDist() {
    return fight.a && fight.b ? fighterDist(fight.a, fight.b)
      : Math.hypot(person3.x - person4.x, person3.z - person4.z);
  }
  /* v5.11 (Shoma): a strike only exists against a nearby opponent
     it can actually reach, facing him, with nothing between them.
     No swinging at empty air, no hit reaction from across the room. */
  function strikeReach(clip) {
    return clip === "Throw" ? 4.5
      : clip === "DropKick" ? 1.55
      : clip === "Kick_Right" ? 1.4 : 1.25;
  }
  function canStrike(atk, def, clip, slack) {
    if (!atk || !def || fighterBusy(atk) || fighterBusy(def)) return false;
    var d = fighterDist(atk, def);
    if (d > strikeReach(clip) + (slack || 0) || d < 0.35) return false;
    var want = Math.atan2(def.p.z - atk.p.z, def.p.x - atk.p.x);
    if (Math.abs(angDiff(want, atk.p.dir)) > 0.55) return false;
    return losClear(atk.p, def.p);
  }
  function boutSpotClear(x, z) {
    if (!roomAt(x, z)) return false;
    var blocked = false;
    allColliders().forEach(function (c) {
      if (blocked) return;
      var info = segmentColliderPen(x, z, x, z, 0.14, 1.7, 0.30, c,
        _penTmp);
      if (info.pen > 0.001) blocked = true;
    });
    return !blocked;
  }
  function boutSpotsClear(midX, midZ, axis) {
    var ax = Math.cos(axis), az = Math.sin(axis);
    var sa = { x: midX + ax * 0.49, z: midZ + az * 0.49 };
    var sb = { x: midX - ax * 0.49, z: midZ - az * 0.49 };
    return boutSpotClear(sa.x, sa.z) && boutSpotClear(sb.x, sb.z) &&
      losClear(sa, sb);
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
  function fighterClipName(f, name) {
    if (name && !f.clips()[name] && name === "DropKick") return "Kick_Right";
    if (name && !f.clips()[name] && name === "Throw") return "Punch_Right";
    return name;
  }
  function fighterClipWeight(f, name, w) {
    name = fighterClipName(f, name);
    if (f.key === "person5") {
      person5.poseName = name; person5.poseW = w;
      person5.guardW = Math.min(1, person5.guardW + 0.08);
    }
    var clips = f.clips();
    if (!f._clipKeys) f._clipKeys = Object.keys(clips);
    f._clipKeys.forEach(function (k) {
      if (clips[k]) clips[k].setWeightForAllAnimatables(k === name ? w : 0);
    });
    var idle = f.idle();
    if (f.key === "person5" && p5Clips.Guard) {
      // between strikes he holds the guard pose, not idle
      var gw = Math.min(1, person5.guardW);
      p5Clips.Guard.setWeightForAllAnimatables((1 - w) * gw);
      if (idle) idle.setWeightForAllAnimatables((1 - w) * (1 - gw));
    } else if (idle) idle.setWeightForAllAnimatables(1 - w);
    var walk = f.walk();
    if (walk) walk.setWeightForAllAnimatables(0);
    f.baseOff();
  }
  function fighterRestart(f, name) {
    var g = f.clips()[fighterClipName(f, name)];
    // stop+start: play() on an already-looping group is a no-op
    // (the v4.75 frozen-walk lesson), so restart properly
    if (g) { g.stop(); g.start(true, 1.0, g.from, g.to); }
    return g;
  }
  /* Hit reaction physics (v5.03, Shoma): a landed strike gives the
     defender real knockback velocity (friction + wall/furniture
     collision), scaled by strike power and accumulated damage.
     DropKick (or hp running out) launches the defender: ballistic
     arc under gravity, backward pitch, bounce, lying down, then
     getting up and resuming. No ragdoll. */
  function collideKnock(p, airY) {
    // body capsule against wall / furniture boxes; height is in the
    // capsule span, so sailing over low furniture still works and
    // landing inside it is pushed out, never embedded
    resolveBodyColliders(p);
  }
  function integrateKnock(f, dt) {
    var p = f.p;
    if (p._air) {
      var a = p._air;
      // sub-step: at most ~2.5cm per step, no tunnelling
      var aSteps = Math.max(1, Math.min(24,
        Math.ceil(Math.hypot(a.vx, a.vz) * dt / 0.025)));
      var adt = dt / aSteps;
      for (var ai = 0; ai < aSteps; ai++) {
        a.vy -= 9.8 * adt;
        a.y += a.vy * adt;
        var ox = p.x, oz = p.z;
        p.x += a.vx * adt; p.z += a.vz * adt;
        collideKnock(p, a.y);
        if (Math.abs(p.x - ox) < Math.abs(a.vx * adt) * 0.4) a.vx *= -0.25;
        if (Math.abs(p.z - oz) < Math.abs(a.vz * adt) * 0.4) a.vz *= -0.25;
        if (a.y <= 0) break;
      }
      p._pitch = Math.min(1.25, p._pitch + dt * 2.4);
      if (a.y <= 0) {
        a.y = 0;
        if (a.vy < -2.3 && !a.bounced) {
          a.bounced = true; a.vy = -a.vy * 0.28;
          sePlay("hitHeavy", p.x, p.z, 0.55, 120);
          a.vx *= 0.55; a.vz *= 0.55;
        } else {
          p._air = null; p._down = 0.9; p._kb = null;
        }
      }
    } else if (p._down > 0) {
      p._down -= dt;
      p._pitch += (1.38 - p._pitch) * Math.min(1, dt * 10);
      if (p._down <= 0) p._getup = 0.55;
    } else if (p._getup > 0) {
      p._getup -= dt;
      p._pitch += (0 - p._pitch) * Math.min(1, dt * 7);
      if (p._getup <= 0) {
        p._pitch = 0;
        p._hp = Math.max(p._hp || 0, 65);
        if (fight.a && fight.b) {
          fight.midX = (fight.a.p.x + fight.b.p.x) / 2;
          fight.midZ = (fight.a.p.z + fight.b.p.z) / 2;
          fight.axis = Math.atan2(fight.a.p.z - fight.b.p.z,
                                  fight.a.p.x - fight.b.p.x);
        }
        fight.nextStrike = Math.max(fight.nextStrike, fight.t + 0.6);
      }
    } else if (p._kb) {
      var k = p._kb;
      var kSteps = Math.max(1, Math.min(24,
        Math.ceil(Math.hypot(k.vx, k.vz) * dt / 0.025)));
      var kdt = dt / kSteps;
      for (var ki = 0; ki < kSteps; ki++) {
        var kx = p.x, kz = p.z;
        p.x += k.vx * kdt; p.z += k.vz * kdt;
        collideKnock(p, 0);
        if (Math.abs(p.x - kx) < Math.abs(k.vx * kdt) * 0.4) k.vx *= -0.2;
        if (Math.abs(p.z - kz) < Math.abs(k.vz * kdt) * 0.4) k.vz *= -0.2;
      }
      var fr = Math.exp(-5.5 * dt);
      k.vx *= fr; k.vz *= fr;
      if (Math.hypot(k.vx, k.vz) < 0.06) p._kb = null;
    }
  }
  function fighterBusy(f) { // airborne / down / getting up: no spot steering
    return !!(f.p._air || f.p._down > 0 || f.p._getup > 0);
  }
  function startFight(now, fa, fb, force) {
    // only when the opponent is actually near (debug may force)
    if (!force && fighterDist(fa, fb) > 2.6) return false;
    if (!losClear(fa.p, fb.p)) return false;
    var midX = (fa.p.x + fb.p.x) / 2, midZ = (fa.p.z + fb.p.z) / 2;
    var axis = Math.atan2(fa.p.z - fb.p.z, fa.p.x - fb.p.x);
    if (fa.p._camp || fb.p._camp) {
      var cdx = midX - CAMP.cx, cdz = midZ - CAMP.cz;
      var cfd = Math.hypot(cdx, cdz);
      if (cfd < 1.75) {
        if (cfd < 0.05) { cdx = Math.cos(axis + Math.PI / 2);
          cdz = Math.sin(axis + Math.PI / 2); cfd = 1; }
        midX = CAMP.cx + cdx / cfd * 1.75;
        midZ = CAMP.cz + cdz / cfd * 1.75;
      }
    }
    // both fighting spots must be standable ground; try other
    // axes around the same midpoint before giving up entirely
    var axisOk = false;
    for (var ai2 = 0; ai2 < 12; ai2++) {
      var candAxis = axis + ai2 * Math.PI / 6;
      if (boutSpotsClear(midX, midZ, candAxis)) {
        axis = candAxis; axisOk = true; break;
      }
    }
    if (!axisOk) return false;
    fight.a = fa; fight.b = fb;
    fight.phase = "approach"; fight.t = 0; fight.strikes = 0;
    fight.clip = null; fight.hitClip = null;
    fight.midX = midX; fight.midZ = midZ; fight.axis = axis;
    fight.cirDir = Math.random() < 0.5 ? -1 : 1;
    fight._tauntApproach = Math.random() < 0.5;
    [fa, fb].forEach(function (f) {
      f.p.mode = "fight"; f.p.goal = null; f.p.speedGoal = 0;
      f.p._campSit = false; f.p._campPending = null; f.p._rootY = 0;
      if (f.key === "person5") person5.sitBlend = 0;
      f.p._hp = 100; f.p._kb = null; f.p._air = null;
      f.p._down = 0; f.p._getup = 0; f.p._pitch = 0;
      f.p._lungeX = 0; f.p._lungeZ = 0; f.p._visualY = 0;
      f.root.rotation.x = 0;
    });
    return true;
  }
  function abortFight(now) {
    // spots unreachable / opponent gone: stop calmly where they
    // stand instead of brawling with the air or charging off
    var fa = fight.a, fb = fight.b;
    fight.phase = "none"; fight.a = null; fight.b = null;
    fight.clip = null; fight.hitClip = null;
    fight.cooldownUntil = now + 30000 + Math.random() * 20000;
    person5.poseName = null; person5.poseW = 0; person5.guardW = 0;
    [fa, fb].forEach(function (f) {
      if (!f) return;
      var clips = f.clips();
      Object.keys(clips).forEach(function (k) {
        clips[k].setWeightForAllAnimatables(0);
      });
      f.root.position.y = 0; f.root.rotation.x = 0;
      if (f.node && f.node()) f.node().rotation.x = 0;
      f.p.mode = "idle"; f.p.goal = null; f.p.speedGoal = 0;
      f.p.speedCur = 0; f.p.modeUntil = now + 6000;
      f.p._kb = null; f.p._air = null; f.p._down = 0;
      f.p._getup = 0; f.p._pitch = 0; f.p._rootY = 0;
      f.p._lungeX = 0; f.p._lungeZ = 0; f.p._visualY = 0;
    });
    physLog("fight-abort", "");
  }
  function endFight(now) {
    var fa = fight.a, fb = fight.b;
    fight.phase = "none"; fight.a = null; fight.b = null;
    fight.cooldownUntil = now + 60000 + Math.random() * 30000;
    fight.seekAt = now + 30000;
    person5.poseName = null; person5.poseW = 0; person5.guardW = 0;
    [fa, fb].forEach(function (f) {
      if (!f) return;
      var clips = f.clips();
      Object.keys(clips).forEach(function (k) {
        clips[k].setWeightForAllAnimatables(0);
      });
      var idle = f.idle();
      if (idle && f.key !== "quaternius") idle.setWeightForAllAnimatables(0);
      f.root.position.y = 0; f.root.rotation.x = 0;
      if (f.node && f.node()) f.node().rotation.x = 0;
      f.p._kb = null; f.p._air = null; f.p._down = 0;
      f.p._getup = 0; f.p._pitch = 0;
      f.p._lungeX = 0; f.p._lungeZ = 0; f.p._visualY = 0;
    });
    // victory taunt: person5, if he came out ahead, taunts instead
    // of walking off (Taunt_Gesture, Shoma 2026-12-13)
    var p5f = fa.key === "person5" ? fa : fb.key === "person5" ? fb : null;
    var opp = p5f === fa ? fb : fa;
    if (p5f && p5Clips.Taunt && (p5f.p._hp || 0) >= (opp.p._hp || 0)) {
      person5._emote = { clip: "Taunt", until: now + 2200 };
      person5.mode = "idle"; person5.goal = null; person5.speedGoal = 0;
      person5.modeUntil = now + 3200;
      var tg = p5Clips.Taunt; tg.stop(); tg.start(true, 1.0, tg.from, tg.to);
    }
    // break off in opposite directions
    var away = Math.atan2(fa.p.z - fb.p.z, fa.p.x - fb.p.x);
    function breakGoal(f, sign) {
      var gx = f.p.x + Math.cos(away) * 4 * sign;
      var gz = f.p.z + Math.sin(away) * 4 * sign;
      if (f.p._camp) return { x: Math.max(23, Math.min(33, gx)),
        z: Math.max(3, Math.min(15, gz)) };
      return { x: Math.max(2.6, Math.min(21.4, gx)),
        z: Math.max(2.6, Math.min(14.4, gz)) };
    }
    if (!(p5f === fa && person5._emote)) fa.trip(breakGoal(fa, 1));
    if (!(p5f === fb && person5._emote)) fb.trip(breakGoal(fb, -1));
  }
  function updateFight(dt, now) {
    if (fight._hold) return; // verification freeze-frame
    if (fight.phase === "none") {
      var pairs = [[0, 1], [0, 2], [1, 2]]; // v5.00: three people left
      var best = null, bestD = 2.6; // v5.11: opponent must be near
      pairs.forEach(function (pr) {
        var fa = FIGHTERS[pr[0]], fb = FIGHTERS[pr[1]];
        if (!fa.ready() || !fb.ready()) return;
        if (fa.p.mode === "fight" || fb.p.mode === "fight") return;
        if (fa.p._act || fb.p._act) return; // eating/sleeping/toilet: no brawl
        if (fa.p._campSit || fb.p._campSit) return; // seated: no brawl
        if (fa.p.readPhase || fb.p.readPhase) return;
        var na = lifeState.people[fa.key === "constantine2" ? "person3"
          : fa.key === "human4" ? "person4" : "person5"];
        var nb = lifeState.people[fb.key === "constantine2" ? "person3"
          : fb.key === "human4" ? "person4" : "person5"];
        if (na.bladder > 90 || nb.bladder > 90 ||
            na.sleepy > 92 || nb.sleepy > 92) return; // desperate: no fight
        if (person5.readPhase && (fa.key === "person5" || fb.key === "person5")) return; // do not brawl with the reader
        var d = fighterDist(fa, fb);
        if (d < bestD && losClear(fa.p, fb.p)) { bestD = d; best = [fa, fb]; } // no fighting through walls
      });
      // hungry / sleepy people get irritable: fights start sooner
      var irrit = 0;
      if (best) {
        [best[0], best[1]].forEach(function (f) {
          var nn = lifeState.people[f.key === "constantine2" ? "person3"
            : f.key === "human4" ? "person4" : "person5"];
          irrit = Math.max(irrit, nn.hunger, nn.sleepy);
        });
      }
      var cdOk = now >= fight.cooldownUntil ||
        (irrit > 70 && now >= fight.cooldownUntil - 9000);
      if (best && cdOk) startFight(now, best[0], best[1]);
      // v5.11: nobody is sent hunting for a fight any more; a
      // brawl only starts when two people actually come near
      return;
    }
    var A = fight.a, B = fight.b;
    fight.t += dt; fight.strikeT += dt; fight.hitT += dt;
    if (fight.phase === "brawl") {
      var candAxis2 = fight.axis + fight.cirDir * 0.22 * dt;
      if (boutSpotsClear(fight.midX, fight.midZ, candAxis2))
        fight.axis = candAxis2;
    }
    var ax = Math.cos(fight.axis), az = Math.sin(fight.axis);
    var spotA = { x: fight.midX + ax * 0.49, z: fight.midZ + az * 0.49 };
    var spotB = { x: fight.midX - ax * 0.49, z: fight.midZ - az * 0.49 };
    if (!fighterBusy(A)) faceToward(A.p, B.p.x, B.p.z, dt, 3.2);
    if (!fighterBusy(B)) faceToward(B.p, A.p.x, A.p.z, dt, 3.2);
    var lungeA = 0, lungeB = 0;
    if (fight.phase === "approach") {
      var ra = moveToward(A.p, spotA.x, spotA.z, dt, 0.9);
      var rb = moveToward(B.p, spotB.x, spotB.z, dt, 0.9);
      resolveBodyColliders(A.p); resolveBodyColliders(B.p);
      ra = Math.hypot(spotA.x - A.p.x, spotA.z - A.p.z);
      rb = Math.hypot(spotB.x - B.p.x, spotB.z - B.p.z);
      [[A, ra], [B, rb]].forEach(function (pair) {
        var f = pair[0];
        f.p.speedCur = pair[1] > 0.05 ? 0.9 : 0;
        if (f.key === "person5") person5.guardW = Math.max(0, person5.guardW - dt);
        f.p.blend = Math.min(1, f.p.blend + dt / 0.3);
        var walk = (fight.phase === "return" && f.key === "person5" &&
          p5Clips.WalkCarry) ? p5Clips.WalkCarry : f.walk();
        var idle = f.idle();
        if (walk) {
          walk.setWeightForAllAnimatables(f.p.blend);
          walk.speedRatio = Math.max(0.05, f.p.speedCur / f.walkNatural);
        }
        if (idle) idle.setWeightForAllAnimatables(1 - f.p.blend);
        var clips = f.clips();
        Object.keys(clips).forEach(function (k) {
          clips[k].setWeightForAllAnimatables(0);
        });
        // person5 squares up: Angry Gesture or Taunt (Shoma clips)
        if (f.key === "person5" && pair[1] <= 0.05) {
          var provoke = (fight._tauntApproach && p5Clips.Taunt)
            ? p5Clips.Taunt : p5Clips.Angry;
          if (provoke) {
            if (!provoke.isPlaying) provoke.start(true, 1.0);
            provoke.setWeightForAllAnimatables(0.9);
            if (idle) idle.setWeightForAllAnimatables(0.1);
          }
        }
        f.baseOff();
      });
      if (ra < 0.12 && rb < 0.12 &&
          fighterDist(A, B) > 0.65 && fighterDist(A, B) < 1.3) {
        fight.phase = "brawl"; fight.t = 0;
        fight.dur = fight.strikes > 0 ? 4 : 7 + Math.random() * 4;
        fight.nextStrike = 0.35; fight.attacker = Math.random() < 0.5 ? 0 : 1;
        A.p.speedCur = 0; B.p.speedCur = 0;
      } else if (fight.t > 6) {
        // never reached each other: no brawl with empty air
        abortFight(now); return;
      }
    } else if (fight.phase === "fetch" || fight.phase === "pickup" ||
               fight.phase === "return") {
      var fatk = fight.fetchIdx === 0 ? A : B;
      var fdef = fight.fetchIdx === 0 ? B : A;
      var citF = cushionItem();
      fight.fetchT += dt;
      integrateKnock(A, dt); integrateKnock(B, dt);
      // defender waits, guarding
      fighterClipWeight(fdef, null, 0);
      var fspot = fight.fetchIdx === 0 ? spotA : spotB;
      function fetchWalk(f, tx, tz, speed) {
        faceToward(f.p, tx, tz, dt, 3.4);
        var r = moveToward(f.p, tx, tz, dt, speed);
        collideKnock(f.p, 0); // around furniture, not through it
        f.p.speedCur = r > 0.05 ? speed : 0;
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
        return Math.hypot(tx - f.p.x, tz - f.p.z);
      }
      if (fight.phase === "fetch") {
        // stand point: 0.54m from the cushion on the clearest side,
        // so the bend reaches it without the body entering furniture
        if (citF && (!fight.fetchStand || fight.fetchT < 0.1)) {
          var bestStand = null, bestScore = 1e9;
          for (var sa = 0; sa < 8; sa++) {
            var sang = sa * Math.PI / 4;
            var cand = { x: citF.x + Math.cos(sang) * 0.54,
                         z: citF.z + Math.sin(sang) * 0.54 };
            if (!roomAt(cand.x, cand.z)) continue;
            var score = Math.hypot(cand.x - fatk.p.x, cand.z - fatk.p.z);
            var probe = { name: "body", ax: cand.x - 0.16, az: cand.z,
              bx: cand.x + 0.16, bz: cand.z, y0: 0.14, y1: 1.7, r: 0.175 };
            allColliders().forEach(function (c) {
              var info = segmentColliderPen(probe.ax, probe.az,
                probe.bx, probe.bz, probe.y0, probe.y1, probe.r, c, _penTmp);
              score += info.pen * 30;
            });
            if (score < bestScore) { bestScore = score; bestStand = cand; }
          }
          fight.fetchStand = bestStand || { x: citF.x, z: citF.z };
        }
        var stand = fight.fetchStand || { x: fatk.p.x, z: fatk.p.z };
        var dFetch = citF ? fetchWalk(fatk, stand.x, stand.z, 1.0) : 0;
        if (dFetch < 0.16 || fight.fetchT > 12) {
          fight.phase = "pickup"; fight.fetchT = 0;
          if (fatk.key === "person5" && p5Clips.PickUp)
            fighterRestart(fatk, "PickUp");
        }
      } else if (fight.phase === "pickup") {
        fatk.p.speedCur = 0;
        if (fight.fetchStand) {
          var sk = Math.min(1, dt * 2.2);
          fatk.p.x += (fight.fetchStand.x - fatk.p.x) * sk;
          fatk.p.z += (fight.fetchStand.z - fatk.p.z) * sk;
          resolveBodyColliders(fatk.p);
        }
        fatk.p.blend = Math.max(0, fatk.p.blend - dt / 0.3);
        if (citF) faceToward(fatk.p, citF.x, citF.z, dt, 3.4);
        if (fatk.key === "person5" && p5Clips.PickUp) {
          fighterClipWeight(fatk, "PickUp", 1);
        } else if (fatk.key === "constantine2" && c2Anim) {
          c2Anim.setWeightForAllAnimatables(1);
          if (c2IdleClip) c2IdleClip.setWeightForAllAnimatables(0);
          if (c2Walk) c2Walk.setWeightForAllAnimatables(0);
        } else if (fatk.key === "human4" && hShovel) {
          hShovel.setWeightForAllAnimatables(1);
          if (hIdle) hIdle.setWeightForAllAnimatables(0);
          if (hWalk) hWalk.setWeightForAllAnimatables(0);
        }
        // hands reach the cushion part-way through the bend
        if (citF && fight.fetchT > 1.5 && !citF.held) {
          citF.held = true; citF.thrownBy = fatk.key;
          citF.vx = citF.vy = citF.vz = 0; citF.rest = false;
        }
        if (fight.fetchT > 2.7) { fight.phase = "return"; fight.fetchT = 0; }
      } else { // return to the fighting spot, cushion in hand
        var dRet = fetchWalk(fatk, fspot.x, fspot.z, 0.95);
        if (dRet < 0.14 || fight.fetchT > 12) {
          fight.phase = "brawl";
          fight.dur += 6; // fetch time does not eat the brawl
          fight.strikes = 10; // next strike is the Throw
          fight.nextStrike = fight.t + 0.25;
          fatk.p.speedCur = 0;
        }
      }
      // cushion follows the hand once picked up
      if (citF && citF.held) {
        var handF = fatk.hand && fatk.hand();
        if (handF) {
          var hpF = handF.getAbsolutePosition();
          citF.x = OX - hpF.x; citF.y = hpF.y; citF.z = hpF.z + OZ;
        }
      }
    } else if (fight.phase === "brawl") {
      A.p.blend = Math.max(0, A.p.blend - dt / 0.3);
      B.p.blend = Math.max(0, B.p.blend - dt / 0.3);
      if (!fighterBusy(A) && !A.p._kb) {
        moveToward(A.p, spotA.x, spotA.z, dt, 0.55);
        resolveBodyColliders(A.p);
      }
      if (!fighterBusy(B) && !B.p._kb) {
        moveToward(B.p, spotB.x, spotB.z, dt, 0.55);
        resolveBodyColliders(B.p);
      }
      if (!fighterBusy(A) && !fighterBusy(B) &&
          fighterDist(A, B) > 1.6) {
        // knocked / drifted too far apart to hit anyone: walk
        // back into range first, around a fresh clear midpoint
        var nmx2 = (A.p.x + B.p.x) / 2, nmz2 = (A.p.z + B.p.z) / 2;
        if (boutSpotsClear(nmx2, nmz2, fight.axis)) {
          fight.midX = nmx2; fight.midZ = nmz2;
          fight.phase = "approach"; fight.t = 0;
          fight.clip = null; fight.hitDone = true;
        } else { abortFight(now); return; }
      }
      integrateKnock(A, dt);
      integrateKnock(B, dt);
      fight.bob += dt * 7;
      var atk = fight.attacker === 0 ? A : B;
      var def = fight.attacker === 0 ? B : A;
      var anyBusy = fighterBusy(A) || fighterBusy(B);
      if (!anyBusy && fight.t >= fight.nextStrike) {
        if (fight.strikes > 0 && Math.random() < 0.72)
          fight.attacker = 1 - fight.attacker;
        atk = fight.attacker === 0 ? A : B;
        def = fight.attacker === 0 ? B : A;
        fight.strikeT = 0; fight.hitDone = false; fight.strikes++;
        fight.nextStrike = fight.t + 0.85 + Math.random() * 0.45;
        // every 11th strike throws the cushion (indoors), every
        // 5th is a dropkick: jump + both feet, launches defender.
        // In the camp lot the cushion stays in the house, so the
        // throw slot becomes another dropkick instead of a fetch
        // trip indoors.
        fight.clip = (fight.strikes % 11 === 0) ? "Throw"
          : (fight.strikes % 5 === 0) ? "DropKick"
          : (fight.strikes % 4 === 0) ? "Kick_Right"
          : (Math.random() < 0.5 ? "Punch_Left" : "Punch_Right");
        if (fight.clip === "Throw" && (atk.p._camp || def.p._camp))
          fight.clip = "DropKick";
        if (!canStrike(atk, def, fight.clip)) {
          // out of reach / not facing / wall between: do not swing
          fight.clip = null; fight.strikes--; fight.hitDone = true;
          fight.nextStrike = fight.t + 0.4;
          if (fighterDist(A, B) > 1.3) {
            var nmx3 = (A.p.x + B.p.x) / 2, nmz3 = (A.p.z + B.p.z) / 2;
            if (boutSpotsClear(nmx3, nmz3, fight.axis)) {
              fight.midX = nmx3; fight.midZ = nmz3;
              fight.phase = "approach"; fight.t = 0;
            }
          }
        } else if (fight.clip === "Throw") {
          var cit0 = cushionItem();
          if (cit0 && !(cit0.held && cit0.thrownBy === atk.key)) {
            // v5.04: no more teleporting cushion. The thrower
            // walks to it, picks it up (Mixamo PickUp for
            // person5, dig pose for the others), carries it back,
            // and only then throws.
            fight.phase = "fetch"; fight.fetchT = 0;
            fight.fetchStand = null;
            fight.fetchIdx = fight.attacker;
            fight.strikes--; fight.clip = null;
            fight.nextStrike = fight.t + 999;
            cit0.resetAt = 0;
          } else {
            fighterRestart(atk, fight.clip);
          }
        } else {
          fighterRestart(atk, fight.clip);
        }
      }
      // cushion follows the thrower's right hand bone while held
      var citH = cushionItem();
      if (citH && citH.held) {
        var hand = atk.hand && atk.hand();
        if (hand) {
          var hp3 = hand.getAbsolutePosition();
          citH.x = OX - hp3.x; citH.y = hp3.y; citH.z = hp3.z + OZ;
        } else {
          citH.x = atk.p.x + Math.cos(atk.p.dir) * 0.35;
          citH.z = atk.p.z + Math.sin(atk.p.dir) * 0.35;
          citH.y = 1.45;
        }
        citH.spin += dt * 2;
      }
      // cushion in flight: hitting the defender triggers the same
      // hit reaction as a strike (hp, knockback, stagger pitch)
      if (citH && citH.thrownBy && !citH.held && !citH.hitDone) {
        var tp = def.p;
        segSegClosest(citH._px != null ? citH._px : citH.x,
          citH._pz != null ? citH._pz : citH.z, citH.x, citH.z,
          tp.x, tp.z, tp.x, tp.z, _segTmp);
        if (_segTmp.d < 0.45 && citH.y > 0.25 && citH.y < 1.9) {
          citH.hitDone = true;
          var cv = Math.hypot(citH.vx, citH.vz) || 1;
          var ndx = citH.vx / cv, ndz = citH.vz / cv;
          tp._hp = (tp._hp == null ? 100 : tp._hp) - 12;
          lifeOnHit(tp, 12);
          fight.hitPower = 12; fight.hitT = 0;
          fight.staggerDur = 0.55;
          fight.hitClip = Math.random() < 0.5 ? "HitRecieve" : "HitRecieve_2";
          fighterRestart(def, fight.hitClip);
          if (tp._hp <= 0) {
            tp._air = { vx: ndx * 2.3, vz: ndz * 2.3, vy: 1.9,
              y: 0.01, bounced: false };
            tp._kb = null;
          } else {
            tp._kb = { vx: ndx * 1.7, vz: ndz * 1.7 };
          }
          citH.vx = -citH.vx * 0.3; citH.vz = -citH.vz * 0.3;
          citH.vy = Math.max(citH.vy, 1.0);
          physLog("cushion-hit", def.key);
          sePlay("soft", def.p.x, def.p.z, 0.7, 80);
        }
      }
      if (citH && citH.thrownBy && !citH.held && citH.rest &&
          !citH.resetAt)
        citH.resetAt = now + 6000;
      // contact moment per strike: the hit reaction starts exactly
      // when the fist/foot arrives, never before
      var contactT = fight.clip === "Throw" ? 0.62
        : fight.clip === "DropKick" ? 0.38
        : fight.clip === "Kick_Right" ? 0.34 : 0.30;
      if (!fight.hitDone && fight.clip && fight.strikeT >= contactT) {
        fight.hitDone = true; fight.hitT = 0;
        if (!canStrike(atk, def, fight.clip, 0.15)) {
          // swung and missed: no damage, no knockback, no hit sound
          physLog("strike-whiff", atk.key + ":" + fight.clip);
        } else if (fight.clip === "Throw") {
          // release: hand velocity/direction at the forward swing
          // goes to the cushion; gravity + wall/floor physics in
          // updatePhysics take it from here
          var citR = cushionItem();
          if (citR && citR.held) {
            var rdx = def.p.x - atk.p.x, rdz = def.p.z - atk.p.z;
            var rd = Math.hypot(rdx, rdz) || 1;
            citR.held = false; citR.hitDone = false;
            citR.vx = rdx / rd * 5.2; citR.vz = rdz / rd * 5.2;
            citR.vy = 2.1; citR.rest = false;
            var throwRoom = lifeRoomOf(atk.p);
            if (throwRoom) lifeState.rooms[throwRoom].dust = Math.min(100,
              lifeState.rooms[throwRoom].dust + 1.2);
            physLog("cushion-throw", atk.key);
          }
          fight.nextStrike = Math.max(fight.nextStrike, fight.t + 0.9);
        } else {
        var power = fight.clip === "DropKick" ? 36
          : fight.clip === "Kick_Right" ? 17 : 9;
        sePlay(fight.clip === "DropKick" ? "hitHeavy" : "hit",
          def.p.x, def.p.z, fight.clip === "DropKick" ? 0.95 : 0.75, 60);
        fight.hitPower = power;
        var ddx = def.p.x - atk.p.x, ddz = def.p.z - atk.p.z;
        var dd = Math.hypot(ddx, ddz) || 1;
        ddx /= dd; ddz /= dd;
        def.p._hp = (def.p._hp == null ? 100 : def.p._hp) - power;
        lifeOnHit(def.p, power);
        var accum = Math.max(0, (100 - def.p._hp) / 100);
        var scale = power / 9; // punch 1, kick ~1.9, dropkick 4
        fight.staggerDur = 0.42 + 0.22 * scale;
        var campFight = atk.p._camp || def.p._camp;
        var shiftX = Math.max(campFight ? 23 : 1.4,
          Math.min(campFight ? 33 : 22.6,
            fight.midX + ddx * Math.min(0.5, 0.10 * scale)));
        var shiftZ = Math.max(campFight ? 3 : 1.4,
          Math.min(campFight ? 15 : 12.1,
            fight.midZ + ddz * Math.min(0.5, 0.10 * scale)));
        if (boutSpotsClear(shiftX, shiftZ, fight.axis)) {
          fight.midX = shiftX; fight.midZ = shiftZ;
        }
        if (campFight) {
          var mdx = fight.midX - CAMP.cx, mdz = fight.midZ - CAMP.cz;
          var md = Math.hypot(mdx, mdz);
          if (md < 1.75 && md > 0.05) {
            fight.midX = CAMP.cx + mdx / md * 1.75;
            fight.midZ = CAMP.cz + mdz / md * 1.75;
          }
        }
        fight.hitClip = (def.key === "person5" && p5Clips.HeadHit &&
            Math.random() < 0.35) ? "HeadHit"
          : (def.key === "person5" && p5Clips.HitKnockback &&
            Math.random() < 0.4) ? "HitKnockback"
          : Math.random() < 0.5 ? "HitRecieve" : "HitRecieve_2";
        fighterRestart(def, fight.hitClip);
        if (fight.clip === "DropKick" || def.p._hp <= 0) {
          // launched: ballistic arc, gravity, backward pitch,
          // bounce, down, get up (integrateKnock)
          var launch = fight.clip === "DropKick" ? 3.4 : 2.3;
          def.p._air = { vx: ddx * launch, vz: ddz * launch,
            vy: fight.clip === "DropKick" ? 2.7 : 1.9,
            y: 0.01, bounced: false };
          def.p._kb = null;
          fight.nextStrike = fight.t + 2.6;
        } else {
          var kbSpeed = 0.95 * scale * (1 + accum * 0.8);
          def.p._kb = { vx: ddx * kbSpeed, vz: ddz * kbSpeed };
          fight.nextStrike = Math.max(fight.nextStrike,
            fight.t + fight.staggerDur + 0.3);
        }
        }
      }
      var pwA = 0, pwD = 0;
      var atkDur = fight.clip === "Throw" ? 1.2
        : fight.clip === "DropKick" ? 0.9 : 0.75;
      if (fight.clip && fight.strikeT < atkDur)
        pwA = Math.sin(Math.PI * Math.min(1, fight.strikeT / atkDur));
      if (fight.hitT < fight.staggerDur)
        pwD = Math.sin(Math.PI * Math.min(1, fight.hitT / fight.staggerDur));
      fight.pw = pwA;
      fighterClipWeight(atk, pwA > 0.01 ? fight.clip : null, pwA);
      if (fighterBusy(def))
        fighterClipWeight(def, fight.hitClip || "HitRecieve", 1);
      else
        fighterClipWeight(def, pwD > 0.01 ? fight.hitClip : null, pwD);
      // root pitch: stagger lean-back (plus hit clip torso), launch
      // pitch is integrated in integrateKnock
      if (!fighterBusy(def))
        def.p._pitch = 0.30 * Math.min(2, fight.hitPower / 9) * pwD;
      if (!fighterBusy(atk) && fight.clip !== "DropKick")
        atk.p._pitch = 0;
      var lungeAtk = fight.strikeT < 0.6
        ? Math.sin(Math.PI * fight.strikeT / 0.6) *
          (fight.clip === "DropKick" ? 0.08 : 0.16) : 0;
      if (fight.attacker === 0) { lungeA = lungeAtk; }
      else { lungeB = lungeAtk; }
      if (fight.t >= fight.dur && !fighterBusy(A) && !fighterBusy(B)) {
        endFight(now); return;
      }
    }
    A.sync(); B.sync();
    A.p._lungeX = Math.cos(A.p.dir) * lungeA;
    A.p._lungeZ = Math.sin(A.p.dir) * lungeA;
    B.p._lungeX = Math.cos(B.p.dir) * lungeB;
    B.p._lungeZ = Math.sin(B.p.dir) * lungeB;
    if (lungeA) {
      A.root.position.x += -Math.cos(A.p.dir) * lungeA;
      A.root.position.z += Math.sin(A.p.dir) * lungeA;
    }
    if (lungeB) {
      B.root.position.x += -Math.cos(B.p.dir) * lungeB;
      B.root.position.z += Math.sin(B.p.dir) * lungeB;
    }
    [A, B].forEach(function (f, i) {
      var jump = 0;
      var isAtk = (fight.attacker === 0) === (i === 0);
      if (fight.phase === "brawl" && isAtk && fight.clip === "DropKick" &&
          fight.strikeT < 0.9)
        jump = Math.sin(Math.PI * fight.strikeT / 0.9) * 0.55;
      var airY = f.p._air ? f.p._air.y : 0;
      var bobY = fighterBusy(f) ? 0
        : Math.abs(Math.sin(fight.bob + i * 1.57)) * 0.03;
      var pitch = (f.p._pitch || 0) +
        (jump > 0 ? 0.22 * Math.sin(Math.PI * fight.strikeT / 0.9) : 0);
      // a body pitched down around its feet would bury its own
      // thickness in the floor; lift by that thickness instead
      var lyingLift = (f.p._air || f.p._down > 0 || f.p._getup > 0)
        ? Math.sin(Math.max(0, Math.min(1.38, pitch))) * 0.19 : 0;
      f.p._visualY = bobY + jump + lyingLift;
      f.root.position.y = bobY + airY + jump + lyingLift;
      // node only: root.rotation.x is ignored once rotation.y is
      // driven every frame (verified by screenshot)
      if (f.node()) f.node().rotation.x = pitch;
    });
    if (A.p === dummy) dummy.y = A.root.position.y;
    if (B.p === dummy) dummy.y = B.root.position.y;
  }



  /* ================= life integration stage 2 (v5.04, Shoma) =================
     Needs drive behaviour: hunger / thirst / bladder / sleepiness /
     boredom (0..100 urgency) are scored when a person finishes
     standing idle, and the winner becomes an activity (eat at the
     kitchen counter, drink at the bath sink, toilet, sleep in the
     assigned private-room bed, clean the dustiest room). Reading
     and digging are boredom relief. Rooms carry odor and dust;
     dust is shown as one translucent floor plane per room. Lights
     dim in rooms nobody has been in for a few minutes and the
     electricity meter (kWh, yen at 31 yen/kWh, monthly reset)
     accumulates in the environment chip line. State persists in
     localStorage hvLife1 and catches up analytically on load
     (max 12h of REAL time, needs cap at 100, nobody dies).
     Three clocks are kept separate (GPT review, v5.04):
       real time      -- sun, weather, electricity, lamp occupancy,
                         absence catch-up cap (12 real hours)
       physical time  -- animation / physics / activity durations,
                         always 1x (frame dt capped at PHYS_DT_MAX)
       life time      -- needs, odor, dust at LIFE_RATE x real time
     LIFE_RATE is the single adjustable constant for life time. */
  var LIFE_RATE = 20;
  var PHYS_DT_MAX = 0.05;
  var ABSENCE_CAP_REAL_SEC = 12 * 3600;
  var LIFE_YEN_PER_KWH = 31;
  var LIFE_NEED_KEYS = ["hunger", "thirst", "bladder", "sleepy", "boredom"];
  var LIFE_RATES = { hunger: 25, thirst: 35, bladder: 30, boredom: 15 };
  var LIFE_BEDS = { person3: { room: "roomA", cx: 2.8 },
                    person4: { room: "roomB", cx: 6.467 },
                    person5: { room: "roomC", cx: 10.133 } };
  function lifePersonObj(key) {
    return key === "person3" ? person3 : key === "person4" ? person4 : person5;
  }
  function lifeTrip(key, goal, raw) {
    if (key === "person3") startTrip3(goal, raw);
    else if (key === "person4") startTrip4(goal, raw);
    else startTrip5(goal, raw);
  }
  function lifeDefaultState() {
    var now = new Date();
    var st = { v: 1, savedAt: Date.now(),
      month: now.getFullYear() + "-" + (now.getMonth() + 1),
      kwh: 0, kwhMonth: 0, loadW: 0,
      people: {}, rooms: {}, absenceLog: [],
      lampFactor: {}, emptySec: {} };
    PENDANT_ROOMS.forEach(function (d) {
      st.lampFactor[d[0]] = 1; st.emptySec[d[0]] = 0;
    });
    Object.keys(LIFE_BEDS).forEach(function (k, i) {
      st.people[k] = { bed: LIFE_BEDS[k].room,
        hunger: 25 + i * 14, thirst: 35 + i * 11, bladder: 18 + i * 16,
        sleepy: 30 + i * 9, boredom: 40 - i * 8 };
    });
    Object.keys(ROOM_RECTS).forEach(function (r) {
      st.rooms[r] = { odor: r === "bath" ? 12 : r === "kitchen" ? 10 : 4,
        dust: 14 + Math.random() * 14, traffic: 0 };
    });
    return st;
  }
  var lifeState = lifeDefaultState();
  var lifeAbsenceRealSec = 0;
  function lifeClampNeeds(n) {
    LIFE_NEED_KEYS.forEach(function (k) {
      n[k] = Math.max(0, Math.min(100, +n[k] || 0));
    });
  }
  function lifeSleepyRate() {
    var day = envState && envState.daylight != null && envState.daylight > 0.3;
    return day ? 10 : 25;
  }
  function lifeAdvanceNeeds(lifeSec, skip) {
    Object.keys(lifeState.people).forEach(function (k) {
      var n = lifeState.people[k], p = lifePersonObj(k);
      var h = lifeSec / 3600;
      if (!(skip && skip[k] === "hunger")) n.hunger += LIFE_RATES.hunger * h;
      if (!(skip && skip[k] === "thirst")) n.thirst += LIFE_RATES.thirst * h;
      if (!(skip && skip[k] === "bladder")) {
        var boost = p._bladderBoostUntil && Date.now() < p._bladderBoostUntil ? 1.8 : 1;
        n.bladder += LIFE_RATES.bladder * boost * h;
      }
      if (!(skip && skip[k] === "sleepy")) n.sleepy += lifeSleepyRate() * h;
      if (!(skip && skip[k] === "boredom")) n.boredom += LIFE_RATES.boredom * h;
      lifeClampNeeds(n);
    });
  }
  function lifeSave() {
    try {
      lifeState.savedAt = Date.now();
      localStorage.setItem("hvLife1", JSON.stringify(lifeState));
    } catch (e) {}
  }
  (function lifeLoad() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem("hvLife1") || "null"); } catch (e) {}
    if (!raw || raw.v !== 1 || !raw.people || !raw.rooms) return;
    var def = lifeDefaultState();
    Object.keys(def.people).forEach(function (k) {
      if (raw.people[k]) def.people[k] = raw.people[k];
      lifeClampNeeds(def.people[k]);
    });
    Object.keys(def.rooms).forEach(function (r) {
      if (raw.rooms[r]) def.rooms[r] = raw.rooms[r];
      def.rooms[r].odor = Math.max(0, Math.min(100, +def.rooms[r].odor || 0));
      def.rooms[r].dust = Math.max(0, Math.min(100, +def.rooms[r].dust || 0));
    });
    if (raw.phys && typeof raw.phys === "object") def.phys = raw.phys;
    def.kwh = +raw.kwh || 0; def.kwhMonth = +raw.kwhMonth || 0;
    def.month = raw.month || def.month;
    def.absenceLog = Array.isArray(raw.absenceLog)
      ? raw.absenceLog.slice(-30) : [];
    lifeState = def;
    // analytic catch-up for the time away: capped at 12 hours of
    // REAL time. Needs rise to their cap and stop there (nobody
    // dies), odor fades, dust settles a little, the fridge and
    // washer keep drawing power. A simplified absence log records
    // roughly what life went on meanwhile (GPT review, v5.04).
    var elapsedReal = Math.min(ABSENCE_CAP_REAL_SEC,
      Math.max(0, (Date.now() - (+raw.savedAt || Date.now())) / 1000));
    lifeAbsenceRealSec = elapsedReal;
    if (elapsedReal > 5) {
      var elapsedLifeHours = elapsedReal * LIFE_RATE / 3600;
      lifeAdvanceNeeds(elapsedReal * LIFE_RATE, null);
      Object.keys(lifeState.rooms).forEach(function (r) {
        var rm = lifeState.rooms[r];
        rm.odor *= Math.exp(-elapsedReal / 1800);
        rm.dust = Math.min(100, rm.dust + elapsedReal / 3600 * 1.5);
      });
      var kwhAway = 140 / 1000 * elapsedReal / 3600; // fridge/washer + pendants dimmed
      lifeState.kwh += kwhAway; lifeState.kwhMonth += kwhAway;
      var worstOdor = 0;
      Object.keys(lifeState.rooms).forEach(function (r) {
        worstOdor = Math.max(worstOdor, lifeState.rooms[r].odor);
      });
      lifeState.absenceLog.push({ at: Date.now(),
        realHours: +(elapsedReal / 3600).toFixed(2),
        lifeHours: +elapsedLifeHours.toFixed(1),
        summary: "起床・食事約" + Math.round(elapsedLifeHours / 6) +
          "回・トイレ約" + Math.round(elapsedLifeHours / 4) +
          "回・掃除約" + Math.round(elapsedLifeHours / 48) + "回" +
          (worstOdor > 45 ? "・匂いの強い部屋の窓開け" : "") +
          "（簡略ログ、欲求は上限で停止）" });
      lifeState.absenceLog = lifeState.absenceLog.slice(-30);
    }
    var now = new Date();
    var month = now.getFullYear() + "-" + (now.getMonth() + 1);
    if (lifeState.month !== month) { lifeState.month = month; lifeState.kwhMonth = 0; }
  })();
  // dust floor planes: one translucent plane per room, alpha = dust
  var lifeDustPlanes = {};
  (function lifeBuildDust() {
    Object.keys(ROOM_RECTS).forEach(function (r) {
      if (r === "camp") return; // dirt lot: no dust plane
      var rc = ROOM_RECTS[r];
      var m = new StandardMaterial("dust-" + r, scene);
      m.diffuseColor = new Color3(0.55, 0.5, 0.42);
      // v5.10: dust settles unevenly -- unique blotch alpha per
      // room, heavier near walls/corners, never a uniform sheet
      var dtex = new DynamicTexture("dustTex-" + r,
        { width: 256, height: 256 }, scene, false);
      var dctx = dtex.getContext();
      dctx.clearRect(0, 0, 256, 256);
      for (var di = 0; di < 900; di++) {
        var edge = Math.pow(Math.random(), 2.2);
        var dx = Math.random() < 0.5 ? edge * 128
          : 256 - edge * 128;
        var dy = Math.random() * 256;
        if (Math.random() < 0.45) { var tmp = dx; dx = dy; dy = tmp; }
        dctx.fillStyle = "#ffffff";
        dctx.globalAlpha = 0.05 + Math.random() * 0.3;
        dctx.beginPath();
        dctx.ellipse(dx, dy, 2 + Math.random() * 16,
          1 + Math.random() * 7, Math.random() * 3, 0, Math.PI * 2);
        dctx.fill();
      }
      dctx.globalAlpha = 1; dtex.update(); dtex.hasAlpha = true;
      m.diffuseTexture = dtex;
      m.useAlphaFromDiffuseTexture = true;
      m.emissiveColor = new Color3(0.16, 0.14, 0.11);
      m.specularColor = new Color3(0, 0, 0);
      m.alpha = 0.05;
      m.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
      m.disableDepthWrite = true;
      var plane = MeshBuilder.CreatePlane("dustPlane-" + r,
        { width: (rc[2] - rc[0]) - 0.15, height: (rc[3] - rc[1]) - 0.15 }, scene);
      plane.rotation.x = Math.PI / 2;
      plane.position.set(OX - (rc[0] + rc[2]) / 2, 0.016, (rc[1] + rc[3]) / 2 - OZ);
      plane.material = m; plane.isPickable = false;
      plane.metadata = { noReflect: true, neverGhost: true };
      groups["1F"].push(plane);
      lifeDustPlanes[r] = m;
    });
  })();
  function lifeRoomOf(p) { return roomAt(p.x, p.z); }
  function lifeBathReserved(exceptKey) {
    return Object.keys(LIFE_BEDS).some(function (k) {
      if (k === exceptKey) return false;
      var a = lifePersonObj(k)._act;
      return a && (a.kind === "drink" || a.kind === "toilet");
    });
  }
  function lifeActivityBusy(p) { return !!p._act; }
  var LIFE_ACT = {
    eat:    { dur: 18, face: -Math.PI / 2, room: "kitchen" },
    drink:  { dur: 8,  face: Math.PI / 2, room: "bath" },
    toilet: { dur: 12, face: -Math.PI / 2, room: "bath" },
    sleep:  { dur: 60, face: Math.PI / 2, room: null },
    clean:  { dur: 20, face: null, room: null }
  };
  // Interaction anchors (GPT review, v5.04): furniture owns the
  // contact point and the use position, so fixed-position behaviour
  // (sit / sleep / pick up / eat / drink) is placed clear of the
  // furniture volume instead of being tuned per behaviour.
  var INTERACTION_ANCHORS = {
    counter: { contact: { x: 10.0, z: 12.09, y: 0.91 },
      use: function (idx) { return { x: 10.0 + (idx - 1) * 0.75, z: 12.58 }; },
      face: -Math.PI / 2 },
    sink: { contact: { x: 3.5, z: 14.25, y: 0.89 },
      use: function () { return { x: 3.5, z: 13.58 }; }, face: Math.PI / 2 },
    wc: { contact: { x: 2.7, z: 14.42, y: 0.42 },
      use: function () { return { x: 2.7, z: 13.55 }; },
      settle: function () { return { x: 2.7, z: 14.34 }; },
      face: -Math.PI / 2, exception: "wcSeat" },
    sofa: { contact: { x: 6.9, z: 10.52, y: 0.55 },
      use: function () { return { x: 6.9, z: 9.92 }; },
      face: -Math.PI / 2, exception: "sofaLiving" },
    shelf: { contact: { x: 4.29, z: 9.4, y: 1.2 },
      use: function () { return { x: 4.62, z: 9.4 }; }, face: Math.PI },
    cushion: { contact: null, // wherever the cushion rests
      useDistance: 0.54, note: "stand point chosen on the clearest side" }
  };
  function bedAnchor(key) {
    var bed = LIFE_BEDS[key];
    return { contact: { x: bed.cx, z: 3.35, y: 0.52 },
      use: { x: bed.cx + 1.02, z: 3.55 },
      settle: { x: bed.cx, z: 4.30 },
      face: Math.PI / 2, exception: "bed:" + key };
  }
  function lifeStartActivity(key, kind, now, force) {
    var p = lifePersonObj(key);
    // Let seated camp activities finish before an ordinary house trip.
    if (p._camp && !force) return false;
    // behaviour commitment (GPT review, v5.04): an activity runs to
    // completion as one act; a slightly larger other need does not
    // interrupt it. Only bladder emergency (handled by the caller)
    // or an explicit debug force may replace it.
    if (p._act && !force && kind !== "toilet") return false;
    var idx = key === "person3" ? 0 : key === "person4" ? 1 : 2;
    var goal, settle = null, room = LIFE_ACT[kind].room;
    var standGoal = null;
    if (kind === "eat") {
      goal = INTERACTION_ANCHORS.counter.use(idx);
      goal = { x: goal.x + (Math.random() - 0.5) * 0.5, z: goal.z };
    }
    else if (kind === "drink") goal = INTERACTION_ANCHORS.sink.use();
    else if (kind === "toilet") {
      goal = INTERACTION_ANCHORS.wc.use();
      settle = INTERACTION_ANCHORS.wc.settle();
      standGoal = INTERACTION_ANCHORS.wc.use();
    } else if (kind === "sleep") {
      var ba = bedAnchor(key); room = LIFE_BEDS[key].room;
      goal = ba.use; settle = ba.settle; standGoal = ba.use;
    } else if (kind === "clean") {
      var worst = "living", wd = -1;
      Object.keys(lifeState.rooms).forEach(function (r) {
        if (lifeState.rooms[r].dust > wd) { wd = lifeState.rooms[r].dust; worst = r; }
      });
      room = worst;
      var rc2 = ROOM_RECTS[worst] || [6, 7, 12, 11];
      goal = sanitizeGoal({ x: rc2[0] + 0.7 +
          Math.random() * Math.max(0.2, rc2[2] - rc2[0] - 1.4),
        z: rc2[1] + 0.7 +
          Math.random() * Math.max(0.2, rc2[3] - rc2[1] - 1.4) });
    }
    p._act = { kind: kind, phase: "go", room: room, settle: settle,
      standGoal: standGoal, goal: goal, retries: 0,
      face: LIFE_ACT[kind].face, until: 0, startedAt: now };
    p.digUntil = 0;
    if (key === "person5" && p.readPhase) cancelReading();
    lifeTrip(key, goal, kind !== "clean");
    return true;
  }
  function lifeEndActivity(key, now) {
    var p = lifePersonObj(key);
    p._act = null; p._posePitch = 0; p._rootY = 0;
    var node = key === "person3" ? c2Node : key === "person4" ? hNode : p5Node;
    if (node) node.rotation.x = 0;
    p.mode = "idle"; p.goal = null; p.speedGoal = 0;
    p.modeUntil = now + 2500 + Math.random() * 4000;
  }
  function lifeApplyPose(key, kind) {
    // clip weights for the activity pose; the walk/idle blending in
    // each updatePerson already ran this frame, so override here
    if (key === "person3") {
      if (c2Walk) c2Walk.setWeightForAllAnimatables(0);
      if (c2Anim) c2Anim.setWeightForAllAnimatables(kind === "clean" ? 1 : 0);
      if (c2IdleClip) c2IdleClip.setWeightForAllAnimatables(kind === "clean" ? 0 : 1);
    } else if (key === "person4") {
      if (hWalk) hWalk.setWeightForAllAnimatables(0);
      if (hShovel) hShovel.setWeightForAllAnimatables(kind === "clean" ? 1 : 0);
      if (hIdle) hIdle.setWeightForAllAnimatables(kind === "clean" ? 0 : 1);
    } else {
      var W = { Walking: 0, Idle: 0, Dig: 0, ReadSit: 0, Reach: 0,
        Sleep: 0, Consume: 0, SitExit: 0, Tired: 0 };
      if (kind === "clean") W.Dig = 1;
      else if (kind === "toilet") W.ReadSit = 1;
      else if (kind === "eat" || kind === "drink") {
        if (p5Clips.Consume) W.Consume = 1;
        else { W.Reach = 0.85; W.Idle = 0.15; }
      }
      else if (kind === "sleep") {
        if (p5Clips.Sleep) W.Sleep = 1; else W.Idle = 1;
      }
      else if (kind === "stand" && p5Clips.SitExit) W.SitExit = 1;
      else W.Idle = 1;
      Object.keys(W).forEach(function (k) {
        if (p5Clips[k]) p5Clips[k].setWeightForAllAnimatables(W[k]);
      });
      if (p5Node) p5Node.position.y = kind === "toilet" ? -0.34 : 0;
    }
  }
  function lifeEmoteTriggers(dt, now) {
    // scared: person5 alone in the secret room
    var p5 = person5, room5 = lifeRoomOf(p5);
    if (room5 === "secret" && p5._lastRoom !== "secret" &&
        p5.mode === "idle" && !p5._act && !p5.readPhase && p5Ready &&
        p5Clips.Scared && now > (p5._scaredCd || 0)) {
      p5._scaredCd = now + 60000;
      p5._emote = { clip: "Scared", until: now + 4200 };
      var g = p5Clips.Scared; g.stop(); g.start(true, 1.0, g.from, g.to);
      p5.modeUntil = Math.max(p5.modeUntil, p5._emote.until + 1500);
      lifeState.people.person5.boredom =
        Math.max(0, lifeState.people.person5.boredom - 25);
    }
    p5._lastRoom = room5;
    // slipping: walking over the cushion / floor props. person5
    // has the Mixamo Slip clip; the other two stumble by pitch.
    Object.keys(LIFE_BEDS).forEach(function (key) {
      var p = lifePersonObj(key);
      if (p._slipUntil && now < p._slipUntil) {
        p.speedGoal = 0;
        if (key !== "person5") {
          var node = key === "person3" ? c2Node : hNode;
          var ph = (p._slipUntil - now) / 2400;
          if (node) node.rotation.x = Math.sin((1 - ph) * Math.PI) * 0.55;
        }
        return;
      }
      if (p._slipUntil && now >= p._slipUntil) {
        p._slipUntil = 0;
        var node2 = key === "person3" ? c2Node : key === "person4" ? hNode : null;
        if (node2) node2.rotation.x = 0;
        p.modeUntil = now + 2000 + Math.random() * 3000;
      }
      if (p.mode !== "walk" || p._act || p.speedCur < 0.35) return;
      if (now < (p._slipCd || 0)) return;
      var cit = cushionItem();
      var hazards = [];
      if (cit && !cit.held && cit.y < 0.45) hazards.push(cit);
      physItems.forEach(function (it) {
        if (it !== cit && it.y < 0.3 && !it.held) hazards.push(it);
      });
      for (var hi = 0; hi < hazards.length; hi++) {
        var hz = hazards[hi];
        if (Math.hypot(p.x - hz.x, p.z - hz.z) < 0.42) {
          p._slipCd = now + 45000;
          p._slipUntil = now + 2400;
          p.mode = "idle"; p.goal = null; p.path = []; p.speedGoal = 0;
          p.modeUntil = p._slipUntil + 2500;
          var needs = lifeState.people[key];
          needs.sleepy = Math.min(100, needs.sleepy + 3);
          needs.boredom = Math.max(0, needs.boredom - 15);
          var room = lifeRoomOf(p);
          if (room) lifeState.rooms[room].dust = Math.min(100,
            lifeState.rooms[room].dust + 2.5);
          if (key === "person5" && p5Clips.Slip) {
            p._emote = { clip: "Slip", until: p._slipUntil };
            var sg = p5Clips.Slip; sg.stop(); sg.start(true, 1.0, sg.from, sg.to);
          }
          break;
        }
      }
    });
  }
  function lifeUpdateActivities(dt, now) {
    campUpdate(dt, now);
    lifeEmoteTriggers(dt, now);
    Object.keys(LIFE_BEDS).forEach(function (key) {
      var p = lifePersonObj(key), a = p._act;
      if (!a) return;
      if (p.mode === "fight") { lifeEndActivity(key, now); return; }
      // bladder emergency interrupts anything except the toilet run
      var needs = lifeState.people[key];
      if (a.kind !== "toilet" && a.kind !== "drink" && needs.bladder > 95 &&
          !lifeBathReserved(key)) {
        lifeEndActivity(key, now);
        lifeStartActivity(key, "toilet", now);
        return;
      }
      if (a.phase === "go") {
        if (p.mode === "idle" && p.speedCur < 0.06) {
          var distGoal = a.goal
            ? Math.hypot(p.x - a.goal.x, p.z - a.goal.z) : 0;
          if (distGoal > 0.65 && a.retries < 3) {
            a.retries++;
            lifeTrip(key, a.goal, a.kind !== "clean");
            return;
          }
          a.phase = "do";
          a.durSec = LIFE_ACT[a.kind].dur * (0.6 + Math.random() * 1.0);
          a.sweep = (Math.random() < 0.5 ? -1 : 1) *
            (0.18 + Math.random() * 0.4);
          a.until = now + a.durSec * 1000;
          p.modeUntil = a.until + 60000;
          if (a.kind === "eat") lifeState.rooms.kitchen.odor =
            Math.min(100, lifeState.rooms.kitchen.odor + 6);
          if (a.kind === "toilet") lifeState.rooms.bath.odor =
            Math.min(100, lifeState.rooms.bath.odor + 10);
        }
        return;
      }
      if (a.phase === "do") {
        p.mode = "idle"; p.speedGoal = 0;
        p.modeUntil = a.until + 60000;
        var k = Math.min(1, dt * 1.8);
        if (a.settle) {
          p.x += (a.settle.x - p.x) * k;
          p.z += (a.settle.z - p.z) * k;
        }
        if (a.face != null) p.dir += angDiff(a.face, p.dir) * Math.min(1, dt * 2.6);
        else { // cleaning: sweep that reverses irregularly
          if (Math.random() < dt * 0.12) a.sweep = -a.sweep;
          p.dir += dt * (a.sweep || 0.35);
        }
        // gradual recovery across the activity duration
        var dur = a.durSec || LIFE_ACT[a.kind].dur;
        if (a.kind === "eat") needs.hunger = Math.max(0, needs.hunger - 100 / dur * dt);
        if (a.kind === "drink") needs.thirst = Math.max(0, needs.thirst - 100 / dur * dt);
        if (a.kind === "toilet") needs.bladder = Math.max(0, needs.bladder - 100 / dur * dt);
        if (a.kind === "sleep") {
          needs.sleepy = Math.max(0, needs.sleepy - 100 / dur * dt);
          if (p._hp != null) p._hp = Math.min(100, p._hp + 2.2 * dt);
        }
        if (a.kind === "clean") {
          var rm = lifeState.rooms[a.room];
          rm.dust = Math.max(0, rm.dust - 3.2 * dt);
          rm.odor = Math.max(0, rm.odor - 1.4 * dt);
          needs.boredom = Math.max(0, needs.boredom - 0.8 * dt);
        }
        // body pose: lying on the bed / sitting on the WC
        var hasSleepClip = key === "person5" && p5Clips.Sleep;
        var targetPitch = a.kind === "sleep" && !hasSleepClip ? 1.32 : 0;
        var targetY = a.kind === "sleep" ? 0.5
          : a.kind === "toilet" ? -0.3 : 0;
        p._posePitch = (p._posePitch || 0) +
          (targetPitch - (p._posePitch || 0)) * Math.min(1, dt * 2.2);
        p._rootY = (p._rootY || 0) + (targetY - (p._rootY || 0)) * Math.min(1, dt * 2.2);
        var node = key === "person3" ? c2Node : key === "person4" ? hNode : p5Node;
        if (node) node.rotation.x = p._posePitch;
        lifeApplyPose(key, a.kind);
        if (now >= a.until || (a.kind === "sleep" && needs.sleepy <= 2)) {
          if (a.kind === "eat" || a.kind === "drink")
            p._bladderBoostUntil = Date.now() + 180000;
          if (a.kind === "drink") needs.bladder = Math.min(100, needs.bladder + 25);
          a.phase = "stand";
          a.until = now + 850 + Math.random() * 1500;
        }
        return;
      }
      if (a.phase === "stand") {
        // rise back to standing and step clear of the bed / WC
        // before wandering off (never stand up inside furniture)
        if (a.standGoal) {
          var sk2 = Math.min(1, dt * 1.9);
          p.x += (a.standGoal.x - p.x) * sk2;
          p.z += (a.standGoal.z - p.z) * sk2;
        }
        p._posePitch = (p._posePitch || 0) * Math.max(0, 1 - dt * 3);
        p._rootY = (p._rootY || 0) * Math.max(0, 1 - dt * 3);
        var node2 = key === "person3" ? c2Node : key === "person4" ? hNode : p5Node;
        if (node2) node2.rotation.x = p._posePitch;
        lifeApplyPose(key, a.kind === "toilet" ? "stand" : "idle");
        if (now >= a.until) lifeEndActivity(key, now);
      }
    });
  }
  function campTrip(key, goal) {
    var p = lifePersonObj(key);
    p._campSit = false; p._rootY = 0;
    if (key === "person5") p.sitBlend = Math.min(p.sitBlend, 0.2);
    lifeTrip(key, goal, true); // raw: chair/fire goals sit in obstacles by design
  }
  function campSitAt(key, chairIdx, now, dur) {
    var p = lifePersonObj(key), c = CAMP_CHAIRS[chairIdx];
    p._campChair = chairIdx;
    if (Math.hypot(p.x - c.x, p.z - c.z) < 0.55) {
      p._campSit = true; p._campPending = null;
      p.mode = "idle"; p.goal = null; p.speedGoal = 0;
      p.modeUntil = now + dur;
    } else {
      p._campPending = { type: "sit", chair: chairIdx, dur: dur };
      campTrip(key, { x: c.x, z: c.z });
    }
  }
  function campDecide(key, now) {
    var p = lifePersonObj(key), needs = lifeState.people[key];
    // Needs are satisfied around the fire / capped at camp so the
    // gathering is not broken by house activities. Phase-2 life
    // state, odor/dust and electricity keep running.
    needs.hunger = Math.min(needs.hunger, 68);
    needs.thirst = Math.min(needs.thirst, 68);
    needs.bladder = Math.min(needs.bladder, 68);
    needs.sleepy = Math.min(needs.sleepy, 72);
    if (roomAt(p.x, p.z) !== "camp") {
      var homeChair = key === "person3" ? 0 : key === "person4" ? 3 : 6;
      campSitAt(key, homeChair, now, 16000 + Math.random() * 14000);
      return;
    }
    var roll = Math.random();
    if (key === "person5" && needs.boredom > 24 && roll < 0.34) {
      var chairIdx = p._campChair == null ? 6 : p._campChair;
      var c = CAMP_CHAIRS[chairIdx];
      if (Math.hypot(p.x - c.x, p.z - c.z) > 0.55) {
        campSitAt(key, chairIdx, now, 8000);
        p._campPending = { type: "campRead", chair: chairIdx };
        return;
      }
      p._campSit = true; p._campPending = null;
      p.readPhase = "campRead";
      p.readUntil = now + 24000 + Math.random() * 16000;
      p.nextFlip = now + 2600; p.flips = 0;
      p.mode = "idle"; p.goal = null; p.speedGoal = 0;
      p.modeUntil = p.readUntil + 60000;
      bookNode.setEnabled(true); resetFlipPages();
      needs.boredom = Math.max(0, needs.boredom - 35);
      return;
    }
    if (roll < 0.48) {
      var occupied = {};
      ["person3", "person4", "person5"].forEach(function (k) {
        var q = lifePersonObj(k);
        if (k !== key && q._campChair != null &&
            (q._campSit || (q._campPending && q._campPending.chair != null)))
          occupied[q._campChair] = true;
      });
      var free = CAMP_CHAIRS.filter(function (c) {
        return !occupied[c.index];
      });
      var chosen = free[Math.floor(Math.random() * free.length)] ||
        CAMP_CHAIRS[p._campChair || 0];
      campSitAt(key, chosen.index, now, 14000 + Math.random() * 18000);
      needs.boredom = Math.max(0, needs.boredom - 12);
      return;
    }
    if (roll < 0.72) {
      for (var tries = 0; tries < 40; tries++) {
        var gx = 23.2 + Math.random() * 9.6;
        var gz = 3.2 + Math.random() * 11.6;
        if (Math.hypot(gx - CAMP.cx, gz - CAMP.cz) < 1.7) continue;
        var bad = CAMP_CHAIRS.some(function (c) {
          return Math.hypot(gx - c.x, gz - c.z) < 0.85;
        });
        if (bad) continue;
        p._campPending = { type: "wander" };
        campTrip(key, { x: gx, z: gz });
        return;
      }
    }
    if (roll < 0.88) {
      var ang = Math.random() * Math.PI * 2;
      p._campPending = { type: "standFire" };
      campTrip(key, { x: CAMP.cx + Math.cos(ang) * 1.62,
        z: CAMP.cz + Math.sin(ang) * 1.62 });
      return;
    }
    p._campSit = false; p._rootY = 0;
    p.mode = "idle"; p.goal = null; p.speedGoal = 0;
    p.dir = Math.atan2(CAMP.cz - p.z, CAMP.cx - p.x);
    if (key === "person5" && p5Ready) {
      var emotes = ["Taunt", "FoldArms", "Guitar", "Charleston"]
        .filter(function (name) { return p5Clips[name]; });
      if (emotes.length) {
        var clip = emotes[Math.floor(Math.random() * emotes.length)];
        p._emote = { clip: clip, until: now + 4200 };
        var g = p5Clips[clip]; g.stop(); g.start(true, 1.0, g.from, g.to);
        p.modeUntil = p._emote.until + 2500;
      } else p.modeUntil = now + 8000;
    } else {
      p.digUntil = now + 7000 + Math.random() * 6000;
      p.modeUntil = p.digUntil + 800;
    }
    needs.boredom = Math.max(0, needs.boredom - 22);
  }
  function campUpdate(dt, now) {
    ["person3", "person4", "person5"].forEach(function (key) {
      var p = lifePersonObj(key);
      if (!p._camp || p.mode === "fight" || p._act) return;
      var needs = lifeState.people[key];
      needs.bladder = Math.min(needs.bladder, 82);
      needs.sleepy = Math.min(needs.sleepy, 86);
      if (p._campPending && p.mode === "idle" && p.speedCur < 0.06) {
        var pending = p._campPending;
        if (pending.type === "sit" || pending.type === "campRead") {
          p._campChair = pending.chair;
          p._campSit = true; p._campPending = null;
          p.modeUntil = pending.type === "campRead"
            ? now + 1000 : now + (pending.dur || 16000);
          if (pending.type === "campRead") {
            p.readPhase = "campRead";
            p.readUntil = now + 24000 + Math.random() * 16000;
            p.nextFlip = now + 2600; p.flips = 0;
            p.modeUntil = p.readUntil + 60000;
            bookNode.setEnabled(true); resetFlipPages();
          }
        } else {
          p._campPending = null;
          p.modeUntil = now + 3500 + Math.random() * 6000;
          if (pending.type === "standFire")
            p.dir = Math.atan2(CAMP.cz - p.z, CAMP.cx - p.x);
        }
      }
      if (p._campSit && p._campChair != null) {
        var c = CAMP_CHAIRS[p._campChair];
        var k = Math.min(1, dt * 2.2);
        p.x += (c.x - p.x) * k;
        p.z += (c.z - p.z) * k;
        p.dir += angDiff(c.dir, p.dir) * Math.min(1, dt * 2.6);
        if (key !== "person5")
          p._rootY = (p._rootY || 0) + (-0.34 - (p._rootY || 0)) * k;
      } else if (key !== "person5") {
        p._rootY = (p._rootY || 0) * Math.max(0, 1 - dt * 3);
      }
    });
  }
  function lifeDecideNext(key, now) {
    var p = lifePersonObj(key), needs = lifeState.people[key];
    if (p._act) { p.modeUntil = now + 4000; return; }
    if (p._camp) {
      if (p._campPending || (p._leftCamp && Math.random() < 0.45)) {
        campDecide(key, now); return;
      }
      p._camp = p._campSit = false;
      p._leftCamp = true;
    } else if (navRoom(p) === "camp" && Math.random() < 0.35) {
      p._camp = true;
      campDecide(key, now); return;
    }
    var bathFree = !lifeBathReserved(key);
    var worstDust = 0;
    Object.keys(lifeState.rooms).forEach(function (r) {
      worstDust = Math.max(worstDust, lifeState.rooms[r].dust);
    });
    function score(need, weight, tx, tz, blocked) {
      if (blocked) return -1e9;
      var dist = Math.hypot(tx - p.x, tz - p.z);
      return Math.pow(Math.max(0, need), 1.5) / 100 * weight +
        Math.random() * 8 - dist * 2.2;
    }
    var bed = LIFE_BEDS[key];
    var cands = [
      { kind: "eat", s: score(needs.hunger, 1.0, 10.0, 12.55, false) },
      { kind: "drink", s: score(needs.thirst, 1.0, 3.5, 13.62, !bathFree) },
      { kind: "toilet", s: score(needs.bladder, 1.35, 2.7, 13.62, !bathFree) },
      { kind: "sleep", s: score(needs.sleepy, 1.1, bed.cx, 3.6, false) },
      { kind: "clean", s: worstDust > 34
          ? score(worstDust * 0.85, 0.55, p.x, p.z, false) : -1e9 },
      { kind: "bored", s: score(needs.boredom, 0.8, p.x, p.z, false) }
    ].sort(function (a, b) { return b.s - a.s; });
    var best = cands[0];
    // threshold ~ a need of 40: below it, life is just wandering
    if (best.s >= 250) {
      if (best.kind === "bored") {
        if (key === "person5" && p5Ready) {
          // bored stiff: sometimes he just dances (rare, in place)
          if (needs.boredom > 82 && Math.random() < 0.45 && p5Clips.Dancing) {
            var moon = Math.random() < 0.35 && p5Clips.Moonwalk;
            p._emote = { clip: moon ? "Moonwalk" : "Dancing",
              until: now + (moon ? 3200 : 6200) };
            var g = p5Clips[p._emote.clip];
            g.stop(); g.start(true, 1.0, g.from, g.to);
            needs.boredom = Math.max(0, needs.boredom - 48);
            p.mode = "idle"; p.goal = null; p.speedGoal = 0;
            p.modeUntil = p._emote.until + 2500;
            return;
          }
          startReading(now); return;
        }
        if (key === "person4") {
          p.mode = "idle"; p.goal = null;
          p.digUntil = now + 9000 + Math.random() * 7000;
          p.modeUntil = p.digUntil + 800; return;
        }
        // person3 digs by default while standing; stay and dig
        p.mode = "idle"; p.goal = null;
        p.modeUntil = now + 10000 + Math.random() * 8000; return;
      }
      lifeStartActivity(key, best.kind, now);
      return;
    }
    // Get clear of the camp/porch before choosing a long indoor activity.
    if (navRoom(p) === "camp" || navRoom(p) === "outside") {
      lifeTrip(key, pickDest(p)); return;
    }
    // no pressing need: previous behaviour (wander / read / dig)
    if (key === "person5") {
      if (p5Ready && needs.boredom > 22 && Math.random() < 0.38) {
        startReading(now); return;
      }
      startTrip5(pickDest(p)); return;
    }
    if (key === "person3") { startTrip3(pickDest(p)); return; }
    startTrip4(pickDest(p));
  }
  function lifeOnHit(p, power) {
    var key = p === person3 ? "person3" : p === person4 ? "person4" : "person5";
    var needs = lifeState.people[key];
    needs.sleepy = Math.min(100, needs.sleepy + power * 0.12);
    needs.boredom = Math.max(0, needs.boredom - 6);
    var room = lifeRoomOf(p);
    if (room && lifeState.rooms[room])
      lifeState.rooms[room].dust = Math.min(100,
        lifeState.rooms[room].dust + power * 0.09); // dust kicked up
  }
  function lifeLoadWatts() {
    var w = 45 + 25; // fridge + washer (assumed averages)
    if (lightOn) {
      // twelve pendant lamps, dimmed when their room stays empty
      pendants.forEach(function (p) {
        var f = lifeState.lampFactor[p.room];
        w += p.watts * (f == null ? 1 : f);
      });
    }
    return w;
  }
  var lifeLastTick = Date.now(), lifeSaveAt = 0;
  function lifeTick() {
    var nowMs = Date.now();
    var dtReal = Math.min(ABSENCE_CAP_REAL_SEC,
      Math.max(0, (nowMs - lifeLastTick) / 1000));
    var dtLife = dtReal * LIFE_RATE; // life clock, needs/odor/dust only
    lifeLastTick = nowMs;
    if (dtReal <= 0) return;
    var skip = {};
    Object.keys(LIFE_BEDS).forEach(function (k) {
      var a = lifePersonObj(k)._act;
      if (a && a.phase === "do") {
        skip[k] = a.kind === "eat" ? "hunger" : a.kind === "drink" ? "thirst"
          : a.kind === "toilet" ? "bladder" : a.kind === "sleep" ? "sleepy" : null;
      }
    });
    lifeAdvanceNeeds(dtLife, skip);
    // boredom relief while reading / digging
    Object.keys(LIFE_BEDS).forEach(function (k) {
      var p = lifePersonObj(k), n = lifeState.people[k];
      var engaged = (k === "person5" && p.readPhase === "read") ||
        (p.digUntil && performance.now() < p.digUntil) ||
        (k === "person3" && p.mode === "idle" && !p._act);
      if (engaged) n.boredom = Math.max(0, n.boredom - 1.1 * dtReal);
    });
    // rooms: odor / dust / traffic, lamp occupancy
    var occupied = {};
    Object.keys(LIFE_BEDS).forEach(function (k) {
      var room = lifeRoomOf(lifePersonObj(k));
      if (room) occupied[room] = (occupied[room] || 0) + 1;
    });
    Object.keys(lifeState.rooms).forEach(function (r) {
      var rm = lifeState.rooms[r], occ = occupied[r] || 0;
      rm.traffic += occ * dtReal;
      if (occ > 0) {
        rm.odor = Math.min(100, rm.odor + 0.0014 * occ * dtLife);
        rm.dust = Math.min(100, rm.dust + 0.00225 * occ * dtLife);
      }
      // ventilation + settling decay (faster when empty), life clock
      rm.odor *= Math.exp(-dtLife / ((occ > 0 ? 900 : 420) * LIFE_RATE));
      rm.dust = Math.max(0, rm.dust - 0.0002 * dtLife);
      if (lifeDustPlanes[r])
        lifeDustPlanes[r].alpha = 0.03 + rm.dust / 100 * 0.34;
    });
    // house clones count as occupants for their room's lamp
    var lampOccupied = {};
    Object.keys(occupied).forEach(function (r) { lampOccupied[r] = 1; });
    houseConstantines.forEach(function (c) {
      var r = lifeRoomOf(c); if (r) lampOccupied[r] = 1;
    });
    pendants.forEach(function (p) {
      var r = p.room;
      if (lifeState.emptySec[r] == null) lifeState.emptySec[r] = 0;
      if (lifeState.lampFactor[r] == null) lifeState.lampFactor[r] = 1;
      if (lampOccupied[r]) lifeState.emptySec[r] = 0;
      else lifeState.emptySec[r] += dtReal;
      // empty rooms dim gently, never to near-black: the house
      // was too dark overall (Shoma 2026-12-14)
      var target = lifeState.emptySec[r] > 180 ? 0.5 : 1;
      var f = lifeState.lampFactor[r];
      lifeState.lampFactor[r] = f + (target - f) * Math.min(1, dtReal / 20);
    });
    // electricity meter (real time) + monthly reset
    var now = new Date();
    var month = now.getFullYear() + "-" + (now.getMonth() + 1);
    if (lifeState.month !== month) { lifeState.month = month; lifeState.kwhMonth = 0; }
    lifeState.loadW = Math.round(lifeLoadWatts());
    var kwh = lifeState.loadW / 1000 * dtReal / 3600;
    lifeState.kwh += kwh; lifeState.kwhMonth += kwh;
    if (typeof PHYS !== "undefined" && PHYS) PHYS.tick(dtReal, dtLife, occupied);
    if (nowMs - lifeSaveAt > 10000) { lifeSaveAt = nowMs; lifeSave(); }
  }
  setInterval(lifeTick, 1000);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) lifeSave();
  });
  window.addEventListener("pagehide", lifeSave);
  function lifeGetState() {
    var people = {};
    Object.keys(LIFE_BEDS).forEach(function (k) {
      var p = lifePersonObj(k), n = lifeState.people[k];
      people[k] = { bed: n.bed, hunger: +n.hunger.toFixed(1),
        thirst: +n.thirst.toFixed(1), bladder: +n.bladder.toFixed(1),
        sleepy: +n.sleepy.toFixed(1), boredom: +n.boredom.toFixed(1),
        room: lifeRoomOf(p), mode: p.mode,
        activity: p._act ? { kind: p._act.kind, phase: p._act.phase,
          room: p._act.room } : null };
    });
    var rooms = {};
    Object.keys(lifeState.rooms).forEach(function (r) {
      var rm = lifeState.rooms[r];
      rooms[r] = { odor: +rm.odor.toFixed(1), dust: +rm.dust.toFixed(1),
        traffic: Math.round(rm.traffic) };
    });
    return { rate: LIFE_RATE, absenceLog: lifeState.absenceLog || [],
      people: people, rooms: rooms,
      lampFactor: JSON.parse(JSON.stringify(lifeState.lampFactor)),
      physics: (typeof PHYS !== "undefined" && PHYS) ? PHYS.getState() : null,
      electricity: { loadW: lifeState.loadW,
        kwhMonth: +lifeState.kwhMonth.toFixed(3),
        yenMonth: Math.round(lifeState.kwhMonth * LIFE_YEN_PER_KWH),
        yenPerKwh: LIFE_YEN_PER_KWH, month: lifeState.month } };
  }
  function lifeSetNeed(person, key, value) {
    var map = { person3: "person3", constantine2: "person3", "3": "person3",
      person4: "person4", human4: "person4", "4": "person4",
      person5: "person5", "5": "person5" };
    var k = map[String(person)];
    if (!k || LIFE_NEED_KEYS.indexOf(key) < 0)
      throw new Error("setNeed(person3|person4|person5, hunger|thirst|bladder|sleepy|boredom, value)");
    lifeState.people[k][key] = Math.max(0, Math.min(100, +value || 0));
    return lifeGetState();
  }
  function lifeTickFast(seconds) {
    // advance the life clock analytically (verification / debug):
    // needs, odor and dust by life-time rates; electricity by the
    // real-time equivalent (seconds / LIFE_RATE)
    var sec = Math.max(0, +seconds || 0);
    lifeAdvanceNeeds(sec, null);
    Object.keys(lifeState.rooms).forEach(function (r) {
      var rm = lifeState.rooms[r];
      rm.odor = Math.max(0, Math.min(100,
        rm.odor * Math.exp(-sec / 18000) + sec * 0.0004));
      rm.dust = Math.max(0, Math.min(100, rm.dust + sec * 0.0012));
      if (lifeDustPlanes[r])
        lifeDustPlanes[r].alpha = 0.03 + rm.dust / 100 * 0.34;
    });
    if (typeof PHYS !== "undefined" && PHYS) PHYS.catchUp(sec / LIFE_RATE);
    var kwh = lifeLoadWatts() / 1000 * (sec / LIFE_RATE) / 3600;
    lifeState.kwh += kwh; lifeState.kwhMonth += kwh;
    lifeSave();
    return lifeGetState();
  }


  /* ================= physics stage 3: everything (v5.09, Shoma) =================
     Long-term + environmental physics on top of stage 2, all cheap:
     per-room temperature / humidity with diffusion between rooms and
     outside, wall heat storage, window condensation (frost when
     freezing), mold, rust, wear/peeling, cobwebs, insects, candle
     shortening, water pouring / levels / evaporation / steam /
     buoyancy, static electricity, smelly-room window opening with
     sliding sashes, bonfire fuel + smoke + embers, wind gusts,
     rain puddles + wet ground drying, dust motes, falling leaves,
     food spoilage + fridge cycle. State persists inside hvLife1
     (lifeState.phys); absence catch-up is analytic and capped.
     No new lights (shadow rule: every light casts), ~90 tiny meshes,
     simulation at 1Hz, visuals per frame with plain arithmetic. */
  var PHYS = (function () {
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function P(x, y, z) { return new Vector3(OX - x, y, z - OZ); }
    function alphaMat(name, r, g, b, a) {
      var m = mat(name, r, g, b);
      m.alpha = a; m.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
      m.disableDepthWrite = true; m.specularColor = new Color3(0, 0, 0);
      return m;
    }
    function plane(name, w, h, x, y, z, material, rx, ry) {
      var m = MeshBuilder.CreatePlane(name + (++seq),
        { width: w, height: h }, scene);
      m.position.copyFrom(P(x, y, z));
      if (rx) m.rotation.x = rx;
      if (ry) m.rotation.y = ry;
      m.material = material; m.isPickable = false;
      m.metadata = { noReflect: true, neverGhost: true };
      groups["1F"].push(m);
      return m;
    }
    function ball(name, d, x, y, z, material, shadow) {
      var m = MeshBuilder.CreateSphere(name + (++seq),
        { diameter: d, segments: 7 }, scene);
      m.position.copyFrom(P(x, y, z));
      m.material = material; m.isPickable = false;
      m.receiveShadows = true;
      m.metadata = { noReflect: true, neverGhost: true };
      groups["1F"].push(m);
      if (shadow) addCaster(m);
      return m;
    }
    function solidBox(name, w, h, d, x, y, z, material) {
      var m = box("1F", name, w, h, d, x, y, z, material);
      m.metadata = { neverGhost: true };
      addCaster(m);
      return m;
    }
    // ---- v5.10 (Shoma): no impossible regularity. Nothing here
    // moves on a phase, a sine, or a fixed orbit any more. Motion
    // is stateful and stochastic: Ornstein-Uhlenbeck noise (a
    // random walk pulled back to a mean -- how gusts, flicker and
    // turbulence actually behave), ballistic particles that are
    // born, live a random lifetime and die, and insects steered
    // by odor/light/wind/people. A trajectory cannot repeat.
    function gauss() {
      return (Math.random() + Math.random() + Math.random() - 1.5) * 0.82;
    }
    function ou(cur, mean, tau, sigma, dt) {
      return cur + (mean - cur) * (1 - Math.exp(-dt / tau)) +
        sigma * Math.sqrt(Math.max(dt, 0.0001)) * gauss();
    }
    function expWait(mean) { return -Math.log(1 - Math.random()) * mean; }
    // wind: OU base + random gust impulses + wandering direction
    var windBase = 0.32, windGust = 0,
      windDir = Math.random() * Math.PI * 2;
    function updateWind(dt) {
      windBase = clamp(ou(windBase, isRaining() ? 0.55 : 0.3,
        70, 0.055, dt), 0.04, 1.05);
      if (Math.random() < dt * 0.045) // a gust arrives, unannounced
        windGust += 0.2 + Math.random() * 0.6;
      windGust *= Math.exp(-dt / 2.6);
      windDir += gauss() * 0.17 * Math.sqrt(dt) +
        (Math.random() < dt * 0.02 ? gauss() * 0.8 : 0);
      S.wind = clamp(windBase + windGust, 0.03, 1.65);
      S.windDir = windDir;
    }
    function windVec(scale) {
      return [Math.cos(windDir) * S.wind * scale,
        Math.sin(windDir) * S.wind * scale];
    }
    // unique procedural alpha textures: every patch of mold, rust,
    // peel, web, dew and frost is drawn once, differently, and
    // never tiles -- no rectangle, no repeated motif.
    function blotchTex(w, h, draw) {
      var tex = new DynamicTexture("physTex" + (++seq),
        { width: w, height: h }, scene, false);
      var ctx = tex.getContext();
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h);
      tex.update(); tex.hasAlpha = true;
      tex.wrapU = Texture.CLAMP_ADDRESSMODE;
      tex.wrapV = Texture.CLAMP_ADDRESSMODE;
      return tex;
    }
    function speckleMat(name, r, g, b, a, kind) {
      var m = alphaMat(name, r, g, b, a);
      m.diffuseTexture = blotchTex(256, 256, function (ctx, w, h) {
        var i, j;
        if (kind === "mold") {
          // colonies: clustered speckle, denser low on the wall
          for (i = 0; i < 34; i++) {
            var cx = Math.random() * w,
              cy = h - Math.pow(Math.random(), 1.6) * h * 0.92;
            var spread = 6 + Math.random() * 34;
            for (j = 0; j < 90; j++) {
              ctx.fillStyle = Math.random() < 0.25 ? "#cfd8c8" : "#ffffff";
              ctx.globalAlpha = 0.08 + Math.random() * 0.5;
              ctx.beginPath();
              ctx.arc(cx + gauss() * spread, cy + gauss() * spread * 0.7,
                0.6 + Math.pow(Math.random(), 2) * 3.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else if (kind === "rust") {
          // oxidation weeps downward from random points
          for (i = 0; i < 22; i++) {
            var x = Math.random() * w, y = Math.random() * h * 0.45,
              len = 30 + Math.random() * 170, wid = 1 + Math.random() * 5;
            for (j = 0; j < len; j += 3) {
              ctx.fillStyle = "#ffffff";
              ctx.globalAlpha = 0.34 * (1 - j / len) *
                (0.5 + Math.random() * 0.5);
              ctx.fillRect(x + gauss() * 2.2, y + j,
                wid * (0.6 + Math.random() * 0.8), 3.4);
            }
          }
          for (i = 0; i < 500; i++) {
            ctx.fillStyle = "#ffffff";
            ctx.globalAlpha = 0.05 + Math.random() * 0.3;
            ctx.fillRect(Math.random() * w,
              h - Math.pow(Math.random(), 1.8) * h,
              1 + Math.random() * 3, 1 + Math.random() * 3);
          }
        } else if (kind === "peel") {
          // irregular lifted patches with random-walk outlines
          for (i = 0; i < 7; i++) {
            var px = 30 + Math.random() * (w - 60),
              py = 30 + Math.random() * (h - 60),
              rad = 14 + Math.random() * 46, steps = 14;
            ctx.fillStyle = "#ffffff";
            ctx.globalAlpha = 0.35 + Math.random() * 0.4;
            ctx.beginPath();
            for (j = 0; j <= steps; j++) {
              var ang = j / steps * Math.PI * 2;
              var rr = rad * (0.45 + Math.random() * 0.75);
              var vx = px + Math.cos(ang) * rr,
                vy = py + Math.sin(ang) * rr * 0.75;
              if (j === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
            }
            ctx.fill();
          }
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1;
          for (i = 0; i < 9; i++) { // hairline cracks
            var kx = Math.random() * w, ky = Math.random() * h;
            ctx.globalAlpha = 0.25 + Math.random() * 0.3;
            ctx.beginPath(); ctx.moveTo(kx, ky);
            for (j = 0; j < 8; j++) {
              kx += gauss() * 16; ky += Math.random() * 18;
              ctx.lineTo(kx, ky);
            }
            ctx.stroke();
          }
        } else if (kind === "web") {
          // spokes + sagging arcs from one corner, all jittered
          var ox = Math.random() < 0.5 ? 0 : w, oy = 0;
          var spokes = 7 + Math.floor(Math.random() * 4), angs = [];
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1;
          for (i = 0; i < spokes; i++) {
            var a = (i / (spokes - 1)) * Math.PI / 2 +
              gauss() * 0.05;
            angs.push(a);
            ctx.globalAlpha = 0.5 + Math.random() * 0.4;
            ctx.beginPath(); ctx.moveTo(ox, oy);
            ctx.lineTo(ox + (ox === 0 ? 1 : -1) * Math.cos(a) * w * 1.3,
              oy + Math.sin(a) * h * 1.3);
            ctx.stroke();
          }
          for (var ring = 1; ring <= 7; ring++) {
            var rr2 = ring / 7 * w * (0.75 + Math.random() * 0.3);
            ctx.globalAlpha = 0.3 + Math.random() * 0.35;
            ctx.beginPath();
            for (i = 0; i < spokes; i++) {
              var sag = rr2 * (0.9 + Math.random() * 0.12);
              var wx = ox + (ox === 0 ? 1 : -1) *
                  Math.cos(angs[i]) * sag,
                wy = oy + Math.sin(angs[i]) * sag;
              if (i === 0) ctx.moveTo(wx, wy);
              else {
                var mx = (wx + (ox + (ox === 0 ? 1 : -1) *
                    Math.cos(angs[i - 1]) * sag)) / 2,
                  my = (wy + Math.sin(angs[i - 1]) * sag) / 2;
                ctx.quadraticCurveTo(mx * 0.96 + ox * 0.04,
                  my * 0.96, wx, wy);
              }
            }
            ctx.stroke();
          }
        } else { // generic soft blotch (clean spot / wet ground)
          for (i = 0; i < 260; i++) {
            var bx = w / 2 + gauss() * w * 0.3,
              by = h / 2 + gauss() * h * 0.3;
            ctx.fillStyle = "#ffffff";
            ctx.globalAlpha = 0.04 + Math.random() * 0.16;
            ctx.beginPath();
            ctx.ellipse(bx, by, 4 + Math.random() * 30,
              3 + Math.random() * 18, Math.random() * 3,
              0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      });
      m.useAlphaFromDiffuseTexture = true;
      m._patchFactor = 0.55 + Math.random() * 0.65;
      return m;
    }
    // condensation: a unique droplet field per window. Droplets
    // nucleate denser at the cold edges and bottom, sizes follow
    // a power law, some have already run down in wobbling streaks.
    // Frost is a different drawing: branching crystals from edges.
    function condTextures() {
      var dew = blotchTex(256, 256, function (ctx, w, h) {
        var i;
        var grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, "rgba(255,255,255,0.05)");
        grad.addColorStop(1, "rgba(255,255,255,0.30)");
        ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
        for (i = 0; i < 26; i++) { // runnels that already ran
          var x = Math.random() * w, y0 = Math.random() * h * 0.5,
            len = 40 + Math.random() * 170;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1 + Math.random() * 2;
          ctx.globalAlpha = 0.16 + Math.random() * 0.2;
          ctx.beginPath(); ctx.moveTo(x, y0);
          for (var yy = 0; yy < len; yy += 9)
            ctx.lineTo(x + gauss() * 2.4, y0 + yy);
          ctx.stroke();
        }
        for (i = 0; i < 1500; i++) {
          var edgeBias = Math.random();
          var dx = edgeBias < 0.3
            ? (Math.random() < 0.5 ? Math.pow(Math.random(), 2) * 40
              : w - Math.pow(Math.random(), 2) * 40)
            : Math.random() * w;
          var dy = h - Math.pow(Math.random(), 1.35) * h;
          var rad = 0.5 + Math.pow(Math.random(), 3.2) * 4.2;
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 0.25 + Math.random() * 0.6;
          ctx.beginPath(); ctx.arc(dx, dy, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.5; // specular kiss, offset per drop
          ctx.beginPath();
          ctx.arc(dx - rad * 0.35, dy - rad * 0.35,
            Math.max(0.4, rad * 0.32), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      });
      var frost = blotchTex(256, 256, function (ctx, w, h) {
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1;
        function branch(x, y, ang, len, depth) {
          if (depth <= 0 || len < 3) return;
          var nx = x + Math.cos(ang) * len,
            ny = y + Math.sin(ang) * len;
          ctx.globalAlpha = 0.3 + Math.random() * 0.5;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny);
          ctx.stroke();
          var kids = 2 + Math.floor(Math.random() * 2);
          for (var k = 0; k < kids; k++)
            branch(nx, ny, ang + gauss() * 0.75,
              len * (0.5 + Math.random() * 0.3), depth - 1);
        }
        for (var i = 0; i < 42; i++) {
          var side = Math.floor(Math.random() * 4);
          var sx = side === 0 ? 0 : side === 1 ? w
              : Math.random() * w,
            sy = side === 2 ? 0 : side === 3 ? h
              : Math.random() * h;
          branch(sx, sy, Math.atan2(h / 2 - sy, w / 2 - sx) +
            gauss() * 0.4, 22 + Math.random() * 40, 4);
        }
        for (i = 0; i < 700; i++) {
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 0.1 + Math.random() * 0.35;
          ctx.fillRect(Math.random() * w, Math.random() * h,
            1 + Math.random() * 2, 1 + Math.random() * 2);
        }
        ctx.globalAlpha = 1;
      });
      return { dew: dew, frost: frost };
    }
    // ---- atmosphere (Shoma 2026-12-13): smoke has no outline.
    // A puff is a camera-facing plane whose density is fractal
    // noise, domain-warped by the wind flow, dissolving at an
    // irregular edge. No sphere, no disc, no rim anywhere. The
    // same material serves bonfire smoke, steam, ground mist and
    // heat shimmer; only colour, alpha and flow differ.
    var ATMO_VERT = [
      "attribute vec3 position; attribute vec2 uv;",
      "uniform mat4 world; uniform mat4 view; uniform mat4 projection;",
      "uniform vec2 uScale; uniform float uRot;",
      "varying vec2 vUv;",
      "void main() {",
      "  vUv = uv;",
      "  vec3 center = vec3(world[3][0], world[3][1], world[3][2]);",
      "  vec3 right = vec3(view[0][0], view[1][0], view[2][0]);",
      "  vec3 up = vec3(view[0][1], view[1][1], view[2][1]);",
      "  float c = cos(uRot), sn = sin(uRot);",
      "  vec2 p = position.xy * uScale;",
      "  p = mat2(c, -sn, sn, c) * p;",
      "  vec3 wp = center + right * p.x + up * p.y;",
      "  gl_Position = projection * view * vec4(wp, 1.0);",
      "}"
    ].join("\n");
    var ATMO_FRAG = [
      "precision highp float;",
      "uniform float uAlpha; uniform float uSeed; uniform float uGlow;",
      "uniform float uEdge;",
      "uniform vec2 uFlow; uniform vec3 uColA; uniform vec3 uColB;",
      "varying vec2 vUv;",
      "float hash(vec2 p) {",
      "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }",
      "float noise(vec2 p) {",
      "  vec2 i = floor(p), f = fract(p);",
      "  f = f * f * (3.0 - 2.0 * f);",
      "  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),",
      "    mix(hash(i + vec2(0.0, 1.0)),",
      "      hash(i + vec2(1.0, 1.0)), f.x), f.y); }",
      "float fbm(vec2 p) {",
      "  float v = 0.0, a = 0.52;",
      "  for (int i = 0; i < 4; i++) {",
      "    v += a * noise(p);",
      "    p = p * 2.03 + vec2(17.3, 9.1); a *= 0.55; }",
      "  return v; }",
      "void main() {",
      "  vec2 p = vUv - 0.5;",
      "  float warp = fbm(vUv * 3.1 + uSeed + uFlow * 0.6);",
      "  float n = fbm(vUv * 4.3 + uSeed * 1.71 + uFlow + warp * 1.5);",
      "  float r = length(p * vec2(1.12, 1.0));",
      // the edge itself is noise: density dies at a different
      // radius in every direction, so no outline can be traced
      "  float edge = smoothstep(0.56, 0.02, r + (n - 0.5) * uEdge);",
      "  float dens = smoothstep(0.32, 0.88, n) * edge;",
      "  float a = dens * uAlpha;",
      "  if (a < 0.003) discard;",
      "  vec3 col = mix(uColA, uColB, vUv.y);",
      "  col += vec3(1.0, 0.4, 0.11) * uGlow * (1.0 - vUv.y) * dens;",
      "  gl_FragColor = vec4(col, a);",
      "}"
    ].join("\n");
    function atmoMat(colA, colB) {
      var m = new ShaderMaterial("atmo" + (++seq), scene,
        { vertexSource: ATMO_VERT, fragmentSource: ATMO_FRAG },
        { attributes: ["position", "uv"],
          uniforms: ["world", "view", "projection", "uScale", "uRot",
            "uAlpha", "uSeed", "uGlow", "uEdge", "uFlow", "uColA", "uColB"],
          needAlphaBlending: true, needAlphaTesting: false });
      m.backFaceCulling = false;
      m.disableDepthWrite = true;
      m.setColor3("uColA", new Color3(colA[0], colA[1], colA[2]));
      m.setColor3("uColB", new Color3(colB[0], colB[1], colB[2]));
      m.setFloat("uSeed", Math.random() * 40);
      m.setFloat("uAlpha", 0);
      m.setFloat("uGlow", 0);
      m.setFloat("uEdge", 0.38);
      m.setFloat("uRot", 0);
      m.setVector2("uScale", new Vector3(1, 1, 0));
      m.setVector2("uFlow", new Vector3(0, 0, 0));
      return m;
    }
    function atmoPuff(colA, colB) {
      var mesh = MeshBuilder.CreatePlane("atmo" + (++seq),
        { width: 1, height: 1 }, scene);
      mesh.material = atmoMat(colA, colB);
      mesh.isPickable = false;
      mesh.metadata = { noReflect: true, neverGhost: true };
      mesh.renderingGroupId = 1;
      groups["1F"].push(mesh);
      return mesh;
    }
    // setVector2 takes a Vector2; keep one scratch pair per call
    function setAtmo(mesh, sx, sy, rot, alpha, flowX, flowY, glow) {
      var m = mesh.material;
      m.setVector2("uScale", { x: sx, y: sy });
      m.setFloat("uRot", rot);
      m.setFloat("uAlpha", alpha);
      m.setVector2("uFlow", { x: flowX, y: flowY });
      m.setFloat("uGlow", glow || 0);
    }
    // ---- state (merged into lifeState.phys, persisted by lifeSave)
    if (!lifeState.phys || typeof lifeState.phys !== "object")
      lifeState.phys = {};
    var S = lifeState.phys;
    if (!S.rooms) S.rooms = {};
    Object.keys(ROOM_RECTS).forEach(function (r) {
      if (!S.rooms[r]) S.rooms[r] = {};
      var q = S.rooms[r];
      if (q.temp == null) q.temp = r === "camp" ? 8 : 19;
      if (q.humidity == null)
        q.humidity = r === "bath" ? 68 : r === "kitchen" ? 58 : 48;
      if (q.mold == null) q.mold = r === "bath" ? 18 : r === "kitchen" ? 8 : 2;
      if (q.rust == null) q.rust = (r === "bath" || r === "kitchen") ? 12 : 2;
      if (q.wear == null) q.wear = 10;
      if (q.web == null) q.web = 8;
      if (q.window == null) q.window = 0;
      if (q.cond == null) q.cond = 0;
    });
    var defs = { candle: 0.82, candleCount: 0, fuel: 0.8, refuels: 0,
      waterBath: 0.55, waterSink: 0.1, faucet: 0, puddle: 0.15,
      wet: 0.1, foodSpoil: 22, fridgeTemp: 4, fridgeOn: 1,
      wallHeat: 0.4, wind: 0.3, sparks: 0, insectsDead: 0,
      staticCharge: { person3: 0, person4: 0, person5: 0 } };
    Object.keys(defs).forEach(function (k) {
      if (S[k] == null) S[k] = defs[k];
    });
    // ---- visuals
    var moldMats = [], rustMats = [], peelMats = [], webMats = [];
    function patchMat(list, name, r, g, b, a, kind) {
      var m = speckleMat(name, r, g, b, a, kind);
      list.push(m); return m;
    }
    var moldPatches = [
      plane("mold", 1.1, 0.7, 2.35, 0.55, 11.55,
        patchMat(moldMats, "physMold", 0.16, 0.28, 0.14, 0.2, "mold"),
        0, Math.PI / 2),
      plane("mold", 0.9, 0.6, 4.9, 0.5, 14.82,
        patchMat(moldMats, "physMold", 0.14, 0.25, 0.13, 0.2, "mold")),
      plane("mold", 0.8, 0.55, 12.82, 0.5, 12.6,
        patchMat(moldMats, "physMold", 0.18, 0.3, 0.15, 0.2, "mold"),
        0, Math.PI / 2),
      plane("mold", 0.7, 0.5, 8.78, 0.45, 14.6,
        patchMat(moldMats, "physMold", 0.15, 0.26, 0.12, 0.2, "mold"),
        0, Math.PI / 2)];
    var rustPatches = [
      plane("rust", 0.5, 0.35, 3.5, 0.62, 14.78,
        patchMat(rustMats, "physRust", 0.45, 0.22, 0.1, 0.25, "rust")),
      plane("rust", 0.45, 0.3, 9.5, 0.68, 11.44,
        patchMat(rustMats, "physRust", 0.42, 0.2, 0.09, 0.25, "rust")),
      plane("rust", 0.4, 0.3, 4.55, 0.3, 14.12,
        patchMat(rustMats, "physRust", 0.48, 0.24, 0.11, 0.25, "rust"))];
    var peelPatches = [
      plane("peel", 0.7, 0.5, 2.18, 1.9, 3.4,
        patchMat(peelMats, "physPeel", 0.62, 0.55, 0.44, 0.2, "peel"),
        0, Math.PI / 2),
      plane("peel", 0.8, 0.55, 12.82, 1.8, 9.0,
        patchMat(peelMats, "physPeel", 0.6, 0.53, 0.42, 0.2, "peel"),
        0, Math.PI / 2),
      plane("peel", 0.9, 0.6, 16.18, 2.2, 6.0,
        patchMat(peelMats, "physPeel", 0.64, 0.57, 0.46, 0.2, "peel"),
        0, Math.PI / 2)];
    var webPatches = [
      plane("web", 0.55, 0.55, 2.3, 2.3, 2.3,
        patchMat(webMats, "physWeb", 0.85, 0.85, 0.82, 0.12, "web"),
        0, Math.PI / 4),
      plane("web", 0.55, 0.55, 12.7, 2.3, 6.9,
        patchMat(webMats, "physWeb", 0.85, 0.85, 0.82, 0.12, "web"),
        0, -Math.PI / 4),
      plane("web", 0.6, 0.6, 21.7, 2.7, 3.3,
        patchMat(webMats, "physWeb", 0.85, 0.85, 0.82, 0.12, "web"),
        0, Math.PI / 4),
      plane("web", 0.5, 0.5, 5.45, 2.3, 6.85,
        patchMat(webMats, "physWeb", 0.85, 0.85, 0.82, 0.12, "web"),
        0, Math.PI / 4)];
    // operable sashes: kitchen south, bath west, roomA north.
    // Slide sideways when the room smells / is humid (window opening).
    function sash(name, w, h, x, y, z, axis, slide) {
      var node = new TransformNode(name, scene);
      node.position.copyFrom(P(x, y, z));
      var frameM = MAT.woodDark;
      var parts = axis === "x"
        ? [[w, 0.06, 0.05, 0, h / 2, 0], [w, 0.06, 0.05, 0, -h / 2, 0],
           [0.06, h, 0.05, -w / 2, 0, 0], [0.06, h, 0.05, w / 2, 0, 0],
           [0.04, h, 0.04, 0, 0, 0]]
        : [[0.05, 0.06, w, 0, h / 2, 0], [0.05, 0.06, w, 0, -h / 2, 0],
           [0.05, h, 0.06, 0, 0, -w / 2], [0.05, h, 0.06, 0, 0, w / 2],
           [0.04, h, 0.04, 0, 0, 0]];
      parts.forEach(function (p) {
        var m = MeshBuilder.CreateBox(name + "F" + (++seq),
          { width: p[0], height: p[1], depth: p[2] }, scene);
        m.position.set(axis === "x" ? -p[3] : p[3], p[4], p[5]);
        m.material = frameM; m.isPickable = false;
        m.receiveShadows = true; addCaster(m); m.parent = node;
      });
      var glass = MeshBuilder.CreatePlane(name + "Glass",
        { width: w, height: h }, scene);
      if (axis === "z") glass.rotation.y = Math.PI / 2;
      glass.material = MAT.glass; glass.isPickable = false;
      glass.metadata = { neverGhost: true };
      glass.parent = node;
      var cond = MeshBuilder.CreatePlane(name + "Cond",
        { width: w * 0.92, height: h * 0.92 }, scene);
      if (axis === "z") cond.rotation.y = Math.PI / 2;
      cond.position.set(axis === "x" ? 0 : 0.035, 0, axis === "x" ? -0.035 : 0);
      var ctex = condTextures();
      var cmat = alphaMat(name + "CondM", 0.85, 0.92, 0.97, 0.1);
      cmat.diffuseTexture = ctex.dew;
      cmat.useAlphaFromDiffuseTexture = true;
      cond.material = cmat; cond.isPickable = false;
      cond.metadata = { noReflect: true, neverGhost: true };
      cond.parent = node;
      // droplet runners: drops that grow heavy, then run down the
      // glass in a wobbling line, each on its own schedule
      var dropM = alphaMat(name + "Drop", 0.8, 0.9, 0.96, 0.8);
      var runners = [];
      for (var ri = 0; ri < 5; ri++) {
        var rm2 = MeshBuilder.CreateSphere(name + "Drop" + ri,
          { diameter: 0.016, segments: 6 }, scene);
        rm2.material = dropM; rm2.isPickable = false;
        rm2.metadata = { noReflect: true, neverGhost: true };
        rm2.parent = cond;
        runners.push({ mesh: rm2, x: 0, y: 0, vy: 0, size: 0,
          state: "wait", wait: expWait(9) });
      }
      return { node: node, axis: axis, slide: slide, w: w, h: h,
        condMat: cmat, dewTex: ctex.dew, frostTex: ctex.frost,
        runners: runners,
        baseX: node.position.x, baseZ: node.position.z };
    }
    var sashes = {
      kitchen: sash("sashKitchen", 1.25, 1.4, 10.25, 1.57, 14.9, "x", 1.15),
      bath: sash("sashBath", 0.7, 1.05, 2.1, 1.55, 12.55, "z", 0.65),
      roomA: sash("sashRoomA", 0.85, 1.4, 3.15, 1.57, 2.1, "x", 0.8)
    };
    Object.keys(sashes).forEach(function (r) { sashes[r].room = r; });
    // candle on the kitchen table: wax shrinks, flame flickers
    var candleMesh = MeshBuilder.CreateCylinder("physCandle",
      { height: 0.16, diameter: 0.055, tessellation: 10 }, scene);
    candleMesh.position.copyFrom(P(11.25, 0.85, 13.45));
    candleMesh.material = mat("physWax", 0.92, 0.88, 0.78);
    candleMesh.isPickable = false; candleMesh.receiveShadows = true;
    groups["1F"].push(candleMesh); addCaster(candleMesh);
    var waxPool = MeshBuilder.CreateCylinder("physWaxPool",
      { height: 0.012, diameter: 0.11, tessellation: 10 }, scene);
    waxPool.position.copyFrom(P(11.25, 0.775, 13.45));
    waxPool.material = candleMesh.material; waxPool.isPickable = false;
    waxPool.receiveShadows = true; groups["1F"].push(waxPool);
    addCaster(waxPool);
    var candleFlameM = mat("physCandleFlame", 1, 0.72, 0.3);
    candleFlameM.emissiveColor = new Color3(1, 0.55, 0.16);
    var candleFlame = ball("physCandleFlame", 0.035, 11.25, 0.96, 13.45,
      candleFlameM, false);
    candleFlame.scaling.y = 1.8;
    // water: faucet streams, sink level, tub level + buoyant duck
    var streamM = alphaMat("physStream", 0.65, 0.8, 0.9, 0.55);
    function stream(x, yTop, yBot, z) {
      var m = MeshBuilder.CreateCylinder("physStream" + (++seq),
        { height: yTop - yBot, diameter: 0.022, tessellation: 7 }, scene);
      m.position.copyFrom(P(x, (yTop + yBot) / 2, z));
      m.material = streamM; m.isPickable = false;
      m.metadata = { noReflect: true, neverGhost: true };
      groups["1F"].push(m); m.setEnabled(false);
      return m;
    }
    solidBox("physBathFaucet", 0.05, 0.22, 0.05, 3.5, 0.98, 14.72, MAT.metal);
    var streamBath = stream(3.5, 1.0, 0.86, 14.62);
    var streamKitchen = stream(9.5, 1.12, 0.92, 11.62);
    var waterM = alphaMat("physWater", 0.35, 0.55, 0.65, 0.72);
    var sinkWater = MeshBuilder.CreateCylinder("physSinkWater",
      { height: 0.02, diameter: 0.42, tessellation: 12 }, scene);
    sinkWater.position.copyFrom(P(3.5, 0.87, 14.5));
    sinkWater.material = waterM; sinkWater.isPickable = false;
    sinkWater.receiveShadows = true; groups["1F"].push(sinkWater);
    var tubWater = plane("physTubWater", 1.56, 0.64, 3.05, 0.54, 11.95,
      waterM, Math.PI / 2);
    tubWater.receiveShadows = true;
    var duckM = mat("physDuck", 0.95, 0.78, 0.15);
    var duckBody = ball("physDuck", 0.11, 2.7, 0.58, 11.9, duckM, true);
    duckBody.scaling.set(1.25, 0.8, 0.9);
    var duckHead = ball("physDuckHead", 0.065, 2.62, 0.65, 11.9, duckM, true);
    var drip = ball("physDrip", 0.018, 9.5, 1.1, 11.62, waterM, false);
    drip.setEnabled(false);
    // steam wisps (bath + kitchen): atmosphere puffs, no outline
    var steams = [];
    for (var sti = 0; sti < 10; sti++) {
      var st = atmoPuff([0.82, 0.86, 0.9], [0.93, 0.95, 0.97]);
      steams.push({ mesh: st, bath: sti < 5, age: Math.random() * 4,
        life: 2.5 + Math.random() * 3, x: 0, y: 0, z: 0,
        vx: 0, vy: 0, vz: 0, size: 0.3, rot: Math.random() * 6,
        rotV: gauss() * 0.2, flow: Math.random() * 10 });
    }
    // bonfire smoke: many thin wisps, each dissolving on its own
    // schedule, swaying with the wind state (Shoma: the elusive
    // smoke that trembles in a light wind)
    var smokes = [];
    for (var smi = 0; smi < 26; smi++) {
      var sm = atmoPuff([0.34, 0.31, 0.3], [0.62, 0.62, 0.66]);
      smokes.push({ mesh: sm, age: Math.random() * 8,
        life: 6 + Math.random() * 6, x: CAMP.cx, y: 1.6, z: CAMP.cz,
        vx: 0, vy: 0.6, vz: 0, tx: 0, tz: 0, size: 0.5,
        rot: Math.random() * 6, rotV: gauss() * 0.15,
        flow: Math.random() * 10, alpha: 0.5 + Math.random() * 0.7 });
    }
    // ground mist (rebuilt v5.11, Shoma: it looked like a
    // motionless board; mist is elusive, has no outline, lives
    // outdoors only and flows away dissolving). Small wisps are
    // born in outdoor zones only (camp lot and the aprons around
    // the buildings -- never inside a room), drift with the
    // wind, grow as they thin, and dissolve on their own
    // schedules. No sheet, no constant alpha, no outline.
    var MIST_ZONES = [
      [22.6, 2.6, 33.4, 15.4],   // camp lot
      [-1.5, 15.6, 23.5, 18.5],  // south apron
      [-1.5, -1.8, 23.5, 1.4],   // north apron
      [-1.8, 1.4, 1.4, 15.6],    // west apron
      [13.4, 1.4, 15.6, 9.2],    // between house and atelier, north
      [13.4, 11.8, 15.6, 15.6]   // between house and atelier, south
    ];
    function mistSpawn(mi, randomAge) {
      var z = MIST_ZONES[Math.floor(Math.random() * MIST_ZONES.length)];
      mi.x = z[0] + Math.random() * (z[2] - z[0]);
      mi.z = z[1] + Math.random() * (z[3] - z[1]);
      mi.y = 0.32 + Math.random() * 0.5;
      mi.w = 2.2 + Math.random() * 2.8;
      mi.h = 0.55 + Math.random() * 0.75;
      mi.life = 14 + Math.random() * 22;
      mi.age = randomAge ? Math.random() * mi.life : 0;
      mi.alpha = 0.4 + Math.random() * 0.7;
      mi.rot = gauss() * 0.05;
      mi.rotV = gauss() * 0.012;
      mi.flow = Math.random() * 10;
      mi.mesh.material.setFloat("uSeed", Math.random() * 40);
      mi.mesh.material.setFloat("uEdge", 0.95); // edge fully dissolved
    }
    function mistIndoors(x, z) {
      return (x > 1.6 && x < 13.4 && z > 1.6 && z < 15.4) ||
        (x > 15.6 && x < 22.4 && z > 2.6 && z < 15.4) ||
        (x > 12.6 && x < 16.4 && z > 9.4 && z < 11.6);
    }
    var mists = [];
    for (var mii = 0; mii < 20; mii++) {
      var mm = atmoPuff([0.66, 0.7, 0.76], [0.8, 0.83, 0.88]);
      var mi0 = { mesh: mm };
      mistSpawn(mi0, true);
      mists.push(mi0);
    }
    // heat shimmer above the fire: air itself, barely there
    var hazes = [];
    for (var hzi = 0; hzi < 3; hzi++) {
      var hz = atmoPuff([0.85, 0.72, 0.6], [0.9, 0.84, 0.78]);
      hazes.push({ mesh: hz, age: Math.random() * 2,
        life: 1.4 + Math.random() * 1.4, x: CAMP.cx, y: 1.2,
        z: CAMP.cz, flow: Math.random() * 10 });
    }
    var mistLevel = 0;
    scene.fogMode = 2; // EXP2: distance itself has air in it
    scene.fogDensity = 0.004;
    scene.fogColor = new Color3(0.4, 0.44, 0.5);
    var emberM2 = mat("physEmberFly", 1, 0.5, 0.1);
    emberM2.emissiveColor = new Color3(1, 0.42, 0.06);
    var embers = [];
    for (var emi = 0; emi < 14; emi++) {
      var em = ball("physEmberFly", 0.03, CAMP.cx, 0.8, CAMP.cz, emberM2, false);
      embers.push({ mesh: em, age: Math.random() * 2,
        life: 0.8 + Math.random() * 1.8, x: CAMP.cx, y: 0.8,
        z: CAMP.cz, vx: 0, vy: 1, vz: 0 });
    }
    // insects: steered by odor, light, wind and people (v5.10).
    // Each carries position/velocity and a wandering anchor near
    // what attracts it; Brownian jitter + random darts + perching
    // on walls. No orbit exists to repeat.
    var insectM = mat("physInsect", 0.08, 0.07, 0.06);
    var INSECT_HOME = {
      kitchen: { attract: [10.6, 1.35, 13.1], spread: 0.95,
        bounds: [8.85, 11.65, 12.75, 14.75] },
      bath: { attract: [3.4, 1.45, 12.9], spread: 0.8,
        bounds: [2.25, 11.65, 4.95, 14.75] },
      camp: { attract: [CAMP.cx, 1.7, CAMP.cz], spread: 1.9,
        bounds: [22.5, 2.5, 33.5, 15.5] }
    };
    var insects = [];
    for (var ini = 0; ini < 18; ini++) {
      var home = ini < 7 ? "kitchen" : ini < 12 ? "bath" : "camp";
      var ha = INSECT_HOME[home].attract;
      var ins = ball("physInsect", 0.025, ha[0], ha[1], ha[2],
        insectM, true);
      insects.push({ mesh: ins, home: home,
        x: ha[0] + gauss() * 0.5, y: ha[1] + gauss() * 0.3,
        z: ha[2] + gauss() * 0.5, vx: 0, vy: 0, vz: 0,
        ax: ha[0], ay: ha[1], az: ha[2],
        mode: "fly", timer: expWait(4), speed: 0.7 + Math.random() * 0.7 });
    }
    // dust motes drifting in the living-room light
    var moteM = alphaMat("physMote", 0.95, 0.9, 0.8, 0.5);
    var motes = [];
    for (var moi = 0; moi < 22; moi++) {
      var mo = ball("physMote", 0.014, 8.6, 1.5, 9, moteM, false);
      motes.push({ mesh: mo,
        x: 5.6 + Math.random() * 7, y: 0.4 + Math.random() * 2.3,
        z: 7 + Math.random() * 4, vx: 0, vy: 0, vz: 0,
        settle: 0.008 + Math.random() * 0.03 });
    }
    // falling leaves outside (air resistance + wind swirl)
    var leafM = mat("physLeaf", 0.45, 0.32, 0.14);
    leafM.backFaceCulling = false;
    var leaves = [];
    for (var lfi = 0; lfi < 9; lfi++) {
      var lf = plane("physLeaf", 0.07 + Math.random() * 0.05,
        0.09 + Math.random() * 0.06, 0, 2, 0, leafM);
      leaves.push({ mesh: lf, x: 0, y: -1, z: 0, vx: 0, vy: 0, vz: 0,
        rx: Math.random() * 3, ry: Math.random() * 3,
        rz: Math.random() * 3, avx: 0, avy: 0, avz: 0,
        term: 0.32 + Math.random() * 0.38, rest: Math.random() * 6 });
    }
    // puddles + wet ground outside
    var puddleM = alphaMat("physPuddle", 0.4, 0.52, 0.62, 0.55);
    puddleM.specularColor = new Color3(0.9, 0.95, 1);
    puddleM.specularPower = 128;
    var puddles = [[7, 16.4, 1.6], [18, 16.3, 2.0], [26, 13.8, 1.4],
      [14.6, 5, 1.2], [24.5, 17.2, 1.1], [4.5, 16.9, 0.9]
    ].map(function (pd) {
      // v5.10: water finds its own outline -- rim radius is a
      // random walk around the circle, never a true disc, and
      // each puddle fills/dries at its own level
      var m = MeshBuilder.CreateCylinder("physPuddle" + (++seq),
        { height: 0.012, diameter: pd[2], tessellation: 26 }, scene);
      var pos = m.getVerticesData("position");
      var rim = [], rv = 1;
      for (var ri2 = 0; ri2 < 26; ri2++) {
        rv = clamp(rv + gauss() * 0.16, 0.62, 1.38);
        rim.push(rv);
      }
      for (var vi = 0; vi < pos.length / 3; vi++) {
        var vx = pos[vi * 3], vz = pos[vi * 3 + 2];
        var rr = Math.hypot(vx, vz);
        if (rr > pd[2] * 0.2) {
          var ai = Math.floor(((Math.atan2(vz, vx) + Math.PI) /
            (Math.PI * 2)) * 26) % 26;
          pos[vi * 3] = vx * rim[ai];
          pos[vi * 3 + 2] = vz * rim[ai];
        }
      }
      m.setVerticesData("position", pos);
      m.position.copyFrom(P(pd[0], 0.012, pd[1]));
      m.rotation.y = Math.random() * Math.PI * 2;
      m.material = puddleM; m.isPickable = false;
      m.receiveShadows = true;
      m.metadata = { noReflect: true, neverGhost: true };
      groups["1F"].push(m);
      return { mesh: m, level: Math.random() * 0.45,
        grow: 0.75 + Math.random() * 0.55,
        squash: 0.65 + Math.random() * 0.5 };
    });
    var wetM = speckleMat("physWetGround", 0.16, 0.14, 0.11, 0.1,
      "blotch");
    var wetGround = plane("physWetGround", 30, 13, 17.5, 0.008, 9, wetM,
      Math.PI / 2);
    wetGround.receiveShadows = true;
    // ash flakes blown off the bonfire by the wind
    var ashM = alphaMat("physAsh", 0.78, 0.76, 0.72, 0.75);
    ashM.backFaceCulling = false;
    var ashes = [];
    for (var asi = 0; asi < 14; asi++) {
      var ash = plane("physAsh", 0.025 + Math.random() * 0.03,
        0.035 + Math.random() * 0.04, CAMP.cx, 1, CAMP.cz, ashM);
      ashes.push({ mesh: ash, age: Math.random() * 10,
        life: 7 + Math.random() * 11, x: CAMP.cx, y: 1, z: CAMP.cz,
        vx: 0, vy: 0.5, vz: 0, rx: Math.random() * 3,
        ry: Math.random() * 3, rz: Math.random() * 3,
        avx: 0, avy: 0, avz: 0, settle: 0.14 + Math.random() * 0.22 });
    }
    // cleaned spot: a pale dust-free patch where someone cleaned,
    // slowly re-dusting over life-hours
    var cleanM = speckleMat("physCleanSpot", 0.88, 0.84, 0.74, 0,
      "blotch");
    var cleanPatch = plane("physCleanSpot", 1.5, 1.5, 8.6, 0.022, 9,
      cleanM, Math.PI / 2);
    cleanPatch.receiveShadows = true;
    if (S.cleanSpot == null) S.cleanSpot = 0;
    if (S.doorCreaks == null) S.doorCreaks = 0;
    if (S.bookShifts == null) S.bookShifts = 0;
    var lastRoom = {};
    // static spark flash
    var sparkM = mat("physSpark", 0.8, 0.9, 1);
    sparkM.emissiveColor = new Color3(0.75, 0.85, 1);
    var spark = solidBox("physSpark", 0.02, 0.16, 0.02, 8, 1, 9, sparkM);
    spark.setEnabled(false);
    var sparkUntil = 0, dripState = { y: 1.1, vy: 0, wait: 4 };
    function outside() {
      var w = effectiveWeather() || {};
      return { temp: w.temperature == null ? 8 : w.temperature,
        humidity: w.humidity == null ? 55 : w.humidity,
        code: w.weatherCode == null ? 0 : w.weatherCode };
    }
    // ---- principles (Shoma 2026-12-13): phenomena are derived
    // from state quantities, not staged. Saturation vapour
    // pressure (Magnus), dew point, evaporation driving force
    // (vapour-pressure deficit x wind), glass temperature as the
    // mean of in/out air, mold/rust rate laws in humidity x
    // temperature, logistic insect population, triboelectric
    // charge vs humidity leakage, combustion vs wind/oxygen.
    function satVapour(t) { return 6.112 * Math.exp(17.67 * t / (t + 243.5)); }
    function dewPoint(t, rh) {
      var a = Math.log(Math.max(0.01, rh / 100)) + 17.67 * t / (t + 243.5);
      return 243.5 * a / (17.67 - a);
    }
    function evapRate(t, rh, wind) { // relative, 0..~2
      return Math.max(0, satVapour(t) * (1 - rh / 100)) / 12 *
        (0.55 + wind);
    }
    function isRaining() {
      if (labState.rainForce) return true;
      var c = outside().code;
      return (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
    }
    // analytic absence catch-up (called once, capped by caller hours)
    function catchUp(realSec) {
      var h = Math.min(12, realSec / 3600), out = outside();
      Object.keys(S.rooms).forEach(function (r) {
        var q = S.rooms[r], rm = lifeState.rooms[r];
        q.humidity += (out.humidity - q.humidity) * (1 - Math.exp(-h / 6));
        if (r === "bath") q.humidity = Math.min(92, q.humidity + h * 1.2);
        q.temp += ((r === "camp" ? out.temp : out.temp + 9) - q.temp) *
          (1 - Math.exp(-h / 8));
        if (q.humidity > 65) q.mold = clamp(q.mold + h * 0.55, 0, 100);
        q.rust = clamp(q.rust + h * 0.08 * q.humidity / 60, 0, 100);
        q.wear = clamp(q.wear + h * 0.05, 0, 100);
        q.web = clamp(q.web + h * 0.3, 0, 100);
        if (rm && rm.odor > 55) q.window = 1;
      });
      S.candle = Math.max(0.06, S.candle - h * 0.035);
      S.fuel = Math.max(0.12, S.fuel - h * 0.05);
      S.waterBath = clamp(S.waterBath - h * 0.01, 0.3, 0.95);
      S.foodSpoil = clamp(S.foodSpoil + h * 1.4, 0, 100);
      S.puddle = clamp(S.puddle + (isRaining() ? h * 0.2 : -h * 0.06), 0, 1);
      S.wet = clamp(S.wet + (isRaining() ? h * 0.25 : -h * 0.05), 0, 1);
    }
    // 1Hz simulation. dtReal real seconds, dtLife life seconds.
    function tick(dtReal, dtLife, occupied) {
      if (dtReal > 5) { dtLife *= 5 / dtReal; dtReal = 5; }
      var out = outside();
      var daylight = envState && envState.daylight != null
        ? envState.daylight : 0.5;
      var hLife = dtLife / 3600, hReal = dtReal / 3600;
      // wind itself is updated per frame (updateWind): OU base +
      // gust impulses + wandering direction, no period at all
      S.wallHeat += (daylight - S.wallHeat) * Math.min(1, dtReal / 1800);
      var acts = {};
      Object.keys(LIFE_BEDS).forEach(function (k) {
        var a = lifePersonObj(k)._act;
        if (a && a.phase === "do") acts[a.kind] = a.room || lifeRoomOf(lifePersonObj(k));
      });
      var meanTemp = 0, meanHum = 0, roomCount = 0;
      Object.keys(S.rooms).forEach(function (r) {
        if (r === "camp") return;
        meanTemp += S.rooms[r].temp; meanHum += S.rooms[r].humidity;
        roomCount++;
      });
      meanTemp /= roomCount; meanHum /= roomCount;
      Object.keys(S.rooms).forEach(function (r) {
        var q = S.rooms[r], rm = lifeState.rooms[r] || { odor: 0, dust: 0 };
        if (r !== "camp") { // conduction/diffusion through walls
          q.temp += (meanTemp - q.temp) * dtReal * 0.002;
          q.humidity += (meanHum - q.humidity) * dtReal * 0.002;
        }
        var occ = occupied[r] || 0;
        // window opening: smelly or humid rooms get aired out
        var wantOpen = (rm.odor > 52 || q.humidity > 82) ? 1
          : (rm.odor < 26 && q.humidity < 66) ? 0 : q.window;
        q.window += (wantOpen - q.window) * Math.min(1, dtReal / 6);
        var vent = 0.12 + q.window * 2.2; // air changes, relative
        // temperature: outside + sun through glass + wall heat
        // storage + occupants + bonfire (camp) + lamps, vented
        var target = r === "camp"
          ? out.temp + daylight * 3 + S.fuel * 9
          : out.temp + 8.5 + daylight * 2.2 + S.wallHeat * 2.4 +
            occ * 0.7 + (r === "kitchen" && acts.eat ? 1.6 : 0) +
            (r === "bath" && occ ? 1.2 : 0);
        q.temp += (target - q.temp) *
          (1 - Math.exp(-dtReal * (0.004 + vent * 0.01)));
        if (q.window > 0.05 && r !== "camp")
          q.temp += (out.temp - q.temp) * q.window * dtReal * 0.004;
        // humidity: occupants, cooking, bath water, evaporation;
        // ventilation toward outside humidity
        var src = occ * 1.1 + (r === "bath" ? S.waterBath * 2.4 : 0) +
          (r === "kitchen" && acts.eat ? 3.2 : 0) +
          (r === "kitchen" ? S.foodSpoil * 0.012 : 0);
        q.humidity += src * hLife * 3;
        q.humidity += (out.humidity - q.humidity) *
          (1 - Math.exp(-dtReal * (0.003 + vent * 0.012)));
        q.humidity = clamp(q.humidity, 18, 97);
        // condensation: humid room air on cold glass (frost < 2C out)
        // condensation iff glass temp (mean of in/out, sun-warmed
        // by day -> morning thick, noon gone) is below dew point
        var glassTemp = (q.temp + out.temp) / 2 + daylight * 5;
        var dp = dewPoint(q.temp, q.humidity);
        q.dewPoint = dp; q.glassTemp = glassTemp;
        var condRate = (dp - glassTemp) * 0.006;
        q.cond = clamp(q.cond + condRate * dtReal, 0, 1);
        // mold / rust / wear / cobweb: slow life-clock growth,
        // cleaning in the room reverses them
        var cleaning = acts.clean === r;
        // mold: growth only above ~65% RH, fastest near 25C;
        // rust: oxidation rate rises with humidity and warmth
        var moldRate = r === "camp" ? 0
          : Math.max(0, (q.humidity - 65) / 35) *
            Math.exp(-Math.pow(q.temp - 25, 2) / 180) * 2.2;
        q.mold = clamp(q.mold + (moldRate - 0.08) * hLife * 10, 0, 100);
        q.rust = clamp(q.rust + Math.pow(q.humidity / 100, 2) *
          (0.4 + Math.max(0, q.temp) / 30) * 0.16 * hLife * 10, 0, 100);
        q.wear = clamp(q.wear + (occ * 0.05 + rm.dust * 0.0006) * hLife * 10, 0, 100);
        q.web = clamp(q.web + (occ ? -0.6 : 0.22) * hLife * 10, 0, 100);
        if (cleaning) {
          q.mold = clamp(q.mold - dtReal * 1.6, 0, 100);
          q.rust = clamp(q.rust - dtReal * 0.5, 0, 100);
          q.wear = clamp(q.wear - dtReal * 0.35, 0, 100);
          q.web = clamp(q.web - dtReal * 3, 0, 100);
          q.humidity = clamp(q.humidity - dtReal * 0.25, 18, 97);
        }
        if (q.mold > 45) rm.odor = Math.min(100, rm.odor + dtReal * 0.02);
      });
      // candle burns down (life clock), replaced when spent
      S.candle -= hLife * 0.16 *
        (1 + S.rooms.kitchen.window * S.wind * 0.8);
      if (S.candle <= 0.05) { S.candle = 1; S.candleCount++; }
      // bonfire fuel: burns, someone at camp refuels when low
      S.fuel = clamp(S.fuel - (hReal * 0.55 + hLife * 0.012) *
        (0.75 + S.wind * 0.7) * (isRaining() ? 1.5 : 1), 0.08, 1);
      if (S.fuel < 0.3 && (occupied.camp || 0) > 0) {
        S.fuel = 1; S.refuels++;
      }
      // water: faucet while drinking / toilet / eating; levels,
      // drainage, evaporation into bath humidity
      var pouring = acts.drink ? "bath" : acts.toilet ? "bath"
        : acts.eat ? "kitchen" : null;
      S.faucet = pouring || 0;
      if (pouring === "bath") S.waterSink = clamp(S.waterSink + dtReal * 0.25, 0, 1);
      else S.waterSink = clamp(S.waterSink - dtReal * 0.12, 0, 1);
      if ((occupied.bath || 0) > 0)
        S.waterBath = clamp(S.waterBath + dtReal * 0.008, 0.3, 0.95);
      else S.waterBath = clamp(S.waterBath - dtReal * 0.0015, 0.42, 0.95);
      // food spoilage + fridge compressor cycle
      S.fridgeOn = S.fridgeTemp > 5 ? 1 : S.fridgeTemp < 3 ? 0 : S.fridgeOn;
      S.fridgeTemp += (S.fridgeOn ? -dtReal * 0.05 : dtReal * 0.035);
      S.foodSpoil = clamp(S.foodSpoil +
        hLife * (S.fridgeTemp > 6 ? 6 : 1.1), 0, 100);
      if (acts.eat) S.foodSpoil = clamp(S.foodSpoil - dtReal * 2.2, 0, 100);
      if (S.foodSpoil > 70)
        lifeState.rooms.kitchen.odor =
          Math.min(100, lifeState.rooms.kitchen.odor + dtReal * 0.05);
      // rain puddles + wet ground, drying by sun / warmth
      var rain = isRaining();
      var evap = evapRate(out.temp + daylight * 6, out.humidity, S.wind);
      S.evap = evap;
      S.puddle = clamp(S.puddle + dtReal * (rain ? 0.01
        : -0.0022 * evap), 0, 1);
      S.wet = clamp(S.wet + dtReal * (rain ? 0.014
        : -0.0016 * evap), 0, 1);
      S.waterBath = clamp(S.waterBath - dtReal * 0.0006 *
        evapRate(S.rooms.bath.temp, S.rooms.bath.humidity, 0.2), 0.3, 0.95);
      // static electricity: dry air + walking charges, discharge
      Object.keys(LIFE_BEDS).forEach(function (k) {
        var p = lifePersonObj(k), room = lifeRoomOf(p);
        var hum = room && S.rooms[room] ? S.rooms[room].humidity : 50;
        var moving = (p.speedCur || 0) > 0.15;
        if (moving && hum < 48)
          S.staticCharge[k] = clamp(S.staticCharge[k] +
            dtReal * (48 - hum) * 0.09, 0, 100);
        else S.staticCharge[k] = clamp(S.staticCharge[k] -
          dtReal * (hum > 65 ? 6 : 1.2), 0, 100);
        if (S.staticCharge[k] > 82 && Math.random() < dtReal * 0.5) {
          S.staticCharge[k] = 0; S.sparks++;
          spark.position.copyFrom(P(p.x, 1.0, p.z));
          spark.setEnabled(true);
          sparkUntil = performance.now() + 140;
          if (typeof sePlay === "function")
            sePlay("generic", p.x, p.z, 0.25, 160);
        }
      });
      // insects: logistic population toward a carrying capacity
      // set by odor/food/temperature; window lets them in
      if (!S.insectPop) S.insectPop = { kitchen: 2, bath: 1, camp: 3 };
      var capK = { kitchen: clamp((lifeState.rooms.kitchen.odor +
            S.foodSpoil) / 22, 0, 7) * (0.35 + S.rooms.kitchen.window * 0.65) *
            clamp(S.rooms.kitchen.temp / 22, 0.2, 1.2),
        bath: clamp(S.rooms.bath.humidity / 20, 0, 5),
        camp: 2 + S.fuel * 4 };
      Object.keys(capK).forEach(function (k) {
        var pop = S.insectPop[k];
        S.insectPop[k] = clamp(pop + pop * (1 - pop / Math.max(0.1, capK[k])) *
          dtReal * 0.02 + (capK[k] > pop ? dtReal * 0.01 : -dtReal * 0.02),
          0, 8);
      });
      // cleaned spot follows the cleaner, then re-dusts slowly
      Object.keys(LIFE_BEDS).forEach(function (k) {
        var p = lifePersonObj(k), a = p._act;
        if (a && a.kind === "clean" && a.phase === "do") {
          S.cleanSpot = Math.min(1, S.cleanSpot + dtReal * 0.25);
          cleanPatch.position.copyFrom(P(p.x, 0.022, p.z));
        }
        // door creak when a person crosses into another room
        var room = lifeRoomOf(p);
        if (room && lastRoom[k] && room !== lastRoom[k] &&
            room !== "camp" && lastRoom[k] !== "camp") {
          S.doorCreaks++;
          if (typeof sePlay === "function")
            sePlay("creak", p.x, p.z, 0.32, 900);
        }
        if (room) lastRoom[k] = room;
      });
      S.cleanSpot = Math.max(0, S.cleanSpot - dtReal * 0.0012);
      cleanM.alpha = S.cleanSpot * 0.34;
      // books and small props creep millimetres when people pass
      // or a fight shakes the room; displacement accumulates
      if (typeof physItems !== "undefined") physItems.forEach(function (it) {
        if (!it.rest || it.held) return;
        Object.keys(LIFE_BEDS).forEach(function (k) {
          var p = lifePersonObj(k);
          var d = Math.hypot(it.x - p.x, it.z - p.z);
          if (d < 1.1 && (p.speedCur || 0) > 0.3 &&
              Math.random() < dtReal * 0.35) {
            it.x += (Math.random() - 0.5) * 0.006;
            it.z += (Math.random() - 0.5) * 0.006;
            it.ax += (Math.random() - 0.5) * 0.01;
            S.bookShifts++;
            if (typeof syncPhysMesh === "function") syncPhysMesh(it);
          }
        });
      });
      syncVisuals();
    }
    function syncVisuals() {
      var bath = S.rooms.bath, kitchen = S.rooms.kitchen;
      moldMats.forEach(function (m) {
        m.alpha = (0.04 + Math.max(bath.mold, kitchen.mold) / 100 *
          0.55) * m._patchFactor;
      });
      rustMats.forEach(function (m) {
        m.alpha = (0.05 + Math.max(bath.rust, kitchen.rust) / 100 *
          0.5) * m._patchFactor;
      });
      peelMats.forEach(function (m) {
        m.alpha = (0.04 + S.rooms.living.wear / 100 * 0.45) *
          m._patchFactor;
      });
      webMats.forEach(function (m) {
        m.alpha = (0.03 + S.rooms.secret.web / 100 * 0.34) *
          m._patchFactor;
      });
      // condensation is per window: each room's own dew state,
      // frost drawing when it is freezing outside
      var freezing = outside().temp < 2;
      Object.keys(sashes).forEach(function (r) {
        var sh = sashes[r], q = S.rooms[r];
        sh.condMat.alpha = 0.03 + q.cond * 0.5;
        sh.condMat.diffuseTexture = freezing ? sh.frostTex : sh.dewTex;
        sh.condMat.diffuseColor = freezing
          ? new Color3(0.94, 0.97, 1) : new Color3(0.85, 0.92, 0.97);
      });
      Object.keys(sashes).forEach(function (r) {
        var sh = sashes[r], open = S.rooms[r].window;
        if (sh.axis === "x") sh.node.position.x = sh.baseX - open * sh.slide;
        else sh.node.position.z = sh.baseZ + open * sh.slide;
      });
      var ch = 0.16 * S.candle;
      candleMesh.scaling.y = Math.max(0.08, S.candle);
      candleMesh.position.y = 0.77 + ch / 2;
      candleFlame.position.y = 0.79 + ch;
      waxPool.scaling.set(1 + (1 - S.candle) * 0.7, 1,
        1 + (1 - S.candle) * 0.7);
      streamBath.setEnabled(S.faucet === "bath");
      streamKitchen.setEnabled(S.faucet === "kitchen");
      sinkWater.position.y = 0.855 + S.waterSink * 0.035;
      sinkWater.scaling.set(0.4 + S.waterSink * 0.6, 1,
        0.4 + S.waterSink * 0.6);
      tubWater.position.y = 0.4 + S.waterBath * 0.22;
      puddles.forEach(function (pd) {
        var fill = clamp((S.puddle - pd.level) /
          Math.max(0.1, 1 - pd.level), 0, 1);
        var s = (0.18 + fill * 0.9) * pd.grow;
        pd.mesh.scaling.set(s, 1, s * pd.squash);
        pd.mesh.setEnabled(fill > 0.02);
      });
      puddleM.alpha = 0.2 + S.puddle * 0.45;
      wetM.alpha = S.wet * 0.34;
    }
    // per-frame visuals (v5.10): every mover is a small stateful
    // stochastic system -- born, steered by forces, dead, reborn
    // elsewhere. No phase, no orbit, no loop to recognise.
    var candleFlick = 0.9, candleLean = 0, duckBob = 0, duckTilt = 0;
    function spawnSmoke(sm, preAge) {
      sm.life = 6 + Math.random() * 6;
      sm.age = preAge ? Math.random() * sm.life : 0;
      var a = Math.random() * Math.PI * 2, r = Math.random() * 0.3;
      sm.x = CAMP.cx + Math.cos(a) * r;
      sm.z = CAMP.cz + Math.sin(a) * r;
      sm.y = 1.25 + Math.random() * 0.35;
      sm.vx = gauss() * 0.08; sm.vz = gauss() * 0.08;
      sm.vy = (0.5 + Math.random() * 0.45) * (0.5 + S.fuel * 0.7);
      sm.tx = 0; sm.tz = 0;
      sm.size = 0.32 + Math.random() * 0.25;
      if (preAge) { // scatter the first frame through its life
        var u = sm.age / sm.life, wv = windVec(1);
        sm.y += u * 2.6;
        sm.x += wv[0] * u * 2.2; sm.z += wv[1] * u * 2.2;
        sm.size += u * 1.3;
      }
    }
    function spawnEmber(em) {
      em.life = 0.7 + Math.random() * 1.9; em.age = 0;
      em.x = CAMP.cx + gauss() * 0.16; em.z = CAMP.cz + gauss() * 0.16;
      em.y = 0.55 + Math.random() * 0.3;
      em.vx = gauss() * 0.35; em.vz = gauss() * 0.35;
      em.vy = 0.9 + Math.random() * 1.5 * (0.4 + S.fuel);
    }
    function spawnAsh(ash, preAge) {
      ash.life = 7 + Math.random() * 11;
      ash.age = preAge ? Math.random() * ash.life : 0;
      ash.x = CAMP.cx + gauss() * 0.25;
      ash.z = CAMP.cz + gauss() * 0.25;
      ash.y = 0.9 + Math.random() * 0.5;
      ash.vx = gauss() * 0.15; ash.vz = gauss() * 0.15;
      ash.vy = 0.5 + Math.random() * 0.8;
      ash.avx = gauss() * 2; ash.avy = gauss() * 2; ash.avz = gauss() * 2;
      if (preAge) {
        var wv = windVec(1), u = ash.age / ash.life;
        ash.x += wv[0] * u * 4; ash.z += wv[1] * u * 4;
        ash.y += Math.sin(u * Math.PI) * 1.1;
      }
    }
    function spawnSteam(st, preAge) {
      st.life = 2.2 + Math.random() * 3.2;
      st.age = preAge ? Math.random() * st.life : 0;
      var base = st.bath ? [3.05, 11.95] : [9.5, 11.75];
      st.x = base[0] + gauss() * 0.22; st.z = base[1] + gauss() * 0.16;
      st.y = st.bath ? 0.72 : 0.98;
      st.vx = gauss() * 0.03; st.vz = gauss() * 0.03;
      st.vy = 0.22 + Math.random() * 0.25;
      st.size = 0.2 + Math.random() * 0.18;
      if (preAge) st.y += (st.age / st.life) * 0.8;
    }
    function spawnLeaf(lf) {
      // drop from a random point of canopy / open sky, never the
      // same tree twice in a row by construction
      for (var tries = 0; tries < 12; tries++) {
        lf.x = -3 + Math.random() * 40;
        lf.z = -2 + Math.random() * 22;
        var inHouse = lf.x > 1.5 && lf.x < 22.5 &&
          lf.z > 1.5 && lf.z < 15.5;
        if (!inHouse) break;
      }
      lf.y = 2.4 + Math.random() * 2.2;
      lf.vx = gauss() * 0.1; lf.vz = gauss() * 0.1; lf.vy = 0;
      lf.avx = gauss() * 1.6; lf.avy = gauss() * 1.6;
      lf.avz = gauss() * 1.6;
      lf.rest = 0;
    }
    function frame(dt, now) {
      if (dt <= 0) dt = 0.016;
      if (dt > 0.05) dt = 0.05;
      updateWind(dt);
      var wv = windVec(1);
      var daylight = envState && envState.daylight != null
        ? envState.daylight : 0.5;
      // ---- insects: odor/light anchor + Brownian jitter + darts
      // + people avoidance + wind + perching. Trajectory is a
      // stochastic process; it cannot close into a loop.
      var pop = S.insectPop || { kitchen: 2, bath: 1, camp: 3 };
      var peoplePos = Object.keys(LIFE_BEDS).map(function (k) {
        var p = lifePersonObj(k); return [p.x, p.z];
      });
      insects.forEach(function (ins, i) {
        var n = Math.round(pop[ins.home]);
        var idx = ins.home === "kitchen" ? i
          : ins.home === "bath" ? i - 7 : i - 12;
        ins.mesh.setEnabled(idx < n);
        if (idx >= n) return;
        var H = INSECT_HOME[ins.home], b = H.bounds;
        ins.timer -= dt;
        if (ins.mode === "rest") {
          ins.x += gauss() * 0.0015; ins.y += gauss() * 0.0015;
          if (ins.timer <= 0) {
            ins.mode = "fly"; ins.timer = expWait(4.5);
            ins.vx = gauss() * 0.9; ins.vy = 0.3 + Math.random() * 0.5;
            ins.vz = gauss() * 0.9;
          }
        } else {
          if (ins.timer <= 0) {
            ins.timer = expWait(4.5);
            if (Math.random() < 0.3) {
              // perch: pick a wall point and go sit on it
              ins.mode = "perch";
              var side = Math.floor(Math.random() * 4);
              ins.ax = side === 0 ? b[0] : side === 1 ? b[2]
                : b[0] + Math.random() * (b[2] - b[0]);
              ins.az = side === 2 ? b[1] : side === 3 ? b[3]
                : b[1] + Math.random() * (b[3] - b[1]);
              ins.ay = 0.6 + Math.random() * 1.9;
            } else {
              ins.mode = "fly";
              // new anchor near what attracts it: food odor in the
              // kitchen, humidity in the bath, firelight at camp
              // (tighter to the light after dark)
              var spread = H.spread * (ins.home === "camp"
                ? 0.55 + daylight * 0.8 : 1);
              ins.ax = H.attract[0] + gauss() * spread;
              ins.ay = H.attract[1] + gauss() * 0.45;
              ins.az = H.attract[2] + gauss() * spread;
            }
          }
          var k = ins.mode === "perch" ? 5.5 : 2.1;
          ins.vx += (ins.ax - ins.x) * k * dt;
          ins.vy += (ins.ay - ins.y) * k * dt;
          ins.vz += (ins.az - ins.z) * k * dt;
          // Brownian wing jitter
          var jit = ins.mode === "perch" ? 0.25 : 1.55;
          ins.vx += gauss() * jit * Math.sqrt(dt);
          ins.vy += gauss() * jit * 0.8 * Math.sqrt(dt);
          ins.vz += gauss() * jit * Math.sqrt(dt);
          // sudden dart
          if (ins.mode === "fly" && Math.random() < dt * 0.4) {
            var da = Math.random() * Math.PI * 2,
              dp = 0.7 + Math.random() * 1.1;
            ins.vx += Math.cos(da) * dp;
            ins.vz += Math.sin(da) * dp;
            ins.vy += gauss() * 0.6;
          }
          // wind carries the camp ones; indoor draft is weaker
          var windK = ins.home === "camp" ? 0.85
            : 0.1 + (S.rooms[ins.home] ?
              S.rooms[ins.home].window * 0.35 : 0);
          ins.vx += (wv[0] * windK - ins.vx) * dt * 0.35;
          ins.vz += (wv[1] * windK - ins.vz) * dt * 0.35;
          // people are moving obstacles: veer away
          peoplePos.forEach(function (pp) {
            var dx = ins.x - pp[0], dz = ins.z - pp[1];
            var d = Math.hypot(dx, dz);
            if (d < 0.85 && d > 0.001) {
              var push = (0.85 - d) * 7 * dt;
              ins.vx += dx / d * push; ins.vz += dz / d * push;
              ins.vy += push * 0.4;
            }
          });
          // fire heat: camp insects keep out of the flame core
          if (ins.home === "camp") {
            var fx = ins.x - CAMP.cx, fz = ins.z - CAMP.cz;
            var fd = Math.hypot(fx, fz);
            if (fd < 0.62 && ins.y < 1.7 && fd > 0.001) {
              ins.vx += fx / fd * dt * 5;
              ins.vz += fz / fd * dt * 5;
              ins.vy += dt * 3;
            }
          }
          var damp = Math.exp(-dt * (ins.mode === "perch" ? 3.2 : 1.5));
          ins.vx *= damp; ins.vy *= damp; ins.vz *= damp;
          var sp = Math.hypot(ins.vx, ins.vy, ins.vz);
          var maxSp = 1.15 * ins.speed + (ins.mode === "fly" ? 0.7 : 0);
          if (sp > maxSp) {
            ins.vx *= maxSp / sp; ins.vy *= maxSp / sp;
            ins.vz *= maxSp / sp;
          }
          ins.x += ins.vx * dt; ins.y += ins.vy * dt;
          ins.z += ins.vz * dt;
          // soft walls / floor / ceiling
          if (ins.x < b[0]) { ins.x = b[0]; ins.vx = Math.abs(ins.vx) * 0.6; }
          if (ins.x > b[2]) { ins.x = b[2]; ins.vx = -Math.abs(ins.vx) * 0.6; }
          if (ins.z < b[1]) { ins.z = b[1]; ins.vz = Math.abs(ins.vz) * 0.6; }
          if (ins.z > b[3]) { ins.z = b[3]; ins.vz = -Math.abs(ins.vz) * 0.6; }
          ins.y = clamp(ins.y, 0.25, 2.75);
          if (ins.mode === "perch" &&
              Math.hypot(ins.ax - ins.x, ins.ay - ins.y,
                ins.az - ins.z) < 0.07) {
            ins.mode = "rest"; ins.timer = 2 + expWait(7);
            ins.vx = ins.vy = ins.vz = 0;
          }
        }
        ins.mesh.position.copyFrom(P(ins.x, ins.y, ins.z));
      });
      // ---- smoke: wisps with no outline, swaying in the wind.
      // Density lives in the shader's fractal noise; the flow
      // uniform drags the noise with the wind state, so a gust
      // visibly tears the column sideways and it re-forms.
      smokes.forEach(function (sm) {
        if (sm.age >= sm.life) spawnSmoke(sm, false);
        sm.age += dt;
        var u = sm.age / sm.life;
        sm.tx = ou(sm.tx, 0, 1.6, 0.2, dt);
        sm.tz = ou(sm.tz, 0, 1.6, 0.2, dt);
        var buoy = (0.5 + S.fuel * 0.45) * (1 - u * 0.5);
        sm.vy += (buoy - sm.vy) * dt * 0.8;
        sm.vx += (wv[0] * (0.3 + u * 1.05) + sm.tx - sm.vx) * dt * 0.55;
        sm.vz += (wv[1] * (0.3 + u * 1.05) + sm.tz - sm.vz) * dt * 0.55;
        sm.x += sm.vx * dt; sm.y += sm.vy * dt; sm.z += sm.vz * dt;
        sm.size += dt * (0.4 + u * 0.55);
        sm.rotV = ou(sm.rotV, 0, 2.2, 0.14, dt);
        sm.rot += sm.rotV * dt;
        sm.flow += dt * (0.25 + S.wind * 0.5);
        var fade = Math.sin(Math.PI * clamp(u, 0, 1));
        var sc = sm.size * (0.4 + fade * 0.9);
        sm.mesh.position.copyFrom(P(sm.x, sm.y, sm.z));
        // elongated along its travel, leaning with the wind;
        // thin alpha -- many wisps overlap into one smoke
        setAtmo(sm.mesh, sc * 0.92, sc * (1.15 + u * 0.5),
          sm.rot + clamp(wv[0] * 0.35, -0.5, 0.5),
          fade * sm.alpha * (0.15 + S.fuel * 0.3) *
            (daylight * 0.4 + 0.6),
          sm.flow * (0.4 + wv[0] * 0.5), -sm.flow * 0.55,
          (1 - u) * S.fuel * 0.5);
        sm.mesh.setEnabled(S.fuel > 0.1);
      });
      // ---- atmosphere: mist level from humidity x cold x dark,
      // fog density follows, mist sheets drift and wrap
      var outA = outside();
      var mistTarget = clamp((outA.humidity - 70) / 30, 0, 1) *
        clamp((15 - outA.temp) / 15, 0.12, 1) *
        (1 - daylight * 0.55) + (isRaining() ? 0.22 : 0);
      mistLevel += (clamp(mistTarget, 0, 1) - mistLevel) *
        Math.min(1, dt * 0.05);
      // distance haze stays gentle; the mist itself is the
      // outdoor wisps below, interiors are not fogged
      scene.fogDensity = Math.min(0.0045, 0.0016 + mistLevel * 0.0045 +
        (isRaining() ? 0.0018 : 0)); // v5.14 cap: fog must not white out the frame
      scene.fogColor.set(
        0.05 + daylight * 0.38, 0.06 + daylight * 0.42,
        0.09 + daylight * 0.46); // v5.15: fog cap below white
      mists.forEach(function (mi) {
        mi.age += dt;
        if (mi.age >= mi.life) mistSpawn(mi, false);
        var mu = mi.age / mi.life;
        // drift with the wind state, plus a slow personal wander
        mi.x += (wv[0] * 0.75 + Math.sin(mi.flow * 0.7) * 0.03) * dt;
        mi.z += (wv[1] * 0.75 + Math.cos(mi.flow * 0.6) * 0.03) * dt;
        mi.y += Math.sin(mi.flow * 0.9) * 0.012 * dt;
        mi.rot += mi.rotV * dt;
        mi.flow += dt * (0.1 + S.wind * 0.22);
        // never indoors: a wisp that would drift into a building
        // dissolves early and is reborn outside
        if (mistIndoors(mi.x, mi.z)) {
          mi.age = Math.max(mi.age, mi.life * 0.92);
          mi.x -= wv[0] * dt * 1.6; mi.z -= wv[1] * dt * 1.6;
        }
        if (mi.x > 39 || mi.x < -6 || mi.z > 22 || mi.z < -5)
          mistSpawn(mi, false);
        mi.mesh.position.copyFrom(P(mi.x, mi.y, mi.z));
        // born faint, thickens a little, then dissolves away
        // while growing -- no outline at any point
        var fade = Math.sin(Math.PI * Math.min(1, mu));
        fade = fade * fade * (3 - 2 * fade);
        var grow = 0.75 + mu * 0.9;
        setAtmo(mi.mesh, mi.w * grow, mi.h * (0.8 + mu * 0.7), mi.rot,
          mistLevel * mi.alpha * 0.13 * fade,
          mi.flow, mi.flow * 0.21, 0);
        mi.mesh.setEnabled(mistLevel > 0.03 && fade > 0.01);
      });
      // ---- heat shimmer: rising air above the flame
      hazes.forEach(function (hz) {
        hz.age += dt;
        if (hz.age >= hz.life) {
          hz.age = 0; hz.life = 1.2 + Math.random() * 1.6;
          hz.x = CAMP.cx + gauss() * 0.2;
          hz.z = CAMP.cz + gauss() * 0.2; hz.y = 1.05;
        }
        hz.y += dt * (0.85 + S.fuel * 0.6);
        hz.x += wv[0] * dt * 0.5; hz.z += wv[1] * dt * 0.5;
        hz.flow += dt * 1.5;
        var hu = hz.age / hz.life;
        hz.mesh.position.copyFrom(P(hz.x, hz.y, hz.z));
        setAtmo(hz.mesh, 0.75 + hu * 0.7, 1.15 + hu * 0.9,
          gauss() * 0.01, Math.sin(Math.PI * hu) * 0.055 * S.fuel,
          hz.flow * 0.3, -hz.flow, 0.12);
        hz.mesh.setEnabled(S.fuel > 0.15);
      });
      // ---- embers: ballistic, drag, wind, random lifetimes
      embers.forEach(function (em) {
        em.age += dt;
        if (em.age >= em.life) spawnEmber(em);
        em.vy -= 2.6 * dt; // hot air still lifts: reduced gravity
        var drag = Math.exp(-dt * 0.9);
        em.vx = em.vx * drag + wv[0] * dt * 0.7;
        em.vz = em.vz * drag + wv[1] * dt * 0.7;
        em.vy *= Math.exp(-dt * 0.35);
        em.x += em.vx * dt; em.y += em.vy * dt; em.z += em.vz * dt;
        if (em.y < 0.45) { em.y = 0.45; em.age = em.life; }
        em.mesh.position.copyFrom(P(em.x, em.y, em.z));
        em.mesh.setEnabled(S.fuel > 0.15 &&
          Math.random() > dt * 2.2); // guttering, not steady
      });
      // ---- ash: updraft, then flutter down on the wind
      ashes.forEach(function (ash) {
        ash.age += dt;
        if (ash.age >= ash.life || ash.y < 0.03) spawnAsh(ash, false);
        var lift = ash.age < 1.6 ? 0.85 * S.fuel : 0;
        ash.vy += ((lift - ash.settle) - ash.vy) * dt * 0.7;
        ash.vx += (wv[0] * 0.92 + gauss() * 0.12 - ash.vx) * dt * 0.6;
        ash.vz += (wv[1] * 0.92 + gauss() * 0.12 - ash.vz) * dt * 0.6;
        ash.x += ash.vx * dt; ash.y += ash.vy * dt; ash.z += ash.vz * dt;
        ash.avx = ou(ash.avx, 0, 0.9, 2.6, dt);
        ash.avy = ou(ash.avy, 0, 0.9, 2.6, dt);
        ash.avz = ou(ash.avz, 0, 0.9, 2.6, dt);
        ash.rx += ash.avx * dt; ash.ry += ash.avy * dt;
        ash.rz += ash.avz * dt;
        ash.mesh.position.copyFrom(P(ash.x, Math.max(0.03, ash.y), ash.z));
        ash.mesh.rotation.set(ash.rx, ash.ry, ash.rz);
        ash.mesh.setEnabled(S.fuel > 0.12);
      });
      // ---- dust motes: Brownian drift + slow settling in light
      moteM.alpha = 0.1 + daylight * 0.5;
      motes.forEach(function (mo) {
        mo.vx = ou(mo.vx, wv[0] * 0.02, 2.4, 0.035, dt);
        mo.vz = ou(mo.vz, wv[1] * 0.02, 2.4, 0.035, dt);
        mo.vy = ou(mo.vy, -mo.settle, 2.4, 0.02, dt);
        mo.x += mo.vx * dt; mo.y += mo.vy * dt; mo.z += mo.vz * dt;
        if (mo.y < 0.25 || mo.x < 5.4 || mo.x > 12.9 ||
            mo.z < 6.8 || mo.z > 11.3) {
          mo.x = 5.6 + Math.random() * 7;
          mo.y = 1.2 + Math.random() * 1.6;
          mo.z = 7 + Math.random() * 4;
        }
        mo.mesh.position.copyFrom(P(mo.x, mo.y, mo.z));
      });
      // ---- leaves: terminal-velocity fall, flutter, wind, rest
      leaves.forEach(function (lf) {
        if (lf.rest > 0) {
          lf.rest -= dt;
          // a gust can pick a resting leaf back up
          if (windGust > 0.55 && Math.random() < dt * 0.5) {
            lf.rest = 0; lf.vy = 0.5 + Math.random() * 0.7;
            lf.vx = wv[0] * 0.8; lf.vz = wv[1] * 0.8;
          } else if (lf.rest <= 0) spawnLeaf(lf);
        } else {
          lf.vy += (-lf.term - lf.vy) * dt * 1.6;
          lf.vx += (wv[0] * 0.85 + gauss() * 0.3 - lf.vx) * dt * 0.8;
          lf.vz += (wv[1] * 0.85 + gauss() * 0.3 - lf.vz) * dt * 0.8;
          lf.x += lf.vx * dt; lf.y += lf.vy * dt; lf.z += lf.vz * dt;
          lf.avx = ou(lf.avx, 0, 0.7, 3.4, dt);
          lf.avy = ou(lf.avy, 0, 0.7, 3.4, dt);
          lf.avz = ou(lf.avz, 0, 0.7, 3.4, dt);
          lf.rx += lf.avx * dt; lf.ry += lf.avy * dt;
          lf.rz += lf.avz * dt;
          if (lf.y <= 0.04) {
            lf.y = 0.04; lf.rest = 3 + expWait(14);
            lf.rx = -Math.PI / 2 + gauss() * 0.25;
          }
        }
        lf.mesh.position.copyFrom(P(lf.x, lf.y, lf.z));
        lf.mesh.rotation.set(lf.rx, lf.ry, lf.rz);
      });
      // ---- steam: same elusive material, whiter and thinner
      steams.forEach(function (st) {
        st.age += dt;
        if (st.age >= st.life) spawnSteam(st, false);
        var strength = st.bath ? S.rooms.bath.humidity / 100
          : (S.faucet === "kitchen" ? 0.85 : 0.25);
        st.vy += (0.32 - st.vy) * dt * 0.7;
        st.vx = ou(st.vx, wv[0] * 0.03, 1.4, 0.045, dt);
        st.vz = ou(st.vz, wv[1] * 0.03, 1.4, 0.045, dt);
        st.x += st.vx * dt; st.y += st.vy * dt; st.z += st.vz * dt;
        st.size += dt * 0.15;
        st.rotV = ou(st.rotV, 0, 2, 0.12, dt);
        st.rot += st.rotV * dt;
        st.flow += dt * 0.4;
        var u2 = st.age / st.life;
        var sc2 = st.size * (0.45 + u2 * 0.9);
        st.mesh.position.copyFrom(P(st.x, st.y, st.z));
        setAtmo(st.mesh, sc2 * 0.9, sc2 * 1.25, st.rot,
          Math.sin(Math.PI * clamp(u2, 0, 1)) * strength * 0.27,
          st.flow * 0.4, -st.flow * 0.7, 0);
        st.mesh.setEnabled(strength > 0.3);
      });
      // ---- droplet runners on the condensation glass
      Object.keys(sashes).forEach(function (r) {
        var sh = sashes[r], cond = S.rooms[r].cond;
        sh.runners.forEach(function (rn) {
          if (rn.state === "wait") {
            rn.mesh.setEnabled(false);
            rn.wait -= dt * (0.25 + cond * 1.6);
            if (rn.wait <= 0 && cond > 0.22) {
              rn.state = "grow"; rn.size = 0.25;
              rn.x = (Math.random() - 0.5) * sh.w * 0.8;
              rn.y = sh.h * (0.05 + Math.random() * 0.36);
              rn.vy = 0;
            }
          } else if (rn.state === "grow") {
            rn.size += dt * (0.12 + cond * 0.3) *
              (0.6 + Math.random() * 0.8);
            rn.mesh.setEnabled(cond > 0.18);
            if (rn.size >= 1) { rn.state = "run"; rn.vy = 0.02; }
          } else { // run: gravity vs surface tension, wobbling
            rn.vy = Math.min(0.55, rn.vy + dt * 0.85);
            rn.y -= rn.vy * dt;
            rn.x += gauss() * 0.012;
            rn.size = Math.max(0.35, rn.size - dt * 0.22);
            rn.mesh.setEnabled(true);
            if (rn.y < -sh.h * 0.44) {
              rn.state = "wait"; rn.wait = expWait(11);
            }
          }
          rn.mesh.position.set(rn.x, rn.y, 0.014);
          rn.mesh.scaling.set(rn.size * 0.8,
            rn.size * (rn.state === "run" ? 1.9 : 1.15), rn.size * 0.5);
        });
      });
      // duck buoyancy: OU bob/tilt on the tub water, no period
      var wy = 0.4 + S.waterBath * 0.22;
      duckBob = ou(duckBob, 0, 0.8, 0.016, dt);
      duckTilt = ou(duckTilt, 0, 0.9, 0.11, dt);
      duckBody.position.y = wy + 0.035 + duckBob;
      duckBody.rotation.z = duckTilt;
      duckBody.rotation.x = duckTilt * 0.6;
      duckHead.position.y = wy + 0.105 + duckBob * 1.15;
      duckHead.rotation.z = duckTilt;
      // candle flame: OU flicker, leans with the window draft
      var draft = S.rooms.kitchen.window * S.wind;
      candleFlick = clamp(ou(candleFlick, 0.92 - draft * 0.12,
        0.14, 0.55, dt), 0.55, 1.3);
      candleLean = ou(candleLean, draft * 0.4, 0.3, 0.16, dt);
      candleFlame.scaling.set(candleFlick,
        1.8 * (2 - candleFlick) * 0.62, candleFlick);
      candleFlame.rotation.z = candleLean;
      // bonfire flame height follows fuel, leans with wind
      campFlames.forEach(function (f) {
        f.mesh.scaling.y *= 0.35 + S.fuel * 0.75;
        f.mesh.rotation.z = wv[0] * 0.16;
        f.mesh.rotation.x = -wv[1] * 0.16;
      });
      if (bonfirePoint)
        bonfirePoint.intensity *= 0.45 + S.fuel * 0.65;
      // faucet drip: surface tension holds, then gravity
      if (!S.faucet) {
        dripState.wait -= dt;
        if (dripState.wait <= 0) {
          drip.setEnabled(true);
          dripState.vy -= 9.8 * dt;
          dripState.y += dripState.vy * dt;
          drip.position.y = dripState.y;
          drip.scaling.y = 1 + Math.abs(dripState.vy) * 0.35;
          if (dripState.y <= 0.93) {
            drip.setEnabled(false);
            dripState = { y: 1.1, vy: 0,
              wait: 2 + expWait(7) };
            S.waterSink = clamp(S.waterSink + 0.004, 0, 1);
          }
        }
      } else drip.setEnabled(false);
      if (sparkUntil && now > sparkUntil) {
        spark.setEnabled(false); sparkUntil = 0;
      }
    }
    function getState() {
      var rooms = {};
      Object.keys(S.rooms).forEach(function (r) {
        var q = S.rooms[r];
        rooms[r] = { temp: +q.temp.toFixed(1),
          humidity: Math.round(q.humidity), mold: +q.mold.toFixed(1),
          rust: +q.rust.toFixed(1), wear: +q.wear.toFixed(1),
          web: +q.web.toFixed(1), window: +q.window.toFixed(2),
          condensation: +q.cond.toFixed(2),
          dewPoint: q.dewPoint == null ? null : +q.dewPoint.toFixed(1),
          glassTemp: q.glassTemp == null ? null : +q.glassTemp.toFixed(1) };
      });
      return { rooms: rooms, candle: +S.candle.toFixed(3),
        candleReplacements: S.candleCount, bonfireFuel: +S.fuel.toFixed(3),
        refuels: S.refuels, waterBath: +S.waterBath.toFixed(3),
        waterSink: +S.waterSink.toFixed(3), faucet: S.faucet || null,
        puddle: +S.puddle.toFixed(3), wetGround: +S.wet.toFixed(3),
        raining: isRaining(), wind: +S.wind.toFixed(2),
        windDir: +(S.windDir || 0).toFixed(2),
        mist: +mistLevel.toFixed(3),
        insects: insects.map(function (ins) {
          return { home: ins.home, mode: ins.mode,
            x: +ins.x.toFixed(3), y: +ins.y.toFixed(3),
            z: +ins.z.toFixed(3) };
        }),
        foodSpoil: +S.foodSpoil.toFixed(1),
        fridgeTemp: +S.fridgeTemp.toFixed(1),
        staticSparks: S.sparks, doorCreaks: S.doorCreaks,
        evaporation: +(S.evap || 0).toFixed(3),
        insectPop: S.insectPop || null,
        bookShifts: S.bookShifts, cleanSpot: +S.cleanSpot.toFixed(2),
        staticCharge: JSON.parse(JSON.stringify(S.staticCharge)) };
    }
    syncVisuals();
    return { tick: tick, frame: frame, getState: getState,
      catchUp: catchUp, state: S };
  })();

  if (lifeAbsenceRealSec > 5) PHYS.catchUp(lifeAbsenceRealSec);
  /* Animation clip metadata (GPT review, v5.04): selection from the
     123-file Mixamo library is recorded with start/end posture, root
     motion handling, contact / hold / release timing and whether the
     clip may be interrupted. Root travel is removed from every
     imported clip (hips detrended, meshes discarded); only person5
     has the Mixamo 25-bone skeleton, person3/person4 use the listed
     substitutes. Remaining library clips stay unimported until a
     later shipment selects a few at a time with key decimation. */
  var CLIP_METADATA = {
    Walking: { start: "stand", end: "stand", rootMotion: "in-place (Shoma download)", contact: null, interruptible: true, source: "Shoma Mixamo rig" },
    Idle: { start: "stand", end: "stand", rootMotion: "none", contact: null, interruptible: true, source: "baked pose" },
    Dig: { start: "stand", end: "stand", rootMotion: "none", contact: "shovel down", interruptible: true, source: "baked pose", substituteFor: "person3/person4 shovel" },
    ReadSit: { start: "sit", end: "sit", rootMotion: "none", contact: "sofa seat anchor", interruptible: false, source: "baked pose" },
    Reach: { start: "stand", end: "stand", rootMotion: "none", contact: "shelf/counter anchor", interruptible: true, source: "baked pose" },
    Guard: { start: "stand", end: "stand", rootMotion: "none", contact: null, interruptible: true, source: "baked pose" },
    Punch_Left: { start: "stand", end: "stand", rootMotion: "hip kept", contact: "0.30s", interruptible: false, source: "retargeted" },
    Punch_Right: { start: "stand", end: "stand", rootMotion: "hip kept", contact: "0.30s", interruptible: false, source: "retargeted" },
    Kick_Right: { start: "stand", end: "stand", rootMotion: "hip kept", contact: "0.34s", interruptible: false, source: "retargeted" },
    DropKick: { start: "stand", end: "airborne", rootMotion: "hip kept + launch physics", contact: "0.38s", interruptible: false, source: "baked pose" },
    Throw: { start: "stand-holding", end: "stand", rootMotion: "hip kept", hold: "until 0.62s", release: "0.62s", interruptible: false, source: "baked pose" },
    HitRecieve: { start: "stand", end: "stagger", rootMotion: "hip kept + knockback physics", contact: "strike contact", interruptible: false, source: "retargeted" },
    HitRecieve_2: { start: "stand", end: "stagger", rootMotion: "hip kept + knockback physics", contact: "strike contact", interruptible: false, source: "retargeted" },
    PickUp: { start: "stand", end: "stand-holding", rootMotion: "removed (detrended)", contact: "hands at cushion, held from 1.5s of pickup phase", interruptible: false, source: "Mixamo Picking Up Object, 104f, keys /3", substitute: "person3/person4 dig pose" },
    Slip: { start: "walk", end: "stand", rootMotion: "removed (detrended)", contact: "foot on floor prop", interruptible: false, source: "Mixamo Slipping, 89f, keys /3", substitute: "person3/person4 pitch stumble" },
    Scared: { start: "stand", end: "stand", rootMotion: "removed (detrended)", contact: null, interruptible: true, source: "Mixamo Scared, trimmed 105f, keys /6" },
    DrunkWalk: { start: "walk", end: "walk", rootMotion: "removed (detrended, ~8.7m travel stripped)", contact: null, interruptible: true, source: "Mixamo Drunk Walk, 91f, keys /3", note: "sleepy > 82" },
    Dancing: { start: "stand", end: "stand", rootMotion: "removed (detrended)", contact: null, interruptible: true, source: "Mixamo Dancing, trimmed 126f, keys /6", note: "boredom > 82, rare" },
    Moonwalk: { start: "stand", end: "stand", rootMotion: "removed (detrended)", contact: null, interruptible: true, source: "Mixamo Moonwalk, 32f, keys /3", note: "boredom > 82, rare" },
    Angry: { start: "stand", end: "stand", rootMotion: "removed (detrended)", contact: null, interruptible: true, source: "Mixamo Angry Gesture, trimmed 96f, keys /6", note: "fight approach" },
    HeadHit: { start: "stand", end: "stagger", rootMotion: "removed (detrended)", contact: "strike contact", interruptible: false, source: "Mixamo Head Hit, 47f, keys /3" },
    Sleep: { start: "lying", end: "lying", rootMotion: "detrended", contact: "bed anchor", interruptible: false, source: "Mesh2Motion Sleeping, keys /2", note: "replaces pitch-back hack for person5" },
    Consume: { start: "stand", end: "stand", rootMotion: "detrended", contact: "counter/sink anchor", interruptible: true, source: "Mesh2Motion Consume_Item, keys /3", note: "eat/drink pose" },
    WalkCarry: { start: "walk-holding", end: "walk-holding", rootMotion: "detrended", hold: "whole clip", interruptible: true, source: "Mesh2Motion Walk_Carry, keys /3", note: "cushion carry" },
    Tired: { start: "stand-hunched", end: "stand-hunched", rootMotion: "detrended", contact: null, interruptible: true, source: "Mesh2Motion Tired_Hunched, keys /2", note: "sleepy > 75 idle" },
    FoldArms: { start: "stand", end: "stand", rootMotion: "detrended", contact: null, interruptible: true, source: "Mesh2Motion Idle_FoldArms, keys /3", note: "boredom idle emote" },
    HitKnockback: { start: "stand", end: "stagger", rootMotion: "detrended + knockback physics", contact: "strike contact", interruptible: false, source: "Mesh2Motion Hit_Knockback, keys /2" },
    SitEnter: { start: "stand", end: "sit", rootMotion: "detrended", contact: "WC/sofa anchor", interruptible: false, source: "Mesh2Motion Sitting_Enter, keys /3" },
    SitExit: { start: "sit", end: "stand", rootMotion: "detrended", contact: "WC anchor", interruptible: false, source: "Mesh2Motion Sitting_Exit, keys /3", note: "toilet stand phase" },
    Taunt: { start: "stand", end: "stand", rootMotion: "detrended", contact: null, interruptible: true, source: "Mixamo Taunt_Gesture FBX, 60f, keys /3", note: "fight approach / victory / house Constantine" },
    Guitar: { start: "stand", end: "stand", rootMotion: "detrended", contact: null, interruptible: true, source: "Mesh2Motion Guitar_Playing_RT, keys decimated", note: "house Constantine in atelier" },
    Charleston: { start: "stand", end: "stand", rootMotion: "detrended", contact: null, interruptible: true, source: "Mesh2Motion Dance_Charleston_RT, keys decimated", note: "house Constantine in kitchen" }
  };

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
    // v5.12 root fix (Shoma: camera range was fixed around the
    // house and could not reach the lab): the old target clamp
    // (x -22..12, z -8..8) predates the lab. The lab centre is
    // world (-1, 20), so every frame sanitizeCamera dragged the
    // target back to z=8 -- goLab and free panning alike could
    // never stay at the lab. Bounds now cover house, camp and
    // lab (plan x -5..41, z -5..37) with margin, while still
    // keeping the target from being panned into the void.
    // v5.13 (Shoma video): radius 55 + a target panned into the
    // void left only fog/sky on screen (whiteout). Bounds now
    // hug the site (plan x 0..36, z 0..35 incl. lab) and the
    // radius cap keeps the house in frame at full zoom-out.
    if (!isFinite(camera.target.x)) camera.target.x = -3.5;
    if (!isFinite(camera.target.z)) camera.target.z = -0.5;
    if (!isFinite(camera.target.y)) camera.target.y = 0.7;
    camera.target.x = Math.max(-23, Math.min(13, camera.target.x));
    camera.target.z = Math.max(-9, Math.min(26, camera.target.z));
    camera.target.y = Math.max(0.15, Math.min(2.6, camera.target.y));
    camera.radius = Math.max(
      (camMode === "free" || camMode === "doll") ? 3 : 0.9,
      Math.min(40, camera.radius));
    camera.inertialRadiusOffset = 0; // v5.17: zoom never coasts
    camera.beta = Math.max(0.18, Math.min(1.25, camera.beta)); // v5.15: see upperBetaLimit
    if (!isFinite(camera.alpha)) camera.alpha = 0.8;
    if (!isFinite(camera.beta)) camera.beta = 0.95;
    if (!isFinite(camera.radius)) camera.radius = 37;
    // v5.15 white-world watchdog (Shoma 15:22: free camera
    // stayed uniform sky colour on device while headless was
    // fine): whatever path the camera took -- degenerate
    // close-up saved/restored, person-mode close-up carried
    // into free, pinch/pan inertia applied after this clamp
    // during render -- if no part of the site is actually in
    // the frustum, the view is degenerate by definition and
    // goes home. Legit close-ups of props keep the site in
    // frame, so they never trip this.
    if (camMode === "free" || camMode === "doll") {
      var pos = camPos();
      /* v5.63 (Shoma video 08:48): this watchdog was the other
         half of the snap. Pinching into a room legitimately
         puts every landmark out of frame, so it reset home
         (radius 36) mid-gesture -- then the next pinch move
         re-applied the gesture ratio and slammed back in.
         Close-ups are the user's choice; only a far view
         with no site in frame (the v5.15 whiteout) resets. */
      if (pos.y < 0.2 || (camera.radius >= 12 && !siteInFrame(pos)))
        resetCamHome();
    }
  }
  function resetCamHome() {
    camera.alpha = 0.8; camera.beta = 0.78; camera.radius = 36;
    camera.target.set(-3.5, 0.7, -0.5);
    clearCamInertia();
  }
  function clearCamInertia() {
    camera.inertialAlphaOffset = 0;
    camera.inertialBetaOffset = 0;
    camera.inertialRadiusOffset = 0;
    camera.inertialPanningX = 0;
    camera.inertialPanningY = 0;
  }
  // Is any site landmark inside the frustum? Project house /
  // camp / lab / ground corners into view space by hand.
  function siteInFrame(pos) {
    var f = camera.target.subtract(pos);
    if (f.lengthSquared() < 0.0001) return false;
    f.normalize();
    var r = Vector3.Cross(f, new Vector3(0, 1, 0));
    if (r.lengthSquared() < 0.0001) return true; // looking straight down
    r.normalize();
    var u = Vector3.Cross(r, f);
    var tanV = Math.tan((camera.fov || 0.8) / 2);
    var aspect = canvas.clientHeight > 0
      ? canvas.clientWidth / canvas.clientHeight : 0.65;
    var tanH = tanV * Math.max(0.3, aspect);
    // house / camp / lab only: ground corners kept a mostly
    // empty sky+ground frame "sane" in verification, so they
    // do not count as the site being in frame.
    var pts = [[-3.5, 1, -0.5], [-12, 1, -6], [4, 1, 6],
               [OX - 28, 1, 0]];
    // lab landmark only while the lab is actually shown: it is
    // hidden when unused, and counting it kept an empty
    // sky+ground frame "sane" in verification.
    if (typeof labState !== "undefined" && labState.active)
      pts.push([OX - 14, 1, 20]);
    for (var i = 0; i < pts.length; i++) {
      var v = new Vector3(pts[i][0] - pos.x, pts[i][1] - pos.y,
        pts[i][2] - pos.z);
      var z = Vector3.Dot(v, f);
      if (z <= 0.1) continue;
      var nx = Vector3.Dot(v, r) / (z * tanH);
      var ny = Vector3.Dot(v, u) / (z * tanV);
      if (Math.abs(nx) < 1.05 && Math.abs(ny) < 1.05) return true;
    }
    return false;
  }
  function viewIsSane() {
    var tx = OX - camera.target.x, tz = camera.target.z + OZ;
    return camera.radius >= 5 && camera.radius <= 40 &&
      camera.beta <= 1.2 && tx > -2 && tx < 38 && tz > -2 && tz < 37;
  }
  function camPos() {
    var sb = Math.sin(camera.beta);
    return new Vector3(
      camera.target.x + camera.radius * sb * Math.cos(camera.alpha),
      camera.target.y + camera.radius * Math.cos(camera.beta),
      camera.target.z + camera.radius * sb * Math.sin(camera.alpha));
  }
  // Camera collision (v4.98, Shoma): while the camera is inside a
  // building below wall height it must not pass through walls; it
  // stops/slides along them (push-out from wall segments, doors are
  // gaps in WALL_SEGS so it can pass through doorways). Outside the
  // buildings (dollhouse view) the camera stays free and the near
  // exterior wall ghosts as before.
  var prevCamPlan = null, prevCamTargetPlan = null;
  var prevCamRadius = null, prevCamY = null;
  function planInsideBld(px, pz, pad) {
    return Object.keys(BLD_RECTS).some(function (k) {
      var r = BLD_RECTS[k];
      return px > r[0] - pad && px < r[2] + pad &&
        pz > r[1] - pad && pz < r[3] + pad;
    });
  }
  // Swept-circle slide: substep the move (max 4cm/step, so no
  // drag speed can tunnel) and push out of every wall segment;
  // the tangential remainder keeps sliding along the wall.
  // Push-out keeps the side the move started on, so a camera
  // that entered by zooming is not ejected through the wall.
  function slidePlan(from, to, segs, M) {
    var dx = to[0] - from[0], dz = to[1] - from[1];
    var dist = Math.hypot(dx, dz);
    var steps = Math.max(1, Math.min(240, Math.ceil(dist / 0.04)));
    var px = from[0], pz = from[1];
    for (var st = 0; st < steps; st++) {
      px += dx / steps; pz += dz / steps;
      for (var iter = 0; iter < 3; iter++) {
        for (var i = 0; i < segs.length; i++) {
          var sg = segs[i].seg;
          var vx = sg[2] - sg[0], vz = sg[3] - sg[1];
          var len2 = vx * vx + vz * vz || 1;
          var tt = Math.max(0, Math.min(1,
            ((px - sg[0]) * vx + (pz - sg[1]) * vz) / len2));
          var cx2 = sg[0] + vx * tt, cz2 = sg[1] + vz * tt;
          var ox = px - cx2, oz = pz - cz2;
          var d = Math.hypot(ox, oz);
          if (d >= M) continue;
          if (tt > 0.001 && tt < 0.999) {
            // wall body: stay on the side we came from
            var vl = Math.sqrt(len2);
            var nx = -vz / vl, nz = vx / vl;
            var sideFrom = (from[0] - cx2) * nx + (from[1] - cz2) * nz;
            if (sideFrom < 0) { nx = -nx; nz = -nz; }
            px = cx2 + nx * M; pz = cz2 + nz * M;
          } else if (d > 0.0001) {
            px = cx2 + ox / d * M; pz = cz2 + oz / d * M;
          } else {
            var vl2 = Math.sqrt(len2);
            px = cx2 - vz / vl2 * M; pz = cz2 + vx / vl2 * M;
          }
        }
      }
    }
    return [px, pz];
  }
  function collideCamera() {
    var pos = camPos();
    var px = OX - pos.x, pz = pos.z + OZ;
    var tx = OX - camera.target.x, tz = camera.target.z + OZ;
    if (!prevCamPlan) {
      prevCamPlan = [px, pz]; prevCamTargetPlan = [tx, tz];
      prevCamRadius = camera.radius; prevCamY = pos.y;
      return;
    }
    var jump = Math.hypot(px - prevCamPlan[0], pz - prevCamPlan[1]);
    var tJump = Math.hypot(tx - prevCamTargetPlan[0],
      tz - prevCamTargetPlan[1]);
    if (jump > 6 || tJump > 6) { // mode switch / teleport: free
      prevCamPlan = [px, pz]; prevCamTargetPlan = [tx, tz];
      prevCamRadius = camera.radius; prevCamY = pos.y;
      return;
    }
    var camWasIn = planInsideBld(prevCamPlan[0], prevCamPlan[1], 0.02);
    var camIn = planInsideBld(px, pz, 0.02);
    var zoomOut = camera.radius > prevCamRadius + 0.02;
    var zoomIn = camera.radius < prevCamRadius - 0.02;
    // Exterior walls block orbiting/panning from inside (and
    // entering by orbit/pan from outside), but pinch zoom may
    // pass them: dollhouse zoom-through stays as before.
    // Interior walls always block while the camera is inside.
    function pickSegs(y) {
      var out = [];
      for (var i = 0; i < WALL_SEGS_CAM.length; i++) {
        var s2 = WALL_SEGS_CAM[i];
        if (y > s2.h + 0.05 && prevCamY > s2.h + 0.05) continue;
        if (s2.ext) {
          if (camWasIn && !zoomOut) out.push(s2);
          else if (!camWasIn && camIn && !zoomIn && !zoomOut) out.push(s2);
        } else if (camWasIn || camIn) out.push(s2);
      }
      return out;
    }
    // target: panning inside must not drag the look point
    // through a wall either (doors are gaps, so it can pass)
    var tgtWasIn = planInsideBld(prevCamTargetPlan[0],
      prevCamTargetPlan[1], 0.02);
    // v5.11: in person mode the target IS a person; it must be
    // allowed to cross walls/doors or the follow gets stuck at
    // the first wall and that person is never reached
    if (camMode !== "person" && tgtWasIn && camWasIn && tJump > 0.0001) {
      var tSegs = pickSegs(camera.target.y);
      if (tSegs.length) {
        var nt = slidePlan(prevCamTargetPlan, [tx, tz], tSegs, 0.06);
        if (Math.hypot(nt[0] - tx, nt[1] - tz) > 0.001) {
          camera.target.x = OX - nt[0];
          camera.target.z = nt[1] - OZ;
          tx = nt[0]; tz = nt[1];
          pos = camPos(); px = OX - pos.x; pz = pos.z + OZ;
          camIn = planInsideBld(px, pz, 0.02);
        }
      }
    }
    var segs = pickSegs(pos.y);
    var moved = false;
    if (segs.length && jump > 0.0001) {
      var np = slidePlan(prevCamPlan, [px, pz], segs, 0.18);
      if (Math.hypot(np[0] - px, np[1] - pz) > 0.001) {
        px = np[0]; pz = np[1]; moved = true;
      }
    } else if (segs.length && camIn) {
      // standing still inside a wall margin (mode switch landing):
      // ease out to the nearest side once
      var np2 = slidePlan([px, pz], [px, pz], segs, 0.18);
      if (Math.hypot(np2[0] - px, np2[1] - pz) > 0.001) {
        px = np2[0]; pz = np2[1]; moved = true;
      }
    }
    if (moved) {
      var wx = OX - px, wz = pz - OZ;
      var ox2 = wx - camera.target.x, oy = pos.y - camera.target.y,
          oz2 = wz - camera.target.z;
      var r = Math.hypot(ox2, oy, oz2);
      if (r >= 0.2) {
        camera.radius = r;
        camera.alpha = Math.atan2(oz2, ox2);
        camera.beta = Math.acos(Math.max(-1, Math.min(1, oy / r)));
        pos = camPos(); px = OX - pos.x; pz = pos.z + OZ;
      }
    }
    prevCamPlan = [px, pz]; prevCamTargetPlan = [tx, tz];
    prevCamRadius = camera.radius; prevCamY = pos.y;
  }
  function updateWalls() {
    sanitizeCamera();
    // v5.11 (Shoma, 2026-12-14): the free camera passes through
    // walls. The old collideCamera() push-out stopped/slid both
    // the camera and its target at every wall segment, so it
    // could not move between rooms. No wall collision for
    // free/person/doll any more. Surveillance stays fixed at
    // its ceiling-corner mount: re-apply the mount transform
    // here (control is detached in that mode).
    if (camMode === "surveil") applySurveilCam();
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
  // Fixed mounts at ceiling corners (plan x/z + height y) with a
  // fixed look direction (tx/ty/tz). The camera sits AT the mount
  // and looks where the mount points; there is no orbit centre.
  var SURVEIL = [
    { name: "LIVING", x: 5.8, y: 2.55, z: 6.8, tx: 10.3, ty: 0.9, tz: 10.0 },
    { name: "CORRIDOR", x: 2.85, y: 2.45, z: 5.35, tx: 12.2, ty: 1.0, tz: 6.2 },
    { name: "ATELIER", x: 21.6, y: 3.3, z: 3.5, tx: 17.4, ty: 0.9, tz: 12.3 },
    { name: "KITCHEN", x: 12.6, y: 2.55, z: 14.6, tx: 9.2, ty: 0.9, tz: 11.9 },
    { name: "YARD", x: 22.6, y: 2.05, z: 2.6, tx: 28.6, ty: 0.8, tz: 9.4 }
  ];
  // ---- surveillance camera bodies (v5.11, Shoma's pick):
  // "Weathered CCTV Security Camera (Rigged)" by garwiglino1
  // (CC BY 4.0, Sketchfab), textures downscaled 12.8MB -> ~194KB
  // and weathered further (rust streaks, grime, fade). One body
  // at each SURVEIL mount, lens pointing where that camera
  // looks, real size (~0.41m housing), each casting shadows.
  // The five differ slightly in tint/roughness so they do not
  // read as copies. Lazy payload hv-cctv-b64.js.
  var cctvState = { loaded: 0, error: null, mounts: [], roots: [] };
  (function loadCctvModels() {
    var getB64 = window.HV_CCTV_B64 ? Promise.resolve(window.HV_CCTV_B64)
      : fetch("hv-cctv-b64.js?v=511").then(function (r) {
          if (!r.ok) throw new Error("cctv " + r.status);
          return r.text();
        }).then(function (t) { (0, eval)(t); return window.HV_CCTV_B64; });
    getB64.then(function (b64) {
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes],
        { type: "model/gltf-binary" }));
      return SceneLoader.ImportMeshAsync("", "", url, scene, null, ".glb");
    }).then(function (res) {
      var template = new TransformNode("cctv-template", scene);
      res.meshes.forEach(function (m) { if (!m.parent) m.parent = template; });
      res.transformNodes.forEach(function (n) {
        if (!n.parent) n.parent = template;
      });
      template.setEnabled(false);
      var tints = [[1, 1, 1], [0.93, 0.91, 0.87], [1.03, 0.99, 0.93],
        [0.9, 0.93, 0.97], [0.96, 0.9, 0.83]];
      var rough = [0, 0.08, -0.04, 0.05, 0.12];
      var SC = 0.85; // native 0.48m long -> 0.41m housing
      SURVEIL.forEach(function (c, idx) {
        var root = template.clone("cctv-" + c.name, null);
        root.setEnabled(true);
        var mount = new Vector3(OX - c.x, c.y, c.z - OZ);
        var look = new Vector3(OX - c.tx, c.ty, c.tz - OZ);
        var dir = look.subtract(mount).normalize();
        // model forward is +Z (lens at local z~0.45, y~0.21)
        var yaw = Math.atan2(dir.x, dir.z);
        var pitch = Math.asin(Math.max(-1, Math.min(1, -dir.y)));
        root.rotation.set(pitch, yaw, 0);
        root.scaling.set(SC, SC, SC);
        var lensLocal = new Vector3(0, 0.21 * SC, 0.45 * SC);
        var q = Quaternion.FromEulerAngles(pitch, yaw, 0);
        var lensOff = lensLocal.applyRotationQuaternion(q);
        root.position.copyFrom(mount.subtract(lensOff));
        var seenMat = {};
        root.getChildMeshes().forEach(function (m) {
          m.isPickable = false; m.receiveShadows = true;
          if (m.getTotalVertices && m.getTotalVertices() > 0) addCaster(m);
          groups["1F"].push(m);
          if (m.material && !seenMat[m.material.uniqueId]) {
            var mc = m.material.clone(m.material.name + "-" + c.name);
            seenMat[m.material.uniqueId] = mc;
            if (mc.albedoColor) mc.albedoColor = new Color3(
              tints[idx][0], tints[idx][1], tints[idx][2]);
            if (mc.roughness != null)
              mc.roughness = Math.min(1, Math.max(0,
                (mc.roughness || 0.6) + rough[idx]));
          }
          if (m.material) m.material = seenMat[m.material.uniqueId] ||
            m.material;
        });
        root.computeWorldMatrix(true);
        // not frozen: the body pans with the surveillance view
        cctvState.roots[idx] = { root: root, pitch: pitch,
          mount: mount, sc: SC };
        // verify lens direction numerically for the state report
        var lensWorld = root.position.add(lensOff);
        cctvState.mounts.push({ name: c.name,
          lens: { x: +lensWorld.x.toFixed(3), y: +lensWorld.y.toFixed(3),
            z: +lensWorld.z.toFixed(3) },
          dir: { x: +dir.x.toFixed(3), y: +dir.y.toFixed(3),
            z: +dir.z.toFixed(3) } });
        cctvState.loaded++;
      });
      if (typeof refreshReflectionLists === "function")
        refreshReflectionLists();
    }).catch(function (e) {
      cctvState.error = String(e && e.message || e);
    });
  })();
  var surveilLocked = false;
  // ---- surveillance pan (v5.12, Shoma 2026-12-14): ONE mode.
  // The fixed ceiling-corner camera slowly pans left/right on a
  // regular period by itself; sliding a finger on the picture
  // turns it by hand in the same mode (no mode switch). After a
  // slide it holds still a few seconds, then resumes panning
  // around the direction the finger left it in. The physical
  // CCTV body yaws with the view.
  var SURVEIL_PAN_AMP = 0.45;      // ~26 degrees each way
  var SURVEIL_PAN_PERIOD = 14;     // seconds, full left-right cycle
  var SURVEIL_PAN_LIMIT = 0.75;    // hand-turn limit from mount centre
  var surveilPan = SURVEIL.map(function () {
    return { center: 0, offset: 0, t: 0, pauseUntil: 0, dragging: false };
  });
  var surveilLastNow = 0;
  function surveilPanState() {
    return surveilPan[surveilIdx % SURVEIL.length];
  }
  (function surveilDrag() {
    var lastX = 0, active = false;
    canvas.addEventListener("pointerdown", function (e) {
      if (camMode !== "surveil") return;
      active = true; lastX = e.clientX;
      surveilPanState().dragging = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!active || camMode !== "surveil") return;
      var st = surveilPanState();
      var dx = e.clientX - lastX; lastX = e.clientX;
      // same feel as the free camera (Shoma 2026-12-14
      // 16:27): finger right = furniture right. Yaw
      // decreasing moves the scene right, so offset -= dx
      // was already the right sign; 0.0044 -> 0.0062 to
      // match the free camera's faster drag.
      st.offset = Math.max(-SURVEIL_PAN_LIMIT,
        Math.min(SURVEIL_PAN_LIMIT, st.offset - dx * 0.0062));
      e.preventDefault();
    });
    function endDrag() {
      if (!active) return;
      active = false;
      var st = surveilPanState();
      st.dragging = false;
      st.center = st.offset;   // resume around where the finger left it
      st.t = 0;                // sin(0)=0, so no jump on resume
      st.pauseUntil = performance.now() + 4000; // hold, then pan again
    }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
  })();
  function applySurveilCam() {
    var c = SURVEIL[surveilIdx % SURVEIL.length];
    var st = surveilPanState();
    var now = performance.now();
    var dt = surveilLastNow ? Math.min(0.1, (now - surveilLastNow) / 1000) : 0;
    surveilLastNow = now;
    if (!st.dragging && now >= st.pauseUntil) {
      st.t += dt;
      st.offset = st.center + SURVEIL_PAN_AMP *
        Math.sin(2 * Math.PI * st.t / SURVEIL_PAN_PERIOD);
    }
    var mx = OX - c.x, mz = c.z - OZ;          // mount, world
    var lx = OX - c.tx, lz = c.tz - OZ;        // base look point, world
    var bx = lx - mx, by = c.ty - c.y, bz = lz - mz;
    var dist = Math.hypot(bx, by, bz);
    var yaw = Math.atan2(bx, bz) + st.offset;
    var pitch = Math.asin(Math.max(-1, Math.min(1, -by / dist)));
    var fx = Math.sin(yaw) * Math.cos(pitch);
    var fy = -Math.sin(pitch);
    var fz = Math.cos(yaw) * Math.cos(pitch);
    var tx2 = mx + fx * dist, ty2 = c.y + fy * dist, tz2 = mz + fz * dist;
    camera.target.set(tx2, ty2, tz2);
    var dx = mx - tx2, dy = c.y - ty2, dz = mz - tz2;
    camera.radius = dist;
    camera.beta = Math.acos(Math.max(-1, Math.min(1, dy / dist)));
    camera.alpha = Math.atan2(dz, dx);
    camera.fov = 0.92; // fixed surveillance lens; aspect untouched
    // physical body follows the pan
    var body = cctvState.roots[surveilIdx % SURVEIL.length];
    if (body) {
      body.root.rotation.set(body.pitch, yaw, 0);
      var lensLocal = new Vector3(0, 0.21 * body.sc, 0.45 * body.sc);
      var q = Quaternion.FromEulerAngles(body.pitch, yaw, 0);
      var lensOff = lensLocal.applyRotationQuaternion(q);
      body.root.position.copyFrom(body.mount.subtract(lensOff));
    }
    if (!surveilLocked) {
      surveilLocked = true;
      try { camera.detachControl(canvas); }
      catch (e) { try { camera.detachControl(); } catch (e2) {} }
    }
  }
  function releaseSurveilCam() {
    if (!surveilLocked) return;
    surveilLocked = false;
    camera.fov = 0.8;
    camera.attachControl(canvas, true);
  }
  // ---- surveillance OSD (v5.11, Shoma): 1995-2005 professional
  // CCTV, not a futuristic HUD. Analog colour by day, infrared
  // B/W at night (auto by daylight). Plain OSD text, hard REC
  // blink, scanlines, a rolling tracking bar, tape noise,
  // vignette, and a static burst when the camera switches.
  var surveilUI = null, surveilIR = null, surveilGlitch = 0;
  var surveilTrackY = 0.2, surveilTrackV = 0.05;
  function surveilIsIR() {
    return (envState.daylight == null ? 1 : envState.daylight) < 0.25;
  }
  function buildSurveilUI() {
    if (surveilUI) return surveilUI;
    var root = document.createElement("div");
    root.id = "hvSurveilUI";
    root.style.cssText = "position:absolute;inset:0;z-index:5;" +
      "pointer-events:none;display:none;overflow:hidden;" +
      "border-radius:10px;-webkit-touch-callout:none;user-select:none;" +
      "font-family:'Courier New',ui-monospace,monospace;font-weight:700;" +
      "color:#e9e9df;letter-spacing:.08em;";
    function layer(css) {
      var d = document.createElement("div");
      d.style.cssText = "position:absolute;inset:0;pointer-events:none;" + css;
      root.appendChild(d); return d;
    }
    var tint = layer("mix-blend-mode:screen;background:rgba(255,190,90,.05);");
    var scan = layer("background:repeating-linear-gradient(0deg," +
      "rgba(0,0,0,.28) 0 1px,transparent 1px 3px);opacity:.55;");
    var noiseBg = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' " +
      "width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' " +
      "baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' " +
      "filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
    var noise = layer("background-image:" + noiseBg + ";opacity:.07;" +
      "mix-blend-mode:overlay;");
    var track = layer("inset:auto;left:0;right:0;height:52px;" +
      "background:linear-gradient(180deg,transparent," +
      "rgba(255,255,255,.13) 45%,rgba(0,0,0,.18) 55%,transparent);");
    var vig = layer("background:radial-gradient(ellipse at center," +
      "transparent 52%,rgba(0,0,0,.55) 100%);" +
      "box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);");
    var burst = layer("background-image:" + noiseBg + ";opacity:0;");
    function osd(css) {
      var d = document.createElement("div");
      d.style.cssText = "position:absolute;font-size:12px;line-height:1.35;" +
        "text-shadow:1px 0 rgba(255,0,60,.5),-1px 0 rgba(0,200,255,.5)," +
        "0 1px 2px rgba(0,0,0,.9);" + css;
      root.appendChild(d); return d;
    }
    var camEl = osd("top:8px;left:10px;");
    var clockEl = osd("top:8px;right:10px;text-align:right;");
    var recEl = osd("bottom:8px;left:10px;");
    var modeEl = osd("bottom:8px;right:10px;text-align:right;");
    wrap.appendChild(root);
    surveilUI = { root: root, tint: tint, noise: noise, track: track,
      burst: burst, camEl: camEl, clockEl: clockEl, recEl: recEl,
      modeEl: modeEl };
    setInterval(updateSurveilUI, 200);
    return surveilUI;
  }
  function updateSurveilUI() {
    var ui = buildSurveilUI();
    var on = camMode === "surveil";
    ui.root.style.display = on ? "block" : "none";
    if (!on) {
      if (surveilIR !== null) { canvas.style.filter = ""; surveilIR = null; }
      return;
    }
    var ir = surveilIsIR();
    if (ir !== surveilIR) {
      surveilIR = ir;
      canvas.style.filter = ir
        ? "grayscale(1) contrast(1.14) brightness(1.22)"
        : "saturate(.5) contrast(1.07) brightness(1.03) sepia(.22) hue-rotate(-6deg)";
      ui.tint.style.background = ir
        ? "rgba(34,255,110,.17)" : "rgba(255,190,90,.05)";
    }
    var c = SURVEIL[surveilIdx % SURVEIL.length];
    var num = ("0" + (surveilIdx % SURVEIL.length + 1)).slice(-2);
    ui.camEl.textContent = "CAM " + num + "  " + c.name;
    var d = new Date();
    function p2(n) { return ("0" + n).slice(-2); }
    ui.clockEl.textContent =
      p2(d.getFullYear() % 100) + "-" + p2(d.getMonth() + 1) + "-" +
      p2(d.getDate()) + "  " + p2(d.getHours()) + ":" +
      p2(d.getMinutes()) + ":" + p2(d.getSeconds());
    var blink = Math.floor(Date.now() / 1000) % 2 === 0;
    ui.recEl.innerHTML = '<span style="color:#e33;visibility:' +
      (blink ? "visible" : "hidden") + '">\u25CF</span> REC';
    ui.modeEl.textContent = ir ? "IR B/W  SP" : "COLOR  SP";
    // rolling tracking bar: speed wanders, never a fixed loop
    surveilTrackV += (0.045 - surveilTrackV) * 0.02 +
      (Math.random() - 0.5) * 0.012;
    surveilTrackY += surveilTrackV * 0.2;
    if (surveilTrackY > 1.15) surveilTrackY = -0.15;
    if (surveilTrackY < -0.2) surveilTrackY = 1.1;
    ui.track.style.top = (surveilTrackY * 100) + "%";
    ui.noise.style.backgroundPosition =
      Math.floor(Math.random() * 140) + "px " +
      Math.floor(Math.random() * 140) + "px";
    ui.noise.style.opacity = (0.05 + Math.random() * 0.05).toFixed(3);
    if (surveilGlitch > 0) {
      surveilGlitch -= 0.2;
      ui.burst.style.opacity = Math.max(0, surveilGlitch).toFixed(2);
      ui.burst.style.backgroundPosition =
        Math.floor(Math.random() * 140) + "px 0";
      canvas.style.transform = "translateX(" +
        ((Math.random() - 0.5) * 5).toFixed(1) + "px)";
      if (surveilGlitch <= 0) canvas.style.transform = "";
    }
  }
  function setFloorMode(mode) { floorMode = mode; applyFloor(); updateWalls(); }
  var personCamIdx = 0;
  // v5.11 (Shoma): the person camera covers EVERY person, and
  // anyone added later is in by default. PEOPLE is the single
  // registry: it auto-collects the fighters and the house clones
  // (so new HOUSE_CLONES entries / fighters join automatically),
  // and any future person only has to call registerPerson once
  // (also exposed as HVWorld.registerPerson) to be included.
  var PEOPLE = [];
  function registerPerson(entry) {
    if (!entry || !entry.key || typeof entry.get !== "function") return;
    if (PEOPLE.some(function (e) { return e.key === entry.key; })) return;
    PEOPLE.push(entry);
  }
  FIGHTERS.forEach(function (f) {
    registerPerson({ key: f.key,
      get: function () { return f.p; },
      root: function () { return f.root; } });
  });
  houseConstantines.forEach(function (c) {
    registerPerson({ key: c.key,
      get: function () { return c; },
      root: function () { return c.root; } });
  });
  function personCamList() {
    // re-collect in case clones/fighters were added after load
    FIGHTERS.forEach(function (f) {
      registerPerson({ key: f.key,
        get: function () { return f.p; },
        root: function () { return f.root; } });
    });
    houseConstantines.forEach(function (c) {
      registerPerson({ key: c.key,
        get: function () { return c; },
        root: function () { return c.root; } });
    });
    return PEOPLE.filter(function (e) {
      var p = e.get();
      if (!p || p.x == null || p.z == null) return false;
      var r = e.root ? e.root() : null;
      return !r || r.isEnabled();
    });
  }
  function personCamEntry() {
    var list = personCamList();
    if (!list.length) return null;
    return list[((personCamIdx % list.length) + list.length) % list.length];
  }
  function personCamTarget() {
    var e = personCamEntry();
    if (!e) return { key: null, x: 13, y: 1.25, z: 9 };
    var p = e.get();
    return { key: e.key, x: p.x, y: (p.y || 0) + 1.25, z: p.z,
      dir: p.dir };
  }
  function segCross(ax, az, bx, bz, cx, cz, dx, dz) {
    function cr(ox, oz, px, pz, qx, qz) {
      return (px - ox) * (qz - oz) - (pz - oz) * (qx - ox);
    }
    var d1 = cr(cx, cz, dx, dz, ax, az), d2 = cr(cx, cz, dx, dz, bx, bz);
    var d3 = cr(ax, az, bx, bz, cx, cz), d4 = cr(ax, az, bx, bz, dx, dz);
    return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
  }
  // Snap straight to the person on switch. The old lerp dragged
  // the target across the map and the wall slide stopped it at
  // the first wall -- that is why only some people were visible.
  // Pick an angle with no wall between camera and person, inside
  // the same building when the person is indoors, preferring a
  // front-ish view near the current angle.
  function snapPersonCam() {
    var t = personCamTarget();
    camera.target.set(OX - t.x, t.y, t.z - OZ);
    camera.beta = 1.05;
    var sb = Math.sin(camera.beta);
    var best = null;
    for (var i = 0; i < 24; i++) {
      var ang = i * Math.PI * 2 / 24; // plan-space offset angle
      for (var ri = 0; ri < 4; ri++) {
        var radius = [2.8, 3.4, 2.2, 4.2][ri];
        var cxp = t.x + Math.cos(ang) * radius * sb;
        var czp = t.z + Math.sin(ang) * radius * sb;
        var score = ri * 2;
        for (var wi = 0; wi < WALL_SEGS_CAM.length; wi++) {
          var sg = WALL_SEGS_CAM[wi].seg;
          if (segCross(t.x, t.z, cxp, czp, sg[0], sg[1], sg[2], sg[3]))
            score += 100;
        }
        var personBld = null, camBld = null;
        Object.keys(BLD_RECTS).forEach(function (k) {
          var r = BLD_RECTS[k];
          if (t.x > r[0] && t.x < r[2] && t.z > r[1] && t.z < r[3])
            personBld = k;
          if (cxp > r[0] && cxp < r[2] && czp > r[1] && czp < r[3])
            camBld = k;
        });
        if (personBld && camBld !== personBld) score += 10;
        // furniture between camera and person occludes just as
        // surely as a wall (houseTaunt behind the sofa, v5.11)
        var obs = STATIC_OBS.concat(PROP_OBS);
        for (var oi = 0; oi < obs.length; oi++) {
          var o = obs[oi];
          var vx = cxp - t.x, vz = czp - t.z;
          var len2 = vx * vx + vz * vz || 1;
          var tt = Math.max(0, Math.min(1,
            ((o.x - t.x) * vx + (o.z - t.z) * vz) / len2));
          var dObs = Math.hypot(o.x - (t.x + vx * tt),
            o.z - (t.z + vz * tt));
          if (tt > 0.08 && tt < 0.97 && dObs < o.r + 0.12) score += 7;
          if (Math.hypot(o.x - cxp, o.z - czp) < o.r + 0.3) score += 20;
        }
        if (t.dir != null)
          score += Math.abs(angDiff(ang, t.dir)) * 0.35;
        var curAng = Math.atan2(Math.sin(camera.alpha),
          -Math.cos(camera.alpha));
        score += Math.abs(angDiff(ang, curAng)) * 0.15;
        if (!best || score < best.score)
          best = { score: score, ang: ang, radius: radius };
      }
    }
    camera.radius = best.radius;
    // plan offset (dx,dz) -> alpha: dx=-r*sb*cos(a), dz=r*sb*sin(a)
    camera.alpha = Math.atan2(Math.sin(best.ang), -Math.cos(best.ang));
    prevCamPlan = null; // teleport: next frame starts fresh
  }
  var savedFreeCam = null;
  function setCamMode(mode) {
    if (mode === "lab") { goLab(); return; }
    // v5.14 (Shoma video): zooming in left the free camera in a
    // degenerate close-up (white wall / sky / fog filling the
    // frame); surveillance looked fine but returning to free
    // restored nothing, so it stayed white. Save the free view
    // when leaving it, restore it on return, and pull back out
    // of any extreme close-up so the world is always in frame.
    var prevMode = camMode;
    // v5.15: only a sane view is worth restoring. Saving a
    // degenerate white close-up and restoring it on return
    // was one path that kept the world white.
    if (camMode === "free" && mode !== "free" && viewIsSane()) {
      savedFreeCam = { alpha: camera.alpha, beta: camera.beta,
        radius: camera.radius, target: camera.target.clone() };
    }
    clearCamInertia();
    if (labState.active && mode !== "free") leaveLab();
    // v4.99 (Shoma): pressing the person button again cycles the
    // target through all people in order; v5.11: the cycle is
    // the PEOPLE registry, so it always covers everyone
    if (mode === "person" && camMode === "person") {
      var n = Math.max(1, personCamList().length);
      personCamIdx = (personCamIdx + 1) % n;
    }
    camMode = mode;
    if (mode === "doll") {
      setFloorMode("both");
      camera.alpha = 0.8; camera.beta = 0.7; camera.radius = 38;
      camera.target.set(-3.5, 0.9, -0.5);
    } else if (mode === "person") {
      snapPersonCam();
    } else if (mode === "surveil") {
      applySurveilCam();
    } else if (mode === "free") {
      if (prevMode !== "free" && savedFreeCam) {
        camera.alpha = savedFreeCam.alpha;
        camera.beta = savedFreeCam.beta;
        camera.radius = savedFreeCam.radius;
        camera.target.copyFrom(savedFreeCam.target);
      } else if (prevMode !== "free" && !viewIsSane()) {
        // e.g. person-mode close-up carried into free: that
        // target/radius inside a wall is a white frame
        resetCamHome();
      }
      if (camera.radius < 4) camera.radius = 6;
      camera.beta = Math.max(0.18, Math.min(1.25, camera.beta));
      sanitizeCamera();
    }
    if (mode !== "surveil") releaseSurveilCam();
    prevCamPlan = null; // teleport: next frame starts fresh
    if (mode === "surveil") surveilGlitch = 0.55;
    updateSurveilUI();
    syncButtons(); updateWalls();
  }
  function applyFloor() {
    groups["1F"].forEach(function (m) { m.setEnabled(floorMode !== "2F"); });
    groups["2F"].forEach(function (m) { m.setEnabled(floorMode !== "1F"); });
    editItems.forEach(placeEditRoot);
    pickPlane.position.y = editFloorY(floorMode === "2F" ? "2F" : "1F") + 0.01;
    updateEditHighlight();
    camera.target.y = floorMode === "2F" ? FLOOR2_Y + 0.6 : 0.6;
    camera.target.x = -3.5;
    syncButtons();
  }

  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  var HOME_CAM = { alpha: 0.8, beta: 0.78, radius: 36 };
  // ---- v5.57: Toride Ino 3K+SF plan house, SEPARATE from the
  // original house (Shoma 2026-12-15: 別で作って欲しかった).
  // Drawing coords: x east 0..5.62, z south 0..8.73 (44m2 4F +
  // 48m2 5F service field). His unit is the MIRRORED type
  // (反転タイプ, 2026-12-15 07:48), so every drawing x is
  // flipped: mx = 5.62 - x. Built south of the original site,
  // hidden until the 間取り図の家 button is pressed.
  var planBtn = null;
  var planHouse = { active: false, root: null, savedCam: null };
  (function buildPlanHouse() {
    var root = new TransformNode("planHouse", scene);
    root.position.set(0, 0, 19);
    planHouse.root = root;
    function pm(name, r, g, b) {
      var m = new StandardMaterial("ph_" + name, scene);
      m.diffuseColor = new Color3(r, g, b);
      m.specularColor = new Color3(0.08, 0.08, 0.08);
      return m;
    }
    var tatami = pm("tatami", 0.62, 0.66, 0.42);
    var tatamiEdge = pm("tatamiEdge", 0.25, 0.32, 0.22);
    var white = pm("white", 0.92, 0.9, 0.86);
    var dark = pm("dark", 0.3, 0.24, 0.18);
    var sofaM = pm("sofa", 0.35, 0.42, 0.5);
    var futonM = pm("futon", 0.75, 0.78, 0.85);
    var canvasM = pm("canvas", 0.94, 0.92, 0.88);
    // drawing rect (x,z,w,d) -> mirrored local box
    function boxD(x, z, w, d, h, y, material) {
      var b = MeshBuilder.CreateBox("ph", { width: w, height: h, depth: d }, scene);
      b.position.set((5.62 - (x + w / 2)) - 2.81, y, (z + d / 2) - 4.365);
      b.material = material; b.parent = root;
      b.receiveShadows = true;
      return b;
    }
    function boxL(cx, cz, w, d, h, y, material) { // local coords
      var b = MeshBuilder.CreateBox("ph", { width: w, height: h, depth: d }, scene);
      b.position.set(cx, y, cz); b.material = material; b.parent = root;
      b.receiveShadows = true;
      return b;
    }
    // room floors [x,z,w,d,mat]
    var floors = [
      [0, 0, 2.58, 2.58, tatami],            // washitsu (2)
      [2.58, 0, 1.27, 1.35, MAT.wet],        // bath
      [2.58, 1.35, 1.27, 2.18, MAT.wet2],    // washroom
      [3.85, 0, 1.77, 3.53, MAT.tile],       // stairwell
      [0, 2.58, 2.58, 0.95, MAT.closet],     // oshiire
      [0, 3.53, 2.82, 2.62, MAT.wood],       // kitchen
      [2.82, 3.53, 2.8, 1.8, MAT.wood2],     // hall/toilet
      [0, 6.15, 2.82, 2.58, tatami],         // washitsu (1)
      [2.82, 5.33, 2.8, 3.4, tatami]         // washitsu (3)
    ];
    floors.forEach(function (f) { boxD(f[0], f[1], f[2], f[3], 0.08, 0.04, f[4]); });
    // tatami edge strips on washitsu floors
    [[0, 0, 2.58, 2.58], [0, 6.15, 2.82, 2.58], [2.82, 5.33, 2.8, 3.4]].forEach(function (r) {
      boxD(r[0], r[1] + r[3] / 2 - 0.03, r[2], 0.06, 0.02, 0.09, tatamiEdge);
      boxD(r[0] + r[2] / 2 - 0.03, r[1], 0.06, r[3], 0.02, 0.09, tatamiEdge);
    });
    // wall runs in drawing coords:
    // [axis, fixed, a1, a2, openings[a,b,sill,top], ext, baseY]
    function door(c) { return [c - 0.425, c + 0.425, 0, 2.0]; }
    function win(a, b) { return [a, b, 0.85, 2.3]; }
    var runs4 = [
      ["x", 0, 0, 5.62, [win(0.5, 2.1), win(2.8, 3.65)], 1],
      ["x", 8.73, 0, 5.62, [win(0.4, 2.4), win(3.3, 5.2)], 1],
      ["z", 0, 0, 8.73, [win(0.6, 2.0), win(4.0, 5.8), win(6.6, 8.2)], 1],
      ["z", 5.62, 0, 8.73, [door(2.8), win(5.8, 8.2)], 1],
      ["x", 2.58, 0, 2.58, [door(1.3)], 0],
      ["x", 3.53, 0, 5.62, [door(3.3)], 0],
      ["x", 6.15, 0, 2.82, [door(1.4)], 0],
      ["x", 5.33, 2.82, 5.62, [door(4.2)], 0],
      ["x", 1.35, 2.58, 3.85, [door(3.2)], 0],
      ["z", 2.58, 0, 3.53, [door(3.05)], 0],
      ["z", 3.85, 0, 3.53, [door(3.15)], 0],
      ["z", 2.82, 3.53, 8.73, [door(4.4), door(7.4)], 0],
      ["x", 4.43, 3.85, 5.62, [], 0],
      ["z", 3.85, 3.53, 5.33, [], 0]
    ];
    var runs5 = [
      ["x", 0, 0, 5.62, [win(0.5, 2.1)], 1],
      ["x", 8.73, 0, 5.62, [win(0.4, 2.4), win(3.3, 5.2)], 1],
      ["z", 0, 0, 8.73, [win(4.0, 5.8), win(6.6, 8.2)], 1],
      ["z", 5.62, 0, 8.73, [win(5.8, 8.2)], 1],
      ["z", 3.85, 0, 3.53, [door(3.15)], 0],
      ["x", 3.53, 3.85, 5.62, [], 0],
      ["x", 2.58, 0, 1.9, [], 0],
      ["z", 1.9, 2.58, 3.53, [], 0],
      ["x", 3.53, 0, 1.9, [], 0]
    ];
    function buildRun(r, baseY) {
      var axis = r[0], fixed = r[1], a1 = r[2], a2 = r[3];
      var ops = (r[4] || []).slice().sort(function (p, q) { return p[0] - q[0]; });
      var H = r[5] ? 3.0 : 2.55, T = 0.12;
      var material = r[5] ? MAT.ext : MAT.int;
      function seg(s, e, y0, y1, mat) {
        if (e - s < 0.01 || y1 - y0 < 0.01) return;
        var len = e - s, c = (s + e) / 2;
        if (axis === "x") boxD(c - len / 2, fixed - T / 2, len, T, y1 - y0, baseY + (y0 + y1) / 2, mat || material);
        else boxD(fixed - T / 2, c - len / 2, T, len, y1 - y0, baseY + (y0 + y1) / 2, mat || material);
      }
      var cur = a1;
      ops.forEach(function (o) {
        seg(cur, o[0], 0, H);
        if (o[2] > 0) { seg(o[0], o[1], 0, o[2]); seg(o[0], o[1], o[2], o[3], MAT.glass); }
        seg(o[0], o[1], o[3], H);
        cur = o[1];
      });
      seg(cur, a2, 0, H);
    }
    runs4.forEach(function (r) { buildRun(r, 0); });
    runs5.forEach(function (r) { buildRun(r, 3.0); });
    // 5F slab (service field floor), stairwell left open
    boxD(1.77, 0, 3.85, 8.73, 0.12, 2.99, MAT.wood2);
    boxD(0, 3.53, 1.77, 5.2, 0.12, 2.99, MAT.wood2);
    // balconies (drawing west + south; mirrored by boxD)
    function balcony(x, z, w, d, baseY) {
      boxD(x, z, w, d, 0.1, baseY + 0.05, MAT.slab);
      var railH = 1.05;
      boxD(x, z, w, 0.05, 0.05, baseY + railH, dark);
      boxD(x, z + d - 0.05, w, 0.05, 0.05, baseY + railH, dark);
      boxD(x, z, 0.05, d, 0.05, baseY + railH, dark);
      boxD(x + w - 0.05, z, 0.05, d, 0.05, baseY + railH, dark);
      for (var i = 0; i <= 6; i++) {
        boxD(x + (w - 0.05) * i / 6, z, 0.04, 0.04, railH, baseY + railH / 2, dark);
        boxD(x + (w - 0.05) * i / 6, z + d - 0.04, 0.04, 0.04, railH, baseY + railH / 2, dark);
      }
    }
    balcony(-1.1, 3.53, 1.1, 5.2, 0);
    balcony(2.82, 8.73, 2.8, 1.1, 0);
    balcony(-1.1, 3.53, 1.1, 5.2, 3.0);
    balcony(2.82, 8.73, 2.8, 1.1, 3.0);
    // stairs in the stairwell (two flights, both floors share it)
    for (var si = 0; si < 9; si++) {
      boxD(4.75, 0.25 + si * 0.34, 0.8, 0.34, 0.09, 0.17 + si * 0.167, MAT.stair);
      boxD(3.95, 3.1 - si * 0.34, 0.8, 0.34, 0.09, 1.67 + si * 0.167, MAT.stair);
    }
    // 4F furniture (drawing coords)
    boxD(0.25, 0.3, 1.4, 2.0, 0.18, 0.17, futonM);          // futon washitsu2
    boxD(1.85, 0.15, 0.65, 0.45, 0.72, 0.44, dark);          // desk
    boxD(2.7, 0.12, 1.05, 0.75, 0.55, 0.36, white);          // tub
    boxD(2.7, 1.6, 0.6, 0.5, 0.8, 0.48, white);              // washbasin
    boxD(3.35, 1.6, 0.45, 0.45, 0.85, 0.5, white);           // washing machine
    boxD(4.95, 3.75, 0.45, 0.65, 0.42, 0.29, white);         // toilet
    boxD(0.08, 3.65, 2.3, 0.6, 0.85, 0.5, MAT.closet);       // kitchen counter
    boxD(2.42, 3.6, 0.35, 0.6, 1.7, 0.93, white);            // fridge
    boxD(0.85, 4.9, 1.2, 0.8, 0.06, 0.72, dark);             // kitchen table top
    boxD(0.95, 5.15, 0.08, 0.08, 0.68, 0.4, dark);
    boxD(1.85, 5.15, 0.08, 0.08, 0.68, 0.4, dark);
    boxD(0.3, 6.5, 1.4, 2.0, 0.18, 0.17, futonM);            // futon washitsu1
    boxD(3.1, 7.9, 1.9, 0.75, 0.45, 0.3, sofaM);             // sofa washitsu3
    boxD(3.1, 7.55, 1.9, 0.18, 0.55, 0.62, sofaM);
    boxD(4.9, 5.6, 0.55, 1.45, 1.25, 0.7, dark);             // piano-ish cabinet
    boxD(3.0, 3.65, 0.9, 0.35, 0.9, 0.53, dark);             // shoe shelf genkan
    // 5F service field: easels, work table, shelves, stored canvases
    function easel(x, z, ry) {
      var g = new TransformNode("phEasel", scene);
      g.position.set((5.62 - x) - 2.81, 3.05, z - 4.365);
      g.rotation.y = ry; g.parent = root;
      [[-0.3, 0], [0.3, 0]].forEach(function (p) {
        var leg = MeshBuilder.CreateBox("ph", { width: 0.06, height: 1.95, depth: 0.06 }, scene);
        leg.position.set(p[0], 0.97, 0); leg.rotation.x = -0.13;
        leg.material = dark; leg.parent = g;
      });
      var back = MeshBuilder.CreateBox("ph", { width: 0.06, height: 1.95, depth: 0.06 }, scene);
      back.position.set(0, 0.97, -0.42); back.rotation.x = 0.35;
      back.material = dark; back.parent = g;
      var cv = MeshBuilder.CreateBox("ph", { width: 0.9, height: 1.15, depth: 0.04 }, scene);
      cv.position.set(0, 1.17, 0.1); cv.rotation.x = -0.13;
      cv.material = canvasM; cv.parent = g;
    }
    easel(1.2, 5.2, 0.4); easel(1.2, 7.0, 0.2); easel(2.6, 8.0, -0.3);
    boxD(0.3, 4.0, 1.8, 0.9, 0.07, 3.82, dark);              // work table top (SF)
    boxD(0.4, 4.1, 0.08, 0.08, 0.72, 3.42, dark);
    boxD(1.9, 4.1, 0.08, 0.08, 0.72, 3.42, dark);
    boxD(0.08, 0.15, 1.7, 0.4, 1.9, 4.0, MAT.closet);        // shelf (SF north)
    boxD(4.6, 6.2, 0.9, 2.2, 1.6, 3.85, MAT.closet);         // shelf (SF)
    for (var ci = 0; ci < 4; ci++) {
      var cv2 = boxD(0.25 + ci * 0.16, 8.25, 0.05, 0.9, 1.2, 3.68, canvasM);
      cv2.rotation.z = 0.12;
    }
    // lights (only matter near the plan house)
    var pl1 = new PointLight("phLight4F", new Vector3(0, 2.5, 0), scene);
    pl1.intensity = 0.9; pl1.range = 14; pl1.parent = root;
    var pl2 = new PointLight("phLight5F", new Vector3(0, 5.5, 0.5), scene);
    pl2.intensity = 1.1; pl2.range = 16; pl2.parent = root;
    root.setEnabled(false);
  })();
  function togglePlanHouse() {
    planHouse.active = !planHouse.active;
    if (planHouse.root) planHouse.root.setEnabled(planHouse.active);
    if (planHouse.active) {
      planHouse.savedCam = { alpha: camera.alpha, beta: camera.beta,
        radius: camera.radius, tx: camera.target.x, ty: camera.target.y,
        tz: camera.target.z };
      camera.target.set(0, 1.2, 19);
      camera.alpha = 0.8; camera.beta = 0.85; camera.radius = 17;
    } else if (planHouse.savedCam) {
      var s = planHouse.savedCam;
      camera.alpha = s.alpha; camera.beta = s.beta; camera.radius = s.radius;
      camera.target.set(s.tx, s.ty, s.tz);
    }
    if (typeof syncButtons === "function") syncButtons();
    return planHouse.active;
  }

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
          position: { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2) },
          plan: { x: +(OX - p.x).toFixed(2), z: +(p.z + OZ).toFixed(2) },
          targetPlan: { x: +(OX - camera.target.x).toFixed(2),
            z: +(camera.target.z + OZ).toFixed(2) },
          inside: planInsideBld(OX - p.x, p.z + OZ, 0.02) },
        wallMode: wallMode, floorMode: floorMode, planHouse: planHouse.active, camMode: camMode, lightOn: lightOn,
        environment: envState,
        reflections: { textures: reflectionTextures.length,
          mirror: true, glassSides: Object.keys(glassReflection) },
        editMode: editMode, editTool: editTool, editCount: editItems.length, editSelected: editSel,
        dummy: window.HVWorld.getDummy(),
        person2: window.HVWorld.getPerson2(),
        person3: window.HVWorld.getPerson3(),
        person4: window.HVWorld.getPerson4(),
        person5: window.HVWorld.getPerson5(),
        lightLevel: lightLevel, bloom: window.HVWorld.getBloom(),
        fight: { phase: fight.phase, strikes: fight.strikes, pw: +(fight.pw || 0).toFixed(2),
          attacker: fight.attacker, dist: +fightDist().toFixed(2),
          pair: fight.a && fight.b ? [fight.a.key, fight.b.key] : null,
          qClips: Object.keys(qFight),
          constClips: Object.keys(constFight),
          c2Clips: Object.keys(c2Fight),
          hClips: Object.keys(hFight),
          clip: fight.clip, hitClip: fight.hitClip,
          hitPower: fight.hitPower,
          fighters: [fight.a, fight.b].map(function (f) {
            return f ? { key: f.key, x: +f.p.x.toFixed(2),
              z: +f.p.z.toFixed(2), hp: f.p._hp,
              airY: f.p._air ? +f.p._air.y.toFixed(2) : 0,
              pitch: +(f.p._pitch || 0).toFixed(2),
              down: +(f.p._down || 0).toFixed(2),
              kb: f.p._kb ? +Math.hypot(f.p._kb.vx, f.p._kb.vz).toFixed(2) : 0
            } : null;
          }),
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
        life: lifeGetState(),
        camp: window.HVWorld.getCamp(),
        houseConstantines: window.HVWorld.getHouseConstantines(),
        meshCount: scene.meshes.length,
        personCam: personCamTarget().key,
        personCamList: personCamList().map(function (e) { return e.key; }),
        surveil: { idx: surveilIdx % SURVEIL.length,
          name: SURVEIL[surveilIdx % SURVEIL.length].name,
          count: SURVEIL.length,
          mode: camMode === "surveil"
            ? (surveilIsIR() ? "ir" : "analog") : null,
          panDeg: +(surveilPanState().offset * 180 / Math.PI).toFixed(1),
          panCenterDeg: +(surveilPanState().center * 180 / Math.PI).toFixed(1),
          panPaused: performance.now() < surveilPanState().pauseUntil ||
            surveilPanState().dragging,
          mount: (function () {
            var c = SURVEIL[surveilIdx % SURVEIL.length];
            return { x: c.x, y: c.y, z: c.z,
              look: { x: c.tx, y: c.ty, z: c.tz } };
          })(),
          locked: surveilLocked, models: cctvState },
        shadowGens: shadowGens.length, casters: shadowCasters.length,
        surroundCount: surroundCount, dioramaCount: dioramaCount, props: propsState,
        trees: treeState, lab: window.HVWorld.getLab(),
        scale: { unit: "1m", personHeight: 1.86, site: [34, 18], mainHouse: [11, 13], atelier: [6, 12], camp: [12, 14], wallHeight: WALL_H, interiorWallHeight: 2.55, campWallHeight: CAMP.wallH, atelierCeiling: 3.6 },
        secretDoorOpen: +secretDoor.open.toFixed(2),
        se: window.HVSE ? window.HVSE.getState() : null,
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
    togglePlanHouse: function () { return togglePlanHouse(); },
    getPlanHouse: function () { return { active: planHouse.active, mirrored: true }; },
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
        pose: person5.poseName, poseW: +person5.poseW.toFixed(2),
        clips: Object.keys(p5Clips), clipWeights: person5._clipWeights || null,
        armL: person5._armL != null ? +person5._armL.toFixed(2) : null,
        armR: person5._armR != null ? +person5._armR.toFixed(2) : null,
        legL: person5._legL != null ? +person5._legL.toFixed(2) : null,
        legR: person5._legR != null ? +person5._legR.toFixed(2) : null,
        readPhase: person5.readPhase, flips: person5.flips,
        bookOpen: +bookOpenBlend.toFixed(2), hold: +holdBlend.toFixed(2),
        handDistL: person5._handDistL != null ? +person5._handDistL.toFixed(3) : null,
        handDistR: person5._handDistR != null ? +person5._handDistR.toFixed(3) : null,
        bookY: +bookNode.position.y.toFixed(2), ikDbg: person5._ikDbg || null,
        readBlend: +person5.readBlend.toFixed(2),
        sitBlend: +person5.sitBlend.toFixed(2),
        bookVisible: bookNode.isEnabled(),
        goal: person5.goal ? { x: +person5.goal.x.toFixed(2), z: +person5.goal.z.toFixed(2) } : null };
    },
    getCamp: function () {
      return { rect: [CAMP.x1, CAMP.z1, CAMP.x2, CAMP.z2],
        center: { x: CAMP.cx, z: CAMP.cz }, wallHeight: CAMP.wallH,
        chairCount: CAMP_CHAIRS.length,
        chairs: CAMP_CHAIRS.map(function (c) {
          return { index: c.index, x: +c.x.toFixed(2),
            z: +c.z.toFixed(2), dirDeg: +deg(c.dir).toFixed(1),
            distToFire: +Math.hypot(c.x - CAMP.cx, c.z - CAMP.cz).toFixed(2) };
        }),
        bonfire: { x: CAMP.cx, z: CAMP.cz,
          lightIntensity: +bonfirePoint.intensity.toFixed(2),
          flameCount: campFlames.length },
        people: ["person3", "person4", "person5"].map(function (key) {
          var p = lifePersonObj(key);
          return { key: key, x: +p.x.toFixed(2), z: +p.z.toFixed(2),
            room: roomAt(p.x, p.z), mode: p.mode,
            campChair: p._campChair, campSit: !!p._campSit,
            pending: p._campPending ? p._campPending.type : null,
            dropKickPose: +(p._dropKickPose || 0).toFixed(2) };
        }) };
    },
    getPendants: function () {
      return { loaded: pendantState.loaded, error: pendantState.error,
        shadowGens: shadowGens.length,
        lights: scene.lights.map(function (l) { return l.name; }),
        pendants: pendants.map(function (p) {
          return { room: p.room, cx: p.cx, cz: p.cz, ceilY: p.ceilY,
            bulbY: +p.bulbY.toFixed(2),
            intensity: +p.light.intensity.toFixed(3),
            angle: p.light.angle, exponent: p.light.exponent,
            range: +p.light.range.toFixed(1),
            included: p.light.includedOnlyMeshes.length,
            shadowMap: p.gen.getShadowMap().getSize().width,
            casters: p.gen.getShadowMap().renderList
              ? p.gen.getShadowMap().renderList.length : null,
            darkness: p.gen.darkness,
            contactHardening: !!p.gen.useContactHardeningShadow,
            rootY: p.root ? +p.root.position.y.toFixed(2) : null };
        }) };
    },
    getDoors: function () {
      return { loaded: doorState.loaded, error: doorState.error,
        count: doorState.count, frontSign: doorState.frontSign, names: doorState.names, debug: doorState.debug,
        doors: doorStates.map(function (d) {
          return { a: d.a, b: d.b, x: d.x, z: d.z, open: +d.open.toFixed(3),
            target: d.target, openSide: d.openSide,
            hinge: d.hingePlan || null,
            knob: d.knob ? { x: +d.knob.x.toFixed(2),
              z: +d.knob.z.toFixed(2), y: +d.knob.y.toFixed(2) } : null };
        }) };
    },
    getEasels: function () {
      return { loaded: easelState.loaded, error: easelState.error,
        count: easelState.count, frontSign: easelState.frontSign,
        height: easelState.height };
    },
    getTrees: function () {
      return { loaded: treeState.loaded, error: treeState.error,
        meshes: treeState.meshes, tris: Math.round(treeState.tris),
        placements: treePlacements.map(function (t) {
          return { species: t.species, px: +t.px.toFixed(2),
            pz: +t.pz.toFixed(2), h: +t.h.toFixed(2) }; }),
        casters: shadowCasters.filter(function (m) {
          return m.metadata && m.metadata.outdoorTree; }).length,
        bounds: scene.meshes.filter(function (m) {
          return m.metadata && m.metadata.outdoorTree;
        }).map(function (m) {
          var bs = m.getBoundingInfo().boundingSphere;
          return { name: m.name, count: m.thinInstanceCount,
            cx: +bs.centerWorld.x.toFixed(1), cy: +bs.centerWorld.y.toFixed(1),
            cz: +bs.centerWorld.z.toFixed(1), r: +bs.radiusWorld.toFixed(1) };
        }),
        sunCasters: shadows.getShadowMap().renderList
          ? shadows.getShadowMap().renderList.filter(function (m) {
              return m.metadata && m.metadata.outdoorTree; }).length : null };
    },
    getHouseConstantines: function () {
      return houseConstantines.map(function (c) {
        var primary = c.clips[c.clip];
        var drop = c.clips.DropKick;
        return { key: c.key, clip: c.clip, x: c.x, z: c.z,
          room: roomAt(c.x, c.z), ready: c.ready, error: c.error,
          clips: Object.keys(c.clips),
          clipWeight: primary && primary.animatables[0]
            ? +primary.animatables[0].weight.toFixed(2) : c.weight,
          dropKickWeight: drop && drop.animatables[0]
            ? +drop.animatables[0].weight.toFixed(2) : +c.dropWeight.toFixed(2) };
      });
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
    debugPerson5: function (o) {
      o = o || {};
      if (o.clearFight && fight.phase !== "none") endFight(performance.now());
      if (o.x != null) person5.x = o.x;
      if (o.z != null) person5.z = o.z;
      if (o.dirDeg != null) person5.dir = rad(o.dirDeg);
      person5.speedCur = 0;
      if (o.clip !== undefined) person5._debugClip = o.clip;
      if (o.goalX != null && o.goalZ != null) startTrip5({ x: o.goalX, z: o.goalZ });
      else if (o.dig) { person5.mode = "idle"; person5.goal = null;
        person5.digUntil = performance.now() + (o.digMs || 20000);
        person5.modeUntil = person5.digUntil + 1000; }
      else if (o.idle) { person5.mode = "idle"; person5.goal = null; person5.digUntil = 0;
        person5.modeUntil = performance.now() + (o.idleMs || 30000); }
      person5PlanToWorld();
      return window.HVWorld.getPerson5();
    },
    getShadowInfo: function () {
      return { enabled: scene.shadowsEnabled,
        gens: shadowGens.map(function (g) {
          var m = g.getShadowMap();
          return { light: g.getLight().name, intensity: +g.getLight().intensity.toFixed(2),
            casters: m && m.renderList ? m.renderList.length : null,
            darkness: g.darkness, blur: g.useBlurExponentialShadowMap };
        }),
        lights: scene.lights.map(function (l) { return l.name + ":" + l.intensity.toFixed(2); }),
        camDbg: { segsInt: WALL_SEGS_INT.length, prev: prevCamPlan } };
    },
    debugRead: function (o) {
      o = o || {};
      if (o.now) { // jump straight to sitting and reading
        person5.x = SOFA_SEAT.x; person5.z = SOFA_SEAT.z;
        person5.dir = -Math.PI / 2; person5.mode = "idle";
        person5.goal = null; person5.speedCur = 0; person5.digUntil = 0;
        person5.readPhase = "read";
        person5.readUntil = performance.now() + (o.ms || 60000);
        person5.nextFlip = performance.now() + 800; person5.flips = 0;
        person5.modeUntil = person5.readUntil + 60000;
        person5.readBlend = 1; person5.sitBlend = 1;
        bookOpenBlend = 1; holdBlend = 1;
        resetFlipPages();
        bookNode.setEnabled(true);
        person5PlanToWorld();
      } else startReading(performance.now());
      return window.HVWorld.getPerson5();
    },
    getAtelierArt: function () {
      return ATELIER_ART.map(function (a) {
        return { artist: a.artist, title: a.title, ratio: a.ratio,
          ready: !!(a.texture && a.texture.isReady()),
          size: a.texture ? a.texture.getSize() : null };
      });
    },
    getBloom: function () {
      return { on: bloomOn, pipeline: !!pipeline,
        threshold: pipeline ? pipeline.bloomThreshold : null,
        weight: pipeline ? pipeline.bloomWeight : null,
        kernel: pipeline ? pipeline.bloomKernel : null,
        scale: pipeline ? pipeline.bloomScale : null };
    },
    setBloom: function (on) { setBloom(on); return window.HVWorld.getBloom(); },
    getVertexSnap: function () {
      return { on: vertexSnapOn, strength: vertexSnapStrength,
        grid: vertexSnapGrid(), materials: vertexSnapMaterials.size,
        sceneMaterials: scene.materials.length };
    },
    setVertexSnap: function (o) {
      o = o || {};
      return setVertexSnap(o.on, o.strength);
    },
    getLightAdjust: function () {
      return { level: lightLevel, temp: lightTemp, shadow: shadowStrength, bloom: bloomOn };
    },
    setLightAdjust: function (o) {
      o = o || {};
      if (o.level != null) {
        lightLevel = Math.max(0, Math.min(2, +o.level || 0));
        try { localStorage.setItem("hvLightLevel", String(lightLevel)); } catch (e) {}
      }
      if (o.temp != null) lightTemp = Math.max(-1, Math.min(1, +o.temp || 0));
      if (o.shadow != null) shadowStrength = Math.max(0, Math.min(1, +o.shadow || 0));
      try { localStorage.setItem("hvLightAdjust",
        JSON.stringify({ temp: lightTemp, shadow: shadowStrength })); } catch (e) {}
      applyLightAdjust(); updateEnvironment();
      return window.HVWorld.getLightAdjust();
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
    getFight: function () {
      return { phase: fight.phase, clip: fight.clip,
        dist: fight.a && fight.b ? +fighterDist(fight.a, fight.b).toFixed(2) : null,
        hitClip: fight.hitClip, hitPower: fight.hitPower,
        strikes: fight.strikes, attacker: fight.attacker,
        strikeT: +fight.strikeT.toFixed(2), hitT: +fight.hitT.toFixed(2),
        cushion: (function () { var c = cushionItem();
          return c ? { x: +c.x.toFixed(2), y: +c.y.toFixed(2),
            z: +c.z.toFixed(2), held: !!c.held,
            thrownBy: c.thrownBy, rest: c.rest,
            vx: +c.vx.toFixed(2), vy: +c.vy.toFixed(2),
            vz: +c.vz.toFixed(2) } : null; })(),
        fighters: [fight.a, fight.b].map(function (f) {
          return f ? { key: f.key, x: +f.p.x.toFixed(2),
            z: +f.p.z.toFixed(2), hp: f.p._hp,
            airY: f.p._air ? +f.p._air.y.toFixed(2) : 0,
            pitch: +(f.p._pitch || 0).toFixed(2),
            down: +(f.p._down || 0).toFixed(2),
            getup: +(f.p._getup || 0).toFixed(2),
            kb: f.p._kb ? +Math.hypot(f.p._kb.vx, f.p._kb.vz).toFixed(2) : 0,
            rootY: +f.root.position.y.toFixed(2),
            rootRotX: +f.root.rotation.x.toFixed(2),
            nodeRotX: f.node() ? +f.node().rotation.x.toFixed(2) : null
          } : null;
        }) };
    },
    debugHoldFight: function (on) { fight._hold = !!on; return fight._hold; },
    debugStrike: function (clip) {
      // verification: force the next strike type, start it now
      if (fight.phase !== "brawl") return null;
      fight.nextStrike = fight.t;
      fight.strikes = clip === "Throw" ? 10
        : clip === "DropKick" ? 4
        : clip === "Kick_Right" ? 3 : 0;
      return clip;
    },
    debugFight: function (aKey, bKey) {
      fight.cooldownUntil = 0; fight.seekAt = 0;
      if (aKey && bKey) {
        var fa = FIGHTERS.filter(function (f) { return f.key === aKey; })[0];
        var fb = FIGHTERS.filter(function (f) { return f.key === bKey; })[0];
        if (fa && fb && fa.ready() && fb.ready()) {
          fight.phase = "none"; fight.a = null; fight.b = null;
          startFight(performance.now(), fa, fb, true);
        }
      }
      return window.HVWorld.getState().fight;
    },
    getCollisionStats: function () {
      return { frames: collisionStats.frames,
        lastMaxPenM: +collisionStats.lastMaxPen.toFixed(4),
        worstMaxPenM: +collisionStats.worstMaxPen.toFixed(4),
        worst: collisionStats.worst,
        lastIntendedMaxPenM: +collisionStats.lastIntendedMaxPen.toFixed(4),
        worstIntendedMaxPenM: +collisionStats.worstIntendedMaxPen.toFixed(4),
        worstIntended: collisionStats.worstIntended,
        lastPropMaxPenM: +collisionStats.lastPropMaxPen.toFixed(4),
        worstPropMaxPenM: +collisionStats.worstPropMaxPen.toFixed(4),
        worstProp: collisionStats.worstProp,
        worstFloorPenM: +collisionStats.worstFloorPen.toFixed(4),
        worstDeltaM: +(collisionStats.worstDelta || 0).toFixed(4),
        segments: collisionStats.lastSegments,
        colliders: collisionStats.lastColliders,
        solveMs: +collisionStats.lastSolveMs.toFixed(3),
        avgSolveMs: collisionStats.frames
          ? +(collisionStats.totalSolveMs / collisionStats.frames).toFixed(3)
          : 0 };
    },
    resetCollisionStats: function () {
      collisionStats.frames = 0;
      collisionStats.lastMaxPen = 0; collisionStats.worstMaxPen = 0;
      collisionStats.worst = null;
      collisionStats.lastIntendedMaxPen = 0;
      collisionStats.worstIntendedMaxPen = 0;
      collisionStats.worstIntended = null;
      collisionStats.lastPropMaxPen = 0;
      collisionStats.worstPropMaxPen = 0; collisionStats.worstProp = null;
      collisionStats.lastFloorPen = 0; collisionStats.worstFloorPen = 0;
      collisionStats.worstDelta = 0;
      collisionStats.totalSolveMs = 0;
      return window.HVWorld.getCollisionStats();
    },
    getColliders: function () {
      return allColliders().map(function (c) {
        return { name: c.name, shape: c.shape, x: +c.x.toFixed(2),
          z: +c.z.toFixed(2), hx: +c.hx.toFixed(2), hz: +c.hz.toFixed(2),
          y0: +c.y0.toFixed(2), y1: +c.y1.toFixed(2),
          rotDeg: +deg(c.rot).toFixed(1), dynamic: !!c.dyn };
      });
    },
    getPerf: function () {
      var active = 0;
      try { active = scene.getActiveMeshes().length; } catch (e) {}
      return { fps: Math.round(engine.getFps()),
        meshCount: scene.meshes.length, activeMeshes: active,
        drawCalls: engine._drawCalls ? {
          current: engine._drawCalls.current,
          average: Math.round(engine._drawCalls.average),
          lastSecAverage: Math.round(engine._drawCalls.lastSecAverage),
          total: engine._drawCalls.total,
          frames: engine._drawCalls.count } : null,
        canvas: [canvas.width, canvas.height],
        hardwareScaling: +engine.getHardwareScalingLevel().toFixed(3),
        devicePixelRatio: window.devicePixelRatio || 1,
        lights: scene.lights.length,
        shadowGens: shadowGens.map(function (g) {
          var m = g.getShadowMap();
          return { light: g.getLight().name,
            size: m ? m.getSize().width : null,
            casters: m && m.renderList ? m.renderList.length : null,
            refreshRate: m ? m.refreshRate : null };
        }),
        reflections: reflectionTextures.map(function (t) {
          return { name: t.name, size: t.getSize().width,
            refreshRate: t.refreshRate,
            renderList: t.renderList ? t.renderList.length : null };
        }),
        bloom: window.HVWorld.getBloom(),
        updateMs: +perfStats.updateMs.toFixed(2),
        renderMs: +perfStats.renderMs.toFixed(2),
        frameMs: +perfStats.frameMs.toFixed(2),
        avgUpdateMs: perfStats.frames
          ? +(perfStats.totalUpdateMs / perfStats.frames).toFixed(2) : 0,
        avgRenderMs: perfStats.frames
          ? +(perfStats.totalRenderMs / perfStats.frames).toFixed(2) : 0,
        collision: window.HVWorld.getCollisionStats() };
    },
    debugStepWorld: function (seconds) {
      // verification: step behaviour/physics logic at 30Hz physical
      // time without rendering (headless SwiftShader frames are too
      // slow to walk anywhere). Pose/collision still verify on real
      // frames afterwards.
      var t = performance.now(), left = Math.max(0, +seconds || 0), n = 0;
      while (left > 0) {
        var dt = Math.min(1 / 30, left);
        t += dt * 1000; left -= dt;
        updateDoors(dt, t);
        updatePerson3(dt, t); updatePerson4(dt, t); updatePerson5(dt, t);
        lifeUpdateActivities(dt, t);
        updateDynFurn(dt); updatePhysics(dt, t); updateFight(dt, t);
        updateHouseConstantines(dt, t);
        if (typeof PHYS !== "undefined" && PHYS) PHYS.frame(dt, t);
        checkStuck(t);
        // render once per game second so animation pose + collision
        // solver run on the stepped state
        if (++n % 30 === 0 || left <= 0) scene.render();
      }
      lastT = performance.now();
      return window.HVWorld.getState();
    },
    debugLifeStep: function (seconds) {
      // verification: advance activity logic in physical-time steps
      // without waiting for headless frames (dt capped per step)
      var t = performance.now(), left = Math.max(0, +seconds || 0);
      while (left > 0) {
        var dt = Math.min(0.05, left);
        t += dt * 1000; left -= dt;
        lifeUpdateActivities(dt, t);
      }
      return lifeGetState();
    },
    debugSetRoom: function (room, odor, dust) {
      if (!lifeState.rooms[room]) throw new Error("room");
      if (odor != null) lifeState.rooms[room].odor = Math.max(0, Math.min(100, odor));
      if (dust != null) lifeState.rooms[room].dust = Math.max(0, Math.min(100, dust));
      return lifeGetState();
    },
    debugActivity: function (person, kind) {
      var map = { person3: "person3", constantine2: "person3",
        person4: "person4", human4: "person4", person5: "person5" };
      var k = map[String(person)];
      if (!k || !LIFE_ACT[kind]) throw new Error("debugActivity(person, kind)");
      lifeStartActivity(k, kind, performance.now(), true);
      return lifeGetState();
    },
    debugProp: function (name, o) {
      o = o || {};
      var it = physItems.filter(function (i) { return i.name === name; })[0];
      if (!it) return null;
      if (o.x != null) it.x = o.x;
      if (o.y != null) it.y = o.y;
      if (o.z != null) it.z = o.z;
      if (o.vx != null) it.vx = o.vx;
      if (o.vy != null) it.vy = o.vy;
      if (o.vz != null) it.vz = o.vz;
      if (o.held != null) it.held = !!o.held;
      if (o.thrownBy !== undefined) it.thrownBy = o.thrownBy;
      if (o.hitDone != null) it.hitDone = !!o.hitDone;
      it.rest = false; it.resetAt = 0;
      it._px = it.x; it._py = it.y; it._pz = it.z;
      syncPhysMesh(it);
      return physState();
    },
    getInteractionAnchors: function () {
      return { counter: INTERACTION_ANCHORS.counter.contact,
        sink: INTERACTION_ANCHORS.sink.contact,
        wc: INTERACTION_ANCHORS.wc.contact,
        sofa: INTERACTION_ANCHORS.sofa.contact,
        shelf: INTERACTION_ANCHORS.shelf.contact,
        cushionUseDistance: INTERACTION_ANCHORS.cushion.useDistance,
        beds: { person3: bedAnchor("person3").contact,
          person4: bedAnchor("person4").contact,
          person5: bedAnchor("person5").contact } };
    },
    getClipMetadata: function () { return CLIP_METADATA; },
    getLife: function () { return lifeGetState(); },
    setNeed: function (person, key, value) {
      return lifeSetNeed(person, key, value);
    },
    tickLife: function (seconds) { return lifeTickFast(seconds); },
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
    // v5.11: future people register here (or via FIGHTERS /
    // HOUSE_CLONES) and join the person-camera cycle by default
    registerPerson: function (entry) {
      registerPerson(entry);
      return personCamList().map(function (e) { return e.key; });
    },
    setCamMode: function (mode) {
      if (["free", "person", "doll", "surveil", "lab"].indexOf(mode) < 0) throw new Error("camMode");
      if (mode === "surveil" && camMode === "surveil") surveilIdx++;
      setCamMode(mode); return window.HVWorld.getState();
    },
    openLightPanel: function (open) {
      return { open: setLightPanel(open !== false) };
    },
    goLab: function () { goLab(); return window.HVWorld.getLab(); },
    leaveLab: function () { leaveLab(); return window.HVWorld.getLab(); },
    getLab: function () {
      return { active: labState.active, built: labState.built,
        stations: labState.stations.slice(),
        rainForce: labState.rainForce, atmoForce: labState.atmoForce,
        labLightIntensity: labLight ? +labLight.intensity.toFixed(2) : null,
        smoke: labSmoke.length, fog: labFog.length };
    },
    labRead: function () { return labRead(); },
    labDropKick: function () { return labDropKick(); },
    setWeatherOverride: function (o) {
      weatherOverride = o == null ? null : {
        status: "override",
        temperature: o.temperature == null ? 8 : o.temperature,
        humidity: o.humidity == null ? 90 : o.humidity,
        cloudCover: o.cloudCover == null ? 100 : o.cloudCover,
        weatherCode: o.weatherCode == null ? 63 : o.weatherCode,
        observedAt: null, fetchedAt: new Date().toISOString() };
      updateEnvironment(); updateWalls();
      return window.HVWorld.getEnvironment();
    },
    getRain: function () {
      return { intensity: +rainIntensity.toFixed(2),
        active: rainMesh ? rainMesh.thinInstanceCount : 0,
        enabled: rainMesh ? rainMesh.isEnabled() : false };
    },
    resetCamera: function () {
      camera.alpha = HOME_CAM.alpha; camera.beta = HOME_CAM.beta; camera.radius = HOME_CAM.radius;
      camera.target.set(-3.5, 0.7, -0.5);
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
  // v5.14 (Shoma): icons were clean line drawings. True 16x16
  // pixel-art PNGs, shown at 24px with image-rendering:pixelated
  // so every dot is visible, SimCity 2000 style.
  function hvIcon(uri) {
    return '<img class="pxicon" src="' + uri + '" alt="" aria-hidden="true">';
  }
  var HV_ICON = {
    person: hvIcon("data:image/png;base64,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"),
    doll: hvIcon("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJMAAACTCAMAAAC9O9snAAAA/1BMVEV0a2KQd2ynoJinoJhJPTGVeXOdhX6noJjTvaHTvaEoIh0dEwxJPTFyWUuTe2mdhX6dhX6noJjTvaHk07zk07z+/v6PeGnp17IOBwQyJB2zPT5JPTEdEwypfopyWUvTvaHIV1fGpoxeUkt0a2KdhX5xOC/x6t6noJgsIx2noJiVbmLx6t76+fd0a2INBwRJPTHTvaEdEwzk07zk07xeUkteUkt0a2Lx6t6ReG1JPTF0a2LTvaFeUkudhX5eUksyJB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjemNSAAAAQHRSTlPSQUEIQ9NB0UG7R7g8vr6+xL7avtkA/v/+/v/+/v///////v7////+2Cb/BP8o2dQm1wgk0y5CJTG7uwi9LkS9bCR9ewAAE3FJREFUeNrtnIl227iShpWkl3tn3xoiDAoUQdCUqHEky47j2Fne/62m/iqABEVqccedmTMnOI7tWLL4qVD4awHo2R//98bsJ9NPpp9MP5l+Mv3vMG02m480Nkcfv5NBT9n8IKbnx5uHp9ns6cv+2ONPs3seTw+P680PYNrsH7+tbnOt9XY9aYbNl09a5zz0avW02/zFTJu73frNNgcRXXb7Zv18+Iz97svXldFhGL16GD/nVZk266ftdpXntqVR5/nq083+0EiftyvnvVdK0Wdv9fg5r8i02dytH1Y8JXaxXC6vtM7y1cOXdHI2+4eV1q4pfRiOnv3piE/Nvt9Ejw+fV7dZZqy1IMKg+btdfXrc90962DpHT7COvoRvzOqXD+/+CqbN+hOA8kwDKDJd1TXZavu4D4a4+7QyZVEoncnIjSobb27/8Wbz2kzw7K8rXMPZq2XKRFQ5TeAvN2u21W6Vm6YoOyZtfenpf+9fm2mzXz/dk2fTMqpVWTKNfFpGU93efvuA1bVeZcRU+ApzZ4wBUuVem2nz8W739h5yY9RiES0UP8u3NUyyutlvNmAq5t1oaPER3msz7Z7u77eabFTbBWwUJg1fAhhZih7V2errzfrhNjNlz1QqBS8npg+vyLR/Q4s/y+t2AaLOiYamYlvl2e1qRT6X2KlQWIPudZn2rNmkMPXAra8Opg9fagg75rC3E60/YyAJr8m0//KZrFTbq6t0qUXLLFNC/MDqlKkoAtMr2mkTfFsL0NUQajBxEbKGpQJTUQQ7vZ4/bZ5vKG6R79Y1Xa4srw5kKfWs5CfkVYdz90pMFNh2HNjYj66u6CqLZcoUF1zvVdFiQ6aKmewrMH1cv3m6X2XakI1wOb5IUfbXnlh9gZXCck1PL1Kmyn63Pm0+/n3GwV/WGojIW0lr2mUQpd65g1MlM1rXbVmWBf9GaqfvYtrc/a4MBSqxUQkbNRQkPJMFmwynMHH/EGtsyUzzV2EiR3o7M6Tadc02kTlo6Aeev1sm83W17BUqWDCaqlaM9BpMm4+7t//Cy58U6YqEG/ZXpMMk5PTaZDKaloMVODLaUizVlj3Td8S7zd3fZ1sty59G8FMDccY/rVhyiqFkdkzL5SBVqFt+Q9/JtNm9/ZWmDa6NC+A1KaxXBjgGBYE2zsNRyuUYpY8y3TdtW3wvE7J/FBqQSPajovRkI8orNQcIoxnO4u2Xi+VhZnegD0gW6vI7mTa7rwhtLRb8csF5hq80Z5YhvzaSy8qUquG0TYoWOVVNtqXgnJFm7l/KtF8/INqybENd5kVD7omsSRtBApQxyMYr1ZCpFr2pDpC6FYgEFAUenPH9P4Tk+FKmzd1vnyiPthaSxKLdeHFtjuqBqSLnondM5BWbarFM/SpN9Drr1VQBIkMF1O1EQTU7LgBv/hmFLZcjC0FSJCkwkqsq0FTEw4PL25yqtyJEm3FadTWUT1nHmD+qh3f7i5g2u3+9p1kzNeqRRcH5amXw1sg7CYmgVBwL/kyPal0V0VRx+upgmSEYpS+iLJSyUyF4825zlolkm9N/yZHk3Sv2gFwzEFmoaiPNQipuh3rBs6B2popMh8bC+hPf4hddPez2m5NMH+/eft7CbS3/OosczQ8JAC1/47oZW+BjsfBIyYkKlS3EyiLeSNkQpjAJ0mOZqLGKV58eEreajR3pP38XI7XsSPCkkmctC4tNgDDos/ILrEiqIFWlEG2y3EptMoh9y6TaGjo/TEUvvvq87kw1GznSrxXpoCSSpRQ+UDcCMpojJzF5ZgLRAkiBCcaEXBl6QiGmGthqwDRQMGTs+v4hysLswEh/+zcOGJIkscdWrCS5qyzNXKXazkoL9iQA0QeBlXjMwj+ChKqYsEzI+jKVUrZVvoqyMBtq5L//6rBMRSWlFjNsI8oLSS5NdCVh8l6Wf8hpyVhwK/wCP1JwFjPWzymZt/Rbt1/X3B+aDWqkeyhNLeVIyfWq45pD1hpJNrw6QtEULSRJ66lKbndxu840c8lCx8nxMrFUpw45+kOfd0Om/eOW83/OIyVH1dINdJUokHEquLYMX6ZEwVZekXjhF5X8BHowSK0mE3jkMVTdrB7uNh3T5m79m2RJyNtA5CtOSIzodUu+4gJTHOUIiWM05AqmwnzD19UgYZ+wmyw/pKJarz6/uYtMd09UtjHQcoEZKbD+OY5EMVqMmYopprIUW5EwZLqJtor6NNFS6EIivCrPt/8RmPZvtzpnaW35rdHA+iQ9qno1GjJJGTJBBS64FVagDbqwSJKF5ZgpPgQBNc0suNJ9mDZKA2mtxTZ2jLNTTIumPMYEaSg5MuNFmk5Dh1p+yASXgiEC0/qz1i2mjS5DC9qyalM60oX+wGQCnUjmpD91xS6MXeWSsEsdeDWp4x1ZPWDarLccSni1WTYSFluYNxUhOqagmM0JJnF2Njg5uxLrpfX6ICQHI7E6m4RJcYjw0EhO2qwK0xY5mEmpM+susRREFBU4Be+GJ7mcZIpGkgbs6v6/wtwRE/ki2Yh9QHf5UbrMhKl3p+aIN6VceI94SbJVyX52UNVEzYxGIoHafRSmHfmTL8uG1z/yEcWOtFiMmA5d/AwWhEGCIL3nxFQDT6pFLzFuPzxHzdx/2SI3ordkkPQ7NTLSmIn1qShPM+EZJbsVpWPO839DydWZKSTBGO9/ee5jy3695cCmpPgaA4EJMdiHqOLZn8rTdmJNYF1AvsNpIqdjaRJTh+WWIYuSftSsD3b0c3oncw+mdoqJ/YnLA9cVLkEt6PfKtrXlAMnDlYwVKst5IVfyLKFdDyG4Es1TFmrQWdJdxpzjlYydIBKmygY5zcI7C+KK4hbdgDR1Eemlh8rgVdbEkplM1dtIXoHTwQMm7D+w5KpjTAtiwrsNSOiPx6ENXbZVbc3LS5BscEtjsPPBeajh4rCcS9Oj7qYt44IRTI/TTEfthKkwFJN9V0Up2YurOCumC6s6Cx0p5PCSrJRkCBtM5bD7w+kzkrM4a2wkx1a8fTxupwmiZuEh/Npfd+O/ZVzPkZvmNEdtneVKpq/wjieJ4nlN2ocflt6Sx3ItDdxFsFFuuIOPYuyonY4wkXOT9DnXEEuHE6Aa7512xGTAJP6t6JtrViiLGDGPTGWJioNqZsUCIHrITKRiL7MTy7FTTcPyzVlo0VmLPje8Hql0r7BO5t4ZVQTVpODA3bx5QSG5KopGDK6lPMNw3HYA03Efr0Y2co5DTjMcDCemIirDm5sONilcrsso5FbHxqciJm6Exu1OHbohVSh53l/OxHk5JS6HSLiOzOP1vGmsBRP7b2GyhKmmxaqEKa9CCcs6YmwY6iVMSgoWYnKMMb9OR7DQ9ZzmA2F7zIT11iZMbKeCNRfbnQFIxsVMckSBgjJZ5frAt+OsUfRvAG8hqBZ+VBieOwksLVAjkyXHL7hTJN2rpD9zmqn38YoFm5buJI/M2ryBRgUmXTGTYxWVUNcClZmqTOykhKbrhhxn2o6Y0ChEsuCKI0A05mQkIFFairkTJsKk67JOc7/MuIZZSARk7jBjPVN70k7XAyYHtWuUUXP2I/Gda9Fp/h4TodjnOCRjkqogUAX6VeLK2sgPi6pjQhVr7Xk7jefO8S5u4ypZ+NCkwcKb47+KiehDtMAGpjlliFSwam6/qimmw2Gzy5g0M7kgRZJYFk34WkABGjESN8S4PCOBkkFBxNI/x4VxZLISno0dM7nsknVHc8dVukhAXGaJFFyLmXBWACmb4XrA8PpmVQeT9GK4JIo+Ps102p+GTMF5JodnK1GSJ4GCA1inhGCqESPZ2aCevZ2qy5km7XRs4J2zkYxE0xxenZiAmCh7ySWm1ZI/BTtN+ZO7zMe54VY0o1GEaNeIL3H80rzBYCwKAa4NKM20OKCFoAYoAzPaE0zZtD6NtKDhpeaT0Xjh8p4XnQsBXrJzyvLinr012K9DbmtEjriDd4LpmGYGJt+tOxVR1MQgrbRGUnMXS4WuMjcaJ9lItGApPJdb6Kfn7vacndATo9dVbPmJQa/b2rBXxj4bbcShzcjuBSeTlMCwQNjI5C5k2kUmLUy8cUBMNs+mB0708T5AxlcYNhJLa+LBxyynOUQVTIWMriD9RzTziJ3mgUnJcsqFqa9P+pHzCTrZOOOV5g/qTdUdfHRBM+dnmY7GYOS4KEWoQMFmhZbje6PBW1Q5PKk6NNKwCC673tn3MPHiteIAsL2Loftg+nkPdspIRwa99Au1YNUxaSN9SCQ6yHN8ORrY9OEsSJEklGX5QibzYqZYc1w2kLOMo8/oJ3HuXhSDw9yVCmnZ9elx7vHpQblW86eY/opxPfT+l8WW+Y8YWHfqch2X3/lzVzrbsYvPYCb/Ejs16q8cTcfkX2AnlWh1J934ml86+qdmo4eqMVPb2+k00yichN6c9OcORjZ1+XwyTtoTc3cy3klnYZQI6NgHMeEZB09xcqYGqZRUdfxJftWEzq5LW3gvqRGCeFRhxO/RNYnRrqqSKpbPG8SEN6cKuOAAxcdZrBxhD4dtejsdztz03I2YhkOYuKROWGW3MRk649PrRh8E7rB1cTrevZCp4nNY/WwMjj8MmFzBKZ0Z5REY1Z+LwRNMLZisHqZ0KJuG8xeYJM10w2ZAPWAKl2hTS7+QKRyS6X2c/TtHxyImP05yomrEJNeWCrBnqobv+AImvxhnXIYbY71YN95INQel8Q4lE1xd5s6b4dLCSuQjgUmu0r4kV0F/fMRkMFM+2SZAU5m3aLisAZ+TxelkWyM1tg03/5yszc8z8RZrysSPxlKPCzwcY0uZpM0YmGDANK0lkzp9sjY/x9Sf24kuaLiqqVxoNrnKVy5hcnIyypmcL+uHlkDtY9I6+M8wJTsaPrFTE3q/Fb2or6KdGs7ctRwfoYKc0qUJJgk2k1rQXmYnNYAiUzFTUaEYABMVSBXHCzDhOL8mSvQ1OybXdl6MRRcioNQtHRPu+Wov6GH0cxegeqY5MV2TtVzKJNUEMVVoJpi8CkxJcEVzg9t4KVMrJuqozjD5wS5C4uMyd5ijIRNXhXCyUAb4oE9sK8dnvC3vPI3nrjPUmX6mH223RH9y8djRAZOX3rv3Ui4xE2zQMdnjTCdq88uYwsIzrhkwSdlbYN+CmVBMt8GjxE51mLshU9vr+AuZfMIUMqeKj9lmHF6SwjwymZ4Je6PMZPKBZrYv6h2OmaCFYPJVpGIt4BCo0aQqDpmw7thXQNS3fc70WD9cyuRVxbvNYV/K80fDTJwJI4zEqiRh6gJAjls9ppnaA6avu4+baSbnh0aSE6wIstzJLPj0iedEIdMW27rGh/5JYGp6S+joTbU5a6dsdf/028ezTArxAu/UchYXYh0EwXE3vJZtltCoHzFxh6q2aG22ybqbZJJtxvvfz80dznXQ4oIZWmY46IqhZVlj09lPM6GtZm1rcXtL6c7lBdw/dhcwwfa86zWq8HSNnbC6ZzqYO4+Z02HnEIH65LoLWV+Wn/VxJP0+bsVJfGo7/2QrcbdOxR5Vx+SCj9C0Bxc/8PF22k5ZdpaJkrS6bwF2rUBuzJfKsuvm2CITqKZnamXnAEymDs87ziQd5BNMg/1pSDVbB+25YbOOkfjFXDyUkWoBdjgzbpPzOOXjVVKAnPUnMMUXVd03IXjK3Q6hRR7q4GAn0nGLXVK5S6qQrYVjTFUsIU77U0x+q5wlKAysofCm46EcLUx9W6HzJ7KS80r1drXH9u9c0lxYzU7ZiZ7Lp23A1HXfoTNY3OEoMMsDHzoJcVDygsDUm5ita44wVaYjev/t6930HrXYiSaZZUhj0yTL+7MchiNdDmcCEx9fcNwERmO9Z8qjggcj60mmyvXu/f6XL89/HGXCxOGsgxGFQWSJJ8y6m8ZZLoOdZA+It36QigYmRKQeSsuNAQdMiSu9/4Zj7ceZKj7xZ2UjyNaGq+u8181MBwmXzXreX0X+FJhw8Ivv2GvjilSHc9eKlfoVd/uV/5TG0dzXV+FQtBE7GSen3sLfjoD5cDBM7i+RHJMPOcW503xTQ5u086fXXWKl2w9ym8R0DOYtICfpbGDScpsUfJlmAXubeYt0jTel4y50ygRxxw/5RLec0xqvu0QpCend4T0S6T4CDl/E7USLRRVOBprBFhBWH5/nTrYTC2HyvDbUwYZIsFOJ3Rzuo9l+wVE+9+6PE0zsILb1rNoqLrnB8kVsZimQ3LfvM3dMnKNwNwxLDunKQbyrKrm5LFjpn96N77np+5k5O5IP753eFXd2rB8GFhc8y3ufdsY7L9HGpEIQGqIuYUq8O1vdPP9xigmbhHLdk0d5kdiVEweRPa4ejhmkVDV8MJ4NsXInT6cB6d81Ge+9NtYOt6WGe0uHe1LJI+GATUHVMLrz4w02igsqMknmHDVgcGdgwrSa2m+Z2JI6/XBC2P0n7mVFUegPJXDMXX04dq8bMeX+h2wBleHkRkT6cvSeQDDFxTvI3c6N+ZHvj43Su1SVxn8iZ8hUjZ2Ab9FKXrAoBlvPg0fOwYTXk6bjpCsdMn26vZ1qn736qLpwQlHz28Tf7Jklf3no5usq/xGjOzF6f//0+Hz6/uDN+lv240auZ3+7uzt7H/Xzh2+r1xvb049uPx/7813D+xSf16fHbre+aOzScewpd5uff5/u/x3T/wD6rOWf0HvV2QAAAABJRU5ErkJggg=="),
    surveil: hvIcon("data:image/png;base64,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"),
    free: hvIcon("data:image/png;base64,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"),
    wall: hvIcon("data:image/png;base64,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"),
    reset: hvIcon("data:image/png;base64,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"),
    light: hvIcon("data:image/png;base64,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"),
    lab: hvIcon("data:image/png;base64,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"),
    edit: hvIcon("data:image/png;base64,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")
  };
  var bar = document.getElementById("hvCamBar");
  var wallBtn = null, floorBtn = null, lightBtn = null, labBtn = null, camBtns = {};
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
    if (labBtn) labBtn.classList.toggle("on", labState.active);
    if (planBtn) { planBtn.classList.toggle("on", planHouse.active);
      var pl2 = planHouse.active ? "元の家に戻る" : "間取り図の家（取手井野3K+SF・反転タイプ）";
      planBtn.setAttribute("aria-label", pl2); planBtn.title = pl2; }
    if (lightBtn) lightBtn.classList.toggle("on", lightPanelOpen);
  }
  if (bar) {
    bar.innerHTML = "";
    bar.style.flexWrap = "nowrap";
    var btnStyle =
      "flex:1 1 0;min-width:0;height:36px;padding:2px;" +
      "display:flex;align-items:center;justify-content:center;";
    function mkBtn(label, fn, icon) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "hv-kenney-btn win95-btn"; b.style.cssText = btnStyle;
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
    lightBtn = mkBtn("光の調整", function () { setLightPanel(!lightPanelOpen); }, HV_ICON.light);
    labBtn = mkBtn("実験場", function () {
      if (labState.active) window.HVWorld.leaveLab();
      else window.HVWorld.goLab();
    }, HV_ICON.lab);
    planBtn = mkBtn("間取り図の家", function () {
      window.HVWorld.togglePlanHouse();
    }, HV_ICON.edit);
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
  /* v5.65: dead building-edit panel code removed (was if(false)).
     Edit state/API stay; no panel or button is created. */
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

  /* v4.99 lightweight (Shoma: heavy): merge static surroundings
     (~260 meshes, few materials) into one mesh per material.
     Draw calls were the main cost: 1089 meshes total, each drawn
     in the main pass plus shadow/reflection passes. */
  (function mergeStaticMeshes() {
    var byMat = {};
    scene.meshes.slice().forEach(function (m) {
      if (!m.metadata || !m.metadata.mergeStatic || !m.material) return;
      if (m.getTotalVertices && m.getTotalVertices() === 0) return;
      // furniture small parts (mergeKeep) group by material + 4m zone
      // so frustum / shadow culling still works; surroundings keep
      // the old whole-site grouping and stay out of reflections
      var keep = !!m.metadata.mergeKeep;
      var zone = Math.floor(m.position.x / 4) + "," +
        Math.floor(m.position.z / 4);
      var k = m.material.uniqueId + "|" + zone + "|" + (keep ? "k" : "s");
      (byMat[k] = byMat[k] || []).push(m);
    });
    Object.keys(byMat).forEach(function (k) {
      var list = byMat[k];
      if (list.length < 2) return;
      var keep = !!(list[0].metadata && list[0].metadata.mergeKeep);
      var merged = Mesh.MergeMeshes(list, true, true, undefined, false, false);
      if (!merged) return;
      merged.isPickable = false;
      merged.receiveShadows = true;
      if (keep) {
        // furniture keeps casting shadows and appearing in reflections;
        // drop the disposed originals from every shadow generator
        merged.metadata = {};
        list.forEach(function (m) {
          shadowGens.forEach(function (g) { g.removeShadowCaster(m); });
          var ci = shadowCasters.indexOf(m);
          if (ci >= 0) shadowCasters.splice(ci, 1);
        });
        addCaster(merged);
      } else {
        merged.metadata = { neverGhost: true, noReflect: true };
        list.forEach(function (m) {
          shadowGens.forEach(function (g) { g.removeShadowCaster(m); });
          var ci = shadowCasters.indexOf(m);
          if (ci >= 0) shadowCasters.splice(ci, 1);
        });
        addCaster(merged);
      }
      groups["1F"].push(merged);
      merged.freezeWorldMatrix();
    });
  })();
  // static meshes: skip bounding-info sync each frame
  scene.meshes.forEach(function (m) {
    if (m.isWorldMatrixFrozen) m.doNotSyncBoundingInfo = true;
  });
  var SPOT_SHADOW_RADIUS = { bonfirePoint: 12, labLight: 6 };
  pendants.forEach(function (p) {
    SPOT_SHADOW_RADIUS[p.light.name] = p.radius;
  });
  function refreshShadowCasterLists() {
    shadowGens.forEach(function (g) {
      var light = g.getLight();
      var radius = SPOT_SHADOW_RADIUS[light.name];
      if (!radius) return; // sun: every caster
      var lp = light.position;
      var isPendant = light.name.indexOf("pendant-") === 0;
      var list = shadowCasters.filter(function (m) {
        if (isPendant && m.metadata && m.metadata.outdoorTree) return false;
        // movers (people/props) are distance-trimmed too: with
        // twelve pendant shadow maps, casting everyone into
        // every map was the main cost. Their bounding sphere
        // centre follows the root node, which is where they are.
        var bs = m.getBoundingInfo().boundingSphere;
        var d = Math.hypot(bs.centerWorld.x - lp.x,
          bs.centerWorld.z - lp.z);
        return d < radius + Math.min(bs.radiusWorld, 2.5);
      });
      g.getShadowMap().renderList = list;
    });
  }
  refreshShadowCasterLists();

  var lastT = performance.now();
  var frameNo = 0;
  var perfStats = { frames: 0, updateMs: 0, renderMs: 0, frameMs: 0,
    totalUpdateMs: 0, totalRenderMs: 0 };
  // zero-penetration solver runs on the evaluated pose, before the
  // world matrices for drawing are computed
  function applyDropKickPose() {
    [person3, person4, person5].forEach(function (p) {
      p._dropKickPose = 0;
    });
    if (fight.phase !== "brawl" || fight.clip !== "DropKick" ||
        fight.strikeT >= 0.9 || !fight.a || !fight.b) return;
    var atk = fight.attacker === 0 ? fight.a : fight.b;
    var w = Math.sin(Math.PI * Math.max(0, fight.strikeT) / 0.9);
    atk.p._dropKickPose = w;
    if (atk.key === "person5") return; // real DropKick clip
    var bones = atk.key === "constantine2" ? c2Bones : hBones;
    var thighNames = atk.key === "constantine2"
      ? ["L_Thigh", "R_Thigh"] : ["thigh_l", "thigh_r"];
    var calfNames = atk.key === "constantine2"
      ? ["L_Calf", "R_Calf"] : ["calf_l", "calf_r"];
    var axis = new Vector3(Math.sin(atk.p.dir), 0, Math.cos(atk.p.dir));
    thighNames.forEach(function (name) {
      var node = bones[name];
      if (node) node.rotate(axis, -1.28 * w, Space.WORLD);
    });
    calfNames.forEach(function (name) {
      var node = bones[name];
      if (node) node.rotate(axis, 0.42 * w, Space.WORLD);
    });
  }
  scene.onAfterAnimationsObservable.add(function () {
    applyDropKickPose();
    applyReadingIK();
    resolveCollisions();
  });
  engine.runRenderLoop(function () {
    var home = document.getElementById("view-home");
    if (document.hidden) return;
    if (home && !home.classList.contains("active")) return;
    var now = performance.now();
    var frameStart = now;
    var dt = Math.min(PHYS_DT_MAX, (now - lastT) / 1000); lastT = now;
    // v5.00: dummy/person2 removed, not updated
    updateDoors(dt, now); // v5.13 before walkers move
    updatePerson3(dt, now);
    updatePerson4(dt, now);
    updatePerson5(dt, now);
    lifeUpdateActivities(dt, now);
    updateDynFurn(dt);
    updateSecretDoor(dt);
    updateFootsteps(dt);
    updatePhysics(dt, now);
    updateFight(dt, now);
    updateHouseConstantines(dt, now);
    updateRain(dt);
    updateLab(dt, now);
    checkStuck(now);
    if (bonfirePoint) {
      // v5.10: flame flicker is OU noise per flame, rotation
      // speed wanders -- no sine sum, no fixed spin rate
      if (window.__hvFlick == null) window.__hvFlick = 0.95;
      var gaussF = function () {
        return (Math.random() + Math.random() + Math.random() - 1.5) * 0.82;
      };
      window.__hvFlick += (0.95 - window.__hvFlick) *
        (1 - Math.exp(-dt / 0.16)) + 0.34 * Math.sqrt(dt) * gaussF();
      window.__hvFlick = Math.max(0.72, Math.min(1.22, window.__hvFlick));
      bonfirePoint.intensity = bonfireBaseIntensity * window.__hvFlick;
      campFlames.forEach(function (f) {
        if (f._ou == null) { f._ou = 0.95; f._rotV = 0.3; }
        f._ou += (0.95 - f._ou) * (1 - Math.exp(-dt / 0.2)) +
          0.3 * Math.sqrt(dt) * gaussF();
        f._ou = Math.max(0.68, Math.min(1.28, f._ou));
        f._rotV += (0.32 - f._rotV) * (1 - Math.exp(-dt / 1.8)) +
          0.22 * Math.sqrt(dt) * gaussF();
        var s = f._ou;
        f.mesh.scaling.set(2 - s, s, 2 - s);
        f.mesh.position.y = f.baseY + (s - 1) * f.baseH * 0.28;
        f.mesh.rotation.y += dt * f._rotV;
      });
    }
    if (window.__hvFlame) {
      if (window.__hvFlameOu == null) window.__hvFlameOu = 0.9;
      window.__hvFlameOu += (0.9 - window.__hvFlameOu) *
        (1 - Math.exp(-dt / 0.15)) +
        0.4 * Math.sqrt(dt) *
        ((Math.random() + Math.random() - 1) * 0.9);
      var fl = Math.max(0.6, Math.min(1.25, window.__hvFlameOu));
      window.__hvFlame.scaling.set(fl, 1.7 * (2 - fl) * 0.62, fl);
    }
    PHYS.frame(dt, now);
    // GLB materials arrive with the default 4-light cap; raise them
    // to the house cap so corridor/atelier/kitchen lights reach them
    if ((frameNo++ % 30) === 0) scene.materials.forEach(function (m) {
      if (m.maxSimultaneousLights != null && m.maxSimultaneousLights < 9)
        m.maxSimultaneousLights = 9;
      ensureVertexSnap(m); // GLB/cloned materials arriving late
    });
    if (camMode === "person") {
      var pct = personCamTarget();
      var tx = OX - pct.x, ty = pct.y, tz = pct.z - OZ;
      var k = 1 - Math.exp(-dt * 4.5); // frame-rate independent
      camera.target.x += (tx - camera.target.x) * k;
      camera.target.y += (ty - camera.target.y) * k;
      camera.target.z += (tz - camera.target.z) * k;
    }
    updateWalls();
    if ((frameNo % 240) === 0) {
      refreshReflectionLists(); refreshShadowCasterLists();
    }
    if ((frameNo % 90) === 0) assignRoomLights();
    var renderStart = performance.now();
    scene.render();
    var renderEnd = performance.now();
    perfStats.frames++;
    perfStats.updateMs = renderStart - frameStart;
    perfStats.renderMs = renderEnd - renderStart;
    perfStats.frameMs = renderEnd - frameStart;
    perfStats.totalUpdateMs += perfStats.updateMs;
    perfStats.totalRenderMs += perfStats.renderMs;
  });
  resetCamHome(); // v5.15: startup always opens on the house
  resize();
  applyFloor();
  applyLighting();
  updateWalls();
  refreshReflectionLists();
  fetchWeather();
  setInterval(function () { updateEnvironment(); updateWalls(); }, 1000);
  setInterval(fetchWeather, 10 * 60 * 1000);
})();
