/**
 * Game rules as pure functions: personality, body-type guess, what a move
 * looks like (tags), whether a resident likes it, the beat check, who learned
 * whose move, and where residents stand. Nothing here touches the DOM or
 * three.js, so everything is unit-testable; every number comes from
 * `config/game.json`.
 *
 * Implements design/game-brief.md: Challenge, Core loop, Features
 * "舞蹈回应" and "舞步传播".
 */

/**
 * Personality comes from how the creature was made.
 * @param {'draw'|'photo'|'shapes'} method
 * @returns {'lively'|'shy'|'curious'}
 */
export function personalityFrom(method) {
  if (method === 'shapes') return 'shy';
  if (method === 'photo') return 'curious';
  return 'lively';
}

const BODY_KEYWORDS = {
  quad: ['猫', '狗', '兔', '狐', '熊', '马', '鹿', '四足', 'cat', 'dog', 'rabbit', 'fox', 'bear', 'horse', 'puppy', 'kitten'],
  rigged: ['小人', '人物', '人偶', '玩偶', '娃娃', '机器人', '公仔', '小孩', 'person', 'doll', 'robot', 'girl', 'boy', 'figure', 'toy'],
  morph: ['鱼', '团子', '史莱姆', '水母', '云', '球', '幽灵', '果冻', 'fish', 'slime', 'blob', 'jelly', 'cloud', 'ball', 'ghost'],
  limb: ['杯', '盒', '瓶', '书', '罐', '面包', '苹果', '水果', 'cup', 'mug', 'box', 'bottle', 'book', 'can', 'bread', 'apple'],
};

/**
 * Guesses how a creature should dance from a caption and the picture's shape.
 * @param {{caption?: string, keywords?: string[]}} caption Image caption result.
 * @param {{aspect: number, fill: number}} shape Mask width/height and how much of its box it fills.
 * @returns {'limb'|'rigged'|'quad'|'morph'}
 */
export function suggestBodyType(caption, shape) {
  const text = `${caption?.caption ?? ''} ${(caption?.keywords ?? []).join(' ')}`.toLowerCase();
  for (const type of ['quad', 'rigged', 'morph', 'limb']) {
    if (BODY_KEYWORDS[type].some((k) => text.includes(k))) return type;
  }
  return { round: 'morph', long: 'quad', spindly: 'rigged', boxy: 'limb' }[shapeKind(shape)];
}

/**
 * A rough reading of a silhouette.
 * @param {{aspect: number, fill: number}} shape Mask width/height and how much of its box it fills.
 * @returns {'round'|'long'|'spindly'|'boxy'}
 */
export function shapeKind(shape) {
  if (shape.aspect > 1.5) return 'long'; // wide, low body
  if (shape.fill < 0.42) return 'spindly'; // probably has its own limbs
  if (shape.fill >= 0.66 && shape.fill <= 0.86 && shape.aspect > 0.75 && shape.aspect < 1.3) return 'round'; // a disc fills ~0.79 of its box
  return 'boxy';
}

const FACE_KINDS = ['eye', 'smile'];

/**
 * Decides which bone each piece of a shapes collage belongs to: the biggest
 * piece is the body; pieces above it are the head, beside it arms, below it
 * legs. A piece that already has a `role` keeps it. Screen-left is the
 * creature's right side (it faces the player).
 * @param {{kind: string, x: number, y: number, r: number, role?: string}[]} shapes Collage pieces (y grows downwards).
 * @returns {object[]} Copies of the pieces, each with a `role`: body, head, armL, armR, legL or legR.
 */
export function assignRoles(shapes) {
  const solid = shapes.filter((s) => !FACE_KINDS.includes(s.kind));
  const body = solid.find((s) => s.role === 'body') ?? solid.reduce((a, s) => (!a || s.r > a.r ? s : a), null);
  if (!body) return shapes.map((s) => ({ ...s, role: s.role ?? 'body' }));
  const out = shapes.map((s) => {
    if (s.role) return { ...s };
    if (s === body) return { ...s, role: 'body' };
    if (FACE_KINDS.includes(s.kind)) return { ...s, role: null };
    const dx = s.x - body.x, dy = s.y - body.y;
    let role = 'body';
    if (dy < -body.r * 0.45 && Math.abs(dx) < body.r * 0.95) role = 'head';
    else if (dy > body.r * 0.5) role = dx < 0 ? 'legR' : 'legL';
    else if (Math.abs(dx) > body.r * 0.55) role = dx < 0 ? 'armR' : 'armL';
    return { ...s, role };
  });
  // eyes and smiles ride on whatever they were stuck on: the head if they touch it
  const heads = out.filter((s) => s.role === 'head');
  for (const s of out) {
    if (s.role) continue;
    s.role = heads.some((h) => Math.hypot(s.x - h.x, s.y - h.y) < h.r * 1.05) ? 'head' : 'body';
  }
  return out;
}

/**
 * Turns measured motion into the tags players see. Size is ranked against the
 * other moves (smallest share "small", largest share "big"); the few moves
 * with the most turning, hopping and raised hands get those tags.
 * @param {{id: string, size: number, spin: number, hop: number, arms: number}[]} measures
 * @param {{smallShare: number, bigShare: number, spinTop: number, hopTop: number, armsTop: number}} cfg `config.traits`
 * @returns {Record<string, string[]>} Tags per move id: one of small/mid/big, plus any of spin, hop, arms.
 */
export function tagMoves(measures, cfg) {
  const n = measures.length;
  const bySize = [...measures].sort((a, b) => a.size - b.size).map((m) => m.id);
  const smallN = Math.max(1, Math.round(n * cfg.smallShare));
  const bigN = Math.max(1, Math.round(n * cfg.bigShare));
  const top = (key, count) => new Set([...measures].sort((a, b) => b[key] - a[key]).slice(0, count).map((m) => m.id));
  const spin = top('spin', cfg.spinTop), hop = top('hop', cfg.hopTop), arms = top('arms', cfg.armsTop);
  const tags = {};
  for (const m of measures) {
    const rank = bySize.indexOf(m.id);
    const t = [rank < smallN ? 'small' : rank >= n - bigN ? 'big' : 'mid'];
    if (spin.has(m.id)) t.push('spin');
    if (hop.has(m.id)) t.push('hop');
    if (arms.has(m.id)) t.push('arms');
    tags[m.id] = t;
  }
  return tags;
}

/**
 * The tag a personality likes. Personalities the game does not know (a row
 * written by a newer version) are treated as lively.
 * @param {string} personality
 * @param {Record<string, {likes: string}>} personalities `config.personalities`
 * @returns {string}
 */
export function likedTag(personality, personalities) {
  return (personalities[personality] ?? personalities.lively).likes;
}

/**
 * Which of the moves a creature knows would please a resident.
 * @param {string[]} known Move ids.
 * @param {Record<string, string[]>} tags Tags per move id.
 * @param {string} personality The resident's personality.
 * @param {object} personalities `config.personalities`
 * @returns {string[]} The known moves it likes.
 */
export function movesItLikes(known, tags, personality, personalities) {
  const want = likedTag(personality, personalities);
  return known.filter((id) => (tags[id] ?? []).includes(want));
}

/**
 * Counts how many of the target beats the player tapped on.
 * @param {number[]} taps Beat positions of the taps.
 * @param {number} firstBeat Beat position of the first target.
 * @param {{beats: number, windowBeats: number}} cfg `config.response`
 * @returns {number} Hits, 0..cfg.beats.
 */
export function countHits(taps, firstBeat, cfg) {
  let hits = 0;
  for (let i = 0; i < cfg.beats; i++) {
    if (taps.some((t) => Math.abs(t - (firstBeat + i)) <= cfg.windowBeats)) hits++;
  }
  return hits;
}

/**
 * Judges one answer to a resident's dance.
 * @param {{personality: string, moveTags: string[], hits: number}} answer
 * @param {object} personalities `config.personalities`
 * @param {{needHits: number, perfectHits: number}} cfg `config.response`
 * @returns {{ok: boolean, taste: boolean, rhythm: boolean, perfect: boolean}}
 */
export function judgeResponse({ personality, moveTags, hits }, personalities, cfg) {
  const taste = moveTags.includes(likedTag(personality, personalities));
  const rhythm = hits >= cfg.needHits;
  return { ok: taste && rhythm, taste, rhythm, perfect: taste && hits >= cfg.perfectHits };
}

/** Separates a learned move's motion id from the id of the creature whose dance it is. */
export const MOVE_SEP = '~';

/**
 * Writes a learned dance into a learn row's `move` field: the motion it is built on, and whose dance it is.
 * @param {string} base Motion id.
 * @param {string} originId Id of the creature that owns the dance.
 */
export const encodeMove = (base, originId) => `${base}${MOVE_SEP}${originId}`;

/**
 * Reads a learn row: which dance was passed on. A dance belongs to the creature that first had it
 * (its origin), however many others it has passed through since.
 * @param {{teacher: string, move: string}} learn
 * @returns {{base: string, origin: string}} Rows written before origins were recorded count the teacher as the origin.
 */
export function parseMove(learn) {
  const [base, origin] = String(learn.move ?? '').split(MOVE_SEP);
  return { base, origin: origin || learn.teacher };
}

/**
 * Who learned each creature's dance, however many hands it passed through.
 * @param {{learner: string, teacher: string, move: string}[]} learns
 * @returns {Map<string, {learners: string[]}>} By origin (the dance's owner). The owner never counts as a learner.
 */
export function popularity(learns) {
  const out = new Map();
  for (const l of learns) {
    const { origin } = parseMove(l);
    if (l.learner === origin) continue;
    const e = out.get(origin) ?? { learners: [] };
    if (!e.learners.includes(l.learner)) e.learners.push(l.learner);
    out.set(origin, e);
  }
  return out;
}

/**
 * The dance learned most since a moment (today's hottest dance).
 * @param {{learner: string, teacher: string, move: string, created_at: string}[]} learns
 * @param {number} sinceMs Only learns at or after this time count.
 * @returns {{origin: string, count: number}|null} Ties go to the most recently learned.
 */
export function hottest(learns, sinceMs) {
  const counts = new Map();
  for (const l of learns) {
    const at = Date.parse(l.created_at);
    if (!(at >= sinceMs)) continue;
    const { origin } = parseMove(l);
    if (l.learner === origin) continue;
    const e = counts.get(origin) ?? { origin, learners: new Set(), last: 0 };
    e.learners.add(l.learner); e.last = Math.max(e.last, at);
    counts.set(origin, e);
  }
  let best = null;
  for (const e of counts.values()) if (!best || e.learners.size > best.learners.size || (e.learners.size === best.learners.size && e.last > best.last)) best = e;
  return best ? { origin: best.origin, count: best.learners.size } : null;
}

/**
 * Everything a creature can dance: its own dance, then the ones it learned, oldest first.
 * @param {{id: string, signature_move: string}} creature
 * @param {{learner: string, teacher: string, move: string, created_at?: string}[]} learns
 * @returns {{origin: string, base: string, from: string|null}[]} `origin` owns the dance; `from` taught it (null for its own).
 */
export function repertoire(creature, learns) {
  const out = [{ origin: creature.id, base: creature.signature_move, from: null }];
  const mine = learns.filter((l) => l.learner === creature.id)
    .sort((a, b) => (Date.parse(a.created_at) || 0) - (Date.parse(b.created_at) || 0));
  for (const l of mine) {
    const { base, origin } = parseMove(l);
    if (!out.some((m) => m.origin === origin)) out.push({ origin, base, from: l.teacher });
  }
  return out;
}

/**
 * What a creature teaches a new friend: the dance it learned most recently that the friend does not
 * have yet, else its own. This is how a dance travels further than one hop.
 * @param {{id: string, signature_move: string}} teacher
 * @param {object[]} learns
 * @param {string[]} alreadyKnown Origins the learner already dances.
 * @param {string[]} [knownBases] Motions the learner can already do: a dance built on a new motion is preferred,
 *   so a new friend nearly always brings something that looks new.
 * @returns {{origin: string, base: string, from: string|null}|null} Null when the friend already has everything.
 */
export function danceToTeach(teacher, learns, alreadyKnown = [], knownBases = []) {
  const all = repertoire(teacher, learns).filter((d) => !alreadyKnown.includes(d.origin));
  if (!all.length) return null;
  const fresh = all.filter((d) => !knownBases.includes(d.base));
  const rep = fresh.length ? fresh : all;
  const learned = rep.filter((d) => d.from);
  return learned.length ? learned[learned.length - 1] : rep[0];
}

/**
 * How one creature's dance travelled: every hand-over, oldest first.
 * @param {object[]} learns
 * @param {string} originId
 * @returns {{learner: string, teacher: string}[]}
 */
export function spreadOf(learns, originId) {
  return learns
    .filter((l) => parseMove(l).origin === originId && l.learner !== originId)
    .sort((a, b) => (Date.parse(a.created_at) || 0) - (Date.parse(b.created_at) || 0))
    .map((l) => ({ learner: l.learner, teacher: l.teacher }));
}

/**
 * Standing spots for residents: staggered rows, leaving a clearing in the middle.
 * @param {{rows: number[], xMin: number, xMax: number, xStep: number, clearRadius: number}} cfg `config.room`
 * @param {number[]} clear Centre of the clearing [x, z].
 * @returns {number[][]} [x, z] spots, nearest the middle first.
 */
export function roomSlots(cfg, clear) {
  const slots = [];
  cfg.rows.forEach((z, r) => {
    for (let x = cfg.xMin + (r % 2 ? cfg.xStep / 2 : 0); x <= cfg.xMax + 1e-6; x += cfg.xStep) {
      if (Math.hypot(x - clear[0], z - clear[1]) < cfg.clearRadius) continue;
      slots.push([Math.round(x * 100) / 100, z]);
    }
  });
  return slots.sort((a, b) => Math.hypot(a[0] - clear[0], a[1] - clear[1]) - Math.hypot(b[0] - clear[0], b[1] - clear[1]));
}

/**
 * Chooses who is shown when the room holds more creatures than fit: the
 * player's own, creatures connected to it by a learned move, the newest
 * creatures real people made, then the original residents.
 * @param {{id: string, created_at: string, parts?: {native?: boolean}}[]} creatures
 * @param {{myId?: string|null, learns?: {learner: string, teacher: string}[], max: number}} o
 * @returns {object[]} At most `max` creatures.
 */
export function pickShown(creatures, { myId = null, learns = [], max }) {
  const linked = new Set();
  for (const l of learns) {
    if (l.learner === myId) linked.add(l.teacher);
    if (l.teacher === myId) linked.add(l.learner);
  }
  const rank = (c) => (c.id === myId ? 0 : linked.has(c.id) ? 1 : c.parts?.native ? 3 : 2);
  return [...creatures]
    .sort((a, b) => rank(a) - rank(b) || Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, max);
}

/**
 * Local stand-in for the motion-library search: ranks dances by keyword overlap.
 * @param {string} text The player's description.
 * @param {{id: string, tags: string[], name: string}[]} dances Vocabulary to pick from.
 * @returns {{id: string, score: number}[]} Best first; every dance is returned.
 */
export function rankDancesByText(text, dances) {
  const t = text.toLowerCase();
  let hash = 0;
  for (const ch of t) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  return dances
    .map((d, i) => {
      let score = 0;
      for (const tag of d.tags) if (t.includes(tag.toLowerCase())) score += 2;
      if (d.name && d.name.toLowerCase().split(/\s+/).some((word) => word.length > 1 && t.includes(word))) score += 3;
      // stable, text-dependent tie-break so different sentences give different dances
      score += ((hash >> (i * 3)) & 7) / 16;
      return { id: d.id, score };
    })
    .sort((a, b) => b.score - a.score);
}
