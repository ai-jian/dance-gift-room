/**
 * The shape of a creature row, mirroring supabase/schema.sql, checked in the
 * browser before anything is stored so both room implementations reject the
 * same things the database would.
 */
export const MADE_WITH = ['draw', 'photo', 'shapes'];
export const BODY_TYPES = ['limb', 'rigged', 'quad', 'morph'];
export const LIMITS = { name: 16, personality: 16, move: 64, image: 300000, modelUrl: 1000 };

/**
 * Cleans and checks a creature before it is saved.
 * @param {object} input name, made_with, body_type, personality, signature_move, image, parts?, model_url?
 * @returns {object} A row ready to insert (no id or created_at).
 * @throws {Error} When a field would be refused by the database.
 */
export function validateCreature(input) {
  const name = String(input.name ?? '').trim().slice(0, LIMITS.name);
  if (!name) throw new Error('creature needs a name');
  if (!MADE_WITH.includes(input.made_with)) throw new Error(`unknown made_with: ${input.made_with}`);
  if (!BODY_TYPES.includes(input.body_type)) throw new Error(`unknown body_type: ${input.body_type}`);
  const personality = String(input.personality ?? '');
  if (!personality || personality.length > LIMITS.personality) throw new Error('bad personality');
  const signature = String(input.signature_move ?? '');
  if (!signature || signature.length > LIMITS.move) throw new Error('bad signature_move');
  const image = String(input.image ?? '');
  if (!image.startsWith('data:image/')) throw new Error('image must be a data URL');
  if (image.length > LIMITS.image) throw new Error('image is too large: shrink it first');
  const modelUrl = input.model_url ? String(input.model_url) : null;
  if (modelUrl && modelUrl.length > LIMITS.modelUrl) throw new Error('model_url is too long');
  return {
    name, made_with: input.made_with, body_type: input.body_type, personality,
    signature_move: signature, image, parts: input.parts ?? null, model_url: modelUrl,
  };
}

/**
 * Checks a learn record.
 * @param {{learner: string, teacher: string, move: string}} l
 * @returns {{learner: string, teacher: string, move: string}}
 */
export function validateLearn(l) {
  if (!l.learner || !l.teacher) throw new Error('learn needs a learner and a teacher');
  if (l.learner === l.teacher) throw new Error('a creature cannot learn from itself');
  const move = String(l.move ?? '');
  if (!move || move.length > LIMITS.move) throw new Error('bad move');
  return { learner: l.learner, teacher: l.teacher, move };
}

// ---------- reading: nothing from the shared tables is trusted ----------
// Anyone can insert rows, so every row is cleaned on its way in (lists and live inserts alike):
// what cannot be repaired is dropped, and nothing but the fields below reaches the game.

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const IMAGE = /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/;
const COLOR = /^#[0-9a-fA-F]{6}$/;
const WORD = /^[a-z][a-z0-9_-]{0,15}$/;
/** A move id, or a learned dance: the move id, `~`, and the id of the creature whose dance it is. */
export const MOVE = /^[a-z0-9_-]{1,40}(~[0-9a-f-]{36})?$/;
const MAX_SHAPES = 40;
const PICTURE_SIZE = 512;

const num = (v, lo, hi) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : null);
/** A time no later than now: a row dated in the future would sit at the front of the room for ever. */
const pastTime = (v, now) => { const at = Date.parse(v); return new Date(Number.isFinite(at) ? Math.min(at, now) : now).toISOString(); };

function cleanShapes(shapes) {
  if (!Array.isArray(shapes) || !shapes.length || shapes.length > MAX_SHAPES) return null;
  const out = [];
  for (const s of shapes) {
    if (!s || typeof s !== 'object') return null;
    const x = num(s.x, 0, PICTURE_SIZE), y = num(s.y, 0, PICTURE_SIZE), r = num(s.r, 1, PICTURE_SIZE);
    if (x === null || y === null || r === null || !WORD.test(s.kind ?? '') || !(s.color === '' || COLOR.test(s.color ?? ''))) return null; // faces have no colour
    out.push({ kind: s.kind, color: s.color, x, y, r, ...(WORD.test(s.role ?? '') ? { role: s.role } : {}) });
  }
  return out;
}

/**
 * Cleans a creature row read from the room.
 * @param {object} row
 * @param {{now?: number, needImage?: boolean}} [o] `needImage: false` for list rows fetched without their picture.
 * @returns {object|null} A row holding only known, checked fields; null when it cannot be shown.
 */
export function sanitizeCreature(row, { now = Date.now(), needImage = true } = {}) {
  if (!row || typeof row !== 'object' || !ID.test(row.id ?? '')) return null;
  const name = typeof row.name === 'string' ? row.name.trim().slice(0, LIMITS.name) : '';
  if (!name) return null;
  const p = row.parts && typeof row.parts === 'object' && !Array.isArray(row.parts) ? row.parts : {};
  const shapes = cleanShapes(p.shapes);
  const image = typeof row.image === 'string' && row.image.length <= LIMITS.image && IMAGE.test(row.image) ? row.image : '';
  if (needImage && !image && !shapes) return null; // nothing to build its body from
  const parts = {
    ...(COLOR.test(p.color ?? '') ? { color: p.color } : {}),
    ...(shapes ? { shapes } : {}),
    ...(typeof p.dance_name === 'string' && p.dance_name.trim() ? { dance_name: p.dance_name.trim().slice(0, 40) } : {}),
    ...(p.mask === 'drawing' || p.mask === 'alpha' ? { mask: p.mask } : {}),
    ...(COLOR.test(p.fill ?? '') ? { fill: p.fill } : {}),
  };
  const modelUrl = typeof row.model_url === 'string' && row.model_url.length <= LIMITS.modelUrl && /^https:\/\//.test(row.model_url) ? row.model_url : null;
  return {
    id: row.id.toLowerCase(), created_at: pastTime(row.created_at, now), name,
    made_with: MADE_WITH.includes(row.made_with) ? row.made_with : 'draw',
    body_type: BODY_TYPES.includes(row.body_type) ? row.body_type : 'limb',
    personality: WORD.test(row.personality ?? '') ? row.personality : 'lively',
    signature_move: /^[a-z0-9_-]{1,40}$/.test(row.signature_move ?? '') ? row.signature_move : 'unknown',
    image, parts, model_url: modelUrl, hidden: false,
  };
}

/**
 * Cleans a learn record read from the room.
 * @param {object} l
 * @param {{now?: number}} [o]
 * @returns {{learner: string, teacher: string, move: string, created_at: string}|null}
 */
export function sanitizeLearn(l, { now = Date.now() } = {}) {
  if (!l || typeof l !== 'object' || !ID.test(l.learner ?? '') || !ID.test(l.teacher ?? '') || l.learner === l.teacher) return null;
  if (typeof l.move !== 'string' || !MOVE.test(l.move)) return null;
  return { learner: l.learner.toLowerCase(), teacher: l.teacher.toLowerCase(), move: l.move, created_at: pastTime(l.created_at, now) };
}

/**
 * Whether a Supabase key must never be shipped to a browser: a secret key, or a JWT whose role is service_role.
 * @param {string} key
 */
export function isSecretKey(key) {
  const k = String(key ?? '');
  if (k.startsWith('sb_secret_')) return true;
  const payload = k.split('.')[1];
  if (!payload) return false;
  try { return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'; } catch { return false; }
}
