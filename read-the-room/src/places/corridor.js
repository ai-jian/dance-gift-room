/**
 * corridor — 没有门牌的楼道
 *
 * The corridor of an old apartment block where every door is the same and none
 * has a number. Low key; dominant green (dado, tube light on N4 plaster),
 * secondary violet (the steel doors, the dusk in the lattice window), accent
 * orange (one neighbour's light far away, the lift button, the fire-hose cabinet).
 *
 * Plan (local metres, corridor runs along Z):
 *   x = -0.70  door wall inner face  (the portal door is at z = 0, facing x+)
 *   x = +0.70  opposite wall inner face (an identical door directly opposite)
 *   z = -32.4  lift end          z = +32.4  lattice-window end
 *   doors every 3.6 m at z = 3.6 k, k = -8..8 on both sides
 *   ceiling tubes every 3.6 m at z = 3.6 i - 30.6, i = 0..17 (between the doors)
 *
 * Anomaly (the only one): each peephole lights faintly as the player passes and
 * goes dark behind them.
 *
 * See design/place-contract.md and design/art-bible.md (sections 2-6, 9, 11, 12).
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, canvasTexture, rng, PlaceBuilder, DOOR } from '../engine/kit.js';

/* ------------------------------------------------------------------ */
/* Dimensions                                                          */
/* ------------------------------------------------------------------ */

const HALF_W = 0.70;          // corridor is 1.40 m wide
const H = 2.50;               // ceiling
const HALF_L = 32.4;          // 64.8 m long
const MODULE = 3.6;           // door + tube module
const WALL_T = DOOR.wallT;    // 0.24
const DOOR_K = 8;             // doors at k = -8..8
const N_FIX = 18;             // ceiling fixtures
const FIX_Z0 = -30.6;         // z of fixture 0
const DEAD_FIX = 5;           // z = -12.6: the one failed fitting
const FLICKER_FIX = 11;       // z = +9.0: drops out 80 ms every 2-7 s
const WARM_K = 7;             // the neighbour who is still awake (opposite side)
const OUT_OF_LINE_MAT_K = 2;  // the one doormat that is not square to its door
const TUBE_CD = 2.0;            // candela of the nearest tube (rel 1.0)

const KAITI = '"Kaiti SC","STKaiti","KaiTi",serif';

const mix = (a, b, t) => `#${new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString()}`;
const rgba = (hex, a) => {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
};

/* ------------------------------------------------------------------ */
/* Canvas maps (each made once per build)                              */
/* ------------------------------------------------------------------ */

/** M1 plaster for one 3.6 m x 2.5 m wall module: N4 above, green dado below 1.10 m, grime band, stamped ads. */
function wallTexture() {
  const upper = mix(PAL.n.tile, PAL.n.putty, 0.18);
  const dado = mix(PAL.green.mid, PAL.green.deep, 0.35);
  return canvasTexture(1024, (ctx, s) => {
    const r = rng(41);
    const X = s / MODULE, Y = s / H;
    const yOf = (h) => s - h * Y;
    ctx.fillStyle = upper; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = dado; ctx.fillRect(0, yOf(1.10), s, 1.10 * Y);
    // value mottle
    for (let i = 0; i < 5200; i++) {
      ctx.fillStyle = r() < 0.5 ? rgba(PAL.n.ink, 0.05 + r() * 0.08) : rgba(PAL.n.paper, 0.04 + r() * 0.07);
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2.5, 1 + r() * 2.5);
    }
    // roller streaks
    for (let i = 0; i < 110; i++) {
      ctx.fillStyle = r() < 0.6 ? rgba(PAL.n.ink, 0.015 + r() * 0.03) : rgba(PAL.n.paper, 0.015 + r() * 0.03);
      ctx.fillRect(r() * s, 0, 2 + r() * 9, s);
    }
    // damp drips from the ceiling line
    for (let i = 0; i < 7; i++) {
      const x = r() * s, len = (0.25 + r() * 0.7) * Y, w = 6 + r() * 26;
      const g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, rgba(PAL.n.asphalt, 0.20)); g.addColorStop(1, rgba(PAL.n.asphalt, 0));
      ctx.fillStyle = g; ctx.fillRect(x, 0, w, len);
    }
    // chipped paint on the dado showing an older, paler coat
    for (let i = 0; i < 16; i++) {
      const x = r() * s, y = yOf(0.15 + r() * 0.9);
      ctx.fillStyle = rgba(mix(PAL.green.mid, PAL.n.tile, 0.45), 0.35 + r() * 0.3);
      ctx.beginPath(); ctx.ellipse(x, y, 3 + r() * 10, 2 + r() * 5, r() * 3, 0, Math.PI * 2); ctx.fill();
    }
    // dado edge line
    ctx.fillStyle = PAL.green.deep; ctx.fillRect(0, yOf(1.10) - 2, s, 6);
    // hand-height grime band 0.9-1.3 m
    const gb = ctx.createLinearGradient(0, yOf(1.36), 0, yOf(0.84));
    gb.addColorStop(0, rgba(PAL.n.asphalt, 0)); gb.addColorStop(0.5, rgba(PAL.n.asphalt, 0.26)); gb.addColorStop(1, rgba(PAL.n.asphalt, 0));
    ctx.fillStyle = gb; ctx.fillRect(0, yOf(1.36), s, 0.52 * Y);
    // darker where hands reach for the bell, either side of the door (the door sits on the seam u = 0)
    for (const u of [0.17, 0.83]) {
      const g = ctx.createRadialGradient(u * s, yOf(1.28), 4, u * s, yOf(1.28), 70);
      g.addColorStop(0, rgba(PAL.n.ink, 0.22)); g.addColorStop(1, rgba(PAL.n.ink, 0));
      ctx.fillStyle = g; ctx.fillRect(u * s - 80, yOf(1.28) - 80, 160, 160);
    }
    // tide mark above the skirting
    const tm = ctx.createLinearGradient(0, yOf(0.42), 0, yOf(0.10));
    tm.addColorStop(0, rgba(PAL.n.ink, 0)); tm.addColorStop(1, rgba(PAL.n.ink, 0.30));
    ctx.fillStyle = tm; ctx.fillRect(0, yOf(0.42), s, 0.32 * Y);
    // skirting
    ctx.fillStyle = mix(PAL.n.concrete, PAL.n.ink, 0.45); ctx.fillRect(0, yOf(0.10), s, 0.10 * Y);
    // contact gradients at ceiling and floor
    const ct = ctx.createLinearGradient(0, 0, 0, 0.15 * Y);
    ct.addColorStop(0, rgba(PAL.n.ink, 0.30)); ct.addColorStop(1, rgba(PAL.n.ink, 0));
    ctx.fillStyle = ct; ctx.fillRect(0, 0, s, 0.15 * Y);
    const cb = ctx.createLinearGradient(0, yOf(0.25), 0, yOf(0.10));
    cb.addColorStop(0, rgba(PAL.n.ink, 0)); cb.addColorStop(1, rgba(PAL.n.ink, 0.25));
    ctx.fillStyle = cb; ctx.fillRect(0, yOf(0.25), s, 0.15 * Y);

    // stamped service ads: always the same number, always smudged
    const stamp = (xm, hm, text, rot, px, ink, ground) => {
      ctx.save();
      ctx.translate(xm * X, yOf(hm)); ctx.rotate(rot); ctx.scale(X / Y, 1);
      ctx.globalAlpha = 0.62; ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineWidth = 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const w = px * 5.4, h = px * 2.9;
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.font = `700 ${px}px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`;
      ctx.fillText(text, 0, -px * 0.62);
      ctx.font = `700 ${Math.round(px * 0.8)}px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif`;
      ctx.fillText('电话 135 0000 0000', 0, px * 0.72, w - 8);
      // the smudge: a thumb dragged through the wet ink
      ctx.globalAlpha = 0.86; ctx.fillStyle = ground;
      ctx.beginPath(); ctx.ellipse(px * 0.95, px * 0.74, px * 1.75, px * 0.52, -0.06, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.25; ctx.fillStyle = ink;
      ctx.beginPath(); ctx.ellipse(px * 1.2, px * 0.80, px * 1.5, px * 0.3, -0.06, 0, Math.PI * 2); ctx.fill();
      // patchy print
      ctx.globalAlpha = 0.5; ctx.fillStyle = ground;
      for (let i = 0; i < 26; i++) ctx.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 1 + r() * 5, 1 + r() * 2);
      ctx.restore();
    };
    const ink = mix(PAL.violet.deep, PAL.n.ink, 0.45);
    stamp(1.02, 1.66, '疏通管道', -0.05, 22, ink, upper);
    stamp(2.58, 1.47, '开锁换锁', 0.04, 22, ink, upper);
    stamp(2.92, 1.88, '家电维修', -0.02, 20, ink, upper);
    stamp(1.30, 1.36, '搬家拉货', 0.07, 20, ink, upper);
    stamp(1.92, 0.72, '疏通管道', 0.03, 22, mix(PAL.n.ink, PAL.green.deep, 0.4), dado);
  });
}

/** M3 terrazzo for a 1.88 m square of floor: green border bands, brass strips, worn middle, dark at the walls. */
function floorTexture() {
  return canvasTexture(1024, (ctx, s) => {
    const r = rng(53);
    const PX = s / 1.88;
    const wallL = (WALL_T) * PX, wallR = s - WALL_T * PX;     // wall faces
    const border = 0.16 * PX;
    ctx.fillStyle = mix(PAL.n.putty, PAL.n.asphalt, 0.38); ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = mix(PAL.green.deep, PAL.n.putty, 0.22);
    ctx.fillRect(0, 0, wallL + border, s); ctx.fillRect(wallR - border, 0, s - wallR + border, s);
    const chips = [PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.concrete, PAL.n.concrete, PAL.n.concrete, PAL.n.concrete, PAL.green.mid];
    for (let i = 0; i < 5200; i++) {
      ctx.fillStyle = chips[(r() * chips.length) | 0];
      ctx.globalAlpha = 0.25 + r() * 0.45;
      const x = r() * s, y = r() * s, a = 0.8 + r() * 2.6;
      ctx.beginPath(); ctx.ellipse(x, y, a, a * (0.5 + r() * 0.5), r() * 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // worn, slightly polished track down the middle
    const wg = ctx.createLinearGradient(wallL, 0, wallR, 0);
    wg.addColorStop(0, rgba(PAL.n.paper, 0)); wg.addColorStop(0.5, rgba(PAL.n.paper, 0.10)); wg.addColorStop(1, rgba(PAL.n.paper, 0));
    ctx.fillStyle = wg; ctx.fillRect(wallL, 0, wallR - wallL, s);
    // brass strips: along both borders and across every 0.94 m
    ctx.fillStyle = mix(PAL.orange.mid, PAL.n.ink, 0.35);
    ctx.fillRect(wallL + border - 1.5, 0, 3, s); ctx.fillRect(wallR - border - 1.5, 0, 3, s);
    ctx.fillRect(wallL + border, 0, wallR - wallL - 2 * border, 3);
    ctx.fillRect(wallL + border, s / 2 - 1.5, wallR - wallL - 2 * border, 3);
    // stains
    for (let i = 0; i < 9; i++) {
      const x = r() * s, y = r() * s, rad = 30 + r() * 80;
      const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
      g.addColorStop(0, rgba(PAL.n.ink, 0.12)); g.addColorStop(1, rgba(PAL.n.ink, 0));
      ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // contact gradient at both wall bases (0.15 m)
    const c = 0.15 * PX;
    const gl = ctx.createLinearGradient(wallL, 0, wallL + c, 0);
    gl.addColorStop(0, rgba(PAL.n.ink, 0.42)); gl.addColorStop(1, rgba(PAL.n.ink, 0));
    ctx.fillStyle = gl; ctx.fillRect(wallL, 0, c, s);
    const gr = ctx.createLinearGradient(wallR - c, 0, wallR, 0);
    gr.addColorStop(0, rgba(PAL.n.ink, 0)); gr.addColorStop(1, rgba(PAL.n.ink, 0.42));
    ctx.fillStyle = gr; ctx.fillRect(wallR - c, 0, c, s);
  }, [1, (2 * HALF_L) / 1.88]);
}

/** Painted steel security door, 0.9 x 2.05 m: two pressed panels, the pale ghost of a paper that used to be pasted on. */
function doorTexture(base) {
  return canvasTexture(1024, (ctx, s) => {
    const r = rng(67);
    const X = s / DOOR.w, Y = s / DOOR.h;
    const yOf = (h) => s - h * Y;
    ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = r() < 0.5 ? rgba(PAL.n.ink, 0.03 + r() * 0.05) : rgba(PAL.violet.bright, 0.02 + r() * 0.035);
      ctx.fillRect(r() * s, 0, 1 + r() * 5, s);
    }
    // pressed panels (same places as the real door's insets: centres 0.55 and 1.45 m)
    for (const cy of [0.55, 1.45]) {
      const x0 = 0.12 * X, x1 = 0.78 * X, y0 = yOf(cy + 0.34), y1 = yOf(cy - 0.34);
      ctx.fillStyle = rgba(PAL.n.ink, 0.22); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      ctx.lineWidth = 5;
      ctx.strokeStyle = rgba(PAL.n.ink, 0.55);
      ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      ctx.strokeStyle = rgba(PAL.violet.glow, 0.22);
      ctx.beginPath(); ctx.moveTo(x1, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.stroke();
      // fine vertical pressing inside the panel
      for (let x = x0 + 0.045 * X; x < x1 - 0.02 * X; x += 0.06 * X) {
        ctx.fillStyle = rgba(PAL.n.ink, 0.28); ctx.fillRect(x, y0 + 14, 3, y1 - y0 - 28);
        ctx.fillStyle = rgba(PAL.violet.glow, 0.10); ctx.fillRect(x + 3, y0 + 14, 2, y1 - y0 - 28);
      }
    }
    // ghost of a removed paper diamond around the peephole, with two tape ends left behind
    ctx.save();
    ctx.translate(0.45 * X, yOf(1.50)); ctx.scale(1, Y / X); ctx.rotate(Math.PI / 4);
    const d = 0.115 * X;
    ctx.fillStyle = rgba(PAL.violet.bright, 0.10); ctx.fillRect(-d, -d, 2 * d, 2 * d);
    ctx.fillStyle = rgba(PAL.n.paper, 0.30); ctx.fillRect(-d - 6, -d - 6, 30, 14); ctx.fillRect(d - 24, d - 8, 30, 14);
    ctx.restore();
    // scuffs round the knob (right-hand side as you face the door)
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = rgba(PAL.n.tile, 0.05 + r() * 0.10); ctx.lineWidth = 1;
      const x = (0.70 + r() * 0.18) * X, y = yOf(0.86 + r() * 0.32);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 26); ctx.stroke();
    }
    // kick grime, edge shading
    const kg = ctx.createLinearGradient(0, yOf(0.32), 0, s);
    kg.addColorStop(0, rgba(PAL.n.ink, 0)); kg.addColorStop(1, rgba(PAL.n.ink, 0.5));
    ctx.fillStyle = kg; ctx.fillRect(0, yOf(0.32), s, 0.32 * Y);
    ctx.strokeStyle = rgba(PAL.n.ink, 0.45); ctx.lineWidth = 10; ctx.strokeRect(0, 0, s, s);
  });
}

/** Coir doormat with a border. */
function matTexture() {
  return canvasTexture(256, (ctx, s) => {
    const r = rng(71);
    ctx.fillStyle = mix(PAL.n.concrete, PAL.violet.deep, 0.45); ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = r() < 0.5 ? rgba(PAL.n.ink, 0.25) : rgba(PAL.n.putty, 0.16);
      ctx.fillRect(r() * s, r() * s, 1, 2 + r() * 3);
    }
    ctx.strokeStyle = rgba(PAL.n.ink, 0.6); ctx.lineWidth = 10; ctx.strokeRect(14, 14, s - 28, s - 28);
    const g = ctx.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s * 0.5);
    g.addColorStop(0, rgba(PAL.n.ink, 0.28)); g.addColorStop(1, rgba(PAL.n.ink, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  });
}

/** Enamelled meter box front, 0.5 x 0.7 m: seam, glass, a blank where the flat number goes. */
function meterTexture() {
  const base = mix(PAL.n.tile, PAL.n.concrete, 0.35);
  return canvasTexture(256, (ctx, s) => {
    const r = rng(79);
    ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
    const eg = ctx.createRadialGradient(s / 2, s / 2, s * 0.2, s / 2, s / 2, s * 0.75);
    eg.addColorStop(0, rgba(PAL.n.putty, 0)); eg.addColorStop(1, rgba(PAL.n.putty, 0.45));
    ctx.fillStyle = eg; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = rgba(PAL.n.ink, 0.55); ctx.lineWidth = 3; ctx.strokeRect(12, 10, s - 24, s - 20);
    // meter glass with the dial behind it
    ctx.fillStyle = mix(PAL.n.ink, PAL.green.deep, 0.3); ctx.fillRect(48, 40, 160, 62);
    ctx.fillStyle = rgba(PAL.n.tile, 0.5); ctx.fillRect(70, 54, 116, 16);
    ctx.fillStyle = rgba(PAL.n.ink, 0.8);
    for (let i = 0; i < 6; i++) ctx.fillRect(74 + i * 19, 57, 13, 10);
    ctx.fillStyle = rgba(PAL.n.tile, 0.35); ctx.fillRect(84, 82, 88, 5);
    // label, and the paler rectangle where the flat number was
    ctx.fillStyle = rgba(PAL.n.ink, 0.75); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 22px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif'; ctx.fillText('电表', s / 2, 128);
    ctx.font = '700 10px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif'; ctx.fillText('M E T E R', s / 2, 146);
    ctx.fillStyle = rgba(PAL.n.paper, 0.35); ctx.fillRect(84, 164, 88, 30);
    // keyhole, rust runs
    ctx.fillStyle = rgba(PAL.n.ink, 0.8); ctx.beginPath(); ctx.arc(226, 132, 5, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 7; i++) {
      const x = 20 + r() * (s - 40), g = ctx.createLinearGradient(0, 200, 0, s);
      g.addColorStop(0, rgba(PAL.orange.deep, 0)); g.addColorStop(1, rgba(PAL.orange.deep, 0.5));
      ctx.fillStyle = g; ctx.fillRect(x, 200, 2 + r() * 5, s - 200);
    }
  });
}

/** Soft round falloff for the far warm light's halo. */
function haloTexture() {
  return canvasTexture(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  });
}

/* ------------------------------------------------------------------ */
/* build                                                               */
/* ------------------------------------------------------------------ */

/**
 * Builds the corridor.
 * @returns {object} PlaceDef (see design/place-contract.md); no `wish`, no `resident`.
 */
export function build() {
  const b = new PlaceBuilder('corridor');

  /* ---------- shared geometry ---------- */
  const UB = new THREE.BoxGeometry(1, 1, 1);
  const UCY = new THREE.CylinderGeometry(1, 1, 1, 14);
  const UCX = new THREE.CylinderGeometry(1, 1, 1, 14).rotateZ(Math.PI / 2);
  const UCZ = new THREE.CylinderGeometry(1, 1, 1, 14).rotateX(Math.PI / 2);
  const USPH = new THREE.SphereGeometry(1, 14, 10);

  /* ---------- materials (each once) ---------- */
  const leafColor = mix(PAL.violet.deep, PAL.violet.mid, 0.28);
  const wallTex = wallTexture();
  const M = {
    wall: mat({ map: wallTex, rough: 0.9 }),
    wallCore: mat({ color: mix(PAL.n.tile, PAL.n.concrete, 0.45), rough: 0.92 }),
    floor: mat({ map: floorTexture(), rough: 0.55 }),
    ceiling: mat({ map: PlaceBuilder.tiled(TEX.plaster({ base: mix(PAL.n.tile, PAL.n.concrete, 0.3), stain: PAL.n.concrete, seed: 31 }), 1, 34), rough: 0.92 }),
    skirting: mat({ color: mix(PAL.n.concrete, PAL.n.ink, 0.45), rough: 0.7 }),
    door: mat({ map: doorTexture(leafColor), rough: 0.5, metal: 0.25 }),
    frame: mat({ color: PAL.n.dusk, rough: 0.6 }),
    brass: mat({ color: PAL.orange.mid, rough: 0.35, metal: 0.55 }),
    brassDull: mat({ color: mix(PAL.orange.mid, PAL.n.putty, 0.4), rough: 0.5, metal: 0.4 }),
    steel: mat({ color: PAL.n.tile, rough: 0.35, metal: 0.55 }),
    steelDark: mat({ color: PAL.n.concrete, rough: 0.5, metal: 0.4 }),
    enamel: mat({ color: mix(PAL.n.paper, PAL.n.putty, 0.4), rough: 0.3, metal: 0.1 }),
    meter: mat({ map: meterTexture(), rough: 0.35, metal: 0.1 }),
    greenPaint: mat({ color: PAL.green.deep, rough: 0.5, metal: 0.15 }),
    greenPlastic: mat({ color: PAL.green.mid, rough: 0.45 }),
    orangeEnamel: mat({ color: PAL.orange.mid, rough: 0.35, metal: 0.1 }),
    wood: mat({ map: TEX.wood({ base: mix(PAL.orange.deep, PAL.orange.mid, 0.25), dark: mix(PAL.orange.deep, PAL.n.ink, 0.6), planks: 3, seed: 37 }), rough: 0.6 }),
    woodDark: mat({ color: mix(PAL.orange.deep, PAL.n.ink, 0.3), rough: 0.65 }),
    cardboard: mat({ color: mix(PAL.orange.mid, PAL.n.putty, 0.55), rough: 0.95 }),
    tape: mat({ color: mix(PAL.orange.deep, PAL.n.putty, 0.3), rough: 0.5 }),
    paper: mat({ color: mix(PAL.n.paper, PAL.n.putty, 0.45), rough: 0.95 }),
    terracotta: mat({ color: mix(PAL.orange.deep, PAL.orange.mid, 0.35), rough: 0.9 }),
    soil: mat({ color: mix(PAL.orange.deep, PAL.n.ink, 0.6), rough: 1 }),
    leaf: mat({ color: mix(PAL.green.deep, PAL.green.mid, 0.3), rough: 0.7 }),
    rubber: mat({ color: mix(PAL.n.ink, PAL.n.concrete, 0.12), rough: 0.9 }),
    darkGlass: mat({ color: mix(PAL.n.ink, PAL.violet.deep, 0.3), rough: 0.25, metal: 0.2 }),
    concrete: mat({ color: mix(PAL.n.concrete, PAL.n.ink, 0.35), rough: 0.95 }),
    violetCloth: mat({ color: PAL.violet.deep, rough: 0.85 }),
    violetMid: mat({ color: mix(PAL.violet.mid, PAL.violet.deep, 0.4), rough: 0.7 }),
    slipperA: mat({ color: mix(PAL.n.concrete, PAL.n.ink, 0.3), rough: 0.9 }),
    slipperB: mat({ color: mix(PAL.green.deep, PAL.n.concrete, 0.3), rough: 0.9 }),
    jug: mat({ color: mix(PAL.violet.glow, PAL.n.tile, 0.45), rough: 0.2, opacity: 0.5 }),
    mat: mat({ map: matTexture(), rough: 1 }),
    cork: mat({ color: mix(PAL.orange.deep, PAL.n.putty, 0.35), rough: 1 }),
    tubeOn: glow(PAL.green.glow, 2.4),
    tubeDead: mat({ color: mix(PAL.n.tile, PAL.n.concrete, 0.6), rough: 0.4 }),
    tubeFlicker: glow(PAL.green.glow, 2.4),
    ledGreen: glow(PAL.green.glow, 1.6),
    bellDot: glow(PAL.green.bright, 0.9),
    orangeGlow: glow(PAL.orange.glow, 2.6),
    warmStrip: glow(PAL.orange.glow, 3.0),
    windowGlass: glow(PAL.violet.bright, 1.15),
    peephole: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
  };

  /* ---------- helpers ---------- */
  const _d = new THREE.Object3D();
  /** One InstancedMesh from a list of { p:[x,y,z], s:[sx,sy,sz], r: rotY }. */
  const instanced = (geo, material, items) => {
    const im = new THREE.InstancedMesh(geo, material, items.length);
    items.forEach((it, i) => {
      _d.position.set(it.p[0], it.p[1], it.p[2]);
      if (it.s) _d.scale.set(it.s[0], it.s[1], it.s[2]); else _d.scale.set(1, 1, 1);
      _d.rotation.set(0, it.r ?? 0, 0);
      _d.updateMatrix(); im.setMatrixAt(i, _d.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    im.frustumCulled = false; // instances span the whole corridor
    im.receiveShadow = true;
    return b.add(im);
  };
  /** Decorative axis-aligned box, no collider. */
  const P = (size, pos, material, rotY) => b.box({ size, pos, mat: material, collide: false, rotY });
  /** Mesh from a shared geometry, scaled; added to `parent` (a Group) or the place. */
  const part = (parent, geo, material, scale, pos, rot) => {
    const m = new THREE.Mesh(geo, material);
    m.scale.set(scale[0], scale[1], scale[2]); m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    (parent ?? b.group).add(m);
    return m;
  };
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
  /** Round bar between two points. */
  const tube = (parent, p1, p2, radius, material) => {
    _a.set(p1[0], p1[1], p1[2]); _b.set(p2[0], p2[1], p2[2]);
    const m = new THREE.Mesh(UCY, material);
    const len = _a.distanceTo(_b);
    m.scale.set(radius, len, radius);
    m.position.copy(_a).add(_b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(_up, _b.sub(_a).normalize());
    (parent ?? b.group).add(m);
    return m;
  };
  /**
   * Textured wall face on a plane of constant x (axis 'x') or constant z (axis 'z'),
   * with UVs taken from metres so the 3.6 m module, dado and grime band line up everywhere.
   * `n` is the sign of the face normal along that axis.
   */
  const wallQuad = (axis, c, a0, a1, y0, y1, n, uOffset = 0) => {
    const g = new THREE.BufferGeometry();
    // corner order: counter-clockwise seen from the side the normal points to
    const flip = axis === 'x' ? n > 0 : n < 0;
    const A = flip ? a1 : a0, B = flip ? a0 : a1;
    const pt = (a, y) => (axis === 'x' ? [c, y, a] : [a, y, c]);
    const pos = [...pt(A, y0), ...pt(B, y0), ...pt(B, y1), ...pt(A, y1)];
    // u runs left-to-right for whoever looks at the face
    const uOf = (a) => ((axis === 'x' ? -n : n) * a) / MODULE + uOffset;
    const uv = [uOf(A), y0 / H, uOf(B), y0 / H, uOf(B), y1 / H, uOf(A), y1 / H];
    const nor = axis === 'x' ? [n, 0, 0] : [0, 0, n];
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute([...nor, ...nor, ...nor, ...nor], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const m = new THREE.Mesh(g, M.wall);
    m.receiveShadow = true;
    return b.add(m);
  };

  const doorZ = (k) => k * MODULE;
  const fixZ = (i) => FIX_Z0 + i * MODULE;
  const bayZ = (m) => m * MODULE + MODULE / 2;   // middle of the wall between door m and door m+1
  const L = -1, R = 1;                           // L = the door wall side (x-), R = the opposite side (x+)
  const face = (s) => s * HALF_W;                // inner wall face on side s

  /* ================================================================ */
  /* Shell                                                             */
  /* ================================================================ */

  const fullW = 2 * (HALF_W + WALL_T);
  b.floor(fullW, 2 * HALF_L, M.floor);
  b.ceiling(fullW, 2 * HALF_L, M.ceiling, { y: H });

  // The door wall: the whole x- side. Nothing is ever placed behind it (x < -0.94).
  const door = b.doorWall({ at: [-(HALF_W + WALL_T / 2), 0], facing: 'x+', span: [-HALF_L, HALF_L], h: H, mat: M.wallCore });
  // Painted faces mounted on it (dado, grime, stamps), leaving the hole clear.
  wallQuad('x', -HALF_W + 0.001, -HALF_L, -DOOR.w / 2, 0, H, 1);
  wallQuad('x', -HALF_W + 0.001, DOOR.w / 2, HALF_L, 0, H, 1);
  wallQuad('x', -HALF_W + 0.001, -DOOR.w / 2, DOOR.w / 2, DOOR.h, H, 1);

  // Opposite wall. Its collider starts 6 cm inside the plaster so that the doorway,
  // which opens across a 1.4 m corridor, keeps its full 1.2 m of walkable approach.
  b.box({ size: [WALL_T, H, 2 * HALF_L], pos: [HALF_W + WALL_T / 2, H / 2, 0], mat: M.wallCore, collide: false });
  b.collider(HALF_W + 0.06, HALF_W + WALL_T, -HALF_L, HALF_L, 'wall-opposite');
  wallQuad('x', HALF_W - 0.001, -HALF_L, HALF_L, 0, H, -1);

  // Lift end.
  b.wall(-(HALF_W + WALL_T), -(HALF_L + WALL_T / 2), HALF_W + WALL_T, -(HALF_L + WALL_T / 2), H, M.wallCore);
  wallQuad('z', -HALF_L + 0.001, -HALF_W, HALF_W, 0, H, 1, 0.02);

  // Window end: a wall built round a recessed 1.0 x 1.2 m opening (sill 0.9 m).
  const zW = HALF_L + WALL_T / 2;
  b.box({ size: [HALF_W + WALL_T - 0.5, H, WALL_T], pos: [-(0.5 + HALF_W + WALL_T) / 2, H / 2, zW], mat: M.wallCore });
  b.box({ size: [HALF_W + WALL_T - 0.5, H, WALL_T], pos: [(0.5 + HALF_W + WALL_T) / 2, H / 2, zW], mat: M.wallCore });
  b.box({ size: [1.0, 0.9, WALL_T], pos: [0, 0.45, zW], mat: M.wallCore });
  b.box({ size: [1.0, H - 2.1, WALL_T], pos: [0, (H + 2.1) / 2, zW], mat: M.wallCore, collide: false });
  wallQuad('z', HALF_L - 0.001, -HALF_W, -0.5, 0, H, -1, 0.02);
  wallQuad('z', HALF_L - 0.001, 0.5, HALF_W, 0, H, -1, 0.02);
  wallQuad('z', HALF_L - 0.001, -0.5, 0.5, 0, 0.9, -1, 0.02);
  wallQuad('z', HALF_L - 0.001, -0.5, 0.5, 2.1, H, -1, 0.02);

  // Skirting (0.10 m), broken only at the portal.
  P([0.012, 0.10, HALF_L - 0.52], [-HALF_W + 0.006, 0.05, -(HALF_L + 0.52) / 2], M.skirting);
  P([0.012, 0.10, HALF_L - 0.52], [-HALF_W + 0.006, 0.05, (HALF_L + 0.52) / 2], M.skirting);
  P([0.012, 0.10, 2 * HALF_L], [HALF_W - 0.006, 0.05, 0], M.skirting);

  /* ================================================================ */
  /* The identical doors (surface-mounted; 16 on the door wall, 17 opposite) */
  /* ================================================================ */

  const leaves = [], frames = [], knobs = [], roses = [], rings = [], lenses = [], plates = [];
  const bells = [], bellDots = [], mats = [], milk = [], milkLabels = [];
  const peepZ = [];
  for (const s of [L, R]) {
    for (let k = -DOOR_K; k <= DOOR_K; k++) {
      if (s === L && k === 0) continue;             // the real door
      const z = doorZ(k), xw = face(s);
      // Built to the same measure as the engine's portal door: 0.9 x 2.05 leaf, 0.07 frame, round brass knob at 1.0 m.
      leaves.push({ p: [xw - s * 0.02, DOOR.h / 2, z], s: [0.045, DOOR.h, DOOR.w] });
      frames.push({ p: [xw, (DOOR.h + 0.07) / 2, z - 0.485], s: [0.04, DOOR.h + 0.07, 0.07] });
      frames.push({ p: [xw, (DOOR.h + 0.07) / 2, z + 0.485], s: [0.04, DOOR.h + 0.07, 0.07] });
      frames.push({ p: [xw, DOOR.h + 0.035, z], s: [0.04, 0.07, DOOR.w + 0.14] });
      knobs.push({ p: [xw - s * 0.08, 1.0, z + s * 0.36], s: [0.035, 0.035, 0.035] });
      roses.push({ p: [xw - s * 0.046, 1.0, z + s * 0.36], s: [0.008, 0.16, 0.055] });
      rings.push({ p: [xw - s * 0.046, 1.5, z], s: [0.012, 0.019, 0.019] });
      lenses.push({ p: [xw - s * 0.047, 1.5, z], s: [0.013, 0.011, 0.011] });
      peepZ.push(z);
      plates.push({ p: [xw - s * 0.044, 1.68, z], s: [0.004, 0.07, 0.16] });   // blank: no number
      bells.push({ p: [xw - s * 0.009, 1.30, z + s * 0.62], s: [0.018, 0.09, 0.06] });
      bellDots.push({ p: [xw - s * 0.019, 1.315, z + s * 0.62], s: [0.004, 0.012, 0.012] });
      milk.push({ p: [xw - s * 0.045, 1.20, z - s * 0.68], s: [0.09, 0.24, 0.20] });
      milkLabels.push({ p: [xw - s * 0.091, 1.24, z - s * 0.68], s: [0.003, 0.045, 0.11] });
      const crooked = s === R && k === OUT_OF_LINE_MAT_K;
      mats.push({ p: [xw - s * (crooked ? 0.33 : 0.29), 0.006, z + (crooked ? 0.06 : 0)], s: [0.42, 0.012, 0.68], r: crooked ? 0.16 : 0 });
    }
  }
  instanced(UB, M.door, leaves);
  instanced(UB, M.frame, frames);
  instanced(USPH, M.brass, knobs);
  instanced(UB, M.brassDull, roses);
  instanced(UCX, M.brass, rings);
  instanced(UB, M.brassDull, plates);
  instanced(UB, M.enamel, bells);
  instanced(UB, M.bellDot, bellDots);
  instanced(UB, M.greenPaint, milk);
  instanced(UB, M.paper, milkLabels);
  instanced(UB, M.mat, mats);

  // Peephole lenses: the anomaly. One instanced mesh, coloured per instance.
  const peep = instanced(UCX, M.peephole, lenses);
  const PEEP_N = peepZ.length;
  const peepLevel = new Float32Array(PEEP_N);
  const peepShown = new Float32Array(PEEP_N).fill(-1);
  const peepOff = new THREE.Color(mix(PAL.n.ink, PAL.violet.deep, 0.25));
  const peepOn = new THREE.Color(PAL.violet.glow).multiplyScalar(1.05);
  const _pc = new THREE.Color();
  for (let i = 0; i < PEEP_N; i++) peep.setColorAt(i, peepOff);
  peep.instanceColor.needsUpdate = true;

  // The one neighbour still awake: a line of tungsten under the seventh door ahead.
  const warmZ = doorZ(WARM_K);
  part(null, UB, M.warmStrip, [0.012, 0.012, 0.84], [HALF_W - 0.05, 0.008, warmZ]);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTexture(), color: new THREE.Color(PAL.orange.glow), transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  }));
  halo.scale.set(1.5, 0.6, 1); halo.position.set(HALF_W - 0.2, 0.12, warmZ);
  b.add(halo);

  /* ================================================================ */
  /* Ceiling: tubes, conduit, detectors                                */
  /* ================================================================ */

  const housings = [], caps = [], tubesOn = [], branches = [], junctions = [];
  const tubeGeo = new THREE.CylinderGeometry(0.016, 0.016, 1.2, 10).rotateX(Math.PI / 2);
  for (let i = 0; i < N_FIX; i++) {
    const z = fixZ(i);
    housings.push({ p: [0, H - 0.02, z], s: [0.15, 0.04, 1.3] });
    caps.push({ p: [0, H - 0.05, z - 0.615], s: [0.05, 0.05, 0.03] });
    caps.push({ p: [0, H - 0.05, z + 0.615], s: [0.05, 0.05, 0.03] });
    branches.push({ p: [0.30, H - 0.012, z], s: [0.45, 0.016, 0.016] });
    junctions.push({ p: [0.52, H - 0.02, z], s: [0.075, 0.04, 0.075] });
    if (i !== DEAD_FIX && i !== FLICKER_FIX) tubesOn.push({ p: [0, H - 0.058, z] });
  }
  instanced(UB, M.enamel, housings);
  instanced(UB, M.steelDark, caps);
  instanced(tubeGeo, M.tubeOn, tubesOn);
  instanced(UB, M.steelDark, branches);
  instanced(UB, M.steelDark, junctions);
  part(null, tubeGeo, M.tubeDead, [1, 1, 1], [0, H - 0.058, fixZ(DEAD_FIX)]);
  part(null, tubeGeo, M.tubeFlicker, [1, 1, 1], [0, H - 0.058, fixZ(FLICKER_FIX)]);

  // Two conduits the length of the ceiling, clipped every 1.8 m.
  part(null, UCZ, M.steelDark, [0.012, 0.012, 2 * HALF_L], [0.52, H - 0.02, 0]);
  part(null, UCZ, M.steelDark, [0.010, 0.010, 2 * HALF_L], [0.575, H - 0.02, 0]);
  const clips = [];
  for (let z = -HALF_L + 0.9; z < HALF_L; z += 1.8) clips.push({ p: [0.5475, H - 0.034, z], s: [0.11, 0.008, 0.022] });
  instanced(UB, M.steel, clips);

  const detectors = [], detLeds = [];
  for (let j = -4; j <= 4; j++) {
    detectors.push({ p: [-0.30, H - 0.016, j * 7.2 + 0.4], s: [0.055, 0.032, 0.055] });
    detLeds.push({ p: [-0.30, H - 0.034, j * 7.2 + 0.43], s: [0.006, 0.004, 0.006] });
  }
  instanced(UCY, M.enamel, detectors);
  instanced(UB, M.ledGreen, detLeds);

  /* ================================================================ */
  /* Meter boxes (opposite wall, every second bay)                     */
  /* ================================================================ */

  const meterBodies = [], meterLeds = [], meterDrops = [];
  for (let m = -8; m <= 6; m += 2) {
    const z = bayZ(m);
    meterBodies.push({ p: [HALF_W - 0.07, 1.50, z], s: [0.14, 0.70, 0.50] });
    meterLeds.push({ p: [HALF_W - 0.141, 1.79, z + 0.19], s: [0.004, 0.012, 0.012] });
    meterDrops.push({ p: [HALF_W - 0.02, (1.85 + H - 0.02) / 2, z], s: [0.012, H - 0.02 - 1.85, 0.012] });
    b.collider(HALF_W - 0.14, HALF_W, z - 0.25, z + 0.25, 'meter');
  }
  instanced(UB, M.meter, meterBodies);
  instanced(UB, M.ledGreen, meterLeds);
  instanced(UCY, M.steelDark, meterDrops);

  /* ================================================================ */
  /* Lift end (z = -32.4)                                              */
  /* ================================================================ */

  const zL = -HALF_L;
  P([0.08, 2.06, 0.06], [-0.54, 1.03, zL + 0.03], M.steel);
  P([0.08, 2.06, 0.06], [0.34, 1.03, zL + 0.03], M.steel);
  P([0.96, 0.20, 0.06], [-0.10, 2.16, zL + 0.03], M.steel);
  P([0.40, 2.06, 0.02], [-0.30, 1.03, zL + 0.012], M.steelDark);
  P([0.40, 2.06, 0.02], [0.10, 1.03, zL + 0.012], M.steelDark);
  P([0.008, 2.06, 0.024], [-0.10, 1.03, zL + 0.012], M.rubber);
  P([0.80, 0.01, 0.08], [-0.10, 0.005, zL + 0.04], M.steel);
  // floor indicator: it has nothing to say
  b.sign([{ text: '- -', size: 130, color: PAL.green.glow, weight: 700 }], { pos: [-0.10, 2.16, zL + 0.062], width: 0.20, height: 0.08, lit: true, strength: 1.7, bg: PAL.n.ink });
  // wayfinding lightbox
  P([0.54, 0.18, 0.05], [-0.10, 2.38, zL + 0.025], M.steelDark);
  b.sign([{ text: '电梯', size: 72, weight: 700 }, { text: 'L I F T', size: 32, weight: 500 }], { pos: [-0.10, 2.38, zL + 0.052], width: 0.50, height: 0.16, lit: true, strength: 1.35, bg: PAL.green.mid, color: PAL.n.paper });
  // call panel with the orange button
  P([0.10, 0.24, 0.015], [0.54, 1.15, zL + 0.008], M.steel);
  part(null, UCZ, M.orangeGlow, [0.016, 0.016, 0.010], [0.54, 1.19, zL + 0.02]);
  part(null, UCZ, M.steelDark, [0.016, 0.016, 0.010], [0.54, 1.11, zL + 0.02]);
  // floor plate with the number worn off
  b.sign([{ text: '＿ 层', size: 150, weight: 700 }, { text: 'F L O O R', size: 62, weight: 500 }], { pos: [HALF_W - 0.004, 1.72, -31.3], rotY: -Math.PI / 2, width: 0.30, height: 0.20, bg: PAL.green.mid, color: PAL.n.paper, border: PAL.n.paper });
  // litter bin with a sand tray
  part(null, UCY, M.steelDark, [0.13, 0.62, 0.13], [0.50, 0.31, -31.85]);
  part(null, UCY, M.concrete, [0.115, 0.02, 0.115], [0.50, 0.625, -31.85]);
  b.collider(0.37, 0.70, -31.98, -31.72, 'bin');

  // Notice board (door-wall side, last bay before the lift).
  const zN = -30.8;
  P([0.012, 0.68, 0.98], [-HALF_W + 0.006, 1.55, zN], M.woodDark);
  P([0.018, 0.60, 0.90], [-HALF_W + 0.011, 1.55, zN], M.cork);
  const paperBg = mix(PAL.n.paper, PAL.n.putty, 0.25);
  const n1 = b.sign([
    { text: '通知', size: 110, font: KAITI, weight: 700 }, { text: '本楼道照明', size: 64, font: KAITI }, { text: '已报修', size: 64, font: KAITI },
    { text: '请耐心等候', size: 64, font: KAITI }, { text: 'N O T I C E', size: 36, weight: 500 }, { text: '物业　　月　　日', size: 40, font: KAITI },
  ], { pos: [-HALF_W + 0.022, 1.58, zN + 0.28], rotY: Math.PI / 2, width: 0.21, height: 0.30, bg: paperBg, color: PAL.n.ink });
  n1.rotation.z = 0.035;
  b.sign([
    { text: '失物招领', size: 100, font: KAITI, weight: 700 }, { text: '自行车铃', size: 64, font: KAITI }, { text: '一只', size: 64, font: KAITI },
    { text: 'F O U N D', size: 36, weight: 500 }, { text: '请到　　　室认领', size: 44, font: KAITI },
  ], { pos: [-HALF_W + 0.022, 1.60, zN], rotY: Math.PI / 2, width: 0.21, height: 0.30, bg: paperBg, color: PAL.n.ink });
  b.sign([{ text: '请勿堆放杂物', size: 74, weight: 700 }, { text: 'KEEP CORRIDOR CLEAR', size: 30, weight: 500 }],
    { pos: [-HALF_W + 0.022, 1.46, zN - 0.27], rotY: Math.PI / 2, width: 0.30, height: 0.12, bg: PAL.green.mid, color: PAL.n.paper });

  // Letterboxes: twelve, none labelled.
  const zM = bayZ(-8);
  P([0.10, 0.62, 0.90], [-HALF_W + 0.05, 1.40, zM], M.greenPaint);
  b.collider(-HALF_W, -HALF_W + 0.10, zM - 0.45, zM + 0.45, 'letterboxes');
  const lbDoors = [], lbSlots = [], lbLabels = [];
  for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
    const y = 1.20 + row * 0.20, z = zM - 0.33 + c * 0.22;
    lbDoors.push({ p: [-HALF_W + 0.102, y, z], s: [0.006, 0.18, 0.20] });
    lbSlots.push({ p: [-HALF_W + 0.106, y + 0.05, z], s: [0.004, 0.012, 0.13] });
    lbLabels.push({ p: [-HALF_W + 0.106, y - 0.03, z], s: [0.003, 0.03, 0.08] });
  }
  instanced(UB, M.steelDark, lbDoors);
  instanced(UB, M.rubber, lbSlots);
  instanced(UB, M.paper, lbLabels);

  /* ================================================================ */
  /* Window end (z = +32.4)                                            */
  /* ================================================================ */

  part(null, UB, M.windowGlass, [1.0, 1.2, 0.02], [0, 1.5, HALF_L + 0.19]);
  const bars = [];
  for (const x of [-0.3, -0.1, 0.1, 0.3]) bars.push({ p: [x, 1.5, HALF_L + 0.06], s: [0.045, 1.2, 0.09] });
  for (const y of [1.1, 1.3, 1.5, 1.7, 1.9]) bars.push({ p: [0, y, HALF_L + 0.06], s: [1.0, 0.045, 0.09] });
  instanced(UB, M.concrete, bars);
  P([1.12, 0.04, 0.14], [0, 0.88, HALF_L - 0.03], M.concrete);

  // A chair someone carried out to the window, turned a little toward it.
  {
    const g = new THREE.Group(); g.position.set(-0.40, 0, 30.95); g.rotation.y = 0.22; b.add(g);
    part(g, UB, M.wood, [0.40, 0.03, 0.40], [0, 0.45, 0]);
    for (const [x, z] of [[-0.17, 0.17], [0.17, 0.17]]) part(g, UB, M.woodDark, [0.035, 0.44, 0.035], [x, 0.22, z]);
    for (const x of [-0.17, 0.17]) part(g, UB, M.woodDark, [0.035, 0.92, 0.035], [x, 0.46, -0.18]);
    part(g, UB, M.wood, [0.34, 0.07, 0.02], [0, 0.84, -0.18]);
    part(g, UB, M.wood, [0.34, 0.05, 0.02], [0, 0.66, -0.18]);
    part(g, UB, M.woodDark, [0.34, 0.025, 0.025], [0, 0.18, 0.17]);
    b.collider(-0.64, -0.16, 30.72, 31.18, 'chair');
  }

  /* ================================================================ */
  /* Exit sign over the stair door (door k = -3, opposite side), hung across the corridor */
  /* ================================================================ */

  const zE = doorZ(-3);
  P([0.62, 0.24, 0.05], [0, 2.30, zE], M.steelDark);
  P([0.012, 0.08, 0.012], [-0.24, 2.46, zE], M.steelDark);
  P([0.012, 0.08, 0.012], [0.24, 2.46, zE], M.steelDark);
  const exitLines = [{ text: '安全出口', size: 80, weight: 700 }, { text: 'E X I T', size: 36, weight: 500 }];
  const exitOpts = { width: 0.58, height: 0.20, lit: true, strength: 1.45, bg: PAL.green.mid, color: PAL.n.paper };
  const exitA = b.sign(exitLines, { ...exitOpts, pos: [0, 2.30, zE + 0.026], rotY: 0 });
  const exitB = new THREE.Mesh(exitA.geometry, exitA.material);       // same map, other face
  exitB.position.set(0, 2.30, zE - 0.026); exitB.rotation.y = Math.PI; b.add(exitB);

  /* ================================================================ */
  /* Things people leave outside their doors                           */
  /* ================================================================ */

  /** Shoe rack against wall `s`, centred on z0. Top surface at 0.61 m. */
  const shoeRack = (s, z0, shoes) => {
    const xc = s * (HALF_W - 0.14);
    P([0.28, 0.60, 0.02], [xc, 0.30, z0 - 0.39], M.wood);
    P([0.28, 0.60, 0.02], [xc, 0.30, z0 + 0.39], M.wood);
    P([0.28, 0.018, 0.76], [xc, 0.10, z0], M.wood);
    P([0.28, 0.018, 0.76], [xc, 0.35, z0], M.wood);
    P([0.28, 0.02, 0.80], [xc, 0.60, z0], M.wood);
    for (const [shelf, dz, material] of shoes) {
      const y = (shelf === 0 ? 0.109 : 0.359) + 0.025;
      P([0.22, 0.05, 0.085], [xc - s * 0.02, y, z0 + dz - 0.052], material);
      P([0.22, 0.05, 0.085], [xc - s * 0.02, y, z0 + dz + 0.052], material);
    }
    b.collider(Math.min(xc - 0.14, xc + 0.14), Math.max(xc - 0.14, xc + 0.14), z0 - 0.40, z0 + 0.40, 'shoe-rack');
  };
  const potGeo = new THREE.CylinderGeometry(0.11, 0.08, 0.18, 12);
  const bladeGeo = new THREE.ConeGeometry(0.022, 0.5, 5);
  /** A snake plant that nobody waters. */
  const plant = (x, y0, z, turn) => {
    part(null, potGeo, M.terracotta, [1, 1, 1], [x, y0 + 0.09, z]);
    part(null, UCY, M.soil, [0.10, 0.01, 0.10], [x, y0 + 0.176, z]);
    for (let i = 0; i < 3; i++) {
      const a = turn + i * 2.1, lean = 0.12 + i * 0.07;
      part(null, bladeGeo, M.leaf, [1, 0.8 + i * 0.18, 1],
        [x + Math.cos(a) * 0.03, y0 + 0.18 + (0.8 + i * 0.18) * 0.25, z + Math.sin(a) * 0.03],
        [Math.sin(a) * lean, 0, -Math.cos(a) * lean]);
    }
  };

  // R bay -1: the shoe rack with a clear top (thing spot 1).
  const rackAZ = -2.2;
  shoeRack(R, rackAZ, [[0, -0.2, M.slipperA], [0, 0.16, M.slipperB], [1, -0.05, M.violetCloth]]);

  // R bay 1: a bicycle leaning on the wall.
  {
    const g = new THREE.Group(); g.position.set(0.38, 0, bayZ(1)); g.rotation.set(0, 0.03, -0.10); b.add(g);
    const tyre = new THREE.TorusGeometry(0.31, 0.02, 8, 28);
    const rim = new THREE.TorusGeometry(0.285, 0.008, 6, 28);
    for (const z of [-0.52, 0.52]) {
      part(g, tyre, M.rubber, [1, 1, 1], [0, 0.33, z], [0, Math.PI / 2, 0]);
      part(g, rim, M.steel, [1, 1, 1], [0, 0.33, z], [0, Math.PI / 2, 0]);
      for (let i = 0; i < 3; i++) part(g, UB, M.steel, [0.004, 0.57, 0.004], [0, 0.33, z], [(i * Math.PI) / 3 + 0.2, 0, 0]);
      part(g, UCX, M.steelDark, [0.022, 0.09, 0.022], [0, 0.33, z]);
    }
    const A = [0, 0.33, -0.52], BB = [0, 0.30, -0.08], S = [0, 0.84, -0.22], HT = [0, 0.86, 0.33], HB = [0, 0.62, 0.38], F = [0, 0.33, 0.52];
    tube(g, BB, S, 0.016, M.greenPaint);
    tube(g, S, HT, 0.016, M.greenPaint);
    tube(g, BB, HB, 0.018, M.greenPaint);
    tube(g, A, BB, 0.011, M.greenPaint);
    tube(g, A, S, 0.010, M.greenPaint);
    tube(g, HT, HB, 0.019, M.greenPaint);
    tube(g, HB, F, 0.013, M.steel);
    tube(g, HT, [0, 1.00, 0.30], 0.012, M.steel);
    part(g, UCX, M.steel, [0.011, 0.44, 0.011], [0, 1.00, 0.30]);
    part(g, UCX, M.rubber, [0.016, 0.09, 0.016], [-0.19, 1.00, 0.30]);
    part(g, UCX, M.rubber, [0.016, 0.09, 0.016], [0.19, 1.00, 0.30]);
    tube(g, S, [0, 0.90, -0.235], 0.012, M.steel);
    part(g, UB, M.rubber, [0.13, 0.045, 0.25], [0, 0.92, -0.24]);
    part(g, UB, M.steelDark, [0.13, 0.012, 0.34], [0, 0.69, -0.60]);
    tube(g, [0.05, 0.69, -0.72], [0.05, 0.33, -0.52], 0.006, M.steelDark);
    tube(g, [-0.05, 0.69, -0.72], [-0.05, 0.33, -0.52], 0.006, M.steelDark);
    part(g, UCX, M.steelDark, [0.035, 0.03, 0.035], [0, 0.30, -0.08]);
    tube(g, [0.04, 0.30, -0.08], [0.04, 0.16, -0.02], 0.008, M.steelDark);
    part(g, UB, M.rubber, [0.09, 0.015, 0.05], [0.085, 0.16, -0.02]);
    tube(g, [-0.03, 0.30, -0.14], [-0.14, 0.02, -0.26], 0.007, M.steelDark);   // kickstand
    part(g, UB, M.steelDark, [0.26, 0.17, 0.20], [0, 0.80, 0.50]);             // front basket
    b.collider(0.36, 0.70, bayZ(1) - 0.86, bayZ(1) + 0.86, 'bicycle');
  }

  // R bay 3: water-cooler bottles and a box.
  {
    const z0 = bayZ(3);
    const shoulder = new THREE.CylinderGeometry(0.035, 0.135, 0.08, 14);
    for (const [x, z] of [[0.55, z0 - 0.3], [0.56, z0 + 0.02]]) {
      part(null, UCY, M.jug, [0.135, 0.38, 0.135], [x, 0.19, z]);
      part(null, shoulder, M.jug, [1, 1, 1], [x, 0.42, z]);
      part(null, UCY, M.violetMid, [0.03, 0.05, 0.03], [x, 0.485, z]);
    }
    P([0.26, 0.24, 0.32], [0.56, 0.12, z0 + 0.45], M.cardboard, 0.08);
    P([0.262, 0.004, 0.05], [0.56, 0.241, z0 + 0.45], M.tape, 0.08);
    b.collider(0.41, 0.70, z0 - 0.45, z0 + 0.62, 'bottles');
  }

  // R bay -3: stacked plastic stools and an umbrella.
  {
    const z0 = bayZ(-3) + 0.2;
    const stoolGeo = new THREE.CylinderGeometry(0.15, 0.19, 0.40, 4, 1, true).rotateY(Math.PI / 4);
    for (let i = 0; i < 3; i++) {
      part(null, stoolGeo, M.greenPlastic, [1, 1, 1], [0.54, 0.20 + i * 0.075, z0]);
      part(null, UB, M.greenPlastic, [0.215, 0.02, 0.215], [0.54, 0.41 + i * 0.075, z0]);
    }
    tube(null, [0.60, 0.02, z0 - 0.42], [0.685, 0.86, z0 - 0.50], 0.022, M.violetCloth);
    tube(null, [0.685, 0.86, z0 - 0.50], [0.69, 0.98, z0 - 0.51], 0.009, M.woodDark);
    b.collider(0.40, 0.70, z0 - 0.55, z0 + 0.15, 'stools');
  }

  // R bay -5: a second shoe rack, with the plant on top.
  shoeRack(R, bayZ(-5), [[0, -0.22, M.slipperB], [0, 0.1, M.slipperA], [1, 0.18, M.slipperA]]);
  plant(0.56, 0.61, bayZ(-5) + 0.2, 0.4);

  // R bay -7: a folded drying rack.
  {
    const g = new THREE.Group(); g.position.set(0.60, 0, bayZ(-7)); g.rotation.z = -0.11; b.add(g);
    for (const x of [0, -0.045]) {
      tube(g, [x, 0, -0.34], [x, 1.30 + x, -0.34], 0.009, M.steel);
      tube(g, [x, 0, 0.34], [x, 1.30 + x, 0.34], 0.009, M.steel);
    }
    for (const y of [0.25, 0.5, 0.75, 1.0, 1.25]) part(g, UCZ, M.steel, [0.006, 0.006, 0.68], [0, y, 0]);
    for (const y of [0.4, 0.85, 1.2]) part(g, UCZ, M.steel, [0.006, 0.006, 0.68], [-0.045, y, 0]);
    b.collider(0.46, 0.70, bayZ(-7) - 0.38, bayZ(-7) + 0.38, 'drying-rack');
  }

  // R bay 7: boxes from a move that never finished.
  {
    const z0 = bayZ(7);
    P([0.30, 0.30, 0.42], [0.54, 0.15, z0], M.cardboard);
    P([0.302, 0.004, 0.05], [0.54, 0.301, z0], M.tape);
    P([0.24, 0.22, 0.34], [0.55, 0.41, z0 + 0.02], M.cardboard, 0.18);
    P([0.26, 0.20, 0.28], [0.56, 0.10, z0 + 0.42], M.cardboard, -0.1);
    b.collider(0.39, 0.70, z0 - 0.22, z0 + 0.58, 'boxes');
  }

  // L bay -2: an old bedside cabinet put out and never collected (thing spot 2).
  const cabZ = bayZ(-2), cabX = -HALF_W + 0.16;
  P([0.32, 0.60, 0.50], [cabX, 0.38, cabZ], M.wood);
  P([0.34, 0.02, 0.54], [cabX, 0.69, cabZ], M.woodDark);
  for (const dx of [-0.13, 0.13]) for (const dz of [-0.21, 0.21]) P([0.035, 0.08, 0.035], [cabX + dx, 0.04, cabZ + dz], M.woodDark);
  P([0.008, 0.13, 0.44], [cabX + 0.164, 0.585, cabZ], M.woodDark);
  P([0.008, 0.38, 0.44], [cabX + 0.164, 0.30, cabZ], M.woodDark);
  part(null, USPH, M.brassDull, [0.014, 0.014, 0.014], [cabX + 0.178, 0.585, cabZ]);
  part(null, USPH, M.brassDull, [0.014, 0.014, 0.014], [cabX + 0.178, 0.40, cabZ + 0.16]);
  P([0.20, 0.045, 0.15], [cabX - 0.02, 0.7225, cabZ + 0.17], M.paper, 0.1);
  b.collider(-HALF_W, cabX + 0.17, cabZ - 0.27, cabZ + 0.27, 'cabinet');

  // L bay -4: fire-hose cabinet (orange, never red) under the dead tube, with two extinguishers.
  {
    const z0 = bayZ(-4);
    b.box({ size: [0.18, 0.80, 0.65], pos: [-HALF_W + 0.09, 1.10, z0], mat: M.orangeEnamel });
    P([0.008, 0.70, 0.55], [-HALF_W + 0.182, 1.10, z0], M.steelDark);
    P([0.006, 0.36, 0.40], [-HALF_W + 0.187, 1.00, z0], M.darkGlass);
    P([0.02, 0.10, 0.02], [-HALF_W + 0.195, 1.10, z0 + 0.245], M.steel);
    b.sign([{ text: '消火栓', size: 80, weight: 700 }, { text: 'FIRE HOSE', size: 36, weight: 500 }],
      { pos: [-HALF_W + 0.188, 1.33, z0], rotY: Math.PI / 2, width: 0.40, height: 0.14, bg: PAL.orange.mid, color: PAL.n.paper });
    for (const dz of [0.52, 0.70]) {
      part(null, UCY, M.orangeEnamel, [0.065, 0.42, 0.065], [-HALF_W + 0.10, 0.21, z0 + dz]);
      part(null, UCY, M.steelDark, [0.022, 0.08, 0.022], [-HALF_W + 0.10, 0.46, z0 + dz]);
      part(null, UB, M.rubber, [0.03, 0.02, 0.10], [-HALF_W + 0.10, 0.50, z0 + dz - 0.03]);
    }
    b.collider(-HALF_W, -HALF_W + 0.17, z0 + 0.44, z0 + 0.78, 'extinguishers');
  }

  // L bay -6: crates and one more bottle.
  {
    const z0 = bayZ(-6);
    P([0.30, 0.26, 0.40], [-0.54, 0.13, z0 - 0.1], M.greenPaint);
    P([0.30, 0.26, 0.40], [-0.53, 0.39, z0 - 0.08], M.greenPaint, 0.12);
    P([0.26, 0.02, 0.36], [-0.53, 0.515, z0 - 0.08], M.rubber, 0.12);
    part(null, UCY, M.jug, [0.135, 0.38, 0.135], [-0.55, 0.19, z0 + 0.38]);
    part(null, UCY, M.violetMid, [0.03, 0.05, 0.03], [-0.55, 0.405, z0 + 0.38]);
    b.collider(-HALF_W, -0.38, z0 - 0.32, z0 + 0.52, 'crates');
  }

  // L bay 2: mop, bucket, broom and dustpan under the tube that flickers.
  {
    const z0 = bayZ(2);
    const bucketGeo = new THREE.CylinderGeometry(0.15, 0.12, 0.26, 14);
    part(null, bucketGeo, M.greenPlastic, [1, 1, 1], [-0.52, 0.13, z0 + 0.30]);
    part(null, UCY, M.rubber, [0.138, 0.006, 0.138], [-0.52, 0.262, z0 + 0.30]);
    tube(null, [-0.52, 0.06, z0 + 0.30], [-0.675, 1.26, z0 + 0.14], 0.012, M.woodDark);
    tube(null, [-0.50, 0.05, z0 - 0.30], [-0.68, 1.32, z0 - 0.22], 0.012, M.woodDark);
    P([0.05, 0.11, 0.30], [-0.50, 0.055, z0 - 0.30], M.terracotta);
    P([0.02, 0.24, 0.24], [-0.685, 0.13, z0 - 0.62], M.steelDark);
    P([0.02, 0.30, 0.025], [-0.685, 0.40, z0 - 0.62], M.steelDark);
    b.collider(-HALF_W, -0.36, z0 - 0.76, z0 + 0.46, 'mop');
  }

  // L bay 4: tied newspapers and a low stool.
  {
    const z0 = bayZ(4);
    P([0.26, 0.22, 0.34], [-0.55, 0.11, z0 - 0.22], M.paper, 0.06);
    P([0.264, 0.224, 0.012], [-0.55, 0.11, z0 - 0.22], M.tape, 0.06);
    P([0.012, 0.224, 0.344], [-0.55, 0.11, z0 - 0.22], M.tape, 0.06);
    P([0.26, 0.025, 0.26], [-0.53, 0.30, z0 + 0.32], M.wood);
    for (const dx of [-0.1, 0.1]) for (const dz of [-0.1, 0.1]) P([0.03, 0.29, 0.03], [-0.53 + dx, 0.145, z0 + 0.32 + dz], M.woodDark);
    b.collider(-HALF_W, -0.40, z0 - 0.40, z0 + 0.46, 'papers');
  }

  // L bay 5: the third shoe rack.
  shoeRack(L, bayZ(5), [[0, 0.2, M.slipperA], [0, -0.14, M.violetCloth], [1, 0.02, M.slipperB]]);
  P([0.20, 0.06, 0.26], [-0.56, 0.64, bayZ(5) - 0.15], M.violetMid, 0.1);

  // L bay 6: three pots in a row.
  for (let i = 0; i < 3; i++) plant(-0.56, 0, bayZ(6) - 0.3 + i * 0.3, 0.9 + i * 1.7);
  b.collider(-HALF_W, -0.44, bayZ(6) - 0.42, bayZ(6) + 0.42, 'pots');

  /* ================================================================ */
  /* Lights: six real ones, each at a visible source                   */
  /* ================================================================ */

  // 1-3: a pool of three tube lights that jump to the fixtures nearest the player.
  // Light j only ever sits on fixtures i ≡ j (mod 3) and is faded to nothing at the
  // moment it jumps (5.4 m away), so the jump cannot be seen.
  const pool = [
    b.point(PAL.green.glow, 0, [0, H - 0.14, fixZ(8)], { distance: 9, decay: 1.8 }),
    b.point(PAL.green.glow, 0, [0, H - 0.14, fixZ(9)], { distance: 9, decay: 1.8 }),
    b.point(PAL.green.glow, 0, [0, H - 0.14, fixZ(7)], { distance: 9, decay: 1.8 }),
  ];
  // 4: exit sign.
  b.point(PAL.green.bright, 3.6, [0, 2.14, zE], { distance: 5, decay: 1.8 });
  // 5: dusk through the lattice window.
  b.point(PAL.violet.bright, 4.8, [0, 1.5, HALF_L - 0.35], { distance: 11, decay: 1.6 });
  // 6: the light under the neighbour's door.
  b.point(PAL.orange.bright, 4.2, [HALF_W - 0.16, 0.06, warmZ], { distance: 4.5, decay: 1.8 });

  /* ================================================================ */
  /* Per-frame: light pool, the faulty tube, the peepholes             */
  /* ================================================================ */

  const fixLevel = new Float32Array(N_FIX).fill(1);
  fixLevel[DEAD_FIX] = 0;
  const flickOnColor = M.tubeFlicker.color.clone();
  const flickOffColor = new THREE.Color(mix(PAL.green.deep, PAL.n.tile, 0.25));
  const fr = rng(97);
  let nextDrop = 2.5, dropEnd = 0, flickLit = true;
  const SPAN = 3 * MODULE;        // each pool light repeats every 10.8 m
  const FADE = SPAN / 2;          // and is dark by 5.4 m

  b.onUpdate((dt, t, state) => {
    const pl = state ? state.player : undefined;
    const here = !!pl && Number.isFinite(pl.z);
    // Seen through the doorway from elsewhere, the corridor rests lit around its door.
    const pz = here ? Math.max(-HALF_L, Math.min(HALF_L, pl.z)) : 0;

    // the faulty tube: out for 80 ms every 2-7 s
    if (t >= nextDrop) { dropEnd = t + 0.08; nextDrop = t + 2 + fr() * 5; }
    const lit = t >= dropEnd;
    if (lit !== flickLit) { flickLit = lit; M.tubeFlicker.color.copy(lit ? flickOnColor : flickOffColor); }
    fixLevel[FLICKER_FIX] = lit ? 1 : 0.04;

    // light pool
    for (let j = 0; j < 3; j++) {
      let i = j + 3 * Math.round((pz - FIX_Z0 - j * MODULE) / SPAN);
      if (i < 0) i += 3; else if (i >= N_FIX) i -= 3;
      const z = FIX_Z0 + i * MODULE;
      const d = Math.abs(z - pz) / FADE;
      const l = pool[j];
      l.position.z = z;
      l.intensity = d >= 1 ? 0 : TUBE_CD * (1 - d * d) * fixLevel[i];
    }

    // peepholes: each one wakes faintly as you draw level and is dark again once you are past
    const up = Math.min(1, dt * 5), down = Math.min(1, dt * 2.2);
    let dirty = false;
    for (let i = 0; i < PEEP_N; i++) {
      let target = 0;
      if (here) {
        const dz = Math.abs(peepZ[i] - pz);
        target = dz < 0.7 ? 1 : dz < 2.0 ? 1 - (dz - 0.7) / 1.3 : 0;
        target *= target;
      }
      const cur = peepLevel[i];
      const next = cur + (target - cur) * (target > cur ? up : down);
      peepLevel[i] = next;
      if (Math.abs(next - peepShown[i]) > 0.004) {
        peepShown[i] = next;
        peep.setColorAt(i, _pc.lerpColors(peepOff, peepOn, next));
        dirty = true;
      }
    }
    if (dirty) peep.instanceColor.needsUpdate = true;
  });

  /* ================================================================ */
  /* Finish                                                            */
  /* ================================================================ */

  return b.finish({
    env: {
      fog: '#1F382B', fogDensity: 0.05, background: '#1F382B',
      ambient: PAL.green.deep, ambientGround: PAL.n.ink, ambientIntensity: 0.45,
      exposure: 0.85,
    },
    door,
    bounds: { minX: -(HALF_W + WALL_T), maxX: HALF_W + WALL_T, minZ: -HALF_L, maxZ: HALF_L },
    thingSpots: [
      { pos: [HALF_W - 0.14, 0.61, rackAZ] },          // top of the shoe rack opposite, one bay toward the lift
      { pos: [cabX, 0.70, cabZ - 0.12] },              // top of the old cabinet on the door side
    ],
    extra: {
      /** Colour of the identical doors' leaves; pass as the portal leaf colour so the real door matches. */
      doorLeafColor: leafColor,
    },
  });
}
