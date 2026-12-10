import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { utterance, motif, VoiceGate } from '../../src/audio/voice.js';
import { RECIPES, SFX_NAMES, ALIASES, db } from '../../src/audio/sfx.js';
import { INSTRUMENTS, VOWELS } from '../../src/audio/instruments.js';
import { rng } from '../../src/audio/theory.js';

const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), 'utf8'));
const voices = read('../../src/audio/voices.json');
const game = read('../../src/config/game.json');
const F_MAJOR = [5, 7, 9, 10, 0, 2, 4];
const HARMONY = { chord: { pcs: [5, 9, 0, 4], root: 5, intervals: [0, 4, 7, 11] }, scale: F_MAJOR, roomNote: 9 };
const PEOPLE = Object.keys(voices.personalities);
const MOODS = ['hello', 'show', 'happy', 'oops', 'cheer', 'hatch', 'babble'];
const say = (p, mood, extra = {}) => utterance(voices, p, mood, { seed: 'creature-7', harmony: HARMONY, beatSec: 0.577, ...extra });
const inScale = (midi) => F_MAJOR.includes(((Math.round(midi) % 12) + 12) % 12);

describe('creature voices', () => {
  it('has a voice for every personality in the game', () => {
    for (const id of Object.keys(game.personalities)) expect(voices.personalities[id], id).toBeDefined();
  });

  it.each(PEOPLE)('%s: every mood is short, in tune and within safe limits', (p) => {
    for (const mood of MOODS) {
      const u = say(p, mood);
      expect(u.syllables.length, `${p}/${mood}`).toBeGreaterThan(0);
      expect(u.length).toBeLessThan(2.6);
      for (const s of u.syllables) {
        expect(inScale(s.midi), `${p}/${mood} start ${s.midi}`).toBe(true);
        if (s.toMidi != null && !(p === 'shy' && s.toMidi === s.midi - 1)) expect(inScale(s.toMidi), `${p}/${mood} slide to ${s.toMidi}`).toBe(true);
        expect(s.midi).toBeGreaterThan(40);
        expect(s.midi).toBeLessThan(100);
        expect(s.vel).toBeGreaterThan(0);
        expect(s.vel).toBeLessThanOrEqual(1);
        expect(VOWELS[s.vowel]).toBeDefined();
        expect(s.dur).toBeGreaterThan(0.02);
      }
    }
  });

  it('the same creature always sounds the same; different creatures differ', () => {
    expect(say('lively', 'show')).toEqual(say('lively', 'show'));
    const sizes = new Set(['a', 'b', 'c', 'd', 'e'].map((seed) => say('lively', 'hello', { seed }).syllables[0].size));
    expect(sizes.size).toBeGreaterThan(2);
  });

  it('repeats vary when the variation number changes', () => {
    const lines = new Set([0, 1, 2, 3, 4, 5].map((variation) => JSON.stringify(say('lively', 'babble', { variation }).syllables.map((s) => s.midi))));
    expect(lines.size).toBeGreaterThan(1);
  });

  it('a creature\'s calling card is four notes, the same in any song, moved into the scale', () => {
    const a = motif('creature-7', F_MAJOR, 67);
    expect(a).toHaveLength(4);
    expect(a).toEqual(motif('creature-7', F_MAJOR, 67));
    expect(a.every(inScale)).toBe(true);
    const dMajor = [2, 4, 6, 7, 9, 11, 1];
    expect(motif('creature-7', dMajor, 67).every((m) => dMajor.includes(m % 12))).toBe(true);
    expect(new Set(a).size).toBeGreaterThan(1);
  });

  it('"oops" is never a sad ending: its last movement goes up', () => {
    for (const p of ['lively', 'curious', 'shy']) {
      const u = say(p, 'oops');
      const ask = u.syllables.find((s) => s.toMidi != null && s.toMidi > s.midi);
      expect(ask, p).toBeDefined();
    }
  });

  it('"cheer" reaches the room note A', () => {
    for (const p of PEOPLE) expect(say(p, 'cheer').syllables.some((s) => (s.toMidi ?? s.midi) % 12 === 9 || s.midi % 12 === 9), p).toBe(true);
  });

  it('each personality has its own joke', () => {
    const shy = say('shy', 'hello').syllables;
    expect(shy[shy.length - 1].cons).toBe('m');
    expect(shy[shy.length - 1].vel).toBeLessThan(shy[0].vel);
    const lively = say('lively', 'hello');
    expect(lively.syllables.length).toBe(3);
    const curious = say('curious', 'hello').syllables;
    expect(curious[curious.length - 1].toMidi).toBeGreaterThan(curious[curious.length - 1].midi);
    const spinny = say('spinny', 'hello').syllables[0];
    expect(spinny.bend).toBe('wobble');
    expect(spinny.panTo).not.toBe(spinny.pan);
    const bouncy = say('bouncy', 'hello').syllables;
    expect(bouncy[bouncy.length - 1].thud).toBe(true);
    expect(bouncy[bouncy.length - 1].midi).toBeLessThan(bouncy[0].midi);
  });

  it('shy is the quietest and unknown personalities fall back', () => {
    expect(say('shy', 'hello').gain).toBeLessThan(say('lively', 'hello').gain);
    expect(say('nobody', 'hello').gain).toBe(say(voices.fallback, 'hello').gain);
  });

  it('"sing" sings exactly the note it is given', () => {
    const u = say('curious', 'sing', { midi: 72, dur: 0.4, syl: 'ba' });
    expect(u.syllables).toHaveLength(1);
    expect(u.syllables[0].midi).toBe(72);
    expect(u.syllables[0].toMidi).toBeUndefined();
    expect(u.syllables[0].cons).toBe('b');
  });
});

describe('one creature, one voice at a time', () => {
  it('a creature is busy until its line ends; other creatures are not', () => {
    const gate = new VoiceGate();
    gate.claim('bubbles', 10, 11.2);
    expect(gate.busy('bubbles', 10.5)).toBe(true);
    expect(gate.busy('bubbles', 11.2)).toBe(false);
    expect(gate.busy('mochi', 10.5)).toBe(false);
    expect(gate.freeAt('bubbles')).toBe(11.2);
  });

  it('a shorter later claim never frees a creature early', () => {
    const gate = new VoiceGate();
    gate.claim('bubbles', 10, 13);
    gate.claim('bubbles', 10.5, 11);
    expect(gate.busy('bubbles', 12)).toBe(true);
  });

  it('counts who is speaking: two during a duet, none after', () => {
    const gate = new VoiceGate();
    gate.claim('me', 5, 7);
    gate.claim('them', 5, 7);
    expect(gate.count(6)).toBe(2);
    expect(gate.count(7.5)).toBe(0);
  });

  it('effects that carry a voice are short enough to finish before the next beat-length line would start', () => {
    const noteEnd = (n) => n.at + (n.dur ?? 0.2);
    const vox = (name, opts) => RECIPES[name]({ vibe: 'cozy', n: 0, opts, rand: () => 0.5, beat: 0.577, tone: (i, o) => 60 + i * 4 + (o - 4) * 12, A: (o) => (o + 1) * 12 + 9, nearChord: Math.round, scaleStep: (m, s) => m + 2 * s, voice: () => ({}), targetSignature: { inst: 'cup' } }).notes.filter((n) => n.inst === 'vox');
    expect(Math.max(...vox('approach', {}).map(noteEnd))).toBeLessThan(0.577);
    // In the miss, the slip and the "again?" are the same creature and must not overlap each other.
    const [slip, ask] = vox('miss', {});
    expect(noteEnd(slip)).toBeLessThanOrEqual(ask.at);
  });
});

describe('sound effects', () => {
  const CHORD = HARMONY.chord;
  const helper = (vibe, n, opts = {}) => ({
    vibe, n, opts, rand: rng(n + 1), beat: 0.5,
    tone: (i, octave) => (octave + 1) * 12 + CHORD.root + CHORD.intervals[Math.min(i, 2)],
    A: (octave) => (octave + 1) * 12 + 9,
    nearChord: (x) => Math.round(x),
    scaleStep: (midi, steps) => midi + steps * 2,
    voice: () => ({ size: 1.2, breath: 0.1 }),
    targetSignature: { inst: 'cup', midi: 93 },
  });
  const VIBES = ['cozy', 'disco', 'ocean', 'starlight'];
  const PLAYER_INPUT = ['click', 'back', 'select', 'hit', 'tapOff', 'eggTap', 'eggCrack', 'walk'];
  const MAX_SECONDS = 4.5;

  it('covers every event the game needs', () => {
    for (const name of ['click', 'hatch', 'hit', 'tapOff', 'miss', 'friend', 'learn', 'spread', 'transform', 'land', 'count', 'perfect', 'knock']) expect(SFX_NAMES).toContain(name);
    for (const target of Object.values(ALIASES)) expect(SFX_NAMES).toContain(target);
  });

  it.each(SFX_NAMES)('%s: valid in every vibe and every variation', (name) => {
    for (const vibe of VIBES) {
      for (let n = 0; n < 6; n++) {
        const r = RECIPES[name](helper(vibe, n, { index: n % 4, count: [1, 3, 12][n % 3], seconds: 2 }));
        expect(r.notes.length).toBeGreaterThan(0);
        expect(['none', 'eighth', 'beat', 'bar']).toContain(r.quantize);
        expect(r.gain).toBeLessThanOrEqual(0);
        for (const note of r.notes) {
          expect(INSTRUMENTS[note.inst], `${name}: ${note.inst}`).toBeTypeOf('function');
          expect(note.at).toBeGreaterThanOrEqual(0);
          expect(note.at).toBeLessThan(MAX_SECONDS);
          expect(note.vel).toBeGreaterThan(0);
          expect(note.vel).toBeLessThanOrEqual(1);
          if (note.midi != null) { expect(note.midi).toBeGreaterThan(20); expect(note.midi).toBeLessThan(110); }
        }
      }
    }
  });

  it('never makes the player wait for the grid on their own input', () => {
    for (const name of PLAYER_INPUT) expect(RECIPES[name](helper('cozy', 0, { index: 0 })).quantize, name).toBe('none');
  });

  it('the four answer taps play root, third, fifth, then always A — on or off the beat', () => {
    const pcs = (name) => [0, 1, 2, 3].map((index) => RECIPES[name](helper('cozy', 0, { index })).notes[0].midi % 12);
    expect(pcs('hit')).toEqual([5, 9, 0, 9]);
    expect(pcs('tapOff')).toEqual(pcs('hit'));
  });

  it('an off-beat tap is softer than an on-beat one, never a different or harsher sound', () => {
    const on = RECIPES.hit(helper('cozy', 0, { index: 1 }));
    const off = RECIPES.tapOff(helper('cozy', 0, { index: 1 }));
    expect(off.gain).toBeLessThan(on.gain);
    expect(off.notes[0].vel).toBeLessThan(on.notes[0].vel);
  });

  it('the count-in is three As and a higher A, in each room\'s own sound', () => {
    const sounds = new Set();
    for (const vibe of VIBES) {
      const ticks = [0, 1, 2, 3].map((index) => RECIPES.count(helper(vibe, 0, { index })).notes[0]);
      expect(ticks[0].inst).toBe(ticks[1].inst);
      expect(ticks[3].vel).toBeGreaterThan(ticks[0].vel);
      sounds.add(ticks[0].inst);
    }
    expect(sounds.size).toBe(4);
  });

  it('a miss gets shorter, not louder, when it keeps happening', () => {
    const first = RECIPES.miss(helper('cozy', 0, {}));
    const third = RECIPES.miss(helper('cozy', 2, { streak: 2 }));
    const end = (r) => Math.max(...r.notes.map((n) => n.at));
    expect(end(third)).toBeLessThan(end(first));
    expect(third.gain).toBeLessThanOrEqual(first.gain);
    expect(first.duck).toBeUndefined();
  });

  it('"N people learned your dance" grows by adding notes and voices, within 5 dB', () => {
    const size = (count) => RECIPES.spread(helper('cozy', 0, { count }));
    expect(size(3).notes.length).toBeGreaterThan(size(1).notes.length);
    expect(size(12).notes.length).toBeGreaterThan(size(3).notes.length);
    expect(size(12).notes.filter((n) => n.inst === 'vox')).toHaveLength(3);
    expect(size(12).gain - size(1).gain).toBeLessThanOrEqual(5);
    expect(size(500).notes.length).toBe(size(12).notes.length);
  });

  it('making a friend is the loudest effect and ducks the music; two different voices sing', () => {
    const r = RECIPES.friend(helper('cozy', 0, {}));
    expect(r.gain).toBe(Math.max(...SFX_NAMES.map((n) => RECIPES[n](helper('cozy', 0, { index: 0, count: 1, seconds: 2 })).gain)));
    expect(r.duck[0]).toBeLessThan(0);
    const held = r.notes.filter((n) => n.inst === 'vox' && n.dur > 0.5);
    expect(held).toHaveLength(2);
    expect(held[0].pan).not.toBe(held[1].pan);
  });

  it('the transformation leaves the last 16th of its bar silent', () => {
    const seconds = 2;
    const r = RECIPES.transform(helper('cozy', 0, { seconds }));
    for (const n of r.notes) expect(n.at + (n.dur ?? 0), n.inst).toBeLessThanOrEqual((seconds / 16) * 15 + 1e-9);
  });

  it('converts decibels', () => {
    expect(db(0)).toBe(1);
    expect(db(-6)).toBeCloseTo(0.501, 3);
  });
});
