import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { loadSongs, intensityForFriends } from '../../src/audio/index.js';
import { eventsAt, chordAt, harmonyAt, degree } from '../../src/audio/arrange.js';
import { chord, closeVoicing, nearest, note, scalePcs, drumRow, line, mtof, rng, hashSeed } from '../../src/audio/theory.js';
import { INSTRUMENTS } from '../../src/audio/instruments.js';

const vibes = JSON.parse(fs.readFileSync(new URL('../../src/config/vibes.json', import.meta.url), 'utf8'));
const songs = loadSongs(vibes);
const IDS = vibes.vibes.map((v) => v.id);
const ROOM_NOTE_A = 9;
const MAX_INTENSITY = 3;
const TEMPO_RANGE = [84, 128];

function allEvents(song, opts) {
  const out = [];
  for (let bar = 0; bar < song.bars; bar++) for (let step = 0; step < 16; step++) for (const ev of eventsAt(song, bar, step, opts)) out.push({ ...ev, bar, step });
  return out;
}

describe('theory', () => {
  it('reads note and chord names', () => {
    expect(note('C4')).toBe(60);
    expect(note('F#3')).toBe(54);
    expect(note('Bb4')).toBe(70);
    expect(mtof(69)).toBe(440);
    expect(chord('Fmaj7').pcs).toEqual([5, 9, 0, 4]);
    expect(chord('C/Bb').bass).toBe(10);
    expect(chord('A7sus4').intervals).toEqual([0, 5, 7, 10]);
    expect(() => chord('Hm')).toThrow();
  });

  it('voices chords inside one octave and finds the nearest chord note', () => {
    const v = closeVoicing(chord('Dm7'), 60);
    expect(v).toEqual([60, 62, 65, 69]);
    expect(nearest([0, 4, 7], 66.2)).toBe(67);
    expect(scalePcs('F', 'major')).toEqual([5, 7, 9, 10, 0, 2, 4]);
  });

  it('parses drum rows and melody lines', () => {
    expect(drumRow('x.Xo')).toEqual([0.78, 0, 1, 0.38]);
    expect(line('0:C4:2 3:E4:1:0.5')).toEqual([{ step: 0, midi: 60, len: 2, vel: 0.8 }, { step: 3, midi: 64, len: 1, vel: 0.5 }]);
  });

  it('seeded chance repeats exactly', () => {
    const a = rng(hashSeed('creature-1'));
    const b = rng(hashSeed('creature-1'));
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(hashSeed('creature-1')).not.toBe(hashSeed('creature-2'));
  });
});

describe('vibes.json music blocks', () => {
  it('has a song for every vibe, with a danceable tempo', () => {
    expect(IDS).toEqual(['cozy', 'disco', 'ocean', 'starlight']);
    for (const v of vibes.vibes) {
      expect(v.music.bpm).toBeGreaterThanOrEqual(TEMPO_RANGE[0]);
      expect(v.music.bpm).toBeLessThanOrEqual(TEMPO_RANGE[1]);
      expect(v.music.bars).toBe(songs[v.id].bars);
      expect(v.music.title).toBeTruthy();
      expect(v.music.swing).toBeLessThanOrEqual(0.33);
    }
    expect(songs[vibes.default]).toBeDefined();
  });

  it('gives the four songs four different tempos', () => {
    expect(new Set(vibes.vibes.map((v) => v.music.bpm)).size).toBe(4);
  });
});

describe.each(IDS)('song %s', (id) => {
  const song = songs[id];

  it('uses only instruments that exist', () => {
    for (const t of song.tracks) expect(INSTRUMENTS[t.inst], `${id}/${t.id}`).toBeTypeOf('function');
    expect(INSTRUMENTS[song.signature.inst]).toBeTypeOf('function');
    expect(INSTRUMENTS[song.answerInst]).toBeTypeOf('function');
  });

  it('has a kick on the first beat of every bar at every intensity (the beat is always clear)', () => {
    for (let intensity = 0; intensity <= MAX_INTENSITY; intensity++) {
      for (let bar = 0; bar < song.bars; bar++) {
        expect(eventsAt(song, bar, 0, { intensity }).some((e) => e.emit === 'kick'), `bar ${bar} intensity ${intensity}`).toBe(true);
      }
    }
  });

  it('gets fuller as intensity rises', () => {
    const counts = [0, 1, 2, 3].map((intensity) => allEvents(song, { intensity }).length);
    expect(counts[1]).toBeGreaterThan(counts[0]);
    expect(counts[2]).toBeGreaterThan(counts[1]);
    expect(counts[3]).toBeGreaterThanOrEqual(counts[2]);
    // Even the sparsest version has bass and chords, not only drums.
    const sparse = allEvents(song, { intensity: 0 });
    expect(sparse.some((e) => e.midi != null && e.midi < 50)).toBe(true);
  });

  it('loops seamlessly: bar N of the loop equals bar N + loop length', () => {
    const freePitch = song.tracks.filter((t) => t.pitch === 'chord').map((t) => t.id);
    const strip = (evs) => evs.map((e) => `${e.track}:${freePitch.includes(e.track) ? '*' : e.midi}:${e.len}`);
    for (const bar of [0, 3, song.bars - 1]) {
      for (let step = 0; step < 16; step++) {
        // Two loops on: same notes (velocities differ by a hair on purpose; one loop on, the hook rests).
        expect(strip(eventsAt(song, bar, step, { intensity: 3 }))).toEqual(strip(eventsAt(song, bar + song.bars * 2, step, { intensity: 3 })));
      }
    }
  });

  it('keeps every pitched note in the song\'s scale or in the bar\'s chord', () => {
    for (const ev of allEvents(song, { intensity: 3 })) {
      if (ev.midi == null || ev.emit || ev.inst === 'tom' || ev.inst === 'pew' || ev.inst === 'cup') continue;
      const pc = ((Math.round(ev.midi) % 12) + 12) % 12;
      const c = chordAt(song, ev.bar, ev.step);
      expect(song.scale.includes(pc) || c.pcs.includes(pc), `${id}/${ev.track} bar ${ev.bar} step ${ev.step}: pitch class ${pc}`).toBe(true);
    }
  });

  it('accepts the room note A over every chord (A is in the key, and no chord holds the G# that A would grind against)', () => {
    expect(song.scale).toContain(ROOM_NOTE_A);
    for (let bar = 0; bar < song.bars; bar++) {
      for (const step of [0, 8]) {
        const c = chordAt(song, bar, step);
        const clash = c.pcs.includes(ROOM_NOTE_A - 1);
        expect(clash, `${id} bar ${bar}: ${c.name}`).toBe(false);
      }
    }
  });

  it('ends every choir answer on the room note A', () => {
    const choir = allEvents(song, { intensity: 3 }).filter((e) => e.choir);
    expect(choir.length).toBeGreaterThan(0);
    const bars = [...new Set(choir.map((e) => e.bar))];
    for (const bar of bars) {
      const last = choir.filter((e) => e.bar === bar).sort((a, b) => a.step - b.step).pop();
      expect(last.midi % 12).toBe(ROOM_NOTE_A);
    }
  });

  it('rests the lead and the choir while the player answers a dance', () => {
    const focus = allEvents(song, { intensity: 3, focus: true });
    const leads = song.tracks.filter((t) => t.lead || t.choir).map((t) => t.id);
    expect(focus.some((e) => leads.includes(e.track))).toBe(false);
    expect(focus.some((e) => e.emit === 'kick')).toBe(true);
  });

  it('gives the hook a rest every other loop so it does not wear out', () => {
    const hook = (loop) => { const out = []; for (let bar = 4; bar < 7; bar++) for (let s = 0; s < 16; s++) out.push(...eventsAt(song, loop * song.bars + bar, s, { intensity: 3 }).filter((e) => e.track === 'hook')); return out.length; };
    expect(hook(0)).toBeGreaterThan(0);
    expect(hook(1)).toBe(0);
  });

  it('keeps note lengths and velocities sane', () => {
    for (const ev of allEvents(song, { intensity: 3 })) {
      expect(ev.vel).toBeGreaterThan(0);
      expect(ev.vel).toBeLessThanOrEqual(1);
      expect(ev.len).toBeGreaterThan(0);
      expect(ev.len).toBeLessThanOrEqual(16);
    }
  });
});

describe('harmony helpers', () => {
  it('reports the chord sounding at a step, including two-chord bars', () => {
    const cozy = songs.cozy;
    expect(chordAt(cozy, 14, 0).name).toBe('Dm7');
    expect(chordAt(cozy, 14, 8).name).toBe('Gm7');
    expect(chordAt(cozy, 16, 0).name).toBe('Fmaj7');
    expect(harmonyAt(cozy, 0, 0).roomNote).toBe(ROOM_NOTE_A);
  });

  it('names chord degrees', () => {
    const c = chord('Dmaj9');
    expect(degree(c, '1')).toBe(0);
    expect(degree(c, '3^')).toBe(16);
    expect(degree(c, '7')).toBe(11);
    expect(degree(chord('A6'), '7')).toBe(9);
  });

  it('maps friends to intensity', () => {
    // No friends yet: 1, so the answer phrase is hinted. Three friends (the goal): 3, bigger than the opening's 2.
    expect([0, 1, 2, 3, 4, 9].map(intensityForFriends)).toEqual([1, 2, 2, 3, 3, 3]);
  });
});
