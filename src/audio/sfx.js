/**
 * Sound effects, written as recipes: short lists of notes for the band in
 * instruments.js. Every pitched note is taken from the chord sounding at that
 * moment or is the room note A, so effects are always in tune with the song.
 *
 * A recipe is a function of a helper `h` and returns
 * `{ notes, gain, reverb, quantize, duck }`:
 *  - `notes`: `{ at, inst, midi?, vel, ...instrument options }`, `at` in seconds;
 *  - `gain` in dB relative to the effects bus; `reverb` send 0–1;
 *  - `quantize`: 'none' | 'eighth' | 'beat' | 'bar' (when the effect may wait for the grid);
 *  - `duck`: `[dB, seconds]` to lower the music under it.
 *
 * Pure data and functions, no audio: unit-tested in tests/unit/audio-sfx.test.js.
 * Implements design/audio/audio-direction.md, "Sound effects" (full spec: design/audio/working/sfx-spec.md).
 */

/** Per-vibe timbres for the sounds that change with the room. */
const VIBE = {
  cozy: { tap: 'marimba', sparkle: 'cup', stair: 'marimba' },
  disco: { tap: 'pluck', sparkle: 'bell', stair: 'pluck' },
  ocean: { tap: 'steelpan', sparkle: 'bubble', stair: 'steelpan' },
  starlight: { tap: 'bell', sparkle: 'twinkle', stair: 'bell' },
};
const timbre = (h) => VIBE[h.vibe] ?? VIBE.cozy;

/** The four answer notes: root, third, fifth of the chord, then always A. */
function tapNote(h, index) {
  return index >= 3 ? h.A(5) : h.tone(index, 5);
}

/** The room's signature percussion, landing on A where it has a pitch. */
function signature(h, at, vel) {
  if (h.vibe === 'disco') return { at, inst: 'pew', vel, from: 1760, to: 880, decay: 0.22 };
  if (h.vibe === 'ocean') return { at, inst: 'bubble', midi: 69, vel, rise: 2 };
  if (h.vibe === 'starlight') return { at, inst: 'tom', midi: 45, vel, rise: 2, decay: 0.35 };
  return { at, inst: 'cup', midi: 93, vel };
}

export const RECIPES = {
  /** UI click: a fingertip on a small wooden block. */
  click: (h) => ({ gain: -10, reverb: 0.05, quantize: 'none', notes: [{ at: 0, inst: 'rim', tone: 880 * [1, 1.0035, 0.9965][h.n % 3], vel: 0.35, decay: 0.03 }] }),

  /** UI back / close: the same block sitting down. */
  back: (h) => ({ gain: -11, reverb: 0.05, quantize: 'none', notes: [{ at: 0, inst: 'rim', tone: 880, vel: 0.3, decay: 0.03 }, { at: 0.05 + (h.n % 2) * 0.02, inst: 'rim', tone: 440, vel: 0.25, decay: 0.04 }] }),

  /** Choosing a card: putting one more note into the band. */
  select: (h) => ({ gain: -7, reverb: 0.15, quantize: 'none', notes: [
    { at: 0, inst: timbre(h).stair, midi: [h.A(5), h.tone(1, 5), h.tone(2, 5)][h.n % 3], vel: 0.5, decay: 0.18 },
    { at: 0.03, inst: 'cup', midi: 93, vel: 0.2 },
  ] }),

  /** One count-in tick. `index` 0–2 are A5, 3 is the higher "go" note in the room's signature sound. */
  count: (h) => {
    const i = h.opts.index ?? 0;
    const vel = [0.4, 0.45, 0.5, 0.6][Math.min(i, 3)];
    const by = {
      cozy: i < 3 ? [{ at: 0, inst: 'cup', midi: 81, vel, decay: 0.2 }] : [{ at: 0, inst: 'cup', midi: 93, vel, decay: 0.35 }],
      disco: i < 3 ? [{ at: 0, inst: 'pluck', midi: 81, vel, decay: 0.12 }, { at: 0, inst: 'hat', vel: 0.2 }] : [{ at: 0, inst: 'pew', vel, from: 1760, to: 880, decay: 0.22 }],
      ocean: i < 3 ? [{ at: 0, inst: 'bubble', midi: 69, vel, rise: 2, decay: 0.12 }] : [{ at: 0, inst: 'sonar', midi: 93, vel, decay: 0.5 }],
      starlight: i < 3 ? [{ at: 0, inst: 'tom', midi: 57, vel, rise: 1.12, decay: 0.2 }] : [{ at: 0, inst: 'twinkle', midi: 93, vel, decay: 0.6 }],
    };
    return { gain: -4, reverb: 0.15, quantize: 'beat', notes: by[h.vibe] ?? by.cozy };
  },

  /** A response tap that landed on the beat: the chord note, bright, with an octave sparkle. */
  hit: (h) => {
    const midi = tapNote(h, h.opts.index ?? 0);
    return { gain: -3, reverb: 0.2, quantize: 'none', notes: [
      { at: 0, inst: timbre(h).tap, midi, vel: 0.65, decay: 0.25 },
      { at: 0.005 + h.rand() * 0.01, inst: timbre(h).sparkle, midi: midi + (h.n % 2 ? 24 : 12), vel: 0.28, rise: 1.01 },
    ] };
  },

  /** A tap off the beat: the same right note, played with a glove on. No punishment, only less shine. */
  tapOff: (h) => ({ gain: -7, reverb: 0.08, quantize: 'none', notes: [
    { at: 0, inst: 'marimba', midi: tapNote(h, h.opts.index ?? 0) - 12, vel: 0.35, decay: 0.09 },
    ...(h.n % 2 ? [{ at: 0, inst: 'rim', tone: 500, vel: 0.12 }] : []),
  ] }),

  /** All four taps on the beat: the chord you just played spins round and lands on A. */
  perfect: (h) => {
    const b = h.beat;
    const order = [[0, 1, 2], [2, 1, 0], [0, 2, 1]][h.n % 3];
    return { gain: -3, reverb: 0.3, quantize: 'eighth', duck: [-2, 0.6], notes: [
      ...order.map((d, i) => ({ at: i * b * 0.25, inst: 'arp', midi: h.tone(d, 6), vel: 0.45 + i * 0.05, decay: 0.09 })),
      { at: b * 0.75, inst: 'bell', midi: 93, vel: 0.6, decay: 0.5 },
      signature(h, b * 0.75, 0.4),
    ] };
  },

  /** The answer did not land: the creature slips ("ai—yo?"), sits, and asks "again?". In key, ends rising. */
  miss: (h) => {
    const v = h.voice();
    const short = (h.opts.streak ?? 0) >= 2;
    const ask = [
      { at: short ? 0 : 0.42, inst: 'vox', midi: h.tone(1, 4), toMidi: h.A(4), vel: 0.45, dur: 0.22, vowel: 'u', toVowel: 'a', bend: 'bounce', ...v },
      { at: (short ? 0 : 0.42) + 0.2, inst: 'bubble', midi: 69, vel: 0.2, rise: 2 },
    ];
    if (short) return { gain: -5, reverb: 0.12, quantize: 'none', notes: [{ at: 0, inst: 'rim', tone: 220, vel: 0.25 }, ...ask, { at: 0.12, inst: 'rim', tone: 220, vel: 0.2 }] };
    const slip = h.n % 2
      ? { at: 0, inst: 'theremin', midi: h.tone(0, 4), glideFrom: h.tone(2, 4), glide: 0.25, vel: 0.5, dur: 0.24 }
      : { at: 0, inst: 'vox', midi: h.tone(2, 4), toMidi: h.tone(0, 4), vel: 0.5, dur: 0.28, vowel: 'o', toVowel: 'u', bend: 'wobble', cons: 'h', ...v };
    return { gain: -5, reverb: 0.12, quantize: 'none', notes: [slip, { at: 0.3, inst: 'rim', tone: 220, vel: 0.25, decay: 0.04 }, ...ask] };
  },

  /** Became friends: a question, an answer, then the two voices sing together for the first time. */
  friend: (h) => {
    const b = h.beat;
    const me = h.voice('me');
    const them = h.voice('them');
    const swap = h.n % 2 === 1;
    const [first, second] = swap ? [them, me] : [me, them];
    const near = h.nearChord(h.A(4) + 3.5);
    return { gain: 0, reverb: 0.4, quantize: 'beat', duck: [-6, b * 2.5 + 0.6], notes: [
      { at: 0, inst: 'vox', midi: h.tone(1, 4), toMidi: h.A(4), vel: 0.6, dur: b * 0.45, vowel: 'a', cons: 'h', ...first },
      { at: b * 0.5, inst: 'vox', midi: h.tone(2, 4), toMidi: h.tone(1, 4), vel: 0.6, dur: b * 0.45, vowel: 'o', cons: 'b', ...second },
      { at: b, inst: 'vox', midi: h.A(4), vel: 0.7, dur: b * 1.5, vowel: 'a', toVowel: 'i', vibrato: 0.8, pan: -0.3, ...me },
      { at: b, inst: 'vox', midi: near, vel: 0.7, dur: b * 1.5, vowel: 'o', toVowel: 'i', vibrato: 0.8, pan: 0.3, ...them },
      ...[h.tone(0, 5), h.tone(1, 5), h.tone(2, 5), h.A(5)].map((midi, i) => ({ at: b + i * 0.02, inst: 'bell', midi, vel: 0.4, decay: 1.2 })),
      { at: b, inst: 'bassSub', midi: h.tone(0, 2), vel: 0.5, dur: b },
      { at: b, inst: 'clap', vel: 0.35 },
      { at: b * 1.5, inst: 'twinkle', midi: 93, vel: 0.4, decay: 0.8 },
      { at: b * 2, inst: 'twinkle', midi: 105, vel: 0.3, decay: 0.8 },
    ] };
  },

  /** Learned a new move: three little stairs up to the room note, and a nod. */
  learn: (h) => {
    const b = h.beat;
    const inst = timbre(h).stair;
    return { gain: -4, reverb: 0.2, quantize: 'eighth', duck: [-2, 0.5], notes: [
      { at: 0, inst, midi: h.tone(0, 5), vel: 0.45, decay: 0.14 },
      { at: b * 0.25, inst, midi: h.tone(1, 5) + (h.n % 3 === 2 ? 12 : 0), vel: 0.5, decay: 0.14 },
      { at: b * 0.5, inst, midi: h.tone(2, 5), vel: 0.55, decay: 0.14 },
      { at: b * 0.75, inst, midi: h.A(5), vel: 0.6, decay: 0.28 },
      { at: b * 0.75, inst: 'vox', midi: h.A(4), vel: 0.45, dur: 0.18, vowel: ['o', 'e', 'a'][h.n % 3], cons: 'm', bend: 'bounce', ...h.voice() },
      { at: b, inst: 'cup', midi: 93, vel: 0.25 },
    ] };
  },

  /** "N people learned your dance": grows with N by adding notes and voices, not loudness. */
  spread: (h) => {
    const b = h.beat;
    const n = Math.max(1, Math.floor(h.opts.count ?? 1));
    const ladder = [h.tone(0, 5), h.tone(1, 5), h.tone(2, 5), h.A(5), h.tone(0, 6), h.tone(1, 6), h.tone(2, 6), h.A(6)];
    if (n === 1) return { gain: -8, reverb: 0.25, quantize: 'eighth', notes: [{ at: 0, inst: 'pluck', midi: h.A(5), vel: 0.45, decay: 0.15 }, { at: b * 0.5, inst: 'pluck', midi: h.A(6), vel: 0.25, decay: 0.15 }] };
    if (n < 10) {
      const k = Math.min(n, 8);
      const notes = Array.from({ length: k }, (_, i) => ({ at: i * b * 0.25, inst: 'pluck', midi: ladder[i], vel: 0.4 + i * 0.03, decay: 0.2 }));
      notes[k - 1].midi = h.A(k > 4 ? 6 : 5);
      notes.push({ at: (k - 1) * b * 0.25, inst: 'clap', vel: 0.3 });
      return { gain: -6, reverb: 0.25, quantize: 'eighth', notes };
    }
    const vowel = ['a', 'e', 'o'][h.n % 3];
    return { gain: -3, reverb: 0.35, quantize: 'eighth', duck: [-3, 1], notes: [
      ...ladder.map((midi, i) => ({ at: i * b * 0.125, inst: 'arp', midi, vel: 0.5, decay: 0.12 })),
      ...[0, 0.5].map((at) => ({ at: at * b, inst: 'shaker', vel: 0.25 })),
      { at: b, inst: 'tamb', vel: 0.4 },
      { at: b, inst: 'vox', midi: h.A(4), vel: 0.4, dur: b * 0.75, vowel, size: 1.15, pan: -0.4 },
      { at: b + 0.012, inst: 'vox', midi: h.tone(1, 4), vel: 0.4, dur: b * 0.75, vowel, size: 1.3, pan: 0 },
      { at: b + 0.007, inst: 'vox', midi: h.tone(2, 4), vel: 0.4, dur: b * 0.75, vowel, size: 1.22, pan: 0.4 },
      { at: b, inst: 'bell', midi: 93, vel: 0.45, decay: 0.8 },
    ] };
  },

  /** Tapping the egg: someone inside goes "mm?", a step higher each tap, climbing towards A. */
  eggTap: (h) => ({ gain: -5, reverb: 0.1, quantize: 'none', notes: [
    { at: 0, inst: 'rim', tone: 220, vel: 0.45, decay: 0.05 },
    { at: 0.04, inst: 'vox', midi: h.scaleStep(h.A(3), -(Math.max(0, 4 - (h.opts.index ?? h.n)))), vel: 0.3, dur: 0.2, vowel: 'u', cons: 'm', bend: h.n % 3 === 2 ? 'bounce' : 'wobble', breath: 0.02, size: 0.95, lp: 1400, ...h.voice() },
  ] }),

  /** The shell cracks: crisp but tiny. */
  eggCrack: (h) => {
    const k = 0.8 + h.rand() * 0.4;
    const [a, b] = h.n % 2 ? [880, 1760] : [1760, 880];
    return { gain: -5, reverb: 0.1, quantize: 'none', notes: [
      { at: 0, inst: 'snap', vel: 0.5 }, { at: 0.02 * k, inst: 'rim', tone: a, vel: 0.35, decay: 0.02 },
      { at: 0.04 * k, inst: 'hat', vel: 0.25 }, { at: 0.09 * k, inst: 'rim', tone: b, vel: 0.2, decay: 0.02 },
    ] };
  },

  /** Pop! Out it comes — and its very first sound is already in tune. (The creature's own first cry is `voice.say(p, 'hatch')`.) */
  hatch: (h) => ({ gain: -5, reverb: 0.3, quantize: 'none', duck: [-4, 0.8], notes: [
    { at: 0, inst: 'whoosh', from: 300, to: 3000, dur: 0.15, vel: 0.4 },
    { at: 0.15, inst: 'bubble', midi: 69, vel: 0.6, rise: 2, decay: 0.08 },
    { at: 0.2, inst: 'bell', midi: h.A(5), vel: 0.4, decay: 0.7 },
    { at: 0.4, inst: 'twinkle', midi: h.n % 2 ? 105 : 93, vel: 0.35, decay: 0.7 },
  ] }),

  /** A soft hop: a sock on a wooden floor. */
  walk: (h) => ({ gain: -12, reverb: 0.08, quantize: 'none', notes: [
    { at: 0, inst: 'rim', tone: [110, 116, 104, 110][h.n % 4], vel: h.n % 2 ? 0.18 : 0.22, decay: 0.04 },
    ...(h.n % 2 ? [] : [{ at: 0, inst: 'conga', midi: 45, vel: 0.12, decay: 0.06 }]),
  ] }),

  /** A resident looks up: "hm? oh, it's you". */
  approach: (h) => ({ gain: -6, reverb: 0.15, quantize: 'eighth', notes: [
    { at: 0, inst: 'vox', midi: h.tone(1, 4), toMidi: h.n % 2 ? h.A(4) : h.tone(2, 4), vel: 0.45, dur: 0.25, vowel: ['o', 'e', 'u'][h.n % 3], cons: 'h', ...h.voice() },
    { at: h.beat * 0.25, inst: 'twinkle', midi: 93, vel: 0.2, decay: 0.4 },
  ] }),

  /** The very first click: knocking on the party's door; someone inside goes "oh?", and it swings open. */
  knock: (h) => {
    const t = h.n % 2 ? [0.05, 0.33, 0.5] : [0.05, 0.22, 0.5];
    const DOOR = 1500;
    return { gain: -10, reverb: 0.25, quantize: 'none', notes: [
      // Everything before the door opens is heard through it.
      ...t.map((at, i) => ({ at, inst: 'tom', midi: 57, vel: [0.6, 0.55, 0.7][i], decay: 0.07, lp: DOOR })),
      ...t.map((at, i) => ({ at, inst: 'rim', tone: 330, vel: [0.3, 0.27, 0.35][i], decay: 0.03, lp: DOOR })),
      { at: 0.75, inst: 'vox', midi: h.tone(2, 4), toMidi: h.A(4), vel: 0.4, dur: 0.2, vowel: h.n % 2 ? 'e' : 'o', cons: 'h', breath: 0.02, size: 1.0, lp: DOOR },
      { at: 0.95, inst: 'whoosh', from: 400, to: 2500, dur: 0.45, vel: 0.4 },
      { at: 1.4, inst: 'bell', midi: h.A(5), vel: 0.4, decay: 0.8 },
    ] };
  },

  /** Opening the song picker: a little drawer full of songs. */
  jukebox: (h) => ({ gain: -6, reverb: 0.2, quantize: 'none', notes: [
    { at: 0, inst: 'whoosh', from: 600, to: 1800, dur: 0.18, vel: 0.25 },
    h.n % 3 === 2 ? { at: 0.1, inst: 'cowbell', vel: 0.2 } : { at: 0.1, inst: 'rim', tone: 440, vel: 0.35, decay: 0.04 },
    { at: 0.16, inst: 'epiano', midi: h.tone(0, 4), vel: 0.4, dur: 0.4 },
    { at: 0.16 + (h.n % 2) * 0.04, inst: 'epiano', midi: h.tone(2, 4), vel: 0.4, dur: 0.4 },
    { at: 0.3, inst: 'epiano', midi: h.A(h.n % 2 ? 6 : 5), vel: 0.35, dur: 0.5 },
  ] }),

  /** Saving a clip: click — and off it flies in an envelope. */
  share: (h) => ({ gain: -5, reverb: 0.25, quantize: 'none', duck: [-2, 0.5], notes: [
    { at: 0, inst: 'snap', vel: 0.5 }, { at: 0.03, inst: 'rim', tone: 1760, vel: 0.3, decay: 0.02 },
    { at: 0.1, inst: 'whoosh', from: 800, to: 4000 + (h.n % 3) * 1000, dur: 0.3, vel: 0.35 },
    { at: 0.38, inst: 'bell', midi: 93, vel: 0.45, decay: 0.7 },
    ...(h.n % 3 === 2 ? [] : [{ at: 0.42, inst: 'vox', midi: h.A(4), toMidi: h.A(5), vel: 0.35, dur: 0.2, vowel: h.n % 3 ? 'a' : 'i', ...h.voice() }]),
  ] }),

  /**
   * The room changing: the whole room breathes in, pulled up by the note A.
   * `h.opts.seconds` is the length of the transition bar. Scheduled by the engine.
   */
  transform: (h) => {
    const T = h.opts.seconds ?? h.beat * 4;
    const q = T / 16;
    const notes = [
      { at: 0, inst: 'whoosh', from: 200, to: 5000 + (h.n % 3) * 1000, dur: q * 15, vel: 0.5, fadeOut: 0.02, q: 1 },
      { at: 0, inst: 'theremin', midi: h.A(5), glideFrom: h.A(3), glide: q * 14, vel: 0.5, dur: q * 14.5 },
      ...[57, 69].map((midi) => ({ at: 0, inst: 'strings', midi, vel: 0.5, dur: q * 14.5, attack: q * 10, release: 0.05, bright: 2500 })),
    ];
    // The fill is played on the signature sound of the room we are heading for.
    [0, 4, 8, 10, 12, 13, 14].forEach((s, i) => notes.push({ ...h.targetSignature, at: q * s, vel: 0.3 + i * 0.05 }));
    [8, 10, 12, 13, 14].forEach((s, i) => notes.push({ at: q * s, inst: 'tom', midi: 45, vel: 0.25 + i * 0.07, decay: 0.15 }));
    return { gain: -5, reverb: 0.35, quantize: 'none', notes };
  },

  /** Landing in the new room: weighty but round, never a bang. Then the room's own arrival sound. */
  land: (h) => {
    const b = h.beat;
    const arrive = {
      cozy: [{ at: b * 0.5, inst: 'cup', midi: 93, vel: 0.5, decay: 0.3 }, { at: b * 0.75, inst: 'cup', midi: h.n % 2 ? h.tone(1, 5) : 81, vel: 0.4, decay: 0.4 }],
      disco: [{ at: b * 0.5, inst: 'pew', from: 1760, to: 440, vel: 0.55, decay: 0.3 }, ...(h.n % 2 ? [{ at: b * 0.75, inst: 'pew', from: 880, to: 220, vel: 0.45, decay: 0.3 }] : []), { at: b, inst: 'clap', vel: 0.4 }],
      ocean: [...[h.tone(0, 5), h.tone(1, 5), h.A(5)].map((midi, i) => ({ at: b * (0.5 + i * 0.125), inst: 'bubble', midi: midi - 12, vel: 0.4, rise: 2 })), { at: b, inst: 'sonar', midi: 81, vel: 0.35, decay: 0.8 },
        { at: 0, inst: 'whoosh', from: 6000, to: 400, dur: 0.6, vel: 0.5, swell: 0.05, fadeOut: 0.3 }],
      starlight: [{ at: b * 0.5, inst: 'tom', midi: 45, rise: 2, vel: 0.5, decay: 0.4 }, { at: b, inst: 'twinkle', midi: h.n % 2 ? 105 : 93, vel: 0.45, decay: 0.9 }],
    };
    return { gain: -3, reverb: 0.35, quantize: 'none', notes: [
      { at: 0, inst: 'bassSub', midi: h.tone(0, 2), vel: 0.6, dur: b },
      h.n % 2 ? { at: 0, inst: 'tamb', vel: 0.35 } : { at: 0, inst: 'crash', vel: 0.3, decay: 1.2 },
      { at: 0, inst: 'bell', midi: h.A(5), vel: 0.5, decay: 1 },
      ...[h.tone(0, 4), h.tone(2, 4), h.A(4)].map((midi) => ({ at: 0, inst: 'pad', midi, vel: 0.5, dur: b * 2, attack: 0.05, bright: 2400 })),
      ...(arrive[h.vibe] ?? arrive.cozy),
    ] };
  },
};

/** Names of every sound effect. */
export const SFX_NAMES = Object.keys(RECIPES);

/** Old names from src/engine/audio.js, so existing calls keep working. */
export const ALIASES = { pop: 'click', chime: 'jukebox', gift: 'learn', heart: 'friend', crack: 'eggCrack', page: 'back', tick: 'hit' };

/** dB → linear gain. */
export const db = (x) => Math.pow(10, x / 20);
