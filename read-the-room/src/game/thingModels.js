/**
 * Procedural stand-in models for the carriable everyday things (see
 * `src/data/content.json` → `things`). Each builder returns a THREE.Group in
 * real-world metres whose origin is the centre of its base (it rests on y = 0).
 *
 * Things are the "foreign words in the sentence" (art bible §2, Exception):
 * they may be a little more saturated than rooms, but stay muted and worn, and
 * never use pure white or black.
 *
 * Contract for callers:
 *   group.userData.size   = { w, h, d }  bounding box in metres
 *   group.userData.update = (dt, t) => void   only on animated things (goldfish-bowl)
 */
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAL, mat, glow, canvasTexture, textTexture, rng } from '../engine/kit.js';

const FONT = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif';
const HALF = Math.PI / 2;

/** Thing colours: palette hues and neutrals, slightly worn. */
const C = {
  steel: '#A7AEAA',
  chrome: '#C2CAC5',
  darkSteel: '#5A5661',
  brass: '#A8813F',
  brassWorn: '#8F7440',
  wood: '#7A4E26',
  plastic: '#221E27',
  fabric: '#2A2632',
  cream: '#DDD0BD',
  paper: PAL.n.paper,
  ink: PAL.n.ink,
  terracotta: '#A45F35',
  soil: '#3A2A1E',
  leaf: '#3F8A58',
  leafDark: '#2A6644',
  leafYellow: '#B39A4C',
  fish: '#F08A32',
  enamel: '#E2DAD0',
  sock: '#8E8C92',
  shirt: '#DAD6CE',
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Adds a mesh to `parent` and returns it. */
function put(parent, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

/** Lathe from [radius, y] pairs; `smooth` runs the profile through a spline first. */
function lathe(pts, seg = 32, smooth = false) {
  let v = pts.map(([r, y]) => new THREE.Vector2(r, y));
  if (smooth) {
    v = new THREE.SplineCurve(v).getPoints(pts.length * 5);
    for (const p of v) p.x = Math.max(p.x, 0);
  }
  return new THREE.LatheGeometry(v, seg);
}

const cyl = (rTop, rBottom, h, seg = 24, open = false) => new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, open);
const ball = (r, w = 16, h = 12) => new THREE.SphereGeometry(r, w, h);

/** Tube through [x, y, z] points. */
function tube(pts, radius, seg = 24, radial = 10) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  return new THREE.TubeGeometry(curve, seg, radius, radial, false);
}

/** Box with rounded edges (w × h in XY, d along Z), centred. */
function rbox(w, h, d, r) {
  const b = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
  const hw = w / 2 - b, hh = h / 2 - b;
  const s = new THREE.Shape();
  s.moveTo(-hw, -hh); s.lineTo(hw, -hh); s.lineTo(hw, hh); s.lineTo(-hw, hh); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 4 });
  g.center();
  return g;
}

/** Non-square canvas texture (labels, printed cards). */
function rectTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Deterministic speckle for soil, gravel, cloth. */
function speck(ctx, s, seed, n, colors, minR = 0.6, maxR = 2.2) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = colors[(r() * colors.length) | 0];
    ctx.globalAlpha = 0.25 + r() * 0.5;
    ctx.beginPath();
    ctx.arc(r() * s, r() * s, minR + r() * (maxR - minR), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const metal = (color, rough = 0.35, metalness = 0.75) => mat({ color, rough, metal: metalness });

function glass(color = '#CFE0D8', opacity = 0.22) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08,
    transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
  });
}

/**
 * Wraps the built parts so the origin is the centre of the base, turns on
 * shadows and records the bounding box.
 */
function finish(inner, id) {
  const g = new THREE.Group();
  g.name = `thing:${id}`;
  g.add(inner);
  inner.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(inner, true);
  inner.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const mm = (v) => Math.round(v * 1000) / 1000;
  g.userData.size = { w: mm(box.max.x - box.min.x), h: mm(box.max.y - box.min.y), d: mm(box.max.z - box.min.z) };
  g.userData.thingId = id;
  return g;
}

/* ------------------------------------------------------------------ */
/* keys                                                                */
/* ------------------------------------------------------------------ */

function keyShape(len, seed, holeOnly = false) {
  const r = rng(seed);
  const R = holeOnly ? 0.0124 : 0.011, a = 0.33;
  const s = new THREE.Shape();
  if (holeOnly) {
    s.absarc(0, 0, R, 0, Math.PI * 2, false);
  } else {
    s.absarc(0, 0, R, -HALF + a, Math.PI * 1.5 - a, false);
    s.lineTo(-0.0035, -len + 0.005); s.lineTo(-0.001, -len); s.lineTo(0.0035, -len + 0.003);
    for (let y = -len + 0.006; y < -0.017; y += 0.003) { s.lineTo(0.0012 + r() * 0.002, y); s.lineTo(0.0035, y + 0.0015); }
    s.lineTo(0.0035, -0.0104);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0.004, holeOnly ? 0.0034 : 0.003, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function buildKeys() {
  const g = new THREE.Group();
  const steel = metal(C.steel, 0.4, 0.8);
  const ringZ = -0.012, RR = 0.014;
  put(g, new THREE.TorusGeometry(RR, 0.0011, 8, 40), steel, 0, 0.0045, ringZ, HALF, 0, 0);

  const keys = [
    { ang: -0.55, len: 0.047, m: metal(C.brass, 0.42), y: 0 },
    { ang: 0.05, len: 0.052, m: metal(C.brassWorn, 0.5, 0.7), y: 0.0021 },
    { ang: 0.62, len: 0.044, m: metal(C.steel, 0.45, 0.8), y: 0.0042 },
  ];
  keys.forEach((k, i) => {
    const p = new THREE.Group();
    p.position.set(RR * Math.sin(k.ang), k.y, ringZ + RR * Math.cos(k.ang));
    p.rotation.y = k.ang;
    g.add(p);
    const geo = new THREE.ExtrudeGeometry(keyShape(k.len, 31 + i), { depth: 0.002, bevelEnabled: false, curveSegments: 20 });
    put(p, geo, k.m, 0, 0, 0.004, -HALF, 0, 0);
    if (i === 1) { // rubber cap on the front-door key
      const cap = new THREE.ExtrudeGeometry(keyShape(0, 1, true), { depth: 0.0032, bevelEnabled: false, curveSegments: 24 });
      put(p, cap, mat({ color: PAL.green.mid, rough: 0.7 }), 0, -0.0006, 0.004, -HALF, 0, 0);
    }
  });

  // tag on two chain links
  const t = new THREE.Group();
  const ta = Math.PI + 0.45;
  t.position.set(RR * Math.sin(ta), 0, ringZ + RR * Math.cos(ta));
  t.rotation.y = ta;
  g.add(t);
  put(t, new THREE.TorusGeometry(0.0035, 0.0007, 6, 20), steel, 0, 0.0045, 0.003, HALF, 0, 0);
  put(t, new THREE.TorusGeometry(0.0035, 0.0007, 6, 20), steel, 0, 0.0045, 0.0085, 0, HALF, 0);
  put(t, rbox(0.024, 0.04, 0.003, 0.0012), mat({ color: PAL.orange.mid, rough: 0.45, metal: 0.05 }), 0, 0.0015, 0.031, -HALF, 0, 0);
  const label = textTexture([{ text: '家', size: 84, color: C.ink }], { w: 128, h: 160, bg: C.paper });
  put(t, new THREE.PlaneGeometry(0.017, 0.022), mat({ map: label, rough: 0.9 }), 0, 0.0031, 0.033, -HALF, 0, 0);
  put(t, new THREE.TorusGeometry(0.0022, 0.0006, 6, 16), metal(C.brass, 0.4), 0, 0.0031, 0.0155, HALF, 0, 0);
  return g;
}

/* ------------------------------------------------------------------ */
/* umbrella (furled, lying on its side along X)                        */
/* ------------------------------------------------------------------ */

function buildUmbrella() {
  const g = new THREE.Group();
  const u = new THREE.Group(); // built upright along +Y, then laid down
  u.rotation.z = -HALF;
  g.add(u);
  const fabric = mat({ color: C.fabric, rough: 0.58 });
  const steel = metal(C.steel, 0.4, 0.8);
  const wood = mat({ color: C.wood, rough: 0.5 });

  const canopy = lathe([[0.004, -0.37], [0.010, -0.36], [0.014, -0.25], [0.019, -0.10], [0.024, 0.03], [0.028, 0.12], [0.027, 0.16], [0.018, 0.185], [0.008, 0.20]], 40, true);
  const p = canopy.attributes.position;
  for (let i = 0; i < p.count; i++) { // spiral pleats of the furled cloth
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.09 * Math.cos(8 * Math.atan2(z, x) + y * 9);
    p.setXYZ(i, x * k, y, z * k);
  }
  canopy.computeVertexNormals();
  put(u, canopy, fabric);

  put(u, cyl(0.0035, 0.0045, 0.06, 12), steel, 0, -0.39, 0); // ferrule
  put(u, cyl(0.005, 0.005, 0.008, 12), mat({ color: C.plastic, rough: 0.5 }), 0, -0.416, 0);
  put(u, cyl(0.0262, 0.0252, 0.018, 24, true), mat({ color: '#35303F', rough: 0.7 }), 0, 0.04, 0); // tie strap
  put(u, ball(0.004, 10, 8), metal(C.chrome, 0.3), 0, 0.04, 0.0265);
  for (let i = 0; i < 6; i++) { // rib tips
    const a = (i / 6) * Math.PI * 2 + 0.3;
    put(u, ball(0.003, 8, 6), steel, Math.cos(a) * 0.027, 0.168, Math.sin(a) * 0.027);
  }
  put(u, cyl(0.004, 0.004, 0.09, 10), steel, 0, 0.235, 0); // shaft
  put(u, cyl(0.013, 0.012, 0.012, 16), metal(C.brass, 0.4), 0, 0.272, 0);
  const hook = [[0, 0.27, 0], [0, 0.32, 0], [0, 0.36, 0]];
  for (let d = 15; d <= 200; d += 15) {
    const a = (d * Math.PI) / 180;
    hook.push([0, 0.375 + 0.035 * Math.sin(a), 0.035 - 0.035 * Math.cos(a)]);
  }
  put(u, tube(hook, 0.011, 48, 12), wood);
  const end = hook[hook.length - 1];
  put(u, ball(0.011, 12, 10), wood, end[0], end[1], end[2]);
  return g;
}

/* ------------------------------------------------------------------ */
/* kettle                                                              */
/* ------------------------------------------------------------------ */

function buildKettle() {
  const g = new THREE.Group();
  const steel = metal(C.steel, 0.32, 0.8);
  const black = mat({ color: C.plastic, rough: 0.5 });
  put(g, cyl(0.076, 0.078, 0.018, 36), black, 0, 0.009, 0);
  put(g, lathe([[0.071, 0.018], [0.073, 0.03], [0.071, 0.08], [0.064, 0.14], [0.057, 0.185], [0.055, 0.19]], 40, true), steel);
  put(g, new THREE.TorusGeometry(0.055, 0.002, 8, 40), steel, 0, 0.19, 0, HALF, 0, 0);
  put(g, lathe([[0.055, 0.19], [0.05, 0.198], [0.03, 0.204], [0, 0.206]], 40, true), metal(C.chrome, 0.28, 0.8));
  put(g, cyl(0.009, 0.012, 0.014, 16), black, 0, 0.213, 0);
  put(g, cyl(0.010, 0.02, 0.045, 16), steel, 0.062, 0.17, 0, 0, 0, -0.9); // spout
  put(g, tube([[-0.055, 0.185, 0], [-0.085, 0.19, 0], [-0.108, 0.165, 0], [-0.11, 0.10, 0], [-0.095, 0.05, 0], [-0.068, 0.04, 0]], 0.009, 32, 10), black);
  put(g, new THREE.BoxGeometry(0.03, 0.014, 0.022), black, -0.06, 0.186, 0);
  put(g, new THREE.BoxGeometry(0.012, 0.06, 0.004), mat({ color: PAL.green.deep, rough: 0.2, opacity: 0.75 }), 0, 0.085, 0.0685); // water gauge
  put(g, new THREE.BoxGeometry(0.02, 0.012, 0.016), black, -0.078, 0.034, 0);
  put(g, ball(0.003, 8, 6), glow(PAL.orange.glow, 2), -0.089, 0.034, 0); // pilot light
  put(g, cyl(0.0736, 0.0738, 0.006, 40, true), mat({ color: C.paper, rough: 0.9, opacity: 0.3 }), 0, 0.036, 0); // limescale tide mark
  return g;
}

/* ------------------------------------------------------------------ */
/* single sock (lying flat)                                            */
/* ------------------------------------------------------------------ */

function buildSock() {
  const g = new THREE.Group();
  const f = new THREE.Group(); // flattened: an empty sock is not round
  f.scale.y = 0.36;
  g.add(f);
  const knit = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = C.sock; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(37,45,41,0.22)';
    for (let i = 0; i < 16; i++) ctx.fillRect(0, i * 8, s, 2);
    speck(ctx, s, 41, 260, [C.paper, PAL.n.concrete], 0.4, 1.1);
  }, [10, 6]);
  const body = mat({ map: knit, rough: 0.95 });
  const dark = mat({ color: '#6B6971', rough: 0.95 });
  const stripe = mat({ color: PAL.green.mid, rough: 0.95 });
  const R = 0.036;
  put(f, tube([[0, 0, -0.14], [0, 0, -0.05], [0.012, 0, -0.005], [0.045, 0, 0.022], [0.10, 0, 0.03], [0.135, 0, 0.03]], R, 40, 16), body);
  put(f, cyl(0.039, 0.039, 0.034, 24, true), dark, 0, 0, -0.125, HALF, 0, 0); // ribbed cuff
  put(f, new THREE.CircleGeometry(0.036, 24), mat({ color: '#4A4850', rough: 1 }), 0, 0, -0.1415, 0, Math.PI, 0);
  put(f, cyl(0.0372, 0.0372, 0.007, 24, true), stripe, 0, 0, -0.098, HALF, 0, 0);
  put(f, cyl(0.0372, 0.0372, 0.004, 24, true), stripe, 0, 0, -0.087, HALF, 0, 0);
  const toe = put(f, ball(R, 20, 14), dark, 0.135, 0, 0.03);
  toe.scale.set(1.15, 1.02, 1.02);
  const heel = put(f, ball(0.034, 18, 12), dark, -0.004, 0, 0.012);
  heel.scale.set(1, 1.04, 1);
  put(f, new THREE.BoxGeometry(0.012, 0.004, 0.006), mat({ color: C.paper, rough: 0.9 }), 0.036, 0.0, -0.118); // woven label
  return g;
}

/* ------------------------------------------------------------------ */
/* goldfish bowl                                                       */
/* ------------------------------------------------------------------ */

function buildGoldfishBowl() {
  const g = new THREE.Group();
  const bowl = put(g, lathe([[0, 0], [0.05, 0], [0.075, 0.012], [0.10, 0.045], [0.11, 0.09], [0.10, 0.135], [0.082, 0.165], [0.07, 0.18], [0.074, 0.19]], 48, true), glass('#D3E4DC', 0.2));
  bowl.renderOrder = 3;
  put(g, new THREE.TorusGeometry(0.074, 0.003, 8, 48), glass('#D3E4DC', 0.45), 0, 0.19, 0, HALF, 0, 0).renderOrder = 3;

  const waterMat = new THREE.MeshPhysicalMaterial({ color: '#9FCDB8', roughness: 0.05, transparent: true, opacity: 0.26, depthWrite: false });
  const waterPts = new THREE.SplineCurve([[0.048, 0.004], [0.072, 0.015], [0.096, 0.047], [0.106, 0.09], [0.097, 0.135]].map((q) => new THREE.Vector2(q[0], q[1]))).getPoints(20);
  put(g, new THREE.LatheGeometry([new THREE.Vector2(0, 0.004), ...waterPts, new THREE.Vector2(0, 0.135)], 48), waterMat).renderOrder = 1;
  const surf = put(g, new THREE.CircleGeometry(0.097, 48), mat({ color: '#C4E3D5', rough: 0.1, opacity: 0.35, side: THREE.DoubleSide }), 0, 0.1352, 0, -HALF, 0, 0);
  surf.material.depthWrite = false; surf.renderOrder = 2;
  put(g, new THREE.TorusGeometry(0.0995, 0.0012, 6, 48), mat({ color: C.paper, rough: 0.9, opacity: 0.55 }), 0, 0.137, 0, HALF, 0, 0); // limescale line

  const gravelTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = PAL.n.putty; ctx.fillRect(0, 0, s, s);
    speck(ctx, s, 5, 500, [C.paper, PAL.n.concrete, PAL.orange.mid, PAL.n.tile], 1.5, 4);
  }, [3, 2]);
  const gravel = put(g, ball(0.07, 28, 12), mat({ map: gravelTex, rough: 0.9 }), 0, 0.016, 0);
  gravel.scale.y = 0.2;
  const peb = [[0.03, 0.01, 0.009, PAL.n.concrete], [-0.02, -0.035, 0.007, PAL.n.tile], [-0.04, 0.02, 0.008, PAL.n.putty]];
  for (const [x, z, r, c] of peb) put(g, ball(r, 10, 8), mat({ color: c, rough: 0.7 }), x, 0.03, z).scale.y = 0.7;
  const weed = mat({ color: C.leaf, rough: 0.6 });
  put(g, tube([[-0.035, 0.028, -0.02], [-0.03, 0.06, -0.025], [-0.04, 0.09, -0.018], [-0.034, 0.118, -0.026]], 0.0025, 16, 6), weed);
  put(g, tube([[-0.03, 0.028, -0.03], [-0.04, 0.05, -0.036], [-0.032, 0.075, -0.04], [-0.042, 0.097, -0.036]], 0.002, 16, 6), mat({ color: C.leafDark, rough: 0.6 }));

  // the fish: head toward +X in its own space
  const fish = new THREE.Group();
  g.add(fish);
  const skin = mat({ color: C.fish, rough: 0.4, emissive: PAL.orange.deep, emissiveIntensity: 0.35 });
  const fin = mat({ color: PAL.orange.glow, rough: 0.5, opacity: 0.85, side: THREE.DoubleSide, emissive: PAL.orange.deep, emissiveIntensity: 0.3 });
  put(fish, ball(0.014, 18, 14), skin).scale.set(2, 1, 0.75);
  const tail = new THREE.Group();
  tail.position.x = -0.025;
  fish.add(tail);
  const ts = new THREE.Shape();
  ts.moveTo(0.003, 0); ts.lineTo(-0.024, 0.017); ts.lineTo(-0.017, 0); ts.lineTo(-0.024, -0.017); ts.closePath();
  put(tail, new THREE.ShapeGeometry(ts), fin);
  const ds = new THREE.Shape();
  ds.moveTo(-0.012, 0.011); ds.lineTo(0.01, 0.012); ds.lineTo(-0.015, 0.025); ds.closePath();
  put(fish, new THREE.ShapeGeometry(ds), fin);
  const eye = mat({ color: C.ink, rough: 0.2 });
  put(fish, ball(0.0022, 8, 6), eye, 0.019, 0.003, 0.0078);
  put(fish, ball(0.0022, 8, 6), eye, 0.019, 0.003, -0.0078);
  const finL = put(fish, new THREE.CircleGeometry(0.007, 10), fin, 0.006, -0.006, 0.0105, 0.9, 0, -0.5);
  const finR = put(fish, new THREE.CircleGeometry(0.007, 10), fin, 0.006, -0.006, -0.0105, -0.9, 0, -0.5);

  const swim = (dt, t) => {
    const a = t * 0.55;
    fish.position.set(Math.cos(a) * 0.05, 0.078 + Math.sin(t * 0.9) * 0.014, Math.sin(a) * 0.05);
    fish.rotation.y = -(a + HALF) + Math.sin(t * 6) * 0.08;
    tail.rotation.y = Math.sin(t * 6) * 0.55;
    finL.rotation.x = 0.9 + Math.sin(t * 9) * 0.3;
    finR.rotation.x = -0.9 - Math.sin(t * 9) * 0.3;
  };
  swim(0, 0);
  g.userData.swim = swim;
  return g;
}

/* ------------------------------------------------------------------ */
/* alarm clock (twin bell, hands at 03:47)                             */
/* ------------------------------------------------------------------ */

function buildAlarmClock() {
  const g = new THREE.Group();
  const R = 0.044, cy = R + 0.012;
  const enamel = mat({ color: '#3F8262', rough: 0.35, metal: 0.15 });
  const chrome = metal(C.chrome, 0.28, 0.8);
  const brass = metal(C.brass, 0.4);

  const dial = canvasTexture(256, (ctx, s) => {
    const c = s / 2;
    ctx.fillStyle = '#E4D8C4'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = C.ink;
    for (let i = 0; i < 60; i++) {
      ctx.save(); ctx.translate(c, c); ctx.rotate((i / 60) * Math.PI * 2);
      if (i % 5 === 0) ctx.fillRect(-1.5, -s * 0.47, 3, 9); else ctx.fillRect(-0.6, -s * 0.47, 1.2, 5);
      ctx.restore();
    }
    ctx.font = `600 ${Math.round(s * 0.105)}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const a = (n / 12) * Math.PI * 2;
      ctx.fillText(String(n), c + Math.sin(a) * s * 0.36, c - Math.cos(a) * s * 0.36);
    }
    const hand = (turn, len, w, color, back = 8) => {
      ctx.save(); ctx.translate(c, c); ctx.rotate(turn * Math.PI * 2);
      ctx.fillStyle = color; ctx.fillRect(-w / 2, -len, w, len + back);
      ctx.restore();
    };
    hand(5.5 / 12, s * 0.17, 2.5, PAL.orange.mid, 0); // alarm hand: the first train
    hand((3 + 47 / 60) / 12, s * 0.24, 7, C.ink); // 03
    hand(47 / 60, s * 0.37, 4.5, C.ink, 12); // :47
    ctx.fillStyle = PAL.n.concrete;
    ctx.beginPath(); ctx.arc(c, c, 6, 0, Math.PI * 2); ctx.fill();
  });

  put(g, cyl(R, R, 0.04, 40), enamel, 0, cy, 0, HALF, 0, 0);
  put(g, cyl(R - 0.004, R - 0.004, 0.004, 32), metal(C.darkSteel, 0.5, 0.6), 0, cy, -0.021, HALF, 0, 0);
  put(g, new THREE.TorusGeometry(R, 0.004, 10, 48), chrome, 0, cy, 0.02);
  put(g, new THREE.CircleGeometry(R - 0.003, 40), mat({ map: dial, rough: 0.8 }), 0, cy, 0.0206);
  put(g, new THREE.CircleGeometry(R - 0.002, 40), glass('#DCE8E2', 0.14), 0, cy, 0.0236);
  put(g, new THREE.BoxGeometry(0.014, 0.006, 0.008), brass, 0.014, cy - 0.01, -0.027); // winding key
  put(g, cyl(0.004, 0.004, 0.008, 10), brass, -0.017, cy + 0.012, -0.026, HALF, 0, 0);

  const bellGeo = new THREE.SphereGeometry(0.018, 24, 10, 0, Math.PI * 2, 0, HALF);
  const bellMat = metal(C.chrome, 0.26, 0.8);
  bellMat.side = THREE.DoubleSide;
  for (const s of [-1, 1]) {
    const a = 0.55 * s;
    const p = new THREE.Group();
    p.position.set(Math.sin(a) * R, cy + Math.cos(a) * R, 0);
    p.rotation.z = -a;
    g.add(p);
    put(p, cyl(0.003, 0.003, 0.014, 8), chrome, 0, 0.007, 0);
    put(p, bellGeo, bellMat, 0, 0.012, 0);
    put(p, ball(0.004, 10, 8), brass, 0, 0.032, 0);
    // legs and feet
    put(g, cyl(0.003, 0.003, 0.0173, 8), chrome, 0.0294 * s, 0.01235, 0, 0, 0, 0.559 * s);
    put(g, ball(0.005, 10, 8), chrome, 0.034 * s, 0.005, 0);
  }
  const handle = put(g, new THREE.TorusGeometry(0.0397, 0.0025, 8, 28, Math.PI), chrome, 0, cy + 0.0648, 0);
  handle.scale.y = 0.6;
  put(g, cyl(0.0015, 0.0015, 0.016, 6), chrome, 0, cy + R + 0.008, 0); // hammer
  put(g, cyl(0.004, 0.004, 0.012, 10), brass, 0, cy + R + 0.017, 0, 0, 0, HALF);
  return g;
}

/* ------------------------------------------------------------------ */
/* cup noodles                                                         */
/* ------------------------------------------------------------------ */

function buildCupNoodles() {
  const g = new THREE.Group();
  const label = rectTexture(1024, 384, (ctx, w, h) => {
    ctx.fillStyle = '#E3D6C4'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PAL.orange.mid; ctx.fillRect(0, 0, w, 58);
    ctx.fillStyle = PAL.orange.deep; ctx.fillRect(0, h - 52, w, 52);
    ctx.fillStyle = PAL.green.mid; ctx.fillRect(0, 58, w, 8);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.orange.mid; ctx.font = `800 150px ${FONT}`; ctx.fillText('杯面', w / 2, 170);
    ctx.fillStyle = C.ink; ctx.font = `600 40px ${FONT}`; ctx.fillText('CUP NOODLES', w / 2, 268);
    ctx.fillStyle = PAL.n.concrete; ctx.font = `500 30px ${FONT}`; ctx.fillText('三分钟 · 一人份', w / 2, 308);
    ctx.fillStyle = 'rgba(81,75,88,0.55)'; // back-of-pack small print
    for (const x0 of [40, 800]) for (let i = 0; i < 9; i++) ctx.fillRect(x0, 96 + i * 22, 130 + ((i * 37) % 60), 5);
    ctx.fillStyle = 'rgba(234,223,215,0.16)'; ctx.fillRect(0, 0, w, h); // sun-faded
  });
  const rAt = (y) => 0.035 + (0.013 * (y - 0.004)) / 0.1;
  put(g, cyl(0.035, 0.034, 0.004, 40), mat({ color: C.cream, rough: 0.8 }), 0, 0.002, 0);
  put(g, cyl(0.048, 0.035, 0.1, 48, true), mat({ map: label, rough: 0.75 }), 0, 0.054, 0, 0, Math.PI, 0);
  put(g, new THREE.TorusGeometry(rAt(0.086) + 0.0004, 0.0011, 6, 48), mat({ color: C.cream, rough: 0.75 }), 0, 0.086, 0, HALF, 0, 0);
  put(g, new THREE.TorusGeometry(0.048, 0.0022, 8, 48), mat({ color: C.cream, rough: 0.7 }), 0, 0.103, 0, HALF, 0, 0);
  const foil = metal('#B9BDB6', 0.5, 0.7);
  put(g, cyl(0.0495, 0.0495, 0.002, 48), foil, 0, 0.1055, 0);
  put(g, cyl(0.0502, 0.0496, 0.006, 48, true), foil, 0, 0.1025, 0);
  const lidTex = textTexture([{ text: '杯面', size: 92, color: PAL.orange.mid, weight: 800 }, { text: '请沿此处撕开', size: 26, color: PAL.n.concrete }], { w: 256, h: 256, bg: '#D9D2C6' });
  put(g, new THREE.CircleGeometry(0.044, 40), mat({ map: lidTex, rough: 0.55, metal: 0.3 }), 0, 0.1067, 0, -HALF, 0, 0);
  put(g, new THREE.BoxGeometry(0.018, 0.001, 0.014), foil, 0.056, 0.1075, 0, 0, 0, 0.3); // pull tab
  const sticker = textTexture([{ text: '特价', size: 40, color: C.ink, weight: 800 }], { w: 128, h: 64, bg: PAL.orange.bright });
  put(g, new THREE.CylinderGeometry(rAt(0.056) + 0.0004, rAt(0.036) + 0.0004, 0.02, 10, 1, true, 0.62, 0.5), mat({ map: sticker, rough: 0.6 }), 0, 0.046, 0);
  return g;
}

/* ------------------------------------------------------------------ */
/* potted plant (leggy pothos leaning toward +X)                       */
/* ------------------------------------------------------------------ */

function buildPottedPlant() {
  const g = new THREE.Group();
  const terra = mat({ color: C.terracotta, rough: 0.92, side: THREE.DoubleSide });
  put(g, lathe([[0, 0], [0.055, 0], [0.062, 0.004], [0.066, 0.012], [0.062, 0.012], [0.056, 0.006], [0, 0.006]], 40), terra);
  put(g, lathe([[0, 0.006], [0.044, 0.006], [0.046, 0.008], [0.062, 0.092], [0.066, 0.094], [0.068, 0.112], [0.062, 0.112], [0.060, 0.098]], 40), terra);
  const soilTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = C.soil; ctx.fillRect(0, 0, s, s);
    speck(ctx, s, 9, 420, [PAL.n.ink, PAL.orange.deep, PAL.n.putty], 0.8, 2.6);
  });
  put(g, new THREE.CircleGeometry(0.061, 32), mat({ map: soilTex, rough: 1 }), 0, 0.102, 0, -HALF, 0, 0);
  put(g, ball(0.006, 8, 6), mat({ color: '#C48A62', rough: 0.95 }), 0.05, 0.108, 0.044).scale.set(1.4, 0.8, 0.7); // chipped rim

  const ls = new THREE.Shape();
  ls.moveTo(0, 0);
  ls.bezierCurveTo(0.03, -0.006, 0.03, 0.035, 0, 0.056);
  ls.bezierCurveTo(-0.03, 0.035, -0.03, -0.006, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(ls, 10);
  const lp = leafGeo.attributes.position;
  for (let i = 0; i < lp.count; i++) { // cup the blade and curl the tip
    const x = lp.getX(i), y = lp.getY(i);
    lp.setZ(i, 7 * x * x - 2.5 * y * y);
  }
  leafGeo.computeVertexNormals();
  const leafMats = [C.leaf, C.leafDark, '#4C9566', C.leafYellow].map((c) => mat({ color: c, rough: 0.55, side: THREE.DoubleSide }));
  const stemMat = mat({ color: '#5E8A4E', rough: 0.7 });

  const stems = [
    [[0, 0.10, 0], [0.01, 0.18, 0.01], [0.05, 0.27, 0], [0.11, 0.34, -0.01]],
    [[0.01, 0.10, 0.015], [0, 0.16, 0.04], [0.04, 0.22, 0.07], [0.10, 0.25, 0.085]],
    [[-0.01, 0.10, -0.01], [-0.02, 0.17, -0.03], [0.02, 0.25, -0.06], [0.08, 0.30, -0.07]],
    [[0.015, 0.10, -0.005], [0.06, 0.14, 0], [0.10, 0.135, 0.01], [0.13, 0.11, 0.015]],
    [[-0.015, 0.10, 0.005], [-0.04, 0.15, 0.01], [-0.05, 0.21, 0], [-0.03, 0.27, -0.01]],
  ];
  const r = rng(77);
  const at = new THREE.Vector3();
  let n = 0;
  stems.forEach((pts, si) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(q[0], q[1], q[2])));
    put(g, new THREE.TubeGeometry(curve, 20, 0.0022, 6, false), stemMat);
    const stops = si === 0 ? [0.3, 0.5, 0.75, 1] : [0.45, 0.72, 1];
    for (const t of stops) {
      curve.getPoint(t, at);
      const yellow = n === 4 || n === 11;
      const leaf = put(g, leafGeo, leafMats[yellow ? 3 : n % 3], at.x, at.y, at.z);
      leaf.rotation.order = 'YXZ';
      leaf.rotation.y = (t === 1 ? HALF : 0) + (r() - 0.5) * 2.4 + (n % 2 ? 1.2 : -1.2) * (t === 1 ? 0.2 : 1);
      leaf.rotation.x = 1.1 + r() * 0.6;
      leaf.scale.setScalar((yellow ? 0.75 : 0.8) + r() * 0.3);
      n++;
    }
  });
  return g;
}

/* ------------------------------------------------------------------ */
/* radio                                                               */
/* ------------------------------------------------------------------ */

function buildRadio() {
  const g = new THREE.Group();
  const shell = mat({ color: '#4A3A5E', rough: 0.55, metal: 0.05 });
  const chrome = metal(C.chrome, 0.3, 0.8);
  const knob = mat({ color: C.plastic, rough: 0.45 });
  put(g, rbox(0.17, 0.10, 0.046, 0.006), shell, 0, 0.053, 0);
  for (const s of [-1, 1]) put(g, new THREE.BoxGeometry(0.02, 0.003, 0.03), knob, 0.06 * s, 0.0015, 0);
  put(g, new THREE.BoxGeometry(0.158, 0.088, 0.002), mat({ color: '#CFC3B2', rough: 0.5 }), 0, 0.053, 0.0228);
  const cloth = canvasTexture(64, (ctx, s) => {
    ctx.fillStyle = PAL.n.putty; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(18,15,21,0.45)';
    for (let i = 0; i < 8; i++) { ctx.fillRect(i * 8, 0, 2, s); ctx.fillRect(0, i * 8, s, 2); }
    ctx.fillStyle = 'rgba(174,103,41,0.25)';
    for (let i = 0; i < 8; i += 2) ctx.fillRect(0, i * 8 + 3, s, 2);
  }, [7, 6]);
  put(g, new THREE.BoxGeometry(0.088, 0.074, 0.0016), mat({ map: cloth, rough: 1 }), -0.03, 0.053, 0.0242);
  put(g, new THREE.BoxGeometry(0.002, 0.08, 0.002), chrome, 0.018, 0.053, 0.0244);

  const scale = rectTexture(256, 80, (ctx, w, h) => {
    ctx.fillStyle = '#2C6A48'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#F4FFF8';
    for (let i = 0; i <= 24; i++) ctx.fillRect(12 + i * 9.6, i % 4 === 0 ? 40 : 52, 2, i % 4 === 0 ? 30 : 18);
    ctx.font = `600 22px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ['54', '70', '90', '120', '160'].forEach((s, i) => ctx.fillText(s, 30 + i * 49, 20));
  });
  put(g, new THREE.BoxGeometry(0.052, 0.016, 0.002), mat({ color: C.ink, rough: 0.3, emissive: PAL.green.glow, emissiveMap: scale, emissiveIntensity: 2.2 }), 0.05, 0.078, 0.0244); // lit dial
  put(g, new THREE.BoxGeometry(0.001, 0.014, 0.001), mat({ color: PAL.orange.bright, emissive: PAL.orange.bright, emissiveIntensity: 1.2 }), 0.058, 0.078, 0.0258);
  for (const x of [0.036, 0.064]) {
    put(g, cyl(0.011, 0.011, 0.008, 24), knob, x, 0.046, 0.0272, HALF, 0, 0);
    put(g, cyl(0.007, 0.007, 0.002, 20), chrome, x, 0.046, 0.0318, HALF, 0, 0);
  }
  put(g, new THREE.BoxGeometry(0.02, 0.006, 0.004), knob, 0.05, 0.022, 0.0252);
  put(g, new THREE.BoxGeometry(0.03, 0.007, 0.001), metal(C.brass, 0.4), -0.03, 0.0135, 0.0245);

  // bent telescopic antenna
  put(g, cyl(0.005, 0.005, 0.006, 12), chrome, -0.07, 0.105, -0.012);
  const a1 = new THREE.Group();
  a1.position.set(-0.07, 0.106, -0.012); a1.rotation.set(-0.1, 0, -0.5);
  g.add(a1);
  put(a1, cyl(0.0026, 0.0026, 0.08, 8), chrome, 0, 0.04, 0);
  const a2 = new THREE.Group();
  a2.position.y = 0.08; a2.rotation.z = 0.75; // the bend
  a1.add(a2);
  put(a2, cyl(0.002, 0.002, 0.07, 8), chrome, 0, 0.035, 0);
  put(a2, cyl(0.0014, 0.0014, 0.055, 8), chrome, 0, 0.0975, 0);
  put(a2, ball(0.003, 8, 6), chrome, 0, 0.127, 0);
  return g;
}

/* ------------------------------------------------------------------ */
/* bicycle bell                                                        */
/* ------------------------------------------------------------------ */

function buildBicycleBell() {
  const g = new THREE.Group();
  const chrome = metal(C.chrome, 0.22, 0.85);
  chrome.side = THREE.DoubleSide;
  const steel = metal(C.steel, 0.45, 0.8);
  const black = mat({ color: C.plastic, rough: 0.5 });
  put(g, new THREE.TorusGeometry(0.0125, 0.002, 8, 32), steel, 0, 0.0145, 0); // handlebar clamp
  put(g, new THREE.BoxGeometry(0.006, 0.008, 0.008), steel, -0.0155, 0.0145, 0);
  put(g, cyl(0.0018, 0.0018, 0.012, 8), steel, -0.0165, 0.0145, 0);
  put(g, cyl(0.003, 0.003, 0.003, 6), steel, -0.0165, 0.009, 0);
  put(g, new THREE.BoxGeometry(0.014, 0.006, 0.012), black, 0, 0.031, 0);
  put(g, cyl(0.025, 0.024, 0.007, 32), black, 0, 0.0365, 0);
  const y0 = 0.038;
  put(g, lathe([[0.029, 0], [0.0295, 0.004], [0.028, 0.012], [0.023, 0.021], [0.014, 0.027], [0.004, 0.0297], [0, 0.03]], 40, true), chrome, 0, y0, 0);
  put(g, new THREE.TorusGeometry(0.029, 0.0012, 6, 40), chrome, 0, y0 + 0.0008, 0, HALF, 0, 0);
  put(g, cyl(0.005, 0.0055, 0.003, 12), metal(C.brass, 0.4), 0, y0 + 0.031, 0);
  const lever = new THREE.Group();
  lever.rotation.y = 0.5;
  g.add(lever);
  put(lever, new THREE.BoxGeometry(0.022, 0.003, 0.006), steel, 0.034, 0.0365, 0);
  put(lever, cyl(0.007, 0.007, 0.003, 16), black, 0.047, 0.0365, 0);
  const rust = mat({ color: PAL.orange.deep, rough: 0.95 });
  const spots = [[0.9, 0.0275, 0.013, 0.0024], [2.7, 0.0235, 0.021, 0.002], [4.4, 0.0288, 0.008, 0.0022]];
  for (const [a, r, y, s] of spots) put(g, ball(s, 8, 6), rust, Math.cos(a) * r, y0 + y, Math.sin(a) * r);
  return g;
}

/* ------------------------------------------------------------------ */
/* damp shirt (loosely folded)                                         */
/* ------------------------------------------------------------------ */

/** Height of the cloth wrinkles at (x, z). */
const wrinkle = (x, z) => 0.005 * Math.sin(x * 38 + 1) * Math.cos(z * 27) + 0.003 * Math.sin(z * 61 + x * 17);

/** A soft folded layer: flat underneath, wrinkled and rounded off on top. */
function clothLayer(w, h, d) {
  const geo = new THREE.BoxGeometry(w, h, d, 28, 2, 22);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (y <= 0) continue;
    const edge = Math.max(Math.abs(x) / (w / 2), Math.abs(z) / (d / 2));
    p.setY(i, y + wrinkle(x, z) * (1 - edge ** 8) - h * 0.4 * edge ** 6);
  }
  geo.computeVertexNormals();
  return geo;
}

/** A thin strip that follows the wrinkles (geometry already in shirt space). */
function draped(w, t, d, x, y, z) {
  const geo = new THREE.BoxGeometry(w, t, d, 4, 1, 20);
  geo.translate(x, y, z);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + wrinkle(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  return geo;
}

function buildDampShirt() {
  const g = new THREE.Group();
  const damp = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = C.shirt; ctx.fillRect(0, 0, s, s);
    speck(ctx, s, 23, 26, [PAL.n.tile, '#C2C4C4'], 14, 44); // darker, wetter patches
    speck(ctx, s, 24, 300, [C.paper, PAL.n.tile], 0.4, 1);
  });
  const cloth = mat({ map: damp, rough: 0.62 });
  const greyed = mat({ color: '#C8C3BB', rough: 0.68 });
  const button = mat({ color: '#C9BEB0', rough: 0.3 });
  const top = 0.056;
  put(g, clothLayer(0.27, 0.03, 0.21), cloth, 0, 0.015, 0);
  put(g, clothLayer(0.255, 0.028, 0.195), cloth, 0, 0.042, 0);
  put(g, draped(0.022, 0.002, 0.15, 0, top + 0.0008, 0.02), greyed); // button placket
  for (const z of [-0.03, 0.01, 0.05, 0.085]) put(g, cyl(0.005, 0.005, 0.002, 14), button, 0, top + 0.0028 + wrinkle(0, z), z);
  put(g, draped(0.05, 0.0015, 0.055, 0.058, top + 0.0006, 0.005), greyed); // chest pocket
  const stand = put(g, new THREE.TorusGeometry(0.04, 0.009, 10, 24, Math.PI), greyed, 0, top + 0.006, -0.052, -HALF, 0, 0);
  stand.scale.z = 0.7; // collar stand
  for (const s of [-1, 1]) put(g, new THREE.BoxGeometry(0.05, 0.004, 0.028), greyed, 0.03 * s, top + 0.009, -0.044, 0, 0.35 * s, -0.12 * s);
  put(g, new THREE.BoxGeometry(0.016, 0.001, 0.008), mat({ color: PAL.green.mid, rough: 0.8 }), 0, top + 0.004, -0.07);
  const sleeve = new THREE.Group();
  sleeve.position.set(0.01, top + 0.003, 0.068); sleeve.rotation.y = 0.18;
  g.add(sleeve);
  put(sleeve, clothLayer(0.2, 0.014, 0.06), cloth);
  put(sleeve, rbox(0.03, 0.016, 0.062, 0.003), greyed, -0.088, 0.001, 0);
  put(sleeve, cyl(0.0045, 0.0045, 0.002, 12), button, -0.088, 0.0095, 0.016);
  return g;
}

/* ------------------------------------------------------------------ */
/* train ticket (stood on a tiny clip so it can be read)               */
/* ------------------------------------------------------------------ */

function buildTrainTicket() {
  const g = new THREE.Group();
  const W = 720, H = 400, CUT = 96;
  const punch = (ctx, x, corner) => {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(x, 222, 20, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    if (corner === 'right') { ctx.moveTo(W - CUT, 0); ctx.lineTo(W, 0); ctx.lineTo(W, CUT); } else { ctx.moveTo(CUT, 0); ctx.lineTo(0, 0); ctx.lineTo(0, CUT); }
    ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  };
  const front = rectTexture(W, H, (ctx) => {
    ctx.fillStyle = '#E4D4BA'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(174,103,41,0.13)'; ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      ctx.beginPath(); ctx.moveTo(0, 80 + i * 22);
      ctx.bezierCurveTo(W * 0.3, 60 + i * 22, W * 0.6, 104 + i * 22, W, 80 + i * 22); ctx.stroke();
    }
    ctx.fillStyle = PAL.orange.mid; ctx.fillRect(0, 0, W, 74);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = C.paper; ctx.font = `700 42px ${FONT}`; ctx.fillText('末班车  LAST TRAIN', 28, 39);
    ctx.fillStyle = C.ink; ctx.font = `800 124px ${FONT}`; ctx.fillText('23:58', 26, 168);
    ctx.font = `600 40px ${FONT}`; ctx.fillText('开', 372, 190);
    ctx.font = `600 36px ${FONT}`; ctx.fillText('单程票 · 当日当次有效', 28, 272);
    ctx.fillStyle = PAL.n.concrete; ctx.font = `500 26px ${FONT}`; ctx.fillText('ONE WAY · THIS TRAIN ONLY', 28, 320);
    ctx.fillText('No. 0347', 28, 362);
    ctx.fillStyle = 'rgba(234,223,215,0.14)'; ctx.fillRect(0, 0, W, H);
    punch(ctx, 640, 'right');
  });
  const back = rectTexture(W, H, (ctx) => {
    ctx.fillStyle = '#D8C7AC'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.orange.deep; ctx.fillRect(0, 150, W, 110); // magnetic stripe
    ctx.fillStyle = PAL.n.concrete; ctx.font = `500 26px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('请妥善保管车票', W / 2, 330);
    punch(ctx, W - 640, 'left');
  });
  const dark = metal(C.darkSteel, 0.5, 0.6);
  const brass = metal(C.brass, 0.4);
  put(g, cyl(0.015, 0.016, 0.004, 28), dark, 0, 0.002, 0);
  put(g, new THREE.TorusGeometry(0.015, 0.0008, 6, 28), brass, 0, 0.004, 0, HALF, 0, 0);
  put(g, cyl(0.0013, 0.0013, 0.014, 8), brass, 0, 0.011, 0);

  const card = new THREE.Group();
  card.position.y = 0.016; card.rotation.x = -0.2;
  g.add(card);
  const paper = (map) => { const m = mat({ map, rough: 0.88 }); m.alphaTest = 0.5; return m; };
  const plane = new THREE.PlaneGeometry(0.09, 0.05);
  put(card, plane, paper(front), 0, 0.025, 0);
  put(card, plane, paper(back), 0, 0.025, 0, 0, Math.PI, 0);
  const fs = new THREE.Shape(); // the creased corner, folded forward
  fs.moveTo(0.033, 0.05); fs.lineTo(0.033, 0.038); fs.lineTo(0.045, 0.038); fs.closePath();
  put(card, new THREE.ShapeGeometry(fs), mat({ color: '#D3C2A6', rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0.0006, 0.12, 0, 0);
  put(card, new THREE.BoxGeometry(0.012, 0.007, 0.0012), brass, 0, 0.003, 0.0012);
  put(card, new THREE.BoxGeometry(0.012, 0.007, 0.0012), brass, 0, 0.003, -0.0012);
  put(card, new THREE.TorusGeometry(0.002, 0.0007, 6, 14), dark, 0, -0.0012, 0, 0, HALF, 0);
  return g;
}

/* ------------------------------------------------------------------ */
/* canned coffee                                                       */
/* ------------------------------------------------------------------ */

function buildCannedCoffee() {
  const g = new THREE.Group();
  const label = rectTexture(768, 512, (ctx, w, h) => {
    ctx.fillStyle = PAL.orange.deep; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#E3D3BC'; ctx.fillRect(0, 150, w, 230);
    ctx.fillStyle = PAL.orange.mid; ctx.fillRect(0, 140, w, 10); ctx.fillRect(0, 380, w, 10);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.orange.deep; ctx.font = `800 132px ${FONT}`; ctx.fillText('咖啡', w / 2, 248);
    ctx.font = `600 36px ${FONT}`; ctx.fillText('COFFEE · 微糖', w / 2, 344);
    ctx.fillStyle = PAL.orange.bright; ctx.beginPath(); ctx.arc(w / 2, 72, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.paper; ctx.font = `800 52px ${FONT}`; ctx.fillText('热', w / 2, 74);
    ctx.font = `500 28px ${FONT}`; ctx.fillText('185 g', w / 2, 446);
    ctx.fillStyle = 'rgba(227,211,188,0.5)';
    for (let i = 0; i < 8; i++) ctx.fillRect(40, 180 + i * 22, 110 + ((i * 29) % 50), 5);
  });
  const steel = metal(C.steel, 0.35, 0.8);
  steel.side = THREE.DoubleSide;
  put(g, cyl(0.026, 0.0235, 0.006, 40), steel, 0, 0.003, 0);
  put(g, new THREE.TorusGeometry(0.0235, 0.0012, 6, 40), steel, 0, 0.0012, 0, HALF, 0, 0);
  put(g, cyl(0.026, 0.026, 0.092, 48, true), mat({ map: label, rough: 0.42, metal: 0.3 }), 0, 0.052, 0, 0, Math.PI, 0);
  put(g, cyl(0.0235, 0.026, 0.006, 40, true), steel, 0, 0.101, 0);
  put(g, new THREE.TorusGeometry(0.0235, 0.0012, 6, 40), steel, 0, 0.104, 0, HALF, 0, 0);
  put(g, cyl(0.0232, 0.0232, 0.001, 40), metal(C.chrome, 0.4, 0.8), 0, 0.1022, 0);
  const tab = metal(C.chrome, 0.3, 0.8);
  put(g, new THREE.TorusGeometry(0.0046, 0.0012, 6, 20), tab, 0, 0.1033, 0.006, HALF, 0, 0).scale.z = 0.45;
  put(g, new THREE.BoxGeometry(0.007, 0.0008, 0.007), tab, 0, 0.1032, -0.0005);
  put(g, ball(0.0016, 8, 6), tab, 0, 0.1034, -0.002);
  put(g, new THREE.TorusGeometry(0.0068, 0.0003, 4, 24), metal(C.darkSteel, 0.5, 0.6), 0, 0.1028, -0.011, HALF, 0, 0).scale.y = 1.25;
  return g;
}

/* ------------------------------------------------------------------ */
/* spring onions in a chipped enamel basin                             */
/* ------------------------------------------------------------------ */

function buildSpringOnions() {
  const g = new THREE.Group();
  put(g, lathe([[0, 0], [0.07, 0], [0.076, 0.004], [0.104, 0.064], [0.112, 0.068], [0.113, 0.071], [0.106, 0.069], [0.10, 0.06]], 48), mat({ color: C.enamel, rough: 0.3, metal: 0.1, side: THREE.DoubleSide }));
  put(g, new THREE.TorusGeometry(0.1125, 0.003, 8, 48), mat({ color: PAL.violet.deep, rough: 0.3, metal: 0.1 }), 0, 0.0698, 0, HALF, 0, 0);
  const soilTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = C.soil; ctx.fillRect(0, 0, s, s);
    speck(ctx, s, 13, 460, [PAL.n.ink, PAL.orange.deep, PAL.n.putty], 0.8, 2.8);
  }, [2, 2]);
  const soilY = 0.058;
  put(g, cyl(0.1, 0.099, 0.004, 40), mat({ map: soilTex, rough: 1 }), 0, soilY - 0.002, 0);
  const chip = mat({ color: '#2E2A33', rough: 0.85 });
  const rustChip = mat({ color: PAL.orange.deep, rough: 0.95 });
  put(g, ball(0.006, 8, 6), chip, Math.cos(0.7) * 0.0915, 0.04, Math.sin(0.7) * 0.0915);
  put(g, ball(0.0045, 8, 6), rustChip, Math.cos(2.9) * 0.0845, 0.025, Math.sin(2.9) * 0.0845);
  put(g, ball(0.005, 8, 6), chip, Math.cos(4.6) * 0.1115, 0.0705, Math.sin(4.6) * 0.1115);

  const white = mat({ color: '#D8D9C4', rough: 0.6 });
  const greens = ['#4F9A62', '#3F8A58', '#5AA56A'].map((c) => mat({ color: c, rough: 0.55 }));
  const cut = mat({ color: '#9DBF8A', rough: 0.6, side: THREE.DoubleSide });
  const baseGeo = cyl(0.0046, 0.0058, 0.03, 10);
  const stubGeo = cyl(0.0042, 0.0052, 0.034, 10, true);
  const r = rng(11);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + r() * 0.5;
    const rad = 0.018 + ((i * 5) % 7) * 0.0095;
    const p = new THREE.Group();
    p.position.set(Math.cos(a) * rad, soilY, Math.sin(a) * rad);
    p.rotation.set((r() - 0.5) * 0.24, r() * 6.28, (r() - 0.5) * 0.24);
    g.add(p);
    if (i % 4 === 3 || i === 13) { // cut for supper
      put(p, stubGeo, cut, 0, 0.017, 0);
      continue;
    }
    const L = 0.12 + r() * 0.07;
    put(p, baseGeo, white, 0, 0.015, 0);
    put(p, cyl(0.0012, 0.0045, L, 8), greens[i % 3], 0, 0.03 + L / 2, 0);
    if (i % 2 === 0 || i === 5) {
      const side = new THREE.Group();
      side.position.y = 0.03; side.rotation.z = (i % 4 ? 1 : -1) * (0.24 + r() * 0.16);
      p.add(side);
      put(side, cyl(0.001, 0.0036, L * 0.72, 8), greens[(i + 1) % 3], 0, L * 0.36, 0);
    }
  }
  return g;
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

const BUILDERS = {
  keys: buildKeys,
  umbrella: buildUmbrella,
  kettle: buildKettle,
  'single-sock': buildSock,
  'goldfish-bowl': buildGoldfishBowl,
  'alarm-clock': buildAlarmClock,
  'cup-noodles': buildCupNoodles,
  'potted-plant': buildPottedPlant,
  radio: buildRadio,
  'bicycle-bell': buildBicycleBell,
  'damp-shirt': buildDampShirt,
  'train-ticket': buildTrainTicket,
  'canned-coffee': buildCannedCoffee,
  'spring-onions': buildSpringOnions,
};

/** ids this file can build */
export const THING_IDS = Object.keys(BUILDERS);

/**
 * Builds the stand-in model for a thing. Returns a THREE.Group whose origin is
 * the centre of its base (it rests on y = 0), real-world scale in metres.
 * `userData.size = { w, h, d }`; animated things also set
 * `userData.update = (dt, t) => void` (currently only `goldfish-bowl`).
 * An id this file does not know falls back to `buildUnknownThing()`.
 * @param {string} id a thing id from content.json
 * @returns {THREE.Group}
 */
export function buildThing(id) {
  const build = BUILDERS[id];
  if (!build) return buildUnknownThing(PAL.violet.bright);
  const inner = build();
  const g = finish(inner, id);
  if (inner.userData.swim) g.userData.update = inner.userData.swim;
  return g;
}

/**
 * A generic stand-in for a thing the player made in the microwave (unknown
 * shape): a lumpy object on a plate under a translucent glass cloche, tinted
 * with `color`.
 * @param {string | number | THREE.Color} [color]
 * @returns {THREE.Group}
 */
export function buildUnknownThing(color = PAL.violet.bright) {
  const g = new THREE.Group();
  const tint = new THREE.Color(color);
  const muted = tint.clone().lerp(new THREE.Color(PAL.n.putty), 0.2);

  put(g, lathe([[0, 0], [0.06, 0], [0.085, 0.006], [0.095, 0.012], [0.094, 0.014], [0.083, 0.009], [0, 0.007]], 48), mat({ color: C.enamel, rough: 0.35, metal: 0.05 }));
  put(g, new THREE.TorusGeometry(0.0945, 0.0012, 6, 48), mat({ color: muted.clone().lerp(new THREE.Color(PAL.n.ink), 0.45), rough: 0.4 }), 0, 0.013, 0, HALF, 0, 0);

  const lump = (radius, seed) => {
    let geo = new THREE.IcosahedronGeometry(1, 4);
    geo.deleteAttribute('normal'); geo.deleteAttribute('uv');
    geo = mergeVertices(geo, 1e-4);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = radius * (1 + 0.16 * Math.sin(x * 4 + seed) * Math.cos(y * 3.7 + seed * 2) + 0.1 * Math.sin(z * 6.1 + x * 2 + seed));
      p.setXYZ(i, x * k, y * k, z * k);
    }
    geo.computeVertexNormals();
    return geo;
  };
  const body = mat({ color: muted, rough: 0.55, emissive: tint, emissiveIntensity: 0.12 });
  put(g, lump(0.042, 1.3), body, 0, 0.042, 0).scale.y = 0.85;
  put(g, lump(0.017, 4.1), body, 0.045, 0.021, 0.022).scale.y = 0.8;
  put(g, lump(0.013, 7.7), mat({ color: muted.clone().offsetHSL(0, -0.05, 0.08), rough: 0.6 }), -0.03, 0.018, 0.045);

  const glassTint = new THREE.Color(PAL.n.paper).lerp(tint, 0.25);
  put(g, lathe([[0.082, 0.012], [0.082, 0.05], [0.078, 0.085], [0.06, 0.115], [0.03, 0.132], [0, 0.136]], 48, true), glass(glassTint, 0.2)).renderOrder = 2;
  put(g, new THREE.TorusGeometry(0.082, 0.0022, 8, 48), glass(glassTint, 0.5), 0, 0.0135, 0, HALF, 0, 0).renderOrder = 2;
  put(g, cyl(0.004, 0.005, 0.008, 12), glass(glassTint, 0.55), 0, 0.139, 0).renderOrder = 2;
  put(g, ball(0.011, 16, 12), glass(glassTint, 0.6), 0, 0.152, 0).renderOrder = 2;

  put(g, tube([[0, 0.142, 0], [0.03, 0.134, 0.022], [0.055, 0.118, 0.04], [0.064, 0.1, 0.047]], 0.0006, 16, 5), mat({ color: PAL.n.putty, rough: 0.9 }));
  const tag = textTexture([{ text: '?', size: 48, color: C.ink }], { w: 96, h: 64, bg: C.paper });
  put(g, new THREE.PlaneGeometry(0.03, 0.02), mat({ map: tag, rough: 0.9, side: THREE.DoubleSide }), 0.068, 0.09, 0.05, 0, 0.9, 0.15);
  return finish(g, 'unknown');
}
