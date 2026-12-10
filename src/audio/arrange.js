/**
 * The arranger: turns a song written as data into the notes to play on each
 * 16th-note step.
 *
 * A song is a loop of bars with one or two chords per bar and a list of
 * tracks. Tracks are written in a small notation:
 *  - `drum`  rows such as `x...x...x...x...` (x hit, X accent, o ghost);
 *  - `bass`  rows whose letters pick a note of the bar's chord
 *            (r root, R root an octave up, 5 fifth, 7 seventh, a = the scale step below the next chord's root);
 *  - `comp`  rows that strike the bar's chord;
 *  - `arp`   rows that walk through chord degrees;
 *  - `line`  written-out melodies, bar by bar.
 * A track's `layer` is the intensity at which it joins (`maxLayer` where it leaves).
 *
 * Pure functions, no audio: unit-tested in tests/unit/audio-songs.test.js.
 * Implements design/audio/audio-direction.md, "The four songs".
 */
import { chord as parseChord, closeVoicing, drumRow, line as parseLine, scalePcs, pitchClass } from './theory.js';

const STEPS = 16;

/**
 * @typedef {object} NoteEvent
 * @property {string} track Track id.
 * @property {string} inst Instrument name.
 * @property {number} [midi] Pitch.
 * @property {number} vel 0–1.
 * @property {number} len Length in 16th steps.
 * @property {object} opts Extra instrument options.
 * @property {boolean} [choir] Sung by the friends' voices.
 * @property {string} [syl] Syllable for a sung note.
 * @property {number} [glideFrom] Previous pitch of the phrase, for sliding instruments.
 */

function rowFor(rows, song, bar) {
  if (typeof rows === 'string') return rows;
  if (rows[bar] !== undefined) return rows[bar];
  const section = song.form?.[bar];
  if (section && rows[section] !== undefined) return rows[section];
  if (bar % 4 === 3 && rows.turn !== undefined) return rows.turn;
  return rows['*'] ?? '';
}

const cleanRow = (row) => row.replace(/[ |]/g, '');

/**
 * Checks and prepares a song definition.
 * @param {object} def Song data (see src/audio/songs/).
 * @param {{bpm: number, key: string, mode: string, swing?: number}} music The vibe's `music` block from vibes.json.
 * @returns {object} The song, ready for `eventsAt`.
 */
export function compileSong(def, music) {
  if (def.chords.length !== def.bars) throw new Error(`${def.id}: ${def.chords.length} chord bars for a ${def.bars}-bar loop`);
  const chords = def.chords.map((bar) => {
    const names = bar.trim().split(/\s+/);
    return names.map((name, i) => ({ at: Math.round((i * STEPS) / names.length), chord: parseChord(name) }));
  });
  const song = {
    ...def,
    bpm: music.bpm,
    swing: music.swing ?? 0,
    key: music.key,
    mode: music.mode,
    scale: scalePcs(music.key, music.mode),
    chords,
    room: { ...def.room, bpm: music.bpm },
  };
  song.tracks = def.tracks.map((tr) => {
    const t = { layer: 0, maxLayer: 99, gain: 1, opts: {}, ...tr };
    if (t.type === 'line') {
      /** bar → events starting in that bar */
      t.byBar = new Map();
      for (const ph of t.phrases) {
        const evs = parseLine(ph.line);
        const syls = ph.syl ? ph.syl.split(/[\s-]+/) : null;
        for (const at of ph.bars) {
          evs.forEach((ev, i) => {
            const bar = (at + Math.floor(ev.step / STEPS)) % song.bars;
            const item = { ...ev, step: ev.step % STEPS, glideFrom: i > 0 ? evs[i - 1].midi : undefined, syl: syls ? syls[i % syls.length] : undefined, skipOdd: !!ph.skipOddLoops, vel: ev.vel * (ph.vel ?? 1) };
            if (!t.byBar.has(bar)) t.byBar.set(bar, []);
            t.byBar.get(bar).push(item);
          });
        }
      }
    } else {
      // Rows are checked here so a typo fails at start-up, not mid-song.
      for (let bar = 0; bar < song.bars; bar++) {
        const row = cleanRow(rowFor(t.rows, song, bar));
        if (row.length !== 0 && row.length !== STEPS) throw new Error(`${def.id}/${t.id}: bar ${bar} row has ${row.length} steps`);
      }
    }
    return t;
  });
  return song;
}

/**
 * The chord sounding at a point in the song.
 * @param {object} song
 * @param {number} songBar Bars since the song started (any non-negative number; wraps round the loop).
 * @param {number} step 0..15.
 */
export function chordAt(song, songBar, step) {
  const bar = song.chords[((songBar % song.bars) + song.bars) % song.bars];
  let c = bar[0].chord;
  for (const item of bar) if (item.at <= step) c = item.chord;
  return c;
}

function seventh(c) {
  return c.intervals.find((i) => i === 10 || i === 11) ?? 9;
}

/** Semitones above the chord root for a degree name such as `1`, `3`, `5`, `7`, `9`, with `^` for an octave up. */
export function degree(c, name) {
  const up = name.endsWith('^') ? 12 : 0;
  const d = name.replace('^', '');
  const base = d === '1' ? 0 : d === '3' ? c.intervals[1] : d === '5' ? 7 : d === '7' ? seventh(c) : d === '9' ? 14 : null;
  if (base === null) throw new Error(`Bad degree: ${name}`);
  return base + up;
}

function rootNear(pc, octave) {
  return pc + (octave + 1) * 12;
}

/** The scale note just below a pitch class. */
function stepBelow(scale, pc) {
  for (let d = 1; d <= 2; d++) if (scale.includes((pc - d + 12) % 12)) return -d;
  return -2;
}

/** A small repeatable number in [0,1) from two integers, for humanising without real chance. */
export function jitter(a, b) {
  let h = (a * 374761393 + b * 668265263) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/**
 * Every note that starts on one step of the song.
 * @param {object} song From `compileSong`.
 * @param {number} songBar Bars since the song landed.
 * @param {number} step 0..15 within the bar.
 * @param {object} [o]
 * @param {number} [o.intensity] 0–3; tracks above it stay silent.
 * @param {boolean} [o.focus] The player is answering a dance: lead and choir rest.
 * @returns {NoteEvent[]}
 */
export function eventsAt(song, songBar, step, { intensity = 2, focus = false } = {}) {
  const bar = ((songBar % song.bars) + song.bars) % song.bars;
  const loop = Math.floor(songBar / song.bars);
  const c = chordAt(song, songBar, step);
  /** @type {NoteEvent[]} */
  const out = [];
  song.tracks.forEach((t, ti) => {
    if (intensity < t.layer || intensity > t.maxLayer) return;
    if (focus && (t.lead || t.choir)) return;
    if (t.type === 'line') {
      for (const ev of t.byBar.get(bar) ?? []) {
        if (ev.step !== step) continue;
        if (ev.skipOdd && loop % 2 === 1) continue;
        out.push({ track: t.id, inst: t.inst, midi: ev.midi + (t.transpose ?? 0), vel: ev.vel, len: ev.len, opts: t.opts, choir: !!t.choir, syl: ev.syl, glideFrom: ev.glideFrom });
      }
      return;
    }
    const row = cleanRow(rowFor(t.rows, song, bar));
    const ch = row[step];
    if (!ch || ch === '.' || ch === '-') return;
    // Length: until the next hit in the row, capped.
    let gap = 1;
    while (step + gap < STEPS && (row[step + gap] === '.' || row[step + gap] === '-')) gap++;
    const len = Math.min(gap, t.maxLen ?? gap) * (t.gate ?? 1);
    const human = 1 - (t.human ?? 0.12) * jitter(songBar * 16 + step, ti);
    if (t.type === 'drum') {
      const hit = t.hits?.[ch];
      const vel = (hit?.vel ?? drumRow(ch)[0]) * human;
      if (!vel) return;
      let midi = hit?.midi ?? t.midi;
      if (t.pitch === 'chord') {
        const v = closeVoicing(c, t.low ?? 72);
        midi = v[Math.floor(jitter(songBar * 16 + step, 77) * v.length)];
      }
      out.push({ track: t.id, inst: t.inst, midi, vel, len: 1, opts: { ...t.opts, ...hit?.opts }, emit: t.emit });
    } else if (t.type === 'bass') {
      const oct = t.octave ?? 2;
      let midi;
      if (ch === 'r') midi = rootNear(c.bass, oct);
      else if (ch === 'R') midi = rootNear(c.bass, oct) + 12;
      else if (ch === '5') midi = rootNear(c.root, oct) + 7;
      else if (ch === '7') midi = rootNear(c.root, oct) + seventh(c);
      else if (ch === 'a') {
        const next = chordAt(song, songBar + 1, 0);
        midi = rootNear(next.bass, oct) + stepBelow(song.scale, next.bass);
      } else throw new Error(`${song.id}/${t.id}: bad bass letter ${ch}`);
      // Keep the bass in a playable register: fold anything too low up an octave.
      while (midi < (t.floor ?? 34)) midi += 12;
      out.push({ track: t.id, inst: t.inst, midi, vel: (ch === 'R' ? 0.7 : 0.82) * human, len: ch === 'R' && t.shortHigh ? len * 0.5 : len, opts: t.opts });
    } else if (t.type === 'comp') {
      let notes = closeVoicing(c, t.low ?? 60);
      // With five-note chords, leave the root to the bass.
      if (notes.length > 4) notes = notes.filter((n) => n % 12 !== c.root);
      if (t.top) notes = notes.slice(-t.top);
      const vel = drumRow(ch)[0] * human;
      notes.forEach((midi, i) => out.push({ track: t.id, inst: t.inst, midi, vel, len, opts: t.opts, strum: i * (t.strum ?? 0) }));
    } else if (t.type === 'arp') {
      // Count the hits so far in this bar to know where we are in the figure.
      let n = 0;
      for (let i = 0; i < step; i++) if (row[i] !== '.' && row[i] !== '-') n++;
      const name = t.degrees[n % t.degrees.length];
      let semis = degree(c, name);
      // A ninth that falls outside the key (e.g. over F#m in D major) would sour the figure: use the eleventh instead.
      if (!song.scale.includes((c.root + semis) % 12) && !c.pcs.includes((c.root + semis) % 12)) semis += 3;
      let midi = rootNear(c.root, t.octave ?? 4) + semis;
      if (t.liftEvery && n % t.liftEvery === t.liftEvery - 1) midi += 12;
      out.push({ track: t.id, inst: t.inst, midi, vel: drumRow(ch)[0] * human, len, opts: t.opts });
    }
  });
  return out;
}

/**
 * The note the friends' choir, a sound effect or a babbling creature should
 * aim for so that it fits the music right now.
 * @param {object} song
 * @param {number} songBar
 * @param {number} step
 * @returns {{chord: ReturnType<typeof parseChord>, scale: number[], roomNote: number}} `roomNote` is the pitch class of A, the note every chord in the game accepts.
 */
export function harmonyAt(song, songBar, step) {
  return { chord: chordAt(song, songBar, step), scale: song.scale, roomNote: pitchClass('A') };
}
