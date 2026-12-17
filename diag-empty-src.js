// INC-001 functional separation C02/C03: Babylon load only +
// empty scene (camera, light, one box). No house, no people,
// no payloads, no saved data. If this freezes on device, the
// cause is below the app (GPU/WebGL/engine); if it runs, add
// stages back in the app via Settings > freeze diag levels.
import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Vector3 } from "@babylonjs/core/Maths/math";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";

var hud = document.getElementById("hud");
var canvas = document.getElementById("c");
var frames = 0, lastBeat = Date.now(), maxGap = 0, contextLost = false;
setInterval(function () {
  var now = Date.now();
  maxGap = Math.max(maxGap, now - lastBeat);
  lastBeat = now;
  hud.textContent =
    "空の3Dシーン (Babylonだけ)\n" +
    "フレーム: " + frames + "\n" +
    "JS heartbeat 最大間隔: " + maxGap + "ms (500ms間隔)\n" +
    "WebGL contextLost: " + contextLost + "\n" +
    "canvas: " + canvas.width + "x" + canvas.height +
    " DPR " + (window.devicePixelRatio || 1);
}, 500);

var engine = new Engine(canvas, false, { antialias: false, stencil: false });
engine.adaptToDeviceRatio = false;
var scene = new Scene(engine);
var camera = new ArcRotateCamera("cam", -0.8, 1.1, 8,
  new Vector3(0, 0, 0), scene);
camera.attachControl(canvas, true);
new HemisphericLight("light", new Vector3(0, 1, 0), scene);
var box = MeshBuilder.CreateBox("box", { size: 2 }, scene);
box.material = new StandardMaterial("m", scene);
if (engine.onContextLostObservable) {
  engine.onContextLostObservable.add(function () { contextLost = true; });
}
if (engine.onContextRestoredObservable) {
  engine.onContextRestoredObservable.add(function () { contextLost = false; });
}
function resize() {
  var w = Math.min(window.innerWidth, 280);
  canvas.width = w;
  canvas.height = Math.round(w * window.innerHeight / window.innerWidth);
  engine.setHardwareScalingLevel(Math.max(1, window.innerWidth / 280));
  engine.resize();
}
window.addEventListener("resize", resize);
resize();
engine.runRenderLoop(function () {
  box.rotation.y += 0.01;
  box.rotation.x += 0.004;
  scene.render();
  frames++;
});
