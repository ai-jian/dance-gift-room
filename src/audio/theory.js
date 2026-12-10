/**
 * Small music-theory helpers: note names, chords, scales, and a tiny pattern
 * notation for writing songs as data.
 *
 * Pure functions, unit-tested in tests/unit/audio-songs.test.js.
 */

const PITCH = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** Chord qualities as semitones above the root. */
const QUALITIES = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  6: [0, 4, 7, 9],
  m6: [0, 3, 7, 9],
  7: [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  9: [0, 4, 7, 10, 14],
  maj9: [0, 4, 7, 11, 14],
  m9: [0, 3, 7, 10, 14],
  add9: [0, 4, 7, 14],
  madd9: [0, 3, 7, 14],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
  '7sus4': [0, 5, 7, 10],
  '9sus4': [0, 5, 7, 10, 14],
  m11: [0, 3, 7, 10, 17],
  dim: [0, 3, 6],
  m7b5: [0, 3, 6, 10],
  aug: [0, 4, 8],
  '7#9': [0, 4, 7, 10, 15],
  13: [0, 4, 10, 14, 21],
  69: [0, 4, 7, 9, 14],
};

/** Scales as semitones above the tonic. */
export const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  majorPentatonic: [0, 2, 4, 7, 9],
  minorPentatonic: [0, 3, 5, 7, 10],
};

/** Frequency in Hz of a MIDI note number (69 = A4 = 440 Hz). */
export const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

/**
 * Pitch class (0–11) of a note letter with optional accidental, e.g. "Bb" → 10.
 * @param {string} name
 */
export function pitchClass(name) {
  const m = /^([A-G])([#b]?)$/.exec(name);
  if (!m) throw new Error(`Bad note name: ${name}`);
  return (PITCH[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12;
}

/**
 * MIDI number of a note name with octave, e.g. "C4" → 60, "F#3" → 54.
 * A number is passed through, so data may use either.
 * @param {string|number} name
 */
export function note(name) {
  if (typeof name === 'number') return name;
  const m = /^([A-G][#b]?)(-?\d)$/.exec(name);
  if (!m) throw new Error(`Bad note: ${name}`);
  return pitchClass(m[1]) + (Number(m[2]) + 1) * 12;
}

/**
 * Parses a chord name.
 * @param {string} name e.g. "Fmaj7", "Dm7", "C7", "Bb", "G/B" (slash bass).
 * @returns {{name: string, root: number, bass: number, intervals: number[], pcs: number[]}}
 *   `root` and `bass` are pitch classes; `pcs` the chord's pitch classes.
 */
export function chord(name) {
  const m = /^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/.exec(name);
  if (!m || !(m[2] in QUALITIES)) throw new Error(`Bad chord: ${name}`);
  const root = pitchClass(m[1]);
  const intervals = QUALITIES[m[2]];
  return {
    name,
    root,
    bass: m[3] ? pitchClass(m[3]) : root,
    intervals,
    pcs: intervals.map((i) => (root + i) % 12),
  };
}

/**
 * The chord's notes as MIDI numbers, stacked upward from the root nearest `around`.
 * @param {ReturnType<typeof chord>} c
 * @param {number} around MIDI number the root should sit closest to (at or below).
 * @param {number} [count] How many notes to take (default: all).
 */
export function voicing(c, around, count = c.intervals.length) {
  let base = around - (((around - c.root) % 12) + 12) % 12;
  return c.intervals.slice(0, count).map((i) => base + i);
}

/**
 * A close voicing that keeps every note inside one octave window, so a chord
 * sequence moves smoothly instead of jumping.
 * @param {ReturnType<typeof chord>} c
 * @param {number} low Lowest MIDI note allowed.
 * @returns {number[]} Ascending MIDI numbers in [low, low + 12).
 */
export function closeVoicing(c, low) {
  return c.pcs.map((pc) => low + (((pc - low) % 12) + 12) % 12).sort((a, b) => a - b);
}

/**
 * The note of a pitch-class set that is nearest to a target pitch.
 * @param {number[]} pcs Pitch classes allowed.
 * @param {number} target MIDI number (may be fractional).
 * @returns {number} MIDI number.
 */
export function nearest(pcs, target) {
  let best = Math.round(target);
  let bestDist = Infinity;
  for (const pc of pcs) {
    const base = Math.round((target - pc) / 12) * 12 + pc;
    for (const cand of [base - 12, base, base + 12]) {
      const d = Math.abs(cand - target);
      if (d < bestDist) { bestDist = d; best = cand; }
    }
  }
  return best;
}

/**
 * Pitch classes of a scale.
 * @param {string} tonic e.g. "F".
 * @param {keyof typeof SCALES} mode
 */
export function scalePcs(tonic, mode) {
  const t = pitchClass(tonic);
  if (!SCALES[mode]) throw new Error(`Bad mode: ${mode}`);
  return SCALES[mode].map((i) => (t + i) % 12);
}

/**
 * Parses a 16-step drum row. `x` = hit, `X` = accent, `o` = ghost (quiet), anything else = rest.
 * Spaces and bar lines are ignored, so rows can be written `x... x... x... x...`.
 * @param {string} row
 * @returns {number[]} One velocity (0 = rest) per step.
 */
export function drumRow(row) {
  const out = [];
  for (const ch of row) {
    if (ch === ' ' || ch === '|') continue;
    out.push(ch === 'X' ? 1 : ch === 'x' ? 0.78 : ch === 'o' ? 0.38 : 0);
  }
  return out;
}

/**
 * Parses a melodic line written as `step:note:length[:velocity]` items, e.g.
 * `"0:C4:2 3:E4:1 6:G4:4:0.6"`. Steps are 16ths counted from the start of the
 * phrase (so 16 is the first step of the second bar); length is in 16ths.
 * @param {string} line
 * @returns {{step: number, midi: number, len: number, vel: number}[]}
 */
export function line(line) {
  return line.trim().split(/\s+/).filter(Boolean).map((item) => {
    const [step, n, len, vel] = item.split(':');
    const ev = { step: Number(step), midi: note(n), len: Number(len ?? 1), vel: vel === undefined ? 0.8 : Number(vel) };
    if (!Number.isFinite(ev.step) || !Number.isFinite(ev.len)) throw new Error(`Bad line item: ${item}`);
    return ev;
  });
}

/**
 * A small repeatable random-number generator (mulberry32), so sounds that use
 * chance come out the same every time for a given seed.
 * @param {number} seed
 * @returns {() => number} Function returning a number in [0, 1).
 */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Turns any string (a creature id, a name) into a seed number.
 * @param {string|number} s
 */
export function hashSeed(s) {
  if (typeof s === 'number') return s >>> 0;
  let h = 2166136261;
  for (let i = 0; i < String(s).length; i++) { h ^= String(s).charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
