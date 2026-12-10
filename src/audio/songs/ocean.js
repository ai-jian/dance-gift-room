/**
 * 《泡泡洋流》Bubble Current — the `ocean` vibe.
 * Underwater calypso meets dub: a low tresillo, off-beat chords, lots of space and echo.
 * Original composition. Tempo, key and swing live in src/config/vibes.json.
 */
const HOOK = '0:D5:3 3:F5:3 6:E5:2 8:D5:3 11:C5:5 16:E5:3 19:G5:3 22:E5:2 24:D5:3 27:C5:5 32:E5:3 35:C5:3 38:A4:2 40:C5:3 43:E5:5';

export default {
  id: 'ocean',
  bars: 8,
  chords: ['Bbmaj9', 'C/Bb', 'Am7', 'Dm9', 'Bbmaj9', 'C/Bb', 'Fmaj7/A', 'C6'],
  signature: { inst: 'bubble', midi: 81, opts: {} },
  answerInst: 'marimba',
  room: {
    reverb: { seconds: 2.8, damp: 0.85, predelay: 0.03, level: 0.6, seed: 37 },
    delay: { beats: 0.75, feedback: 0.45, toneHz: 1800, level: 0.55, toReverb: 0.3 },
    lowpass: { hz: 3200, q: 0.8, lfoHz: 0.1, lfoDepth: 800 },
    wobble: { baseSec: 0.008, depthSec: 0.0005, hz: 0.23 },
    ambience: { kind: 'water', level: 0.6 },
  },
  tracks: [
    { id: 'kick', type: 'drum', inst: 'kick', gain: 0.8, emit: 'kick', opts: { tone: 90, low: 45, decay: 0.3, click: 0.05 }, rows: 'x..x..x.x..x..x.' },
    { id: 'splash', type: 'drum', inst: 'clap', gain: 0.5, layer: 2, reverb: 0.5, emit: 'snare', opts: { tone: 900, decay: 0.2 }, rows: '....x.......x...' },
    { id: 'shaker8', type: 'drum', inst: 'shaker', gain: 0.55, pan: 0.3, maxLayer: 1, human: 0.3, rows: 'x.x.x.x.x.x.x.x.' },
    { id: 'shaker16', type: 'drum', inst: 'shaker', gain: 0.55, pan: 0.3, layer: 2, human: 0.3, rows: 'x.oxx.oxx.oxx.ox' },
    // Bubbles stay dry and bright: they skip the underwater filter by using a high, short blip.
    { id: 'bubble', type: 'drum', inst: 'bubble', gain: 0.7, pan: -0.35, layer: 1, pitch: 'chord', low: 72, delay: 0.3, rows: { '*': '..x.......x..x..', turn: '..x...x...x..xox' } },
    { id: 'bass', type: 'bass', inst: 'bassSub', gain: 0.62, octave: 2, maxLen: 3, gate: 0.9, rows: 'r..r..5.......a.' },
    { id: 'skank', type: 'comp', inst: 'steelpan', gain: 0.6, pan: 0.2, layer: 1, delay: 0.7, reverb: 0.3, low: 65, top: 3, opts: { decay: 0.2 }, rows: '..x...x...x...x.' },
    { id: 'pad', type: 'comp', inst: 'pad', gain: 0.8, reverb: 0.5, low: 55, top: 3, opts: { bright: 1100, attack: 0.6, release: 1.2 }, rows: 'x...............' },
    { id: 'hook', type: 'line', inst: 'marimba', gain: 1.1, pan: -0.1, layer: 2, lead: true, reverb: 0.4, delay: 0.35, transpose: 12, opts: { decay: 0.4 },
      phrases: [{ bars: [0], line: HOOK }, { bars: [4], skipOddLoops: true, line: HOOK }] },
    { id: 'choir', type: 'line', inst: 'vox', gain: 0.8, choir: true, reverb: 0.5, delay: 0.3, opts: { slide: true },
      phrases: [{ bars: [3, 7], syl: 'wu lu wu lu woo', line: '0:F5:3 3:E5:3 6:D5:2 8:C5:3 11:A4:5' }] },
  ],
};
