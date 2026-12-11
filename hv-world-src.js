// Human Voyager world — step 2 (2026-12-12)
// Floor-plan reproduction only (no furniture): walls, floors, door/window
// openings, stairs, room labels, from Shoma's plan drawing.
//   1F: LDK(16) east, master bedroom(6) SW, bath/utility/WC NW,
//       W.I.C + storage centre, hall + entrance south-centre, stairs west.
//   2F: room1(5) north + closet, stairs/hall centre, room2(4.5) south,
//       WC + closet SE. 2F sits over the west part of 1F per the drawing.
// Scale from tatami counts: 1F footprint 9.8m x 7.3m (+ entrance porch),
// wall height 2.4m, floor-to-floor 2.7m, doors 0.8m wide / 2.0m high.
//
// Wall transparency rule (same geometric rule as step 1, generalised):
//   An EXTERIOR wall segment is transparent iff the camera is beyond that
//   wall's plane on its outward side. Interior walls, floors, stairs and
//   labels never become transparent. Opposite walls can never both qualify.
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Vector3, Color3, Color4 } from "@babylonjs/core/Maths/math";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { DynamicTexture } from "@babylonjs/core/Materials/Textures/dynamicTexture";
import { ShadowGenerator } from "@babylonjs/core/Lights/Shadows/shadowGenerator";
import "@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent";

(function () {
  var wrap = document.getElementById("hvRoomTap");
  if (!wrap) return;

  // Plan coordinates: x east 0..9.8, z south 0..7.3 (porch to 8.15).
  // World: centred, north = -z.
  var OX = 4.9, OZ = 3.65, WALL_H = 2.4, FLOOR2_Y = 2.7;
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

  var camera = new ArcRotateCamera("cam", 2.16, 0.92, 15.5, new Vector3(0, 0.6, 0), scene);
  camera.lowerRadiusLimit = 1.2;
  camera.upperRadiusLimit = 24;
  camera.lowerBetaLimit = 0.15;
  camera.upperBetaLimit = 1.48;
  camera.panningSensibility = 0;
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
      if (s.glass || !side) {
        mesh = axis === "x"
          ? box(group, "wall", len, h, s.glass ? 0.02 : T, mid, y + s.lo + h / 2, fixed, material)
          : box(group, "wall", s.glass ? 0.02 : T, h, len, fixed, y + s.lo + h / 2, mid, material);
      } else {
        // exterior: own material clone so ghosting is per segment
        var m = baseMat.clone("extMat" + (++seq));
        mesh = axis === "x"
          ? box(group, "wall", len, h, T, mid, y + s.lo + h / 2, fixed, m)
          : box(group, "wall", T, h, len, fixed, y + s.lo + h / 2, mid, m);
        var plane = axis === "x" ? fixed - OZ : OX - fixed;
        extWalls.push({ mesh: mesh, material: m, side: side, plane: plane, group: group });
      }
      if (!s.glass) shadows.addShadowCaster(mesh);
    });
  }
  function door(a) { return { a: a, b: a + 0.8, sill: 0, top: 2.0 }; }
  function win(a, b, sill, top) { return { a: a, b: b, sill: sill, top: top }; }

  /* ================= 1F ================= */
  var G = "1F", y = 0;
  // floors
  floor(G, 0, 0, 1.9, 1.75, y, MAT.wet);        label(G, "BATH", 0.95, 0.88, y, 1.1);
  floor(G, 1.9, 0, 3.7, 1.75, y, MAT.wet2);     label(G, "UTILITY", 2.8, 0.88, y, 1.3);
  floor(G, 3.7, 0, 5.6, 0.95, y, MAT.wet2);     label(G, "DRYING", 4.65, 0.48, y, 1.2);
  floor(G, 3.7, 0.95, 5.6, 1.55, y, MAT.closet);label(G, "CLOAK", 4.65, 1.25, y, 1.0);
  floor(G, 0, 1.75, 2.3, 2.6, y, MAT.wet2);     label(G, "W.C", 1.15, 2.18, y, 0.8);
  floor(G, 2.3, 1.75, 3.7, 3.7, y, MAT.wood2);  // corridor
  floor(G, 0, 2.6, 0.95, 3.55, y, MAT.closet);  label(G, "STORAGE", 0.48, 3.08, y, 0.75);
  floor(G, 0.95, 2.6, 3.3, 3.55, y, MAT.wood2); label(G, "STAIRS", 2.1, 3.08, y, 1.0);
  floor(G, 3.7, 1.55, 5.05, 3.7, y, MAT.closet);label(G, "W.I.C", 4.38, 2.62, y, 1.0);
  floor(G, 5.05, 1.55, 5.9, 3.7, y, MAT.closet);label(G, "STORAGE", 5.48, 2.62, y, 0.7);
  floor(G, 0, 3.55, 3.3, 7.3, y, MAT.wood);     label(G, "MASTER BED ROOM (6)", 1.65, 5.4, y, 2.0);
  floor(G, 3.3, 3.7, 5.9, 5.2, y, MAT.wood);    label(G, "HALL", 4.6, 4.45, y, 1.1);
  floor(G, 3.3, 5.2, 4.15, 6.7, y, MAT.closet); label(G, "STORAGE", 3.72, 5.95, y, 0.7);
  floor(G, 4.15, 5.2, 5.9, 7.3, y, MAT.tile);   label(G, "ENTRANCE", 5.02, 6.25, y, 1.4);
  floor(G, 3.3, 6.7, 4.15, 7.3, y, MAT.tile);
  floor(G, 3.3, 7.3, 5.9, 8.15, -0.12, MAT.tile); // porch step
  floor(G, 5.9, 0, 9.8, 7.3, y, MAT.wood);      label(G, "LDK (16)", 7.85, 4.4, y, 1.8);
  label(G, "KITCHEN", 7.85, 0.85, y, 1.4);

  // exterior walls 1F
  wall(G, "x", 0, 0, 9.8, y, [win(0.55, 1.25, 1.4, 2.0), win(2.25, 2.95, 1.2, 2.0),
    win(4.15, 5.05, 1.1, 2.0), win(6.9, 8.8, 0.45, 2.15)], "N");
  wall(G, "x", 7.3, 0, 9.8, y, [win(0.8, 2.2, 0.9, 2.1), door(4.6),
    win(6.6, 8.6, 0.3, 2.2)], "S");
  wall(G, "z", 0, 0, 7.3, y, [win(1.95, 2.4, 1.4, 2.0), win(4.6, 5.7, 0.9, 2.1)], "W");
  wall(G, "z", 9.8, 0, 7.3, y, [win(0.5, 1.15, 1.2, 2.0), win(1.9, 2.9, 0.9, 2.1),
    win(4.8, 5.9, 0.9, 2.1)], "E");
  // entrance door slab (closed) in its opening
  box(G, "entranceDoor", 0.78, 2.0, 0.05, 5.0, 1.0, 7.3, MAT.door);

  // interior walls 1F
  wall(G, "z", 1.9, 0, 1.75, y, [door(0.9)]);                    // bath | utility
  wall(G, "x", 1.75, 0, 3.7, y, [door(2.55)]);                   // bath/wc/utility south
  wall(G, "z", 3.7, 0, 1.55, y, [door(0.15)]);                   // utility | drying/cloak
  wall(G, "x", 0.95, 3.7, 5.6, y, []);                           // drying | cloak
  wall(G, "x", 1.55, 3.7, 5.9, y, []);                           // cloak | WIC/storage
  wall(G, "z", 2.3, 1.75, 2.6, y, [door(1.78)]);                 // WC east
  wall(G, "x", 2.6, 0, 2.3, y, []);                              // WC | storage/stairs
  wall(G, "z", 0.95, 2.6, 3.55, y, [door(2.68)]);                // storage | stairs
  wall(G, "x", 3.55, 0, 3.3, y, [door(2.42)]);                   // stairs/storage | master
  wall(G, "z", 3.7, 1.55, 3.7, y, [door(2.85)]);                 // corridor | WIC
  wall(G, "z", 5.05, 1.55, 3.7, y, []);                          // WIC | storage
  wall(G, "x", 3.7, 3.7, 5.9, y, []);                            // WIC/storage | hall
  wall(G, "z", 5.9, 0, 7.3, y, [{ a: 3.95, b: 4.95, sill: 0, top: 2.1 }]); // hall | LDK wide opening
  wall(G, "z", 3.3, 3.55, 7.3, y, []);                           // master | hall/storage/entrance
  wall(G, "x", 5.2, 3.3, 5.9, y, [{ a: 4.65, b: 5.5, sill: 0, top: 2.05 }]); // hall | entrance/storage
  wall(G, "z", 4.15, 5.2, 6.7, y, [door(5.85)]);                 // storage | entrance
  wall(G, "x", 6.7, 3.3, 4.15, y, []);                           // storage south

  // stairs 1F: flight rising west -> east inside stairwell
  var steps = 14;
  for (var i = 0; i < steps; i++) {
    var sx = 1.05 + (2.25 / steps) * (i + 0.5);
    var sh = (FLOOR2_Y / steps) * (i + 1);
    var st = box(G, "step", 2.25 / steps + 0.01, sh, 0.85, sx, sh / 2, 3.08, MAT.stair);
    shadows.addShadowCaster(st);
  }

  // scale dummy in LDK (not furniture; person modelling is separate)
  var body = MeshBuilder.CreateCapsule("dummy-body", { height: 1.42, radius: 0.19, tessellation: 12 }, scene);
  body.position.set(OX - 7.6, 0.73, 5.6 - OZ); body.material = MAT.dummy; body.isPickable = false;
  var head = MeshBuilder.CreateSphere("dummy-head", { diameter: 0.27, segments: 14 }, scene);
  head.position.set(OX - 7.6, 1.56, 5.6 - OZ); head.material = MAT.head; head.isPickable = false;
  groups[G].push(body, head);
  shadows.addShadowCaster(body); shadows.addShadowCaster(head);

  /* ================= 2F ================= */
  G = "2F"; y = FLOOR2_Y;
  // slab/floors (stairwell opening x0..3.6, z2.6..3.7 left open)
  floor(G, 0, 0, 4.2, 2.6, y, MAT.wood);        label(G, "ROOM 1 (5)", 1.55, 1.7, y, 1.7);
  floor(G, 3.1, 0, 4.2, 1.6, y + 0.005, MAT.closet); label(G, "CLOSET", 3.65, 0.8, y, 0.85);
  floor(G, 3.6, 2.6, 4.2, 4.3, y, MAT.wood2);   label(G, "HALL", 3.9, 3.95, y, 0.7);
  floor(G, 0, 3.7, 3.6, 4.3, y, MAT.wood2);
  floor(G, 0, 4.3, 3.3, 7.3, y, MAT.wood);      label(G, "ROOM 2 (4.5)", 1.65, 5.8, y, 1.8);
  floor(G, 3.3, 4.3, 4.2, 6.2, y, MAT.wet2);    label(G, "W.C", 3.75, 5.25, y, 0.7);
  floor(G, 3.3, 6.2, 4.2, 7.3, y, MAT.closet);  label(G, "CLOSET", 3.75, 6.75, y, 0.8);
  label(G, "STAIRS DN", 1.8, 3.15, y - FLOOR2_Y + 0.02, 1.2);

  // exterior walls 2F
  wall(G, "x", 0, 0, 4.2, y, [win(0.7, 2.0, 0.9, 2.1)], "N");
  wall(G, "x", 7.3, 0, 4.2, y, [win(0.8, 2.0, 0.9, 2.1)], "S");
  wall(G, "z", 0, 0, 7.3, y, [win(0.8, 1.8, 0.9, 2.1), win(5.0, 6.1, 0.9, 2.1)], "W");
  wall(G, "z", 4.2, 0, 7.3, y, [win(5.0, 5.5, 1.4, 2.0)], "E");
  // interior walls 2F
  wall(G, "x", 2.6, 0, 4.2, y, [door(3.35)]);    // room1 | stairs/hall
  wall(G, "z", 3.1, 0, 1.6, y, [door(0.55)]);    // room1 | closet
  wall(G, "x", 1.6, 3.1, 4.2, y, []);            // closet south
  wall(G, "x", 4.3, 0, 4.2, y, [door(2.45), door(3.35)]); // room2/WC | hall
  wall(G, "z", 3.3, 4.3, 7.3, y, []);            // room2 | WC/closet
  wall(G, "x", 6.2, 3.3, 4.2, y, []);            // WC | closet
  // stairwell guard (low wall on east edge of opening)
  var guard = box(G, "guard", 0.06, 0.9, 1.1, 3.6, y + 0.45, 3.15, MAT.int);
  shadows.addShadowCaster(guard);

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
        (w.side === "E" && cam.x < w.plane) || (w.side === "W" && cam.x > w.plane);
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
  function applyFloor() {
    groups["1F"].forEach(function (m) { m.setEnabled(floorMode !== "2F"); });
    groups["2F"].forEach(function (m) { m.setEnabled(floorMode !== "1F"); });
    camera.target.y = floorMode === "2F" ? FLOOR2_Y + 0.6 : 0.6;
    camera.target.x = floorMode === "2F" ? OX - 2.1 : 0;
    syncButtons();
  }

  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  var HOME_CAM = { alpha: 2.16, beta: 0.92, radius: 15.5 };
  window.HVWorld = {
    version: "step2-floorplan",
    engine: "babylon-9.36.0",
    rooms: ["BATH", "UTILITY", "DRYING", "CLOAK", "W.C(1F)", "STORAGE", "STAIRS",
      "W.I.C", "MASTER BED ROOM (6)", "HALL", "ENTRANCE", "LDK (16)",
      "ROOM 1 (5)", "CLOSET(2F)", "ROOM 2 (4.5)", "W.C(2F)"],
    getState: function () {
      updateWalls();
      var p = camPos();
      return {
        camera: { alphaDeg: +deg(camera.alpha).toFixed(1), betaDeg: +deg(camera.beta).toFixed(1),
          radius: +camera.radius.toFixed(2),
          position: { x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2) } },
        wallMode: wallMode, floorMode: floorMode,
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
    resetCamera: function () {
      camera.alpha = HOME_CAM.alpha; camera.beta = HOME_CAM.beta; camera.radius = HOME_CAM.radius;
      updateWalls();
      return window.HVWorld.getState();
    },
    command: function (cmd) {
      if (!cmd || !cmd.type) throw new Error("command needs {type}");
      if (cmd.type === "getState") return window.HVWorld.getState();
      if (cmd.type === "setCamera") return window.HVWorld.setCamera(cmd);
      if (cmd.type === "setWallMode") return window.HVWorld.setWallMode(cmd.mode);
      if (cmd.type === "setFloor") return window.HVWorld.setFloor(cmd.mode);
      if (cmd.type === "resetCamera") return window.HVWorld.resetCamera();
      throw new Error("unknown command: " + cmd.type);
    }
  };

  var bar = document.getElementById("hvCamBar");
  var wallBtn = null, floorBtn = null;
  function syncButtons() {
    if (wallBtn) wallBtn.textContent = "壁透過：" + (wallMode === "auto" ? "自動" : "なし");
    if (floorBtn) floorBtn.textContent = "階：" + (floorMode === "both" ? "両方" : floorMode);
  }
  if (bar) {
    bar.innerHTML = "";
    var btnStyle =
      "flex:1;padding:7px 4px;border-radius:999px;border:1px solid var(--border,#8884);" +
      "background:var(--card);color:var(--text);font-size:calc(var(--fs)*.82);" +
      "-webkit-touch-callout:none;user-select:none;touch-action:manipulation;";
    function mkBtn(fn) {
      var b = document.createElement("button");
      b.type = "button"; b.style.cssText = btnStyle;
      b.addEventListener("click", fn); bar.appendChild(b); return b;
    }
    floorBtn = mkBtn(function () {
      window.HVWorld.setFloor(floorMode === "1F" ? "2F" : floorMode === "2F" ? "both" : "1F");
    });
    wallBtn = mkBtn(function () {
      window.HVWorld.setWallMode(wallMode === "auto" ? "none" : "auto");
    });
    var resetBtn = mkBtn(function () { window.HVWorld.resetCamera(); });
    resetBtn.textContent = "視点リセット";
    syncButtons();
  }
  var resRow = document.querySelector(".hv-res-row");
  if (resRow) resRow.style.display = "none";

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
    if (r.width > 0 && r.height > 0) engine.resize();
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", function () { setTimeout(resize, 200); });

  engine.runRenderLoop(function () {
    var home = document.getElementById("view-home");
    if (document.hidden) return;
    if (home && !home.classList.contains("active")) return;
    updateWalls();
    scene.render();
  });
  resize();
  applyFloor();
  updateWalls();
})();
