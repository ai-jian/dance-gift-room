// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * A small generated groove (kick, clap, hats, bass, plucked chords) at a known
 * BPM, so beat timing is exact without a music file. Am - F - C - G.
 */

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
const BASS = [45, 41, 36, 43];
const BASS_STEPS = [0, 3, 6, 8, 10, 14];

export class BeatMusic {
  /** @param {{bpm: number, volume: number}} cfg */
  constructor(cfg) {
    this.bpm = cfg.bpm;
    this.volume = cfg.volume;
    this.ctx = null;
    this.muted = false;
  }

  /** Starts (must be called from a user gesture). */
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(ctx.destination);
    const len = ctx.sampleRate;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < len; i++) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; d[i] = (seed / 0x7fffffff) * 2 - 1; }
    this.startTime = ctx.currentTime + 0.1;
    this.nextStep = 0;
    this.timer = setInterval(() => this.schedule(), 25);
  }

  /** @param {boolean} m */
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.02);
  }

  /** Beats elapsed since the music started, or null before it starts. */
  get beats() {
    if (!this.ctx) return null;
    return Math.max(0, (this.ctx.currentTime - this.startTime) * this.bpm / 60);
  }

  schedule() {
    const stepDur = 60 / this.bpm / 4;
    while (this.startTime + this.nextStep * stepDur < this.ctx.currentTime + 0.12) {
      this.playStep(this.nextStep, this.startTime + this.nextStep * stepDur);
      this.nextStep++;
    }
  }

  playStep(step, t) {
    const s = step % 16;
    const bar = Math.floor(step / 16) % 4;
    if (s % 4 === 0) this.kick(t);
    if (s === 4 || s === 12) this.clap(t);
    if (s % 2 === 1) this.hat(t, s % 4 === 3 ? 0.12 : 0.07);
    if (BASS_STEPS.includes(s)) this.bass(t, midi(BASS[bar] + (s === 10 ? 12 : 0)));
    if (s % 4 === 2) for (const n of CHORDS[bar]) this.pluck(t, midi(n + 12));
  }

  env(t, peak, decay) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    g.connect(this.master);
    return g;
  }

  kick(t) {
    const o = this.ctx.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    o.connect(this.env(t, 0.9, 0.3));
    o.start(t); o.stop(t + 0.32);
  }

  noiseHit(t, type, freq, q, peak, decay) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    src.connect(f).connect(this.env(t, peak, decay));
    src.start(t, Math.random() * 0.5, decay + 0.05);
  }

  hat(t, peak) { this.noiseHit(t, 'highpass', 7000, 0.7, peak, 0.05); }
  clap(t) { this.noiseHit(t, 'bandpass', 1500, 0.8, 0.45, 0.14); }

  bass(t, freq) {
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 520;
    o.connect(f).connect(this.env(t, 0.32, 0.22));
    o.start(t); o.stop(t + 0.25);
  }

  pluck(t, freq) {
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    o.connect(this.env(t, 0.07, 0.3));
    o.start(t); o.stop(t + 0.32);
  }
}
