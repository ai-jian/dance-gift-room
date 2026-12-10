/**
 * A body made from a shapes collage: every piece the player placed hangs
 * directly on the bone it stands for (body, head, arms, legs) of the shared
 * dance skeleton, and the skeleton's joints are moved to where the pieces
 * meet. Nothing generic is added, so the creature that dances is exactly the
 * collage, bending at its own joints.
 *
 * Implements design/game-brief.md, Features: "拼形状时每一块直接挂到对应骨骼".
 */
import {
  CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, Shape, SphereGeometry, TorusGeometry,
} from 'three';
import { buildRig } from '../motion/mocap.js';
import { disposeTree, makeToonMesh } from '../engine/toon.js';
import { assignRoles } from '../game/rules.js';
import { RigBody } from './limbBody.js';

const INK = '#2a1f1d';
/** Clips for shape bodies are prepared once for these proportions; each body adds its own hip height. */
const SHARED_RIG = { legLength: 0.3, hipHeight: 0 };
const ROLE_BONE = { body: 'Spine', head: 'Neck', armL: 'LeftArm', armR: 'RightArm', legL: 'LeftUpLeg', legR: 'RightUpLeg' };
const ROLE_Z = { body: 0, head: 0.03, armL: -0.03, armR: -0.03, legL: -0.02, legR: -0.02 };

/** Outline of a collage shape, y up, centred on the origin. */
function outline(kind, r) {
  const s = new Shape();
  if (kind === 'square') {
    const c = r * 0.22;
    s.moveTo(-r + c, -r); s.lineTo(r - c, -r); s.quadraticCurveTo(r, -r, r, -r + c);
    s.lineTo(r, r - c); s.quadraticCurveTo(r, r, r - c, r);
    s.lineTo(-r + c, r); s.quadraticCurveTo(-r, r, -r, r - c);
    s.lineTo(-r, -r + c); s.quadraticCurveTo(-r, -r, -r + c, -r);
  } else if (kind === 'triangle') {
    s.moveTo(0, r * 1.05); s.lineTo(-r, -r * 0.8); s.lineTo(r, -r * 0.8); s.closePath();
  } else if (kind === 'heart') {
    s.moveTo(0, -r * 0.9);
    s.bezierCurveTo(r * 1.5, r * 0.1, r * 0.7, r * 1.2, 0, r * 0.45);
    s.bezierCurveTo(-r * 0.7, r * 1.2, -r * 1.5, r * 0.1, 0, -r * 0.9);
  } else if (kind === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.5 : r * 1.05;
      if (i) s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    s.closePath();
  } else if (kind === 'drop') {
    s.moveTo(0, r * 1.2);
    s.bezierCurveTo(-r * 1.2, -r * 0.1, -r * 0.8, -r, 0, -r);
    s.bezierCurveTo(r * 0.8, -r, r * 1.2, -r * 0.1, 0, r * 1.2);
  } else {
    s.absarc(0, 0, r, 0, Math.PI * 2, false);
  }
  return s;
}

/** One collage piece as a thick, rounded slab (or an eye / a smile). */
function pieceMesh(piece, depth, cfg, toonOpts) {
  const r = piece.R;
  if (piece.kind === 'eye') {
    const g = new Group();
    const white = makeToonMesh(new CylinderGeometry(r, r, 0.02, 24).rotateX(Math.PI / 2), { ...toonOpts, color: '#ffffff', outlineWidth: toonOpts.outlineWidth * 0.6 });
    const pupil = new Mesh(new CylinderGeometry(r * 0.55, r * 0.55, 0.012, 20).rotateX(Math.PI / 2), new MeshBasicMaterial({ color: INK }));
    pupil.position.set(r * 0.12, -r * 0.08, 0.012);
    const glint = new Mesh(new SphereGeometry(r * 0.18, 8, 6), new MeshBasicMaterial({ color: '#ffffff' }));
    glint.position.set(r * 0.3, r * 0.15, 0.02);
    g.add(white, pupil, glint);
    return g;
  }
  if (piece.kind === 'smile') {
    const m = new Mesh(new TorusGeometry(r * 0.8, r * 0.14, 8, 20, Math.PI * 0.7), new MeshBasicMaterial({ color: INK }));
    m.rotation.z = Math.PI * 1.15;
    m.position.y = r * 0.3;
    const g = new Group();
    g.add(m);
    return g;
  }
  const bevel = Math.min(r * cfg.bevel * 2, depth * 0.45);
  const geo = new ExtrudeGeometry(outline(piece.kind, r), {
    depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: 20,
  });
  geo.translate(0, 0, -(depth - bevel * 2) / 2);
  return makeToonMesh(geo, { ...toonOpts, color: piece.color || '#ffd24d' });
}

export class ShapeBody extends RigBody {
  /**
   * @param {object} p
   * @param {import('three').Skeleton} p.skeleton Any loaded mocap skeleton (topology source).
   * @param {{kind: string, color: string, x: number, y: number, r: number, role?: string}[]} p.shapes Collage pieces in picture pixels.
   * @param {object} p.cfg `config.shapesBody`
   * @param {object} p.chibi `config.chibi` (ground snap and beat pulse settings)
   * @param {object} p.render `config.render`
   */
  constructor({ skeleton, shapes, cfg, chibi, render }) {
    super();
    this.group = new Group();
    const toonOpts = { outlineWidth: render.outlineWidth, outlineColor: render.outlineColor };
    const roled = assignRoles(shapes);
    const top = Math.min(...roled.map((s) => s.y - s.r)), bottom = Math.max(...roled.map((s) => s.y + s.r));
    const k = cfg.height / Math.max(1, bottom - top);
    const bodyPx = roled.find((s) => s.role === 'body' && s.kind !== 'eye' && s.kind !== 'smile') ?? roled[0];
    const pieces = roled.map((s, i) => ({ ...s, i, X: (s.x - bodyPx.x) * k, Y: (bottom - s.y) * k, R: s.r * k }));
    const body = pieces[roled.indexOf(bodyPx)];
    const first = (role) => pieces.find((p) => p.role === role && p.kind !== 'eye' && p.kind !== 'smile');
    this.height = cfg.height;

    // joints, in the body's own space (origin on the floor under the body)
    const hipY = Math.max(0.03, body.Y - body.R * 0.55);
    const chestY = body.Y + body.R * 0.3;
    const head = first('head');
    const neckY = head ? Math.max(chestY + 0.01, head.Y - head.R * 0.8) : chestY + 0.05;
    const shoulder = (piece, side) => {
      if (!piece) return [side * body.R * 0.8, chestY];
      const dx = body.X - piece.X, dy = body.Y - piece.Y;
      const d = Math.hypot(dx, dy) || 1;
      return [piece.X + (dx / d) * piece.R * 0.7, piece.Y + (dy / d) * piece.R * 0.7];
    };
    const hip = (piece, side) => (piece ? [piece.X, Math.max(0.02, Math.min(hipY, piece.Y + piece.R * 0.6))] : [side * body.R * 0.35, hipY]);

    const { root, bones } = buildRig(skeleton, () => 1e-3);
    const set = (name, x, y, z = 0) => bones[name]?.position.set(x, y, z);
    for (const b of Object.values(bones)) if (b !== root) b.position.set(0, 0, 0);
    root.position.set(0, hipY, 0);
    const third = (chestY - hipY) / 3;
    set('LowerBack', 0, third); set('Spine', 0, third); set('Spine1', 0, third);
    set('Neck', 0, neckY - chestY); set('Neck1', 0, 0.005); set('Head', 0, 0.005);
    for (const [side, sign] of [['Left', 1], ['Right', -1]]) {
      const [sx, sy] = shoulder(first(sign > 0 ? 'armL' : 'armR'), sign);
      set(`${side}Arm`, sx, sy - chestY);
      set(`${side}ForeArm`, sign * 0.01, 0); set(`${side}Hand`, sign * 0.01, 0);
      const [hx, hy] = hip(first(sign > 0 ? 'legL' : 'legR'), sign);
      set(`${side}UpLeg`, hx, hy - hipY);
      set(`${side}Leg`, 0, -hy / 2); set(`${side}Foot`, 0, -hy / 2); set(`${side}ToeBase`, 0, 0, 0.04);
    }
    this.group.add(root);
    this.group.updateMatrixWorld(true);

    const stacked = {};
    for (const p of pieces) {
      const face = p.kind === 'eye' || p.kind === 'smile';
      const limb = p.role.startsWith('arm') || p.role.startsWith('leg');
      const depth = limb ? cfg.limbDepth : cfg.depth;
      const mesh = pieceMesh(p, depth, cfg, toonOpts);
      const layer = face ? 0 : (stacked[p.role] = (stacked[p.role] ?? -1) + 1);
      const z = ROLE_Z[p.role] + (face ? cfg.depth / 2 + (stacked[p.role] ?? 0) * 0.03 + cfg.faceLift : layer * 0.03);
      mesh.position.set(p.X, p.Y, z);
      this.group.add(mesh);
      mesh.updateMatrixWorld(true);
      (bones[ROLE_BONE[p.role]] ?? bones.Spine).attach(mesh);
    }

    this.armHang = 0.12;
    this.hipLift = hipY;
    this.initRig({ root, bones, legLength: SHARED_RIG.legLength, footHalf: 0, hipHeight: hipY, cfg: chibi });
  }

  /** Clips are prepared once for all shape bodies; `hipLift` adds this body's own hip height. */
  get rig() { return SHARED_RIG; }

  get rigKey() { return 'shape'; }

  dispose() {
    this.mixer.stopAllAction();
    for (const a of this.actions) this.mixer.uncacheAction(a.getClip());
    this.mixer.uncacheRoot(this.root);
    this.group.removeFromParent();
    disposeTree(this.group);
  }
}
