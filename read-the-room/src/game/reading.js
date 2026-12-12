/**
 * The door's reading, as pure functions (no rendering, no network).
 *
 * A sentence is the list of things on the console. Each thing carries an
 * affinity (0..1) to every destination; the reading sums them, adds secret
 * pair bonuses, and picks a destination. In live mode V2Fun's text ranking
 * supplies the affinities (see v2fun/client.js); the rule for combining
 * them stays here so that it can be tested.
 */

/** Destinations a sentence can be read as (home and unnamed are special cases). */
export const DESTINATIONS = ['corridor', 'laundromat', 'platform', 'konbini', 'rooftop'];

/**
 * @param {Array<{id: string, affinity: Record<string, number>}>} things things on the console, in slot order
 * @param {{pairs: Array, tuning: {nearTieMargin: number, unnamedThreshold: number}}} content
 * @returns {{ destination: string, ranked: Array<{place: string, score: number}>, pair: object|null, nearTie: boolean, empty: boolean }}
 */
export function readSentence(things, content) {
  if (!things.length) return { destination: 'home', ranked: [], pair: null, nearTie: false, empty: true };
  const ids = new Set(things.map((t) => t.id));
  const score = Object.fromEntries(DESTINATIONS.map((p) => [p, 0]));
  for (const t of things) for (const p of DESTINATIONS) score[p] += t.affinity?.[p] ?? 0;
  let pair = null;
  for (const pr of content.pairs) {
    if (!pr.things.every((id) => ids.has(id))) continue;
    score[pr.place] += pr.bonus;
    if (!pair || pr.bonus > pair.bonus) pair = pr;
  }
  const ranked = DESTINATIONS.map((place) => ({ place, score: score[place] })).sort((a, b) => b.score - a.score);
  const [top, second] = ranked;
  // a secret reading only counts when its place actually wins
  if (pair && pair.place !== top.place) pair = null;
  const nearTie = top.score - second.score < content.tuning.nearTieMargin;
  // the threshold is per thing: a sentence nobody understands averages low
  const destination = top.score / things.length < content.tuning.unnamedThreshold && !pair ? 'unnamed' : top.place;
  return { destination, ranked, pair, nearTie, empty: false };
}

/**
 * Does a thing grant a wish?
 * @param {{id: string, fit?: Record<string, number>}} thing `fit` is set on things made in the microwave
 * @param {{place: string, threshold: number, fit: Record<string, number>}} wish
 * @param {number} [nearBand] how far below the threshold still counts as "almost"
 * @returns {{score: number, verdict: 'granted'|'near'|'far'}}
 */
export function judgeWish(thing, wish, nearBand = 0.1) {
  const score = thing.fit?.[wish.place] ?? wish.fit[thing.id] ?? 0;
  const verdict = score >= wish.threshold ? 'granted' : score >= wish.threshold - nearBand ? 'near' : 'far';
  return { score, verdict };
}

/**
 * Offline guess at what a typed thought means: token overlap with the things
 * and places already known. Used only when V2Fun is not reachable.
 * @param {string} text
 * @param {object} content
 * @returns {{affinity: Record<string, number>, fit: Record<string, number>, nearest: string|null}}
 */
export function guessMeaning(text, content) {
  const words = new Set(String(text).toLowerCase().split(/[^a-z一-鿿]+/).filter((w) => w.length > 1));
  const hasAny = (s) => { let n = 0; for (const w of words) if (s.includes(w)) n++; return n; };
  let nearest = null, best = 0;
  for (const t of content.things) {
    const hay = `${t.nameEn} ${t.nameZh} ${t.caption} ${t.keywords.join(' ')}`.toLowerCase();
    const n = hasAny(hay);
    if (n > best) { best = n; nearest = t; }
  }
  const affinity = {}; const fit = {};
  for (const p of DESTINATIONS) {
    const place = content.places.find((x) => x.id === p);
    const own = Math.min(0.5, hasAny(`${place.describe} ${place.describeZh} ${place.nameZh}`.toLowerCase()) * 0.25);
    affinity[p] = Math.max(own, nearest ? nearest.affinity[p] * 0.8 : 0.08);
  }
  for (const w of content.wishes) fit[w.place] = nearest ? (w.fit[nearest.id] ?? 0) * 0.9 : 0.1;
  return { affinity, fit, nearest: nearest?.id ?? null };
}
