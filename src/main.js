import * as THREE from 'three';

/* ============================================================
   НОЧНОЙ ЛЕС — база: тело-камера, фонарь, чаща
   ============================================================ */

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
let _s = 20261222;
const rnd = () => ((_s = (_s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const rr = (a, b) => a + (b - a) * rnd();
const TAU = Math.PI * 2;

/* ================= текстуры ================= */

function groundTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#3d4231';
  x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 110; i++) {
    const g = 34 + rnd() * 26;
    x.beginPath();
    x.fillStyle = `rgba(${g * 1.05 | 0},${g | 0},${g * 0.7 | 0},${0.18 + rnd() * 0.22})`;
    x.arc(rnd() * 512, rnd() * 512, 10 + rnd() * 44, 0, 7);
    x.fill();
  }
  for (let i = 0; i < 16000; i++) {
    const g = 52 + rnd() * 48;
    x.fillStyle = `rgba(${g * 1.05 | 0},${g | 0},${g * 0.75 | 0},${0.1 + rnd() * 0.3})`;
    x.fillRect(rnd() * 512, rnd() * 512, 1, 1);
  }
  for (let i = 0; i < 1400; i++) {
    x.save();
    x.translate(rnd() * 512, rnd() * 512);
    x.rotate(rnd() * 6.28);
    const g = 56 + rnd() * 34;
    x.fillStyle = `rgba(${g | 0},${g * 0.78 | 0},${g * 0.42 | 0},${0.18 + rnd() * 0.3})`;
    x.fillRect(0, 0, 1 + rnd() * 3, 1);
    x.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(104, 104);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function groundBump() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#808080';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 11000; i++) {
    const g = 100 + rnd() * 90;
    x.fillStyle = `rgba(${g | 0},${g | 0},${g | 0},${0.22 + rnd() * 0.4})`;
    x.fillRect(rnd() * 256, rnd() * 256, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(104, 104);
  return t;
}

function barkTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#3a352e';
  x.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 260; i++) {
    const px = rnd() * 256;
    const w = 1 + rnd() * 7;
    const g = 26 + rnd() * 56;
    x.strokeStyle = `rgba(${g * 1.04 | 0},${g * 0.98 | 0},${g * 0.87 | 0},${0.3 + rnd() * 0.5})`;
    x.lineWidth = w;
    x.beginPath();
    let py = -20;
    x.moveTo(px, py);
    while (py < 532) {
      py += 18 + rnd() * 34;
      x.lineTo(px + Math.sin(py * 0.05 + i) * 6 + rr(-4, 4), py);
    }
    x.stroke();
  }
  for (let i = 0; i < 26; i++) {
    x.save();
    x.translate(rnd() * 256, rnd() * 512);
    x.rotate(rr(-0.4, 0.4));
    x.fillStyle = `rgba(${(8 + rnd() * 14) | 0},${(8 + rnd() * 12) | 0},${(7 + rnd() * 10) | 0},.55)`;
    x.beginPath();
    x.ellipse(0, 0, 2 + rnd() * 5, 6 + rnd() * 16, 0, 0, 7);
    x.fill();
    x.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function barkBump() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#7a7a7a';
  x.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 420; i++) {
    const px = rnd() * 128;
    const g = 40 + rnd() * 170;
    x.strokeStyle = `rgba(${g | 0},${g | 0},${g | 0},${0.3 + rnd() * 0.5})`;
    x.lineWidth = 1 + rnd() * 4;
    x.beginPath();
    x.moveTo(px, -10);
    let py = -10;
    while (py < 266) { py += 20 + rnd() * 30; x.lineTo(px + rr(-5, 5), py); }
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* пучок травы: тонкие травинки с прозрачным фоном */
function grassTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 192;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 192, 192);
  for (let i = 0; i < 190; i++) {
    const bx = 12 + rnd() * 168;
    const h = 70 + rnd() * 118;
    const g = 84 + rnd() * 108;
    const bend = rr(-26, 26);
    x.strokeStyle = `rgba(${(g * 0.8) | 0},${(g * 0.86) | 0},${(g * 0.68) | 0},${0.72 + rnd() * 0.28})`;
    x.lineWidth = 0.9 + rnd() * 1.3;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(bx, 192);
    x.quadraticCurveTo(bx + bend * 0.4, 192 - h * 0.55, bx + bend, 192 - h);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* крона: мелкие листья на прозрачном фоне */
function leafTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  for (let cl = 0; cl < 16; cl++) {
    const cx = 18 + rnd() * 92, cy = 18 + rnd() * 92;
    const cnt = 8 + Math.floor(rnd() * 10);
    for (let i = 0; i < cnt; i++) {
      const a = rnd() * TAU, d = rnd() * 22;
      const px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d;
      const g = 72 + rnd() * 96;
      x.save();
      x.translate(px, py);
      x.rotate(rnd() * TAU);
      x.fillStyle = `rgba(${(g * 0.82) | 0},${(g * 0.88) | 0},${(g * 0.7) | 0},${0.8 + rnd() * 0.2})`;
      x.beginPath();
      x.ellipse(0, 0, 2.4 + rnd() * 3.2, 1.4 + rnd() * 2, 0, 0, 7);
      x.fill();
      x.restore();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ================= утилиты геометрии ================= */

function mergeGeos(geos) {
  let vCount = 0, iCount = 0;
  geos.forEach(g => {
    vCount += g.attributes.position.count;
    iCount += g.index ? g.index.count : g.attributes.position.count;
  });
  const pos = new Float32Array(vCount * 3);
  const nor = new Float32Array(vCount * 3);
  const uv = new Float32Array(vCount * 2);
  const idx = new Uint32Array(iCount);
  let vo = 0, io = 0;
  geos.forEach(g => {
    const cnt = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, vo * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, vo * 2);
    if (g.index) {
      const a = g.index.array;
      for (let k = 0; k < a.length; k++) idx[io++] = a[k] + vo;
    } else {
      for (let k = 0; k < cnt; k++) idx[io++] = k + vo;
    }
    vo += cnt;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

const UP = new THREE.Vector3(0, 1, 0);

function tube(a, b, r1, r2, mat, seg) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r2, r1, len, seg || 10, 1, false);
  g.translate(0, len / 2, 0);
  const m = new THREE.Mesh(g, mat);
  m.position.copy(a);
  m.quaternion.setFromUnitVectors(UP, dir.normalize());
  return m;
}

/* ================= ствол ================= */

function buildTrunkGeo() {
  const RSEG = 12, HSEG = 9;
  const pos = [], uv = [], idx = [];
  const ph = rnd() * TAU;
  const bend = rr(0.05, 0.18);
  const lean = rr(-0.08, 0.08);
  const rings = [];
  for (let j = 0; j <= HSEG; j++) {
    const y = j / HSEG;
    const flare = 1 + 1.15 * Math.pow(1 - y, 7);
    const taper = 1 - 0.52 * Math.pow(y, 0.85);
    rings.push({
      y,
      r: 0.55 * taper * flare,
      bx: Math.sin(y * 2.6 + ph) * bend + y * y * lean,
      bz: Math.cos(y * 2.1 + ph) * bend * 0.75,
    });
  }
  for (let j = 0; j <= HSEG; j++) {
    const rg = rings[j];
    for (let i = 0; i <= RSEG; i++) {
      const a = (i / RSEG) * TAU;
      const wob = 1 + 0.07 * Math.sin(a * 3 + ph * 2) + 0.05 * Math.sin(a * 5 + ph);
      pos.push(rg.bx + Math.cos(a) * rg.r * wob, rg.y, rg.bz + Math.sin(a) * rg.r * wob);
      uv.push(i / RSEG, rg.y * 3.4);
    }
  }
  for (let j = 0; j < HSEG; j++) {
    for (let i = 0; i < RSEG; i++) {
      const a = j * (RSEG + 1) + i;
      const b = a + RSEG + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();

  // ветки
  const parts = [g];
  const nb = 3 + Math.floor(rnd() * 3);
  for (let k = 0; k < nb; k++) {
    const hy = rr(0.5, 0.9);
    const rg = rings[Math.min(HSEG, Math.round(hy * HSEG))];
    const ang = rnd() * TAU;
    const len = rr(0.9, 2.1) * (1.15 - hy * 0.4);
    const dir = new THREE.Vector3(Math.cos(ang), rr(0.55, 1.15), Math.sin(ang)).normalize();
    const start = new THREE.Vector3(
      rg.bx + Math.cos(ang) * rg.r * 0.8,
      hy,
      rg.bz + Math.sin(ang) * rg.r * 0.8
    );
    const bg = new THREE.CylinderGeometry(0.012, 0.032, len, 6, 1, true);
    bg.translate(0, len / 2, 0);
    const qq = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    const mm = new THREE.Matrix4().compose(start, qq, new THREE.Vector3(1, 1, 1));
    bg.applyMatrix4(mm);
    bg.computeVertexNormals();
    parts.push(bg);
  }
  const merged = mergeGeos(parts);
  merged.computeVertexNormals();
  return merged;
}

/* ================= крона ================= */

function buildCanopyGeo(seg) {
  const parts = [];
  const n = 6;
  const S = seg || 9;
  for (let i = 0; i < n; i++) {
    const g = new THREE.SphereGeometry(1, S, Math.max(3, Math.round(S * 2 / 3)));
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      const d = 1 + 0.26 * Math.sin(x * 3.1 + i * 1.7) + 0.2 * Math.cos(y * 4.3 + i * 2.4) + 0.17 * Math.sin(z * 3.9 + i);
      p.setXYZ(k, x * d, y * d * 0.8, z * d);
    }
    g.computeVertexNormals();
    g.scale(rr(0.55, 0.95), rr(0.5, 0.8), rr(0.55, 0.95));
    g.translate(rr(-0.9, 0.9), rr(-0.45, 0.7), rr(-0.9, 0.9));
    g.computeVertexNormals();
    parts.push(g);
  }
  const merged = mergeGeos(parts);
  merged.computeVertexNormals();
  return merged;
}

function quadGeo(w, h) {
  const g = new THREE.PlaneGeometry(w, h, 1, 1);
  g.translate(0, h / 2, 0);
  return g;
}

function cardGeo() {
  const a = quadGeo(1, 1); a.translate(0, -0.5, 0);
  const b = quadGeo(1, 1); b.rotateY(Math.PI / 2); b.translate(0, -0.5, 0);
  const list = [];
  [a, b].forEach(g => {
    const f = g.clone();
    const idx = f.index.array;
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 2]; idx[i + 2] = t; }
    f.index.needsUpdate = true;
    list.push(g, f);
  });
  const m = mergeGeos(list);
  flattenNormals(m);
  return m;
}

/* ================= рендерер ================= */

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });

/* ================= качество графики =================
   cap — потолок pixel ratio (разрешение рендера, HUD не страдает),
   grass/leaf — доля травы и листвы при генерации,
   shadow — проход теней фонаря, canopy — тени крон деревьев. */
const Q_PRESETS = {
  min:  { cap: 0.55, shadow: false, size: 256,  canopy: false, far: 30, fog: 0.075, grain: 0,     grass: 0.16, leaf: 0.3,  dust: 0.2, simple: true },
  low:  { cap: 0.9,  shadow: false, size: 512,  canopy: false, far: 42, fog: 0.054, grain: 0.13,  grass: 0.45, leaf: 0.5,  dust: 0.5, simple: false },
  mid:  { cap: 1.15, shadow: true,  size: 512,  canopy: true,  far: 50, fog: 0.050, grain: 0.09,  grass: 0.7,  leaf: 0.75, dust: 0.8,  simple: false },
  high: { cap: 1.6,  shadow: true,  size: 1024, canopy: true,  far: 58, fog: 0.047, grain: 0.055, grass: 1,    leaf: 1,    dust: 1,    simple: false },
};
const Q_NAME = { auto: 'авто', min: 'минимум', low: 'низкое', mid: 'среднее', high: 'высокое' };
function qRead(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function qWrite(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function detectTier() {
  let gpu = '';
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '').toLowerCase();
  } catch (e) {}
  const weak = /mali-[4t]\d|mali-g[1-5]\d|adreno \(tm\) [1-5]\d|powervr|videocore|swiftshader|llvmpipe|software|basic render/.test(gpu);
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && Math.min(innerWidth, innerHeight) < 820);
  if (weak || cores <= 4 || mem <= 2) return 'low';
  if (mobile || cores <= 6 || mem <= 4) return 'mid';
  return 'high';
}
let qPref = qRead('nf_q', 'auto');
let qTier = Q_PRESETS[qPref] ? qPref : detectTier();
if (!Q_PRESETS[qPref]) qPref = 'auto';
const Q = Object.assign({}, Q_PRESETS[qTier]);
let qScale = 1, qDirty = true, qFrames = 0, qSince = 0, qStreak = 0, qFps = 60, qMark = performance.now();
let qBad = 0;
const Q_ORDER = ['high', 'mid', 'low', 'min'];
/* потолок не только по dpr, но и по числу пикселей:
   на планшете 2560x1600 ratio 1.6 даёт 10 млн пикселей — это убивает слабый GPU */
function qRatio(W, H) {
  const dpr = window.devicePixelRatio || 1;
  let r = Math.min(dpr, Q.cap) * qScale;
  const w = W || renderer.domElement.clientWidth || innerWidth;
  const h = H || renderer.domElement.clientHeight || innerHeight;
  const maxPx = qTier === 'min' ? 360000 : qTier === 'low' ? 900000 : qTier === 'mid' ? 1600000 : 3200000;
  if (w > 0 && h > 0 && w * h * r * r > maxPx) r = Math.sqrt(maxPx / (w * h));
  return Math.max(0.4, r);
}
let qReady = false;
let bootDone = false;
const qBase = { grass: Q.grass, leaf: Q.leaf, dust: Q.dust };
function qApplyRatio() {
  renderer.setPixelRatio(qRatio());
  if (qReady) resize(); else qDirty = true;
}
qApplyRatio();
renderer.shadowMap.enabled = Q.shadow;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030405);
scene.fog = new THREE.FogExp2(0x05080a, 0.047);

const cam = new THREE.PerspectiveCamera(78, 1, 0.05, 58);
const rig = new THREE.Object3D();
rig.add(cam);
scene.add(rig);

const EYE = 1.66;
rig.position.set(0, EYE, 6);

/* ================= свет: всё монохромное ================= */

const hemi = new THREE.HemisphereLight(0x3d474f, 0x0d0f10, 0.7);
scene.add(hemi);

const moon = new THREE.DirectionalLight(0x9fa9b2, 0.18);
moon.position.set(-24, 40, -14);
scene.add(moon);

const ambient = new THREE.AmbientLight(0x1b2226, 1.0);
scene.add(ambient);

/* ================= земля ================= */

const groundMat = new THREE.MeshStandardMaterial({
  map: groundTexture(),
  bumpMap: groundBump(),
  bumpScale: 0.3,
  color: 0xc8d2b0,
  roughness: 1,
  metalness: 0,
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(380, 380, 1, 1), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

/* ================= деревья ================= */

const WORLD_R = 100;      // докуда можно дойти
const FOREST_R = 112;     // где растут деревья: за границей, чтобы не видеть край
const R = FOREST_R;
const trees = [];
const grid = new Map();
const CELL = 5;
const key = (cx, cz) => cx + ',' + cz;

/* стоянки декора: четыре расклада, один выбирается на игру.
   лес не растёт ни на одном из них, поэтому декор можно переносить на ходу */
const LAYOUTS = [
  { fire: { x: -5.6, z: -1.4 }, claw: { x: 27, z: -34 }, fall: { x: -41, z: -27, ang: 0.72 }, hang: { x: 74, z: 41 } },
  { fire: { x: 9.5, z: 1.5 }, claw: { x: -31, z: -18 }, fall: { x: 26, z: -40, ang: 2.20 }, hang: { x: -68, z: 44 } },
  { fire: { x: 2.5, z: -3.5 }, claw: { x: 38, z: 22 }, fall: { x: -24, z: 34, ang: -0.90 }, hang: { x: 33, z: -78 } },
  { fire: { x: -9.5, z: 15 }, claw: { x: 16, z: 38 }, fall: { x: -46, z: -6, ang: 1.90 }, hang: { x: -52, z: -58 } },
];
let layoutIdx = (Math.random() * LAYOUTS.length) | 0;
const PROP_SITES = {
  hang: { x: LAYOUTS[layoutIdx].hang.x, z: LAYOUTS[layoutIdx].hang.z },
  fall: { x: LAYOUTS[layoutIdx].fall.x, z: LAYOUTS[layoutIdx].fall.z },
  fire: { x: LAYOUTS[layoutIdx].fire.x, z: LAYOUTS[layoutIdx].fire.z },
  claw: { x: LAYOUTS[layoutIdx].claw.x, z: LAYOUTS[layoutIdx].claw.z },
  car: { x: 0, z: 10 },
};
const PROP_CLEAR = { hang: 7.2, fall: 7.5, fire: 4.8, claw: 3.8, car: 6.4 };
const FALL = { ang: LAYOUTS[layoutIdx].fall.ang, len: 11.5 };
const FALL_BASE = { x: 0, z: 0 };
function fallBase() {
  FALL_BASE.x = PROP_SITES.fall.x - Math.cos(FALL.ang) * FALL.len * 0.5;
  FALL_BASE.z = PROP_SITES.fall.z - Math.sin(FALL.ang) * FALL.len * 0.5;
}
fallBase();
const PROP_G = { hang: null, fall: null, fire: null, claw: null };
const PROP_RK = { hang: null, fall: [], fallRoot: null, fire: null, claw: null };
function inPropClear(x, z, pad) {
  for (let li = 0; li < LAYOUTS.length; li++) {
    const L = LAYOUTS[li];
    for (const k in PROP_CLEAR) {
      const q2 = L[k];
      if (!q2) continue;
      const r = PROP_CLEAR[k] + (pad || 0);
      const dx = x - q2.x, dz = z - q2.z;
      if (dx * dx + dz * dz < r * r) return true;
    }
  }
  return false;
}
function segDist2(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / l2, 0, 1);
  const qx = ax + dx * t, qz = az + dz * t;
  return (px - qx) * (px - qx) + (pz - qz) * (pz - qz);
}
function propBlockAt(x, z, fireS, ang, bx, bz) {
  if ((x - fireS.x) * (x - fireS.x) + (z - fireS.z) * (z - fireS.z) < 1.5 * 1.5) return true;
  const ex = bx + Math.cos(ang) * FALL.len, ez = bz + Math.sin(ang) * FALL.len;
  if (segDist2(x, z, bx, bz, ex, ez) < 0.85 * 0.85) return true;
  if ((x - bx) * (x - bx) + (z - bz) * (z - bz) < 1.7 * 1.7) return true;
  return false;
}
function propBlocked(x, z) {
  const c0 = PROP_SITES.car;
  if (Math.abs(x - c0.x) < 1.28 && Math.abs(z - c0.z) < 2.38) return true;
  return propBlockAt(x, z, PROP_SITES.fire, FALL.ang, FALL_BASE.x, FALL_BASE.z);
}
function propBlockedAny(x, z) {
  const c0 = PROP_SITES.car;
  if (Math.abs(x - c0.x) < 1.28 && Math.abs(z - c0.z) < 2.38) return true;
  for (let i = 0; i < LAYOUTS.length; i++) {
    const L = LAYOUTS[i];
    const bx = L.fall.x - Math.cos(L.fall.ang) * FALL.len * 0.5;
    const bz = L.fall.z - Math.sin(L.fall.ang) * FALL.len * 0.5;
    if (propBlockAt(x, z, L.fire, L.fall.ang, bx, bz)) return true;
  }
  return false;
}

for (let gx = -R; gx <= R; gx += 4.4) {
  for (let gz = -R; gz <= R; gz += 4.4) {
    const x = gx + rr(-1.8, 1.8);
    const z = gz + rr(-1.8, 1.8);
    const d = Math.hypot(x, z - 6);
    if (d > R) continue;
    if (d < 4.2) continue;
    if (inPropClear(x, z, 0)) continue;
    if (rnd() > 0.72) continue;
    trees.push({ x, z, h: rr(7, 15.5), rad: rr(0.075, 0.215) });
    const k = key(Math.round(x / CELL), Math.round(z / CELL));
    if (!grid.has(k)) grid.set(k, []);
    grid.get(k).push(trees[trees.length - 1]);
  }
}

const bark = barkTexture();
const barkB = barkBump();
const trunkMat = new THREE.MeshStandardMaterial({
  map: bark, bumpMap: barkB, bumpScale: 0.07,
  color: 0x8b867c, roughness: 0.95, metalness: 0,
});
const canopyTex = leafTexture();
canopyTex.wrapS = canopyTex.wrapT = THREE.RepeatWrapping;
canopyTex.repeat.set(3.2, 2.4);
const canopyMat = new THREE.MeshStandardMaterial({
  map: canopyTex, alphaTest: 0.52, side: THREE.DoubleSide,
  color: 0xa8b492, roughness: 1, metalness: 0, emissive: 0x060805, emissiveIntensity: 1,
});
const leafMat = new THREE.MeshStandardMaterial({
  emissive: 0x090c07, emissiveIntensity: 1,
  map: leafTexture(), alphaTest: 0.42, side: THREE.FrontSide,
  color: 0x93a184, roughness: 1, metalness: 0, depthWrite: true,
});

const m4 = new THREE.Matrix4();
const q = new THREE.Quaternion();
const eul = new THREE.Euler();
const v3 = new THREE.Vector3();
const sc = new THREE.Vector3();

/* ============ чанки: вне угла обзора и дальше тумана не рисуется ============ */

const _cc = new THREE.Color();

function makeChunked(geo, mat, items, opt) {
  const cell = (opt && opt.cell) || 24;
  const buckets = new Map();
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const k = Math.floor((it.x + 400) / cell) + ':' + Math.floor((it.z + 400) / cell);
    let a = buckets.get(k);
    if (!a) buckets.set(k, (a = []));
    a.push(it);
  }
  const out = [];
  buckets.forEach(arr => {
    const mesh = new THREE.InstancedMesh(geo, mat, arr.length);
    mesh.name = (opt && opt.name) || 'chunk';
    mesh.castShadow = !!(opt && opt.cast);
    mesh.receiveShadow = !!(opt && opt.recv);
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      eul.set(it.rx || 0, it.ry || 0, it.rz || 0);
      q.setFromEuler(eul);
      v3.set(it.x, it.y || 0, it.z);
      sc.set(it.sx, it.sy, it.sz);
      m4.compose(v3, q, sc);
      mesh.setMatrixAt(i, m4);
      if (it.c !== undefined) mesh.setColorAt(i, _cc.setScalar(it.c));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    scene.add(mesh);
    out.push(mesh);
  });
  return out;
}

const VAR2 = 2;
const trunkGeos = [buildTrunkGeo(), buildTrunkGeo()];
const canopyGeos = [buildCanopyGeo(), buildCanopyGeo()];
const canopyGeosLo = [buildCanopyGeo(5), buildCanopyGeo(5)];
const cardG = cardGeo();
const LC = Math.max(14, Math.round(34 * Q.leaf));

/* дерево целиком живёт в чанке: ствол, крона и листовые карточки */
const TREE_CELL = 20;
const treeChunks = new Map();
trees.forEach((t, i) => {
  t.vi = i % VAR2;
  const k = Math.floor((t.x + 400) / TREE_CELL) + ':' + Math.floor((t.z + 400) / TREE_CELL);
  let a = treeChunks.get(k);
  if (!a) treeChunks.set(k, (a = [[], []]));
  a[t.vi].push(t);
});

let treeChunkCount = 0;

treeChunks.forEach(pair => {
  pair.forEach((arr, vi) => {
    if (!arr.length) return;
    const tm = new THREE.InstancedMesh(trunkGeos[vi], trunkMat, arr.length);
    tm.name = 'trunk'; tm.castShadow = true; tm.receiveShadow = true;
    const cm = new THREE.InstancedMesh(canopyGeos[vi], canopyMat, arr.length * 6);
    cm.name = 'canopy'; cm.castShadow = true;
    cm.userData.vi = vi;
    const cards = new THREE.InstancedMesh(cardG, leafMat, arr.length * LC);
    cards.name = 'leafcard';

    let ci = 0, ki = 0;
    arr.forEach((t, i) => {
      const rad = t.rad * 2.1;
      eul.set(rr(-0.05, 0.05), rnd() * TAU, rr(-0.05, 0.05));
      q.setFromEuler(eul);
      v3.set(t.x, 0, t.z);
      sc.set(rad, t.h, rad);
      m4.compose(v3, q, sc);
      tm.setMatrixAt(i, m4);

      for (let k = 0; k < 6; k++) {
        const cy = t.h * (0.70 + k * 0.07) + rr(-0.5, 0.5);
        const cr = rr(0.62, 1.2) * (1 - k * 0.09);
        eul.set(rr(0, 1), rnd() * TAU, rr(0, 1));
        q.setFromEuler(eul);
        v3.set(t.x + rr(-1.1, 1.1), cy, t.z + rr(-1.1, 1.1));
        sc.set(cr, cr * rr(0.55, 0.8), cr);
        m4.compose(v3, q, sc);
        cm.setMatrixAt(ci++, m4);
      }

      for (let k = 0; k < LC; k++) {
        const ang = rnd() * TAU, r2 = rr(0.55, 2.2);
        eul.set(rr(-0.5, 0.5), rnd() * TAU, rr(-0.5, 0.5));
        q.setFromEuler(eul);
        v3.set(t.x + Math.cos(ang) * r2, t.h * rr(0.68, 1.0), t.z + Math.sin(ang) * r2);
        const ss = rr(0.7, 1.5);
        sc.set(ss, ss * rr(0.8, 1.1), ss);
        m4.compose(v3, q, sc);
        cards.setMatrixAt(ki++, m4);
      }
    });

    [tm, cm, cards].forEach(m => {
      m.instanceMatrix.needsUpdate = true;
      m.computeBoundingSphere();
      scene.add(m);
    });
    treeChunkCount++;
  });
});

/* ================= камни ================= */

const rockGeo = new THREE.DodecahedronGeometry(0.42, 1);
const rockMat = new THREE.MeshStandardMaterial({ color: 0x24282a, roughness: 0.92, flatShading: true });
const ROCK_N = 280;
const rockCols = [];
{
  const items = [];
  for (let i = 0; i < ROCK_N; i++) {
    const a = rnd() * TAU, rad = Math.sqrt(rnd()) * (WORLD_R - 6);
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad + 4;
    if (inPropClear(x, z, -1.6)) continue;
    const s = rr(0.5, 1.8);
    items.push({ x, y: s * 0.16, z, rx: rr(0, 3), ry: rr(0, 3), rz: rr(0, 3), sx: s, sy: s * rr(0.5, 0.9), sz: s });
    if (s > 1.1) rockCols.push({ x, z, r: s * 0.42 });
  }
  makeChunked(rockGeo, rockMat, items, { name: 'rock', cell: 26, cast: true, recv: true });
}

/* ================= декор леса: четыре находки ================= */

const propWoodMat = new THREE.MeshStandardMaterial({
  map: bark, bumpMap: barkB, bumpScale: 0.08,
  color: 0x8d887d, roughness: 0.96, metalness: 0,
});
const propDarkMat = new THREE.MeshStandardMaterial({
  map: bark, bumpMap: barkB, bumpScale: 0.09,
  color: 0x3a372f, roughness: 1, metalness: 0,
});
const propCharMat = new THREE.MeshStandardMaterial({ color: 0x0b0c0c, roughness: 1, metalness: 0 });
const propAshMat = new THREE.MeshStandardMaterial({ color: 0x4e514b, roughness: 1, metalness: 0 });
const propCutMat = new THREE.MeshStandardMaterial({ color: 0x9e9379, roughness: 1, metalness: 0 });
const ropeMat = new THREE.MeshStandardMaterial({ color: 0x6f6857, roughness: 1, metalness: 0 });
const clothMat = new THREE.MeshStandardMaterial({ color: 0x2c322c, roughness: 1, metalness: 0 });
const skinMat = new THREE.MeshStandardMaterial({ color: 0x6d685c, roughness: 0.96, metalness: 0 });
const gougeMat = new THREE.MeshStandardMaterial({ color: 0x4b4536, roughness: 1, metalness: 0, side: THREE.DoubleSide });
const gougeDarkMat = new THREE.MeshStandardMaterial({ color: 0x0f0e0c, roughness: 1, metalness: 0, side: THREE.DoubleSide });
const emberMat = new THREE.MeshStandardMaterial({ color: 0x1d0f07, emissive: 0xb05a20, emissiveIntensity: 0.8, roughness: 1, metalness: 0 });

function trunkR(y, h, r0) {
  const k = clamp(y / h, 0, 1);
  return r0 * (1 - 0.52 * Math.pow(k, 0.85)) * (1 + 1.15 * Math.pow(1 - k, 7));
}
function trunkBendAt(y, h, amp, ph) {
  const k = clamp(y / h, 0, 1);
  return { x: Math.sin(k * 2.6 + ph) * amp, z: Math.cos(k * 2.1 + ph) * amp * 0.75 };
}
function simpleTrunk(h, r0, amp, ph, noWob) {
  const RSEG = 12, HSEG = 10;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= HSEG; j++) {
    const y = (j / HSEG) * h;
    const r = trunkR(y, h, r0);
    const b = trunkBendAt(y, h, amp, ph);
    for (let i = 0; i <= RSEG; i++) {
      const a = (i / RSEG) * TAU;
      const wob = noWob ? 1 : (1 + 0.06 * Math.sin(a * 3 + ph * 2) + 0.04 * Math.sin(a * 5 + ph));
      pos.push(b.x + Math.cos(a) * r * wob, y, b.z + Math.sin(a) * r * wob);
      uv.push(i / RSEG, y * 0.34);
    }
  }
  for (let j = 0; j < HSEG; j++) for (let i = 0; i < RSEG; i++) {
    const a = j * (RSEG + 1) + i, b = a + RSEG + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  gg.setIndex(idx);
  gg.computeVertexNormals();
  return gg;
}
function tubeGeo(a, b, r1, r2, seg) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const gg = new THREE.CylinderGeometry(r2, r1, len, seg || 8, 1, false);
  gg.translate(0, len / 2, 0);
  const mm = new THREE.Matrix4().compose(
    a.clone(),
    new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()),
    new THREE.Vector3(1, 1, 1)
  );
  gg.applyMatrix4(mm);
  return gg;
}
function xformGeo(gg, x, y, z, rx, ry, rz) {
  const mm = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)),
    new THREE.Vector3(1, 1, 1)
  );
  gg.applyMatrix4(mm);
  return gg;
}

/* --- 1. висельник на периметре --- */
let hangSway = null;
{
  const s = PROP_SITES.hang;
  const g = new THREE.Group();
  g.position.set(s.x, 0, s.z);
  const h = 13.2, r0 = 0.3, amp = 0.07, ph = 2.1;

  const wood = [simpleTrunk(h, r0, amp, ph)];
  for (let k = 0; k < 5; k++) {
    const by = rr(6.4, 11.6);
    const b = trunkBendAt(by, h, amp, ph);
    const ang = rnd() * TAU;
    const len = rr(1.3, 2.5);
    wood.push(tubeGeo(
      new THREE.Vector3(b.x + Math.cos(ang) * 0.12, by, b.z + Math.sin(ang) * 0.12),
      new THREE.Vector3(b.x + Math.cos(ang) * len, by + rr(0.5, 1.3), b.z + Math.sin(ang) * len),
      0.075, 0.022, 7));
  }
  const vs = new THREE.Vector2(-s.x, 6 - s.z).normalize();
  const ux = vs.x, uz = vs.y;
  const lb = trunkBendAt(4.9, h, amp, ph);
  const p0 = new THREE.Vector3(lb.x, 4.88, lb.z);
  const p1 = new THREE.Vector3(ux * 1.55, 5.14, uz * 1.55);
  const p2 = new THREE.Vector3(ux * 3.1, 5.0, uz * 3.1);
  wood.push(tubeGeo(p0, p1, 0.125, 0.09, 8), tubeGeo(p1, p2, 0.09, 0.05, 8));
  const trunk = new THREE.Mesh(mergeGeos(wood), propWoodMat);
  trunk.castShadow = true; trunk.receiveShadow = true;
  g.add(trunk);

  const body = new THREE.Group();
  body.position.set(ux * 2.72, 5.04, uz * 2.72);
  g.add(body);
  hangSway = body;

  const cloth = [], skin = [], rope = [], dark = [], metal = [];

  /* верёвка: висит от сука, с узлом и петлёй */
  const rc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.08, 0.0),
    new THREE.Vector3(0.012, -0.36, 0.008),
    new THREE.Vector3(-0.008, -0.82, -0.006),
    new THREE.Vector3(0.0, -1.21, 0.0),
  ]);
  rope.push(new THREE.TubeGeometry(rc, 20, 0.021, 8, false));
  /* петля охватывает шею под подбородком */
  rope.push(xformGeo(new THREE.TorusGeometry(0.099, 0.023, 8, 24), 0, -1.297, 0.008, Math.PI / 2, 0, 0));
  rope.push(xformGeo(new THREE.TorusGeometry(0.043, 0.017, 7, 12), 0.070, -1.222, 0.020, 0.5, 0.4, 0.8));
  rope.push(xformGeo(new THREE.CylinderGeometry(0.014, 0.012, 0.14, 6), 0.082, -1.163, 0.032, 0.32, 0, 0.4));

  /* голова — отдельная группа, чтобы она свисала набок */
  const hskin = [], hdark = [];
  const hg = new THREE.SphereGeometry(0.105, 22, 16);
  hg.scale(0.92, 1.16, 0.98);
  hskin.push(xformGeo(hg, 0, -1.176, 0.014, 0.30, 0, 0.10));
  const jaw = new THREE.SphereGeometry(0.072, 16, 12);
  jaw.scale(0.95, 0.72, 0.9);
  hskin.push(xformGeo(jaw, -0.004, -1.259, 0.036, 0.16, 0, 0.06));
  hskin.push(xformGeo(new THREE.ConeGeometry(0.021, 0.06, 10), 0, -1.192, 0.098, 1.62, 0, 0));
  hskin.push(xformGeo(new THREE.BoxGeometry(0.115, 0.017, 0.03), 0, -1.201, 0.082, 0.24, 0, 0.04));
  for (const sx of [-1, 1]) {
    hskin.push(xformGeo(new THREE.SphereGeometry(0.026, 10, 8), sx * 0.096, -1.168, 0.01, 0, 0, 0));
    hdark.push(xformGeo(new THREE.SphereGeometry(0.021, 10, 8), sx * 0.037, -1.174, 0.088, 0, 0, 0));
    hskin.push(xformGeo(new THREE.SphereGeometry(0.022, 10, 8), sx * 0.055, -1.248, 0.07, 0, 0, 0));
  }
  hdark.push(xformGeo(new THREE.BoxGeometry(0.052, 0.012, 0.02), 0, -1.284, 0.072, 0.1, 0, 0));
  /* шея + кадык */
  skin.push(xformGeo(new THREE.CylinderGeometry(0.052, 0.062, 0.15, 12), 0, -1.33, 0.008, 0.06, 0, 0.02));
  /* волосы */
  for (let k = 0; k < 9; k++) {
    const a = -1.1 + k * 0.26;
    hdark.push(xformGeo(new THREE.SphereGeometry(0.036, 8, 6),
      Math.sin(a) * 0.088, -1.116 + Math.cos(a * 1.4) * 0.04, 0.012 + Math.cos(a) * 0.06, 0.4, 0, 0));
  }

  /* торс */
  cloth.push(xformGeo(new THREE.CylinderGeometry(0.168, 0.196, 0.60, 16), 0.008, -1.60, 0, 0.03, 0, 0.04));
  cloth.push(xformGeo(new THREE.SphereGeometry(0.175, 16, 12), 0.008, -1.90, 0, 0, 0, 0));
  for (const sx of [-1, 1]) {
    cloth.push(xformGeo(new THREE.SphereGeometry(0.092, 14, 10), sx * 0.175, -1.385, 0, 0, 0, 0));
  }
  /* воротник и пуговицы */
  for (const sx of [-1, 1]) {
    cloth.push(xformGeo(new THREE.BoxGeometry(0.085, 0.055, 0.012), sx * 0.05, -1.345, 0.088, 0.1, 0, sx * 0.35));
  }
  for (let k = 0; k < 3; k++) metal.push(xformGeo(new THREE.SphereGeometry(0.011, 8, 6), 0.01, -1.44 - k * 0.16, 0.16, 0, 0, 0));
  /* ремень */
  dark.push(xformGeo(new THREE.CylinderGeometry(0.205, 0.205, 0.055, 18), 0.008, -1.93, 0, 0, 0, 0.02));
  metal.push(xformGeo(new THREE.BoxGeometry(0.055, 0.055, 0.02), 0.008, -1.93, 0.19, 0, 0, 0));

  /* руки */
  for (const sx of [-1, 1]) {
    const sh = new THREE.Vector3(sx * 0.19, -1.40, 0);
    const el = new THREE.Vector3(sx * 0.245, -1.79, 0.02);
    const wr = new THREE.Vector3(sx * 0.275, -2.14, 0.05);
    cloth.push(tubeGeo(sh, el, 0.058, 0.045, 12));
    skin.push(xformGeo(new THREE.SphereGeometry(0.045, 12, 9), sx * 0.245, -1.795, 0.021, 0, 0, 0));
    skin.push(tubeGeo(el, wr, 0.042, 0.031, 12));
    const hd = new THREE.SphereGeometry(0.036, 12, 9);
    hd.scale(0.85, 1.25, 0.72);
    skin.push(xformGeo(hd, sx * 0.277, -2.175, 0.052, 0.12, 0, 0));
    for (let f = 0; f < 4; f++) {
      skin.push(xformGeo(new THREE.CylinderGeometry(0.0075, 0.006, 0.075 - f * 0.008, 6),
        sx * (0.262 + f * 0.011), -2.232, 0.058 - f * 0.004, 0.2, 0, sx * 0.12));
    }
    skin.push(xformGeo(new THREE.CylinderGeometry(0.008, 0.006, 0.055, 6), sx * 0.245, -2.20, 0.078, 0.6, 0, sx * 0.5));
  }

  /* ноги */
  for (const sx of [-1, 1]) {
    const hip = new THREE.Vector3(sx * 0.085, -1.98, 0);
    const kn = new THREE.Vector3(sx * 0.098, -2.40, 0.012);
    const an = new THREE.Vector3(sx * 0.108, -2.78, 0.024);
    cloth.push(tubeGeo(hip, kn, 0.088, 0.062, 12));
    cloth.push(xformGeo(new THREE.SphereGeometry(0.062, 12, 9), sx * 0.098, -2.40, 0.012, 0, 0, 0));
    cloth.push(tubeGeo(kn, an, 0.06, 0.048, 12));
    cloth.push(xformGeo(new THREE.CylinderGeometry(0.072, 0.068, 0.16, 12), sx * 0.108, -2.74, 0.026, 0, 0, 0));
    const boot = new THREE.BoxGeometry(0.098, 0.075, 0.215);
    dark.push(xformGeo(boot, sx * 0.108, -2.845, 0.085, 0.06, 0, 0));
    dark.push(xformGeo(new THREE.BoxGeometry(0.104, 0.022, 0.225), sx * 0.108, -2.888, 0.086, 0, 0, 0));
    dark.push(xformGeo(new THREE.SphereGeometry(0.05, 12, 9), sx * 0.108, -2.80, -0.02, 0, 0, 0));
  }

  const darkClothMat = new THREE.MeshStandardMaterial({ color: 0x1b1e1c, roughness: 1, metalness: 0 });
  [[cloth, clothMat], [skin, skinMat], [rope, ropeMat], [dark, darkClothMat], [metal, carTrimMat]].forEach(pair => {
    const m = new THREE.Mesh(mergeGeos(pair[0]), pair[1]);
    m.castShadow = true; m.receiveShadow = true;
    body.add(m);
  });

  /* голова: своя группа на шее, свисает вперёд и набок */
  const headG = new THREE.Group();
  headG.position.set(0.004, -1.285, 0.010);
  headG.rotation.set(0.40, 0.05, 0.16);
  body.add(headG);
  const hgeo = mergeGeos(hskin);
  hgeo.translate(-0.004, 1.285, -0.010);
  const hmesh = new THREE.Mesh(hgeo, skinMat);
  hmesh.castShadow = true; hmesh.receiveShadow = true;
  headG.add(hmesh);
  const hdgeo = mergeGeos(hdark);
  hdgeo.translate(-0.004, 1.285, -0.010);
  const hdmesh = new THREE.Mesh(hdgeo, darkClothMat);
  hdmesh.castShadow = true; hdmesh.receiveShadow = true;
  headG.add(hdmesh);

  scene.add(g);
  PROP_G.hang = g;
  PROP_RK.hang = { x: s.x, z: s.z, r: 0.72 };
  rockCols.push(PROP_RK.hang);
}

/* --- 2. упавшее дерево: яма, вывернутые корни, листва --- */
const pitMat = new THREE.MeshStandardMaterial({ color: 0x06070a, roughness: 1, metalness: 0 });
const soilMat = new THREE.MeshStandardMaterial({ color: 0x2a2d24, roughness: 1, metalness: 0 });
{
  const len = FALL.len, ang = FALL.ang;
  const dx = Math.cos(ang), dz = Math.sin(ang);
  const g = new THREE.Group();
  g.position.set(FALL_BASE.x, 0, FALL_BASE.z);
  g.rotation.y = -ang;

  const trunkRAt = (t) => 0.42 * (1 - 0.5 * t) + 0.018 * Math.sin(t * 9.2);
  const trunkYAt = (t) => trunkRAt(t) + 0.03 + 0.34 * Math.pow(1 - t, 2.4);

  /* --- выкорчеванная яма --- */
  const pit = new THREE.Mesh(new THREE.CircleGeometry(1.45, 30), pitMat);
  pit.rotation.x = -Math.PI / 2;
  pit.position.set(-0.55, 0.014, 0);
  pit.receiveShadow = true;
  g.add(pit);
  /* неровный вал вывернутой земли */
  const rimGeo = new THREE.RingGeometry(1.44, 2.55, 34, 3);
  const rp = rimGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const x = rp.getX(i), y = rp.getY(i);
    const r = Math.hypot(x, y) || 1;
    const k = (r - 1.44) / 1.11;
    const wob = 0.9 + 0.22 * Math.sin(Math.atan2(y, x) * 5.1) + 0.12 * Math.sin(Math.atan2(y, x) * 11.3);
    rp.setX(i, x / r * r * wob);
    rp.setY(i, y / r * r * wob);
    rp.setZ(i, Math.sin(k * Math.PI) * 0.22 + Math.sin(Math.atan2(y, x) * 7.7) * 0.05);
  }
  rimGeo.computeVertexNormals();
  const rim = new THREE.Mesh(rimGeo, soilMat);
  rim.rotation.x = -Math.PI / 2;
  rim.position.set(-0.55, 0.01, 0);
  rim.receiveShadow = true;
  g.add(rim);
  /* комья земли */
  const clods = [];
  for (let i = 0; i < 22; i++) {
    const a = rnd() * TAU, rad = rr(1.3, 2.5);
    const cg = new THREE.DodecahedronGeometry(rr(0.06, 0.19), 0);
    clods.push(xformGeo(cg, -0.55 + Math.cos(a) * rad, rr(0.02, 0.12), Math.sin(a) * rad, rnd() * 3, rnd() * 3, rnd() * 3));
  }
  const clodMesh = new THREE.Mesh(mergeGeos(clods), propDarkMat);
  clodMesh.castShadow = true; clodMesh.receiveShadow = true;
  g.add(clodMesh);

  /* --- ствол --- */
  const LSEG = 18, RSEG = 14;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= LSEG; j++) {
    const t = j / LSEG;
    const x = t * len, cy = trunkYAt(t), r = trunkRAt(t);
    for (let i = 0; i <= RSEG; i++) {
      const a = (i / RSEG) * TAU;
      const wob = 1 + 0.055 * Math.sin(a * 3 + t * 4.5) + 0.04 * Math.sin(a * 5 + t * 8.1);
      pos.push(x, cy + Math.sin(a) * r * wob, Math.cos(a) * r * wob);
      uv.push(i / RSEG, t * 4.1);
    }
  }
  for (let j = 0; j < LSEG; j++) for (let i = 0; i < RSEG; i++) {
    const a = j * (RSEG + 1) + i, b = a + RSEG + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const tg = new THREE.BufferGeometry();
  tg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  tg.setIndex(idx);
  tg.computeVertexNormals();

  const wood = [tg], dark = [];
  /* корневая тарелка */
  const dg = new THREE.CylinderGeometry(1.18, 0.86, 0.36, 16, 2);
  dg.rotateZ(Math.PI / 2 + 0.13);
  dg.translate(-0.1, trunkYAt(0) - 0.02, 0);
  dark.push(dg);
  /* торчащие корни */
  const nR = 16;
  for (let i = 0; i < nR; i++) {
    const a = (i / nR) * TAU + rr(-0.14, 0.14);
    const rim = rr(0.9, 1.3);
    const y0 = trunkYAt(0) - 0.02;
    const out = rr(0.4, 1.5) * (Math.sin(a) > 0.2 ? 0.55 : 1);
    const a0 = new THREE.Vector3(-0.22, y0 + Math.sin(a) * rim, Math.cos(a) * rim);
    const mid = new THREE.Vector3(
      -0.22 - rr(0.2, 0.6), y0 + Math.sin(a) * (rim + out * 0.55) + rr(-0.1, 0.3), Math.cos(a) * (rim + out * 0.55)
    );
    const a1 = new THREE.Vector3(
      -0.22 - rr(0.5, 1.4), y0 + Math.sin(a) * (rim + out * 0.9) + rr(-0.22, 0.16), Math.cos(a) * (rim + out) * rr(0.85, 1.15)
    );
    dark.push(tubeGeo(a0, mid, rr(0.12, 0.24), rr(0.07, 0.13), 8));
    if (i % 2 === 0) dark.push(tubeGeo(mid, a1, rr(0.06, 0.1), 0.014, 7));
  }
  /* сломанные ветки по стволу */
  for (let k = 0; k < 5; k++) {
    const t = rr(0.24, 0.88);
    const cy = trunkYAt(t), r = trunkRAt(t);
    const a = rr(-1.4, 1.4);
    dark.push(tubeGeo(
      new THREE.Vector3(t * len, cy + Math.sin(a) * r * 0.4, Math.cos(a) * r * 0.4),
      new THREE.Vector3(t * len + rr(-0.5, 0.9), cy + rr(0.35, 1.15), Math.cos(a) * (r + rr(0.5, 1.1))),
      rr(0.05, 0.08), 0.02, 7));
  }
  /* выломанная макушка: щепа, а не срез */
  for (let i = 0; i < 11; i++) {
    const a = rnd() * TAU, off = rr(0, 0.32);
    const base = new THREE.Vector3(len - 0.04 + rr(-0.08, 0.12), trunkYAt(1) + Math.sin(a) * off, Math.cos(a) * off);
    const tip = new THREE.Vector3(
      base.x + rr(0.16, 0.85), base.y + Math.sin(a) * rr(0.02, 0.22) + rr(-0.12, 0.14), Math.cos(a) * rr(0.03, 0.26));
    wood.push(tubeGeo(base, tip, rr(0.028, 0.075), 0.004, 5));
  }
  const tm = new THREE.Mesh(mergeGeos(wood), propWoodMat);
  tm.castShadow = true; tm.receiveShadow = true;
  g.add(tm);
  const dm = new THREE.Mesh(mergeGeos(dark), propDarkMat);
  dm.castShadow = true; dm.receiveShadow = true;
  g.add(dm);

  /* --- листва на макушке --- */
  const cards = [];
  for (let i = 0; i < 54; i++) {
    const t = i < 42 ? rr(0.4, 1.0) : rr(0.62, 1.0);
    const cy = trunkYAt(t), r = trunkRAt(t);
    const a = rr(-1.6, 1.6);
    const w = rr(0.34, 0.78), hh = w * rr(0.72, 1.05);
    const px = t * len + rr(-0.35, 0.75);
    const py = cy + r * 0.7 + rr(-0.12, 0.62) + Math.sin(a) * 0.24;
    const pz = Math.cos(a) * (r + rr(0.15, 0.95));
    cards.push(xformGeo(new THREE.PlaneGeometry(w, hh), px, py, pz, rr(-1.3, 1.3), rnd() * TAU, rr(-1.3, 1.3)));
  }
  const lm = new THREE.Mesh(mergeGeos(cards), leafMat);
  lm.castShadow = true;
  g.add(lm);

  scene.add(g);
  PROP_G.fall = g;

  for (let t = 0.03; t <= 1.001; t += 0.07) {
    const rc = {
      x: FALL_BASE.x + dx * t * len,
      z: FALL_BASE.z + dz * t * len,
      r: trunkRAt(t) + 0.14,
      ft: t,
    };
    rockCols.push(rc);
    PROP_RK.fall.push(rc);
  }
  PROP_RK.fallRoot = { x: FALL_BASE.x - dx * 0.1, z: FALL_BASE.z - dz * 0.1, r: 1.15 };
  rockCols.push(PROP_RK.fallRoot);
}

/* --- 3. костёр --- */
{
  const s = PROP_SITES.fire;
  const g = new THREE.Group();
  g.position.set(s.x, 0, s.z);

  const ash = new THREE.Mesh(new THREE.CircleGeometry(0.54, 18), propAshMat);
  ash.rotation.x = -Math.PI / 2;
  ash.position.y = 0.02;
  ash.receiveShadow = true;
  g.add(ash);

  const stoneGeo = new THREE.DodecahedronGeometry(0.17, 0);
  const NS = 12;
  const stones = new THREE.InstancedMesh(stoneGeo, rockMat, NS);
  for (let i = 0; i < NS; i++) {
    const a = (i / NS) * TAU + rr(-0.12, 0.12);
    const rad = 0.65 + rr(-0.05, 0.09);
    const ss = rr(0.75, 1.35);
    eul.set(rr(-0.35, 0.35), rnd() * TAU, rr(-0.35, 0.35));
    q.setFromEuler(eul);
    v3.set(Math.cos(a) * rad, rr(0.025, 0.07), Math.sin(a) * rad);
    sc.set(ss * rr(0.9, 1.35), ss * rr(0.6, 0.95), ss * rr(0.9, 1.35));
    m4.compose(v3, q, sc);
    stones.setMatrixAt(i, m4);
  }
  stones.instanceMatrix.needsUpdate = true;
  stones.castShadow = true; stones.receiveShadow = true;
  stones.computeBoundingSphere();
  g.add(stones);

  const charLogs = [], darkLogs = [];
  for (let i = 0; i < 5; i++) {
    const lg = new THREE.CylinderGeometry(0.055, 0.075, 1.0, 7);
    lg.rotateZ(Math.PI / 2);
    const a = (i / 5) * TAU + 0.4;
    xformGeo(lg, Math.cos(a) * 0.13, 0.075 + i * 0.014, Math.sin(a) * 0.13, 0, -a + rr(-0.25, 0.25), rr(-0.16, 0.16));
    (i < 3 ? charLogs : darkLogs).push(lg);
  }
  const cm = new THREE.Mesh(mergeGeos(charLogs), propCharMat);
  cm.castShadow = true;
  g.add(cm);
  const dlm = new THREE.Mesh(mergeGeos(darkLogs), propDarkMat);
  dlm.castShadow = true;
  g.add(dlm);

  const emberGeo = new THREE.OctahedronGeometry(0.05, 0);
  const NE = 11;
  const emb = new THREE.InstancedMesh(emberGeo, emberMat, NE);
  for (let i = 0; i < NE; i++) {
    const a = rnd() * TAU;
    const inner = i < 5;
    const r = inner ? rr(0.04, 0.16) : rr(0.3, 0.47);
    const ss = rr(0.65, 1.25);
    eul.set(rnd() * 3, rnd() * 3, rnd() * 3);
    q.setFromEuler(eul);
    v3.set(Math.cos(a) * r, inner ? rr(0.085, 0.12) : rr(0.02, 0.05), Math.sin(a) * r);
    sc.set(ss, ss * 0.75, ss);
    m4.compose(v3, q, sc);
    emb.setMatrixAt(i, m4);
  }
  emb.instanceMatrix.needsUpdate = true;
  emb.computeBoundingSphere();
  g.add(emb);

  scene.add(g);
  PROP_G.fire = g;
  PROP_RK.fire = { x: s.x, z: s.z, r: 0.78 };
  rockCols.push(PROP_RK.fire);
}

/* --- 4. задиры на стволе --- */
{
  const s = PROP_SITES.claw;
  const g = new THREE.Group();
  g.position.set(s.x, 0, s.z);

  const h = 11.4, r0 = 0.26;
  const wood = [simpleTrunk(h, r0, 0, 1.7, true)];
  for (let k = 0; k < 4; k++) {
    const by = rr(5.2, 10.2);
    const ang = rnd() * TAU;
    const len = rr(1.2, 2.2);
    const r = trunkR(by, h, r0);
    wood.push(tubeGeo(
      new THREE.Vector3(Math.cos(ang) * r * 0.6, by, Math.sin(ang) * r * 0.6),
      new THREE.Vector3(Math.cos(ang) * len, by + rr(0.5, 1.2), Math.sin(ang) * len),
      0.055, 0.018, 6));
  }
  const trunk = new THREE.Mesh(mergeGeos(wood), propWoodMat);
  trunk.castShadow = true; trunk.receiveShadow = true;
  g.add(trunk);

  const vs = new THREE.Vector2(-s.x, 6 - s.z).normalize();
  const faceA = Math.atan2(vs.y, vs.x);

  const stripGeo = (a0, hw, y0, y1, slant, rOff) => {
    const NV = 10, NU = 4;
    const pos = [], nor = [], uv = [], idx = [];
    for (let j = 0; j <= NV; j++) {
      const v = j / NV;
      const y = y0 + (y1 - y0) * v;
      const shape = Math.pow(Math.sin(Math.PI * clamp(v, 0.0001, 0.9999)), 0.42);
      const ac = a0 + slant * (v - 0.5);
      const r = trunkR(y, h, r0) + rOff;
      for (let i = 0; i <= NU; i++) {
        const u = i / NU;
        const an = ac + (u - 0.5) * 2 * hw * shape;
        pos.push(Math.cos(an) * r, y, Math.sin(an) * r);
        nor.push(Math.cos(an), 0, Math.sin(an));
        uv.push(u, v);
      }
    }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
      const a = j * (NU + 1) + i, b = a + NU + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    gg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    gg.setIndex(idx);
    return gg;
  };

  const light = [], dark = [];
  const NC = 4;
  for (let i = 0; i < NC; i++) {
    const a0 = faceA + (i - (NC - 1) / 2) * 0.2 + rr(-0.015, 0.015);
    const y0 = 1.12 + i * 0.07 + rr(-0.05, 0.05);
    const y1 = 2.5 + rr(-0.12, 0.26) + (i === 1 ? 0.3 : 0);
    const slant = -rr(0.62, 0.88);
    dark.push(stripGeo(a0, 0.092, y0 - 0.04, y1 + 0.06, slant, 0.009));
    light.push(stripGeo(a0, 0.068, y0, y1, slant, 0.021));
  }
  g.add(new THREE.Mesh(mergeGeos(dark), gougeDarkMat));
  g.add(new THREE.Mesh(mergeGeos(light), gougeMat));

  scene.add(g);
  PROP_G.claw = g;
  PROP_RK.claw = { x: s.x, z: s.z, r: 0.62 };
  rockCols.push(PROP_RK.claw);
}


/* ================= квест: четыре находки и машина ================= */

const carMat = new THREE.MeshStandardMaterial({ color: 0x3d4347, roughness: 0.62, metalness: 0.35 });
const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x0d1215, roughness: 0.22, metalness: 0.5 });
const carTireMat = new THREE.MeshStandardMaterial({ color: 0x101112, roughness: 0.96, metalness: 0 });
const carTrimMat = new THREE.MeshStandardMaterial({ color: 0x79828a, roughness: 0.5, metalness: 0.55 });
const carLampMat = new THREE.MeshStandardMaterial({ color: 0x2a2d2e, roughness: 0.35, metalness: 0.25, emissive: 0x232a2d, emissiveIntensity: 0.5 });

const CAR = { x: 0, z: 10, r: 5.2 };
const car = new THREE.Group();
car.position.set(CAR.x, 0, CAR.z);

function carPart(geo, mat, x, y, z, rx, ry, rz) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (rx) m.rotation.x = rx;
  if (ry) m.rotation.y = ry;
  if (rz) m.rotation.z = rz;
  m.castShadow = true;
  m.receiveShadow = true;
  car.add(m);
  return m;
}

/* --- кузов: боковой профиль, выдавленный по ширине --- */
const bodyShape = new THREE.Shape();
bodyShape.moveTo(-2.28, 0.34);
bodyShape.lineTo(-2.30, 1.02);
bodyShape.quadraticCurveTo(-2.30, 1.12, -2.16, 1.12);
bodyShape.lineTo(-0.56, 1.10);
bodyShape.lineTo(-0.46, 1.34);
bodyShape.lineTo(-0.30, 1.92);
bodyShape.quadraticCurveTo(-0.22, 2.04, -0.04, 2.04);
bodyShape.lineTo(0.90, 2.01);
bodyShape.quadraticCurveTo(1.02, 2.00, 1.10, 1.88);
bodyShape.lineTo(1.40, 1.34);
bodyShape.quadraticCurveTo(1.50, 1.24, 1.66, 1.22);
bodyShape.lineTo(2.10, 1.19);
bodyShape.quadraticCurveTo(2.34, 1.14, 2.34, 0.86);
bodyShape.lineTo(2.30, 0.34);
bodyShape.lineTo(-2.28, 0.34);

function profiled(shape, depth, mat, extra) {
  const gg = new THREE.ExtrudeGeometry(shape, {
    depth: depth, bevelEnabled: true, bevelThickness: 0.035,
    bevelSize: 0.035, bevelSegments: 2, curveSegments: 9,
  });
  gg.translate(0, 0, -depth / 2);
  gg.rotateY(-Math.PI / 2);
  if (extra) extra(gg);
  const m = new THREE.Mesh(gg, mat);
  m.castShadow = true; m.receiveShadow = true;
  car.add(m);
  return m;
}
profiled(bodyShape, 1.78, carMat);

/* стёкла: узкая полоса кабины чуть шире кузова */
const glassShape = new THREE.Shape();
glassShape.moveTo(-0.26, 1.32);
glassShape.lineTo(-0.26, 1.40);
glassShape.lineTo(-0.14, 1.86);
glassShape.lineTo(0.84, 1.84);
glassShape.lineTo(1.02, 1.62);
glassShape.lineTo(1.28, 1.34);
glassShape.lineTo(1.28, 1.30);
glassShape.closePath();
profiled(glassShape, 1.86, carGlassMat);

/* стойки кабины поверх полосы */
for (const sx of [-1, 1]) {
  carPart(new THREE.BoxGeometry(0.05, 0.56, 0.07), carMat, sx * 0.945, 1.58, -0.26, 0, 0, 0);
  carPart(new THREE.BoxGeometry(0.05, 0.56, 0.07), carMat, sx * 0.945, 1.58, 0.46, 0, 0, 0);
  carPart(new THREE.BoxGeometry(0.05, 0.56, 0.08), carMat, sx * 0.945, 1.60, 1.10, 0, 0, -0.34);
}
/* лобовое и заднее */
carPart(new THREE.BoxGeometry(1.70, 0.62, 0.05), carGlassMat, 0, 1.60, 1.20, -0.62, 0, 0);
carPart(new THREE.BoxGeometry(1.62, 0.50, 0.05), carGlassMat, 0, 1.62, -0.34, 0.16, 0, 0);

/* кузов: борта и пол */
carPart(new THREE.BoxGeometry(0.09, 0.26, 1.62), carMat, 0.885, 1.24, -1.36);
carPart(new THREE.BoxGeometry(0.09, 0.26, 1.62), carMat, -0.885, 1.24, -1.36);
carPart(new THREE.BoxGeometry(1.86, 0.26, 0.09), carMat, 0, 1.24, -2.20);
carPart(new THREE.BoxGeometry(1.86, 0.30, 0.09), carMat, 0, 1.26, -0.54);
carPart(new THREE.BoxGeometry(1.70, 0.04, 1.58), carTireMat, 0, 1.13, -1.36);

/* фонари, решётка, бамперы, номер */
carPart(new THREE.BoxGeometry(1.00, 0.26, 0.06), carTrimMat, 0, 1.00, 2.33);
for (let k = 0; k < 3; k++) carPart(new THREE.BoxGeometry(0.98, 0.028, 0.03), carTireMat, 0, 0.92 + k * 0.07, 2.36);
carPart(new THREE.BoxGeometry(0.36, 0.19, 0.07), carLampMat, 0.64, 1.02, 2.31);
carPart(new THREE.BoxGeometry(0.36, 0.19, 0.07), carLampMat, -0.64, 1.02, 2.31);
carPart(new THREE.BoxGeometry(0.30, 0.17, 0.06), carLampMat, 0.70, 1.06, -2.29);
carPart(new THREE.BoxGeometry(0.30, 0.17, 0.06), carLampMat, -0.70, 1.06, -2.29);
carPart(new THREE.BoxGeometry(1.96, 0.17, 0.16), carTrimMat, 0, 0.64, 2.26);
carPart(new THREE.BoxGeometry(1.96, 0.17, 0.16), carTrimMat, 0, 0.64, -2.28);
carPart(new THREE.BoxGeometry(0.44, 0.13, 0.03), carTrimMat, 0, 0.86, 2.38);
carPart(new THREE.BoxGeometry(0.16, 0.05, 2.06), carTrimMat, 0.99, 0.44, -0.1);
carPart(new THREE.BoxGeometry(0.16, 0.05, 2.06), carTrimMat, -0.99, 0.44, -0.1);
carPart(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 10), carTireMat, -0.62, 0.4, -2.34, Math.PI / 2, 0, 0);

/* зеркала, ручки, молдинг */
for (const sx of [-1, 1]) {
  carPart(new THREE.CylinderGeometry(0.022, 0.022, 0.16, 7), carTrimMat, sx * 0.98, 1.52, 1.04, 0, 0, Math.PI / 2);
  carPart(new THREE.BoxGeometry(0.07, 0.14, 0.19), carTrimMat, sx * 1.08, 1.55, 1.02);
  carPart(new THREE.BoxGeometry(0.05, 0.035, 0.17), carTrimMat, sx * 0.95, 1.24, 0.30);
  carPart(new THREE.BoxGeometry(0.04, 0.03, 1.9), carTrimMat, sx * 0.945, 0.98, -0.2);
}

/* колёса с дисками и арками */
for (const sx of [-1, 1]) for (const sz of [-1.33, 1.33]) {
  carPart(new THREE.CylinderGeometry(0.44, 0.44, 0.30, 22), carTireMat, sx * 0.90, 0.44, sz, 0, 0, Math.PI / 2);
  carPart(new THREE.CylinderGeometry(0.26, 0.26, 0.32, 18), carTrimMat, sx * 0.90, 0.44, sz, 0, 0, Math.PI / 2);
  carPart(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 10), carTireMat, sx * 0.90, 0.44, sz, 0, 0, Math.PI / 2);
  for (let k = 0; k < 5; k++) {
    carPart(new THREE.BoxGeometry(0.045, 0.17, 0.05), carTireMat,
      sx * 0.95, 0.44 + Math.sin(k * 1.256) * 0.15, sz + Math.cos(k * 1.256) * 0.15, k * 1.256, 0, 0);
  }
  carPart(new THREE.TorusGeometry(0.55, 0.052, 6, 16, Math.PI), carTrimMat, sx * 0.90, 0.46, sz, 0, Math.PI / 2, 0);
}
/* --- детали кузова --- */
const carDarkMat = new THREE.MeshStandardMaterial({ color: 0x24282b, roughness: 0.92, metalness: 0.1 });
const carPlateMat = new THREE.MeshStandardMaterial({ color: 0xa9ada8, roughness: 0.8, metalness: 0.15 });

/* дверные швы и ручки */
for (const sx of [-1, 1]) {
  carPart(new THREE.BoxGeometry(0.012, 0.62, 0.02), carDarkMat, sx * 0.893, 1.44, 0.28);
  carPart(new THREE.BoxGeometry(0.012, 0.62, 0.02), carDarkMat, sx * 0.893, 1.44, -1.02);
  carPart(new THREE.BoxGeometry(0.012, 0.30, 0.02), carDarkMat, sx * 0.893, 0.86, 0.98);
  carPart(new THREE.BoxGeometry(0.03, 0.045, 0.20), carTrimMat, sx * 0.90, 1.29, 0.10);
  carPart(new THREE.BoxGeometry(0.03, 0.045, 0.20), carTrimMat, sx * 0.90, 1.29, -1.22);
  /* уплотнитель окна и водосток */
  carPart(new THREE.BoxGeometry(0.02, 0.03, 1.52), carDarkMat, sx * 0.885, 1.86, 0.42);
  carPart(new THREE.BoxGeometry(0.02, 0.03, 1.70), carDarkMat, sx * 0.885, 1.34, 0.38);
  /* молдинг и порог */
  carPart(new THREE.BoxGeometry(0.025, 0.06, 2.30), carTrimMat, sx * 0.90, 0.70, -0.32);
  carPart(new THREE.BoxGeometry(0.10, 0.07, 1.30), carDarkMat, sx * 0.86, 0.36, 0.10);
  /* брызговик */
  carPart(new THREE.BoxGeometry(0.22, 0.24, 0.04), carDarkMat, sx * 0.80, 0.34, 1.72);
  carPart(new THREE.BoxGeometry(0.22, 0.24, 0.04), carDarkMat, sx * 0.80, 0.34, -1.70);
  /* повторитель на крыле */
  carPart(new THREE.BoxGeometry(0.05, 0.05, 0.13), carTrimMat, sx * 0.905, 1.16, 1.34);
}
/* капот: рёбра и петли */
for (const sx of [-1, 1]) carPart(new THREE.BoxGeometry(0.045, 0.012, 1.10), carDarkMat, sx * 0.42, 1.31, 1.65);
carPart(new THREE.BoxGeometry(1.62, 0.02, 0.03), carDarkMat, 0, 1.30, 2.06);
/* дворники */
carPart(new THREE.BoxGeometry(0.58, 0.018, 0.02), carDarkMat, 0.34, 1.30, 1.02, -0.62, 0, 0);
carPart(new THREE.BoxGeometry(0.52, 0.018, 0.02), carDarkMat, -0.32, 1.29, 1.00, -0.62, 0, 0);
/* решётка радиатора: рамка и прутья */
carPart(new THREE.BoxGeometry(1.14, 0.30, 0.05), carDarkMat, 0, 1.06, 2.30);
for (let k = 0; k < 7; k++) carPart(new THREE.BoxGeometry(0.035, 0.26, 0.06), carTrimMat, -0.46 + k * 0.153, 1.06, 2.32);
/* бампер: клыки и площадка под номер */
for (const sx of [-1, 1]) carPart(new THREE.BoxGeometry(0.16, 0.22, 0.10), carDarkMat, sx * 0.90, 0.66, 2.32);
carPart(new THREE.BoxGeometry(0.56, 0.16, 0.03), carPlateMat, 0, 0.80, 2.36);
carPart(new THREE.BoxGeometry(0.56, 0.16, 0.03), carPlateMat, 0, 0.80, -2.36);
/* фары: корпус, стекло, отражатель */
for (const sx of [-1, 1]) {
  carPart(new THREE.BoxGeometry(0.40, 0.24, 0.05), carDarkMat, sx * 0.63, 1.10, 2.30);
  carPart(new THREE.BoxGeometry(0.34, 0.18, 0.03), carLampMat, sx * 0.63, 1.10, 2.33);
  carPart(new THREE.CylinderGeometry(0.075, 0.06, 0.03, 12), carLampMat, sx * 0.63, 1.10, 2.35, Math.PI / 2, 0, 0);
}
/* задние фонари: два сектора */
for (const sx of [-1, 1]) {
  carPart(new THREE.BoxGeometry(0.34, 0.34, 0.05), carDarkMat, sx * 0.66, 1.10, -2.34);
  carPart(new THREE.BoxGeometry(0.14, 0.28, 0.03), carLampMat, sx * 0.72, 1.10, -2.36);
  carPart(new THREE.BoxGeometry(0.14, 0.28, 0.03), carLampMat, sx * 0.56, 1.10, -2.36);
}
/* кузов: борта, рёбра, петли и тент в кузове */
for (const sx of [-1, 1]) {
  carPart(new THREE.BoxGeometry(0.06, 0.04, 1.60), carTrimMat, sx * 0.86, 1.25, -1.36);
  for (let k = 0; k < 3; k++) carPart(new THREE.BoxGeometry(0.02, 0.11, 1.58), carDarkMat, sx * 0.885, 1.16, -1.36 - 0.001 - k * 0.001);
}
carPart(new THREE.BoxGeometry(1.62, 0.03, 1.54), carDarkMat, 0, 1.145, -1.36);
carPart(new THREE.BoxGeometry(1.30, 0.08, 0.90), carDarkMat, 0.05, 1.22, -1.30, 0, 0.04, 0.01);
/* канистра и ящик в кузове */
carPart(new THREE.BoxGeometry(0.28, 0.34, 0.20), carDarkMat, -0.46, 1.31, -1.10);
carPart(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 8), carTrimMat, -0.46, 1.51, -1.10);
carPart(new THREE.BoxGeometry(0.42, 0.20, 0.34), carDarkMat, 0.36, 1.29, -1.58, 0, 0.16, 0);
/* выхлоп, антенна, эмблема */
carPart(new THREE.CylinderGeometry(0.045, 0.05, 0.24, 10), carDarkMat, -0.60, 0.42, -2.30, Math.PI / 2, 0, 0);
carPart(new THREE.CylinderGeometry(0.008, 0.006, 0.62, 5), carDarkMat, 0.78, 1.86, -0.72, 0.06, 0, -0.10);
carPart(new THREE.BoxGeometry(0.10, 0.10, 0.02), carTrimMat, 0, 1.02, 2.31);

car.rotation.y = 0.04;
scene.add(car);

const CLUES = [
  { id: 'fire', name: 'обгоревшая страница', x: 0, z: 0, y: 0.05 },
  { id: 'claw', name: 'клок шерсти', x: 0, z: 0, y: 0.06 },
  { id: 'fall', name: 'сломанное топорище', x: 0, z: 0, y: 0.07 },
  { id: 'hang', name: 'жестяная бирка', x: 0, z: 0, y: 0.05 },
];
function placeClues() {
  const perpX = -Math.sin(FALL.ang), perpZ = Math.cos(FALL.ang);
  const rootX = FALL_BASE.x - Math.cos(FALL.ang) * 0.55;
  const rootZ = FALL_BASE.z - Math.sin(FALL.ang) * 0.55;
  const at = {
    fire: [PROP_SITES.fire.x + 1.6, PROP_SITES.fire.z + 0.9],
    claw: [PROP_SITES.claw.x + 1.2, PROP_SITES.claw.z + 1.4],
    fall: [rootX + perpX * 2.3, rootZ + perpZ * 2.3],
    hang: [PROP_SITES.hang.x + 2.3, PROP_SITES.hang.z - 1.9],
  };
  for (const c of CLUES) {
    const q = at[c.id];
    c.x = q[0]; c.z = q[1];
    if (c.mesh) c.mesh.position.set(c.x, c.y, c.z);
  }
  MAP.x = PROP_SITES.fire.x - 1.7;
  MAP.z = PROP_SITES.fire.z + 2.5;
  if (MAP.mesh) MAP.mesh.position.set(MAP.x, 0, MAP.z);
}
/* реплики героя: у каждой находки своя строка */
const CLUE_SAY = {
  fire: '',
  claw: 'Интересно, кто их оставил?',
  fall: 'Хороший инструмент.',
  hang: 'Мерзко…',
};
const INTRO_SAY = 'Нужно найти улики.';
const CLUE_R = 3.2;
const clueMetalMat = new THREE.MeshStandardMaterial({ color: 0xc2c8cc, roughness: 0.35, metalness: 0.8 });
const cluePaperMat = new THREE.MeshStandardMaterial({ color: 0x9d9078, roughness: 1, metalness: 0, side: THREE.DoubleSide });
const clueWoodMat = new THREE.MeshStandardMaterial({ color: 0x6e6350, roughness: 1, metalness: 0 });
const clueHairMat = new THREE.MeshStandardMaterial({ color: 0x7b766a, roughness: 1, metalness: 0 });

function clueItem(id) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, rx, ry, rz) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  };
  if (id === 'hang') {
    /* жестяная бирка с проволокой */
    const plate = new THREE.CylinderGeometry(0.07, 0.07, 0.006, 20);
    plate.scale(0.62, 1, 1.05);
    add(plate, clueMetalMat, 0, 0.003, 0, 0, 0, 0.14);
    add(new THREE.TorusGeometry(0.016, 0.005, 6, 12), clueMetalMat, 0.052, 0.004, -0.008, Math.PI / 2, 0, 0);
    add(new THREE.TorusGeometry(0.034, 0.004, 6, 14), clueMetalMat, 0.075, 0.006, 0.032, 1.2, 0.4, 0.2);
    add(new THREE.BoxGeometry(0.02, 0.002, 0.002), clueMetalMat, -0.01, 0.008, 0.012, 0, 0.4, 0);
    add(new THREE.BoxGeometry(0.016, 0.002, 0.002), clueMetalMat, 0.012, 0.008, -0.012, 0, -0.3, 0);
  } else if (id === 'fire') {
    /* обгоревшая страница */
    const pg = new THREE.PlaneGeometry(0.17, 0.24, 5, 7);
    const pos = pg.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i, Math.sin(pos.getX(i) * 26) * 0.012 + Math.cos(pos.getY(i) * 21) * 0.01);
    }
    pg.computeVertexNormals();
    add(pg, cluePaperMat, 0, 0.012, 0, -Math.PI / 2 + 0.06, 0.5, 0.1);
    const q = new THREE.PlaneGeometry(0.1, 0.13, 3, 4);
    add(q, cluePaperMat, 0.11, 0.009, -0.05, -Math.PI / 2 + 0.1, -0.6, 0);
    /* обугленный край */
    const burn = new THREE.CircleGeometry(0.055, 12);
    add(burn, propCharMat, -0.06, 0.014, 0.06, -Math.PI / 2, 0, 0);
  } else if (id === 'fall') {
    /* сломанное топорище */
    add(new THREE.CylinderGeometry(0.021, 0.026, 0.62, 10), clueWoodMat, 0, 0.026, 0, 0, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.026, 0.005, 0.16, 7), clueWoodMat, 0.39, 0.028, 0, 0, 0, Math.PI / 2);
    for (let k = 0; k < 3; k++) {
      add(new THREE.CylinderGeometry(0.003, 0.001, 0.05, 4), clueWoodMat,
        -0.30 - k * 0.006, 0.03 + (k - 1) * 0.01, (k - 1) * 0.012, 0, 0, Math.PI / 2 + (k - 1) * 0.3);
    }
    add(new THREE.TorusGeometry(0.028, 0.007, 6, 12), carTrimMat, -0.26, 0.03, 0, Math.PI / 2, 0, 0);
  } else {
    /* клок шерсти */
    for (let k = 0; k < 34; k++) {
      const a = rnd() * TAU, rr0 = rr(0, 0.05);
      const len = rr(0.05, 0.16);
      add(new THREE.CylinderGeometry(0.0035, 0.0012, len, 4), clueHairMat,
        Math.cos(a) * rr0, 0.008 + len * 0.3, Math.sin(a) * rr0,
        Math.PI / 2 + rr(-0.5, 0.5), a + rr(-0.6, 0.6), rr(-0.5, 0.5));
    }
    add(new THREE.SphereGeometry(0.028, 8, 6), clueHairMat, 0, 0.02, 0, 0, 0, 0);
  }
  return g;
}

/* листок с картой лежит у костра */
const MAP = { taken: false, x: 0, z: 0, mesh: null, r: 3 };
const mapPaperMat = new THREE.MeshStandardMaterial({ color: 0x8b8067, roughness: 1, metalness: 0, side: THREE.DoubleSide });
const mapInkMat = new THREE.MeshStandardMaterial({ color: 0x2e2718, roughness: 1, metalness: 0 });
MAP.mesh = (() => {
  const g = new THREE.Group();
  const pg = new THREE.PlaneGeometry(0.3, 0.4, 6, 8);
  const pos = pg.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setZ(i, Math.sin(pos.getX(i) * 15) * 0.012 + Math.cos(pos.getY(i) * 12) * 0.01);
  }
  pg.computeVertexNormals();
  const m = new THREE.Mesh(pg, mapPaperMat);
  m.rotation.set(-Math.PI / 2 + 0.06, 0.7, 0.1);
  m.position.y = 0.03;
  m.castShadow = true; m.receiveShadow = true;
  g.add(m);
  /* штрихи: река, тропа и крестик */
  const ink = (w, h, x, z, r) => {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mapInkMat);
    q.rotation.set(-Math.PI / 2 + 0.06, 0.7 + r, 0.1);
    q.position.set(x, 0.036, z);
    g.add(q);
  };
  ink(0.14, 0.006, -0.03, 0.05, 0.2);
  ink(0.006, 0.18, 0.05, -0.05, -0.1);
  ink(0.05, 0.005, 0.02, -0.1, 0.9);
  ink(0.02, 0.005, 0.09, 0.09, 0.4);
  return g;
})();
scene.add(MAP.mesh);

for (let ci = 0; ci < CLUES.length; ci++) {
  const c = CLUES[ci];
  c.taken = false;
  c.ph = ci * 1.7;
  c.mesh = clueItem(c.id);
  c.mesh.rotation.y = rnd() * TAU;
  scene.add(c.mesh);
}
placeClues();

/* перенос декора и улик на другой расклад — без перезагрузки */
function applyLayout(i) {
  const n = LAYOUTS.length;
  layoutIdx = ((i % n) + n) % n;
  const L = LAYOUTS[layoutIdx];
  PROP_SITES.hang.x = L.hang.x; PROP_SITES.hang.z = L.hang.z;
  PROP_SITES.fall.x = L.fall.x; PROP_SITES.fall.z = L.fall.z;
  PROP_SITES.fire.x = L.fire.x; PROP_SITES.fire.z = L.fire.z;
  PROP_SITES.claw.x = L.claw.x; PROP_SITES.claw.z = L.claw.z;
  FALL.ang = L.fall.ang;
  fallBase();
  if (PROP_G.hang) PROP_G.hang.position.set(PROP_SITES.hang.x, 0, PROP_SITES.hang.z);
  if (PROP_G.fire) PROP_G.fire.position.set(PROP_SITES.fire.x, 0, PROP_SITES.fire.z);
  if (PROP_G.claw) PROP_G.claw.position.set(PROP_SITES.claw.x, 0, PROP_SITES.claw.z);
  if (PROP_G.fall) {
    PROP_G.fall.position.set(FALL_BASE.x, 0, FALL_BASE.z);
    PROP_G.fall.rotation.y = -FALL.ang;
  }
  const dx = Math.cos(FALL.ang), dz = Math.sin(FALL.ang);
  for (const rc of PROP_RK.fall) {
    rc.x = FALL_BASE.x + dx * rc.ft * FALL.len;
    rc.z = FALL_BASE.z + dz * rc.ft * FALL.len;
  }
  if (PROP_RK.fallRoot) {
    PROP_RK.fallRoot.x = FALL_BASE.x - dx * 0.1;
    PROP_RK.fallRoot.z = FALL_BASE.z - dz * 0.1;
  }
  if (PROP_RK.hang) { PROP_RK.hang.x = PROP_SITES.hang.x; PROP_RK.hang.z = PROP_SITES.hang.z; }
  if (PROP_RK.fire) { PROP_RK.fire.x = PROP_SITES.fire.x; PROP_RK.fire.z = PROP_SITES.fire.z; }
  if (PROP_RK.claw) { PROP_RK.claw.x = PROP_SITES.claw.x; PROP_RK.claw.z = PROP_SITES.claw.z; }
  placeClues();
  for (const c of CLUES) { c.taken = false; c.mesh.visible = true; }
}

let clueCount = 0;
let won = false;
let questAcc = 0;
let toastT = 0;
let sayT = 0;
let readyWin = false;
let carHinted = false;

const elClues = document.getElementById('clues');
const elTrack = document.getElementById('track');
const elHint = document.getElementById('hint');
const elUse = document.getElementById('usebtn');
const elToast = document.getElementById('toast');
const elSay = document.getElementById('say');
const elWin = document.getElementById('win');
const elWinInfo = document.getElementById('wininfo');

function toast(txt, sec) {
  if (!elToast) return;
  elToast.textContent = txt;
  elToast.classList.add('on');
  toastT = sec || 2.4;
}
function say(txt, sec) {
  if (!elSay || !txt) return;
  elSay.textContent = txt;
  elSay.classList.add('on');
  sayT = sec || 3.8;
}
function clueHud() {
  if (elClues) elClues.textContent = 'улики ' + clueCount + '/4';
}
function nearMap() {
  if (won || dead || MAP.taken) return null;
  return Math.hypot(P.x - MAP.x, P.z - MAP.z) < 3 ? MAP : null;
}
function nearClue() {
  if (won || dead) return null;
  for (const c of CLUES) {
    if (c.taken) continue;
    if (Math.hypot(P.x - c.x, P.z - c.z) < CLUE_R) return c;
  }
  return null;
}
const ARROW = ['\u2191', '\u2197', '\u2192', '\u2198', '\u2193', '\u2199', '\u2190', '\u2196'];
function trackText() {
  let best = null, bd = 1e9;
  for (const c of CLUES) {
    if (c.taken) continue;
    const d = Math.hypot(P.x - c.x, P.z - c.z);
    if (d < bd) { bd = d; best = c; }
  }
  if (!best) return '\u043a \u043c\u0430\u0448\u0438\u043d\u0435 \u00b7 ' + Math.round(Math.hypot(P.x - CAR.x, P.z - CAR.z)) + ' \u043c';
  const dx = best.x - P.x, dz = best.z - P.z;
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  const rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
  const rel = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz);
  const idx = ((Math.round(rel / (Math.PI / 4)) % 8) + 8) % 8;
  return '\u043d\u0430\u0445\u043e\u0434\u043a\u0430 ' + ARROW[idx] + ' ' + Math.round(bd) + ' \u043c';
}

function takeClue() {
  if (won || dead) return;
  if (nearMap()) { takeMap(); return; }
  const c = nearClue();
  if (!c) return;
  c.taken = true;
  c.mesh.visible = false;
  clueCount++;
  pickSound();
  clueHud();
  if (CLUE_SAY[c.id]) say(CLUE_SAY[c.id], 4.2);
  if (clueCount >= 4) {
    toast('\u0432\u0441\u0451 \u0441\u043e\u0431\u0440\u0430\u043d\u043e \u00b7 \u043a \u043c\u0430\u0448\u0438\u043d\u0435', 3);
  } else {
    toast('\u043d\u0430\u0439\u0434\u0435\u043d\u043e: ' + c.name + ' \u00b7 ' + clueCount + '/4', 2.8);
  }
  if (elHint) elHint.classList.remove('on');
  if (elUse) elUse.classList.remove('on');
}

function win() {
  if (won) return;
  won = true;
  P.vx = 0; P.vz = 0;
  const e = Math.max(0, (performance.now() - tcStart) / 1000);
  if (elWinInfo) elWinInfo.textContent = '\u0432\u0440\u0435\u043c\u044f ' + two(Math.floor(e / 60)) + ':' + two(Math.floor(e) % 60) + ' \u00b7 \u043d\u0430\u0445\u043e\u0434\u043a\u0438 4/4';
  if (AC) {
    noiseBurst(1.9, 78, 1.0, 'lowpass', 0.6, 1.1);
    thump(1.4, 0.5);
    setTimeout(() => { if (AC && AC.state === 'running') AC.suspend(); }, 1500);
  }
  if (locked()) { try { document.exitPointerLock(); } catch (err) {} }
  syncCursor();
  if (elWin) elWin.classList.add('on');
  if (elUse) elUse.classList.remove('on');
  if (elHint) elHint.classList.remove('on');
}

function updateQuest(dt, t) {
  questAcc += dt;
  if (questAcc < 0.12) return;
  questAcc = 0;
  const c = nearClue();
  const mm = c ? null : nearMap();
  const touch = ctrlMode === 'touch';
  const showHint = (!!c || !!mm) && !touch && !paused && !mapOpen;
  const showUse = (!!c || !!mm) && touch && !paused && !mapOpen;
  if (elHint) { if (showHint) elHint.classList.add('on'); else elHint.classList.remove('on'); }
  if (elUse) { if (showUse) elUse.classList.add('on'); else elUse.classList.remove('on'); }
  if (elTrack) elTrack.textContent = trackText();
  if (mapOpen) { mapT += 0.12; if (mapT > 0.2) { mapT = 0; drawMap(); } }
  if (clueCount >= 4) {
    const dc = Math.hypot(P.x - CAR.x, P.z - CAR.z);
    readyWin = dc <= CAR.r + 2.4;
    if (elHint) elHint.textContent = readyWin ? 'E \u2014 \u0443\u0435\u0445\u0430\u0442\u044c' : '';
    if (readyWin && !won) {
      if (elHint && !touch) elHint.classList.add('on');
      if (elUse && touch) { elUse.classList.add('on'); elUse.classList.add('go'); }
    } else {
      if (elHint) elHint.classList.remove('on');
      if (elUse) { elUse.classList.remove('on'); elUse.classList.remove('go'); }
    }
  } else {
    readyWin = false;
    if (elHint) elHint.textContent = mm ? 'E \u2014 \u0432\u0437\u044f\u0442\u044c \u043a\u0430\u0440\u0442\u0443' : 'E \u2014 \u0432\u0437\u044f\u0442\u044c \u043d\u0430\u0445\u043e\u0434\u043a\u0443';
    const dc = Math.hypot(P.x - CAR.x, P.z - CAR.z);
    if (dc < CAR.r + 1.6) {
      if (!carHinted) {
        carHinted = true;
        toast('\u043c\u0430\u0448\u0438\u043d\u0430 \u043d\u0435 \u0437\u0430\u0432\u043e\u0434\u0438\u0442\u0441\u044f \u00b7 \u043d\u0430\u0445\u043e\u0434\u043a\u0438 ' + clueCount + '/4', 2.8);
      }
    } else if (dc > CAR.r + 4) carHinted = false;
  }
}

/* ================= карта с листка ================= */

const mapEl = document.getElementById('map');
const mapCv = document.getElementById('mapc');
let mapOpen = false, mapT = 0;
const MBEAR = ['\u0421', '\u0421\u0412', '\u0412', '\u042e\u0412', '\u042e', '\u042e\u0417', '\u0417', '\u0421\u0417'];

function takeMap() {
  if (MAP.taken) return;
  MAP.taken = true;
  if (MAP.mesh) MAP.mesh.visible = false;
  pickSound();
  say('\u0427\u0442\u043e \u0442\u0443\u0442 \u0443 \u043d\u0430\u0441?', 4.4);
  toast('\u043a\u0430\u0440\u0442\u0430 \u00b7 M \u2014 \u043f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c', 3.6);
  if (elHint) elHint.classList.remove('on');
  if (elUse) elUse.classList.remove('on');
}

function toggleMap(force) {
  const want = force === undefined ? !mapOpen : !!force;
  if (want) {
    if (won || dead || paused) return;
    if (!MAP.taken) { toast('\u043a\u0430\u0440\u0442\u044b \u043d\u0435\u0442', 1.6); return; }
  }
  mapOpen = want;
  if (mapEl) mapEl.classList.toggle('on', mapOpen);
  document.body.classList.toggle('mapon', mapOpen);
  if (mapOpen) { resetInputs(); drawMap(); }
}

if (mapEl) {
  mapEl.addEventListener('pointerdown', (e) => {
    if (!mapOpen) return;
    e.preventDefault(); e.stopPropagation();
    toggleMap(false);
  }, { passive: false });
}

function drawMap() {
  if (!mapOpen || !mapCv) return;
  const w = mapCv.clientWidth || 300, h = mapCv.clientHeight || 300;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.round(w * dpr), H = Math.round(h * dpr);
  if (mapCv.width !== W || mapCv.height !== H) { mapCv.width = W; mapCv.height = H; }
  const g = mapCv.getContext('2d');
  if (!g) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  const ink = 'rgba(36,29,19,.86)';
  const soft = 'rgba(36,29,19,.34)';
  const faint = 'rgba(36,29,19,.16)';
  const R = Math.min(w, h) / 232;
  const cx = w / 2, cy = h / 2;
  const X = (x) => cx + x * R, Y = (z) => cy + z * R;

  g.lineWidth = 1;
  /* сетка через 25 метров */
  g.strokeStyle = faint;
  for (let v = -100; v <= 100; v += 25) {
    g.beginPath(); g.moveTo(X(v), 0); g.lineTo(X(v), h); g.stroke();
    g.beginPath(); g.moveTo(0, Y(v)); g.lineTo(w, Y(v)); g.stroke();
  }
  /* граница леса */
  g.strokeStyle = soft;
  g.setLineDash([4, 4]);
  g.beginPath(); g.arc(X(0), Y(4), WORLD_R * R, 0, TAU); g.stroke();
  g.setLineDash([]);

  /* машина */
  g.fillStyle = ink;
  g.fillRect(X(CAR.x) - 4, Y(CAR.z) - 6, 8, 12);
  g.font = '600 8px ui-monospace,SFMono-Regular,monospace';
  g.textAlign = 'center'; g.textBaseline = 'top';
  g.fillText('\u043c\u0430\u0448\u0438\u043d\u0430', X(CAR.x), Y(CAR.z) + 9);

  /* костёр */
  g.beginPath();
  g.moveTo(X(PROP_SITES.fire.x), Y(PROP_SITES.fire.z) - 4);
  g.lineTo(X(PROP_SITES.fire.x) + 4, Y(PROP_SITES.fire.z) + 3);
  g.lineTo(X(PROP_SITES.fire.x) - 4, Y(PROP_SITES.fire.z) + 3);
  g.closePath(); g.fill();
  g.fillText('\u043a\u043e\u0441\u0442\u0451\u0440', X(PROP_SITES.fire.x), Y(PROP_SITES.fire.z) + 6);

  /* улики: линия от игрока, крест и подпись с направлением */
  g.font = '600 8px ui-monospace,SFMono-Regular,monospace';
  for (let i = 0; i < CLUES.length; i++) {
    const c = CLUES[i];
    const px = X(c.x), py = Y(c.z);
    if (!c.taken) {
      g.strokeStyle = soft; g.setLineDash([2, 3]); g.beginPath();
      g.moveTo(X(P.x), Y(P.z)); g.lineTo(px, py); g.stroke(); g.setLineDash([]);
    }
    g.strokeStyle = c.taken ? faint : ink;
    g.lineWidth = c.taken ? 1 : 1.6;
    g.beginPath();
    g.moveTo(px - 3.5, py - 3.5); g.lineTo(px + 3.5, py + 3.5);
    g.moveTo(px + 3.5, py - 3.5); g.lineTo(px - 3.5, py + 3.5);
    g.stroke();
    g.lineWidth = 1;
    const dx = c.x - P.x, dz = c.z - P.z;
    const b = MBEAR[(Math.round(Math.atan2(dx, -dz) / (Math.PI / 4)) + 8) % 8];
    const d = Math.round(Math.hypot(dx, dz));
    g.fillStyle = c.taken ? faint : ink;
    g.textBaseline = 'bottom';
    g.fillText((c.taken ? '\u2713 ' : '') + b + ' ' + d + '\u043c', px, py - 5);
    g.textBaseline = 'top';
  }

  /* игрок: треугольник по направлению взгляда */
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  const ang = Math.atan2(fx, -fz);
  g.save();
  g.translate(X(P.x), Y(P.z));
  g.rotate(ang);
  g.fillStyle = ink;
  g.beginPath(); g.moveTo(0, -7); g.lineTo(5, 6); g.lineTo(0, 3); g.lineTo(-5, 6); g.closePath(); g.fill();
  g.restore();

  /* компас */
  g.fillStyle = ink;
  g.textAlign = 'center'; g.textBaseline = 'top';
  g.font = '600 9px ui-monospace,SFMono-Regular,monospace';
  g.fillText('\u0421', cx, 4);
  g.strokeStyle = soft;
  g.beginPath(); g.moveTo(cx, 16); g.lineTo(cx, 26); g.stroke();
  g.beginPath(); g.moveTo(cx - 3, 21); g.lineTo(cx, 16); g.lineTo(cx + 3, 21); g.stroke();
}

const againWin = document.getElementById('again2');
tap(againWin, restartGame);
tap(elUse, () => { if (readyWin && !won && !dead) win(); else takeClue(); });

/* ================= ветер ================= */

const wind = { value: 0 };
function makeWind(mat, amp, near) {
  const cut = near || 0;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = wind;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       float hgt = max(transformed.y, 0.0);
       vec4 wpos = instanceMatrix * vec4(transformed, 1.0);
       float ph = uTime * 1.15 + wpos.x * 0.45 + wpos.z * 0.35;
       transformed.x += sin(ph) * ${amp.toFixed(3)} * hgt * hgt;
       transformed.z += cos(ph * 0.87) * ${(amp * 0.7).toFixed(3)} * hgt * hgt;`
    );
    if (cut > 0) {
      sh.fragmentShader = sh.fragmentShader.replace(
        '#include <alphatest_fragment>',
        '#include <alphatest_fragment>\n\tif (length(vViewPosition) < ' + cut.toFixed(2) + ') discard;'
      );
    }
  };
  mat.customProgramCacheKey = () => 'wind' + amp + '_' + cut;
}

/* нормали вверх — трава и листья освещаются ровно, без чёрных плоскостей */
function flattenNormals(g) {
  const n = g.attributes.normal;
  for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  n.needsUpdate = true;
}

/* ================= трава: густые заросли ================= */

const grassTex = grassTexture();
const grassMat = new THREE.MeshStandardMaterial({
  map: grassTex, color: 0xb6bcaa, roughness: 1, metalness: 0,
  alphaTest: 0.38, side: THREE.FrontSide, depthWrite: true,
  emissive: 0x0a0e08, emissiveIntensity: 1,
});
makeWind(grassMat, 0.1, 0.62);

function dblPlane(w, h, rotY) {
  const g = new THREE.PlaneGeometry(w, h, 1, 1);
  g.rotateY(rotY);
  g.translate(0, h / 2, 0);
  const f = g.clone();
  const idx = f.index.array;
  for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 2]; idx[i + 2] = t; }
  f.index.needsUpdate = true;
  return [g, f];
}

function tuftGeo(w, h, planes) {
  const parts = [];
  for (let i = 0; i < planes; i++) {
    const pr = dblPlane(w, h, (i / planes) * Math.PI + rr(-0.1, 0.1));
    parts.push(pr[0], pr[1]);
  }
  const m = mergeGeos(parts);
  m.computeVertexNormals();
  flattenNormals(m);
  return m;
}

/* пятна густой травы по всему лесу */
const clumps = [];
for (let i = 0; i < 1600; i++) {
  const a = rnd() * TAU, r = Math.sqrt(rnd()) * (WORLD_R - 9);
  clumps.push({ x: Math.cos(a) * r, z: Math.sin(a) * r + 4, rad: rr(1.3, 4.8) });
}

let grassChunks, coverChunks, fernChunks, bushChunks;

{
  const N = Math.round(46000 * Q.grass);
  const items = [];
  for (let i = 0; i < N; i++) {
    let x, z;
    if (rnd() < 0.85) {
      const c = clumps[(rnd() * clumps.length) | 0];
      const a = rnd() * TAU, r = Math.sqrt(rnd()) * c.rad;
      x = c.x + Math.cos(a) * r;
      z = c.z + Math.sin(a) * r;
    } else {
      const a = rnd() * TAU, r = Math.sqrt(rnd()) * (WORLD_R - 2);
      x = Math.cos(a) * r; z = Math.sin(a) * r + 4;
    }
    if (propBlockedAny(x, z)) continue;
    items.push({ x, z, ry: rnd() * TAU, sx: rr(0.7, 1.5), sy: rr(0.55, 1.4), sz: rr(0.7, 1.5), c: rr(0.45, 0.95) });
  }
  grassChunks = makeChunked(tuftGeo(0.8, 1, 3), grassMat, items, { name: 'grass', cell: 18 });
}

/* сплошной низкий покров между пятнами травы */
{
  const N = Math.round(21000 * Q.grass);
  const items = [];
  for (let i = 0; i < N; i++) {
    const a = rnd() * TAU, r = Math.sqrt(rnd()) * (WORLD_R - 1);
    const cx = Math.cos(a) * r, cz = Math.sin(a) * r + 4;
    if (propBlockedAny(cx, cz)) continue;
    items.push({ x: cx, z: cz, ry: rnd() * TAU, sx: rr(0.7, 1.5), sy: rr(0.5, 1.5), sz: rr(0.7, 1.5), c: rr(0.32, 0.8) });
  }
  coverChunks = makeChunked(tuftGeo(0.62, 0.62, 2), grassMat, items, { name: 'cover', cell: 20 });
}

/* папоротники и высокая поросль */
const fernMat = new THREE.MeshStandardMaterial({
  map: grassTex, color: 0xb0b6a4, roughness: 1, metalness: 0,
  alphaTest: 0.35, side: THREE.FrontSide, depthWrite: true,
  emissive: 0x0a0e08, emissiveIntensity: 1,
});
makeWind(fernMat, 0.13, 0.7);

{
  const N = Math.round(3200 * Math.max(0.5, Q.grass));
  const items = [];
  for (let i = 0; i < N; i++) {
    const c = clumps[(rnd() * clumps.length) | 0];
    const a = rnd() * TAU, r = Math.sqrt(rnd()) * (c.rad + 2.4);
    const fx = c.x + Math.cos(a) * r, fz = c.z + Math.sin(a) * r;
    if (propBlockedAny(fx, fz)) continue;
    items.push({ x: fx, z: fz, ry: rnd() * TAU, sx: rr(0.75, 1.4), sy: rr(0.6, 1.35), sz: rr(0.75, 1.4), c: rr(0.45, 0.95) });
  }
  fernChunks = makeChunked(tuftGeo(1.25, 1, 3), fernMat, items, { name: 'fern', cell: 20 });
}

/* ================= кусты: из листовых карточек ================= */

const bushLeafMat = new THREE.MeshStandardMaterial({
  map: leafTexture(), alphaTest: 0.4, side: THREE.FrontSide,
  color: 0xc2c8b6, roughness: 1, metalness: 0,
  emissive: 0x0c110a, emissiveIntensity: 1,
});
makeWind(bushLeafMat, 0.05, 0.45);

function buildBushGeo(cards) {
  const parts = [];
  for (let i = 0; i < cards; i++) {
    const u = rnd() * TAU;
    const v = Math.acos(rr(-1, 1));
    const rad = Math.cbrt(rnd()) * 0.92;
    const x = Math.sin(v) * Math.cos(u) * rad;
    const y = Math.abs(Math.cos(v)) * rad * 0.8 + 0.2;
    const z = Math.sin(v) * Math.sin(u) * rad;
    const w = rr(0.3, 0.62);
    const g = new THREE.PlaneGeometry(w, w * rr(0.85, 1.2), 1, 1);
    g.rotateX(rr(-0.6, 0.6));
    g.rotateY(rnd() * TAU);
    g.rotateZ(rr(-0.45, 0.45));
    g.translate(x, y, z);
    parts.push(g);
    const f = g.clone();
    const idx = f.index.array;
    for (let k = 0; k < idx.length; k += 3) { const t = idx[k]; idx[k] = idx[k + 2]; idx[k + 2] = t; }
    f.index.needsUpdate = true;
    parts.push(f);
  }
  const m = mergeGeos(parts);
  m.computeVertexNormals();
  return m;
}

const bushGeos = [buildBushGeo(52), buildBushGeo(40), buildBushGeo(64)];
const BUSH_N = 1300;
const bushList = [];
bushChunks = [];
{
  const items = [[], [], []];
  for (let i = 0; i < BUSH_N; i++) {
    const a = rnd() * TAU, rad = Math.sqrt(rnd()) * (WORLD_R - 6);
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad + 4;
    if (Math.hypot(x, z - 6) < 3.4) continue;
    if (inPropClear(x, z, 0)) continue;
    const s = rr(0.55, 1.55);
    items[i % bushGeos.length].push({ x, z, ry: rnd() * TAU, sx: s, sy: s * rr(0.7, 1.15), sz: s, c: rr(0.55, 1.0) });
    bushList.push({ x, z, s });
  }
  bushGeos.forEach((g, i) => {
    if (!items[i].length) return;
    bushChunks.push(...makeChunked(g, bushLeafMat, items[i], { name: 'bush', cell: 22, cast: true }));
  });
}

/* ================= звёзды ================= */

const sky = new THREE.Group();
scene.add(sky);
{
  const n = 320, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = rnd() * TAU, ph = Math.acos(rr(0.05, 1));
    const r = 38;
    arr[i * 3] = Math.sin(ph) * Math.cos(th) * r;
    arr[i * 3 + 1] = Math.cos(ph) * r * 0.8 + 9;
    arr[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const m = new THREE.PointsMaterial({ color: 0x93a1ad, size: 0.22, fog: false, transparent: true, opacity: 0.3, sizeAttenuation: true });
  const pts = new THREE.Points(g, m);
  pts.frustumCulled = false;
  sky.add(pts);
}

/* ================= игрок ================= */

const P = {
  x: 0, z: 6,
  yaw: 0, pitch: -0.06,
  vx: 0, vz: 0,
  bob: 0,
  flashOn: true,
  battery: 1,
  stepSign: 1,
  idle: 0,
  surface: 'dirt',
};
const START_POSE = Object.assign({}, P);

function collide(nx, nz) {
  const cx = Math.round(nx / CELL), cz = Math.round(nz / CELL);
  const list = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const a = grid.get(key(cx + i, cz + j));
    if (a) list.push(...a);
  }
  for (const t of list) {
    const rad = t.rad * 2.1 + 0.32;
    if ((nx - t.x) ** 2 + (nz - t.z) ** 2 < rad * rad) return true;
  }
  for (const r of rockCols) {
    if ((nx - r.x) ** 2 + (nz - r.z) ** 2 < (r.r + 0.3) ** 2) return true;
  }
  return false;
}

/* ================= слендермен ================= */

/* чёрный костюм, сорочка и бледное лицо без черт */
const suitMat = new THREE.MeshBasicMaterial({
  color: 0x0b0c0e,
  transparent: true, opacity: 1, depthWrite: true, fog: true,
});
const shirtMat = new THREE.MeshStandardMaterial({
  color: 0x8e9389, roughness: 0.92, metalness: 0.0,
  transparent: true, opacity: 1, depthWrite: true,
});
const paleMat = new THREE.MeshStandardMaterial({
  color: 0x7d7a70, roughness: 0.96, metalness: 0.0,
  transparent: true, opacity: 1, depthWrite: true,
});
const monMat = suitMat;
const monMats = [suitMat, shirtMat, paleMat];
function monOp(v) {
  const a = clamp(v, 0, 1);
  for (let i = 0; i < monMats.length; i++) monMats[i].opacity = a;
}

function monPart(geo, mat, x, y, z, rx, ry, rz) {
  const m = new THREE.Mesh(geo, mat || suitMat);
  m.position.set(x || 0, y || 0, z || 0);
  m.rotation.set(rx || 0, ry || 0, rz || 0);
  m.castShadow = true;
  return m;
}
function monLimb(len, rTop, rBot, mat, seg) {
  const g = new THREE.CylinderGeometry(rTop, rBot, len, seg || 9, 1);
  g.translate(0, -len / 2, 0);
  return monPart(g, mat, 0, 0, 0);
}
function monBlob(rx, ry, rz, mat, seg) {
  const n = seg || 14;
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, n, n - 2), mat);
  m.scale.set(rx, ry, rz);
  m.castShadow = true;
  return m;
}

const mon = new THREE.Group();
mon.visible = false;
scene.add(mon);

/* таз на 1.42 м: такие ноги дают рост около 2.5 м — полтора роста игрока */
const HIP = 1.42;

const monBody = new THREE.Group();
monBody.position.y = HIP;
mon.add(monBody);

/* торс: узкий пиджак, рубашка, галстук, лацканы, длинная шея */
{
  const jg = new THREE.CylinderGeometry(0.172, 0.112, 0.76, 16, 1);
  jg.scale(1, 1, 0.6);
  jg.translate(0, 0.38, 0);
  monBody.add(monPart(jg, suitMat, 0, 0, 0));

  const pg = new THREE.CylinderGeometry(0.112, 0.126, 0.2, 14, 1);
  pg.scale(1, 1, 0.66);
  pg.translate(0, 0.04, 0);
  monBody.add(monPart(pg, suitMat, 0, 0, 0));

  const sh = monBlob(0.192, 0.05, 0.07, suitMat, 12);
  sh.position.set(0, 0.71, 0);
  monBody.add(sh);

  monBody.add(monPart(new THREE.BoxGeometry(0.085, 0.34, 0.02), shirtMat, 0, 0.55, 0.058));
  monBody.add(monPart(new THREE.BoxGeometry(0.032, 0.3, 0.016), suitMat, 0, 0.52, 0.07));
  monBody.add(monPart(new THREE.BoxGeometry(0.028, 0.12, 0.02), shirtMat, 0.038, 0.70, 0.056, 0, 0, 0.42));
  monBody.add(monPart(new THREE.BoxGeometry(0.028, 0.12, 0.02), shirtMat, -0.038, 0.70, 0.056, 0, 0, -0.42));
  monBody.add(monPart(new THREE.BoxGeometry(0.05, 0.34, 0.014), suitMat, 0.075, 0.54, 0.05, 0, 0, 0.16));
  monBody.add(monPart(new THREE.BoxGeometry(0.05, 0.34, 0.014), suitMat, -0.075, 0.54, 0.05, 0, 0, -0.16));

  monBody.add(monPart(new THREE.CylinderGeometry(0.043, 0.05, 0.26, 10, 1), paleMat, 0, 0.86, 0.005));
}

const monHead = new THREE.Group();
monHead.position.set(0, 0.78, 0.005);
monBody.add(monHead);
{
  /* гладкий бледный овал: ни глаз, ни рта */
  const h = monBlob(0.079, 0.135, 0.086, paleMat, 16);
  h.position.y = 0.15;
  monHead.add(h);
}

function monArm(side) {
  const g = new THREE.Group();
  g.position.set(0.165 * side, 0.69, 0);
  g.add(monLimb(0.62, 0.046, 0.036, suitMat));
  const elbow = new THREE.Group();
  elbow.position.y = -0.62;
  elbow.add(monLimb(0.6, 0.036, 0.028, suitMat));
  const palm = monBlob(0.033, 0.072, 0.026, paleMat, 12);
  palm.position.y = -0.65;
  elbow.add(palm);
  for (let i = 0; i < 4; i++) {
    const f = monLimb(0.19, 0.011, 0.004, paleMat, 6);
    f.position.set((i - 1.5) * 0.019, -0.70, 0.004);
    f.rotation.x = 0.16 + Math.abs(i - 1.5) * 0.03;
    f.rotation.z = (i - 1.5) * 0.05;
    elbow.add(f);
  }
  const thumb = monLimb(0.13, 0.013, 0.005, paleMat, 6);
  thumb.position.set(-0.026 * side, -0.66, 0.012);
  thumb.rotation.z = 0.5 * side;
  thumb.rotation.x = 0.3;
  elbow.add(thumb);
  g.add(elbow);
  monBody.add(g);
  return { root: g, elbow };
}
const monArmL = monArm(1), monArmR = monArm(-1);

function monLeg(side) {
  const g = new THREE.Group();
  g.position.set(0.075 * side, HIP, 0);
  g.add(monLimb(0.68, 0.062, 0.044, suitMat));
  const knee = new THREE.Group();
  knee.position.y = -0.68;
  knee.add(monLimb(0.66, 0.042, 0.031, suitMat));
  const foot = monBlob(0.045, 0.028, 0.125, suitMat, 10);
  foot.position.set(0, -0.7, 0.055);
  knee.add(foot);
  g.add(knee);
  mon.add(g);
  return { root: g, knee };
}
const monLegL = monLeg(1), monLegR = monLeg(-1);

const MON = {
  x: 0, z: 0, yaw: 0,
  state: 'off',
  t: 0,
  show: 0, fade: 1,
  wake: 0, litT: 0, litHunt: 0,
  phase: 0, vel: 0, stepS: 0,
  side: 1, rad: 11, sideT: 5,
  lostT: 0, vanishT: 0,
  spawnT: 0,
};

let dead = false;
let killCard = false;
let diff = store('nf_diff', 'mon');
if (diff !== 'mon' && diff !== 'peace') diff = 'mon';

let monArmed = false;
let monDelay = 0;
const kill = { t: 0, p0: 0, p1: 0, light: null };
const deadEl = document.getElementById('dead');
const trail = [];
let trailT = 0;
let monBeamK = 0;

function monHalfH() {
  return Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
}

/* угол от направления взгляда до кромки луча (с учётом ширины кадра) */
function monEdgeAng() {
  return Math.min(0.21, Math.max(0.1, monHalfH() - 0.16));
}

function monSpot(r, ang) {
  const th = P.yaw + Math.PI + ang;
  let x = P.x + Math.sin(th) * r, z = P.z + Math.cos(th) * r;
  const d = Math.hypot(x, z - 4);
  if (d > WORLD_R - 3) { const k = (WORLD_R - 3) / d; x *= k; z = (z - 4) * k + 4; }
  return { x, z };
}
function monFree(x, z) {
  return !collide(x, z) && !propBlocked(x, z);
}
function monPick(rMin, rMax) {
  const base = monEdgeAng();
  for (let i = 0; i < 30; i++) {
    const p = monSpot(rr(rMin, rMax), (base + rr(-0.05, 0.05)) * MON.side);
    if (monFree(p.x, p.z)) return p;
  }
  return monSpot((rMin + rMax) / 2, base * MON.side);
}

function monLOS(ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz);
  if (len < 1.2) return true;
  const n = Math.min(46, Math.ceil(len / 1.1));
  for (let i = 1; i < n; i++) {
    const k = i / n;
    const px = ax + dx * k, pz = az + dz * k;
    const cx = Math.round(px / CELL), cz = Math.round(pz / CELL);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const arr = grid.get(key(cx + a, cz + b));
      if (!arr) continue;
      for (let j = 0; j < arr.length; j++) {
        const t = arr[j];
        const r = t.rad * 1.4 + 0.12;
        if ((px - t.x) * (px - t.x) + (pz - t.z) * (pz - t.z) < r * r) return false;
      }
    }
  }
  return true;
}

function monInBeam(dist) {
  if (monBeamK < 0.25 || dist > 31) return false;
  const ey = EYE - 0.62 * crouchK;
  const fx = -Math.sin(P.yaw) * Math.cos(P.pitch);
  const fy = Math.sin(P.pitch);
  const fz = -Math.cos(P.yaw) * Math.cos(P.pitch);
  const vx = MON.x - P.x, vy = 1.15 - ey, vz = MON.z - P.z;
  const d = Math.hypot(vx, vy, vz) || 1;
  const dot = (vx * fx + vy * fy + vz * fz) / d;
  const ang = Math.acos(clamp(dot, -1, 1));
  if (ang > flash.angle * 0.55) return false;
  return monLOS(P.x, P.z, MON.x, MON.z);
}

function monFreeStep(x, z) {
  return !collide(x, z) && !propBlocked(x, z);
}

/* шаг с обходом стволов и кустов: пробуем направления по конусу */
const MON_OFFS = [0, 0.34, -0.34, 0.7, -0.7, 1.05, -1.05, 1.45, -1.45, 1.9, -1.9, 2.4, -2.4];
function monMove(dt, tx, tz, sp) {
  const dx = tx - MON.x, dz = tz - MON.z;
  const d = Math.hypot(dx, dz);
  if (d > 0.05 && sp > 0) {
    const want = Math.atan2(dx, dz);
    const step = sp * dt;
    const probe = Math.max(0.7, step * 2.6);
    let best = null;
    for (let i = 0; i < MON_OFFS.length; i++) {
      const a = want + MON_OFFS[i] * (MON.avoidSide || 1);
      const px = MON.x + Math.sin(a) * probe, pz = MON.z + Math.cos(a) * probe;
      if (monFreeStep(px, pz)) { best = a; break; }
    }
    if (best === null) {
      MON.avoidSide = -(MON.avoidSide || 1);
      best = want + Math.PI * 0.55 * (MON.avoidSide || 1);
    }
    const nx = MON.x + Math.sin(best) * step, nz = MON.z + Math.cos(best) * step;
    if (monFreeStep(nx, nz)) { MON.x = nx; MON.z = nz; }
    else if (monFreeStep(nx, MON.z)) { MON.x = nx; MON.avoidSide = -(MON.avoidSide || 1) * -1; }
    else if (monFreeStep(MON.x, nz)) { MON.z = nz; }
    const dist = Math.hypot(MON.x, MON.z - 4);
    if (dist > WORLD_R - 1) { const c = (WORLD_R - 1) / dist; MON.x *= c; MON.z = (MON.z - 4) * c + 4; }
    MON.yaw = Math.atan2(Math.sin(best), Math.cos(best));
  }
  MON.vel += (sp - MON.vel) * Math.min(1, dt * 3.2);
}

function growl() {
  if (!AC) return;
  noiseBurst(1.2, 110, 1.1, 'lowpass', 0.55, 1.5);
  thump(1.0, 0.45);
  noiseBurst(0.8, 520, 2.2, 'bandpass', 0.18, 2.4);
}
function wardSound() {
  if (!AC) return;
  noiseBurst(0.5, 2200, 1.8, 'bandpass', 0.14, 2.5);
  noiseBurst(0.25, 260, 1.4, 'lowpass', 0.3, 2.2);
}
function twigSound(att) {
  if (!AC) return;
  noiseBurst(0.1, rr(1500, 2600), 3, 'bandpass', 0.1 * att, 3);
}

function stalkStart(hidden, rMin, rMax) {
  MON.state = 'stalk';
  MON.t = 0;
  MON.wake = 0; MON.litT = 0; MON.vanishT = 0; MON.lostT = 0;
  MON.sideT = rr(6, 11);
  MON.rad = rr(Math.max(10, rMin || 11), rMax || 17);
  MON.avoidSide = Math.random() < 0.5 ? 1 : -1;

  /* ставим по кругу вокруг игрока, а не в сторону взгляда */
  let ok = false;
  const a0 = rnd() * TAU;
  for (let i = 0; i < 26; i++) {
    const a = a0 + i * 0.24;
    const x = P.x + Math.cos(a) * MON.rad, z = P.z + Math.sin(a) * MON.rad;
    if (Math.hypot(x, z - 4) > WORLD_R - 4) continue;
    if (!monFree(x, z)) continue;
    MON.x = x; MON.z = z; MON.angCur = a; ok = true;
    break;
  }
  if (!ok) {
    const p = monPick(rMin || 11, rMax || 17);
    MON.x = p.x; MON.z = p.z;
    MON.angCur = Math.atan2(MON.z - P.z, MON.x - P.x);
  }
  MON.angTarget = MON.angCur + rr(-1.7, 1.7);
  MON.yaw = Math.atan2(P.x - MON.x, P.z - MON.z);
  MON.show = 0;
  MON.fade = 1;
  MON.vel = 0;
  MON.stepS = 0;
  if (hidden) twigSound(clamp(1 - Math.hypot(P.x - MON.x, P.z - MON.z) / 26, 0, 1));
}

function startHunt() {
  MON.state = 'hunt';
  MON.t = 0;
  MON.wake = 0; MON.litT = 0; MON.litHunt = 0; MON.lostT = 0;
  MON.fade = 1; MON.show = 1;
  growl();
}

function die() {
  if (dead) return;
  dead = true;
  paused = false;
  if (pauseEl) pauseEl.classList.remove('on');
  document.body.classList.remove('paused');
  MON.state = 'dead';
  MON.fade = 1; MON.show = 1; MON.vel = 0;
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  MON.x = P.x + fx * 1.85;
  MON.z = P.z + fz * 1.85;
  MON.yaw = Math.atan2(P.x - MON.x, P.z - MON.z);
  P.vx = 0; P.vz = 0;
  kill.t = 0;
  killCard = false;
  kill.p0 = P.pitch;
  kill.p1 = 0.4;
  if (!kill.light) {
    kill.light = new THREE.PointLight(0xc8d2d8, 0, 9, 1.35);
    kill.light.position.set(0, 0.15, -0.35);
    cam.add(kill.light);
  }
  kill.light.intensity = 1.5;
  padBuzz(320, 0.9);
  if (AC) {
    noiseBurst(1.6, 150, 1.0, 'lowpass', 0.75, 1.0);
    thump(1.4, 0.65);
    noiseBurst(0.35, 900, 1.4, 'bandpass', 0.3, 2);
    setTimeout(() => { if (AC && AC.state === 'running') AC.suspend(); }, 1500);
  }
  if (locked()) { try { document.exitPointerLock(); } catch (e) {} }
  syncCursor();
  if (deadEl) setTimeout(() => { if (dead) { killCard = true; deadEl.classList.add('on'); } }, 1900);
}

const againBtn = document.getElementById('again');
tap(againBtn, restartGame);

function poseMonster(dt, t) {
  if (MON.state === 'dead') MON.show = killCard ? 0 : 1;
  else MON.show += (MON.fade - MON.show) * Math.min(1, dt * 7);
  mon.visible = MON.show > 0.02;
  monOp(MON.show);
  if (!mon.visible) return;

  mon.position.set(MON.x, 0, MON.z);
  mon.rotation.y = MON.yaw;

  const mv = clamp(MON.vel / 2.8, 0, 1.15);
  MON.phase += dt * (0.95 + MON.vel * 1.9);
  const ph = MON.phase;
  const sw = Math.sin(ph) * (0.1 + 0.42 * mv);

  /* длинный ровный шаг, колени почти не сгибаются */
  monLegL.root.rotation.x = sw;
  monLegR.root.rotation.x = -sw;
  monLegL.knee.rotation.x = Math.max(0, Math.sin(ph + 1.2)) * (0.12 + 0.5 * mv);
  monLegR.knee.rotation.x = Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * (0.12 + 0.5 * mv);

  if (MON.state === 'dead') {
    /* наклоняется над камерой и смотрит сверху вниз на пустое лицо */
    const lunge = Math.min(1, (kill.t || 0) / 0.45);
    monBody.rotation.x = 0.26 + 0.2 * lunge;
    monBody.rotation.z = Math.sin(t * 5.5) * 0.012;
    monBody.position.y = HIP - 0.05 * lunge;
    monLegL.root.rotation.x = 0.1; monLegR.root.rotation.x = -0.1;
    monLegL.knee.rotation.x = 0.06; monLegR.knee.rotation.x = 0.06;
    monArmL.root.rotation.x = -0.14 - 0.16 * lunge;
    monArmR.root.rotation.x = -0.1 - 0.16 * lunge;
    monArmL.root.rotation.z = -0.06;
    monArmR.root.rotation.z = 0.06;
    monArmL.elbow.rotation.x = -0.1;
    monArmR.elbow.rotation.x = -0.08;
    monHead.rotation.x = 0.24 + Math.sin(t * 4.4) * 0.02;
    monHead.rotation.z = 0.1 + Math.sin(t * 3.1) * 0.025;
    monHead.rotation.y = 0;
  } else {
    /* идёт без качки: корпус чуть вперёд, руки висят вдоль тела */
    monBody.rotation.x = 0.05 + 0.14 * mv;
    monBody.rotation.z = Math.sin(ph) * 0.028 * mv + Math.sin(t * 0.55) * 0.008;
    monBody.position.y = HIP + Math.abs(Math.sin(ph)) * 0.022 * mv;

    const sway = Math.sin(t * 0.7) * 0.035;
    monArmL.root.rotation.x = -sw * 0.5 + sway;
    monArmR.root.rotation.x = sw * 0.5 - sway;
    monArmL.root.rotation.z = -0.055;
    monArmR.root.rotation.z = 0.055;
    monArmL.elbow.rotation.x = -0.06 - 0.22 * mv - Math.abs(Math.sin(ph)) * 0.1 * mv;
    monArmR.elbow.rotation.x = -0.06 - 0.22 * mv - Math.abs(Math.cos(ph)) * 0.1 * mv;

    monHead.rotation.x = 0.1 + 0.1 * mv + Math.sin(t * 0.8) * 0.035;
    monHead.rotation.z = Math.sin(t * 0.57) * 0.055;
    monHead.rotation.y = Math.sin(t * 0.33) * 0.09;
  }
}

function updateMonster(dt, t) {
  /* уровень без монстра: его нет вообще */
  if (diff === 'peace') {
    if (MON.state !== 'off') { MON.state = 'off'; MON.vanishT = 0; MON.lostT = 0; }
    MON.show = 0; MON.fade = 0; MON.vel = 0;
    mon.visible = false;
    return;
  }

  /* след игрока: только на громком шаге, в приседе не остаётся */
  if (running) {
    trailT += dt;
    if (trailT > 0.26) {
      trailT = 0;
      if (Math.hypot(P.vx, P.vz) > 0.9) {
        const last = trail[trail.length - 1];
        if (!last || Math.hypot(P.x - last.x, P.z - last.z) > 0.4) {
          trail.push({ x: P.x, z: P.z });
          if (trail.length > 170) trail.shift();
        }
      }
    }
  }

  if (dead) { poseMonster(dt, t); return; }

  if (MON.state === 'off') {
    MON.show = 0; MON.fade = 0;
    if (!monArmed && clueCount >= 1) { monArmed = true; monDelay = 2.6; }
    if (monArmed && running && !paused) {
      monDelay -= dt;
      if (monDelay <= 0) stalkStart(false, 11, 15);
    }
    poseMonster(dt, t);
    return;
  }

  const dx = P.x - MON.x, dz = P.z - MON.z;
  const dist = Math.hypot(dx, dz) || 0.001;
  const lit = monInBeam(dist);
  const spd = Math.hypot(P.vx, P.vz);
  const noiseR = spd > 2.6 ? 17 : spd > 1.35 ? 8 : spd > 0.45 ? 3 : 0;
  const d2 = (o) => (o.x - MON.x) * (o.x - MON.x) + (o.z - MON.z) * (o.z - MON.z);

  if (MON.state === 'stalk') {
    MON.t += dt;

    /* кружит вокруг игрока по своей дуге, а не по линии взгляда */
    MON.sideT -= dt;
    if (MON.sideT <= 0) {
      MON.sideT = rr(6, 11);
      MON.angTarget = MON.angCur + rr(-2.0, 2.0);
      MON.rad = rr(7.5, 12);
    }
    MON.angCur += (MON.angTarget - MON.angCur) * Math.min(1, dt * 0.55);
    let tx = P.x + Math.cos(MON.angCur) * MON.rad;
    let tz = P.z + Math.sin(MON.angCur) * MON.rad;
    let sp = dist > 4.6 ? 1.3 : 0;

    if (dist < 5.5) {
      /* ты идёшь прямо на него — пятится и замечает */
      tx = MON.x - dx * 4; tz = MON.z - dz * 4;
      sp = 1.4;
      MON.wake += dt * (dist < 3.2 ? 2.0 : 0.55);
    }

    if (lit) {
      MON.litT += dt;
      MON.wake += dt / 2.8;
      MON.fade = Math.max(0.82, 1 - MON.litT * 0.07);
      MON.vanishT = 0;
      monMove(dt, tx, tz, sp * 0.24);
      if (MON.litT > 2.6) { twigSound(1); stalkStart(true, 8, 12); poseMonster(dt, t); return; }
    } else {
      MON.fade = 1;
      MON.litT = Math.max(0, MON.litT - dt * 1.1);
      monMove(dt, tx, tz, sp);
      if (dist < noiseR) MON.wake += dt * (spd > 2.6 ? 0.95 : 0.6);
      else if (dist >= 5.5) MON.wake = Math.max(0, MON.wake - dt * 0.2);
    }

    if (MON.wake >= 1) startHunt();

  } else if (MON.state === 'hunt') {
    MON.t += dt;
    MON.fade = 1;

    if (lit) MON.litHunt += dt;
    else MON.litHunt = Math.max(0, MON.litHunt - dt * 0.45);

    if (MON.litHunt > 2.1) {
      MON.litHunt = 0;
      wardSound();
      stalkStart(true, 12, 17);
      poseMonster(dt, t);
      return;
    }

    const sees = dist < 16 && monLOS(P.x, P.z, MON.x, MON.z);
    const hears = dist < noiseR + 2;

    /* идёт строго по следу: сначала самая старая точка */
    while (trail.length > 1 && d2(trail[1]) < d2(trail[0])) trail.shift();
    while (trail.length && d2(trail[0]) < 1.2) trail.shift();

    let sp = 3.55;
    if (dist < 11) sp = 4.35;
    if (lit) sp *= 0.34;

    if (dist < 3.4 || (sees && dist < 9)) {
      monMove(dt, P.x, P.z, sp);
    } else if (trail.length) {
      monMove(dt, trail[0].x, trail[0].z, sp);
    } else if (hears) {
      monMove(dt, P.x, P.z, sp * 0.85);
    } else {
      MON.vel += (0 - MON.vel) * Math.min(1, dt * 4);
      MON.yaw = Math.atan2(dx, dz);
      MON.lostT += dt;
      if (MON.lostT > 3.2) {
        MON.lostT = 0;
        stalkStart(true, 8, 11);
        poseMonster(dt, t);
        return;
      }
    }

    if (dist < 1.45) { die(); poseMonster(dt, t); return; }
  }

  /* шаги твари */
  const s = Math.sin(MON.phase);
  if (s < 0 && MON.stepS >= 0 && MON.vel > 0.6) {
    monStep(dist, MON.x, MON.z, MON.state === 'hunt');
  }
  MON.stepS = s;

  poseMonster(dt, t);
}


/* ================= настройки ================= */

function store(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

let lookSens = clamp(parseFloat(store('nf_sens', 1)) || 1, 0.3, 2.5);

let volLevel = parseFloat(store('nf_vol', 0.9));
if (!isFinite(volLevel)) volLevel = 0.9;
volLevel = clamp(volLevel, 0, 1);

function applyVol() {
  if (!master) return;
  if (AC) master.gain.setTargetAtTime(volLevel, AC.currentTime, 0.02);
  else master.gain.value = volLevel;
}

function setVol(v) {
  volLevel = clamp(isFinite(v) ? v : 0.9, 0, 1);
  put('nf_vol', volLevel);
  applyVol();
  const e = document.getElementById('vol');
  if (e) e.value = String(volLevel);
  const o = document.getElementById('volval');
  if (o) o.textContent = Math.round(volLevel * 100) + '%';
}

let ctrlPref = store('nf_ctrl', 'auto');
if (ctrlPref !== 'mouse' && ctrlPref !== 'touch') ctrlPref = 'auto';
let ctrlMode = 'touch';
function detectMode() {
  if (ctrlPref === 'mouse' || ctrlPref === 'touch') return ctrlPref;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  return coarse && !fine ? 'touch' : 'mouse';
}

let crouch = false;
let crouchK = 0;
let mRight = false;

/* ================= ввод ================= */

const keys = {};

/* нажатие по кнопке: pointerdown, а не click.
   click браузер шлёт только для ПЕРВОГО пальца, поэтому при ходьбе
   джойстиком остальные кнопки не срабатывали. pointerdown приходит
   от каждого пальца независимо. */
function tap(el, fn) {
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    fn(e);
  }, { passive: false });
}
function interact() {
  if (!running || paused || won || dead) return;
  if (readyWin) win(); else takeClue();
}
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.repeat) return;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { e.preventDefault(); setCrouch(!crouch); }
  if (e.code === 'KeyR') { e.preventDefault(); beginRecharge(); }
  if (e.code === 'AltLeft' || e.code === 'AltRight') { e.preventDefault(); setFocus(true); }
  if (e.code === 'KeyM') { e.preventDefault(); toggleMap(); }
  if (e.code === 'KeyE') { e.preventDefault(); interact(); }
});
addEventListener('keyup', (e) => {
  keys[e.code] = false;
  if (e.code === 'KeyR') abortRecharge();
  if (e.code === 'AltLeft' || e.code === 'AltRight') setFocus(false);
});
addEventListener('blur', () => { setFocus(false); abortRecharge(); });

/* ================= геймпад =================
   Раскладка: левый стик — ходьба, правый — осмотр, A/X — действие,
   B — присед, Y — карта, RT (держать) — узкий луч, LB (держать) — зарядка,
   RB — бег, start — пауза. */
const pad = {
  on: false, id: '', idx: -1, axN: 0, map: '',
  lx: 0, ly: 0, rx: 0, ry: 0, run: false,
  focus: false, focusPrev: false, charge: false,
  cal: { lx: 0, ly: 0, rx: 0, ry: 0 },
  lockRT: false, lockLB: false, rtV: 0, lbV: 0,
  prev: [],
};
const elPadVal = document.getElementById('padval');
let padSyncT = 0;

function padSync() {
  if (!elPadVal) return;
  if (!pad.on) { elPadVal.textContent = 'не подключён'; elPadVal.classList.remove('on'); return; }
  const f = (v) => (v < -0.005 ? '' : '+') + v.toFixed(2);
  elPadVal.textContent = pad.map + (pad.axN !== 4 ? ' ' + pad.axN + 'o' : '')
    + ' · RT ' + pad.rtV.toFixed(2) + ' · ' + f(pad.rx) + '/' + f(pad.ry);
  elPadVal.classList.toggle('on', pad.focus);
}

function padDrop() {
  pad.on = false; pad.idx = -1; pad.id = ''; pad.axN = 0; pad.map = '';
  pad.lx = pad.ly = pad.rx = pad.ry = 0;
  pad.run = false; pad.focus = false; pad.focusPrev = false; pad.charge = false;
  pad.rtV = pad.lbV = 0; pad.prev = [];
  pad.lockRT = false; pad.lockLB = false;
  setFocus(false);
  padSync();
}

function padDz(v) {
  const a = Math.abs(v || 0);
  if (a < 0.14) return 0;
  return ((a - 0.14) / 0.86) * Math.sign(v);
}
function padAx(g, i) { const v = g.axes && g.axes[i]; return typeof v === 'number' && isFinite(v) ? v : 0; }
function padV(g, i) {
  const b = g.buttons && g.buttons[i];
  if (!b) return 0;
  const v = typeof b.value === 'number' ? b.value : 0;
  const w = Math.max(v, b.pressed ? 1 : 0);
  return w > 1 ? 1 : (w < 0 ? 0 : w);
}
function padStart(g) {
  pad.on = true;
  pad.id = g.id || '';
  pad.idx = g.index;
  pad.axN = g.axes ? g.axes.length : 0;
  pad.map = g.mapping === 'standard' ? 'std' : 'raw';
  pad.prev = [];
  /* стик, отжатый в момент подключения, принимаем за центр, а не за наклон */
  const calm = (v) => (Math.abs(v) < 0.35 ? v : 0);
  pad.cal = { lx: calm(padAx(g, 0)), ly: calm(padAx(g, 1)), rx: calm(padAx(g, 2)), ry: calm(padAx(g, 3)) };
  /* триггер, зажатый при подключении, считаем залипшим: иначе узкий луч
     включается сам при входе в игру */
  pad.lockRT = padV(g, 7) > 0.35;
  pad.lockLB = padV(g, 4) > 0.35;
  padSync();
}

function pollPad(dt) {
  const list = navigator.getGamepads ? navigator.getGamepads() : null;
  if (!list) return;
  let g = null;
  for (const it of list) { if (it && it.connected) { g = it; break; } }
  if (!g) { if (pad.on) padDrop(); return; }
  if (!pad.on || pad.idx !== g.index) padStart(g);

  const k = ['lx', 'ly', 'rx', 'ry'];
  const raw = [padAx(g, 0), padAx(g, 1), padAx(g, 2), padAx(g, 3)];
  for (let i = 0; i < 4; i++) {
    const d = raw[i] - pad.cal[k[i]];
    if (Math.abs(d) < 0.07) pad.cal[k[i]] += d * Math.min(1, dt * 1.6);
  }
  pad.lx = padDz(raw[0] - pad.cal.lx);
  pad.ly = padDz(raw[1] - pad.cal.ly);
  pad.rx = padDz(raw[2] - pad.cal.rx);
  pad.ry = padDz(raw[3] - pad.cal.ry);
  if (padV(g, 14) > 0.5) pad.lx = -1;
  if (padV(g, 15) > 0.5) pad.lx = 1;
  if (padV(g, 12) > 0.5) pad.ly = -1;
  if (padV(g, 13) > 0.5) pad.ly = 1;

  const rt = padV(g, 7), lb = padV(g, 4);
  if (pad.lockRT && rt < 0.15) pad.lockRT = false;
  if (pad.lockLB && lb < 0.15) pad.lockLB = false;
  pad.rtV = rt; pad.lbV = lb;

  const press = (i) => padV(g, i) > 0.5 && (pad.prev[i] || 0) <= 0.5;
  pad.run = padV(g, 5) > 0.5;
  if (press(9)) setPause(!paused);
  if (press(3) || press(8)) toggleMap();
  if (press(1)) setCrouch(!crouch);
  if (press(0) || press(2)) interact();

  /* LB держать — идёт зарядка; отпустил — прогресс сброшен */
  if (!pad.lockLB && lb > 0.5) { beginRecharge(); pad.charge = true; }
  else if (pad.charge) { pad.charge = false; abortRecharge(); }

  /* RT держать — узкий луч; отпустил — широкий */
  pad.focus = !pad.lockRT && rt > 0.35;
  if (pad.focus) setFocus(true);
  else if (pad.focusPrev) setFocus(false);
  pad.focusPrev = pad.focus;

  pad.prev = [];
  for (let i = 0; i < 17; i++) pad.prev[i] = padV(g, i);

  padSyncT += dt;
  if (padSyncT > 0.12) { padSyncT = 0; padSync(); }
}
const stick = { id: null, ox: 0, oy: 0, x: 0, y: 0, active: false };
const look = { id: null, x: 0, y: 0 };
let mouseDown = false;

function halfW() { return innerWidth / 2; }

canvas.addEventListener('touchstart', (e) => {
  if (ctrlMode !== 'touch') return;
  for (const t of e.changedTouches) {
    if (t.clientX < halfW() && stick.id === null) {
      stick.id = t.identifier;
      stick.ox = t.clientX; stick.oy = t.clientY;
      stick.x = 0; stick.y = 0; stick.active = true;
    } else if (t.clientX >= halfW() && look.id === null) {
      look.id = t.identifier; look.x = t.clientX; look.y = t.clientY;
    }
  }
  e.preventDefault();
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
  if (ctrlMode !== 'touch') return;
  for (const t of e.changedTouches) {
    if (t.identifier === stick.id) {
      const dx = t.clientX - stick.ox, dy = t.clientY - stick.oy;
      const max = Math.min(innerWidth * 0.16, 78);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d, max) / max;
      stick.x = (dx / d) * k;
      stick.y = (dy / d) * k;
    } else if (t.identifier === look.id) {
      const dx = t.clientX - look.x, dy = t.clientY - look.y;
      look.x = t.clientX; look.y = t.clientY;
      P.yaw -= dx * 0.0035 * lookSens;
      P.pitch = clamp(P.pitch - dy * 0.0035 * lookSens, -1.05, 0.9);
    }
  }
  e.preventDefault();
}, { passive: false });

function endTouch(e) {
  if (ctrlMode !== 'touch') return;
  for (const t of e.changedTouches) {
    if (t.identifier === stick.id) { stick.id = null; stick.active = false; stick.x = 0; stick.y = 0; }
    if (t.identifier === look.id) look.id = null;
  }
}
canvas.addEventListener('touchend', endTouch);
canvas.addEventListener('touchcancel', endTouch);

function locked() { return document.pointerLockElement === canvas; }
let lockRetry = 0;
function lockMouse(n) {
  if (ctrlMode !== 'mouse' || locked() || paused) return;
  clearTimeout(lockRetry);
  try {
    const r = canvas.requestPointerLock && canvas.requestPointerLock();
    if (r && r.catch) r.catch(() => {});
  } catch (err) {}
  /* после esc браузер ненадолго запрещает захват — пробуем ещё */
  if (!locked() && (n || 0) < 3) lockRetry = setTimeout(() => lockMouse((n || 0) + 1), 700);
}

canvas.addEventListener('mousedown', (e) => {
  if (ctrlMode !== 'mouse' || paused) return;
  if (e.button === 2) { mRight = true; return; }
  if (locked()) return;
  lockMouse();
  mouseDown = true; look.x = e.clientX; look.y = e.clientY;
});
addEventListener('mouseup', (e) => { if (e.button === 2) mRight = false; else mouseDown = false; });
addEventListener('mousemove', (e) => {
  if (ctrlMode !== 'mouse' || paused) return;
  if (locked()) {
    P.yaw -= (e.movementX || 0) * 0.0026 * lookSens;
    P.pitch = clamp(P.pitch - (e.movementY || 0) * 0.0026 * lookSens, -1.05, 0.9);
    return;
  }
  if (!mouseDown) return;
  P.yaw -= (e.clientX - look.x) * 0.0026 * lookSens;
  P.pitch = clamp(P.pitch - (e.clientY - look.y) * 0.0026 * lookSens, -1.05, 0.9);
  look.x = e.clientX; look.y = e.clientY;
});
canvas.addEventListener('click', (e) => {
  if (paused || dead || won || !readyWin) return;
  const x = locked() ? 0 : (e.clientX / innerWidth) * 2 - 1;
  const y = locked() ? 0 : -(e.clientY / innerHeight) * 2 + 1;
  const ray = new THREE.Raycaster();
  ray.setFromCamera({ x, y }, cam);
  if (ray.intersectObject(car, true).length) win();
});
addEventListener('contextmenu', (e) => { if (ctrlMode === 'mouse') e.preventDefault(); });
addEventListener('blur', () => { resetInputs(); });
addEventListener('pagehide', () => { resetInputs(); });
document.addEventListener('pointercancel', () => { resetInputs(); }, true);

/* ================= звук ================= */

let AC = null, windGain = null, windFilter = null, master = null, brushGain = null, brushFilter = null;

function noiseBuffer(sec) {
  const len = Math.floor(AC.sampleRate * sec);
  const buf = AC.createBuffer(1, len, AC.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    last = (last + 0.03 * w) / 1.03;
    d[i] = last * 3.0;
  }
  return buf;
}

function initAudio() {
  if (AC) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  AC = new Ctx();
  master = AC.createGain();
  master.gain.value = volLevel;
  master.connect(AC.destination);

  const src = AC.createBufferSource();
  src.buffer = noiseBuffer(4);
  src.loop = true;
  windFilter = AC.createBiquadFilter();
  windFilter.type = 'lowpass';
  windFilter.frequency.value = 420;
  windGain = AC.createGain();
  windGain.gain.value = 0.17;
  src.connect(windFilter); windFilter.connect(windGain); windGain.connect(master);
  src.start();

  /* шелест травы под ногами: громкость ведёт скорость */
  const bsrc = AC.createBufferSource();
  bsrc.buffer = noiseBuffer(2.6);
  bsrc.loop = true;
  brushFilter = AC.createBiquadFilter();
  brushFilter.type = 'bandpass';
  brushFilter.frequency.value = 2400;
  brushFilter.Q.value = 0.55;
  brushGain = AC.createGain();
  brushGain.gain.value = 0;
  bsrc.connect(brushFilter); brushFilter.connect(brushGain); brushGain.connect(master);
  bsrc.start();
}

function noiseBurst(dur, freq, q, type, gain, decay, pan) {
  if (!AC) return;
  const t = AC.currentTime;
  const buf = AC.createBuffer(1, Math.max(64, Math.floor(AC.sampleRate * dur)), AC.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) {
    const k = i / d.length;
    d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, decay);
  }
  const src = AC.createBufferSource(); src.buffer = buf;
  const f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = AC.createGain(); g.gain.value = gain;
  src.connect(f); f.connect(g);
  if (pan != null && AC.createStereoPanner) {
    const pn = AC.createStereoPanner();
    pn.pan.value = clamp(pan, -1, 1);
    g.connect(pn); pn.connect(master);
  } else g.connect(master);
  src.start(t); src.stop(t + dur + 0.02);
}

function thump(dur, gain, pan) {
  if (!AC) return;
  const t = AC.currentTime;
  const o = AC.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(104, t);
  o.frequency.exponentialRampToValueAtTime(46, t + dur);
  const g = AC.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  if (pan != null && AC.createStereoPanner) {
    const pn = AC.createStereoPanner();
    pn.pan.value = clamp(pan, -1, 1);
    g.connect(pn); pn.connect(master);
  } else g.connect(master);
  o.start(t); o.stop(t + dur + 0.02);
}

function stepSound(run, surface, cr) {
  if (!AC) return;
  const vol = (run ? 1.3 : 1) * (1 - 0.45 * (cr || 0));
  if (surface === 'grass' || surface === 'bush') {
    noiseBurst(0.2, rr(1500, 2700), 0.9, 'bandpass', 0.2 * vol, 2.2);
    noiseBurst(0.1, rr(240, 400), 1.5, 'lowpass', 0.13 * vol, 3);
    thump(0.12, 0.06 * vol);
    return;
  }
  noiseBurst(0.13, rr(420, 820), 1.1, 'bandpass', 0.28 * vol, 3.2);
  thump(0.11, 0.07 * vol);
}

/* шаг монстра: тяжёлый, слышно далеко и с той стороны, где он идёт */
function monStep(dist, mx, mz, hard) {
  if (!AC) return;
  const att = clamp(1 - dist / 46, 0, 1);
  if (att < 0.02) return;
  const k = Math.pow(att, 1.45) * (hard ? 1 : 0.78);
  const rx = mx - P.x, rz = mz - P.z;
  const rl = Math.hypot(rx, rz) || 1;
  const pan = clamp((rx * Math.cos(P.yaw) - rz * Math.sin(P.yaw)) / rl, -0.92, 0.92);
  thump(0.2, 0.34 * k, pan);
  noiseBurst(0.18, rr(210, 360), 1.15, 'lowpass', 0.30 * k, 2.6, pan);
  noiseBurst(0.22, rr(1100, 1900), 1.5, 'bandpass', 0.11 * k, 2.4, pan);
}

function pickSound() {
  if (!AC) return;
  noiseBurst(0.16, 1800, 2.2, 'bandpass', 0.13, 2.6);
  noiseBurst(0.3, 320, 1.4, 'lowpass', 0.16, 2.2);
}

function clickSound() {
  if (!AC) return;
  const t = AC.currentTime;
  const o = AC.createOscillator(); o.type = 'square'; o.frequency.value = 1400;
  const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.16, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + 0.08);
}

/* что под ногами: куст, трава или земля */
function surfaceAt(x, z) {
  for (let i = 0; i < bushList.length; i++) {
    const b = bushList[i];
    const r = b.s * 1.05;
    if ((x - b.x) * (x - b.x) + (z - b.z) * (z - b.z) < r * r) return 'bush';
  }
  for (let i = 0; i < clumps.length; i++) {
    const c = clumps[i];
    if ((x - c.x) * (x - c.x) + (z - c.z) * (z - c.z) < c.rad * c.rad * 0.85) return 'grass';
  }
  return 'dirt';
}

/* объявлен заранее: applyQuality зовётся раньше, чем создаётся свет */
let focusLight = null;

/* ================= фонарь: только свет ================= */

const FLASH_BASE = 12;
const flash = new THREE.SpotLight(0xf2f0e8, FLASH_BASE, 40, 0.34, 0.72, 0.0);
flash.castShadow = true;
flash.shadow.mapSize.set(1024, 1024);
flash.shadow.camera.near = 0.3;
flash.shadow.camera.far = 58;
flash.shadow.bias = -0.0011;
flash.shadow.normalBias = 0.03;
flash.position.set(0.04, -0.1, -0.02);
cam.add(flash);

/* применяем пресет: тени, дальность, туман */
/* Прореживание мира без пересборки: у инстансов можно уменьшить count.
   Считаем от числа при запуске и никогда за него не выходим. */
const THIN = { grass: 1, cover: 1, fern: 1, bush: 1 };
function thinWorld() {
  const rg = Math.min(1, Q.grass / qBase.grass);
  scene.traverse(o => {
    if (!o.isInstancedMesh) return;
    if (THIN[o.name] === undefined) return;
    if (o.userData.n0 === undefined) o.userData.n0 = o.count;
    o.count = Math.max(1, Math.round(o.userData.n0 * rg));
  });
  /* крона: не выкидываем деревья, а берём упрощённую геометрию — дешевле по вершинам */
  scene.traverse(o => {
    if (!o.isInstancedMesh || o.name !== 'canopy') return;
    const want = Q.simple ? canopyGeosLo[o.userData.vi] : canopyGeos[o.userData.vi];
    if (o.geometry !== want) o.geometry = want;
  });
}

function applyQuality() {
  if (flash.shadow.mapSize.x !== Q.size) {
    flash.shadow.mapSize.set(Q.size, Q.size);
    if (flash.shadow.map) { flash.shadow.map.dispose(); flash.shadow.map = null; }
  }
  renderer.shadowMap.enabled = Q.shadow;
  flash.castShadow = Q.shadow;
  if (focusLight) focusLight.castShadow = Q.shadow && qTier !== 'min';
  const want = Q.shadow ? (qTier === 'high' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap) : THREE.BasicShadowMap;
  if (renderer.shadowMap.type !== want) {
    renderer.shadowMap.type = want;
    scene.traverse(o => {
      const m = o.material;
      if (!m) return;
      if (Array.isArray(m)) m.forEach(x => { x.needsUpdate = true; });
      else m.needsUpdate = true;
    });
  }
  scene.traverse(o => { if (o.isInstancedMesh && o.name === 'canopy') o.castShadow = Q.canopy; });
  thinWorld();
  if (bootDone) {
    const n = Math.max(8, Math.round(DUST_N * Math.min(1, Q.dust / qBase.dust)));
    dust.geometry.setDrawRange(0, Math.min(DUST_N, n));
  }
  cam.far = Q.far;
  cam.updateProjectionMatrix();
  scene.fog.density = Q.fog;
  renderer.shadowMap.needsUpdate = true;
  qDirty = true;
}
applyQuality();

const flashTarget = new THREE.Object3D();
flashTarget.position.set(0.01, -0.66, -18);
cam.add(flashTarget);
flash.target = flashTarget;

/* второй источник для узкого луча: угол в пять раз уже, дальше и ярче */
focusLight = new THREE.SpotLight(0xf8f6ee, 0, 120, 0.105, 0.36, 0.0);
focusLight.castShadow = true;
focusLight.shadow.mapSize.set(512, 512);
focusLight.shadow.camera.near = 0.3;
focusLight.shadow.camera.far = 120;
focusLight.shadow.bias = -0.0009;
focusLight.shadow.normalBias = 0.02;
focusLight.position.set(0.04, -0.1, -0.02);
cam.add(focusLight);
const focusTarget = new THREE.Object3D();
focusTarget.position.set(0, -0.3, -45);
cam.add(focusTarget);
focusLight.target = focusTarget;

/* мягкий отсвет у ног */
const spill = new THREE.PointLight(0xa7b0b6, 0.1, 6, 0.0);
spill.position.set(0, -0.62, 0.12);
cam.add(spill);

/* ================= пыль ================= */

const DUST_N = Math.round(320 * Q.dust);
const dustPos = new Float32Array(DUST_N * 3);
const dustVel = new Float32Array(DUST_N * 3);
for (let i = 0; i < DUST_N; i++) {
  const da = rnd() * TAU, dr = 1.6 + Math.sqrt(rnd()) * 11.5;
  dustPos[i * 3] = Math.cos(da) * dr;
  dustPos[i * 3 + 1] = rr(-1.2, 4.5);
  dustPos[i * 3 + 2] = Math.sin(da) * dr;
  dustVel[i * 3] = rr(-0.06, 0.06);
  dustVel[i * 3 + 1] = rr(-0.03, 0.05);
  dustVel[i * 3 + 2] = rr(-0.06, 0.06);
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({ color: 0xdedbd2, size: 0.018, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
const dust = new THREE.Points(dustGeo, dustMat);
dust.frustumCulled = false;
scene.add(dust);
function updateDust(dt, px, pz) {
  const a = dustGeo.attributes.position.array;
  for (let i = 0; i < DUST_N; i++) {
    a[i * 3] += dustVel[i * 3] * dt;
    a[i * 3 + 1] += dustVel[i * 3 + 1] * dt;
    a[i * 3 + 2] += dustVel[i * 3 + 2] * dt;
    if (a[i * 3 + 1] > 5) a[i * 3 + 1] = -1.2;
    if (a[i * 3 + 1] < -1.4) a[i * 3 + 1] = 5;
    const dx = a[i * 3] - px;
    const dz = a[i * 3 + 2] - pz;
    if (dx > 13) a[i * 3] -= 26;
    else if (dx < -13) a[i * 3] += 26;
    if (dz > 13) a[i * 3 + 2] -= 26;
    else if (dz < -13) a[i * 3 + 2] += 26;
  }
  dustGeo.attributes.position.needsUpdate = true;
}

/* ================= HUD ================= */

const elRec = document.getElementById('rec');
const elTc = document.getElementById('tc');
const elBat = document.getElementById('bat');
const elFlamp = document.getElementById('flamp');
let tcStart = performance.now();

function two(n) { return String(n).padStart(2, '0'); }

function updateHud(now) {
  const e = (now - tcStart) / 1000;
  const h = Math.floor(e / 3600), m = Math.floor(e / 60) % 60, s = Math.floor(e) % 60, f = Math.floor((e % 1) * 30);
  if (elTc) elTc.textContent = `${two(h)}:${two(m)}:${two(s)}:${two(f)}`;
  if (elBat) {
    elBat.textContent = Math.round(P.battery * 100) + '%';
    elBat.classList.toggle('low', P.battery <= 0.1);
  }
  if (elFlamp) elFlamp.classList.toggle('off', !P.flashOn || swap.active || batteryEmpty());
  if (elBatBtn) elBatBtn.classList.toggle('on', batteryEmpty() && !swap.active && ctrlMode === 'touch');
  if (elBatLow) elBatLow.classList.toggle('on', batteryEmpty() && !swap.active && ctrlMode === 'mouse');
}

/* ================= зерно ================= */

const grain = document.getElementById('grain');
const gctx = grain.getContext('2d');
const GW = qTier === 'low' ? 112 : 160, GH = qTier === 'low' ? 182 : 260;
grain.width = GW; grain.height = GH;
let grainT = 0;
const gimg = gctx.createImageData(GW, GH);
let gSeed = 1337;
function drawGrain(t) {
  if (!Q.grain) return;
  if (t - grainT < Q.grain) return;
  grainT = t;
  const d = gimg.data;
  const boost = dead ? 1 + Math.max(0, 1 - kill.t / 1.35) * 3.4 : 1;
  for (let i = 0; i < d.length; i += 4) {
    gSeed = (gSeed * 1103515245 + 12345) & 0x7fffffff;
    const v = (gSeed >>> 15) & 255;
    d[i] = d[i + 1] = d[i + 2] = v;
    gSeed = (gSeed * 1103515245 + 12345) & 0x7fffffff;
    const a = (22 + ((gSeed >>> 16) & 31)) * boost;
    d[i + 3] = a > 232 ? 232 : a;
  }
  gctx.putImageData(gimg, 0, 0);
}

/* ================= размер ================= */

const FRAME_FOV = 86;
/* 86° всегда приходится на длинную сторону экрана:
   фокусное в пикселях одинаково в портрете и в ландшафте,
   поэтому мир и пятно фонаря одного размера на экране. */
function canvasBox() {
  const r = canvas.getBoundingClientRect();
  const vv = window.visualViewport;
  let W = r.width, H = r.height;
  if (!(W > 2) || !(H > 2)) { W = (vv && vv.width) || innerWidth; H = (vv && vv.height) || innerHeight; }
  return [Math.max(1, Math.round(W)), Math.max(1, Math.round(H))];
}
function resize() {
  const [W, H] = canvasBox();
  renderer.setPixelRatio(qRatio(W, H));
  renderer.setSize(W, H, false);
  const asp = W / H;
  const tanHalf = Math.tan(FRAME_FOV * Math.PI / 360) * Math.min(1, H / W);
  const fov = 2 * Math.atan(tanHalf) * 180 / Math.PI;
  cam.aspect = asp;
  cam.fov = fov;
  cam.updateProjectionMatrix();
}
addEventListener('resize', resize);
addEventListener('orientationchange', () => setTimeout(resize, 120));
resize();
qReady = true;

/* ================= переключатель ================= */

/* Фонарь горит всегда: выключить его нельзя. Alt (на сенсоре — кнопка)
   сужает луч до тонкого: пятно меньше, зато ярче и пробивает дальше. */
let focusOn = false, focusK = 0;
const focusBtnEl = document.getElementById('flashbtn');
function setFocus(v) {
  v = !!v && running && !paused && !dead && !won;
  if (focusOn === v) return;
  focusOn = v;
  if (focusBtnEl) focusBtnEl.classList.toggle('on', v);
}

/* ================= батарея ================= */

const SWAP_SEC = 5;
const BATTERY_SEC = 30;
const swap = { active: false, t: 0 };
let lowFlickOn = true, lowFlickT = 0, lowFlickNext = 0.3;

const swapEl = document.getElementById('swap');
const swapPro = document.getElementById('swappro');
const elBatBtn = document.getElementById('batbtn');
const elBatLow = document.getElementById('batlow');
const RING_C = 2 * Math.PI * 52;

function batteryEmpty() { return P.battery <= 0.0005; }

/* зарядка идёт, только пока кнопка зажата: отпустил — прогресс сброшен */
function startSwap() {
  if (!running || paused || dead || won) return;
  if (!batteryEmpty()) return false;
  if (swap.active) return true;
  swap.active = true; swap.t = 0;
  if (swapPro) swapPro.style.strokeDashoffset = String(RING_C);
  if (swapEl) swapEl.classList.add('on');
  clickSound();
  return true;
}
function beginRecharge() { return startSwap(); }
function abortRecharge() {
  if (!swap.active) return;
  swap.active = false; swap.t = 0;
  if (swapPro) swapPro.style.strokeDashoffset = String(RING_C);
  if (swapEl) swapEl.classList.remove('on');
}
if (elBatBtn) {
  elBatBtn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    startSwap();
  }, { passive: false });
}
addEventListener('pointerup', abortRecharge);
addEventListener('pointercancel', abortRecharge);

/* ================= пауза ================= */

let paused = false;
let pauseAt = 0;
const pauseEl = document.getElementById('pause');

function resetInputs() {
  stick.id = null; stick.active = false;
  stick.ox = 0; stick.oy = 0; stick.x = 0; stick.y = 0;
  look.id = null;
  mouseDown = false; mRight = false;
  for (const k in keys) keys[k] = false;
}

function setPause(v) {
  if (!running || paused === v) return;
  if (v && (dead || won)) return;
  paused = v;
  if (pauseEl) pauseEl.classList.toggle('on', v);
  document.body.classList.toggle('paused', v);
  if (v) {
    pauseAt = performance.now();
    resetInputs();
    toggleMap(false);
    abortRecharge(); setFocus(false);
    if (locked()) { try { document.exitPointerLock(); } catch (err) {} }
    /* на компе выходим из полного экрана: иначе браузер забирает esc себе
       и закрыть паузу той же клавишей не получается */
    if (ctrlMode === 'mouse' && document.fullscreenElement) {
      try { const pr = document.exitFullscreen(); if (pr && pr.catch) pr.catch(() => {}); } catch (err) {}
    }
    if (AC && AC.state === 'running') AC.suspend();
  } else {
    tcStart += performance.now() - pauseAt;
    if (AC && AC.state === 'suspended') AC.resume();
    if (ctrlMode === 'mouse') goFullscreen();
    lockMouse();
  }
  syncCursor();
}

const pauseBtn = document.getElementById('pausebtn');
/* На сенсоре кнопка паузы двойная: короткое касание ставит паузу,
   удержание открывает карту, повторное касание при открытой карте — закрывает. */
let pauseHoldT = 0;
let pauseHoldDone = false;
if (pauseBtn) {
  pauseBtn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    if (mapOpen) { toggleMap(false); return; }
    if (paused) return;
    pauseHoldDone = false;
    if (pauseHoldT) clearTimeout(pauseHoldT);
    pauseHoldT = setTimeout(() => {
      pauseHoldT = 0;
      pauseHoldDone = true;
      toggleMap(true);
      if (!mapOpen) { pauseHoldDone = false; setPause(true); }
      else if (navigator.vibrate) { try { navigator.vibrate(16); } catch (err) {} }
    }, 430);
  }, { passive: false });
  const pauseUp = () => {
    if (!pauseHoldT) return;
    clearTimeout(pauseHoldT);
    pauseHoldT = 0;
    if (!pauseHoldDone) setPause(true);
    pauseHoldDone = false;
  };
  pauseBtn.addEventListener('pointerup', (e) => { e.stopPropagation(); pauseUp(); });
  pauseBtn.addEventListener('pointercancel', () => {
    if (pauseHoldT) { clearTimeout(pauseHoldT); pauseHoldT = 0; }
    pauseHoldDone = false;
  });
}
const resumeBtn = document.getElementById('resume');
tap(resumeBtn, () => { if (menuSet) { closeMenuPanel(); return; } setPause(false); });
tap(document.getElementById('restart'), () => restartFromPause());

function restartFromPause() {
  if (!running) return;
  paused = false;
  if (pauseEl) pauseEl.classList.remove('on');
  document.body.classList.remove('paused');
  restartGame();
}
let lockLostAt = 0;
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' || e.code === 'KeyP') {
    e.preventDefault();
    if (!running) { if (menuSet) closeMenuPanel(); return; }
    if (mapOpen) { toggleMap(false); return; }
    if (e.code === 'Escape' && performance.now() - lockLostAt < 150) return;
    setPause(!paused);
  }
});
let autoPaused = false;
/* Системная шторка (уведомления, быстрые настройки) отнимает видимость:
   ставим паузу, но помечаем её как автоматическую — иначе после возврата
   игра оставалась стоять до перезагрузки. */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    resetInputs();
    if (running && !paused && !dead && !won) { setPause(true); autoPaused = true; }
  } else {
    wakeUp();
  }
});

function wakeUp() {
  requestAnimationFrame(() => { resize(); });
  if (!running) return;
  goFullscreen();
  if (autoPaused) {
    autoPaused = false;
    setTimeout(() => {
      if (document.visibilityState === 'visible' && paused && !dead && !won) setPause(false);
    }, 140);
  } else if (AC && AC.state === 'suspended' && !paused) {
    AC.resume();
  }
}

const sensEl = document.getElementById('sens');
const sensVal = document.getElementById('sensval');
if (sensEl) {
  sensEl.value = String(lookSens);
  if (sensVal) sensVal.textContent = lookSens.toFixed(2) + '×';
  sensEl.addEventListener('input', () => {
    lookSens = clamp(parseFloat(sensEl.value) || 1, 0.3, 2.5);
    if (sensVal) sensVal.textContent = lookSens.toFixed(2) + '×';
    put('nf_sens', lookSens);
  });
}
const dotEl = document.getElementById('dot');
function syncCursor() {
  const on = (ctrlMode === 'mouse' || pad.on) && running && !paused && !dead && !won;
  if (dotEl) dotEl.classList.toggle('on', on);
  document.body.classList.toggle('syscur', on);
}

function setCrouch(v) {
  crouch = !!v;
  const b = document.getElementById('crouchbtn');
  if (b) b.classList.toggle('on', crouch);
}

const segEl = document.getElementById('seg');
const keysMouse = document.getElementById('keysMouse');
const keysTouch = document.getElementById('keysTouch');

function applyMode() {
  ctrlMode = detectMode();
  document.body.classList.toggle('mouse', ctrlMode === 'mouse');
  document.body.classList.toggle('touch', ctrlMode === 'touch');
  if (segEl) for (const b of segEl.querySelectorAll('button')) b.classList.toggle('on', b.dataset.ctrl === ctrlPref);
  if (keysMouse) keysMouse.classList.toggle('on', ctrlMode === 'mouse');
  if (keysTouch) keysTouch.classList.toggle('on', ctrlMode === 'touch');
  if (elBatLow) elBatLow.textContent = ctrlMode === 'mouse'
    ? 'батарея села · R — заменить'
    : 'батарея села · кнопка справа';
  if (ctrlMode !== 'mouse') { mouseDown = false; mRight = false; if (locked()) { try { document.exitPointerLock(); } catch (err) {} } }
  if (ctrlMode !== 'touch') { stick.id = null; stick.active = false; stick.x = 0; stick.y = 0; look.id = null; }
  syncCursor();
}

function setCtrl(p) {
  ctrlPref = p === 'mouse' || p === 'touch' ? p : 'auto';
  put('nf_ctrl', ctrlPref);
  if (locked()) { try { document.exitPointerLock(); } catch (err) {} }
  applyMode();
}

if (segEl) tap(segEl, (e) => {
  const b = e.target.closest('button[data-ctrl]');
  if (b) setCtrl(b.dataset.ctrl);
});

/* уровень: с монстром или без */
function syncDiff() {
  if (typeof menuDiffLabel === 'function') menuDiffLabel();
  for (const b of document.querySelectorAll('button[data-diff]')) {
    b.classList.toggle('on', b.dataset.diff === diff);
  }
}
function setDiff(v) {
  diff = v === 'peace' ? 'peace' : 'mon';
  put('nf_diff', diff);
  syncDiff();
  if (diff === 'peace') {
    MON.state = 'off'; MON.show = 0; MON.fade = 0; MON.vel = 0;
    mon.visible = false;
  }
}
for (const b of document.querySelectorAll('button[data-diff]')) {
  tap(b, () => setDiff(b.dataset.diff));
}
syncDiff();

/* ================= выбор качества ================= */
function syncQuality() {
  for (const b of document.querySelectorAll('button[data-q]')) b.classList.toggle('on', b.dataset.q === qPref);
  const out = document.getElementById('qval');
  if (out) {
    const nm = qPref === 'auto' ? 'авто · ' + Q_NAME[qTier] : Q_NAME[qTier];
    out.textContent = nm + (qFps >= 1 ? ' · ' + qFps + ' fps' : '');
  }
}
/* авто: если и на дне разрешение не тянет — опускаемся по пресетам */
function qDemote() {
  const i = Q_ORDER.indexOf(qTier);
  if (i < 0 || i >= Q_ORDER.length - 1) return false;
  qTier = Q_ORDER[i + 1];
  Object.assign(Q, Q_PRESETS[qTier]);
  qScale = 1;
  qApplyRatio();
  applyQuality();
  syncQuality();
  return true;
}
function setQuality(v) {
  qPref = Q_PRESETS[v] ? v : 'auto';
  qWrite('nf_q', qPref);
  qTier = qPref === 'auto' ? detectTier() : qPref;
  Object.assign(Q, Q_PRESETS[qTier]);
  Q.grain = Q_PRESETS[qTier].grain;
  qScale = 1;
  qApplyRatio();
  applyQuality();
  syncQuality();
}
for (const b of document.querySelectorAll('button[data-q]')) tap(b, () => setQuality(b.dataset.q));
syncQuality();

bootDone = true;
qBase.grass = Q.grass; qBase.leaf = Q.leaf; qBase.dust = Q.dust;

const volEl = document.getElementById('vol');
const volValEl = document.getElementById('volval');
if (volEl) {
  volEl.value = String(volLevel);
  if (volValEl) volValEl.textContent = Math.round(volLevel * 100) + '%';
  volEl.addEventListener('input', () => setVol(parseFloat(volEl.value)));
}

document.addEventListener('pointerlockchange', () => {
  if (!locked()) {
    lockLostAt = performance.now();
    if (running && !paused && !dead && !won && ctrlMode === 'mouse') setPause(true);
  }
  syncCursor();
});

const crouchBtn = document.getElementById('crouchbtn');
tap(crouchBtn, () => setCrouch(!crouch));

/* узкий луч на сенсоре — удержание кнопки фонаря */
(function focusHold() {
  const el = document.getElementById('flashbtn');
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    setFocus(true);
  }, { passive: false });
  const off = () => setFocus(false);
  addEventListener('pointerup', off);
  addEventListener('pointercancel', off);
})();

/* ================= рестарт на месте ================= */

function restartGame() {
  applyLayout(layoutIdx + 1);
  if (elWin) elWin.classList.remove('on');
  if (deadEl) deadEl.classList.remove('on');
  won = false;
  dead = false;
  paused = false;
  if (pauseEl) pauseEl.classList.remove('on');
  document.body.classList.remove('paused');
  clueCount = 0;
  for (const c of CLUES) { c.taken = false; c.mesh.visible = true; }
  clueHud();
  carHinted = false;
  readyWin = false;
  if (elSay) elSay.classList.remove('on');
  sayT = 0;
  if (elHint) elHint.classList.remove('on');
  if (elUse) elUse.classList.remove('on');
  if (elToast) elToast.classList.remove('on');
  toastT = 0;
  trail.length = 0; trailT = 0;
  monArmed = false; monDelay = 0;
  MON.state = 'off'; MON.spawnT = 0; MON.show = 0; MON.fade = 0;
  MON.wake = 0; MON.litT = 0; MON.litHunt = 0; MON.vanishT = 0; MON.lostT = 0; MON.vel = 0;
  mon.visible = false;
  kill.t = 0;
  killCard = false;
  if (kill.light) kill.light.intensity = 0;
  swap.active = false; swap.t = 0;
  if (swapEl) swapEl.classList.remove('on');
  if (swapPro) swapPro.style.strokeDashoffset = String(RING_C);
  P.x = START_POSE.x; P.z = START_POSE.z;
  P.yaw = START_POSE.yaw; P.pitch = START_POSE.pitch;
  P.vx = 0; P.vz = 0; P.bob = 0; P.idle = 0;
  P.battery = 1; P.flashOn = true;
  focusOn = false; focusK = 0;
  MAP.taken = false;
  if (MAP.mesh) MAP.mesh.visible = true;
  toggleMap(false);
  abortRecharge();
  placeClues();
  crouch = false; crouchK = 0;
  const cb = document.getElementById('crouchbtn');
  if (cb) cb.classList.remove('on');
  rig.position.x = 0; rig.position.z = 0;
  for (const k in keys) keys[k] = false;
  lowFlickOn = true; lowFlickT = 0; lowFlickNext = 0.3;
  tcStart = performance.now();
  say(INTRO_SAY, 4.6);
  if (AC && AC.state === 'suspended') AC.resume();
  syncCursor();
  lockMouse();
}

/* ================= цикл ================= */

const clock = new THREE.Clock();
let prevStepSin = 0;
let surfT = 0;
let running = false;
let audT = 0;
let hudAcc = 0;

function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  wind.value = t;

  pollPad(dt);
  if (!running) menuIdle(dt, t);

  if (paused) { if (qDirty) { renderer.render(scene, cam); qDirty = false; } return; }

  if (won) { renderer.render(scene, cam); drawGrain(t); return; }

  if (dead) {
    kill.t += dt;
    const k = Math.min(1, kill.t / 0.4);
    const ease = 1 - Math.pow(1 - k, 3);
    cam.rotation.x = kill.p0 + (kill.p1 - kill.p0) * ease;
    const sh = Math.max(0, 1 - kill.t / 1.15);
    cam.rotation.z = Math.sin(t * 37) * 0.03 * sh + Math.sin(t * 10.5) * 0.006;
    /* камера остаётся на месте игрока: трясёт, но не уносит в начало координат */
    rig.position.x = P.x + Math.sin(t * 53) * 0.04 * sh;
    rig.position.z = P.z + Math.cos(t * 46) * 0.035 * sh;
    if (kill.light) kill.light.intensity = 1.5 * (0.65 + 0.35 * Math.sin(t * 26)) * Math.max(0.1, 1 - kill.t / 1.7);
    poseMonster(dt, t);
    renderer.render(scene, cam);
    drawGrain(t);
    return;
  }

  let ix = 0, iz = 0;
  if (running) {
    if (stick.active) { ix = stick.x; iz = stick.y; }
    if (keys.KeyW || keys.ArrowUp) iz -= 1;
    if (keys.KeyS || keys.ArrowDown) iz += 1;
    if (keys.KeyA || keys.ArrowLeft) ix -= 1;
    if (keys.KeyD || keys.ArrowRight) ix += 1;
    if (pad.on) {
      ix += pad.lx; iz += pad.ly;
      if (Math.abs(pad.rx) > 0.02) P.yaw -= pad.rx * 2.6 * lookSens * dt;
      if (Math.abs(pad.ry) > 0.02) P.pitch = clamp(P.pitch - pad.ry * 1.9 * lookSens * dt, -1.05, 0.9);
    }
  }
  const mag = Math.min(Math.hypot(ix, iz), 1);
  crouchK += ((crouch ? 1 : 0) - crouchK) * Math.min(1, dt * 9);
  const run = !crouch && (mRight || mag > 0.92 || pad.run);

  const fwdX = -Math.sin(P.yaw), fwdZ = -Math.cos(P.yaw);
  const rgtX = Math.cos(P.yaw), rgtZ = -Math.sin(P.yaw);

  let wx = 0, wz = 0;
  if (mag > 0.06) {
    const nx = ix / (Math.hypot(ix, iz) || 1);
    const nz = iz / (Math.hypot(ix, iz) || 1);
    const sp = (run ? 3.4 : 2.0) * (1 - 0.45 * crouchK) * Math.min(mag, 1);
    wx = (fwdX * -nz + rgtX * nx) * sp;
    wz = (fwdZ * -nz + rgtZ * nx) * sp;
  }
  const acc = 9;
  P.vx += (wx - P.vx) * Math.min(1, acc * dt);
  P.vz += (wz - P.vz) * Math.min(1, acc * dt);

  let nx = P.x + P.vx * dt;
  let nz = P.z + P.vz * dt;

  const dist = Math.hypot(nx, nz - 4);
  if (dist > WORLD_R) {
    const k = WORLD_R / dist;
    nx *= k; nz = (nz - 4) * k + 4;
  }
  if (!collide(nx, P.z)) P.x = nx; else P.vx *= 0.2;
  if (!collide(P.x, nz)) P.z = nz; else P.vz *= 0.2;

  const speed = Math.hypot(P.vx, P.vz);
  P.idle += ((speed < 0.25 ? 1 : 0) - P.idle) * Math.min(1, dt * 3);

  P.bob += speed * dt * 2.35;
  const amp = clamp(speed / 2.2, 0, 1.25) * (1 - 0.5 * crouchK);
  const bobY = Math.sin(P.bob * 2) * 0.028 * amp;
  const bobX = Math.cos(P.bob) * 0.018 * amp;
  const bobRoll = Math.sin(P.bob) * 0.014 * amp;

  surfT += dt;
  if (surfT > 0.12) {
    surfT = 0;
    const nowSurf = surfaceAt(P.x, P.z);
    if (nowSurf !== P.surface) {
      P.surface = nowSurf;
    }
  }

  const s = Math.sin(P.bob * 2);
  if (s < 0 && prevStepSin >= 0 && speed > 0.6) stepSound(run, P.surface, crouchK);
  prevStepSin = s;

  if (brushGain) {
    const k = clamp(speed / 2.4, 0, 1.4);
    const tgt = speed > 0.35
      ? (P.surface === 'grass' || P.surface === 'bush' ? 0.07 : 0.02) * k * (0.72 + 0.28 * Math.sin(t * 11.3))
      : 0;
    brushGain.gain.value += (tgt - brushGain.gain.value) * Math.min(1, dt * 7);
    brushFilter.frequency.value = P.surface === 'grass' || P.surface === 'bush' ? 2600 : 1900;
  }

  const swayY = Math.sin(t * 0.63) * 0.012 + Math.sin(t * 1.71 + 1.1) * 0.0055;
  const swayP = Math.sin(t * 0.87 + 2.3) * 0.0095 + Math.sin(t * 2.13) * 0.0035;
  const idleBreath = P.idle * 0.006 * Math.sin(t * 1.5);

  rig.position.set(P.x + bobX, EYE + bobY - (run ? 0.06 : 0) - 0.62 * crouchK, P.z);
  rig.rotation.y = P.yaw + swayY * (0.5 + P.idle * 0.8);
  cam.rotation.x = P.pitch + swayP * (0.5 + P.idle * 0.9) + idleBreath;
  cam.rotation.z = bobRoll + Math.sin(t * 0.41) * 0.006;

  updateDust(dt, P.x, P.z);
  sky.position.set(P.x, 0, P.z);
  if (hangSway) {
    hangSway.rotation.z = Math.sin(t * 0.58) * 0.024 + Math.sin(t * 1.47 + 0.7) * 0.009;
    hangSway.rotation.x = Math.sin(t * 0.43 + 1.3) * 0.016;
  }
  emberMat.emissiveIntensity = 0.55 + 0.26 * Math.sin(t * 1.63) + 0.12 * Math.sin(t * 4.3 + 1.2) + 0.07 * Math.sin(t * 9.1);

  if (swap.active) {
    swap.t += dt;
    const pr = Math.min(1, swap.t / SWAP_SEC);
    if (swapPro) swapPro.style.strokeDashoffset = String(RING_C * (1 - pr));
    if (pr >= 1) {
      swap.active = false;
      P.battery = 1;
      if (swapEl) swapEl.classList.remove('on');
      clickSound();
    }
  }

  if (running && P.flashOn && !swap.active && P.battery > 0) {
    P.battery = Math.max(0, P.battery - dt / BATTERY_SEC);
  }

  const lowBat = P.battery <= 0.1;
  if (lowBat && P.flashOn && !swap.active && P.battery > 0) {
    lowFlickT += dt;
    if (lowFlickT >= lowFlickNext) {
      lowFlickT = 0;
      lowFlickOn = !lowFlickOn;
      lowFlickNext = lowFlickOn ? 0.1 + Math.random() * 0.7 : 0.04 + Math.random() * 0.24;
    }
  } else {
    lowFlickOn = true; lowFlickT = 0; lowFlickNext = 0.3;
  }

  let lightK = 0;
  if (P.flashOn && !swap.active && P.battery > 0) {
    let f = 1 + Math.sin(t * 27.3) * 0.012 + (Math.random() < 0.006 ? -0.22 : 0);
    if (lowBat) f *= lowFlickOn ? 0.45 + 0.35 * Math.random() : 0;
    lightK = f * (0.7 + 0.3 * clamp(P.battery, 0, 1));
  }
  focusK += ((focusOn ? 1 : 0) - focusK) * Math.min(1, dt * 8);
  const fk = focusK * focusK * (3 - 2 * focusK);
  flash.intensity = FLASH_BASE * lightK * (1 - 0.9 * fk);
  focusLight.intensity = 52 * lightK * fk;
  /* узкий луч пробивает дальше: туман перед ним редеет */
  scene.fog.density = Q.fog * (1 - 0.34 * fk);
  focusLight.visible = fk > 0.004;
  spill.intensity = (0.03 + 0.13 * lightK) * (1 - 0.55 * fk);
  monBeamK = lightK * (1 - 0.5 * fk);

  updateQuest(dt, t);

  updateMonster(dt, t);

  audT += dt;
  if (audT > 0.12) {
    audT = 0;
    if (windFilter) windFilter.frequency.value = 340 + 260 * (0.5 + 0.5 * Math.sin(t * 0.19)) + 70 * Math.sin(t * 1.3);
  }

  renderer.render(scene, cam);
  drawGrain(t);

  if (toastT > 0) {
    toastT -= dt;
    if (toastT <= 0 && elToast) elToast.classList.remove('on');
  }
  if (sayT > 0) {
    sayT -= dt;
    if (sayT <= 0 && elSay) elSay.classList.remove('on');
  }

  const now = performance.now();
  hudAcc += dt;
  if (hudAcc > 0.09) {
    hudAcc = 0;
    updateHud(now);
    if (elRec) elRec.style.opacity = (Math.floor(now / 500) % 2) ? '0.25' : '1';
  }

  /* авто-масштаб: режем разрешение, пока не станет 40+ fps */
  /* fps считаем по реальному времени, а не по dt: dt обрезан нулём-пятью */
  qFrames++;
  qSince = (performance.now() - qMark) / 1000;
  if (qSince >= 0.8) {
    const fps = qFrames / qSince;
    qFps = Math.round(fps);
    if (qPref === 'auto') {
      if (fps < 34 && qScale > 0.56) {
        qScale = Math.max(0.55, qScale - 0.14); qApplyRatio(); qStreak = 0; qBad = 0;
      } else if (fps < 26) {
        /* разрешение на дне, а кадров мало — пресет ниже: high -> mid -> low -> min */
        qStreak = 0;
        if (++qBad >= 2) {
          qBad = 0;
          if (!qDemote() && Q.shadow) { Q.shadow = false; applyQuality(); }
        }
      } else if (fps > 55 && qScale < 1) {
        if (++qStreak >= 3) { qScale = Math.min(1, qScale + 0.06); qApplyRatio(); qStreak = 0; }
        qBad = 0;
      } else { qStreak = 0; qBad = 0; }
    }
    if (pauseEl && pauseEl.classList.contains('on')) syncQuality();
    qMark = performance.now(); qFrames = 0; qSince = 0;
  }
}

/* ================= старт ================= */

const startEl = document.getElementById('start');

/* ================= главное меню: доски ================= */
let menuT = 0;
const MP = { x: 7.2, z: 2.6, tx: 0.4, tz: 10.6 };
function menuIdle(dt, t) {
  menuT += Math.min(dt, 0.05);
  const k = menuT;
  P.x = START_POSE.x + Math.sin(k * 0.055) * 1.5 + Math.sin(k * 0.021) * 0.9;
  P.z = START_POSE.z + Math.cos(k * 0.047) * 1.2;
  P.yaw = START_POSE.yaw + Math.sin(k * 0.088) * 0.3 + Math.sin(k * 0.031) * 0.16;
  const por = innerHeight > innerWidth;
  /* меню смотрит на машину у края леса */
  const mx = MP.x + Math.sin(k * 0.05) * 0.55, mz = MP.z + Math.cos(k * 0.043) * 0.4;
  const dx = MP.tx - mx, dz = MP.tz - mz;
  P.x = mx; P.z = mz;
  P.yaw = Math.atan2(-dx, -dz) + Math.sin(k * 0.081) * 0.05 + Math.sin(k * 0.027) * 0.025;
  P.pitch = -0.15 + Math.sin(k * 0.062) * 0.022;
  ambient.intensity = 3.6;
  hemi.intensity = 1.7;
  moon.intensity = 2.1;
  scene.fog.density = Q.fog * 0.55;
  P.battery = 1;
  P.flashOn = true;
  P.idle = 1;
  /* до старта игровой цикл не двигает камеру — ставим её сами и рисуем кадр */
  rig.position.set(P.x, EYE, P.z);
  rig.rotation.set(0, P.yaw, 0);
  cam.rotation.set(P.pitch, 0, 0);
  sky.position.set(P.x, 0, P.z);
  renderer.render(scene, cam);
  drawGrain(t);
}

var planksEl = document.getElementById('planks');
const plankList = planksEl ? Array.from(planksEl.querySelectorAll('.plank')) : [];
let menuSel = 0;
let menuSet = false;

function menuDiffLabel() {
  const sp = planksEl && planksEl.querySelector('.plank[data-a="diff"] span');
  if (sp) sp.textContent = 'уровень: ' + (diff === 'mon' ? 'слендермен' : 'без него');
}
function menuSelect(i) {
  if (!plankList.length) return;
  menuSel = (i + plankList.length) % plankList.length;
  plankList.forEach((p, n) => p.classList.toggle('sel', n === menuSel));
}
function openMenuPanel(kind) {
  if (running) return;
  menuSet = true;
  document.body.classList.add('mset');
  if (kind === 'keys') document.body.classList.add('msetkeys');
  if (pauseEl) pauseEl.classList.add('on');
  const rb = document.getElementById('resume');
  if (rb) rb.textContent = 'назад';
  const pt = document.querySelector('#pause .ptitle');
  if (pt) pt.textContent = 'настройки';
  syncQuality();
  const sc = document.getElementById(kind === 'keys' ? 'keysMouse' : 'segq');
  if (sc && sc.scrollIntoView) { try { sc.scrollIntoView({ block: 'nearest' }); } catch (err) {} }
}
function closeMenuPanel() {
  menuSet = false;
  document.body.classList.remove('mset', 'msetkeys');
  if (pauseEl) pauseEl.classList.remove('on');
  const rb = document.getElementById('resume');
  if (rb) rb.textContent = 'продолжить';
  const pt = document.querySelector('#pause .ptitle');
  if (pt) pt.innerHTML = '<span class="ptbars">\u258c\u258c</span> пауза';
}

if (planksEl) {
  plankList.forEach((p, n) => {
    p.addEventListener('pointerenter', () => { if (!running && !menuSet) menuSelect(n); });
    p.addEventListener('focus', () => menuSelect(n));
    tap(p, () => {
      menuSelect(n);
      const a = p.dataset.a;
      if (a === 'go') begin();
      else if (a === 'diff') { setDiff(diff === 'mon' ? 'peace' : 'mon'); menuDiffLabel(); }
      else if (a === 'set') openMenuPanel('set');
      else if (a === 'keys') openMenuPanel('keys');
    });
  });
  menuSelect(0);
  menuDiffLabel();
  addEventListener('keydown', (e) => {
    if (running || menuSet) return;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); menuSelect(menuSel + 1); }
    else if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); menuSelect(menuSel - 1); }
    else if (e.code === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      const p = plankList[menuSel];
      if (p) tapRun(p);
    }
  });
}
function tapRun(p) {
  const a = p.dataset.a;
  if (a === 'go') begin();
  else if (a === 'diff') { setDiff(diff === 'mon' ? 'peace' : 'mon'); menuDiffLabel(); }
  else if (a === 'set') openMenuPanel('set');
  else if (a === 'keys') openMenuPanel('keys');
}
function goFullscreen() {
  try {
    const d = document.documentElement;
    if (!document.fullscreenElement && d.requestFullscreen) {
      const pr = d.requestFullscreen({ navigationUI: 'hide' });
      if (pr && pr.catch) pr.catch(() => {});
    }
  } catch (e) {}
  try {
    const SB = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
    if (SB) {
      SB.setOverlaysWebView({ overlay: true });
      SB.hide();
    }
  } catch (e) {}
}
document.addEventListener('fullscreenchange', () => setTimeout(() => { resize(); syncCursor(); }, 80));
if (window.visualViewport) window.visualViewport.addEventListener('resize', () => resize());

function begin() {
  if (running) return;
  running = true;
  goFullscreen();
  document.body.classList.remove('menu');
  scene.fog.density = Q.fog; ambient.intensity = 1.0; hemi.intensity = 0.7; moon.intensity = 0.18;
  startEl.classList.add('gone');
  initAudio();
  applyVol();
  if (AC && AC.state === 'suspended') AC.resume();
  tcStart = performance.now();
  lockMouse();
  syncCursor();
  say(INTRO_SAY, 4.6);
}


if (new URLSearchParams(location.search).get('auto') === '1') {
  running = true;
  ambient.intensity = 1.0; hemi.intensity = 0.7; moon.intensity = 0.18;
  document.body.classList.remove('menu');
  startEl.classList.add('gone');
}

applyMode();
clueHud();
window.__dbg = { get qPref() { return qPref; }, get qTier() { return qTier; }, get qScale() { return qScale; }, get qFps() { return qFps; }, get Q() { return Q; }, qDemote, thinWorld, get qBad() { return qBad; }, setQuality, get info() { return renderer.info.render; }, get tris() { return renderer.info.render.triangles; }, setKillCard(v) { killCard = !!v; }, get monArmed() { return monArmed; }, get monDelay() { return monDelay; }, LAYOUTS, applyLayout, get layoutIdx() { return layoutIdx; }, CLUES, CAR, car, takeClue, nearClue, win, trackText, updateQuest,
  get dbgHint() { return [!!elHint, elHint === document.getElementById('hint'), elHint ? elHint.className : 'n/a', paused, ctrlMode]; },
  get clueCount() { return clueCount; }, get won() { return won; },
  get picked() { return CLUES.filter(c => c.taken).length; }, monMat, updateMonster, monSpot, monEdgeAng, MON, mon, startHunt, stalkStart, die, trail, get dead() { return dead; }, PROP_SITES, hangSway,  scene, cam, renderer, flash, THREE, ambient, hemi, moon, sky, trees, bushList, clumps, P, WORLD_R, FOREST_R, grassChunks, coverChunks, fernChunks, bushChunks, treeChunkCount, setCtrl, setCrouch, applyMode, get ctrlMode() { return ctrlMode; }, get ctrlPref() { return ctrlPref; }, get crouch() { return crouch; }, get crouchK() { return crouchK; }, get paused() { return paused; }, get running() { return running; }, swap, startSwap, SWAP_SEC, BATTERY_SEC, get diff() { return diff; }, setDiff, monStep, get vol() { return volLevel; }, setVol, get lightK() { return flash.intensity; },
  setPause, get paused() { return paused; }, get running() { return running; },
  mapEl: MAP, takeMap, toggleMap, get mapOpen() { return mapOpen; }, drawMap,
  pad, pollPad, setFocus, get focusOn() { return focusOn; }, get focusK() { return focusK; },
  focusLight, beginRecharge, abortRecharge, interact, PROP_SITES, CAR, WORLD_R };
frame();
