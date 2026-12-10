/**
 * Creature voices: a babble language with no words, sung by a formant synth.
 *
 * `utterance()` writes what a creature says — a short list of syllables — from
 * its personality, its mood, a seed (so each creature always sounds like
 * itself) and the harmony of the music at that moment, so every voice in the
 * room is in tune with the song.
 *
 * Pure function, no audio: unit-tested in tests/unit/audio-voice.test.js.
 * Implements design/audio/audio-direction.md, "Voices".
 */
import { nearest, rng, hashSeed } from './theory.js';

/**
 * @typedef {object} Syllable
 * @property {number} at Seconds after the utterance starts.
 * @property {number} dur Seconds.
 * @property {number} midi Start pitch.
 * @property {number} [toMidi] Pitch to slide to.
 * @property {string} [bend] 'bounce' | 'wobble' | undefined.
 * @property {string} vowel
 * @property {string} [toVowel]
 * @property {string} cons
 * @property {number} vel
 * @property {number} size
 * @property {number} breath
 * @property {number} vibrato
 * @property {number} [pan] −1..1; a `panTo` makes it travel.
 * @property {number} [panTo]
 * @property {boolean} [thud] A low "bom" under the syllable (someone sat down).
 */

/**
 * Remembers until when each creature is speaking, so one creature never talks
 * over itself. Times are clock seconds.
 */
export class VoiceGate {
  constructor() {
    /** @type {Map<string, number>} */
    this.until = new Map();
  }

  /** True if `who` is still speaking at `time`. */
  busy(who, time) {
    return (this.until.get(String(who)) ?? -Infinity) > time + 1e-6;
  }

  /** When `who` stops speaking (−Infinity if it is not). */
  freeAt(who) {
    return this.until.get(String(who)) ?? -Infinity;
  }

  /** Marks `who` as speaking from `from` until `to` (never shortens an earlier claim). */
  claim(who, from, to) {
    const key = String(who);
    this.until.set(key, Math.max(this.until.get(key) ?? -Infinity, to));
    if (this.until.size > 200) for (const [k, v] of this.until) if (v < from - 5) this.until.delete(k);
  }

  /** How many creatures are speaking at `time`. */
  count(time) {
    let n = 0;
    for (const v of this.until.values()) if (v > time + 1e-6) n++;
    return n;
  }
}

/**
 * The four-note calling card of a creature: the same for a given seed in any
 * song, moved into the current scale.
 * @param {number|string} seed
 * @param {number[]} scale Pitch classes of the current scale.
 * @param {number} centre MIDI note the motif sits around.
 * @returns {number[]} Four MIDI notes.
 */
export function motif(seed, scale, centre) {
  const rand = rng(hashSeed(seed) ^ 0x5bd1e995);
  // Pentatonic-ish picks: scale degrees 1 2 3 5 6, so any motif sings well.
  const penta = [0, 1, 2, 4, 5].map((d) => scale[d % scale.length]);
  const out = [];
  let prev = centre;
  for (let i = 0; i < 4; i++) {
    const target = prev + (rand() * 9 - 4);
    let n = nearest(penta, Math.max(centre - 6, Math.min(centre + 8, target)));
    if (n === prev) n = nearest(penta, prev + (rand() < 0.5 ? 2.5 : -2.5));
    out.push(n);
    prev = n;
  }
  return out;
}

/**
 * Writes one utterance.
 * @param {object} voices Contents of voices.json.
 * @param {string} personality e.g. 'shy'.
 * @param {string} mood 'hello' | 'show' | 'happy' | 'oops' | 'cheer' | 'sing' | 'hatch'.
 * @param {object} o
 * @param {number|string} [o.seed] Who is speaking (a creature id).
 * @param {{chord: {pcs: number[]}, scale: number[], roomNote: number}} o.harmony From `harmonyAt`.
 * @param {number} [o.beatSec] Length of a beat, so rhythmic moods sit on the grid.
 * @param {number} [o.variation] Changes on each call so repeats differ.
 * @param {number} [o.midi] For 'sing': the note to sing. @param {number} [o.dur] and its length in seconds.
 * @param {string} [o.syl] For 'sing': syllable text such as "ba" or "woo".
 * @returns {{syllables: Syllable[], gain: number, quantize: string, length: number}}
 */
export function utterance(voices, personality, mood, o) {
  const p = voices.personalities[personality] ?? voices.personalities[voices.fallback];
  const m = voices.moods[mood] ?? voices.moods.hello;
  const seed = hashSeed(o.seed ?? personality);
  const who = rng(seed);
  // Each creature has its own pitch and mouth size, fixed by its seed.
  const offset = Math.round(who() * 4 - 2);
  const size = p.size * (0.94 + who() * 0.12);
  const rand = rng(seed ^ (((o.variation ?? 0) + 1) * 2654435761));
  const { chord, scale, roomNote } = o.harmony;
  const beat = o.beatSec ?? 0.55;
  const low = p.low + offset;
  const high = p.high + offset;
  const mid = (low + high) / 2;
  const inChord = (x) => nearest(chord.pcs, Math.max(low, Math.min(high, x)));
  const inScale = (x) => nearest(scale, x);
  const roomA = (x) => nearest([roomNote], x);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const base = (extra = {}) => ({ vowel: pick(p.vowels), cons: pick(p.cons), vel: 0.8, size, breath: p.breath, vibrato: p.vibrato, ...extra });
  const count = () => p.syllables[0] + Math.floor(rand() * (p.syllables[1] - p.syllables[0] + 1));
  /** @type {Syllable[]} */
  let syl = [];

  if (mood === 'sing') {
    const text = o.syl ?? 'la';
    const vowel = /[aeiou]/.exec(text)?.[0] ?? 'a';
    const cons = /^[bdy]/.test(text) ? 'b' : /^[mnlw]/.test(text) ? 'm' : /^h/.test(text) ? 'h' : '';
    syl = [base({ at: 0, dur: o.dur ?? 0.2, midi: o.midi ?? inChord(mid), vowel, cons, vibrato: (o.dur ?? 0) > 0.3 ? 0.25 : 0, bend: p.bend === 'bounce' ? 'bounce' : undefined })];
    if (o.fromMidi != null) { syl[0].toMidi = syl[0].midi; syl[0].midi = o.fromMidi; }
  } else if (mood === 'hello') {
    const a = inChord(mid - 2);
    const b = inChord(a + 3.5);
    syl = [base({ at: 0, dur: p.sylSec, midi: a }), base({ at: p.sylSec * 1.15, dur: p.sylSec * 1.4, midi: b })];
  } else if (mood === 'show') {
    const notes = motif(seed, scale, Math.round(mid));
    syl = notes.map((midi, i) => base({ at: i * beat * 0.5, dur: Math.min(beat * 0.42, 0.3), midi, size: size * 1.05, vel: 0.9 }));
  } else if (mood === 'happy') {
    const n = 3 + Math.floor(rand() * 2);
    const top = inChord(mid + 4);
    for (let i = 0; i < n; i++) syl.push(base({ at: i * 0.085, dur: 0.06, midi: inScale(top - i * 1.7), vowel: 'e', cons: 'h', vel: 0.75 - i * 0.06, size: size * 1.06 }));
  } else if (mood === 'oops') {
    // "Eh? Again?" — a step down, back, then a hopeful lift. Scale notes only, never a clash.
    const a = inChord(mid);
    const down = inScale(a - 2);
    syl = [
      base({ at: 0, dur: 0.14, midi: a, toMidi: down, cons: 'h', vowel: 'e' }),
      base({ at: 0.2, dur: 0.12, midi: a, cons: '', vowel: 'o' }),
      base({ at: 0.36, dur: 0.26, midi: a, toMidi: inChord(a + 4), cons: 'm', vowel: 'o', toVowel: 'e' }),
    ];
  } else if (mood === 'cheer') {
    const top = roomA(Math.min(high, mid + 5));
    const start = inChord(top - 7);
    syl = [
      base({ at: 0, dur: 0.12, midi: start, cons: 'b', vowel: 'a' }),
      base({ at: 0.14, dur: beat * 1.6, midi: top, cons: 'b', vowel: 'a', vibrato: 0.8, vel: 0.95 }),
      // Its own harmony a third up: one creature, two notes, pure joy.
      base({ at: 0.14, dur: beat * 1.6, midi: inScale(top + 3.5), cons: '', vowel: 'a', vibrato: 0.8, vel: 0.5 }),
    ];
  } else if (mood === 'hatch') {
    const pip = inChord(high + 10);
    const yawnFrom = inChord(mid + 5);
    const end = roomA(mid - 2);
    syl = [
      base({ at: 0, dur: 0.07, midi: pip, cons: 'b', vowel: 'i', size: size * 1.3, breath: 0.05, vel: 0.85 }),
      base({ at: 0.22, dur: 0.5, midi: yawnFrom, toMidi: end, cons: 'h', vowel: 'a', toVowel: 'o', size: size * 1.12, vibrato: 0, vel: 0.7 }),
      base({ at: 0.82, dur: 0.16, midi: end, cons: 'm', vowel: 'u', vel: 0.6 }),
    ];
  } else {
    // Idle babble: a few syllables wandering through chord notes.
    const n = count();
    let x = mid;
    for (let i = 0; i < n; i++) { x += rand() * 8 - 4; syl.push(base({ at: i * p.sylSec * 1.2, dur: p.sylSec, midi: inChord(x) })); }
  }

  // The personality colours whatever the mood wrote.
  if (mood !== 'sing') {
    const last = syl[syl.length - 1];
    if (p.joke === 'swallow' && syl.length > 1 && mood !== 'cheer' && mood !== 'hatch') {
      // Shy: trails off, swallowing the last syllable into "mm".
      last.cons = 'm'; last.vowel = 'u'; last.toVowel = undefined; last.vel *= 0.55; last.dur *= 0.7;
      syl.forEach((s) => { if (s.toMidi == null && s !== last) s.toMidi = s.midi - 1; });
    }
    if (p.joke === 'question') {
      // Curious: everything ends as a question.
      last.toMidi = inScale((last.toMidi ?? last.midi) + 3.5); last.toVowel = 'e';
    }
    if (p.joke === 'extra' && mood !== 'hatch') {
      // Lively: cannot stop — one more "ba!" on the off-beat after everyone has finished.
      const end = last.at + last.dur;
      syl.push(base({ at: end + beat * 0.25, dur: 0.07, midi: inChord(high - 2), cons: 'b', vowel: 'a', vel: 0.7 }));
    }
    if (p.joke === 'dizzy' && mood !== 'hatch') {
      // Spinny: one long syllable going round and round, panning as it turns, then a little blip.
      const first = syl[0];
      const total = Math.max(0.45, last.at + last.dur - first.at);
      const around = { ...first, dur: total, toMidi: mood === 'oops' ? inScale(first.midi - 5) : mood === 'cheer' ? syl[1].midi : (last.toMidi ?? last.midi), bend: 'wobble', vowel: 'u', toVowel: 'i', cons: '', pan: -0.7, panTo: 0.7, vibrato: 0 };
      const extra = mood === 'cheer' ? [syl[2]] : [];
      syl = [around, ...extra, base({ at: first.at + total + 0.07, dur: 0.05, midi: inChord(high + 3), cons: 'b', vowel: 'i', vel: 0.55 })];
    }
    if (p.joke === 'sit') {
      // Bouncy: every syllable springs; the last hop misses and it sits down with a "bom".
      syl.forEach((s) => { if (s.dur < 0.4) s.bend = 'bounce'; });
      if (mood !== 'cheer' && mood !== 'hatch') {
        const end = last.at + last.dur;
        syl.push(base({ at: end + 0.05, dur: 0.12, midi: inChord(last.midi - 12), cons: 'b', vowel: 'o', vel: 0.8, thud: true }));
      }
    }
  }
  const length = syl.reduce((mx, s) => Math.max(mx, s.at + s.dur), 0);
  return { syllables: syl, gain: p.gain * m.gain, quantize: m.quantize, length };
}
