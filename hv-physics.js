/* ===== hv-physics-o2.js (O章統合第1便 v4.32) ===== */
/* Human Voyager O章残り ステージング実装 (v4.31 push待ち本体には未統合)
 * 布自己衝突 / 流体体積保存 / 注水容器間移動 / 光・時間 /
 * 空間音響(サンプルのみ・シンセ生成なし) / 絵画物理 / 永続化
 * THREE非依存の純粋コア。ブラウザでは window.HVPhysicsO2、
 * Nodeでは module.exports。統合時は hv-glb.js の physStep 末尾から
 * HVPhysicsO2.stepWorld(world, dt, hooks) を呼ぶ想定 (README参照)。
 * 正直な区分: 本格エンジン(Rapier/FLIP等)ではなく簡易物理。
 * ただし体積・質量の保存則は数値で守り、検証テストで証明する。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HVPhysicsO2 = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ================= 1. 布: Verlet + 自己衝突 =================
   * 格子粒子 + 構造/せん断/曲げ拘束。自己衝突は空間ハッシュで
   * 非近傍粒子同士に厚み thickness の距離拘束を入れる。
   * カーテン(上端固定)/布団/シャツ裾/タオルに使う想定。 */
  function ClothSim(opts) {
    opts = opts || {};
    this.cols = opts.cols || 13; this.rows = opts.rows || 17;
    this.spacing = opts.spacing || 0.09;         // m
    this.thickness = opts.thickness || 0.018;    // 自己衝突の厚み m
    this.damping = opts.damping != null ? opts.damping : 0.985;
    this.origin = opts.origin || [0, 2.4, 0];
    this.pinTop = opts.pinTop !== false;
    this.gravity = opts.gravity != null ? opts.gravity : -9.8;
    var n = this.cols * this.rows;
    this.pos = new Float64Array(n * 3);
    this.prev = new Float64Array(n * 3);
    this.pinned = new Uint8Array(n);
    for (var r = 0; r < this.rows; r++) for (var c = 0; c < this.cols; c++) {
      var i = r * this.cols + c;
      this.pos[i * 3] = this.origin[0] + (c - (this.cols - 1) / 2) * this.spacing;
      this.pos[i * 3 + 1] = this.origin[1] - r * this.spacing;
      this.pos[i * 3 + 2] = this.origin[2];
      this.prev.set(this.pos.subarray(i * 3, i * 3 + 3), i * 3);
      if (this.pinTop && r === 0) this.pinned[i] = 1;
    }
    this.constraints = [];
    var self = this;
    function link(a, b, stiff) {
      var dx = self.pos[a * 3] - self.pos[b * 3],
          dy = self.pos[a * 3 + 1] - self.pos[b * 3 + 1],
          dz = self.pos[a * 3 + 2] - self.pos[b * 3 + 2];
      self.constraints.push({ a: a, b: b, rest: Math.hypot(dx, dy, dz), stiff: stiff });
    }
    for (var r2 = 0; r2 < this.rows; r2++) for (var c2 = 0; c2 < this.cols; c2++) {
      var i2 = r2 * this.cols + c2;
      if (c2 + 1 < this.cols) link(i2, i2 + 1, 1);                    // 構造 横
      if (r2 + 1 < this.rows) link(i2, i2 + this.cols, 1);            // 構造 縦
      if (c2 + 1 < this.cols && r2 + 1 < this.rows) {                 // せん断
        link(i2, i2 + this.cols + 1, 0.85); link(i2 + 1, i2 + this.cols, 0.85);
      }
      if (c2 + 2 < this.cols) link(i2, i2 + 2, 0.35);                 // 曲げ
      if (r2 + 2 < this.rows) link(i2, i2 + 2 * this.cols, 0.35);
    }
    this.colliders = []; // {type:'sphere',c:[x,y,z],r} | {type:'aabb',min,max}
    this.stats = { selfPairs: 0, selfCorrections: 0, minSelfDist: Infinity };
  }
  ClothSim.prototype.idx = function (c, r) { return r * this.cols + c; };
  ClothSim.prototype.step = function (dt, wind) {
    wind = wind || [0, 0, 0];
    var sub = 2, sdt = dt / sub, pos = this.pos, prev = this.prev;
    for (var s = 0; s < sub; s++) {
      for (var i = 0; i < this.cols * this.rows; i++) {
        if (this.pinned[i]) continue;
        for (var k = 0; k < 3; k++) {
          var p = pos[i * 3 + k], v = (p - prev[i * 3 + k]) * this.damping;
          prev[i * 3 + k] = p;
          var acc = k === 1 ? this.gravity : 0;
          // 風: 面法線は近似で無視し、粒子へ直接。乱流は位置依存
          acc += wind[k] * (k === 1 ? 0.15 : 1) *
                 (1 + 0.35 * Math.sin(pos[i * 3] * 5 + pos[i * 3 + 1] * 3));
          pos[i * 3 + k] = p + v + acc * sdt * sdt;
        }
      }
      for (var it = 0; it < 3; it++) {
        this.solveConstraints();
        this.solveColliders();
        this.solveSelfCollision();
      }
      // 固定粒子を戻す
      for (var j = 0; j < this.cols; j++) if (this.pinned[j]) {
        pos[j * 3] = this.origin[0] + (j - (this.cols - 1) / 2) * this.spacing;
        pos[j * 3 + 1] = this.origin[1]; pos[j * 3 + 2] = this.origin[2];
        prev.set(pos.subarray(j * 3, j * 3 + 3), j * 3);
      }
    }
  };
  ClothSim.prototype.solveConstraints = function () {
    var pos = this.pos;
    for (var n = 0; n < this.constraints.length; n++) {
      var cn = this.constraints[n], a = cn.a, b = cn.b;
      var dx = pos[b * 3] - pos[a * 3], dy = pos[b * 3 + 1] - pos[a * 3 + 1],
          dz = pos[b * 3 + 2] - pos[a * 3 + 2];
      var d = Math.hypot(dx, dy, dz) || 1e-9;
      var diff = (d - cn.rest) / d * 0.5 * cn.stiff;
      var wa = this.pinned[a] ? 0 : 1, wb = this.pinned[b] ? 0 : 1;
      var w = wa + wb; if (!w) continue;
      pos[a * 3] += dx * diff * 2 * wa / w; pos[a * 3 + 1] += dy * diff * 2 * wa / w;
      pos[a * 3 + 2] += dz * diff * 2 * wa / w;
      pos[b * 3] -= dx * diff * 2 * wb / w; pos[b * 3 + 1] -= dy * diff * 2 * wb / w;
      pos[b * 3 + 2] -= dz * diff * 2 * wb / w;
    }
  };
  ClothSim.prototype.solveColliders = function () {
    var pos = this.pos;
    for (var i = 0; i < this.cols * this.rows; i++) {
      if (this.pinned[i]) continue;
      if (pos[i * 3 + 1] < 0.01) pos[i * 3 + 1] = 0.01; // 床
      for (var n = 0; n < this.colliders.length; n++) {
        var col = this.colliders[n];
        if (col.type === 'sphere') {
          var dx = pos[i * 3] - col.c[0], dy = pos[i * 3 + 1] - col.c[1],
              dz = pos[i * 3 + 2] - col.c[2];
          var d = Math.hypot(dx, dy, dz), min = col.r + this.thickness / 2;
          if (d < min && d > 1e-9) {
            pos[i * 3] = col.c[0] + dx / d * min;
            pos[i * 3 + 1] = col.c[1] + dy / d * min;
            pos[i * 3 + 2] = col.c[2] + dz / d * min;
          }
        } else if (col.type === 'aabb') {
          var inside = pos[i * 3] > col.min[0] && pos[i * 3] < col.max[0] &&
                       pos[i * 3 + 1] > col.min[1] && pos[i * 3 + 1] < col.max[1] &&
                       pos[i * 3 + 2] > col.min[2] && pos[i * 3 + 2] < col.max[2];
          if (inside) { // 最も近い面へ押し出す
            var exits = [
              [pos[i * 3] - col.min[0], 0, col.min[0]], [col.max[0] - pos[i * 3], 0, col.max[0]],
              [pos[i * 3 + 1] - col.min[1], 1, col.min[1]], [col.max[1] - pos[i * 3 + 1], 1, col.max[1]],
              [pos[i * 3 + 2] - col.min[2], 2, col.min[2]], [col.max[2] - pos[i * 3 + 2], 2, col.max[2]]];
            exits.sort(function (x, y) { return x[0] - y[0]; });
            pos[i * 3 + exits[0][1]] = exits[0][2];
          }
        }
      }
    }
  };
  /* 自己衝突: 空間ハッシュ(セル=thickness)。格子上で2マス以内
   * (構造/せん断/曲げで繋がる近傍)は除外し、それ以外で厚み未満に
   * 近づいた粒子対を等分に押し離す。折り畳み時に面同士が
   * すり抜けるのを防ぐのが目的。 */
  ClothSim.prototype.solveSelfCollision = function () {
    var pos = this.pos, th = this.thickness, cell = th;
    var hash = new Map(), cols = this.cols;
    function key(x, y, z) { // 数値ハッシュ(衝突しても距離判定で弾くので正しさは保つ)
      return (Math.floor(x / cell) * 73856093) ^
             (Math.floor(y / cell) * 19349663) ^
             (Math.floor(z / cell) * 83492791);
    }
    function cellKey(cx, cy, cz) {
      return (cx * 73856093) ^ (cy * 19349663) ^ (cz * 83492791);
    }
    for (var i = 0; i < cols * this.rows; i++) {
      var k = key(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      if (!hash.has(k)) hash.set(k, []);
      hash.get(k).push(i);
    }
    var pairs = 0, corrections = 0, minDist = Infinity;
    for (var a = 0; a < cols * this.rows; a++) {
      var ca = a % cols, ra = (a / cols) | 0;
      var cx = Math.floor(pos[a * 3] / cell), cy = Math.floor(pos[a * 3 + 1] / cell),
          cz = Math.floor(pos[a * 3 + 2] / cell);
      for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++)
      for (var oz = -1; oz <= 1; oz++) {
        var bucket = hash.get(cellKey(cx + ox, cy + oy, cz + oz));
        if (!bucket) continue;
        for (var bi = 0; bi < bucket.length; bi++) {
          var b = bucket[bi]; if (b <= a) continue;
          var cb = b % cols, rb = (b / cols) | 0;
          if (Math.abs(ca - cb) <= 2 && Math.abs(ra - rb) <= 2) continue; // 近傍除外
          var dx = pos[b * 3] - pos[a * 3], dy = pos[b * 3 + 1] - pos[a * 3 + 1],
              dz = pos[b * 3 + 2] - pos[a * 3 + 2];
          var d = Math.hypot(dx, dy, dz);
          if (d < minDist) minDist = d;
          if (d >= th) continue;
          pairs++;
          if (d < 1e-7) { dx = 0; dy = 0; dz = 1; d = 1; } // 完全一致は法線方向へ
          var push = (th - d) / d * 0.5;
          var wa = this.pinned[a] ? 0 : 1, wb = this.pinned[b] ? 0 : 1, w = wa + wb;
          if (!w) continue;
          pos[a * 3] -= dx * push * 2 * wa / w; pos[a * 3 + 1] -= dy * push * 2 * wa / w;
          pos[a * 3 + 2] -= dz * push * 2 * wa / w;
          pos[b * 3] += dx * push * 2 * wb / w; pos[b * 3 + 1] += dy * push * 2 * wb / w;
          pos[b * 3 + 2] += dz * push * 2 * wb / w;
          corrections++;
        }
      }
    }
    this.stats = { selfPairs: pairs, selfCorrections: corrections, minSelfDist: minDist };
  };
  ClothSim.prototype.minSelfDistance = function () {
    var pos = this.pos, cols = this.cols, min = Infinity;
    for (var a = 0; a < cols * this.rows; a++)
      for (var b = a + 1; b < cols * this.rows; b++) {
        if (Math.abs((a % cols) - (b % cols)) <= 2 &&
            Math.abs(((a / cols) | 0) - ((b / cols) | 0)) <= 2) continue;
        var d = Math.hypot(pos[b * 3] - pos[a * 3], pos[b * 3 + 1] - pos[a * 3 + 1],
                           pos[b * 3 + 2] - pos[a * 3 + 2]);
        if (d < min) min = d;
      }
    return min;
  };
  ClothSim.prototype.maxStretch = function () {
    var pos = this.pos, m = 0;
    for (var n = 0; n < this.constraints.length; n++) {
      var cn = this.constraints[n];
      var d = Math.hypot(pos[cn.b * 3] - pos[cn.a * 3],
                         pos[cn.b * 3 + 1] - pos[cn.a * 3 + 1],
                         pos[cn.b * 3 + 2] - pos[cn.a * 3 + 2]);
      m = Math.max(m, d / cn.rest);
    }
    return m;
  };

  /* ================= 2. 流体: 体積保存 =================
   * (a) 容器の体積台帳: 全ての出入りを L 単位で記帳し、
   *     水位は volume/断面積 から導出する(見た目の水位を
   *     勝手に動かさない)。蒸発/結露/溢れも台帳に載せる。
   * (b) 粒子流体 PBF(Position Based Fluids 簡易版):
   *     密度拘束で非圧縮に寄せ、粒子体積の合計が保存される。 */
  function FluidContainer(opts) {
    opts = opts || {};
    this.name = opts.name || 'container';
    this.areaM2 = opts.areaM2 || 0.02;           // 水面の断面積
    this.capacityL = opts.capacityL || 1;
    this.volumeL = clamp(opts.volumeL || 0, 0, this.capacityL);
    this.tempC = opts.tempC != null ? opts.tempC : 20;
    this.overflowL = 0;                          // 溢れた累計(消えない)
  }
  FluidContainer.prototype.levelM = function () {
    return (this.volumeL / 1000) / this.areaM2;
  };
  FluidContainer.prototype.fillFraction = function () {
    return this.capacityL ? this.volumeL / this.capacityL : 0;
  };
  /* dL を加える。溢れた分は戻り値で返し overflowL に記帳。 */
  FluidContainer.prototype.add = function (dL, tempC) {
    if (dL <= 0) return 0;
    var room = this.capacityL - this.volumeL;
    var accepted = Math.min(room, dL), spill = dL - accepted;
    if (tempC != null && accepted > 0) // 混合温度(体積加重)
      this.tempC = (this.tempC * this.volumeL + tempC * accepted) /
                   Math.max(1e-9, this.volumeL + accepted);
    this.volumeL += accepted; this.overflowL += spill;
    return spill;
  };
  FluidContainer.prototype.remove = function (dL) {
    var taken = Math.min(this.volumeL, Math.max(0, dL));
    this.volumeL -= taken; return taken;
  };
  /* 蒸発: 温度・湿度・水面面積から。減った分は L で返す(湿度側へ渡す)。 */
  FluidContainer.prototype.evaporate = function (dt, humidity) {
    if (this.volumeL <= 0) return 0;
    var rate = this.areaM2 * 0.002 * Math.max(0, (this.tempC - 18) / 60) *
               (1 - clamp(humidity, 0, 1));      // L/s 簡易式
    return this.remove(rate * dt);
  };

  function ParticleFluid(opts) {
    opts = opts || {};
    this.n = opts.n || 220;
    this.h = opts.h || 0.055;                    // カーネル半径 m
    this.box = opts.box || { min: [-0.16, 0, -0.11], max: [0.16, 0.34, 0.11] };
    this.pos = new Float64Array(this.n * 3);
    this.prev = new Float64Array(this.n * 3);
    this.vel = new Float64Array(this.n * 3);
    this.lambda = new Float64Array(this.n);
    // 格子状に初期配置(シンク/浴槽の水の塊)
    var sp = this.h * 0.62, i = 0;
    outer:
    for (var y = 0; y < 12; y++) for (var x = 0; x < 10; x++) for (var z = 0; z < 6; z++) {
      if (i >= this.n) break outer;
      this.pos[i * 3] = this.box.min[0] + 0.03 + x * sp;
      this.pos[i * 3 + 1] = this.box.min[1] + 0.025 + y * sp;
      this.pos[i * 3 + 2] = this.box.min[2] + 0.03 + z * sp;
      i++;
    }
    this.prev.set(this.pos);
    this.restDensity = this.computeDensity(0) || 1; // 後で全粒子平均で上書き
    var sum = 0; for (var j = 0; j < this.n; j++) sum += this.computeDensity(j);
    this.restDensity = sum / this.n;
    this.particleVolumeL = (opts.totalVolumeL || 4) / this.n;
  }
  ParticleFluid.prototype.kernel = function (r) { // Poly6
    if (r >= this.h) return 0;
    var q = this.h * this.h - r * r;
    return 315 / (64 * Math.PI * Math.pow(this.h, 9)) * q * q * q;
  };
  ParticleFluid.prototype.computeDensity = function (i) {
    var rho = 0;
    for (var j = 0; j < this.n; j++) {
      var dx = this.pos[i * 3] - this.pos[j * 3],
          dy = this.pos[i * 3 + 1] - this.pos[j * 3 + 1],
          dz = this.pos[i * 3 + 2] - this.pos[j * 3 + 2];
      rho += this.kernel(Math.hypot(dx, dy, dz));
    }
    return rho;
  };
  ParticleFluid.prototype.step = function (dt, shake) {
    var pos = this.pos, vel = this.vel, i, j;
    for (i = 0; i < this.n; i++) {
      vel[i * 3 + 1] -= 9.8 * dt;
      if (shake) { vel[i * 3] += shake[0] * dt; vel[i * 3 + 2] += shake[2] * dt; }
      this.prev.set(pos.subarray(i * 3, i * 3 + 3), i * 3);
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
    }
    // 密度拘束(PBF): lambda を解いて位置補正を数回
    for (var it = 0; it < 3; it++) {
      for (i = 0; i < this.n; i++) {
        var rho = this.computeDensity(i);
        var C = rho / this.restDensity - 1;
        this.lambda[i] = C > 0 ? -C / (this.restDensity * 0.004 + 600) : 0;
      }
      var delta = new Float64Array(this.n * 3);
      for (i = 0; i < this.n; i++) for (j = 0; j < this.n; j++) {
        if (i === j) continue;
        var dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1],
            dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        var r = Math.hypot(dx, dy, dz);
        if (r >= this.h || r < 1e-9) continue;
        // Spiky gradient
        var q = this.h - r;
        var g = -45 / (Math.PI * Math.pow(this.h, 6)) * q * q / r;
        var s = (this.lambda[i] + this.lambda[j]) * g;
        delta[i * 3] += s * dx; delta[i * 3 + 1] += s * dy; delta[i * 3 + 2] += s * dz;
      }
      for (i = 0; i < this.n; i++) {
        pos[i * 3] += clamp(delta[i * 3], -0.01, 0.01);
        pos[i * 3 + 1] += clamp(delta[i * 3 + 1], -0.01, 0.01);
        pos[i * 3 + 2] += clamp(delta[i * 3 + 2], -0.01, 0.01);
        // 容器壁
        for (var k = 0; k < 3; k++) {
          var lo = this.box.min[k] + 0.012, hi = this.box.max[k] - 0.012;
          if (pos[i * 3 + k] < lo) pos[i * 3 + k] = lo;
          if (pos[i * 3 + k] > hi) pos[i * 3 + k] = hi;
        }
      }
    }
    for (i = 0; i < this.n; i++) for (var k2 = 0; k2 < 3; k2++)
      vel[i * 3 + k2] = (pos[i * 3 + k2] - this.prev[i * 3 + k2]) / dt * 0.92;
  };
  ParticleFluid.prototype.totalVolumeL = function () {
    return this.n * this.particleVolumeL; // 粒子数×粒子体積=保存量そのもの
  };
  ParticleFluid.prototype.meanDensityRatio = function () {
    var sum = 0;
    for (var i = 0; i < this.n; i++) sum += this.computeDensity(i);
    return (sum / this.n) / this.restDensity;
  };
  ParticleFluid.prototype.surfaceHeightM = function () {
    var ys = [];
    for (var i = 0; i < this.n; i++) ys.push(this.pos[i * 3 + 1]);
    ys.sort(function (a, b) { return a - b; });
    return ys[Math.floor(ys.length * 0.92)];
  };

  /* ================= 3. 注水: 容器間移動 =================
   * 傾き角→流量、注ぎ口から放物線の水流粒子、受け側に入れば
   * 体積移動、外れれば spill 台帳へ。総量
   * source+target+stream+spill は常に保存される。 */
  function PourSystem(opts) {
    opts = opts || {};
    this.source = opts.source; this.target = opts.target;
    this.spillL = 0; this.stream = [];   // {pos,vel,volL}
    this.maxFlowLs = opts.maxFlowLs || 0.28; // 全開で 0.28 L/s
    this.particleVolL = opts.particleVolL || 0.004;
    this.acc = 0;
  }
  /* tiltDeg: 容器の傾き。注ぎ始め角は残量で変わる(満杯ほど早く出る)。
   * mouth: 注ぎ口 [x,y,z], aimVel: 初速ベクトル,
   * targetMouth: {c:[x,z], r, y} 受け口の円。 */
  PourSystem.prototype.step = function (dt, tiltDeg, mouth, aimVel, targetMouth) {
    var fill = this.source.fillFraction();
    var startAngle = lerp(95, 38, fill);         // 空に近いほど大きく傾けないと出ない
    var flow = 0;
    if (tiltDeg > startAngle && this.source.volumeL > 0) {
      var open = clamp((tiltDeg - startAngle) / 55, 0, 1);
      flow = this.maxFlowLs * open * open * (0.35 + 0.65 * fill);
    }
    this.acc += flow * dt;
    while (this.acc >= this.particleVolL) {
      var taken = this.source.remove(this.particleVolL);
      if (taken <= 0) { this.acc = 0; break; }
      this.acc -= taken;
      this.stream.push({
        pos: mouth.slice(),
        vel: [aimVel[0] * (0.9 + Math.random() * 0.2),
              aimVel[1],
              aimVel[2] * (0.9 + Math.random() * 0.2)],
        volL: taken, tempC: this.source.tempC });
    }
    // 水流粒子: 重力で落下、受け口平面を通過したら判定
    var landed = 0, spilled = 0;
    for (var i = this.stream.length - 1; i >= 0; i--) {
      var p = this.stream[i], prevY = p.pos[1];
      p.vel[1] -= 9.8 * dt;
      p.pos[0] += p.vel[0] * dt; p.pos[1] += p.vel[1] * dt; p.pos[2] += p.vel[2] * dt;
      if (prevY > targetMouth.y && p.pos[1] <= targetMouth.y) {
        var d = Math.hypot(p.pos[0] - targetMouth.c[0], p.pos[2] - targetMouth.c[1]);
        if (d <= targetMouth.r) {
          var spill = this.target.add(p.volL, p.tempC);
          landed += p.volL - spill; spilled += spill; this.spillL += spill;
        } else { spilled += p.volL; this.spillL += p.volL; }
        this.stream.splice(i, 1);
      } else if (p.pos[1] < 0) { // 床へ
        spilled += p.volL; this.spillL += p.volL; this.stream.splice(i, 1);
      }
    }
    return { flowLs: flow, landedL: landed, spilledL: spilled,
             streamParticles: this.stream.length };
  };
  PourSystem.prototype.totalL = function () {
    var s = this.source.volumeL + this.target.volumeL + this.spillL;
    for (var i = 0; i < this.stream.length; i++) s += this.stream[i].volL;
    return s;
  };

  /* ================= 4. 光と時間 =================
   * 太陽位置(簡易天文式)・色温度・照度・窓光方向・影の長さ・
   * 室内ランプの自動点灯判定。既定は東京近辺。 */
  function sunState(date, latDeg, lonDeg) {
    latDeg = latDeg != null ? latDeg : 35.68;
    lonDeg = lonDeg != null ? lonDeg : 139.69;
    var start = Date.UTC(date.getUTCFullYear(), 0, 0);
    var doy = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(),
                 date.getUTCDate()) - start) / 86400000);
    var decl = -23.44 * Math.cos(2 * Math.PI * (doy + 10) / 365) * Math.PI / 180;
    var lat = latDeg * Math.PI / 180;
    // 地方太陽時(経度補正のみ、均時差は省略=最大±15分の誤差を明記)
    var utcH = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    var solarH = utcH + lonDeg / 15;
    var hourAngle = (solarH - 12) * 15 * Math.PI / 180;
    var sinAlt = Math.sin(lat) * Math.sin(decl) +
                 Math.cos(lat) * Math.cos(decl) * Math.cos(hourAngle);
    var alt = Math.asin(clamp(sinAlt, -1, 1));
    var cosAz = (Math.sin(decl) - Math.sin(alt) * Math.sin(lat)) /
                Math.max(1e-6, Math.cos(alt) * Math.cos(lat));
    var az = Math.acos(clamp(cosAz, -1, 1));     // 北基準、午前は東側
    if (hourAngle > 0) az = 2 * Math.PI - az;
    var altDeg = alt * 180 / Math.PI;
    // 直達光の強さと色温度: 低い太陽ほど赤く弱い
    var dayFrac = clamp((altDeg + 2) / 28, 0, 1);
    var intensity = Math.pow(dayFrac, 1.4) * 3.2;
    var kelvin = altDeg <= 0 ? 0 : lerp(2400, 5800, clamp(altDeg / 45, 0, 1));
    var phase = altDeg < -6 ? 'night' : altDeg < 0 ? 'twilight' :
                altDeg < 12 ? (solarH < 12 ? 'morning' : 'evening') : 'day';
    return {
      altitudeDeg: altDeg, azimuthDeg: az * 180 / Math.PI,
      // three.js 座標: x=東, y=上, z=南向きが正(北窓は -z 側)
      dirFromSun: [-Math.cos(alt) * Math.sin(az), Math.sin(alt),
                   Math.cos(alt) * Math.cos(az)],
      intensity: intensity, kelvin: kelvin, phase: phase,
      shadowLengthPerM: altDeg > 0.5 ? 1 / Math.tan(alt) : Infinity,
      // 室内ランプ: 薄暗くなったら点く(ヒステリシスは呼び側)
      lampWanted: altDeg < 6,
      skyBrightness: clamp((altDeg + 8) / 40, 0.03, 1)
    };
  }
  function kelvinToRGB(k) { // Tanner Helland 近似
    if (k <= 0) return [0, 0, 0];
    var t = k / 100, r, g, b;
    r = t <= 66 ? 255 : clamp(329.698727446 * Math.pow(t - 60, -0.1332047592), 0, 255);
    g = t <= 66 ? clamp(99.4708025861 * Math.log(t) - 161.1195681661, 0, 255)
                : clamp(288.1221695283 * Math.pow(t - 60, -0.0755148492), 0, 255);
    b = t >= 66 ? 255 : t <= 19 ? 0
        : clamp(138.5177312231 * Math.log(t - 10) - 305.0447927307, 0, 255);
    return [r / 255, g / 255, b / 255];
  }

  /* ================= 5. 空間音響(サンプルのみ) =================
   * 音そのものは作らない。実在サンプル(~/workspace/sound-samples,
   * CC0)を鳴らすための gain/pan/遮蔽ローパス/残響量だけを計算。
   * ブラウザ統合時は PannerNode+ BiquadFilter に流す。 */
  function spatialAudioParams(listener, source, occluders) {
    // listener {pos, forward:[x,z]}, source {pos, refDist, maxDist}
    var dx = source.pos[0] - listener.pos[0],
        dy = source.pos[1] - listener.pos[1],
        dz = source.pos[2] - listener.pos[2];
    var dist = Math.hypot(dx, dy, dz);
    var ref = source.refDist || 1, maxD = source.maxDist || 14;
    // 逆二乗に近い減衰(参照距離で1)
    var gain = dist <= ref ? 1 : Math.pow(ref / dist, 1.6);
    if (dist > maxD) gain *= Math.max(0, 1 - (dist - maxD) / 4);
    // パン: 前方ベクトルとの外積(左右)
    var fx = listener.forward[0], fz = listener.forward[1];
    var fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    var hx = dist > 1e-6 ? dx / dist : 0, hz = dist > 1e-6 ? dz / dist : 0;
    var pan = clamp(-fz * hx + fx * hz, -1, 1); // 右ベクトル(-fz,fx)との内積、右が正
    var behind = (fx * hx + fz * hz) < 0;
    if (behind) pan *= 0.72;                   // 後方は定位が甘くなる
    // 遮蔽: 線分 listener->source が壁AABBを横切る回数
    var walls = 0;
    (occluders || []).forEach(function (box) {
      if (segmentHitsAABB(listener.pos, source.pos, box)) walls++;
    });
    var cutoffHz = walls === 0 ? 18000 : walls === 1 ? 2400 : 700;
    gain *= Math.pow(0.45, walls);
    // 残響: 部屋(11x8.4x3m)での距離比。近いほど直接音が支配的
    var wet = clamp(0.08 + dist / 22, 0.08, 0.5) * (walls ? 1.25 : 1);
    return { gain: gain, pan: pan, cutoffHz: cutoffHz, wet: clamp(wet, 0, 0.65),
             distanceM: dist, walls: walls, behind: behind,
             // 等パワー左右ゲイン
             gainL: gain * Math.cos((pan + 1) * Math.PI / 4),
             gainR: gain * Math.sin((pan + 1) * Math.PI / 4) };
  }
  function segmentHitsAABB(a, b, box) {
    var tmin = 0, tmax = 1;
    for (var k = 0; k < 3; k++) {
      var d = b[k] - a[k];
      if (Math.abs(d) < 1e-9) {
        if (a[k] < box.min[k] || a[k] > box.max[k]) return false;
      } else {
        var t1 = (box.min[k] - a[k]) / d, t2 = (box.max[k] - a[k]) / d;
        if (t1 > t2) { var tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) return false;
      }
    }
    return tmax > 0.02 && tmin < 0.98; // 端点接触は遮蔽に数えない
  }
  /* ブラウザ用アダプタ: 既存サンプルの AudioBuffer を空間化して鳴らす。
   * OscillatorNode は一切使わない(シンセ禁止ルール)。 */
  function playSampleSpatial(ctx, buffer, params, opts) {
    opts = opts || {};
    var src = ctx.createBufferSource(); src.buffer = buffer;
    src.loop = !!opts.loop;
    if (opts.playbackRate) src.playbackRate.value = opts.playbackRate;
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = params.cutoffHz;
    var panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    var gain = ctx.createGain(); gain.gain.value = params.gain * (opts.volume || 1);
    src.connect(filter); filter.connect(gain);
    if (panner) { panner.pan.value = params.pan; gain.connect(panner); panner.connect(ctx.destination); }
    else gain.connect(ctx.destination);
    src.start();
    return { source: src, gain: gain, filter: filter, panner: panner,
             update: function (p) {
               gain.gain.value = p.gain * (opts.volume || 1);
               filter.frequency.value = p.cutoffHz;
               if (panner) panner.pan.value = p.pan;
             } };
  }

  /* ================= 6. 絵画物理 =================
   * 筆の絵具量→キャンバスへの付着、粘度、重力による垂れ、
   * 乾燥で流れが止まる、混色(減法近似)、吸収。質量は
   * brush+canvas+drip+palette で保存される。 */
  function PaintSim(opts) {
    opts = opts || {};
    this.cols = opts.cols || 48; this.rows = opts.rows || 36;
    this.cellM = opts.cellM || 0.0125;           // 60x45cm キャンバス
    this.thickness = new Float64Array(this.cols * this.rows); // mm
    this.wet = new Float64Array(this.cols * this.rows);       // 0..1
    this.color = new Float64Array(this.cols * this.rows * 3);
    this.brush = { loadG: 0, capacityG: opts.brushCapacityG || 2.4,
                   color: [0.2, 0.2, 0.2], viscosity: 0.6 };
    this.paletteG = 0; this.dripG = 0; this.evaporatedG = 0;
    this.densityGperMmCell = 0.012;              // 1セル1mm厚の質量 g
  }
  PaintSim.prototype.loadBrush = function (grams, color, viscosity) {
    var take = Math.min(grams, this.brush.capacityG - this.brush.loadG);
    if (take > 0 && this.brush.loadG > 0) // 筆の上で混ざる
      for (var k = 0; k < 3; k++)
        this.brush.color[k] = mixSubtractive(this.brush.color[k], color[k],
          take / (this.brush.loadG + take));
    else if (take > 0) this.brush.color = color.slice();
    this.brush.loadG += take;
    if (viscosity != null) this.brush.viscosity = clamp(viscosity, 0.05, 1);
    return take;
  };
  /* ストローク: 中心(cx,cy セル座標)半径r、圧力0..1、速度で付着量が決まる。
   * 速い/圧が弱いほど薄く、筆が空になればかすれる。 */
  PaintSim.prototype.stroke = function (cx, cy, radiusCells, pressure, speedCellsPerSec) {
    var want = pressure * radiusCells * 0.05 /
               (1 + speedCellsPerSec * 0.08) * (1.3 - this.brush.viscosity);
    var use = Math.min(want, this.brush.loadG);
    if (use <= 0) return { depositedG: 0, dry: this.brush.loadG <= 0.001 };
    this.brush.loadG -= use;
    var cells = [];
    for (var y = Math.floor(cy - radiusCells); y <= cy + radiusCells; y++)
      for (var x = Math.floor(cx - radiusCells); x <= cx + radiusCells; x++) {
        if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) continue;
        var d = Math.hypot(x - cx, y - cy);
        if (d <= radiusCells) cells.push({ i: y * this.cols + x, w: 1 - d / (radiusCells + 0.5) });
      }
    var wSum = cells.reduce(function (s, c) { return s + c.w; }, 0) || 1;
    var self = this;
    cells.forEach(function (c) {
      var g = use * c.w / wSum;
      var addMm = g / self.densityGperMmCell;
      var oldMm = self.thickness[c.i];
      for (var k = 0; k < 3; k++)
        self.color[c.i * 3 + k] = oldMm > 0.001
          ? mixSubtractive(self.color[c.i * 3 + k], self.brush.color[k],
                           addMm / (oldMm + addMm))
          : self.brush.color[k];
      self.thickness[c.i] += addMm;
      self.wet[c.i] = 1;
    });
    return { depositedG: use, dry: this.brush.loadG <= 0.001 };
  };
  /* 時間経過: 乾燥(揮発分が蒸発として台帳へ)＋垂れ。
   * 垂れは「濡れていて・厚く・粘度が低い」所だけ下セルへ流れる。
   * キャンバス下端から落ちた分は dripG。 */
  PaintSim.prototype.step = function (dt, opts) {
    opts = opts || {};
    var dryRate = opts.dryRatePerSec || 0.004;   // 油彩は遅い
    var vertical = opts.vertical !== false;      // イーゼルは立てかけ
    var flows = [];
    for (var y = 0; y < this.rows; y++) for (var x = 0; x < this.cols; x++) {
      var i = y * this.cols + x;
      if (this.thickness[i] <= 0) continue;
      var before = this.wet[i];
      this.wet[i] = Math.max(0, this.wet[i] - dryRate * dt *
                             (0.5 + 0.5 / (0.2 + this.thickness[i])));
      // 揮発分(溶剤)は質量台帳の evaporated へ移し、膜厚もその分痩せる。
      // 顔料は残る。台帳だけ増やすと質量が二重計上になる。
      var evapMm = (before - this.wet[i]) * this.thickness[i] * 0.18;
      this.evaporatedG += evapMm * this.densityGperMmCell;
      this.thickness[i] -= evapMm;
      if (vertical && this.wet[i] > 0.25 && this.thickness[i] > 0.55) {
        var flowMm = (this.thickness[i] - 0.55) * this.wet[i] *
                     (1.15 - this.brush.viscosity) * 0.25 * dt;
        if (flowMm > 0) flows.push({ x: x, y: y, mm: Math.min(flowMm, this.thickness[i] * 0.5) });
      }
    }
    var self = this;
    flows.forEach(function (f) {
      var i = f.y * self.cols + f.x;
      self.thickness[i] -= f.mm;
      if (f.y + 1 < self.rows) {
        var j = (f.y + 1) * self.cols + f.x;
        for (var k = 0; k < 3; k++)
          self.color[j * 3 + k] = self.thickness[j] > 0.001
            ? mixSubtractive(self.color[j * 3 + k], self.color[i * 3 + k],
                             f.mm / (self.thickness[j] + f.mm))
            : self.color[i * 3 + k];
        self.thickness[j] += f.mm;
        self.wet[j] = Math.max(self.wet[j], self.wet[i] * 0.9);
      } else self.dripG += f.mm * self.densityGperMmCell;
    });
    return { drippingCells: flows.length };
  };
  PaintSim.prototype.canvasMassG = function () {
    var s = 0;
    for (var i = 0; i < this.thickness.length; i++)
      s += this.thickness[i] * this.densityGperMmCell;
    return s;
  };
  PaintSim.prototype.totalMassG = function () {
    return this.brush.loadG + this.canvasMassG() + this.dripG +
           this.paletteG + this.evaporatedG;
  };
  PaintSim.prototype.coverage = function () {
    var n = 0;
    for (var i = 0; i < this.thickness.length; i++)
      if (this.thickness[i] > 0.02) n++;
    return n / this.thickness.length;
  };
  function mixSubtractive(a, b, t) { // 顔料混色の近似(Kubelka-Munk簡略)
    var ka = (1 - clamp(a, 0.01, 0.99)) * (1 - clamp(a, 0.01, 0.99)) / (2 * clamp(a, 0.01, 0.99));
    var kb = (1 - clamp(b, 0.01, 0.99)) * (1 - clamp(b, 0.01, 0.99)) / (2 * clamp(b, 0.01, 0.99));
    var km = ka * (1 - t) + kb * t;
    return clamp(1 + km - Math.sqrt(km * km + 2 * km), 0, 1);
  }

  /* ================= 7. 永続化 =================
   * 世界状態(ENV/剛体/容器/絵画/布アンカー)を version 付きで
   * 直列化、チェックサムで破損検出、旧版マイグレーション、
   * 離席中の経過時間を上限付きで巻き戻し再生(catch-up)。
   * 保存先は注入(storage adapter): ブラウザ=localStorage/Drive JSON。 */
  var SAVE_VERSION = 2;
  function checksum(str) { // FNV-1a
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function serializeWorld(world, nowMs) {
    var payload = {
      version: SAVE_VERSION, savedAt: nowMs,
      env: {
        temp: world.env.temp, humidity: world.env.humidity,
        windowOpen: world.env.windowOpen, fanLevel: world.env.fanLevel
      },
      bodies: (world.bodies || []).map(function (b) {
        return { id: b.id, pos: b.pos.slice(), vel: b.vel.slice() };
      }),
      containers: (world.containers || []).map(function (c) {
        return { name: c.name, volumeL: c.volumeL, tempC: c.tempC,
                 overflowL: c.overflowL };
      }),
      paint: world.paint ? {
        coverage: world.paint.coverage(),
        canvasMassG: world.paint.canvasMassG(),
        dripG: world.paint.dripG,
        // 厚みは量子化して保存(0.01mm単位、疎なセルだけ)
        cells: sparseCells(world.paint)
      } : null,
      spillL: world.spillL || 0
    };
    var body = JSON.stringify(payload);
    return JSON.stringify({ checksum: checksum(body), body: body });
  }
  function sparseCells(paint) {
    var out = [];
    for (var i = 0; i < paint.thickness.length; i++)
      if (paint.thickness[i] > 0.02)
        out.push([i, Math.round(paint.thickness[i] * 100),
                  Math.round(paint.wet[i] * 100)]);
    return out;
  }
  function deserializeWorld(text) {
    var outer;
    try { outer = JSON.parse(text); } catch (e) {
      return { ok: false, reason: 'parse-error' };
    }
    if (!outer || typeof outer.body !== 'string' ||
        checksum(outer.body) !== outer.checksum)
      return { ok: false, reason: 'checksum-mismatch' };
    var data;
    try { data = JSON.parse(outer.body); } catch (e) {
      return { ok: false, reason: 'body-parse-error' };
    }
    if (data.version === 1) { // v1 -> v2: containers/spill が無かった
      data.containers = []; data.spillL = 0; data.version = 2;
      data.migratedFrom = 1;
    }
    if (data.version !== SAVE_VERSION)
      return { ok: false, reason: 'unsupported-version:' + data.version };
    return { ok: true, data: data };
  }
  /* 離席 catch-up: 経過秒を上限(既定6時間)で切り、粗い刻みで
   * 蒸発・冷却・乾燥だけ進める。無限に進めて世界を壊さない。 */
  function catchUp(world, elapsedSec, opts) {
    opts = opts || {};
    var cap = opts.capSec || 6 * 3600;
    var applied = Math.min(Math.max(0, elapsedSec), cap);
    var steps = Math.ceil(applied / 60), dt = applied / Math.max(1, steps);
    var evaporatedL = 0;
    for (var s = 0; s < steps; s++) {
      (world.containers || []).forEach(function (c) {
        evaporatedL += c.evaporate(dt, world.env.humidity);
        c.tempC += (world.env.temp - c.tempC) * Math.min(1, dt * 0.001);
      });
      if (world.paint) world.paint.step(dt, { vertical: true });
      world.env.humidity = clamp(world.env.humidity + evaporatedL * 0.002, 0.2, 0.95);
    }
    return { appliedSec: applied, cappedSec: Math.max(0, elapsedSec - cap),
             evaporatedL: evaporatedL };
  }
  function makeStorageAdapter(storage, key) {
    key = key || 'hv-world-o2';
    return {
      save: function (world, nowMs) {
        storage.setItem(key, serializeWorld(world, nowMs));
      },
      load: function () {
        var text = storage.getItem(key);
        if (!text) return { ok: false, reason: 'empty' };
        return deserializeWorld(text);
      }
    };
  }

  return {
    ClothSim: ClothSim, FluidContainer: FluidContainer,
    ParticleFluid: ParticleFluid, PourSystem: PourSystem,
    sunState: sunState, kelvinToRGB: kelvinToRGB,
    spatialAudioParams: spatialAudioParams, segmentHitsAABB: segmentHitsAABB,
    playSampleSpatial: playSampleSpatial,
    PaintSim: PaintSim, mixSubtractive: mixSubtractive,
    serializeWorld: serializeWorld, deserializeWorld: deserializeWorld,
    catchUp: catchUp, makeStorageAdapter: makeStorageAdapter,
    SAVE_VERSION: SAVE_VERSION, _checksum: checksum
  };
});

/* ===== hv-physics-o3.js (O章統合第1便 v4.32) ===== */
/* Human Voyager O章ステージング第3便 (2026-12-11)
 * 天候 / 植物成長 / 熱伝導 / 結露 / 音伝播 / 生活行動と物理の連携。
 * THREE非依存。ブラウザ window.HVPhysicsO3 / Node module.exports。
 * 本体 index.html / hv-glb.js には触れない。v4.31 push後に統合する。
 * 音は作らない: サンプル再生の伝播計算のみ (Oscillator不使用)。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HVPhysicsO3 = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  function RNG(seed) { this.s = (seed >>> 0) || 123456789; }
  RNG.prototype.next = function () { // mulberry32
    this.s = (this.s + 0x6D2B79F5) >>> 0;
    var t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  RNG.prototype.range = function (a, b) { return a + (b - a) * this.next(); };

  /* ---------- 湿度の基礎 (Magnus式) ---------- */
  function saturationVaporPressureHPa(tempC) {
    return 6.112 * Math.exp(17.67 * tempC / (tempC + 243.5));
  }
  function dewPointC(tempC, rh) { // rh 0..1
    rh = clamp(rh, 0.01, 1);
    var a = Math.log(rh) + 17.67 * tempC / (243.5 + tempC);
    return 243.5 * a / (17.67 - a);
  }
  function absoluteHumidityGm3(tempC, rh) {
    var e = saturationVaporPressureHPa(tempC) * clamp(rh, 0, 1); // hPa
    return 216.7 * e / (273.15 + tempC); // g/m3
  }
  function rhFromAbsolute(tempC, ahGm3) {
    var sat = absoluteHumidityGm3(tempC, 1);
    return sat > 0 ? clamp(ahGm3 / sat, 0, 1) : 0;
  }

  /* ---------- 1. 天候 ---------- */
  // 季節+日変化+前線通過(気圧)+確率的降水。決定論的(シード固定で再現可能)。
  // 出力は窓光/風/結露/植物/室温が共通参照する環境状態。
  function Weather(opts) {
    opts = opts || {};
    this.rng = new RNG(opts.seed || 20261211);
    this.latDeg = opts.latDeg != null ? opts.latDeg : 35.9; // 取手付近
    this.pressureHPa = 1013;
    this.frontPhase = this.rng.range(0, Math.PI * 2);
    this.cloudCover = 0.4;      // 0..1
    this.precipMmH = 0;         // 降水強度 mm/h
    this.windSpeed = 2;         // m/s 屋外
    this.windDirDeg = 180;
    this.gust = 0;
    this.tempC = 12; this.rh = 0.6;
    this.state = 'cloudy';      // clear/cloudy/rain/snow/fog
    this._frontTimer = 0;
    this._targetCloud = 0.4;
    this._targetPrecip = 0;
  }
  Weather.prototype.step = function (dt, date) {
    date = date || new Date();
    var doy = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 86400000);
    var hour = date.getHours() + date.getMinutes() / 60;
    // 季節: 年平均15C 振幅13C (関東内陸寄り近似)、最寒は1月下旬
    var seasonal = 15 - 13 * Math.cos((doy - 20) / 365 * Math.PI * 2);
    // 日変化: 14時最高、5時最低、振幅は雲量で減る
    var diurnalAmp = lerp(5.5, 1.8, this.cloudCover);
    var diurnal = diurnalAmp * Math.sin((hour - 9) / 24 * Math.PI * 2);
    // 前線: 数日周期で気圧が上下し、低下局面で雲と降水が増える
    this._frontTimer += dt;
    if (this._frontTimer > 3600) { // 1時間ごとに目標を更新
      this._frontTimer = 0;
      this.frontPhase += this.rng.range(0.15, 0.45);
      var low = Math.sin(this.frontPhase); // +1=低気圧接近
      this.pressureHPa = 1013 - 14 * low + this.rng.range(-3, 3);
      this._targetCloud = clamp(0.35 + 0.55 * low + this.rng.range(-0.15, 0.15), 0.02, 1);
      this._targetPrecip = (low > 0.45 && this.rng.next() < 0.75)
        ? this.rng.range(0.5, 8) * low : 0;
      if (this._pinCloud != null) this._targetCloud = this._pinCloud;
      if (this._pinPrecip != null) this._targetPrecip = this._pinPrecip;
      this.windDirDeg = (this.windDirDeg + this.rng.range(-60, 60) + 360) % 360;
    }
    var k = 1 - Math.exp(-dt / 1800); // 30分時定数で滑らかに遷移
    this.cloudCover = lerp(this.cloudCover, this._targetCloud, k);
    this.precipMmH = lerp(this.precipMmH, this._targetPrecip, 1 - Math.exp(-dt / 600));
    if (this.precipMmH < 0.05) this.precipMmH = 0;
    var baseWind = 1.5 + 4 * Math.max(0, Math.sin(this.frontPhase)) + this.precipMmH * 0.3;
    this.windSpeed = lerp(this.windSpeed, baseWind, k);
    this.gust = Math.max(0, this.windSpeed * 0.6 * Math.sin(date.getTime() / 7000) *
      Math.sin(date.getTime() / 2300 + 1.7));
    this.tempC = seasonal + diurnal - this.precipMmH * 0.25;
    // 相対湿度: 降水で飽和へ、晴天昼は下がる
    var rhTarget = clamp(0.82 - 0.35 * Math.max(0, diurnal) / 5.5 +
      (this.precipMmH > 0 ? 0.25 : 0) + 0.15 * this.cloudCover, 0.25, 1);
    this.rh = lerp(this.rh, rhTarget, k);
    // 状態判定
    if (this.precipMmH > 0.1) this.state = this.tempC <= 1.5 ? 'snow' : 'rain';
    else if (this.rh > 0.93 && this.windSpeed < 1.5 && hour < 9) this.state = 'fog';
    else if (this.cloudCover < 0.25) this.state = 'clear';
    else this.state = 'cloudy';
    return this.snapshot();
  };
  Weather.prototype.snapshot = function () {
    return {
      tempC: this.tempC, rh: this.rh, pressureHPa: this.pressureHPa,
      cloudCover: this.cloudCover, precipMmH: this.precipMmH,
      windSpeed: this.windSpeed, windDirDeg: this.windDirDeg,
      gust: this.gust, state: this.state,
      dewPointC: dewPointC(this.tempC, this.rh),
      // 窓光への倍率: 雲と降水で直達光が落ちる
      sunlightFactor: clamp(1 - 0.85 * this.cloudCover - 0.1 * Math.min(1, this.precipMmH / 5), 0.05, 1),
      // 窓を開けた時の室内への風流入 m/s (開口部近似)
      windowInflow: this.windSpeed * 0.35 + this.gust * 0.2
    };
  };
  // テスト/演出用に天候を直接指定
  Weather.prototype.force = function (patch) {
    if (patch.cloudCover != null) { this.cloudCover = this._targetCloud = patch.cloudCover; this._pinCloud = patch.cloudCover; }
    if (patch.precipMmH != null) { this.precipMmH = this._targetPrecip = patch.precipMmH; this._pinPrecip = patch.precipMmH; }
    if (patch.windSpeed != null) this.windSpeed = patch.windSpeed;
    if (patch.tempC != null) this._forcedTemp = patch.tempC; else this._forcedTemp = null;
    return this;
  };

  /* ---------- 2. 植物成長 ---------- */
  // 土壌水分・光(PAR近似)・温度で成長/萎れ。見た目は heightM / leafDroop / leafCount。
  function Plant(opts) {
    opts = opts || {};
    this.heightM = opts.heightM != null ? opts.heightM : 0.35;
    this.maxHeightM = opts.maxHeightM || 1.4;
    this.leafCount = opts.leafCount != null ? opts.leafCount : 12;
    this.soilMoisture = opts.soilMoisture != null ? opts.soilMoisture : 0.55; // 0..1
    this.health = 1;          // 0..1
    this.leafDroop = 0;       // 0=張り 1=萎れ (描画の垂れ角係数)
    this.growthRateMDay = opts.growthRateMDay || 0.004; // 観葉植物の目安
    this.potVolumeL = opts.potVolumeL || 2.5;
    this.wateredTotalL = 0; this.transpiredTotalL = 0;
  }
  Plant.prototype.water = function (liters) {
    // 鉢の保水容量を超えた分は受け皿へ (台帳に残す)
    var capacityL = this.potVolumeL * 0.45;
    var room = (1 - this.soilMoisture) * capacityL;
    var absorbed = Math.min(liters, room);
    this.soilMoisture += absorbed / capacityL;
    this.wateredTotalL += liters;
    return { absorbedL: absorbed, overflowL: liters - absorbed };
  };
  Plant.prototype.step = function (dt, env) {
    env = env || {};
    var light = env.light != null ? env.light : 0.5;   // 0..1 (窓際昼=1)
    var tempC = env.tempC != null ? env.tempC : 20;
    var rh = env.rh != null ? env.rh : 0.5;
    var days = dt / 86400;
    // 蒸散: 光と乾燥で増える。土壌水分を消費し、室内湿度へ返す量を返す
    var transpirationL = (0.02 + 0.10 * light) * (1 - rh * 0.6) *
      clamp(this.soilMoisture * 2, 0, 1) * days * (this.leafCount / 12);
    var capacityL = this.potVolumeL * 0.45;
    var actual = Math.min(transpirationL, this.soilMoisture * capacityL);
    this.soilMoisture -= actual / capacityL;
    this.transpiredTotalL += actual;
    // 成長: 水分0.25..0.8・温度15..30・光が揃った時だけ (ロジスティック)
    var waterFactor = clamp(1 - Math.abs(this.soilMoisture - 0.55) / 0.45, 0, 1);
    var tempFactor = clamp(1 - Math.abs(tempC - 22) / 14, 0, 1);
    var grow = this.growthRateMDay * light * waterFactor * tempFactor *
      (1 - this.heightM / this.maxHeightM) * days;
    this.heightM += Math.max(0, grow);
    if (grow > 0 && this.rngLeaf == null) this.rngLeaf = 0;
    this._leafAcc = (this._leafAcc || 0) + grow * 220; // 約4.5mm成長で1枚
    while (this._leafAcc >= 1) { this._leafAcc -= 1; this.leafCount++; }
    // 健康と萎れ: 乾燥(<0.12)・過湿(>0.92)・寒さで悪化、適正で回復
    var stress = 0;
    if (this.soilMoisture < 0.12) stress += (0.12 - this.soilMoisture) * 6;
    if (this.soilMoisture > 0.92) stress += (this.soilMoisture - 0.92) * 4;
    if (tempC < 8) stress += (8 - tempC) * 0.06;
    this.health = clamp(this.health + (stress > 0 ? -stress : 0.25) * days, 0.05, 1);
    var droopTarget = clamp((0.22 - this.soilMoisture) / 0.22, 0, 1) * 0.85 +
      (1 - this.health) * 0.3;
    this.leafDroop = lerp(this.leafDroop, clamp(droopTarget, 0, 1),
      1 - Math.exp(-dt / 3600));
    return { transpiredL: actual, growthM: Math.max(0, grow) };
  };

  /* ---------- 3. 熱伝導ネットワーク ---------- */
  // ノード(熱容量J/K)+リンク(熱コンダクタンスW/K)+熱源(W)。
  // 陽的オイラー+サブステップで安定化。エネルギー台帳で保存を確認できる。
  function ThermalNetwork() {
    this.nodes = {}; this.links = [];
    this.energyInJ = 0; this.energyOutJ = 0; // 外部境界への出入り台帳
  }
  ThermalNetwork.prototype.addNode = function (id, heatCapacityJK, tempC) {
    this.nodes[id] = { c: heatCapacityJK, t: tempC };
    return this;
  };
  ThermalNetwork.prototype.link = function (a, b, conductanceWK) {
    this.links.push({ a: a, b: b, g: conductanceWK });
    return this;
  };
  ThermalNetwork.prototype.temp = function (id) { return this.nodes[id].t; };
  ThermalNetwork.prototype.totalEnergyJ = function () {
    var s = 0; for (var id in this.nodes) s += this.nodes[id].c * this.nodes[id].t;
    return s;
  };
  ThermalNetwork.prototype.step = function (dt, sourcesW, boundary) {
    sourcesW = sourcesW || {}; boundary = boundary || {}; // boundary: {id:{tempC,g}}
    // 安定条件: dt < min(c / sum g) をサブステップで守る
    var maxRate = 0, id, i;
    var gSum = {};
    for (i = 0; i < this.links.length; i++) {
      var L = this.links[i];
      gSum[L.a] = (gSum[L.a] || 0) + L.g;
      gSum[L.b] = (gSum[L.b] || 0) + L.g;
    }
    for (id in boundary) gSum[id] = (gSum[id] || 0) + boundary[id].g;
    for (id in this.nodes) {
      if (gSum[id]) maxRate = Math.max(maxRate, gSum[id] / this.nodes[id].c);
    }
    var sub = Math.max(1, Math.ceil(dt * maxRate / 0.4));
    var h = dt / sub;
    for (var s = 0; s < sub; s++) {
      var dE = {};
      for (id in this.nodes) dE[id] = (sourcesW[id] || 0) * h;
      for (i = 0; i < this.links.length; i++) {
        var l = this.links[i];
        var q = l.g * (this.nodes[l.a].t - this.nodes[l.b].t) * h; // a→b
        dE[l.a] -= q; dE[l.b] += q;
      }
      for (id in boundary) {
        var qb = boundary[id].g * (boundary[id].tempC - this.nodes[id].t) * h;
        dE[id] += qb;
        if (qb > 0) this.energyInJ += qb; else this.energyOutJ -= qb;
      }
      for (id in sourcesW) {
        var qs = sourcesW[id] * h;
        if (qs > 0) this.energyInJ += qs; else this.energyOutJ -= qs;
      }
      for (id in this.nodes) this.nodes[id].t += dE[id] / this.nodes[id].c;
    }
    return this;
  };
  // 部屋の標準ネットワーク: 室内空気/壁/窓ガラス/床/やかん/鍋/浴槽湯/人体近傍
  function makeRoomThermal(opts) {
    opts = opts || {};
    var roomTemp = opts.roomTempC != null ? opts.roomTempC : 20;
    var net = new ThermalNetwork();
    net.addNode('air', 1.2 * 1005 * 11 * 8.4 * 3.0, roomTemp);       // 室内空気 J/K
    net.addNode('wall', 4.0e6, roomTemp);                            // 躯体・家具の熱容量
    net.addNode('windowGlass', 25000, roomTemp - 2);
    net.addNode('floor', 1.5e6, roomTemp - 1);
    net.addNode('kettle', 1.0 * 4186 + 400, roomTemp);               // 水1L+金属
    net.addNode('pot', 1.5 * 4186 + 600, roomTemp);
    net.addNode('bath', 180 * 4186, roomTemp);
    net.link('air', 'wall', 220);
    net.link('air', 'windowGlass', 14); // 単板ガラス U値~5.8W/m2K x1.6m2 の直列相当
    net.link('air', 'floor', 140);
    net.link('wall', 'floor', 90);
    net.link('kettle', 'air', 2.2);
    net.link('pot', 'air', 3.0);
    net.link('bath', 'air', 14);
    return net;
  }

  /* ---------- 4. 結露 ---------- */
  // 表面温度<露点で凝結。凝結量は室内水蒸気台帳と往復し、消えない。
  function CondensationSurface(opts) {
    opts = opts || {};
    this.areaM2 = opts.areaM2 || 1.6;         // 窓ガラス面積
    this.condensateG = 0;                      // 付着水 g
    this.drippedTotalG = 0;
    this.fogFactor = 0;                        // 0=透明 1=真っ白 (描画用)
    this.maxFilmG = this.areaM2 * 28;          // これ以上は垂れる
  }
  CondensationSurface.prototype.step = function (dt, airTempC, rh, surfaceTempC, airflow) {
    var dew = dewPointC(airTempC, rh);
    var ah = absoluteHumidityGm3(airTempC, rh);
    var satAtSurface = absoluteHumidityGm3(surfaceTempC, 1);
    // 物質伝達係数: 空気の動き(扇風機/換気)で増える m/h 近似
    var hm = 0.004 + 0.010 * clamp(airflow || 0, 0, 1);
    var fluxGm2h = hm * 3600 * (ah - satAtSurface) * 0.28; // g/m2/h 換算係数込み
    var deltaG = fluxGm2h * this.areaM2 * dt / 3600;
    if (surfaceTempC >= dew && deltaG > 0) deltaG = 0; // 露点以上では結露しない
    var applied = deltaG;
    if (applied < 0) applied = Math.max(applied, -this.condensateG); // 蒸発は在庫まで
    this.condensateG += applied;
    var dripped = 0;
    if (this.condensateG > this.maxFilmG) {
      dripped = this.condensateG - this.maxFilmG;
      this.condensateG = this.maxFilmG;
      this.drippedTotalG += dripped;
    }
    this.fogFactor = clamp(this.condensateG / (this.areaM2 * 9), 0, 1);
    return { deltaG: applied, drippedG: dripped, dewPointC: dew, fogFactor: this.fogFactor };
  };

  /* ---------- 5. 音伝播 ---------- */
  function speedOfSound(tempC) { return 331.3 * Math.sqrt(1 + tempC / 273.15); } // m/s
  // 距離減衰+空気吸収(周波数依存)+到達遅延+ドップラー+壁透過
  function soundPropagation(listener, source, opts) {
    opts = opts || {};
    var dx = source.x - listener.x, dy = (source.y || 0) - (listener.y || 0),
        dz = source.z - listener.z;
    var dist = Math.max(0.05, Math.sqrt(dx * dx + dy * dy + dz * dz));
    var tempC = opts.tempC != null ? opts.tempC : 20;
    var c = speedOfSound(tempC);
    var freq = opts.freqHz || 1000;
    // 空気吸収 dB/m 近似 (ISO 9613 の粗い近似: 高音ほど吸われる)
    var alphaDbM = 0.001 + 0.012 * Math.pow(freq / 4000, 1.6);
    var walls = opts.walls || 0; // 間に挟まる壁の枚数
    var wallLossDb = walls * (freq > 2000 ? 34 : 24); // 高音ほど壁で落ちる
    var refDb = opts.refDb != null ? opts.refDb : 70; // 1m地点の音圧
    var splDb = refDb - 20 * Math.log10(dist) - alphaDbM * dist - wallLossDb;
    // ドップラー: 音源がリスナーへ近づく速度成分
    var doppler = 1;
    if (source.vx != null || source.vz != null) {
      var radial = -((source.vx || 0) * dx + (source.vz || 0) * dz) / dist; // +で接近
      doppler = c / Math.max(1, c - radial);
    }
    // 等パワーパン (リスナー向き yaw ラジアン, -z前方の慣習)
    var yaw = listener.yaw || 0;
    var angle = Math.atan2(dx, dz) - yaw;
    var pan = clamp(Math.sin(angle), -1, 1);
    return {
      distanceM: dist, delaySec: dist / c, splDb: splDb,
      gain: clamp(Math.pow(10, (splDb - 70) / 20), 0, 1.5),
      lowpassHz: clamp(18000 * Math.exp(-dist * 0.012 - walls * 0.9 -
        Math.max(0, freq - 4000) * 0.00002), 300, 18000),
      pan: pan, dopplerRatio: doppler,
      audible: splDb > 18 // 静かな部屋の暗騒音目安
    };
  }
  // 残響時間 Sabine: RT60 = 0.161 V / A
  function roomReverb(opts) {
    opts = opts || {};
    var volume = opts.volumeM3 || 11 * 8.4 * 3.0;
    // 吸音面積 A (m2 Sabine): 家具・カーテン・ソファのあるLDK目安
    var absorption = opts.absorptionM2 != null ? opts.absorptionM2 : 34;
    var rt60 = 0.161 * volume / Math.max(1, absorption);
    var criticalDistance = 0.057 * Math.sqrt(volume / rt60); // 直接音=残響音になる距離
    return { rt60Sec: rt60, criticalDistanceM: criticalDistance,
             reverbGainAt: function (distM) {
               return clamp(0.55 * criticalDistance / Math.max(0.3, distM), 0.04, 0.8);
             } };
  }

  /* ---------- 6. 生活行動と物理の連携 ---------- */
  // 行動が環境(温度/湿度/水/光/音)を変え、環境が次の行動の条件を変える。
  // 人体: 代謝熱 約90W(座位)〜160W(歩行)、呼気・皮膚から水分 約40g/h。
  var BEHAVIORS = {
    idle:     { heatW: 90,  moistureGh: 38, sound: null },
    walk:     { heatW: 160, moistureGh: 65, sound: 'footsteps' },
    cook:     { heatW: 130, moistureGh: 55, sound: 'kitchen', stoveW: 1400, steamGh: 260 },
    eat:      { heatW: 95,  moistureGh: 40, sound: 'foley' },
    bath:     { heatW: 110, moistureGh: 320, sound: 'bath-water' },
    read:     { heatW: 88,  moistureGh: 36, sound: null },
    paint:    { heatW: 105, moistureGh: 42, sound: null },
    tv:       { heatW: 90,  moistureGh: 38, sound: 'music-jingles', applianceW: 85 },
    sleep:    { heatW: 70,  moistureGh: 30, sound: null },
    waterPlant: { heatW: 120, moistureGh: 45, sound: 'bath-water' }
  };

  function EnvWorld(opts) {
    opts = opts || {};
    this.weather = new Weather(opts.weather);
    this.thermal = makeRoomThermal(opts);
    this.plant = new Plant(opts.plant);
    this.window = new CondensationSurface({ areaM2: 1.6 });
    this.roomVolumeM3 = 11 * 8.4 * 3.0;
    this.airMoistureG = absoluteHumidityGm3(20, 0.5) * this.roomVolumeM3;
    this.windowOpen = 0;   // 0..1
    this.fanLevel = 0;     // 0..3
    this.behavior = 'idle';
    this.heaterW = opts.heaterW || 0;
    this.acW = 0;
    this.timeSec = 0;
    this.events = [];      // 物理から生活への通知 (結露/萎れ/寒い等)
    this._eventCooldown = {};
  }
  EnvWorld.prototype.rh = function () {
    return rhFromAbsolute(this.thermal.temp('air'),
      this.airMoistureG / this.roomVolumeM3);
  };
  EnvWorld.prototype._emit = function (type, detail) {
    if (this._eventCooldown[type] && this.timeSec - this._eventCooldown[type] < 3600) return;
    this._eventCooldown[type] = this.timeSec;
    this.events.push({ type: type, atSec: this.timeSec, detail: detail });
  };
  EnvWorld.prototype.step = function (dt, date, action) {
    action = action || {};
    this.timeSec += dt;
    if (action.behavior && BEHAVIORS[action.behavior]) this.behavior = action.behavior;
    if (action.windowOpen != null) this.windowOpen = clamp(action.windowOpen, 0, 1);
    if (action.fanLevel != null) this.fanLevel = clamp(action.fanLevel, 0, 3);
    if (action.heaterW != null) this.heaterW = Math.max(0, action.heaterW);
    if (action.acW != null) this.acW = Math.max(0, action.acW);
    if (action.waterPlantL) this.plant.water(action.waterPlantL);

    var wx = this.weather.step(dt, date);
    var beh = BEHAVIORS[this.behavior];

    // 熱: 行動の発熱+コンロ+暖房-冷房+日射。境界は外気(壁・窓・換気)
    var hourNow = date ? date.getHours() + date.getMinutes() / 60 : 12;
    var daylight = clamp(Math.sin((hourNow - 6) / 12 * Math.PI), 0, 1);
    var solarW = wx.sunlightFactor * daylight * 420 * (this.windowOpen > 0 ? 1 : 0.75);
    var ventG = 6 + this.windowOpen * (55 + wx.windowInflow * 22); // 換気の熱コンダクタンス
    this.thermal.step(dt, {
      air: beh.heatW + (beh.applianceW || 0) + this.heaterW - this.acW,
      pot: beh.stoveW || 0,
      kettle: action.kettleW || 0,
      floor: solarW * 0.55, wall: solarW * 0.2, windowGlass: solarW * 0.25
    }, {
      air: { tempC: wx.tempC, g: ventG },
      wall: { tempC: wx.tempC, g: 95 },
      windowGlass: { tempC: wx.tempC, g: 30 },
      floor: { tempC: wx.tempC, g: 18 }
    });

    // 湿度: 人体+料理蒸気+浴槽蒸発+植物蒸散 - 換気 - 結露
    var steamGh = (beh.steamGh || 0) +
      (this.behavior === 'bath' ? 0 : Math.max(0, this.thermal.temp('bath') - 32) * 9);
    var plantOut = this.plant.step(dt, {
      light: wx.sunlightFactor * (date && date.getHours() >= 6 && date.getHours() < 18 ? 0.85 : 0.03),
      tempC: this.thermal.temp('air'), rh: this.rh()
    });
    // やかん/鍋が高温だと蒸発して室内湿度へ。潜熱(2260J/g)で液体側が冷える
    var evapGh = Math.min(950,
      Math.max(0, this.thermal.temp('kettle') - 78) * 16 +
      Math.max(0, this.thermal.temp('pot') - 78) * 20);
    var evapG = evapGh * dt / 3600;
    if (evapG > 0) {
      var kNode = this.thermal.nodes.kettle, pNode = this.thermal.nodes.pot;
      var kShare = Math.max(0, kNode.t - 78) * 16 / Math.max(1, evapGh);
      kNode.t -= evapG * kShare * 2260 / kNode.c;
      pNode.t -= evapG * (1 - kShare) * 2260 / pNode.c;
    }
    var moistureInG = (beh.moistureGh + steamGh) * dt / 3600 +
      plantOut.transpiredL * 1000 + evapG;
    // 換気で外気湿度へ寄る (窓開け+風で速い)
    var airChangesPerHour = 0.25 + this.windowOpen * (2.2 + wx.windowInflow * 0.9);
    var outsideAh = absoluteHumidityGm3(wx.tempC, wx.rh);
    var ventExchangeG = (outsideAh * this.roomVolumeM3 - this.airMoistureG) *
      (1 - Math.exp(-airChangesPerHour * dt / 3600));
    // 結露: 窓ガラス表面温度で判定、凝結分は空気から引く
    var cond = this.window.step(dt, this.thermal.temp('air'), this.rh(),
      this.thermal.temp('windowGlass'),
      clamp(this.fanLevel / 3 + this.windowOpen * 0.4, 0, 1));
    this.airMoistureG += moistureInG + ventExchangeG - cond.deltaG;
    var maxMoisture = absoluteHumidityGm3(this.thermal.temp('air'), 1) * this.roomVolumeM3;
    if (this.airMoistureG > maxMoisture) this.airMoistureG = maxMoisture; // 飽和上限
    if (this.airMoistureG < 0) this.airMoistureG = 0;

    // 物理→生活の通知
    var roomT = this.thermal.temp('air');
    if (cond.fogFactor > 0.55) this._emit('window-fogged', { fog: cond.fogFactor });
    if (this.plant.soilMoisture < 0.14) this._emit('plant-thirsty', { soil: this.plant.soilMoisture });
    if (roomT < 16 && this.behavior !== 'sleep') this._emit('room-cold', { tempC: roomT });
    if (roomT > 28) this._emit('room-hot', { tempC: roomT });
    if (wx.state === 'rain' && this.windowOpen > 0.3) this._emit('rain-window-open', { precipMmH: wx.precipMmH });

    return {
      weather: wx, roomTempC: roomT, rh: this.rh(),
      windowGlassTempC: this.thermal.temp('windowGlass'),
      fogFactor: cond.fogFactor, condensateG: this.window.condensateG,
      plant: { heightM: this.plant.heightM, soilMoisture: this.plant.soilMoisture,
               leafDroop: this.plant.leafDroop, health: this.plant.health,
               leafCount: this.plant.leafCount },
      behavior: this.behavior,
      soundOfBehavior: beh.sound
    };
  };

  return {
    RNG: RNG,
    saturationVaporPressureHPa: saturationVaporPressureHPa,
    dewPointC: dewPointC, absoluteHumidityGm3: absoluteHumidityGm3,
    rhFromAbsolute: rhFromAbsolute,
    Weather: Weather, Plant: Plant,
    ThermalNetwork: ThermalNetwork, makeRoomThermal: makeRoomThermal,
    CondensationSurface: CondensationSurface,
    speedOfSound: speedOfSound, soundPropagation: soundPropagation,
    roomReverb: roomReverb,
    BEHAVIORS: BEHAVIORS, EnvWorld: EnvWorld
  };
});

/* ===== hv-physics-o4.js (O章統合第1便 v4.32) ===== */
/* Human Voyager O章ステージング第4便 (2026-12-11)
 * 衝突音連携 / 壊れる(破損・破片) / 摩擦熱 / 電気 / 光の反射・屈折 / 季節と影。
 * THREE非依存。ブラウザ window.HVPhysicsO4 / Node module.exports。
 * 本体 index.html / hv-glb.js には触れない。v4.31 push後に O2/O3 と合わせて統合する。
 * 音は作らない: CC0サンプル集 (~/workspace/sound-samples) の実在カテゴリを
 * 衝突の物理量から選ぶ計算のみ (Oscillator不使用)。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HVPhysicsO4 = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var G = 9.81;

  function RNG(seed) { this.s = (seed >>> 0) || 987654321; }
  RNG.prototype.next = function () {
    this.s = (this.s + 0x6D2B79F5) >>> 0;
    var t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  RNG.prototype.range = function (a, b) { return a + (b - a) * this.next(); };

  /* ---------- 素材表 ----------
   * restitution 反発係数 / friction 動摩擦係数(対・木床の目安)
   * breakJ 破損しきいエネルギー[J](その物体サイズでの目安、質量で補正)
   * fragility 破片の細かさ 0..1 / dent 壊れる前に凹むか
   * k 熱伝導率[W/mK] / rho 密度[kg/m3] / c 比熱[J/kgK] / ior 屈折率
   * sound サンプル集の実在カテゴリ接頭辞 / resonance 音の支配しやすさ
   */
  var MATERIALS = {
    glass:   { restitution: 0.55, friction: 0.25, breakJ: 1.2,  fragility: 0.95, dent: false,
               k: 1.0,  rho: 2500, c: 840,  ior: 1.52,  sound: 'impactGlass',  resonance: 1.0 },
    ceramic: { restitution: 0.45, friction: 0.35, breakJ: 2.5,  fragility: 0.85, dent: false,
               k: 1.5,  rho: 2400, c: 880,  ior: 1.50,  sound: 'impactPlate',  resonance: 0.9 },
    metal:   { restitution: 0.60, friction: 0.30, breakJ: 60,   fragility: 0.10, dent: true,
               k: 50,   rho: 7800, c: 490,  ior: 0,     sound: 'impactMetal',  resonance: 0.85 },
    wood:    { restitution: 0.40, friction: 0.40, breakJ: 40,   fragility: 0.35, dent: false,
               k: 0.15, rho: 600,  c: 1700, ior: 0,     sound: 'impactWood',   resonance: 0.6 },
    plastic: { restitution: 0.50, friction: 0.35, breakJ: 15,   fragility: 0.20, dent: true,
               k: 0.2,  rho: 1050, c: 1500, ior: 1.49,  sound: 'impactGeneric', resonance: 0.4 },
    rubber:  { restitution: 0.80, friction: 0.80, breakJ: 200,  fragility: 0.0,  dent: true,
               k: 0.16, rho: 1100, c: 1900, ior: 0,     sound: 'impactSoft',   resonance: 0.3 },
    fabric:  { restitution: 0.10, friction: 0.60, breakJ: 120,  fragility: 0.05, dent: true,
               k: 0.05, rho: 300,  c: 1300, ior: 0,     sound: 'impactSoft',   resonance: 0.15 },
    paper:   { restitution: 0.05, friction: 0.45, breakJ: 8,    fragility: 0.3,  dent: true,
               k: 0.05, rho: 700,  c: 1400, ior: 0,     sound: 'impactSoft',   resonance: 0.1 },
    stone:   { restitution: 0.35, friction: 0.55, breakJ: 90,   fragility: 0.4,  dent: false,
               k: 2.0,  rho: 2600, c: 880,  ior: 0,     sound: 'impactWood',   resonance: 0.5 },
    water:   { restitution: 0.0,  friction: 0.05, breakJ: Infinity, fragility: 0, dent: true,
               k: 0.6,  rho: 1000, c: 4186, ior: 1.333, sound: 'impactSoft',   resonance: 0.2 }
  };
  // サンプル集に実在する variant (2026-12-11 実測: impacts/ kitchen/)
  var SAMPLE_VARIANTS = {
    impactGlass: ['light', 'medium', 'heavy'],
    impactPlate: ['light', 'medium', 'heavy'],
    impactWood: ['light', 'medium', 'heavy'],
    impactMetal: ['light', 'medium', 'heavy'],
    impactSoft: ['medium', 'heavy'],
    impactGeneric: ['light'],
    impactBell: ['heavy'],
    impactPlank: ['medium'],
    impactTin: ['medium']
  };

  /* ---------- 1. 衝突音連携 ----------
   * 衝突の物理量 (質量・相対速度 or 力積) から、鳴らすサンプルカテゴリと
   * 音量・再生速度・こもり(ローパス)を決める。音そのものは作らない。
   */
  function impactEnergyJ(massKg, speedMS) { return 0.5 * massKg * speedMS * speedMS; }

  function impactSound(opts) {
    opts = opts || {};
    var a = MATERIALS[opts.materialA] || MATERIALS.wood;
    var b = MATERIALS[opts.materialB] || MATERIALS.wood;
    var mass = opts.massKg != null ? opts.massKg : 0.3;
    var speed = opts.speedMS != null ? opts.speedMS : 1;
    var energy = opts.energyJ != null ? opts.energyJ : impactEnergyJ(mass, speed);
    // より共鳴する素材が音色を支配する (ガラスが木床に落ちればガラスの音)。
    // ただし布・紙のような極端に柔らかい側は衝突自体を吸収して鈍い音になる
    var dom = a.resonance >= b.resonance ? a : b;
    var category = Math.min(a.resonance, b.resonance) < 0.2 ? 'impactSoft' : dom.sound;
    // 割れたのが木のときだけ木の破断音。ガラスが木床で割れたらガラスの音
    if (opts.broke && opts.brokenMaterial === 'wood') category = 'wood_breaking';
    var variant = energy < 0.05 ? 'light' : energy < 0.8 ? 'medium' : 'heavy';
    var avail = SAMPLE_VARIANTS[category];
    if (avail && avail.indexOf(variant) < 0) {
      variant = avail[avail.length - 1] === 'heavy' && variant === 'heavy' ? 'heavy' : avail[0];
      if (energy >= 0.8 && avail.indexOf('heavy') >= 0) variant = 'heavy';
    }
    // 音量: エネルギーの対数 (0.01Jで小さく、1Jで大きく、100Jで上限)
    var gain = clamp(0.15 + 0.22 * Math.log10(Math.max(energy, 1e-5) / 0.01), 0, 1);
    if (energy < 0.002) gain = 0; // ほぼ無音の接触は鳴らさない
    // 重い物ほど低く、速い衝突ほどわずかに高く
    var rate = clamp(Math.pow(0.3 / Math.max(mass, 0.02), 0.12) * (1 + 0.03 * speed), 0.7, 1.4);
    // 高音の残り方は両面の共鳴の幾何平均で決まる (布が木床でもこもる)
    var softness = 1 - Math.sqrt(a.resonance * b.resonance);
    var lowpassHz = Math.round(lerp(16000, 2500, softness));
    return {
      category: category, variant: variant,
      samplePrefix: category + (category === 'wood_breaking' ? '' : '_' + variant),
      energyJ: energy, gain: gain, playbackRate: rate, lowpassHz: lowpassHz,
      audible: gain > 0
    };
  }

  // 転がり・滑りの持続音パラメータ (サンプルをループ再生する前提の計算のみ)
  function rollingSound(opts) {
    opts = opts || {};
    var m = MATERIALS[opts.material] || MATERIALS.wood;
    var speed = Math.abs(opts.speedMS || 0);
    var gain = clamp(0.5 * Math.sqrt(speed) * (0.4 + m.friction), 0, 0.8);
    if (speed < 0.03) gain = 0;
    return { gain: gain, playbackRate: clamp(0.8 + 0.25 * speed, 0.8, 1.6),
             lowpassHz: Math.round(lerp(9000, 3000, 1 - m.resonance)) };
  }

  // WebAudio アダプタ: 既存サンプルバッファを鳴らすだけ (音は作らない)
  function playImpactSample(ctx, buffer, params, spatial) {
    if (!ctx || !buffer || !params || !params.audible) return null;
    var src = ctx.createBufferSource(); src.buffer = buffer;
    src.playbackRate.value = params.playbackRate;
    var g = ctx.createGain(); g.gain.value = params.gain * ((spatial && spatial.gain) || 1);
    var f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.value = Math.min(params.lowpassHz, (spatial && spatial.lowpassHz) || 20000);
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    var when = ctx.currentTime + ((spatial && spatial.delaySec) || 0);
    src.start(when);
    return { startedAt: when, gain: g.gain.value };
  }

  /* ---------- 2. 壊れる (破損・破片) ----------
   * 衝突エネルギーで損傷が蓄積し、しきい値を超えると破片になる。
   * 質量は破片+粉塵台帳で厳密に保存。破片は掃除で台帳へ移せる。
   */
  function Breakable(opts) {
    opts = opts || {};
    this.material = opts.material || 'ceramic';
    this.mat = MATERIALS[this.material] || MATERIALS.ceramic;
    this.massKg = opts.massKg != null ? opts.massKg : 0.35;
    this.sizeM = opts.sizeM != null ? opts.sizeM : 0.1;
    // しきい値は基準質量0.35kg換算を質量比^0.5で補正 (大きいほど頑丈だが自重も増える)
    this.thresholdJ = this.mat.breakJ * Math.sqrt(this.massKg / 0.35);
    this.integrity = 1;          // 1=無傷 0=破壊
    this.state = 'intact';       // intact/chipped/cracked/dented/shattered
    this.dents = 0;
    this.fragments = [];         // 破壊後の破片
    this.dustKg = 0;             // 粉塵台帳 (消えない)
    this.rng = new RNG(opts.seed || 4242);
  }
  Breakable.prototype.applyImpact = function (energyJ, opts) {
    opts = opts || {};
    if (this.state === 'shattered') return { broke: false, alreadyBroken: true, state: this.state };
    var ratio = energyJ / this.thresholdJ;
    var result = { broke: false, state: this.state, ratio: ratio, fragments: [] };
    if (this.mat.dent && ratio < 2.5) {
      // 金属・プラスチック等はまず凹む。凹みは音を鈍くし、やがて割れる
      if (ratio > 0.06) { this.dents++; this.integrity -= 0.08 * ratio; this.state = 'dented'; }
    } else {
      this.integrity -= ratio * 0.9;
      if (this.integrity < 0.75 && this.integrity >= 0.4) this.state = 'chipped';
      else if (this.integrity < 0.4 && this.integrity > 0) this.state = 'cracked';
    }
    if (this.integrity <= 0 || ratio >= 1.6) {
      result.broke = true;
      this.state = 'shattered';
      this.integrity = 0;
      result.fragments = this._shatter(energyJ, opts);
    }
    result.state = this.state;
    result.integrity = Math.max(0, this.integrity);
    return result;
  };
  Breakable.prototype._shatter = function (energyJ, opts) {
    var excess = clamp(energyJ / this.thresholdJ, 1, 8);
    var count = Math.round(lerp(3, 42, this.mat.fragility) * (0.6 + 0.25 * excess));
    count = clamp(count, 2, 64);
    // 質量配分: べき分布で大きい破片と小さい破片を作り、合計を厳密に合わせる
    var weights = [], sum = 0, i;
    for (i = 0; i < count; i++) { var w = Math.pow(this.rng.next(), 2) + 0.02; weights.push(w); sum += w; }
    var dustFrac = 0.01 * this.mat.fragility; // 粉塵は台帳へ
    this.dustKg = this.massKg * dustFrac;
    var fragMass = this.massKg - this.dustKg;
    var speed = Math.sqrt(2 * Math.max(energyJ - this.thresholdJ, 0.05) / this.massKg);
    this.fragments = [];
    for (i = 0; i < count; i++) {
      var m = fragMass * weights[i] / sum;
      var ang = this.rng.range(0, Math.PI * 2);
      var v = speed * this.rng.range(0.15, 0.8) * (0.4 + this.mat.fragility);
      this.fragments.push({
        massKg: m,
        sizeM: this.sizeM * Math.cbrt(m / this.massKg),
        vx: Math.cos(ang) * v, vz: Math.sin(ang) * v,
        vy: this.rng.range(0.1, 0.9) * speed * 0.4,
        angularVel: this.rng.range(-9, 9),
        sharp: this.mat.fragility > 0.7 // ガラス・陶器の破片は鋭い (素足注意イベント用)
      });
    }
    return this.fragments;
  };
  Breakable.prototype.totalMassKg = function () {
    var s = this.dustKg;
    for (var i = 0; i < this.fragments.length; i++) s += this.fragments[i].massKg;
    return this.state === 'shattered' ? s : this.massKg;
  };
  Breakable.prototype.sweep = function () { // 掃除: 破片+粉塵をゴミ台帳へ
    var kg = this.totalMassKg();
    this.fragments = []; this.dustKg = 0;
    return { sweptKg: kg };
  };
  function dropEnergyJ(massKg, heightM) { return massKg * G * heightM; }

  /* ---------- 3. 摩擦熱 ----------
   * 滑り摩擦の仕事 mu*N*v が接触面を温める。熱は熱浸透率 sqrt(k*rho*c) の
   * 比で両物体へ分配され、バルクへの伝導と外気で冷える。エネルギー台帳付き。
   */
  function effusivity(mat) { return Math.sqrt(mat.k * mat.rho * mat.c); }
  function FrictionContact(opts) {
    opts = opts || {};
    this.matA = MATERIALS[opts.materialA] || MATERIALS.wood;
    this.matB = MATERIALS[opts.materialB] || MATERIALS.wood;
    this.mu = opts.mu != null ? opts.mu : Math.sqrt(this.matA.friction * this.matB.friction);
    this.areaM2 = opts.areaM2 != null ? opts.areaM2 : 0.002;
    this.ambientC = opts.ambientC != null ? opts.ambientC : 20;
    this.tempA = this.ambientC; this.tempB = this.ambientC;
    // 接触層 (厚さ2mm) の熱容量
    this.capA = this.matA.rho * this.matA.c * this.areaM2 * 0.002;
    this.capB = this.matB.rho * this.matB.c * this.areaM2 * 0.002;
    this.conductW_K = opts.conductW_K != null ? opts.conductW_K : 0.35; // バルクへの逃げ
    this.heatInJ = 0; this.heatOutJ = 0; // 台帳
  }
  FrictionContact.prototype.step = function (dt, normalForceN, slideSpeedMS) {
    var powerW = this.mu * Math.max(normalForceN, 0) * Math.abs(slideSpeedMS);
    var eA = effusivity(this.matA), eB = effusivity(this.matB);
    var fracA = eA / (eA + eB);
    var qIn = powerW * dt;
    this.heatInJ += qIn;
    this.tempA += qIn * fracA / this.capA;
    this.tempB += qIn * (1 - fracA) / this.capB;
    // バルク/外気への冷却 (指数減衰を安定に)
    var coolA = (this.tempA - this.ambientC) * this.conductW_K * dt;
    var coolB = (this.tempB - this.ambientC) * this.conductW_K * dt;
    // 冷却で温度が周囲を下回らないよう制限し、実際に逃げた分だけ台帳へ
    coolA = clamp(coolA, Math.min(0, (this.tempA - this.ambientC) * this.capA),
                         Math.max(0, (this.tempA - this.ambientC) * this.capA));
    coolB = clamp(coolB, Math.min(0, (this.tempB - this.ambientC) * this.capB),
                         Math.max(0, (this.tempB - this.ambientC) * this.capB));
    this.tempA -= coolA / this.capA;
    this.tempB -= coolB / this.capB;
    this.heatOutJ += coolA + coolB;
    return { powerW: powerW, tempA: this.tempA, tempB: this.tempB, fracToA: fracA };
  };
  FrictionContact.prototype.storedHeatJ = function () {
    return (this.tempA - this.ambientC) * this.capA + (this.tempB - this.ambientC) * this.capB;
  };

  /* ---------- 4. 電気 ----------
   * 日本の家庭 100V。分岐回路ごとに負荷を並列接続し、電流・電圧降下・
   * ブレーカー遮断 (I^2t 遅延+瞬時)・積算電力量 kWh を計算する。
   * 家計簿連携: kWh × 単価。照明の明るさは電圧の2乗に比例 (ちらつき源)。
   */
  var APPLIANCES = {
    kettle:    { watts: 1000, label: '電気ケトル' },
    heater:    { watts: 900,  label: 'ヒーター' },
    microwave: { watts: 600,  label: '電子レンジ' },
    fridge:    { watts: 110,  label: '冷蔵庫', dutyCycle: 0.45, cycleSec: 1800 },
    washer:    { watts: 450,  label: '洗濯機' },
    tv:        { watts: 85,   label: 'テレビ', standbyW: 0.4 },
    lamp:      { watts: 9,    label: '照明(LED)', standbyW: 0.2 },
    fan:       { watts: 35,   label: '扇風機' },
    pc:        { watts: 120,  label: 'PC', standbyW: 1.5 },
    acHeat:    { watts: 1100, label: 'エアコン暖房' },
    acCool:    { watts: 750,  label: 'エアコン冷房' }
  };
  function Circuit(opts) {
    opts = opts || {};
    this.voltageV = opts.voltageV != null ? opts.voltageV : 100;
    this.breakerA = opts.breakerA != null ? opts.breakerA : 20;
    this.sourceResistanceOhm = opts.sourceResistanceOhm != null ? opts.sourceResistanceOhm : 0.35;
    this.loads = {};       // name -> {watts, on, dutyCycle, cycleSec, standbyW, phase}
    this.tripped = false;
    this.tripReason = null;
    this._i2t = 0;         // ブレーカー熱蓄積
    this.energyKwh = 0;
    this.timeSec = 0;
    this.events = [];
  }
  Circuit.prototype.addLoad = function (name, spec) {
    var base = typeof spec === 'string' ? APPLIANCES[spec] : spec;
    if (!base) throw new Error('unknown appliance: ' + spec);
    this.loads[name] = {
      watts: base.watts, on: false,
      dutyCycle: base.dutyCycle != null ? base.dutyCycle : 1,
      cycleSec: base.cycleSec || 0,
      standbyW: base.standbyW || 0,
      phase: base.phase || 0,
      shortCircuit: !!base.shortCircuit
    };
    return this;
  };
  Circuit.prototype.setOn = function (name, on) {
    if (this.loads[name]) this.loads[name].on = !!on;
  };
  Circuit.prototype.resetBreaker = function () {
    this.tripped = false; this.tripReason = null; this._i2t = 0;
  };
  Circuit.prototype._loadWattsNow = function (load) {
    if (!load.on) return load.standbyW;
    if (load.cycleSec > 0) {
      var ph = ((this.timeSec + load.phase) % load.cycleSec) / load.cycleSec;
      return ph < load.dutyCycle ? load.watts : load.standbyW;
    }
    return load.watts;
  };
  Circuit.prototype.step = function (dt) {
    this.timeSec += dt;
    var names = Object.keys(this.loads), i, name;
    var shorted = false;
    for (i = 0; i < names.length; i++) {
      if (this.loads[names[i]].on && this.loads[names[i]].shortCircuit) shorted = true;
    }
    if (this.tripped) {
      return { voltageV: 0, currentA: 0, powerW: 0, tripped: true,
               brightnessFactor: 0, perLoad: {}, energyKwh: this.energyKwh };
    }
    if (shorted) {
      this.tripped = true; this.tripReason = 'short-circuit';
      this.events.push({ type: 'breaker-trip', reason: 'short-circuit', atSec: this.timeSec });
      return { voltageV: 0, currentA: 0, powerW: 0, tripped: true,
               brightnessFactor: 0, perLoad: {}, energyKwh: this.energyKwh };
    }
    // 並列負荷: 定格電力から抵抗 R=V^2/P、電源内部抵抗と直列で電圧降下
    var conductance = 0, perLoad = {};
    for (i = 0; i < names.length; i++) {
      name = names[i];
      var w = this._loadWattsNow(this.loads[name]);
      perLoad[name] = { ratedW: w, watts: 0, amps: 0 };
      if (w > 0) conductance += w / (this.voltageV * this.voltageV);
    }
    var rLoad = conductance > 0 ? 1 / conductance : Infinity;
    var current = conductance > 0 ? this.voltageV / (rLoad + this.sourceResistanceOhm) : 0;
    var vLoad = conductance > 0 ? current * rLoad : this.voltageV;
    var power = 0;
    for (i = 0; i < names.length; i++) {
      name = names[i];
      var rw = perLoad[name].ratedW;
      if (rw > 0) {
        perLoad[name].watts = rw * (vLoad / this.voltageV) * (vLoad / this.voltageV);
        perLoad[name].amps = perLoad[name].watts / Math.max(vLoad, 1e-9);
        power += perLoad[name].watts;
      }
    }
    this.energyKwh += power * dt / 3600000;
    // ブレーカー: 定格超過は I^2t で遅延遮断、定格の3倍超は瞬時
    if (current > this.breakerA * 3) {
      this.tripped = true; this.tripReason = 'instant-overcurrent';
      this.events.push({ type: 'breaker-trip', reason: this.tripReason, atSec: this.timeSec, amps: current });
    } else if (current > this.breakerA) {
      this._i2t += (current * current - this.breakerA * this.breakerA) * dt;
      if (this._i2t > this.breakerA * this.breakerA * 60) { // 定格+αで約数分
        this.tripped = true; this.tripReason = 'overload';
        this.events.push({ type: 'breaker-trip', reason: 'overload', atSec: this.timeSec, amps: current });
      }
    } else {
      this._i2t = Math.max(0, this._i2t - this.breakerA * this.breakerA * 0.1 * dt);
    }
    return {
      voltageV: vLoad, currentA: current, powerW: power, tripped: this.tripped,
      brightnessFactor: (vLoad / this.voltageV) * (vLoad / this.voltageV),
      perLoad: perLoad, energyKwh: this.energyKwh
    };
  };
  function electricityCostYen(kwh, yenPerKwh) {
    return kwh * (yenPerKwh != null ? yenPerKwh : 31); // 従量単価の目安
  }

  /* ---------- 5. 光の反射・屈折 ---------- */
  function v3(x, y, z) { return { x: x, y: y, z: z }; }
  function vDot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function vLen(a) { return Math.sqrt(vDot(a, a)); }
  function vNorm(a) { var l = vLen(a) || 1; return v3(a.x / l, a.y / l, a.z / l); }
  function reflectDir(dir, normal) {
    var d = vNorm(dir), n = vNorm(normal), k = 2 * vDot(d, n);
    return v3(d.x - k * n.x, d.y - k * n.y, d.z - k * n.z);
  }
  // スネルの法則。normal は入射側を向く法線。全反射なら tir:true
  function refractDir(dir, normal, n1, n2) {
    var d = vNorm(dir), n = vNorm(normal);
    var cosI = -vDot(d, n);
    var eta = n1 / n2;
    var sin2T = eta * eta * (1 - cosI * cosI);
    if (sin2T > 1) return { dir: reflectDir(d, n), tir: true, cosI: cosI };
    var cosT = Math.sqrt(1 - sin2T);
    var k = eta * cosI - cosT;
    return { dir: v3(eta * d.x + k * n.x, eta * d.y + k * n.y, eta * d.z + k * n.z),
             tir: false, cosI: cosI, cosT: cosT,
             angleInDeg: Math.acos(clamp(cosI, -1, 1)) * 180 / Math.PI,
             angleOutDeg: Math.acos(clamp(cosT, -1, 1)) * 180 / Math.PI };
  }
  function criticalAngleDeg(n1, n2) { // n1>n2 のとき
    return n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
  }
  // フレネル反射率 (無偏光・厳密式)。垂直入射ガラスで約4.3%
  function fresnelReflectance(cosI, n1, n2) {
    var sin2T = (n1 / n2) * (n1 / n2) * (1 - cosI * cosI);
    if (sin2T > 1) return 1;
    var cosT = Math.sqrt(1 - sin2T);
    var rs = (n1 * cosI - n2 * cosT) / (n1 * cosI + n2 * cosT);
    var rp = (n1 * cosT - n2 * cosI) / (n1 * cosT + n2 * cosI);
    return 0.5 * (rs * rs + rp * rp);
  }
  // 窓ガラス透過率: 2面のフレネル損失 + 吸収 (Beer-Lambert)
  function windowTransmittance(angleDeg, opts) {
    opts = opts || {};
    var ior = opts.ior != null ? opts.ior : 1.52;
    var panes = opts.panes != null ? opts.panes : 1;
    var absorption = opts.absorption != null ? opts.absorption : 0.02; // 1枚あたり
    var cosI = Math.cos(clamp(angleDeg, 0, 89.9) * Math.PI / 180);
    var r = fresnelReflectance(cosI, 1.0, ior);
    var perPane = (1 - r) * (1 - r) * (1 - absorption);
    return Math.pow(perPane, panes);
  }
  function apparentDepthM(realDepthM, ior) { return realDepthM / ior; } // 水中の物は浅く見える
  function mirrorImage(point, planePoint, planeNormal) {
    var n = vNorm(planeNormal);
    var d = (point.x - planePoint.x) * n.x + (point.y - planePoint.y) * n.y + (point.z - planePoint.z) * n.z;
    return v3(point.x - 2 * d * n.x, point.y - 2 * d * n.y, point.z - 2 * d * n.z);
  }
  // 影のぼけ (半影): 光源の大きさと距離の相似。太陽はほぼ点光源、裸電球は近いほどぼける
  function penumbraWidthM(lightSizeM, distLightToOccluderM, distOccluderToSurfaceM) {
    if (distLightToOccluderM <= 0) return 0;
    return lightSizeM * distOccluderToSurfaceM / distLightToOccluderM;
  }
  // 1回バウンスの間接光: 壁アルベド×形状係数の近似 (既存 bounce light の色決め用)
  function bounceLight(surfaces, directIntensity) {
    var r = 0, g = 0, b = 0, wSum = 0;
    for (var i = 0; i < surfaces.length; i++) {
      var s = surfaces[i], w = s.formFactor != null ? s.formFactor : 0.2;
      r += s.albedo[0] * w; g += s.albedo[1] * w; b += s.albedo[2] * w; wSum += w;
    }
    if (wSum <= 0) return { rgb: [0, 0, 0], intensity: 0 };
    var k = directIntensity / Math.PI; // ランバート近似の目安
    return { rgb: [r / wSum, g / wSum, b / wSum],
             intensity: k * (r + g + b) / (3 * wSum) * wSum };
  }

  /* ---------- 6. 季節と影 (太陽位置・窓の日差し) ----------
   * 赤緯・均時差・時角から太陽高度/方位。窓矩形を太陽方向に床へ投影して
   * 日差しの形・面積・奥行きを出す。冬は低く深く、夏は高く浅く入る。
   */
  function solarPosition(date, latDeg, lonDeg) {
    latDeg = latDeg != null ? latDeg : 35.9;   // 取手付近
    lonDeg = lonDeg != null ? lonDeg : 140.06;
    var start = new Date(date.getFullYear(), 0, 0);
    var doy = Math.floor((date - start) / 86400000);
    var decl = -23.44 * Math.cos(2 * Math.PI * (doy + 10) / 365); // 赤緯[deg]
    // 均時差[分] 近似 (O2の±15分誤差をここで補正)
    var B = 2 * Math.PI * (doy - 81) / 364;
    var eotMin = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var clockMin = date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
    // JST標準子午線135Eとの差 + 均時差 → 真太陽時
    var solarMin = clockMin + 4 * (lonDeg - 135) + eotMin;
    var hourAngle = 15 * (solarMin / 60 - 12); // [deg] 正午0
    var phi = latDeg * Math.PI / 180, delta = decl * Math.PI / 180, H = hourAngle * Math.PI / 180;
    var sinAlt = Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(H);
    var alt = Math.asin(clamp(sinAlt, -1, 1));
    var cosAz = (Math.sin(delta) - Math.sin(alt) * Math.sin(phi)) / (Math.cos(alt) * Math.cos(phi) + 1e-12);
    var az = Math.acos(clamp(cosAz, -1, 1)); // 北=0
    if (hourAngle > 0) az = 2 * Math.PI - az;
    // 日の出入り: cosH0 = -tanφ tanδ
    var cosH0 = clamp(-Math.tan(phi) * Math.tan(delta), -1, 1);
    var dayLengthH = 2 * Math.acos(cosH0) * 180 / Math.PI / 15;
    var solarNoonMin = 720 - 4 * (lonDeg - 135) - eotMin;
    return {
      altitudeDeg: alt * 180 / Math.PI,
      azimuthDeg: az * 180 / Math.PI, // 北=0 東=90 南=180
      declinationDeg: decl, equationOfTimeMin: eotMin,
      dayLengthH: dayLengthH,
      sunriseMin: solarNoonMin - dayLengthH * 30,
      sunsetMin: solarNoonMin + dayLengthH * 30,
      isDay: alt > 0
    };
  }
  function shadowLengthM(heightM, altitudeDeg) {
    if (altitudeDeg <= 0) return Infinity;
    return heightM / Math.tan(altitudeDeg * Math.PI / 180);
  }
  // 窓 (北壁想定を一般化: 中心・幅・高さ・壁の向き) の日差しを床(y=0)へ投影
  // 座標: x東, y上, z南。wallNormal は室内向き。sunDir は太陽へ向かう単位ベクトル
  function sunDirection(date, latDeg, lonDeg) {
    var s = solarPosition(date, latDeg, lonDeg);
    var alt = s.altitudeDeg * Math.PI / 180, az = s.azimuthDeg * Math.PI / 180;
    // 方位 北=0東=90 → x=sin(az)cos(alt), z=-cos(az)cos(alt) (北は-z)
    return { dir: v3(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt)),
             solar: s };
  }
  function windowSunPatch(win, date, opts) {
    opts = opts || {};
    var sd = sunDirection(date, opts.latDeg, opts.lonDeg);
    var sun = sd.dir, solar = sd.solar;
    var empty = { polygon: [], areaM2: 0, depthM: 0, intensity: 0, solar: solar };
    if (solar.altitudeDeg <= 0) return empty;
    var n = vNorm(win.wallNormal); // 室内向き
    var facing = vDot(sun, n);     // 太陽が壁の外側にあるとき負
    if (facing >= -0.01) return empty; // 太陽が壁の裏側 → 日差しなし
    // 窓の4隅 (壁面内: 横方向 u、縦方向 y)
    var u = vNorm(v3(-n.z, 0, n.x));
    var cx = win.center.x, cy = win.center.y, cz = win.center.z;
    var hw = win.widthM / 2, hh = win.heightM / 2;
    var corners = [
      v3(cx - u.x * hw, cy - hh, cz - u.z * hw),
      v3(cx + u.x * hw, cy - hh, cz + u.z * hw),
      v3(cx + u.x * hw, cy + hh, cz + u.z * hw),
      v3(cx - u.x * hw, cy + hh, cz - u.z * hw)
    ];
    // 各隅から太陽と逆向きに光線を伸ばし床 y=floorY との交点
    var floorY = win.floorY != null ? win.floorY : 0;
    var poly = [];
    for (var i = 0; i < 4; i++) {
      var c = corners[i];
      var t = (c.y - floorY) / sun.y; // sun.y>0
      poly.push({ x: c.x - sun.x * t, z: c.z - sun.z * t });
    }
    // 面積 (shoelace)
    var area = 0;
    for (i = 0; i < 4; i++) {
      var p = poly[i], q = poly[(i + 1) % 4];
      area += p.x * q.z - q.x * p.z;
    }
    area = Math.abs(area) / 2;
    // 奥行き: 壁面から最も遠い点の距離
    var depth = 0;
    for (i = 0; i < 4; i++) {
      var dx = poly[i].x - cx, dz = poly[i].z - cz;
      depth = Math.max(depth, dx * n.x + dz * n.z);
    }
    var cloud = opts.cloudCover != null ? opts.cloudCover : 0;
    var angleDeg = Math.acos(clamp(-facing, 0, 1)) * 180 / Math.PI;
    var intensity = Math.sin(solar.altitudeDeg * Math.PI / 180)
      * windowTransmittance(angleDeg, { panes: win.panes || 1 })
      * (1 - 0.9 * cloud);
    return { polygon: poly, areaM2: area, depthM: depth, intensity: intensity, solar: solar };
  }
  function pointInPolygon(pt, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i].x, zi = poly[i].z, xj = poly[j].x, zj = poly[j].z;
      if (((zi > pt.z) !== (zj > pt.z)) &&
          (pt.x < (xj - xi) * (pt.z - zi) / (zj - zi) + xi)) inside = !inside;
    }
    return inside;
  }

  /* ---------- 7. 落下〜衝突の統合シミュレーション ----------
   * 落下→バウンド(反発)→滑り(摩擦熱)→静止。衝突ごとに音パラメータと
   * 破損判定を出し、エネルギーの行き先 (熱/音/破損/残り) を台帳で閉じる。
   */
  function simulateDrop(opts) {
    opts = opts || {};
    var material = opts.material || 'ceramic';
    var floorMaterial = opts.floorMaterial || 'wood';
    var mass = opts.massKg != null ? opts.massKg : 0.35;
    var height = opts.heightM != null ? opts.heightM : 0.75;
    var mat = MATERIALS[material] || MATERIALS.ceramic;
    var floor = MATERIALS[floorMaterial] || MATERIALS.wood;
    var restitution = Math.sqrt(mat.restitution * floor.restitution);
    var item = new Breakable({ material: material, massKg: mass, seed: opts.seed || 7 });
    var friction = new FrictionContact({ materialA: material, materialB: floorMaterial,
                                         ambientC: opts.ambientC != null ? opts.ambientC : 20 });
    var events = [];
    var ledger = { initialJ: dropEnergyJ(mass, height), heatJ: 0, soundJ: 0,
                   fractureJ: 0, residualJ: 0 };
    var h = height, guard = 0;
    while (h > 0.002 && guard++ < 40) {
      var v = Math.sqrt(2 * G * h);
      var eImpact = impactEnergyJ(mass, v);
      var br = item.applyImpact(eImpact);
      var snd = impactSound({ materialA: material, materialB: floorMaterial,
                              massKg: mass, speedMS: v, broke: br.broke,
                              brokenMaterial: br.broke ? material : null });
      // 音響エネルギー変換効率はごく小さい (約1e-4)
      var eSound = eImpact * 1e-4;
      ledger.soundJ += eSound;
      events.push({ type: 'impact', heightM: h, speedMS: v, energyJ: eImpact,
                    sound: snd, broke: br.broke, state: br.state });
      if (br.broke) {
        ledger.fractureJ += Math.min(eImpact, item.thresholdJ);
        ledger.heatJ += Math.max(0, eImpact - item.thresholdJ - eSound);
        h = 0;
        break;
      }
      var eAfter = eImpact * restitution * restitution;
      ledger.heatJ += (eImpact - eAfter - eSound);
      h = eAfter / (mass * G);
    }
    // 横滑りがあれば摩擦熱として処理
    var slideV = opts.slideSpeedMS || 0;
    if (slideV > 0 && item.state !== 'shattered') {
      var mu = friction.mu;
      var slideTime = slideV / (mu * G);
      var steps = 60, dt = slideTime / steps, vNow = slideV;
      for (var i = 0; i < steps; i++) {
        friction.step(dt, mass * G, vNow);
        vNow = Math.max(0, vNow - mu * G * dt);
      }
      ledger.heatJ += friction.heatInJ;
      ledger.initialJ += impactEnergyJ(mass, slideV);
      events.push({ type: 'slide', distanceM: slideV * slideV / (2 * mu * G),
                    heatJ: friction.heatInJ, tempA: friction.tempA, tempB: friction.tempB });
    }
    ledger.residualJ = Math.max(0, ledger.initialJ - ledger.heatJ - ledger.soundJ - ledger.fractureJ);
    return { events: events, item: item, ledger: ledger, friction: friction };
  }

  return {
    MATERIALS: MATERIALS, SAMPLE_VARIANTS: SAMPLE_VARIANTS, APPLIANCES: APPLIANCES,
    impactEnergyJ: impactEnergyJ, impactSound: impactSound, rollingSound: rollingSound,
    playImpactSample: playImpactSample,
    Breakable: Breakable, dropEnergyJ: dropEnergyJ,
    FrictionContact: FrictionContact, effusivity: effusivity,
    Circuit: Circuit, electricityCostYen: electricityCostYen,
    reflectDir: reflectDir, refractDir: refractDir, criticalAngleDeg: criticalAngleDeg,
    fresnelReflectance: fresnelReflectance, windowTransmittance: windowTransmittance,
    apparentDepthM: apparentDepthM, mirrorImage: mirrorImage,
    penumbraWidthM: penumbraWidthM, bounceLight: bounceLight,
    solarPosition: solarPosition, shadowLengthM: shadowLengthM,
    sunDirection: sunDirection, windowSunPatch: windowSunPatch,
    pointInPolygon: pointInPolygon, simulateDrop: simulateDrop
  };
});

/* ===== hv-integration-o1.js (O章統合第1便 v4.32) ===== */
/* Human Voyager O章統合 第1便 配線アダプタ (ステージング、本体未変更)
 * 土台: O3 EnvWorld が window.__hvEnv を駆動 / O2 永続化(チェックサム・
 * catch-up上限6h) / 見える現象: O2布カーテン・O4日だまり+衝突音
 * (サンプルのみ、音は作らない)・O3結露で窓曇り・植物の萎れ。
 * THREE非依存: シーン側オブジェクトは注入 (fake で Node テスト可能)。
 * ブラウザでは window.HVIntegrationO1、Nodeでは module.exports。
 * 統合手順と hv-glb.js への正確な差し込み位置は README-O1-INTEGRATION.md。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HVIntegrationO1 = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ---------- 行動マッピング: __hvLife.activity -> EnvWorld behavior ----------
   * hv-glb.js P3 の activity id (tv/read/eat/kitchen/fridge/window/
   * bookshelf/paint/stretch/wander) を O3 BEHAVIORS へ写す。
   * 未知 id は idle (落とさない)。 */
  var ACTIVITY_MAP = {
    tv: 'tv', read: 'read', bookshelf: 'read', eat: 'eat',
    kitchen: 'cook', fridge: 'cook', paint: 'paint',
    window: 'idle', stretch: 'walk', wander: 'walk',
    bath: 'bath', sleep: 'sleep', waterPlant: 'waterPlant'
  };
  function mapActivity(id) { return ACTIVITY_MAP[id] || 'idle'; }

  /* 剛体の素材 (hv-glb physInit の3点)。衝突音・将来の破損判定用。 */
  var BODY_MATERIALS = { ball: 'rubber', block: 'wood', cup: 'ceramic' };
  var BODY_IDS = ['ball', 'block', 'cup'];

  /* 窓の実寸 (three座標: 北壁 z=-4.15、開口 x0.55..1.85 / y1.0..2.5)。
   * wallNormal は室内向き (+z)。日だまり投影に使う。 */
  var WINDOW = {
    center: { x: 1.2, y: 1.75, z: -4.15 },
    widthM: 1.3, heightM: 1.5,
    wallNormal: { x: 0, y: 0, z: 1 }, panes: 1, floorY: 0
  };

  /* ================= 統合コントローラ =================
   * deps: { O2, O3, O4, storage (localStorage互換, 省略可),
   *         now: () => ms, onEvent: (type, detail) => {} }
   * 使い方 (hv-glb 側):
   *   var INT = HVIntegrationO1.create({O2:window.HVPhysicsO2, ...});
   *   INT.attachEnv(window.__hvEnv);       // ENV定義直後
   *   INT.restore();                        // physInit 内、bodies生成後
   *   INT.step(dt, {activity, bodies, windAt, curtainMeshes, ...});
   *                                        // physStep 末尾
   *   INT.onImpact(bodyIndex, speed, 'wood'); // バウンド地点
   */
  function create(deps) {
    deps = deps || {};
    var O2 = deps.O2, O3 = deps.O3, O4 = deps.O4;
    if (!O2 || !O3 || !O4) throw new Error('HVIntegrationO1: O2/O3/O4 required');
    var now = deps.now || function () { return Date.now(); };
    var onEvent = deps.onEvent || function () {};
    var storage = deps.storage || null;
    var storageKey = deps.storageKey || 'hv-world-o1';

    var world = new O3.EnvWorld(deps.envOpts || {});
    // 容器台帳: ENV.sink/bath の level(0..1) と体積を結ぶ。
    // シンク約18L / 浴槽約180L (水面寸法からの目安)。
    var sinkC = new O2.FluidContainer({ name: 'sink', areaM2: 0.19, capacityL: 18, volumeL: 0.36, tempC: 20 });
    var bathC = new O2.FluidContainer({ name: 'bath', areaM2: 0.78, capacityL: 180, volumeL: 0, tempC: 20 });
    var containers = [sinkC, bathC];

    var ENV = null;              // window.__hvEnv (attachEnv で受ける)
    var acc = { env: 0, save: 0, sun: 1e9, cloth: 0 };
    var lastState = null;        // EnvWorld.step の戻り
    var curtains = [];           // {mesh, sim, rest, uv, base, cols, rows}
    var sampleBuffers = {};      // samplePrefix -> AudioBuffer[]
    var impactCooldown = {};     // bodyId -> 残り秒
    var stats = { envSteps: 0, saves: 0, impacts: 0, impactsPlayed: 0, restores: 0 };

    /* ---- ENV 接続: 以後 temp/humidity は EnvWorld が所有する。
     * hv-glb 側の旧式 temp/humidity 更新行は統合時に削除する
     * (README の差し込み手順参照)。windowOpen/fan は hv-glb が所有し
     * こちらが読む。kettle/pot 温度は表示用に EnvWorld から写す。 */
    function attachEnv(env) {
      ENV = env;
      ENV.fogFactor = 0;
      ENV.plantDroop = 0;
      ENV.soilMoisture = world.plant.soilMoisture;
      ENV.weather = null;
      ENV.sunlightFactor = 1;
      return ENV;
    }

    /* ---- 永続化: O2 serializeWorld + EnvWorld 内部状態の拡張封筒 ----
     * O2形式(env/bodies/containers/spill)はそのまま使い、熱ノード・
     * 植物・水分・天候位相は extra に載せて全体を FNV-1a で封をする。
     * 破損・改竄は checksum で検出して新規開始 (世界を壊さない)。 */
    function snapshot(bodies) {
      var core = {
        env: {
          temp: ENV ? ENV.temp : world.thermal.temp('air'),
          humidity: ENV ? ENV.humidity : world.rh(),
          windowOpen: ENV ? ENV.windowOpen : world.windowOpen,
          fanLevel: ENV && ENV.fan ? ENV.fan.level : world.fanLevel
        },
        bodies: (bodies || []).map(function (b, i) {
          return { id: BODY_IDS[i] || ('body' + i),
                   pos: [b.m.position.x, b.m.position.y, b.m.position.z],
                   vel: [b.v.x, b.v.y, b.v.z] };
        }),
        containers: containers, spillL: 0
      };
      var extra = {
        thermal: {}, airMoistureG: world.airMoistureG,
        plant: { heightM: world.plant.heightM, leafCount: world.plant.leafCount,
                 soilMoisture: world.plant.soilMoisture, health: world.plant.health,
                 leafDroop: world.plant.leafDroop },
        condensateG: world.window.condensateG,
        weather: { frontPhase: world.weather.frontPhase,
                   cloudCover: world.weather.cloudCover,
                   precipMmH: world.weather.precipMmH,
                   windDirDeg: world.weather.windDirDeg },
        behavior: world.behavior, timeSec: world.timeSec
      };
      Object.keys(world.thermal.nodes).forEach(function (id) {
        extra.thermal[id] = world.thermal.nodes[id].t;
      });
      var payload = JSON.stringify({
        o2: O2.serializeWorld(core, now()), extra: extra
      });
      return JSON.stringify({ checksum: O2._checksum(payload), payload: payload });
    }

    function restore(bodies) {
      if (!storage) return { ok: false, reason: 'no-storage' };
      var text;
      try { text = storage.getItem(storageKey); } catch (e) {
        return { ok: false, reason: 'storage-error' };
      }
      if (!text) return { ok: false, reason: 'empty' };
      var outer;
      try { outer = JSON.parse(text); } catch (e) {
        return { ok: false, reason: 'parse-error' };
      }
      if (!outer || typeof outer.payload !== 'string' ||
          O2._checksum(outer.payload) !== outer.checksum)
        return { ok: false, reason: 'checksum-mismatch' };
      var data = JSON.parse(outer.payload);
      var core = O2.deserializeWorld(data.o2);
      if (!core.ok) return core;
      var d = core.data, ex = data.extra || {};
      // 容器を戻す
      (d.containers || []).forEach(function (c) {
        var target = c.name === 'sink' ? sinkC : c.name === 'bath' ? bathC : null;
        if (target) { target.volumeL = clamp(c.volumeL, 0, target.capacityL);
                      target.tempC = c.tempC; target.overflowL = c.overflowL || 0; }
      });
      // EnvWorld 内部状態を戻す
      if (ex.thermal) Object.keys(ex.thermal).forEach(function (id) {
        if (world.thermal.nodes[id]) world.thermal.nodes[id].t = ex.thermal[id];
      });
      if (ex.airMoistureG != null) world.airMoistureG = ex.airMoistureG;
      if (ex.plant) {
        world.plant.heightM = ex.plant.heightM;
        world.plant.leafCount = ex.plant.leafCount;
        world.plant.soilMoisture = ex.plant.soilMoisture;
        world.plant.health = ex.plant.health;
        world.plant.leafDroop = ex.plant.leafDroop;
      }
      if (ex.condensateG != null) world.window.condensateG = ex.condensateG;
      if (ex.weather) {
        world.weather.frontPhase = ex.weather.frontPhase;
        world.weather.cloudCover = ex.weather.cloudCover;
        world.weather.precipMmH = ex.weather.precipMmH;
        world.weather.windDirDeg = ex.weather.windDirDeg;
      }
      if (ex.behavior) world.behavior = ex.behavior;
      if (ex.timeSec != null) world.timeSec = ex.timeSec;
      // 剛体位置を戻す (id で照合、無ければ順序)
      if (bodies && d.bodies) d.bodies.forEach(function (sb) {
        var i = BODY_IDS.indexOf(sb.id);
        var b = bodies[i >= 0 ? i : -1];
        if (b && sb.pos) {
          b.m.position.set(sb.pos[0], sb.pos[1], sb.pos[2]);
          if (sb.vel) b.v.set(sb.vel[0], sb.vel[1], sb.vel[2]);
        }
      });
      if (ENV && d.env) {
        ENV.windowOpen = d.env.windowOpen;
        if (ENV.fan) ENV.fan.level = d.env.fanLevel;
      }
      // 離席 catch-up: 上限6h、蒸発・冷却だけ粗く進める (O2)
      var elapsed = Math.max(0, (now() - (d.savedAt || now())) / 1000);
      var cu = O2.catchUp(
        { env: { temp: world.thermal.temp('air'), humidity: world.rh() },
          containers: containers, paint: null }, elapsed, {});
      // catch-up 分だけ植物・結露も進める (上限は同じ appliedSec)
      if (cu.appliedSec > 0) {
        world.plant.step(cu.appliedSec, { light: 0.2, tempC: world.thermal.temp('air'), rh: world.rh() });
        world.window.step(cu.appliedSec, world.thermal.temp('air'), world.rh(),
                          world.thermal.temp('windowGlass'), 0.1);
      }
      stats.restores++;
      return { ok: true, savedAt: d.savedAt, elapsedSec: elapsed,
               catchUp: cu, migratedFrom: d.migratedFrom || null };
    }

    function save(bodies) {
      if (!storage) return false;
      try { storage.setItem(storageKey, snapshot(bodies)); stats.saves++; return true; }
      catch (e) { return false; }
    }

    /* ---- カーテン布: 既存メッシュ頂点を 9x13 格子へ写像 ----
     * メッシュの頂点配置は不定なので、各頂点の正規化 (u,v) を bbox から
     * 求め、ClothSim 格子の変位を双線形補間で頂点へ配る。
     * 格子はカーテン実寸: 幅 cols*spacing、高さ rows*spacing。
     * 上端固定 (カーテンレール)。自己衝突は隔フレーム相当
     * (2フレーム分の dt を1回で回す。Verlet は dt<=1/30 で安定)。 */
    function attachCurtain(mesh, opts) {
      opts = opts || {};
      var pos = mesh.geometry.attributes.position;
      var base = new Float32Array(pos.array);
      // world bbox (mesh は静的配置前提。回転がある場合は統合側で
      // geometry を焼き込んでから渡すこと)
      var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      var wp = opts.worldPos || [0, 0, 0];
      for (var i = 0; i < pos.count; i++) for (var k = 0; k < 3; k++) {
        var v = base[i * 3 + k] + wp[k];
        if (v < min[k]) min[k] = v;
        if (v > max[k]) max[k] = v;
      }
      var cols = opts.cols || 9, rows = opts.rows || 13;
      var width = Math.max(0.1, max[0] - min[0]);
      var height = Math.max(0.1, max[1] - min[1]);
      var sim = new O2.ClothSim({
        cols: cols, rows: rows,
        spacing: Math.max(width / (cols - 1), height / (rows - 1)),
        origin: [(min[0] + max[0]) / 2, max[1], (min[2] + max[2]) / 2],
        thickness: 0.018, damping: 0.985
      });
      // 格子 rest 位置を実寸へ合わせ直す (spacing 共通化の歪みを消す)
      var rest = new Float64Array(sim.pos);
      var uv = new Float32Array(pos.count * 2);
      for (var j = 0; j < pos.count; j++) {
        uv[j * 2] = clamp((base[j * 3] + wp[0] - min[0]) / width, 0, 1);
        uv[j * 2 + 1] = clamp((max[1] - (base[j * 3 + 1] + wp[1])) / height, 0, 1);
      }
      var entry = { mesh: mesh, sim: sim, rest: rest, base: base, uv: uv,
                    cols: cols, rows: rows, center: [(min[0] + max[0]) / 2,
                    (min[1] + max[1]) / 2, (min[2] + max[2]) / 2] };
      curtains.push(entry);
      return entry;
    }

    function sampleClothDisp(entry, u, v, out) {
      var gx = u * (entry.cols - 1), gy = v * (entry.rows - 1);
      var x0 = Math.min(entry.cols - 2, Math.floor(gx));
      var y0 = Math.min(entry.rows - 2, Math.floor(gy));
      var fx = gx - x0, fy = gy - y0;
      var idx = [y0 * entry.cols + x0, y0 * entry.cols + x0 + 1,
                 (y0 + 1) * entry.cols + x0, (y0 + 1) * entry.cols + x0 + 1];
      var w = [(1 - fx) * (1 - fy), fx * (1 - fy), (1 - fx) * fy, fx * fy];
      out[0] = out[1] = out[2] = 0;
      for (var n = 0; n < 4; n++) for (var k = 0; k < 3; k++)
        out[k] += w[n] * (entry.sim.pos[idx[n] * 3 + k] - entry.rest[idx[n] * 3 + k]);
      return out;
    }

    var _disp = [0, 0, 0];
    function stepCurtains(dt, windAt) {
      acc.cloth += dt;
      if (acc.cloth < 1 / 30) return;         // 30Hz / 自己衝突隔フレーム相当
      var sdt = Math.min(acc.cloth, 1 / 20); acc.cloth = 0;
      curtains.forEach(function (entry) {
        var wind = windAt ? windAt(entry.center[0], entry.center[1], entry.center[2])
                          : [0, 0, 0];
        // 風速 m/s を布への加速度へ (係数は目安。強すぎると暴れる)
        entry.sim.step(sdt, [wind[0] * 2.2, wind[1] * 2.2, wind[2] * 2.2]);
        var pos = entry.mesh.geometry.attributes.position;
        for (var i = 0; i < pos.count; i++) {
          sampleClothDisp(entry, entry.uv[i * 2], entry.uv[i * 2 + 1], _disp);
          pos.array[i * 3] = entry.base[i * 3] + _disp[0];
          pos.array[i * 3 + 1] = entry.base[i * 3 + 1] + _disp[1];
          pos.array[i * 3 + 2] = entry.base[i * 3 + 2] + _disp[2];
        }
        pos.needsUpdate = true;
      });
    }

    /* ---- 日だまり: O4 windowSunPatch -> 床ポリゴン + 窓光方向 ----
     * 戻り値は描画側が使う素データ。THREE メッシュ化は統合側
     * (ShapeGeometry を作り直さず頂点だけ書き換える想定)。 */
    function sunPatch(date, cloudCover) {
      var patch = O4.windowSunPatch(WINDOW, date || new Date(),
                                    { cloudCover: cloudCover || 0 });
      var sd = O4.sunDirection(date || new Date());
      return {
        polygon: patch.polygon, areaM2: patch.areaM2, depthM: patch.depthM,
        intensity: patch.intensity, solar: patch.solar,
        // 床メッシュの不透明度目安 (加算合成前提、上限で白飛び回避)
        opacity: clamp(patch.intensity * 0.38, 0, 0.42),
        visible: patch.polygon.length >= 3 && patch.intensity > 0.01,
        // DirectionalLight: 窓外の太陽位置 -> 室内ターゲット
        lightPos: { x: WINDOW.center.x + sd.dir.x * 6,
                    y: WINDOW.center.y + Math.max(0.15, sd.dir.y) * 6,
                    z: WINDOW.center.z + sd.dir.z * 6 },
        lightTarget: { x: WINDOW.center.x - sd.dir.x * 3, y: 0,
                       z: WINDOW.center.z - sd.dir.z * 3 }
      };
    }

    /* ---- 衝突音: 物理量 -> サンプル選択 -> 空間パラメータ -> 再生 ----
     * 音は作らない。バッファ未登録なら無音 (params だけ返す)。
     * 同一剛体の連打は 90ms クールダウンで間引く。 */
    function registerSamples(map) {
      Object.keys(map || {}).forEach(function (k) { sampleBuffers[k] = map[k]; });
    }
    function onImpact(bodyIndex, speedMS, surfaceMaterial, opts) {
      opts = opts || {};
      var id = BODY_IDS[bodyIndex] || ('body' + bodyIndex);
      if (impactCooldown[id] > 0) return null;
      var mass = opts.massKg != null ? opts.massKg : 0.3;
      var params = O4.impactSound({
        materialA: BODY_MATERIALS[id] || 'wood',
        materialB: surfaceMaterial || 'wood',
        massKg: mass, speedMS: Math.abs(speedMS)
      });
      if (!params.audible) return null;
      impactCooldown[id] = 0.09;
      stats.impacts++;
      var spatial = null;
      if (opts.listener && opts.source)
        spatial = O3.soundPropagation(opts.listener, opts.source,
                                      { tempC: ENV ? ENV.temp : 20,
                                        walls: opts.walls || 0 });
      var bufs = sampleBuffers[params.samplePrefix];
      var played = null;
      if (opts.audioCtx && bufs && bufs.length) {
        var buf = bufs[Math.floor(Math.random() * bufs.length)];
        played = O4.playImpactSample(opts.audioCtx, buf, params, spatial);
        if (played) stats.impactsPlayed++;
      }
      return { params: params, spatial: spatial, played: !!played };
    }

    /* ---- 結露・萎れの描画反映 (素データ -> 注入オブジェクトへ) ---- */
    function applyFog(glassMesh, reflector, fogFactor) {
      var f = clamp(fogFactor || 0, 0, 1);
      if (glassMesh && glassMesh.material) {
        glassMesh.material.transparent = true;
        glassMesh.material.opacity = lerp(0.16, 0.72, f);
        if ('roughness' in glassMesh.material)
          glassMesh.material.roughness = lerp(0.12, 0.85, f);
      }
      // 曇ると反射は消える (reflector は {mesh:{material:{opacity}}})
      if (reflector && reflector.mesh && reflector.mesh.material)
        reflector.mesh.material.opacity = lerp(0.16, 0.02, f);
      return f;
    }
    function applyDroop(plants, droop) {
      var d = clamp(droop || 0, 0, 1);
      (plants || []).forEach(function (o) {
        if (o.userData.__rx == null) o.userData.__rx = o.rotation.x || 0;
        o.rotation.x = o.userData.__rx + d * 0.38;  // 前へ垂れる
      });
      return d;
    }

    /* ================= メインステップ =================
     * ctx: { activity, bodies, windAt(x,y,z)->[x,y,z], date,
     *        glassMesh, reflector, swayPlants, onSunPatch(patch) }
     * EnvWorld は 0.5 秒刻みで回す (熱・湿度は遅い現象)。
     * 保存は 30 秒ごと。日だまりは 60 秒ごと (太陽は遅い)。 */
    function step(dt, ctx) {
      ctx = ctx || {};
      Object.keys(impactCooldown).forEach(function (id) {
        impactCooldown[id] = Math.max(0, impactCooldown[id] - dt);
      });
      stepCurtains(dt, ctx.windAt);

      acc.env += dt;
      if (acc.env >= 0.5) {
        var edt = acc.env; acc.env = 0;
        var behavior = mapActivity(ctx.activity);
        var cooking = behavior === 'cook';
        lastState = world.step(edt, ctx.date || new Date(), {
          behavior: behavior,
          windowOpen: ENV ? ENV.windowOpen : undefined,
          fanLevel: ENV && ENV.fan ? ENV.fan.level : undefined,
          kettleW: cooking ? 1000 : 0,
          heaterW: ctx.heaterW, acW: ctx.acW,
          waterPlantL: ctx.waterPlantL || 0
        });
        stats.envSteps++;
        // 容器台帳と ENV.level の同期 (hv-glb の水位アニメが正)
        if (ENV) {
          sinkC.volumeL = clamp(ENV.sink.level, 0, 1) * sinkC.capacityL;
          bathC.volumeL = clamp(ENV.bath.level, 0, 1) * bathC.capacityL;
          bathC.tempC = ENV.bath.temp;
          // EnvWorld が所有する値を書き戻す
          ENV.temp = lastState.roomTempC;
          ENV.humidity = lastState.rh;
          ENV.fogFactor = lastState.fogFactor;
          ENV.plantDroop = lastState.plant.leafDroop;
          ENV.soilMoisture = lastState.plant.soilMoisture;
          ENV.weather = lastState.weather;
          ENV.sunlightFactor = lastState.weather.sunlightFactor;
          // 屋外風 -> 窓からの流入を windBase へ (方向は北窓から室内 +z)
          var inflow = lastState.weather.windowInflow;
          if (ENV.windBase && ENV.windBase.set)
            ENV.windBase.set(0, 0, 0.04 + inflow * 0.10);
          // やかん/鍋温度は表示・蒸気判定用に写す (加熱判定は行動側)
          ENV.kettle.temp = world.thermal.temp('kettle');
          ENV.pot.temp = world.thermal.temp('pot');
        }
        if (ctx.glassMesh || ctx.reflector)
          applyFog(ctx.glassMesh, ctx.reflector, lastState.fogFactor);
        if (ctx.swayPlants) applyDroop(ctx.swayPlants, lastState.plant.leafDroop);
        // 物理 -> 生活の通知を外へ (行動選択が拾う)
        while (world.events.length) {
          var ev = world.events.shift();
          onEvent(ev.type, ev.detail);
        }
      }

      acc.sun += dt;
      if (acc.sun >= 60) {
        acc.sun = 0;
        var cloud = lastState ? lastState.weather.cloudCover : 0.4;
        var patch = sunPatch(ctx.date || new Date(), cloud);
        if (ctx.onSunPatch) ctx.onSunPatch(patch);
      }

      acc.save += dt;
      if (acc.save >= 30) { acc.save = 0; save(ctx.bodies); }
      return lastState;
    }

    return {
      world: world, containers: containers,
      attachEnv: attachEnv, restore: restore, save: save, snapshot: snapshot,
      attachCurtain: attachCurtain, stepCurtains: stepCurtains,
      sunPatch: sunPatch, registerSamples: registerSamples,
      onImpact: onImpact, applyFog: applyFog, applyDroop: applyDroop,
      step: step, stats: stats,
      get state() { return lastState; }
    };
  }

  return { create: create, mapActivity: mapActivity,
           BODY_MATERIALS: BODY_MATERIALS, BODY_IDS: BODY_IDS, WINDOW: WINDOW };
});
