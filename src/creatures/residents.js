/**
 * Turns a creature row from the shared room back into a dancing creature:
 * a shapes collage hangs its pieces on bones, a drawing or photo is inflated
 * into a puffy body, and the original residents use their preset looks. Also
 * draws the small picture every row carries.
 *
 * Implements design/game-brief.md, Features: "共享房间".
 */
import { buildObject } from './objects.js';
import { buildPuffy } from './puffy.js';
import { Creature } from './creature.js';
import { drawFace, drawShape } from '../ui/create.js';

const SIZE = 512;
const canvas = (size = SIZE) => { const c = document.createElement('canvas'); c.width = size; c.height = size; return c; };

/** Silhouettes the original residents were "drawn" with. Each fills a path with the resident's colour. */
const LOOKS = {
  star(g) {
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 110 : 215; g.lineTo(256 + Math.cos(a) * r, 268 + Math.sin(a) * r); }
  },
  cloud(g) { for (const [x, y, r] of [[170, 300, 95], [256, 230, 120], [350, 290, 100], [256, 330, 110]]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2); } },
  ghost(g) {
    g.moveTo(96, 440); g.lineTo(96, 250); g.bezierCurveTo(96, 20, 416, 20, 416, 250); g.lineTo(416, 440);
    g.quadraticCurveTo(376, 380, 336, 440); g.quadraticCurveTo(296, 380, 256, 440); g.quadraticCurveTo(216, 380, 176, 440); g.quadraticCurveTo(136, 380, 96, 440);
  },
  fish(g) { g.ellipse(230, 262, 170, 125, 0, 0, Math.PI * 2); g.moveTo(370, 262); g.lineTo(470, 160); g.lineTo(470, 364); g.closePath(); },
  heart(g) { g.moveTo(256, 450); g.bezierCurveTo(-40, 250, 130, 30, 256, 170); g.bezierCurveTo(382, 30, 552, 250, 256, 450); },
  cat(g) {
    g.arc(256, 290, 165, 0, Math.PI * 2);
    g.moveTo(120, 210); g.lineTo(110, 70); g.lineTo(230, 140); g.closePath();
    g.moveTo(392, 210); g.lineTo(402, 70); g.lineTo(282, 140); g.closePath();
  },
  mushroom(g) { g.ellipse(256, 210, 200, 140, 0, Math.PI, 0); g.lineTo(456, 230); g.lineTo(56, 230); g.closePath(); g.roundRect(176, 220, 160, 220, 60); },
  drop(g) { g.moveTo(256, 50); g.bezierCurveTo(470, 300, 400, 460, 256, 460); g.bezierCurveTo(112, 460, 42, 300, 256, 50); },
  moon(g) { g.arc(256, 262, 190, 0, Math.PI * 2); },
  orange(g) { g.arc(256, 280, 175, 0, Math.PI * 2); g.moveTo(256, 110); g.ellipse(300, 92, 62, 26, -0.5, 0, Math.PI * 2); },
};
const FACE_AT = { fish: [215, 250, 60], mushroom: [256, 330, 46], cloud: [256, 270, 64], star: [256, 270, 46], heart: [256, 230, 56], ghost: [256, 210, 62] };

/**
 * Draws an original resident's picture (transparent background).
 * @param {{parts: {look?: string, shapes?: object[], model?: string, color: string}}} native
 * @returns {HTMLCanvasElement}
 */
export function nativePicture(native) {
  const c = canvas();
  const g = c.getContext('2d');
  const { look, shapes, color } = native.parts;
  if (shapes) { for (const s of shapes) drawShape(g, s); return c; }
  g.fillStyle = color;
  g.beginPath();
  (LOOKS[look] ?? LOOKS.moon)(g);
  g.fill('nonzero');
  if (look === 'mushroom') { g.fillStyle = '#fff6e6'; g.beginPath(); g.roundRect(176, 220, 160, 220, 60); g.fill(); g.fillStyle = '#fff'; for (const [x, y, r] of [[170, 150, 30], [300, 120, 36], [370, 190, 22]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); } }
  if (look === 'moon') { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(340, 200, 150, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = 'source-over'; }
  if (look === 'orange') { g.fillStyle = '#5fbf73'; g.beginPath(); g.ellipse(300, 92, 62, 26, -0.5, 0, Math.PI * 2); g.fill(); }
  const [fx, fy, fs] = FACE_AT[look] ?? (look === 'moon' ? [170, 300, 40] : [256, 290, 64]);
  drawFace(g, fx, fy, fs);
  return c;
}

/**
 * Shrinks a picture to a small data URL that fits in a creature row.
 * @param {CanvasImageSource} picture
 * @param {{imageSize: number, imageQuality: number}} cfg `config.room`
 * @returns {string} WebP data URL (PNG where WebP is not available).
 */
export function shrinkPicture(picture, cfg) {
  const c = canvas(cfg.imageSize);
  c.getContext('2d').drawImage(picture, 0, 0, cfg.imageSize, cfg.imageSize);
  const webp = c.toDataURL('image/webp', cfg.imageQuality);
  return webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/png');
}

/** Loads a data URL into a square canvas. */
function loadPicture(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => { const c = canvas(); c.getContext('2d').drawImage(img, 0, 0, SIZE, SIZE); resolve(c); };
    img.onerror = () => reject(new Error('picture did not load'));
    img.src = src;
  });
}

/**
 * Builds the creature for a room row.
 * @param {object} row A creature row (see supabase/schema.sql).
 * @param {{library: object, config: object}} deps
 * @returns {Promise<Creature>} With `.row` set.
 */
export async function buildResident(row, { library, config }) {
  const parts = row.parts ?? {};
  const bodyType = ['limb', 'rigged', 'quad', 'morph'].includes(row.body_type) ? row.body_type : 'limb';
  const base = { id: row.id, name: row.name, bodyType, library, config, scale: config.room.residentScale };
  let creature;
  if (parts.shapes?.length && bodyType !== 'morph') {
    creature = new Creature({ ...base, shapes: parts.shapes });
  } else if (parts.model && parts.native) { // only this build's own residents use bundled models
    creature = new Creature({ ...base, object: buildObject(parts.model, parts.model === 'dango' ? parts.color : undefined) });
  } else {
    let picture;
    if (parts.native) picture = nativePicture(row);
    else {
      try { picture = await loadPicture(row.image); } catch { picture = nativePicture({ parts: { look: 'moon', color: '#ffd9de' } }); }
    }
    // rows saved with their mask are cut out the way their maker saw them; older rows are taken by their alpha
    const mask = !parts.native && parts.mask === 'drawing' ? { mask: 'drawing', fill: parts.fill } : { mask: 'alpha' };
    creature = new Creature({ ...base, object: buildPuffy(picture, mask, config.puffy) });
  }
  creature.row = row;
  return creature;
}
