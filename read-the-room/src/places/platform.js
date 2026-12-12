/**
 * platform — 末班车开走以后的站台
 * A terminus platform after the last train has left. Violet dominant (dusk sky,
 * board glow on concrete), green secondary (canopy tubes, exit sign, seats),
 * orange accent (tactile strip, vending front, one sodium lamp, two tail lights).
 *
 * Layout (local metres, floor y = 0):
 *   platform  x -2.5 .. 2.5 (back wall .. edge), z +3 (door wall) .. -66 (tunnel headwall)
 *   track gap x  2.5 .. 5.9 at y = -1.1, running on into the tunnel to z = -140
 *   opposite wall of blank lightboxes at x = 5.9, dusk sky band above it
 *   canopy underside at y = 3.2, column + tube every 6 m
 * Anomaly: the departed train's tail lights sit in the tunnel and never get
 * smaller (a screen-space-sized sprite), however far you walk toward them.
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, canvasTexture, rng, PlaceBuilder } from '../engine/kit.js';

const XB = -2.5;   // back wall face
const XE = 2.5;    // platform edge
const XO = 5.9;    // opposite wall face
const Z0 = 3;      // door wall plane
const ZH = -66;    // tunnel headwall face
const ZT = -140;   // where the tunnel geometry stops (far inside the fog)
const H = 3.2;     // canopy underside
const BED = -1.1;  // track bed
const LEN = Z0 - ZH;          // 69
const ZMID = (Z0 + ZH) / 2;   // -31.5
const KAITI = '"Kaiti SC","STKaiti","KaiTi",serif';
const MONO = '"Menlo","Consolas","Courier New",monospace';
const SANS = '"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';

/** Non-repeating canvas texture of any aspect, drawn once. */
function drawTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Unlit textured face (lightbox, board). */
function litMap(map, strength = 1.5) {
  return new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1, 1, 1).multiplyScalar(strength) });
}

/* ------------------------------------------------------------------ */
/* Textures                                                            */
/* ------------------------------------------------------------------ */

/** Back wall, one 3.2 m square module: violet tile dado to 1.1 m, plaster above, grime band, tide mark. */
function backWallTex() {
  return canvasTexture(512, (ctx, s) => {
    const r = rng(41); const py = (m) => s * (1 - m / H);
    ctx.fillStyle = '#9aa39f'; ctx.fillRect(0, 0, s, s);                       // N4, shaded
    for (let i = 0; i < 60; i++) {                                              // roller streaks
      ctx.fillStyle = `rgba(${r() < 0.5 ? '18,15,21' : '234,223,215'},${0.02 + r() * 0.04})`;
      ctx.fillRect(r() * s, 0, 2 + r() * 10, py(1.1));
    }
    for (let i = 0; i < 2200; i++) {                                            // mottle
      ctx.fillStyle = r() < 0.5 ? 'rgba(18,15,21,0.10)' : 'rgba(234,223,215,0.08)';
      ctx.fillRect(r() * s, r() * py(1.1), 1 + r() * 2, 1 + r() * 2);
    }
    // dado: 100 mm tiles in violet between Deep and Mid
    const t = s / 32; const base = new THREE.Color('#4a2d6e');
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(0, py(1.1), s, s - py(1.1));
    for (let y = 0; y < 11; y++) for (let x = 0; x < 32; x++) {
      const k = base.clone().offsetHSL(0, 0, (r() - 0.5) * 0.05 + (r() < 0.025 ? -0.06 : 0));
      if (r() < 0.006) continue;                                                // a missing tile
      ctx.fillStyle = `#${k.getHexString()}`;
      ctx.fillRect(x * t + 1, py(1.1) + y * t + 1, t - 2, t - 2);
      ctx.fillStyle = 'rgba(201,153,255,0.10)'; ctx.fillRect(x * t + 1, py(1.1) + y * t + 1, t - 2, 2);
    }
    ctx.fillStyle = '#c9c0ba'; ctx.fillRect(0, py(1.16), s, py(1.1) - py(1.16)); // N5 capping line, shaded
    // hand-height grime band 0.9–1.3 m
    let g = ctx.createLinearGradient(0, py(1.4), 0, py(0.8));
    g.addColorStop(0, 'rgba(18,15,21,0)'); g.addColorStop(0.5, 'rgba(18,15,21,0.30)'); g.addColorStop(1, 'rgba(18,15,21,0)');
    ctx.fillStyle = g; ctx.fillRect(0, py(1.4), s, py(0.8) - py(1.4));
    // tide mark at the base and soot under the canopy
    g = ctx.createLinearGradient(0, py(0.35), 0, s);
    g.addColorStop(0, 'rgba(18,15,21,0)'); g.addColorStop(1, 'rgba(18,15,21,0.55)');
    ctx.fillStyle = g; ctx.fillRect(0, py(0.35), s, s - py(0.35));
    g = ctx.createLinearGradient(0, 0, 0, py(2.7));
    g.addColorStop(0, 'rgba(18,15,21,0.40)'); g.addColorStop(1, 'rgba(18,15,21,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, py(2.7));
    for (let i = 0; i < 7; i++) {                                               // drips from the conduit
      const x = r() * s, len = 40 + r() * 140;
      g = ctx.createLinearGradient(0, py(2.8), 0, py(2.8) + len);
      g.addColorStop(0, 'rgba(18,15,21,0.22)'); g.addColorStop(1, 'rgba(18,15,21,0)');
      ctx.fillStyle = g; ctx.fillRect(x, py(2.8), 2 + r() * 5, len);
    }
    ctx.fillStyle = 'rgba(18,15,21,0.35)'; ctx.fillRect(0, 0, 3, py(1.16));     // panel joint
  });
}

/** Concrete retaining wall across the tracks, one 3.7 m module (bed to coping). */
function oppWallTex() {
  return canvasTexture(512, (ctx, s) => {
    const r = rng(53);
    ctx.fillStyle = '#4b4553'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 4200; i++) {
      ctx.fillStyle = r() < 0.55 ? 'rgba(18,15,21,0.16)' : 'rgba(182,195,188,0.07)';
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2.5, 1 + r() * 2.5);
    }
    for (let i = 0; i < 22; i++) {                                              // rain streaks from the coping
      const x = r() * s, len = 80 + r() * 300;
      const g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, 'rgba(18,15,21,0.30)'); g.addColorStop(1, 'rgba(18,15,21,0)');
      ctx.fillStyle = g; ctx.fillRect(x, 0, 3 + r() * 14, len);
    }
    const g = ctx.createLinearGradient(0, s * 0.62, 0, s);                      // brake dust below platform level
    g.addColorStop(0, 'rgba(18,15,21,0)'); g.addColorStop(1, 'rgba(18,15,21,0.65)');
    ctx.fillStyle = g; ctx.fillRect(0, s * 0.62, s, s * 0.38);
    ctx.fillStyle = 'rgba(18,15,21,0.4)';
    ctx.fillRect(0, 0, 3, s); ctx.fillRect(0, s * 0.33, s, 2); ctx.fillRect(0, s * 0.66, s, 2);
    ctx.fillStyle = 'rgba(18,15,21,0.22)'; ctx.fillRect(s * 0.55, s * 0.4, s * 0.2, s * 0.16); // patch repair
  });
}

/** Platform paving, one 2 m module of 0.5 m slabs. */
function pavingTex() {
  return canvasTexture(512, (ctx, s) => {
    const r = rng(67); const c = s / 4; const base = new THREE.Color('#5d5766');
    ctx.fillStyle = '#2a2630'; ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const k = base.clone().offsetHSL(0, 0, (r() - 0.5) * 0.045 - (r() < 0.08 ? 0.05 : 0));
      ctx.fillStyle = `#${k.getHexString()}`; ctx.fillRect(x * c + 1.5, y * c + 1.5, c - 3, c - 3);
    }
    for (let i = 0; i < 5200; i++) {
      ctx.fillStyle = r() < 0.5 ? 'rgba(18,15,21,0.14)' : 'rgba(234,223,215,0.07)';
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2);
    }
    for (let i = 0; i < 9; i++) {                                               // old gum, old spills
      const x = r() * s, y = r() * s, rad = 6 + r() * 34;
      const g = ctx.createRadialGradient(x, y, 1, x, y, rad);
      g.addColorStop(0, 'rgba(18,15,21,0.22)'); g.addColorStop(1, 'rgba(18,15,21,0)');
      ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
  });
}

/** Blister paving, one 0.4 m module. */
function tactileTex() {
  return canvasTexture(128, (ctx, s) => {
    const r = rng(71);
    ctx.fillStyle = '#8a5424'; ctx.fillRect(0, 0, s, s);
    const p = s / 8;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const cx = x * p + p / 2, cy = y * p + p / 2;
      ctx.fillStyle = 'rgba(18,15,21,0.35)'; ctx.beginPath(); ctx.arc(cx + 1, cy + 1.5, p * 0.3, 0, 6.3); ctx.fill();
      ctx.fillStyle = r() < 0.12 ? '#93602f' : '#b8743a'; ctx.beginPath(); ctx.arc(cx, cy, p * 0.27, 0, 6.3); ctx.fill();
    }
    ctx.fillStyle = 'rgba(18,15,21,0.35)'; ctx.fillRect(0, 0, s, 1.5); ctx.fillRect(0, 0, 1.5, s);
    for (let i = 0; i < 160; i++) { ctx.fillStyle = 'rgba(18,15,21,0.18)'; ctx.fillRect(r() * s, r() * s, 2, 2); }
  });
}

/** Soft dark contact gradient (opaque at u = 0, clear at u = 1). */
function contactTex() {
  return drawTex(64, 8, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, 'rgba(18,15,21,0.75)'); g.addColorStop(1, 'rgba(18,15,21,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

/** Dusk sky: a violet band low over the far wall, falling to the fog colour overhead. */
function skyTex() {
  return drawTex(8, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, '#9a62da'); g.addColorStop(0.12, '#7a4ab0'); g.addColorStop(0.3, '#4f3176');
    g.addColorStop(0.6, '#2f1e44'); g.addColorStop(1, '#221630');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

/** Departure board: every row `--:--`, violet dot matrix on ink. */
function boardTex() {
  return drawTex(1024, 320, (ctx, w, h) => {
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(0, 0, w, h);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = PAL.violet.bright;
    ctx.font = `700 34px ${SANS}`; ctx.fillText('开往', 40, 44); ctx.fillText('时刻', 620, 44); ctx.fillText('站台', 860, 44);
    ctx.font = `600 16px ${SANS}`; ctx.fillText('T O', 122, 48); ctx.fillText('T I M E', 702, 48); ctx.fillText('P L A T', 942, 48);
    ctx.fillRect(40, 76, w - 80, 3);
    ctx.fillStyle = PAL.violet.glow; ctx.font = `700 54px ${MONO}`;
    for (let i = 0; i < 3; i++) {
      const y = 126 + i * 68;
      ctx.fillText('— — — — —', 40, y); ctx.fillText('--:--', 620, y); ctx.fillText('-', 890, y);
    }
    ctx.fillStyle = 'rgba(18,15,21,0.42)';                                       // dot pitch
    for (let x = 0; x < w; x += 6) ctx.fillRect(x, 84, 2, h);
    for (let y = 84; y < h; y += 6) ctx.fillRect(0, y, w, 2);
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(700, 236, 22, 44);                   // one dead column of dots
  });
}

/** Station nameboard: the name is a blank; arrows point both ways to more blanks. */
function nameTex() {
  return drawTex(1024, 224, (ctx, w, h) => {
    ctx.fillStyle = PAL.violet.deep; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PAL.green.bright; ctx.fillRect(0, h - 22, w, 8);
    ctx.fillStyle = '#d9cfc8'; ctx.fillRect(312, 44, 400, 84);                   // where the name was
    ctx.fillStyle = 'rgba(49,28,74,0.10)'; ctx.fillRect(312, 44, 400, 84);
    ctx.fillStyle = '#b9aeb0'; ctx.fillRect(402, 146, 220, 22);                  // where its English was
    ctx.fillStyle = PAL.n.paper; ctx.textBaseline = 'middle';
    ctx.font = `700 64px ${SANS}`;
    ctx.textAlign = 'left'; ctx.fillText('←', 36, 88);
    ctx.textAlign = 'right'; ctx.fillText('→', w - 36, 88);
    ctx.fillStyle = '#b9aeb0'; ctx.fillRect(116, 70, 150, 34); ctx.fillRect(w - 266, 70, 150, 34);
    ctx.fillStyle = PAL.n.paper; ctx.font = `600 20px ${SANS}`;
    ctx.textAlign = 'left'; ctx.fillText('上一站  P R E V I O U S', 40, 150);
    ctx.textAlign = 'right'; ctx.fillText('下一站  N E X T', w - 40, 150);
    ctx.fillStyle = 'rgba(234,223,215,0.10)'; ctx.fillRect(w - 240, 0, 240, 60); // sun-faded corner
  });
}

/** Seven-segment clock face without its colon (the colon is two lamps that blink). */
function clockTex() {
  return drawTex(256, 112, (ctx, w, h) => {
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PAL.green.glow; ctx.font = `700 78px ${MONO}`; ctx.textBaseline = 'middle';
    ctx.textAlign = 'right'; ctx.fillText('00', w / 2 - 12, h / 2 + 4);
    ctx.textAlign = 'left'; ctx.fillText('14', w / 2 + 12, h / 2 + 4);
  });
}

/** Vending window: four shelves of the same blank can. */
function vendTex() {
  return drawTex(256, 448, (ctx, w, h) => {
    ctx.fillStyle = PAL.orange.deep; ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < 4; row++) {
      const y = 18 + row * 108;
      ctx.fillStyle = '#7a4a20'; ctx.fillRect(8, y, w - 16, 92);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = row === 2 && i === 4 ? '#6a421f' : PAL.orange.bright;    // one sold out
        ctx.fillRect(18 + i * 38, y + 8, 28, 62);
        ctx.fillStyle = PAL.orange.glow; ctx.fillRect(18 + i * 38, y + 26, 28, 16);
        ctx.fillStyle = PAL.n.paper; ctx.fillRect(20 + i * 38, y + 76, 24, 10);  // blank price tag
      }
    }
  });
}

/** Faded poster: graded toward ink and violet, nothing left to read. */
function posterTex() {
  return drawTex(128, 192, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#b9a6cf'); g.addColorStop(0.55, '#8d74ad'); g.addColorStop(1, '#4a3566');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(234,223,215,0.35)'; ctx.fillRect(14, 20, 100, 16); ctx.fillRect(14, 44, 64, 8);
    ctx.fillStyle = 'rgba(18,15,21,0.25)'; ctx.fillRect(14, 120, 100, 52);
    ctx.fillStyle = 'rgba(234,223,215,0.30)'; ctx.fillRect(w - 44, 0, 44, 40);
  });
}

/** Column number plate. */
function numberTex(n) {
  return drawTex(64, 64, (ctx, w, h) => {
    ctx.fillStyle = PAL.violet.deep; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c9c0ba'; ctx.lineWidth = 3; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = PAL.n.paper; ctx.font = `700 36px ${SANS}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(n).padStart(2, '0'), w / 2, h / 2 + 2);
  });
}

/** One or two soft orange blobs on transparent, for halo sprites. */
function blobTex(w, h, centres, rad) {
  return drawTex(w, h, (ctx) => {
    for (const cx of centres) {
      const g = ctx.createRadialGradient(cx, h / 2, 0, cx, h / 2, rad);
      g.addColorStop(0, 'rgba(255,179,112,1)'); g.addColorStop(0.25, 'rgba(240,147,66,0.75)');
      g.addColorStop(0.6, 'rgba(240,147,66,0.18)'); g.addColorStop(1, 'rgba(240,147,66,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - rad, 0, rad * 2, h);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

/** @returns {object} PlaceDef (see design/place-contract.md) */
export function build() {
  const b = new PlaceBuilder('platform');
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const PLANE = new THREE.PlaneGeometry(1, 1);

  /** Decorative box, never a collider. */
  const deco = (size, pos, material, shadow = false) => b.box({ size, pos, mat: material, collide: false, shadow });
  /** Unlit glowing box sharing a material. */
  const lit = (size, pos, material) => {
    const m = new THREE.Mesh(BOX, material); m.scale.set(...size); m.position.set(...pos); return b.add(m);
  };
  /** Flat textured face. */
  const face = (w, h, pos, rotY, material) => {
    const m = new THREE.Mesh(PLANE, material); m.scale.set(w, h, 1); m.position.set(...pos); m.rotation.y = rotY; return b.add(m);
  };
  /** Instanced boxes of one size at many positions. */
  const inst = (size, material, positions) => {
    const im = new THREE.InstancedMesh(BOX, material, positions.length);
    const d = new THREE.Object3D(); d.scale.set(...size);
    positions.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    im.instanceMatrix.needsUpdate = true; im.receiveShadow = true;
    return b.add(im);
  };

  /* ---------------- materials (each once) ---------------- */
  const wallTex = backWallTex();
  const mBackWall = mat({ map: PlaceBuilder.tiled(wallTex, LEN / H, 1), rough: 0.8 });
  const mEndWall = mat({ map: PlaceBuilder.tiled(wallTex, 0.75, 1), rough: 0.8 });
  const mHeadWall = mat({ map: PlaceBuilder.tiled(TEX.concrete({ base: '#4b4553', seed: 29 }), 2, 5), rough: 0.95 });
  const mOppWall = mat({ map: PlaceBuilder.tiled(oppWallTex(), (Z0 - ZT) / 3.7, 1), rough: 0.95 });
  const mPaving = mat({ map: PlaceBuilder.tiled(pavingTex(), 2.5, LEN / 2), rough: 0.62 });
  const mTactile = mat({ map: PlaceBuilder.tiled(tactileTex(), 1, LEN / 0.4), rough: 0.75 });
  const mEdgeLine = mat({ color: '#cfc5be', rough: 0.8 });
  const mBody = mat({ color: '#3a3541', rough: 0.95 });
  const mCoping = mat({ color: '#7d7166', rough: 0.9 });
  const mBed = mat({ map: PlaceBuilder.tiled(TEX.asphalt({ base: '#262b2a', seed: 31 }), 2, 70), rough: 1 });
  const mSleeper = mat({ color: '#3b3640', rough: 0.95 });
  const mRail = mat({ color: '#8f9a95', rough: 0.3, metal: 0.85 });
  const mSteel = mat({ color: PAL.n.concrete, rough: 0.5, metal: 0.6 });
  const mSteelPale = mat({ color: '#98a39e', rough: 0.4, metal: 0.5 });
  const mDark = mat({ color: '#1b1720', rough: 0.9 });
  const mTunnel = mat({ color: '#221d29', rough: 1 });
  const mCanopy = mat({ map: PlaceBuilder.tiled(TEX.ribbed({ base: '#4a4454' }), 6, 1), rough: 0.6, metal: 0.3 });
  const mBeam = mat({ color: '#3f3550', rough: 0.6, metal: 0.3 });
  const mColumn = mat({ color: '#4b2f6e', rough: 0.55, metal: 0.1 });
  const mColumnBase = mat({ color: '#45404d', rough: 0.95 });
  const mGreenPaint = mat({ color: PAL.green.mid, rough: 0.4, metal: 0.1 });
  const mGreenDeep = mat({ color: PAL.green.deep, rough: 0.5 });
  const mPaper = mat({ color: '#d8cdc5', rough: 0.95 });
  const mGlass = mat({ color: '#2a2233', rough: 0.25, metal: 0.2 });
  const shutterTex = TEX.ribbed({ base: '#6d6875', n: 24 });
  shutterTex.center.set(0.5, 0.5); shutterTex.rotation = Math.PI / 2; shutterTex.repeat.set(2, 1);
  const mShutter = mat({ map: shutterTex, rough: 0.4, metal: 0.7 });
  const mContact = new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false });
  const mSkyline = mat({
    color: '#17121d', rough: 1, emissive: '#ffffff', emissiveIntensity: 0.9,
    emissiveMap: TEX.windows({ cols: 7, rows: 9, lit: 0.13, colors: [PAL.violet.glow, PAL.violet.bright, PAL.green.glow], dark: '#000000', seed: 37 }),
  });

  const gTube = glow(PAL.green.glow, 2.3);
  const gTubeDead = glow('#4d5a55', 1);
  const gLightbox = glow(PAL.violet.mid, 1.55);
  const gShutterGap = glow(PAL.green.mid, 0.8);
  const gGreenDot = glow(PAL.green.glow, 2.4);
  const gSodium = glow(PAL.orange.glow, 3);
  const gSky = new THREE.MeshBasicMaterial({ map: skyTex() });
  const gSkyLid = glow('#221630', 1);
  const gBoard = litMap(boardTex(), 1.7);
  const gClock = litMap(clockTex(), 1.6);
  const gName = litMap(nameTex(), 1.05);
  const gVend = litMap(vendTex(), 1.2);
  const mPoster = mat({ map: posterTex(), rough: 0.9 });

  /* ---------------- platform slab and edge ---------------- */
  deco([5.24, 1.09, LEN + 0.24], [-0.12, -0.555, ZMID], mBody);
  b.floor(5, LEN, mPaving, { cx: 0, cz: ZMID });
  b.floor(0.4, LEN, mTactile, { y: 0.006, cx: 1.95, cz: ZMID });               // orange tactile strip
  b.floor(0.12, LEN, mEdgeLine, { y: 0.006, cx: 2.36, cz: ZMID });             // N5 edge line
  deco([0.14, 0.1, LEN], [2.5, -0.06, ZMID], mCoping);                          // nosing
  {
    const g1 = b.floor(0.45, LEN, mContact, { y: 0.004, cx: XB + 0.225, cz: ZMID }); // grime at the wall foot
    g1.renderOrder = 1;
  }
  // nobody falls onto the tracks
  b.collider(2.3, 3.3, ZH - 0.2, Z0 + 0.1, 'platform-edge');

  /* ---------------- walls ---------------- */
  b.wall(XB - 0.12, Z0 + 0.12, XB - 0.12, ZH - 0.12, 3.5, mBackWall);
  const door = b.doorWall({ at: [0.5, Z0], facing: 'z-', span: [XB - 0.24, XE], h: H, mat: mEndWall });
  // near end: the line stops here (terminus), wall rises out of sight
  deco([5.2, 15.1, 0.24], [5.1, 6.45, Z0], mHeadWall);
  // far end: headwall with the tunnel mouth over the tracks
  b.box({ size: [5.24, 14, 0.3], pos: [-0.12, 7, ZH - 0.15], mat: mHeadWall });
  deco([5.2, 10.6, 0.3], [5.1, 8.7, ZH - 0.15], mHeadWall);
  deco([1.8, 4.5, 0.3], [6.8, 1.15, ZH - 0.15], mHeadWall);
  deco([5.3, 0.25, 0.42], [5.1, 3.5, ZH - 0.1], mColumnBase);                   // portal lintel band
  // opposite wall (continues as the tunnel's right side)
  deco([0.24, 3.7, Z0 - ZT + 0.2], [XO + 0.12, 0.75, (Z0 + ZT) / 2], mOppWall);
  deco([0.36, 0.1, LEN], [XO + 0.1, 2.65, ZMID], mCoping);
  deco([0.3, 0.22, Z0 - ZT], [XO - 0.15, BED + 0.11, (Z0 + ZT) / 2], mSleeper); // cable trough

  /* ---------------- canopy ---------------- */
  deco([5.54, 0.3, LEN + 0.24], [0.03, H + 0.15, ZMID], mCanopy);
  deco([0.14, 0.14, LEN], [-0.9, H - 0.07, ZMID], mBeam);
  deco([0.14, 0.14, LEN], [1.9, H - 0.07, ZMID], mBeam);
  deco([0.05, 0.05, LEN], [XB + 0.04, 2.85, ZMID], mSteel);                     // conduit
  deco([0.03, 0.1, LEN], [XB + 0.015, 0.05, ZMID], mColumnBase);                // skirting

  /* ---------------- tracks ---------------- */
  b.floor(3.7, Z0 - ZT + 0.3, mBed, { y: BED, cx: 4.25, cz: (Z0 + ZT) / 2 });
  deco([0.07, 0.15, Z0 - ZT - 1.6], [3.48, BED + 0.17, (Z0 + ZT) / 2 - 0.8], mRail);
  deco([0.07, 0.15, Z0 - ZT - 1.6], [4.92, BED + 0.17, (Z0 + ZT) / 2 - 0.8], mRail);
  {
    const p = [];
    for (let z = 1.2; z > ZT; z -= 0.65) p.push([4.2, BED + 0.05, z]);
    inst([2.4, 0.1, 0.24], mSleeper, p);
  }
  // buffer stop
  deco([0.14, 1.0, 0.14], [3.48, BED + 0.5, 1.75], mSteel);
  deco([0.14, 1.0, 0.14], [4.92, BED + 0.5, 1.75], mSteel);
  deco([2.3, 0.26, 0.2], [4.2, BED + 0.95, 1.7], mPaper);
  deco([0.5, 0.27, 0.21], [3.6, BED + 0.95, 1.7], mDark);
  deco([0.5, 0.27, 0.21], [4.8, BED + 0.95, 1.7], mDark);
  // what the wind left on the ballast
  deco([0.3, 0.01, 0.21], [3.9, BED + 0.012, -7.3], mPaper).rotation.y = 0.5;
  deco([0.2, 0.01, 0.14], [5.3, BED + 0.012, -19.6], mPaper).rotation.y = -0.9;
  deco([0.26, 0.01, 0.18], [3.1, BED + 0.012, -34.2], mPaper).rotation.y = 1.2;

  /* ---------------- tunnel ---------------- */
  const TL = ZH - ZT; const TZ = (ZH + ZT) / 2;
  deco([0.24, 4.5, TL], [XE + 0.12, 1.15, TZ], mTunnel);                        // left side (and the mouth's pier)
  deco([4.0, 0.3, TL], [4.3, 3.55, TZ], mTunnel);                               // roof
  deco([0.24, 0.9, TL], [XO + 0.12, 3.0, TZ - 0.2], mTunnel);                   // closes the slit above the far wall
  {
    const l = [], r = [], t = [];
    for (let z = ZH - 3; z > ZT; z -= 6) { l.push([2.83, 1.15, z]); r.push([5.82, 1.15, z]); t.push([4.32, 3.3, z]); }
    inst([0.18, 4.5, 0.3], mTunnel, l); inst([0.18, 4.5, 0.3], mTunnel, r); inst([3.2, 0.2, 0.3], mTunnel, t);
  }
  deco([0.04, 0.04, TL], [XO - 0.04, 1.9, TZ], mSteel);                         // tunnel cable

  // THE ANOMALY: two tail lights that never get smaller. One sprite, sized in
  // screen space, so neither the lights nor the gap between them changes as you approach.
  const tailMat = new THREE.SpriteMaterial({
    map: blobTex(256, 64, [64, 192], 30), color: new THREE.Color(1.5, 1.5, 1.5),
    transparent: true, depthWrite: false, fog: false, sizeAttenuation: false, blending: THREE.AdditiveBlending,
  });
  const tail = new THREE.Sprite(tailMat);
  tail.scale.set(0.056, 0.014, 1); tail.position.set(4.2, 0.0, -96);
  b.add(tail);

  /* ---------------- sky beyond the far wall ---------------- */
  face(LEN + 0.4, 13, [7.6, 7.5, ZMID], -Math.PI / 2, gSky);
  b.ceiling(5.4, LEN + 0.4, gSkyLid, { y: 14, cx: 5.1, cz: ZMID });
  [[-4, 6.5, 7], [-13, 9.5, 5], [-21.5, 5.6, 9], [-33, 8.2, 8], [-42, 6.2, 6], [-51, 10, 9], [-61, 7.2, 7]]
    .forEach(([z, h, w]) => deco([0.6, h, w], [7.05, h / 2, z], mSkyline));
  // overhead line: masts on the far wall, arms over the track
  for (let z = -6; z > ZH; z -= 12) {
    deco([0.14, 2.7, 0.14], [XO + 0.12, 3.95, z], mBeam);
    deco([1.9, 0.07, 0.07], [5.07, 5.05, z], mBeam);
  }
  deco([0.025, 0.025, LEN], [4.2, 4.6, ZMID], mDark);
  deco([0.02, 0.02, LEN], [4.2, 5.0, ZMID], mDark);

  /* ---------------- opposite wall: blank lightboxes every 6 m ---------------- */
  for (let z = -3; z > ZH; z -= 6) {
    deco([0.08, 1.42, 2.72], [XO - 0.04, 1.45, z], mDark);
    lit([0.02, 1.26, 2.56], [XO - 0.09, 1.45, z], gLightbox);
  }

  /* ---------------- columns, beams, tubes every 6 m ---------------- */
  const COLX = -0.9, TUBEX = 0.9, DEAD_Z = -30;
  let n = 1;
  for (let z = -6; z > ZH + 1; z -= 6, n++) {
    b.box({ size: [0.28, H - 0.14, 0.28], pos: [COLX, (H - 0.14) / 2, z], mat: mColumn });
    deco([0.42, 0.14, 0.42], [COLX, 0.07, z], mColumnBase);
    deco([0.3, 0.08, 0.3], [COLX, 1.1, z], mGreenPaint);
    face(0.2, 0.2, [COLX, 2.15, z + 0.143], 0, mat({ map: numberTex(n), rough: 0.6 }));
  }
  for (let z = 0; z > ZH + 1; z -= 6) {
    deco([5.3, 0.2, 0.18], [0.15, H - 0.1, z], mBeam);
    deco([0.16, 0.06, 1.32], [TUBEX, H - 0.23, z], mSteelPale);
    lit([0.05, 0.05, 1.2], [TUBEX, H - 0.285, z], z === DEAD_Z ? gTubeDead : gTube); // one dead tube
  }

  /* ---------------- departure board (light 1, the one shadow caster) ---------------- */
  deco([1.72, 0.62, 0.14], [0.9, 2.6, -3], mDark);
  face(1.6, 0.5, [0.9, 2.6, -2.928], 0, gBoard);
  face(1.6, 0.5, [0.9, 2.6, -3.072], Math.PI, gBoard);
  deco([0.03, 0.3, 0.03], [0.3, 3.05, -3], mSteel);
  deco([0.03, 0.3, 0.03], [1.5, 3.05, -3], mSteel);
  const boardLight = b.spot(PAL.violet.glow, 11, [0.9, 2.3, -3.1], [-0.5, 0, -7.6], { angle: 1.05, penumbra: 0.75, distance: 14, shadow: true });

  /* ---------------- real lights 3–5 ---------------- */
  b.point(PAL.green.glow, 3.6, [TUBEX, H - 0.36, 0], { distance: 10 });
  b.point(PAL.green.glow, 3.2, [TUBEX, H - 0.36, -6], { distance: 10 });

  /* ---------------- shuttered exit with 出口 EXIT (z -4.9 .. -2.7) ---------------- */
  {
    const z = -3.8, x = XB;
    deco([0.05, 2.0, 2.2], [x + 0.03, 1.3, z], mShutter);
    deco([0.07, 0.07, 2.2], [x + 0.04, 0.32, z], mSteel);                       // bottom bar, stuck 0.3 m up
    lit([0.02, 0.28, 2.2], [x + 0.012, 0.14, z], gShutterGap);                  // stairwell light under it
    deco([0.1, 2.34, 0.1], [x + 0.05, 1.17, z - 1.15], mSteel);
    deco([0.1, 2.34, 0.1], [x + 0.05, 1.17, z + 1.15], mSteel);
    deco([0.16, 0.22, 2.4], [x + 0.08, 2.41, z], mSteel);                       // shutter box
    deco([0.86, 0.34, 0.08], [x + 0.47, 2.72, z], mGreenDeep);                  // projecting sign body
    const lines = [{ text: '出口', size: 100, weight: 700 }, { text: 'E X I T', size: 44, weight: 600 }];
    const o = { width: 0.8, height: 0.3, lit: true, strength: 1.5, bg: PAL.green.mid, color: PAL.n.paper };
    const s1 = b.sign(lines, { ...o, pos: [x + 0.47, 2.72, z + 0.042], rotY: 0 });
    const s2 = new THREE.Mesh(s1.geometry, s1.material); s2.position.set(x + 0.47, 2.72, z - 0.042); s2.rotation.y = Math.PI; b.add(s2);
    b.point(PAL.green.bright, 2.2, [x + 0.5, 2.48, z], { distance: 7 });
  }

  /* ---------------- closed ticket window and its long sill (z -10.35 .. -6.75) ---------------- */
  const SILL_Y = 0.92;
  {
    const z = -7.6, x = XB;
    b.box({ size: [0.36, 0.05, 3.6], pos: [x + 0.18, SILL_Y - 0.025, -8.55], mat: mSteelPale });
    for (const bz of [-6.95, -8.55, -10.15]) deco([0.3, 0.22, 0.04], [x + 0.15, 0.76, bz], mSteel);
    deco([0.04, 1.0, 1.4], [x + 0.02, 1.55, z], mGlass);                        // glass, blind down behind it
    deco([0.03, 0.82, 1.3], [x + 0.045, 1.62, z], mShutter);
    deco([0.07, 0.06, 1.52], [x + 0.035, 2.08, z], mSteelPale);
    deco([0.07, 0.06, 1.52], [x + 0.035, 1.02, z], mSteelPale);
    deco([0.07, 1.06, 0.06], [x + 0.035, 1.55, z - 0.73], mSteelPale);
    deco([0.07, 1.06, 0.06], [x + 0.035, 1.55, z + 0.73], mSteelPale);
    deco([0.2, 0.012, 0.3], [x + 0.2, SILL_Y + 0.006, z + 0.45], mSteel);       // coin tray
    b.sign([{ text: '售票', size: 64, weight: 700 }, { text: 'T I C K E T S', size: 28, weight: 600 }],
      { width: 1.4, height: 0.36, lit: true, strength: 0.95, bg: PAL.violet.deep, color: PAL.n.paper, pos: [x + 0.012, 2.36, z], rotY: Math.PI / 2 });
    const note = b.sign([{ text: '本窗口暂停服务', size: 58, font: KAITI, color: PAL.n.ink }, { text: '末班车已开出', size: 46, font: KAITI, color: PAL.n.ink }],
      { width: 0.36, height: 0.24, bg: '#d8cdc5', pos: [x + 0.065, 1.5, z - 0.2], rotY: Math.PI / 2 });
    note.rotation.z = 0.05;                                                      // taped up in a hurry
  }

  /* ---------------- benches: three green seats on a bar, bolted down ---------------- */
  const benchParts = (g) => {
    const add = (size, pos, material) => {
      const m = new THREE.Mesh(BOX, material); m.scale.set(...size); m.position.set(...pos);
      m.castShadow = false; m.receiveShadow = true; g.add(m);
    };
    add([0.08, 0.08, 1.62], [0, 0.36, 0], mSteel);
    add([0.3, 0.34, 0.06], [0, 0.17, -0.62], mSteel);
    add([0.3, 0.34, 0.06], [0, 0.17, 0.62], mSteel);
    for (const dz of [-0.53, 0, 0.53]) {
      add([0.44, 0.05, 0.47], [0.02, 0.43, dz], mGreenPaint);
      add([0.04, 0.36, 0.47], [-0.2, 0.7, dz], mGreenPaint);
    }
  };
  const BENCH_X = -2.12, SKEW_Z = -39;
  for (const z of [-15, -27, -39, -51]) {
    const g = new THREE.Group(); g.position.set(BENCH_X, 0, z);
    if (z === SKEW_Z) { g.rotation.y = -0.11; g.position.x += 0.07; }           // the one bench out of line
    benchParts(g); b.add(g);
    b.collider(XB, BENCH_X + 0.32, z - 0.86, z + 0.86, 'bench');
  }
  // evidence of people: a paper cup, a folded paper
  {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.1, 12), mPaper);
    cup.position.set(BENCH_X + 0.05, 0.505, -27.5); b.add(cup);
    deco([0.28, 0.02, 0.2], [BENCH_X + 0.04, 0.465, -50.5], mPaper).rotation.y = 0.3;
  }

  /* ---------------- nameboards and posters on the back wall ---------------- */
  for (const z of [-15, -51]) {
    deco([0.05, 0.62, 2.7], [XB + 0.025, 2.2, z], mDark);
    face(2.6, 0.56, [XB + 0.052, 2.2, z], Math.PI / 2, gName);
  }
  for (const z of [-27, -39]) {
    deco([0.03, 1.1, 0.78], [XB + 0.015, 1.9, z], mSteelPale);
    face(0.7, 1.02, [XB + 0.032, 1.9, z], Math.PI / 2, mPoster);
  }
  for (let z = -12; z > ZH; z -= 12) deco([0.08, 0.2, 0.16], [XB + 0.04, 2.72, z], mSteel); // junction boxes
  for (let z = -9; z > ZH; z -= 12) deco([0.3, 0.012, 0.3], [-1.6, 0.006, z], mDark);        // floor drains

  /* ---------------- vending machine (orange, emissive only) ---------------- */
  {
    const z = -21, fx = XB + 0.78;
    b.box({ size: [0.76, 1.85, 0.96], pos: [XB + 0.4, 0.925, z], mat: mat({ color: '#6b4426', rough: 0.35, metal: 0.1 }) });
    face(0.58, 1.02, [fx + 0.006, 1.2, z - 0.14], Math.PI / 2, gVend);
    deco([0.02, 1.1, 0.24], [fx, 1.2, z + 0.33], mDark);                         // coin panel
    lit([0.012, 0.05, 0.12], [fx + 0.012, 1.45, z + 0.33], gGreenDot);           // its little display
    deco([0.03, 0.2, 0.6], [fx, 0.38, z - 0.14], mDark);                         // delivery flap
    b.sign([{ text: '饮料', size: 84, weight: 700 }, { text: 'D R I N K S', size: 36, weight: 600 }],
      { width: 0.9, height: 0.3, lit: true, strength: 1.15, bg: PAL.orange.mid, color: PAL.n.paper, pos: [fx + 0.006, 1.68, z], rotY: Math.PI / 2 });
  }

  /* ---------------- platform clock ---------------- */
  const colon = [];
  {
    const x = 0.1, y = 2.58, z = -27;
    deco([0.72, 0.34, 0.16], [x, y, z], mDark);
    face(0.64, 0.28, [x, y, z + 0.082], 0, gClock);
    face(0.64, 0.28, [x, y, z - 0.082], Math.PI, gClock);
    deco([0.03, 0.45, 0.03], [x, 2.975, z], mSteel);
    for (const sz of [0.084, -0.084]) for (const dy of [0.045, -0.045]) colon.push(lit([0.022, 0.022, 0.004], [x, y + dy, z + sz], gGreenDot));
  }

  /* ---------------- small fittings ---------------- */
  for (const z of [-12, -24, -36, -48, -60]) deco([0.2, 0.2, 0.26], [-0.3, H - 0.3, z], mColumnBase); // loudspeakers
  deco([0.12, 0.12, 0.22], [1.9, H - 0.2, -1.2], mDark);                        // cameras
  deco([0.12, 0.12, 0.22], [1.9, H - 0.2, -43.2], mDark);
  // help point on a column
  deco([0.2, 0.36, 0.05], [COLX, 1.42, -18 + 0.165], mGreenPaint);
  lit([0.03, 0.03, 0.01], [COLX, 1.52, -18 + 0.195], gGreenDot);
  // litter bin
  {
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.72, 16), mSteel);
    bin.position.set(COLX, 0.36, -24.55); bin.receiveShadow = true; b.add(bin);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.1, 16), mGreenDeep);
    band.position.set(COLX, 0.6, -24.55); b.add(band);
    b.collider(COLX - 0.2, COLX + 0.2, -24.75, -24.35, 'bin');
  }
  // worn floor lettering behind the line
  {
    const lines = [{ text: '请在线后候车', size: 64, weight: 700 }, { text: 'W A I T   B E H I N D   T H E   L I N E', size: 26, weight: 600 }];
    const s1 = b.sign(lines, { width: 1.6, height: 0.4, color: '#cfc5be', pos: [1.0, 0.007, -8.5] });
    s1.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); s1.material.opacity = 0.55;
    const s2 = new THREE.Mesh(s1.geometry, s1.material); s2.position.set(1.0, 0.007, -44.5); s2.rotation.copy(s1.rotation); b.add(s2);
  }
  // convex mirror by the tunnel mouth
  {
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 10, 0, Math.PI * 2, 0, 0.75),
      mat({ color: '#aab5b0', rough: 0.12, metal: 0.95, emissive: PAL.violet.deep, emissiveIntensity: 0.5 }));
    mirror.rotation.set(Math.PI / 2 + 0.25, 0, 0); mirror.position.set(1.7, 2.3, -62.9); b.add(mirror);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 20), mDark);
    back.rotation.set(Math.PI / 2 + 0.25, 0, 0); back.position.set(1.7, 2.228, -62.615); b.add(back);
    deco([0.03, 0.95, 0.03], [1.7, 2.72, -62.64], mSteel);
  }
  // far headwall: a staff door that is only a door-shaped plate, and the end-of-platform notice
  deco([0.92, 2.05, 0.04], [-1.2, 1.025, ZH + 0.02], mSteel);
  deco([0.03, 0.12, 0.05], [-0.86, 1.0, ZH + 0.05], mSteelPale);
  b.sign([{ text: '员工通道', size: 80, weight: 700 }, { text: 'S T A F F   O N L Y', size: 34, weight: 600 }],
    { width: 0.6, height: 0.2, bg: PAL.violet.deep, color: PAL.n.paper, pos: [-1.2, 1.6, ZH + 0.042] });
  b.sign([{ text: '站台尽头', size: 92, weight: 700 }, { text: 'E N D   O F   P L A T F O R M', size: 34, weight: 600 }],
    { width: 1.4, height: 0.42, lit: true, strength: 0.9, bg: PAL.violet.mid, color: PAL.n.paper, pos: [0.9, 2.2, ZH + 0.012] });

  /* ---------------- the one warm light far away (light 6) ---------------- */
  deco([0.06, 0.06, 0.55], [5.0, 4.12, ZH + 0.27], mSteel);
  deco([0.3, 0.1, 0.46], [5.0, 4.04, ZH + 0.5], mDark);
  lit([0.22, 0.03, 0.32], [5.0, 3.98, ZH + 0.5], gSodium);
  const haloMat = new THREE.SpriteMaterial({
    map: blobTex(128, 128, [64], 62), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0.85,
  });
  const halo = new THREE.Sprite(haloMat); halo.scale.set(2.6, 2.6, 1); halo.position.set(5.0, 3.95, ZH + 0.55); b.add(halo);
  b.spot(PAL.orange.bright, 7, [5.0, 3.95, ZH + 0.5], [3.6, BED, ZH + 5.5], { angle: Math.PI / 6, penumbra: 0.7, distance: 16 });

  /* ---------------- animation (no allocation) ---------------- */
  const boardBase = gBoard.color.clone();
  const deadBase = gTubeDead.color.clone(), deadFlash = gTube.color.clone();
  const boardI = boardLight.intensity;
  b.onUpdate((dt, t) => {
    // the board's backlight breathes and occasionally dips
    const dip = Math.sin(t * 13.1) * Math.sin(t * 0.73) > 0.93 ? 0.82 : 1;
    const k = (0.97 + 0.03 * Math.sin(t * 47.0)) * dip;
    gBoard.color.copy(boardBase).multiplyScalar(k);
    boardLight.intensity = boardI * k;
    // the dead tube still tries to strike, now and then
    const strike = Math.sin(t * 0.61) * Math.sin(t * 9.7 + Math.sin(t * 2.3) * 3) > 0.9 ? 0.22 : 0;
    gTubeDead.color.copy(deadBase).lerp(deadFlash, strike);
    // clock colon
    const on = t % 1 < 0.5;
    for (let i = 0; i < colon.length; i++) colon[i].visible = on;
    // tail lights shimmer through the tunnel air; sodium halo barely breathes
    tailMat.opacity = 0.9 + 0.07 * Math.sin(t * 1.7) * Math.sin(t * 0.31);
    haloMat.opacity = 0.82 + 0.04 * Math.sin(t * 0.9);
  });

  return b.finish({
    env: {
      fog: '#221630', fogDensity: 0.028,
      ambient: '#311C4A', ambientGround: '#1a1226', ambientIntensity: 1.5,
      background: '#221630', exposure: 0.9,
      // light 2: dusk sky band above the opposite wall, elevation about 12 degrees
      sky: { color: '#A467E9', intensity: 1.0, from: [10, 2.1, -2] },
    },
    door,
    bounds: { minX: XB, maxX: 2.3, minZ: ZH, maxZ: Z0 - 0.12 },
    thingSpots: [
      { pos: [XB + 0.2, SILL_Y + 0.012, -7.15] },          // the ticket-window tray: where a ticket would be left
      { pos: [BENCH_X + 0.02, 0.455, -15] },       // middle seat of the first bench
    ],
    wish: { signPos: [XB + 0.012, 1.55, -9.6], signRotY: Math.PI / 2, spot: [XB + 0.2, SILL_Y, -9.6] },
    resident: { pos: [0.3, 0, -11.2], yaw: Math.atan2(-2.6, 1.6) },
  });
}
