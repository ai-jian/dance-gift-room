/**
 * 《慢慢飘起来》Up We Float — the `starlight` vibe.
 * Half-time dream pop, a lullaby in orbit: glass arpeggios over a very slow drum.
 * Nothing in this song lands: every tail is long. Original composition.
 * Tempo, key and swing live in src/config/vibes.json.
 */
const HOOK = '0:F#5:6 6:E5:2 8:A5:8 16:F#5:6 22:E5:2 24:D5:8 32:F#5:6 38:E5:2 40:B5:8';

export default {
  id: 'starlight',
  bars: 16,
  form: 'AAAAAAAABBBBBBBB',
  chords: [
    'Dmaj9', 'Dmaj9', 'Bm11', 'Bm11', 'Gmaj9', 'Gmaj9', 'Asus4', 'Asus4 A',
    'Gmaj9', 'A6', 'F#m7', 'Bm7', 'Gmaj9', 'A6', 'Em9', 'A7sus4',
  ],
  signature: { inst: 'tom', midi: 45, opts: { rise: 3, decay: 0.45 } },
  answerInst: 'whistle',
  /** After landing here the first bar has no kick: float a bar, then the beat drops. */
  floatIn: true,
  room: {
    level: 0.88,
    reverb: { seconds: 5, damp: 0.3, predelay: 0.04, level: 0.7, seed: 53 },
    delay: { beats: 0.75, feedback: 0.5, toneHz: 4500, level: 0.5, toReverb: 0.5 },
    ambience: { kind: 'air', level: 0.4 },
  },
  tracks: [
    { id: 'kick', type: 'drum', inst: 'kick', gain: 0.8, emit: 'kick', reverb: 0.15, opts: { tone: 120, low: 40, decay: 0.42, click: 0.1 }, rows: 'x.........x.....' },
    { id: 'snare', type: 'drum', inst: 'snare', gain: 0.6, layer: 1, reverb: 0.6, emit: 'snare', opts: { tone: 180, decay: 0.24, bright: 1400 }, rows: '........x.......' },
    { id: 'tick', type: 'drum', inst: 'hat', gain: 0.35, pan: 0.3, delay: 0.3, opts: { tone: 9000, decay: 0.015 }, rows: 'x...x...x...x...' },
    { id: 'uptom', type: 'drum', inst: 'tom', gain: 0.7, pan: -0.3, layer: 2, reverb: 0.6, midi: 45, opts: { rise: 3, decay: 0.45 }, rows: { '*': '', turn: '..............x.' } },
    { id: 'bass', type: 'bass', inst: 'bassSub', gain: 0.7, octave: 2, gate: 0.95, rows: 'r.........5.....' },
    { id: 'arp8', type: 'arp', inst: 'bell', gain: 0.5, pan: 0.25, maxLayer: 0, reverb: 0.5, delay: 0.45, octave: 4, opts: { decay: 0.4 }, human: 0.25,
      degrees: ['1', '5', '9', '3^', '5', '9', '3^', '7^'], liftEvery: 4, rows: 'x.x.x.x.x.x.x.x.' },
    { id: 'arp16', type: 'arp', inst: 'bell', gain: 0.45, pan: 0.25, layer: 1, reverb: 0.5, delay: 0.45, octave: 4, opts: { decay: 0.4 }, human: 0.3,
      degrees: ['1', '5', '9', '3^', '5', '9', '3^', '7^'], liftEvery: 4, rows: 'xxxxxxxxxxxxxxxx' },
    { id: 'pad', type: 'comp', inst: 'pad', gain: 0.9, reverb: 0.6, low: 57, top: 4, opts: { bright: 1700, attack: 1.2, release: 2 }, rows: 'x...............' },
    { id: 'hook', type: 'line', inst: 'whistle', gain: 0.9, pan: -0.1, layer: 2, lead: true, reverb: 0.7, delay: 0.4,
      phrases: [{ bars: [0], line: HOOK }, { bars: [4], skipOddLoops: true, line: HOOK }] },
    { id: 'choir', type: 'line', inst: 'vox', gain: 0.85, choir: true, reverb: 0.7, delay: 0.3,
      phrases: [{ bars: [3, 7, 11, 15], syl: 'aa aa aa aah', line: '0:D5:4 4:E5:4 8:F#5:4 12:A5:4' }] },
  ],
};
