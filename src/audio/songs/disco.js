/**
 * 《镜球转呀转》Mirrorball Go-Round — the `disco` vibe.
 * Four-on-the-floor string disco-funk with octave bass. Original composition.
 * Tempo, key and swing live in src/config/vibes.json.
 */
const HOOK = '0:A4:2 2:D5:2 4:F5:3 7:E5:3 10:D5:6 16:E5:2 18:D5:2 20:B4:3 23:D5:3 26:E5:6 32:A4:2 34:D5:2 36:F5:3 39:G5:3 42:A5:6';

export default {
  id: 'disco',
  bars: 16,
  form: 'AAAAAAAABBBBBBBB',
  chords: [
    'Dm9', 'G13', 'Dm9', 'G13', 'Dm9', 'G13', 'Bbmaj7', 'A7sus4',
    'Bbmaj7', 'C6', 'Am7', 'Dm9', 'Bbmaj7', 'C6', 'Gm7', 'A7sus4 A7',
  ],
  signature: { inst: 'pew', midi: 81, opts: { from: 880, to: 147 } },
  answerInst: 'lead',
  /** Everything but the drums dips on each kick and swells back. */
  pump: { depth: 0.42, release: 0.18 },
  room: {
    level: 1.27,
    reverb: { seconds: 1.4, damp: 0.25, predelay: 0.02, level: 0.45, seed: 23 },
    delay: { beats: 0.5, feedback: 0.25, toneHz: 3500, level: 0.5 },
    ambience: { kind: 'hum', level: 0.25 },
  },
  tracks: [
    { id: 'kick', type: 'drum', inst: 'kick', gain: 1, emit: 'kick', opts: { tone: 150, low: 50, decay: 0.22, click: 0.4 }, rows: 'x...x...x...x...' },
    { id: 'clap', type: 'drum', inst: 'clap', gain: 0.6, reverb: 0.3, emit: 'snare', rows: { '*': '....x.......x...', 7: '....x.......x.xx', 15: '....x.......x.xx' } },
    { id: 'ohat', type: 'drum', inst: 'hat', gain: 0.5, pan: -0.2, opts: { open: true, decay: 0.16 }, rows: '..x...x...x...x.' },
    { id: 'chat', type: 'drum', inst: 'hat', gain: 0.4, pan: 0.25, layer: 1, human: 0.3, rows: 'xo.xxo.xxo.xxo.x' },
    { id: 'piu', type: 'drum', inst: 'pew', gain: 0.7, pan: 0.3, layer: 2, reverb: 0.4, opts: { from: 880, to: 147 },
      rows: { '*': '', 1: '.......x........', 3: '.......x........', 5: '.......x........', 9: '.......x........', 11: '.......x........', 13: '.......x........', 7: '........x.x.x.xx', 15: '........x.x.x.xx' } },
    { id: 'bass', type: 'bass', inst: 'bassSaw', gain: 0.75, pump: true, octave: 2, maxLen: 2, gate: 0.8, shortHigh: true, rows: 'r.R.r.R7r.R.r.Ra' },
    { id: 'chick', type: 'comp', inst: 'chick', gain: 0.7, pan: 0.35, pump: true, low: 65, top: 2, rows: '..x.o..x..x.o..x' },
    { id: 'stab', type: 'comp', inst: 'strings', gain: 0.8, pan: -0.2, layer: 1, pump: true, reverb: 0.4, low: 62, maxLen: 3, gate: 0.8,
      rows: { '*': 'X.........x.....', B: 'X..x..x.........' } },
    { id: 'hook', type: 'line', inst: 'lead', gain: 0.8, layer: 2, lead: true, pump: true, reverb: 0.25, delay: 0.3,
      phrases: [{ bars: [0], line: HOOK }, { bars: [4], skipOddLoops: true, line: HOOK }] },
    { id: 'choir', type: 'line', inst: 'vox', gain: 0.8, choir: true, reverb: 0.35,
      phrases: [{ bars: [3, 7, 11, 15], syl: 'du du du du du waa', line: '2:A5:2 4:G5:2 6:E5:2 8:D5:2 10:B4:2 12:A4:4' }] },
  ],
};
