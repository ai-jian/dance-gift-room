/**
 * 《赖在太阳里》Sunpatch Shuffle — the `cozy` vibe.
 * Slow swung lo-fi with a toy piano: a nap on an old tape. Original composition.
 * Tempo, key and swing live in src/config/vibes.json.
 */
export default {
  id: 'cozy',
  bars: 16,
  form: 'AAAAAAAABBBBBBBB',
  chords: [
    'Fmaj7', 'Dm7', 'Gm7', 'C9', 'Fmaj7', 'Dm7', 'Bbmaj7', 'C9sus4',
    'Bbmaj7', 'Am7', 'Gm7', 'C9', 'Bbmaj7', 'Am7', 'Dm7 Gm7', 'C9sus4 C7',
  ],
  /** Sounds that belong to this room: used for count-ins, fills and arrivals. */
  signature: { inst: 'cup', midi: 93, opts: {} },
  answerInst: 'bell',
  room: {
    level: 1.13,
    reverb: { seconds: 0.7, damp: 0.75, predelay: 0.006, level: 0.5, seed: 11 },
    lowpass: { hz: 9000, q: 0.5 },
    wobble: { baseSec: 0.008, depthSec: 0.0003, hz: 0.6 },
    ambience: { kind: 'crackle', level: 0.5 },
  },
  tracks: [
    { id: 'kick', type: 'drum', inst: 'kick', gain: 0.8, emit: 'kick', opts: { tone: 110, low: 48, decay: 0.26, click: 0.15 },
      rows: { '*': 'x......x..x.....', turn: 'x......x..x...o.' } },
    { id: 'brush', type: 'drum', inst: 'snare', gain: 0.55, reverb: 0.25, emit: 'snare', opts: { tone: 170, decay: 0.13, bright: 1500 },
      rows: { '*': '....x.......x...', turn: '....x.......x.oo' } },
    { id: 'hat8', type: 'drum', inst: 'hat', gain: 0.5, pan: 0.2, maxLayer: 0, human: 0.3, opts: { tone: 7000, decay: 0.03 }, rows: 'x.x.x.x.x.x.x.x.' },
    { id: 'hat16', type: 'drum', inst: 'hat', gain: 0.5, pan: 0.2, layer: 1, human: 0.3, opts: { tone: 7000, decay: 0.03 }, rows: 'x.o.x.oox.o.x.oo' },
    { id: 'cup', type: 'drum', inst: 'cup', gain: 0.6, pan: -0.3, layer: 1, reverb: 0.3, midi: 93, rows: '...x.........x..' },
    { id: 'bass', type: 'bass', inst: 'bassTuba', gain: 0.7, octave: 2, maxLen: 4, gate: 0.85, rows: { '*': 'r.....5.R.....a.' } },
    { id: 'keys', type: 'comp', inst: 'epiano', gain: 0.75, pan: -0.15, reverb: 0.25, low: 57, maxLen: 5, strum: 0.012, rows: 'x.....x...o.....' },
    { id: 'pad', type: 'comp', inst: 'pad', gain: 0.6, layer: 2, reverb: 0.3, low: 53, top: 3, opts: { bright: 1000, attack: 0.5, release: 0.8 }, rows: 'x...............' },
    { id: 'hook', type: 'line', inst: 'bell', gain: 0.85, pan: 0.15, layer: 2, lead: true, reverb: 0.3, transpose: 12, opts: { decay: 0.6 },
      phrases: [
        { bars: [0], line: '0:A4:3 3:C5:3 6:D5:2 8:C5:6 16:A4:3 19:C5:3 22:D5:2 24:F5:6 32:D5:2 34:D5:2 36:C5:2 38:Bb4:2 40:A4:2 42:G4:6' },
        { bars: [4], skipOddLoops: true, line: '0:A4:3 3:C5:3 6:D5:2 8:C5:6 16:A4:3 19:C5:3 22:D5:2 24:F5:6 32:D5:2 34:D5:2 36:C5:2 38:Bb4:2 40:A4:2 42:G4:6' },
      ] },
    { id: 'choir', type: 'line', inst: 'vox', gain: 0.8, layer: 0, choir: true, reverb: 0.3,
      phrases: [{ bars: [3, 7, 11, 15], syl: 'ba da ba da baa ya', line: '0:G4:2 2:Bb4:2 4:C5:2 6:D5:2 8:C5:4 12:A4:4' }] },
  ],
};
