// Human Voyager world — v4.29 floor plan on the Babylon engine (v4.64).
// The room is the old room itself: hv-scene.glb (the v4.29 layout, with
// the furniture refinements shipped up to v4.50) loaded into Babylon.js
// via @babylonjs/loaders glTF. The approved-plan box house (v4.53-4.63)
// is replaced; engine, camera, lighting toggle, dummy wandering and
// building edit mode stay Babylon. Room 11m x 8.3m, walls x=+-5.5,
// z=+-4.15 (south +z), 2F floor y=3.0, stairs on the east side.
// Plan coordinates for dummy/edit: x east 0..11, z south 0..8.3.
// World: wx = x - 5.5, wz = z - 4.15 (same axes as the GLB).
//
// Wall transparency rule: an EXTERIOR wall (wall_s/e/w, wall_n* and
// their wall2_ counterparts) is ghosted iff the camera is beyond that
// wall's plane on its outward side. Interior walls, floor and
// furniture never become transparent.
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Vector3, Color3, Color4, Matrix } from "@babylonjs/core/Maths/math";
import { Plane } from "@babylonjs/core/Maths/math.plane";
import "@babylonjs/core/Culling/ray";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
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
import "@babylonjs/loaders/glTF/2.0/glTFLoader";
import { GLTFFileLoader } from "@babylonjs/loaders/glTF/glTFFileLoader";
SceneLoader.RegisterPlugin(new GLTFFileLoader());

(function () {
  var wrap = document.getElementById("hvRoomTap");
  if (!wrap) return;

  // Plan coordinates: x east 0..11, z south 0..8.3. World = GLB axes.
  var OX = 5.5, OZ = 4.15, WALL_H = 3.0, FLOOR2_Y = 3.0;
  var roomLoaded = false, roomMeshCount = 0, roomError = null;
  var wallMode = "auto";           // "auto" | "none"
  var floorMode = "1F";            // "1F" | "2F" | "both"
  var transparentSides = [];

  var canvas = document.createElement("canvas");
  canvas.id = "hvWorldCanvas";
  canvas.style.cssText =
    "width:100%;height:100%;display:block;border-radius:10px;touch-action:none;outline:none;";
  canvas.setAttribute("aria-label", "間取り（ドラッグで回転）");
  wrap.appendChild(canvas);

  var engine = new Engine(canvas, true, { antialias: true, stencil: false });
  engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, 2));
  var scene = new Scene(engine);
  scene.clearColor = new Color4(0.09, 0.075, 0.06, 1);

  var camera = new ArcRotateCamera("cam", 0.85, 0.92, 16.5, new Vector3(0, 0.6, 0), scene);
  camera.lowerRadiusLimit = 1.2;
  camera.upperRadiusLimit = 24;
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
  sun.position = new Vector3(4, 9, -4);
  sun.intensity = 0.75;
  var shadows = new ShadowGenerator(1024, sun);
  shadows.useBlurExponentialShadowMap = true;
  // Lighting ON/OFF restored from the old room: ON = sun + shadows +
  // warm ambient (dramatic), OFF = flat bright ambient, no shadows.
  var lightOn = true;
  try { lightOn = localStorage.getItem("hvLight") !== "off"; } catch (e) {}
  function applyLighting() {
    if (lightOn) {
      hemi.intensity = 1.05; hemi.diffuse = new Color3(1, 0.96, 0.88);
      sun.intensity = 0.75; scene.shadowsEnabled = true;
    } else {
      hemi.intensity = 1.45; hemi.diffuse = new Color3(1, 1, 1);
      sun.intensity = 0; scene.shadowsEnabled = false;
    }
    try { localStorage.setItem("hvLight", lightOn ? "on" : "off"); } catch (e) {}
  }
  applyLighting();

  function mat(name, r, g, b) {
    var m = new StandardMaterial(name, scene);
    m.diffuseColor = new Color3(r, g, b);
    m.specularColor = new Color3(0.03, 0.03, 0.03);
    return m;
  }
  var MAT = {
    stair:mat("stair", 0.55, 0.4, 0.26),
    glass:mat("glass", 0.55, 0.7, 0.8),
    dummy:mat("dummy", 0.16, 0.15, 0.15),
    head: mat("head", 0.85, 0.68, 0.55)
  };
  MAT.glass.alpha = 0.35;
  MAT.glass.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;

  var groups = { "1F": [], "2F": [] };
  var extWalls = []; // {mesh, material, side, plane, group}
  var seq = 0;
  var sofaRoot = new TransformNode("sofaRoot", scene);

  /* ================= old room (v4.29 layout) from hv-scene.glb =================
     The GLB ships as hv-scene-b64.js (binary push is not possible);
     fetch + decode it here so the huge JS is never parsed as code.
     The service worker caches it, so later loads are local. */
  function decodeB64(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function loadRoom() {
    var get = (window.__HV_GLB_B64)
      ? Promise.resolve(window.__HV_GLB_B64)
      : fetch("hv-scene-b64.js?v=450").then(function (r) {
          if (!r.ok) throw new Error("scene fetch " + r.status);
          return r.text();
        }).then(function (t) {
          var a = t.indexOf("'"), b = t.lastIndexOf("'");
          if (a < 0 || b <= a) throw new Error("scene b64 not found");
          return t.slice(a + 1, b);
        });
    get.then(function (b64) {
      return SceneLoader.ImportMeshAsync(null, "", decodeB64(b64), scene, null, ".glb");
    }).then(function (res) {
      res.meshes.forEach(function (m) {
        if (!m.getBoundingInfo || m.name === "__root__") return;
        m.computeWorldMatrix(true);
        var bb = m.getBoundingInfo().boundingBox;
        var cy = (bb.minimumWorld.y + bb.maximumWorld.y) / 2;
        var isSky = /^sky_backdrop/.test(m.name);
        var grp = (!isSky && cy > 2.88) ? "2F" : "1F";
        groups[grp].push(m);
        m.isPickable = false;
        m.receiveShadows = true;
        if (grp === "1F" && !isSky && !/^floor$|^rug$/.test(m.name)) {
          shadows.addShadowCaster(m);
        }
        // exterior walls ghost per camera side; clone material per wall
        var side = null, plane = 0;
        if (/^(wall_s|wall2_s)$/.test(m.name)) { side = "S"; plane = 4.15; }
        else if (/^(wall_nl|wall_nr|wall_nb|wall_nt|wall2_nl|wall2_nr|wall2_nb|wall2_nt)$/.test(m.name)) { side = "N"; plane = -4.15; }
        else if (/^(wall_e|wall2_e)$/.test(m.name)) { side = "E"; plane = 5.5; }
        else if (/^(wall_w|wall2_w)$/.test(m.name)) { side = "W"; plane = -5.5; }
        if (side && m.material) {
          var cm = m.material.clone(m.name + "-ghost");
          m.material = cm;
          extWalls.push({ mesh: m, material: cm, side: side, plane: plane, group: grp });
        }
      });
      // original sofa becomes the edit-mode movable sofa (sofa0)
      sofaRoot.position.set(6.37 - OX, 0, 6.35 - OZ);
      res.meshes.forEach(function (m) {
        if (/^(sofa_02_|cushion1|cushion2|throw_blanket|detail_cushion_)/.test(m.name)) {
          m.setParent(sofaRoot, true);
        }
      });
      roomLoaded = true;
      roomMeshCount = res.meshes.length;
      applyFloor(); applySofaPos(); updateWalls();
      if (editMode) setEditMode(true);
    }).catch(function (e) {
      roomError = String(e && e.message || e);
    });
  }
  loadRoom();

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

  // Waypoint graph in plan coords (x east 0..11, z south 0..8.3, y height).
  // Furniture rects (old room): sofa x5.6-7.0/z5.25-7.45, coffee table
  // x3.1-4.7/z5.85-6.85, TV x0-1.0, bookshelf x0-0.9/z2.75-4.35,
  // kitchen north strip z0-1.0, dining x3.0-4.6/z2.15-3.35,
  // bath/toilet NE x8.2-11/z0-3.2, stairs x10.0-11/z1.1-7.2.
  var NODES = {
    living: [5.1, 7.55, 0], tvFront: [2.1, 6.35, 0], sofaNorth: [6.3, 4.75, 0],
    center: [6.3, 3.55, 0], diningEast: [5.6, 2.75, 0], diningSouth: [3.8, 3.95, 0],
    kitchen: [2.5, 1.4, 0], bookshelf: [1.6, 3.55, 0], westMid: [1.6, 5.1, 0],
    entrance: [8.7, 7.45, 0], hallEast: [8.7, 4.95, 0], eastMid: [8.7, 3.55, 0],
    stairBottom: [10.48, 7.5, 0], stairMid: [10.48, 5.37, 1.48],
    stairTop: [10.48, 3.69, 2.79], landing2: [9.1, 3.45, 3.0],
    room2f: [5.5, 4.15, 3.0], room2fSouth: [5.5, 6.65, 3.0],
    room2fWest: [2.0, 4.15, 3.0], room2fNorth: [5.5, 1.65, 3.0]
  };
  var EDGES = [
    ["living", "tvFront"], ["living", "sofaNorth"], ["living", "entrance"],
    ["tvFront", "westMid"], ["westMid", "bookshelf"], ["bookshelf", "kitchen"],
    ["kitchen", "diningSouth"], ["diningSouth", "diningEast"],
    ["diningEast", "center"], ["center", "sofaNorth"], ["center", "eastMid"],
    ["eastMid", "hallEast"], ["hallEast", "entrance"],
    ["entrance", "stairBottom"], ["stairBottom", "stairMid"],
    ["stairMid", "stairTop"], ["stairTop", "landing2"],
    ["landing2", "room2f"], ["room2f", "room2fSouth"],
    ["room2f", "room2fWest"], ["room2f", "room2fNorth"]
  ];
  var ADJ = {};
  EDGES.forEach(function (e) {
    (ADJ[e[0]] = ADJ[e[0]] || []).push(e[1]);
    (ADJ[e[1]] = ADJ[e[1]] || []).push(e[0]);
  });
  // visitable rooms: node -> jitter rect [x1,z1,x2,z2], kept clear of furniture
  var ROOMS = {
    living: [4.9, 7.35, 7.6, 7.75], tvFront: [1.8, 6.0, 2.6, 6.7],
    kitchen: [1.9, 1.25, 3.4, 1.65], bookshelf: [1.35, 3.3, 1.9, 3.85],
    diningEast: [5.3, 2.45, 6.1, 3.1], entrance: [8.2, 7.15, 9.4, 7.75],
    center: [5.9, 3.3, 7.0, 3.85],
    room2f: [4.6, 3.5, 6.6, 4.8], room2fSouth: [4.6, 6.2, 6.6, 7.2],
    room2fWest: [1.4, 3.5, 2.8, 4.8], room2fNorth: [4.6, 1.2, 6.6, 2.1]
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
    x: 5.1, z: 7.55, y: 0, node: "living", targetRoom: null, path: [], wp: null,
    state: "idle", idleUntil: 0, speed: 0.85, phase: 0, heading: Math.PI, autoBoth: false
  };
  function dummyPlanToWorld() {
    dummyRoot.position.set(dummy.x - OX, dummy.y, dummy.z - OZ);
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
          var targetHeading = Math.atan2(dx, dz);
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
    if (dummy.y > 1.5 && floorMode === "1F") { dummy.autoBoth = true; setFloorMode("both"); }
    if (dummy.y < 0.4 && dummy.autoBoth && floorMode === "both") { dummy.autoBoth = false; setFloorMode("1F"); }
  }
  dummyPlanToWorld();


  /* ================= building edit mode (v4.62) =================
     Shoma can build/move walls, windows, stairs and furniture himself.
     User-added objects + the existing sofa position are saved to
     localStorage (hvBuildEdits1) on every change and restored on load.
     The approved base plan itself is not rewritten; editing adds a
     layer on top of it (reset returns to the plan). */
  var EDIT_KEY = "hvBuildEdits2"; // v4.29 layout coords
  var editMode = false, editTool = "select", editItems = [], editSel = null;
  var syncEditPanel = function () {};
  var editSeq = 0, editUndo = [], editDrag = null, editTap = null;
  var SOFA_HOME = { x: 6.37, z: 6.35, rot: 0 };
  var sofaPos = { x: SOFA_HOME.x, z: SOFA_HOME.z, rot: SOFA_HOME.rot };
  var EDIT_LABEL = { wall: "壁", window: "窓", stairs: "階段", table: "テーブル",
    chair: "椅子", bed: "ベッド", shelf: "本棚", sofa: "ソファ", sofa0: "ソファ（元の）" };
  var EDIT_SIZE = { wall: [2.0, 0.16, 2.4], window: [1.3, 0.18, 2.1], stairs: [0.95, 2.6, 2.7],
    table: [1.4, 0.9, 0.75], chair: [0.5, 0.5, 0.9], bed: [1.1, 2.1, 0.55],
    shelf: [1.0, 0.35, 1.8], sofa: [1.9, 0.9, 0.85], sofa0: [2.2, 1.05, 0.9] };
  var EMAT = {
    wall: mat("editWall", 0.88, 0.82, 0.72), frame: mat("editFrame", 0.32, 0.24, 0.17),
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
      gl.isPickable = true;
      ebox(root, 1.2, 0.85, 0.08, 0, 0.425, 0, EMAT.wall); // wall below sill
    } else if (type === "stairs") {
      for (var i = 0; i < 10; i++) {
        var sh = 0.3 * (i + 1);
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
    rec.root.position.set(rec.x - OX, editFloorY(rec.floor), rec.z - OZ);
    rec.root.rotation.y = rec.rot;
    rec.root.setEnabled(floorMode === "both" || floorMode === rec.floor);
  }
  function tagEditMeshes(rec) {
    rec.root.getChildMeshes().forEach(function (m) {
      m.isPickable = true; m.metadata = { editId: rec.id };
    });
  }
  function editSnapshot() {
    return JSON.stringify({ items: editItems.map(function (r) {
      return { id: r.id, type: r.type, x: r.x, z: r.z, floor: r.floor, rot: r.rot };
    }), sofa: sofaPos });
  }
  function editSave() {
    try { localStorage.setItem(EDIT_KEY, editSnapshot()); } catch (e) {}
    syncEditPanel();
  }
  function editPushUndo() {
    editUndo.push(editSnapshot());
    if (editUndo.length > 40) editUndo.shift();
  }
  function applySofaPos() {
    if (!sofaRoot) return;
    sofaRoot.position.set(sofaPos.x - OX, 0, sofaPos.z - OZ);
    sofaRoot.rotation.y = sofaPos.rot;
    sofaRoot.setEnabled(floorMode !== "2F");
  }
  function clearEditObjects() {
    editItems.forEach(function (r) { r.root.dispose(); });
    editItems = []; editSel = null;
  }
  function restoreEdit(json) {
    var data = null;
    try { data = JSON.parse(json); } catch (e) {}
    clearEditObjects();
    if (data && data.sofa) sofaPos = { x: +data.sofa.x || SOFA_HOME.x,
      z: +data.sofa.z || SOFA_HOME.z, rot: +data.sofa.rot || 0 };
    else sofaPos = { x: SOFA_HOME.x, z: SOFA_HOME.z, rot: SOFA_HOME.rot };
    applySofaPos();
    ((data && data.items) || []).forEach(function (it) {
      if (!EDIT_LABEL[it.type] || it.type === "sofa0") return;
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
      x: Math.round(Math.max(-1, Math.min(12, x)) * 10) / 10,
      z: Math.round(Math.max(-1, Math.min(9.3, z)) * 10) / 10,
      floor: floor === "2F" ? "2F" : "1F", rot: rot || 0, root: buildEditObject(type) };
    tagEditMeshes(rec); placeEditRoot(rec); editItems.push(rec);
    editSel = rec.id; editSave(); updateEditHighlight();
    return rec;
  }
  function findEdit(id) {
    if (id === "sofa0") return { id: "sofa0", type: "sofa0", x: sofaPos.x, z: sofaPos.z,
      floor: "1F", rot: sofaPos.rot, root: sofaRoot };
    for (var i = 0; i < editItems.length; i++) if (editItems[i].id === id) return editItems[i];
    return null;
  }
  function moveEdit(id, x, z) {
    var r = findEdit(id); if (!r) return null;
    r.x = Math.round(Math.max(-1, Math.min(12, x)) * 10) / 10;
    r.z = Math.round(Math.max(-1, Math.min(9.3, z)) * 10) / 10;
    if (id === "sofa0") { sofaPos.x = r.x; sofaPos.z = r.z; applySofaPos(); }
    else placeEditRoot(r);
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
    editHi.position.set(r.x - OX, editFloorY(r.floor) + s[2] / 2, r.z - OZ);
    editHi.rotation.y = r.rot;
    editHi.setEnabled(floorMode === "both" || floorMode === r.floor);
  }
  // invisible pick plane at the editing floor height
  var pickMat = mat("editPick", 1, 1, 1);
  pickMat.alpha = 0; pickMat.backFaceCulling = false; pickMat.disableLighting = true; pickMat.disableDepthWrite = true;
  pickMat.transparencyMode = StandardMaterial.MATERIAL_ALPHABLEND;
  var pickPlane = MeshBuilder.CreatePlane("editPickPlane", { width: 30, height: 30 }, scene);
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
      plan = { x: pt.x + OX, z: pt.z + OZ };
    }
    return { id: hitObj && hitObj.hit && hitObj.pickedMesh
      ? hitObj.pickedMesh.metadata.editId : null, plan: plan };
  }
  function setEditMode(on) {
    editMode = !!on;
    pickPlane.isPickable = editMode;
    pickPlane.position.y = editFloorY(floorMode === "2F" ? "2F" : "1F") + 0.01;
    if (sofaRoot) sofaRoot.getChildMeshes().forEach(function (m) {
      m.isPickable = editMode; m.metadata = { editId: "sofa0" };
    });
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
    if (r.id === "sofa0") { sofaPos.rot = r.rot; applySofaPos(); }
    else placeEditRoot(r);
    editSave(); updateEditHighlight();
  }
  function deleteSelected() {
    var r = editSel ? findEdit(editSel) : null; if (!r) return;
    editPushUndo();
    if (r.id === "sofa0") { sofaPos = { x: SOFA_HOME.x, z: SOFA_HOME.z, rot: SOFA_HOME.rot }; applySofaPos(); }
    else {
      r.root.dispose();
      editItems = editItems.filter(function (x) { return x.id !== r.id; });
    }
    editSel = null; editSave(); updateEditHighlight();
  }
  function undoEdit() {
    var prev = editUndo.pop(); if (!prev) return;
    restoreEdit(prev); editSave();
  }
  function clearAllEdits() {
    editPushUndo();
    restoreEdit(JSON.stringify({ items: [], sofa: SOFA_HOME }));
    editSave();
  }
  // restore saved edits on load
  (function loadEdits() {
    var raw = null;
    try { raw = localStorage.getItem(EDIT_KEY); } catch (e) {}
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
      var beyond =
        (w.side === "S" && cam.z > w.plane) || (w.side === "N" && cam.z < w.plane) ||
        (w.side === "E" && cam.x > w.plane) || (w.side === "W" && cam.x < w.plane);
      var visible = floorMode === "both" || floorMode === w.group;
      var ghost = wallMode === "auto" && beyond && visible;
      if (ghost) sides[w.side] = true;
      w.material.alpha = ghost ? FRONT_ALPHA : 1;
      w.material.transparencyMode = ghost
        ? StandardMaterial.MATERIAL_ALPHABLEND : StandardMaterial.MATERIAL_OPAQUE;
      w.material.disableDepthWrite = ghost;
      w.mesh.renderingGroupId = ghost ? 1 : 0;
    });
    transparentSides = Object.keys(sides).sort();
  }
  var camMode = "free"; // free | person | doll | surveil
  var surveilIdx = 0;
  var SURVEIL = [
    { x: 10.5, z: 0.5, y: 2.6 }, { x: 0.5, z: 0.5, y: 2.6 },
    { x: 0.5, z: 7.8, y: 2.6 }, { x: 10.5, z: 7.8, y: 2.6 }
  ];
  function setFloorMode(mode) { floorMode = mode; applyFloor(); updateWalls(); }
  function setCamMode(mode) {
    camMode = mode;
    if (mode === "doll") {
      setFloorMode("both");
      camera.alpha = 0.85; camera.beta = 0.72; camera.radius = 17.5;
      camera.target.set(0, 0.9, 0);
    } else if (mode === "person") {
      camera.radius = 4.2; camera.beta = 1.05;
    } else if (mode === "surveil") {
      var c = SURVEIL[surveilIdx % SURVEIL.length];
      camera.target.set(0, 0.8, 0);
      var px = c.x - OX, pz = c.z - OZ;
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
    applySofaPos();
    pickPlane.position.y = editFloorY(floorMode === "2F" ? "2F" : "1F") + 0.01;
    updateEditHighlight();
    camera.target.y = floorMode === "2F" ? FLOOR2_Y + 0.6 : 0.6;
    camera.target.x = 0;
    syncButtons();
  }

  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  var HOME_CAM = { alpha: 0.85, beta: 0.92, radius: 16.5 };
  window.HVWorld = {
    version: "v429-layout-babylon-v464",
    engine: "babylon-9.36.0",
    rooms: ["living", "tvFront", "kitchen", "bookshelf", "diningEast",
      "entrance", "center", "room2f", "room2fSouth", "room2fWest", "room2fNorth"],
    getState: function () {
      updateWalls();
      var p = camPos();
      return {
        camera: { alphaDeg: +deg(camera.alpha).toFixed(1), betaDeg: +deg(camera.beta).toFixed(1),
          radius: +camera.radius.toFixed(2),
          position: { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2) } },
        wallMode: wallMode, floorMode: floorMode, camMode: camMode, lightOn: lightOn,
        editMode: editMode, editTool: editTool, editCount: editItems.length, editSelected: editSel,
        dummy: window.HVWorld.getDummy(),
        transparentSides: transparentSides.slice(),
        meshCount: scene.meshes.length, roomLoaded: roomLoaded,
        roomMeshCount: roomMeshCount, roomError: roomError,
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
        floor: dummy.y > 1.5 ? "2F" : "1F" };
    },
    setDummyTarget: function (room) {
      if (!ROOMS[room]) throw new Error("unknown room: " + room);
      pickTarget(room); return window.HVWorld.getDummy();
    },
    setDummySpeed: function (v) { dummy.speed = v; return dummy.speed; },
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
      lightBtn.style.background = lightOn ? "var(--accent)" : "var(--card)";
      lightBtn.style.color = lightOn ? "#241a10" : "var(--text)";
    }
    Object.keys(camBtns).forEach(function (k) {
      camBtns[k].style.background = k === camMode ? "var(--accent)" : "var(--card)";
      camBtns[k].style.color = k === camMode ? "#241a10" : "var(--text)";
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
      b.type = "button"; b.style.cssText = btnStyle; b.textContent = label;
      b.addEventListener("click", fn); bar.appendChild(b); return b;
    }
    [["person", "人物"], ["doll", "ドールハウス"], ["surveil", "監視カメラ"], ["free", "自由"]].forEach(function (pair) {
      camBtns[pair[0]] = mkBtn(pair[1], function () { window.HVWorld.setCamMode(pair[0]); });
    });
    floorBtn = mkBtn("", function () {
      setFloorMode(floorMode === "1F" ? "2F" : floorMode === "2F" ? "both" : "1F");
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
      editBtn.style.background = editMode ? "var(--accent)" : "var(--card)";
      editBtn.style.color = editMode ? "#241a10" : "var(--text)";
      editBtn.setAttribute("aria-pressed", editMode ? "true" : "false");
    }
    if (editPanel) editPanel.style.display = editMode ? "" : "none";
    Object.keys(editToolBtns).forEach(function (k) {
      editToolBtns[k].style.background = k === editTool ? "var(--accent)" : "var(--card)";
      editToolBtns[k].style.color = k === editTool ? "#241a10" : "var(--text)";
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
    var tools = [["select", "選択・移動"], ["wall", "壁"], ["window", "窓"], ["stairs", "階段"],
      ["table", "テーブル"], ["chair", "椅子"], ["bed", "ベッド"], ["shelf", "本棚"], ["sofa", "ソファ"]];
    var row1 = document.createElement("div");
    row1.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;";
    tools.forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = pair[1];
      b.style.cssText = btnStyle + "flex:0 1 auto;padding:7px 11px;";
      b.addEventListener("click", function () { editTool = pair[0]; syncEditPanel(); });
      editToolBtns[pair[0]] = b; row1.appendChild(b);
    });
    editPanel.appendChild(row1);
    var row2 = document.createElement("div");
    row2.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;";
    [["回転", rotateSelected], ["削除", deleteSelected], ["元に戻す", undoEdit],
     ["全部消す", function () {
        if (window.confirm("置いた壁・家具などを全部消して、元の間取りに戻す？")) clearAllEdits();
      }]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = pair[0];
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
    note.textContent = "自動保存（この端末）。2階は先に「階：2F」。元のソファも動かせる。" +
      "元の間取りの壁はそのまま、その上に足していく形。";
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
      var tx = dummy.x - OX, ty = dummy.y + 1.25, tz = dummy.z - OZ;
      camera.target.x += (tx - camera.target.x) * 0.08;
      camera.target.y += (ty - camera.target.y) * 0.08;
      camera.target.z += (tz - camera.target.z) * 0.08;
    }
    updateWalls();
    scene.render();
  });
  resize();
  applyFloor();
  updateWalls();
})();
