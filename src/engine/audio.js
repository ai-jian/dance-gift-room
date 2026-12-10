/**
 * Generated music at a known tempo, so beat timing is exact without a music
 * file. Each song is a small pattern (chords, bass line, drum steps, lead
 * sound) from `config.songs`; changing song keeps the beat count running, so
 * dancers never lose the beat.
 *
 * Implements design/game-brief.md, Features: "歌 = 氛围".
 */

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

export class BeatMusic {
  /**
   * @param {{volume: number}} cfg `config.music`
   * @param {object} song A `config.songs` entry: bpm, chords, bass, bassSteps, kick, clap, hat, lead, arp.
   */
  constructor(cfg, song) {
    this.volume = cfg.volume;
    this.song = song;
    this.bpm = song.bpm;
    this.ctx = null;
    this.muted = false;
    /** 0 = soft (chords and hats only), 1 = full groove. */
    this.intensity = 1;
  }

  /** Starts (must be called from a user gesture). */
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    this.comp = ctx.createDynamicsCompressor();
    this.master.connect(this.comp).connect(ctx.destination);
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

  /** Beats elapsed since the music started, or null while it is not playing (not started, or blocked by the browser). */
  get beats() {
    if (!this.ctx || this.ctx.state !== 'running') return null;
    return Math.max(0, (this.ctx.currentTime - this.startTime) * this.bpm / 60);
  }

  /**
   * Switches to another song. The beat count carries on at the new tempo.
   * @param {object} song A `config.songs` entry.
   */
  setSong(song) {
    const beats = this.ctx ? Math.max(0, (this.ctx.currentTime - this.startTime) * this.bpm / 60) : null;
    this.song = song;
    this.bpm = song.bpm;
    if (beats == null) return;
    this.startTime = this.ctx.currentTime - (beats * 60) / this.bpm;
    this.nextStep = Math.ceil(beats * 4 + 0.5);
  }

  /** An audio stream of the music, for recording a clip (null before the music starts). */
  stream() {
    if (!this.ctx) return null;
    if (!this.tap) { this.tap = this.ctx.createMediaStreamDestination(); this.comp.connect(this.tap); }
    return this.tap.stream;
  }

  schedule() {
    const stepDur = 60 / this.bpm / 4;
    while (this.startTime + this.nextStep * stepDur < this.ctx.currentTime + 0.12) {
      this.playStep(this.nextStep, this.startTime + this.nextStep * stepDur);
      this.nextStep++;
    }
  }

  playStep(step, t) {
    const song = this.song;
    const s = step % 16;
    const bar = Math.floor(step / 16) % song.chords.length;
    const full = this.intensity >= 1;
    if (full && song.kick.includes(s)) this.kick(t);
    if (full && song.clap.includes(s)) this.clap(t);
    const hatOn = song.hat === 'sixteenth' ? true : song.hat === 'eighth' ? s % 2 === 0 : s % 2 === 1;
    if (hatOn) this.hat(t, (s % 4 === 2 ? 0.11 : 0.06) * (full ? 1 : 0.45));
    if (full ? song.bassSteps.includes(s) : s === 0) this.bass(t, midi(song.bass[bar] + (full && s >= 10 && s % 4 === 2 ? 12 : 0)));
    const chord = song.chords[bar];
    if (song.arp) this.pluck(t, midi(chord[s % chord.length] + (s % 8 < 4 ? 12 : 24)), 0.05);
    if (s % 4 === 2) for (const n of chord) this.pluck(t, midi(n + 12), 0.07);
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

  pluck(t, freq, peak = 0.07) {
    const o = this.ctx.createOscillator();
    o.type = this.song.lead;
    o.frequency.value = freq;
    const loud = this.song.lead === 'triangle' || this.song.lead === 'sine' ? 1 : 0.45;
    o.connect(this.env(t, peak * loud, 0.3));
    o.start(t); o.stop(t + 0.32);
  }

  /**
   * Plays a short sound effect.
   * @param {'pop'|'chime'|'gift'|'heart'|'crack'|'page'|'tick'|'miss'} name
   */
  sfx(name) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.01;
    const tone = (freq, at, peak, decay, type = 'sine') => {
      const o = this.ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.connect(this.env(t + at, peak, decay));
      o.start(t + at); o.stop(t + at + decay + 0.05);
    };
    if (name === 'pop') { tone(520, 0, 0.3, 0.12, 'triangle'); tone(780, 0.05, 0.2, 0.1, 'triangle'); }
    else if (name === 'chime') { tone(midi(76), 0, 0.2, 0.5); tone(midi(83), 0.08, 0.16, 0.6); }
    else if (name === 'gift') [72, 76, 79, 84, 88].forEach((n, i) => tone(midi(n), i * 0.09, 0.2, 0.55, 'triangle'));
    else if (name === 'heart') { tone(midi(81), 0, 0.18, 0.2); tone(midi(86), 0.07, 0.16, 0.3); }
    else if (name === 'crack') { this.noiseHit(t, 'bandpass', 2600, 1.2, 0.5, 0.08); this.noiseHit(t + 0.07, 'bandpass', 1800, 1.2, 0.4, 0.1); }
    else if (name === 'page') this.noiseHit(t, 'highpass', 3000, 0.5, 0.18, 0.22);
    else if (name === 'tick') tone(midi(88), 0, 0.22, 0.08, 'triangle');
    else if (name === 'miss') tone(midi(52), 0, 0.2, 0.18, 'sawtooth');
  }
}
