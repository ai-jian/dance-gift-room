// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Stand-in "favourite objects", built in code until V2Fun image-to-3D models
 * arrive. Each returns one merged, vertex-coloured geometry whose base sits at
 * y = 0, so the deformation shader can work in height-relative terms, plus
 * the half-width at a given height (where A's arms attach).
 */
import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, Euler, Float32BufferAttribute, LatheGeometry,
  Matrix4, Quaternion, SphereGeometry, TorusGeometry, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Paints a whole geometry one colour and normalises its attributes for merging. */
function paint(geometry, hex) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (g.attributes.uv) g.deleteAttribute('uv');
  const c = new Color(hex);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  g.setAttribute('color', new Float32BufferAttribute(colors, 3));
  return g;
}

/** Applies scale, then rotation, then translation to a geometry in place. */
function place(geometry, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  const m = new Matrix4().compose(
    new Vector3(x, y, z),
    new Quaternion().setFromEuler(new Euler(rx, ry, rz)),
    new Vector3(sx, sy, sz),
  );
  geometry.applyMatrix4(m);
  return geometry;
}

/**
 * Builds a face (eyes with highlights, blush, smile) on a surface facing +Z.
 * @param {number} y Eye height.
 * @param {(y:number, x:number)=>number} surfaceZ Front surface depth at (x, y).
 * @param {number} spacing Half distance between the eyes.
 */
function face(y, surfaceZ, spacing, scale = 1) {
  const parts = [];
  const eyeR = 0.05 * scale;
  for (const s of [-1, 1]) {
    const ex = s * spacing;
    const ez = surfaceZ(y, ex);
    parts.push(paint(place(new SphereGeometry(eyeR, 16, 12), { x: ex, y, z: ez - eyeR * 0.25, sz: 0.55, sy: 1.15 }), '#1d1716'));
    parts.push(paint(place(new SphereGeometry(eyeR * 0.36, 10, 8), { x: ex + eyeR * 0.35, y: y + eyeR * 0.45, z: ez + eyeR * 0.12 }), '#ffffff'));
    const by = y - 0.085 * scale;
    const bx = s * (spacing + 0.07 * scale);
    parts.push(paint(place(new SphereGeometry(0.045 * scale, 12, 8), { x: bx, y: by, z: surfaceZ(by, bx) - 0.012, sz: 0.3, sy: 0.6 }), '#ff9aa8'));
  }
  const my = y - 0.075 * scale;
  parts.push(paint(place(new TorusGeometry(0.035 * scale, 0.011 * scale, 6, 14, Math.PI), { y: my, z: surfaceZ(my, 0) + 0.002, rz: Math.PI }), '#3a2420'));
  return parts;
}

function buildMug() {
  const R = 0.36, H = 0.84, wall = 0.035;
  const profile = [
    new Vector2(0.0, 0.0), new Vector2(R - 0.04, 0.0), new Vector2(R, 0.04), new Vector2(R + 0.005, H * 0.5),
    new Vector2(R, H - 0.02), new Vector2(R - 0.012, H), new Vector2(R - wall, H - 0.01), new Vector2(R - wall, H - 0.06),
    new Vector2(0.0, H - 0.06),
  ];
  const parts = [
    paint(new LatheGeometry(profile, 48), '#f6efe4'),
    paint(place(new CylinderGeometry(R - 0.045, R - 0.045, 0.012, 40), { y: H - 0.07 }), '#7a4a2c'),
    paint(place(new CylinderGeometry(R + 0.016, R + 0.016, 0.12, 48, 1, true), { y: 0.2 }), '#ff8f6b'),
    paint(place(new TorusGeometry(0.15, 0.04, 12, 28, Math.PI * 1.15), { x: R + 0.02, y: 0.38, rz: -Math.PI * 0.575 }), '#f6efe4'),
  ];
  parts.push(...face(0.56, () => R, 0.12));
  return {
    geometry: mergeGeometries(parts),
    height: H,
    halfWidthAt: () => R,
  };
}

function buildCarton() {
  const W = 0.58, D = 0.56, Hb = 0.62, Hr = 0.26;
  const parts = [
    paint(place(new BoxGeometry(W, Hb, D, 2, 2, 2), { y: Hb / 2 }), '#fdfbf6'),
    paint(place(new BoxGeometry(W + 0.024, 0.16, D + 0.024), { y: 0.17 }), '#5aa7ff'),
  ];
  parts.push(paint(roofPrism(W, D, Hb, Hr), '#fdfbf6'));
  parts.push(paint(place(new BoxGeometry(0.04, 0.06, D * 0.9), { y: Hb + Hr + 0.02 }), '#5aa7ff'));
  parts.push(paint(place(new CylinderGeometry(0.07, 0.07, 0.07, 20), { x: 0.12, y: Hb + Hr * 0.55, z: D * 0.18, rx: -0.75 }), '#ffcf4d'));
  parts.push(...face(0.42, () => D / 2, 0.12));
  return {
    geometry: mergeGeometries(parts),
    height: Hb + Hr + 0.05,
    halfWidthAt: () => W / 2,
  };
}

/** Gable top of a milk carton: two sloped faces meeting at a ridge along Z. */
function roofPrism(W, D, Hb, Hr) {
  const hw = W / 2, hd = D / 2;
  const v = [
    // left slope
    -hw, Hb, -hd, 0, Hb + Hr, -hd, 0, Hb + Hr, hd,
    -hw, Hb, -hd, 0, Hb + Hr, hd, -hw, Hb, hd,
    // right slope
    hw, Hb, hd, 0, Hb + Hr, hd, 0, Hb + Hr, -hd,
    hw, Hb, hd, 0, Hb + Hr, -hd, hw, Hb, -hd,
    // front gable
    -hw, Hb, hd, 0, Hb + Hr, hd, hw, Hb, hd,
    // back gable
    hw, Hb, -hd, 0, Hb + Hr, -hd, -hw, Hb, -hd,
  ];
  // flip winding so faces point outwards
  for (let i = 0; i < v.length; i += 9) {
    for (let k = 0; k < 3; k++) { const t = v[i + 3 + k]; v[i + 3 + k] = v[i + 6 + k]; v[i + 6 + k] = t; }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

function buildDango() {
  const R = 0.46, sy = 0.88;
  const cy = R * sy;
  const parts = [
    paint(place(new SphereGeometry(R, 48, 32), { y: cy, sy }), '#ffd6de'),
    paint(place(new SphereGeometry(0.06, 16, 12), { y: cy * 2 - 0.01 }), '#7fcf8a'),
    paint(place(new SphereGeometry(0.075, 16, 12), { x: 0.07, y: cy * 2 + 0.02, sx: 1.4, sy: 0.45, rz: -0.5 }), '#7fcf8a'),
  ];
  const surfaceZ = (y, x) => {
    const ny = (y - cy) / (R * sy);
    const r2 = Math.max(0, 1 - ny * ny) * R * R - x * x;
    return Math.sqrt(Math.max(0, r2));
  };
  parts.push(...face(cy + 0.08, surfaceZ, 0.13));
  return {
    geometry: mergeGeometries(parts),
    height: cy * 2 + 0.05,
    halfWidthAt: (y) => {
      const ny = (y - cy) / (R * sy);
      return Math.sqrt(Math.max(0.05, 1 - ny * ny)) * R;
    },
  };
}

const BUILDERS = { mug: buildMug, carton: buildCarton, dango: buildDango };

/**
 * Builds a stand-in object by id.
 * @param {'mug'|'carton'|'dango'} id
 * @returns {{geometry: import('three').BufferGeometry, height: number, halfWidthAt: (y:number)=>number}}
 */
export function buildObject(id) {
  const build = BUILDERS[id];
  if (!build) throw new Error(`Unknown object: ${id}`);
  return build();
}
