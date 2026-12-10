/**
 * The mixing desk: where every sound goes on its way to the speakers.
 *
 *   note → channel strip ─┬→ room (the vibe's own effects) ─→ music bus ─┐
 *                         ├→ the vibe's reverb ─────────────────────────→ │
 *                         └→ the vibe's echo ───────────────────────────→ │
 *   sound effects → sfx bus ───────────────────────────────────────────→ ├→ master → limiter → soft clip → speakers
 *   creature voices → voice bus ───────────────────────────────────────→ │
 *   room tone (crackle, water, space air) → ambience bus ──────────────→ ┘
 *
 * The soft clip at the very end has a hard ceiling below full scale, so the
 * output cannot clip whatever plays at once.
 *
 * Works with a live AudioContext or an OfflineAudioContext.
 * Implements design/audio/audio-direction.md, "Mix".
 */
import { noiseBuffer } from './instruments.js';
import { rng } from './theory.js';

/**
 * Builds a reverb impulse response: stereo noise dying away, darker as it goes.
 * @param {BaseAudioContext} ctx
 * @param {{seconds: number, damp: number, predelay?: number, seed?: number}} o
 *   `damp` 0–1: how quickly the highs die (0 = bright hall, 1 = under a blanket).
 */
export function makeImpulse(ctx, { seconds, damp, predelay = 0.01, seed = 7 }) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  const pre = Math.floor(predelay * rate);
  for (let ch = 0; ch < 2; ch++) {
    const rand = rng(seed + ch * 101);
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = pre; i < len; i++) {
      const k = (i - pre) / (len - pre);
      const decay = Math.pow(1 - k, 2) * Math.exp(-3.2 * k);
      // One-pole low-pass that closes over time: the tail loses its highs first.
      const coef = 1 - damp * (0.35 + 0.6 * k);
      lp += coef * ((rand() * 2 - 1) - lp);
      d[i] = lp * decay;
    }
  }
  // Normalise energy so every room has a similar wet level for the same send.
  let sum = 0;
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) sum += d[i] * d[i]; }
  const norm = 1 / Math.sqrt(sum / 2 || 1);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] *= norm; }
  return buf;
}

/**
 * Builds a loop of room tone.
 * @param {BaseAudioContext} ctx
 * @param {'crackle'|'water'|'air'|'hum'} kind
 */
export function makeAmbience(ctx, kind) {
  const rate = ctx.sampleRate;
  const seconds = 4;
  const len = rate * seconds;
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const rand = rng(900 + ch * 17 + kind.length);
    const d = buf.getChannelData(ch);
    let lp = 0;
    let lp2 = 0;
    for (let i = 0; i < len; i++) {
      const white = rand() * 2 - 1;
      const phase = i / len;
      if (kind === 'crackle') {
        // Record-player dust: quiet hiss with the odd tick.
        lp += 0.25 * (white - lp);
        d[i] = lp * 0.05 + (rand() < 0.0007 ? (rand() * 2 - 1) * 0.7 : 0);
      } else if (kind === 'water') {
        // Deep water: slow rumble that swells twice per loop.
        lp += 0.012 * (white - lp);
        lp2 += 0.05 * (white - lp2);
        d[i] = lp * 2.4 * (0.7 + 0.3 * Math.sin(2 * Math.PI * (phase * 2 + ch * 0.25))) + lp2 * 0.06;
      } else if (kind === 'air') {
        // Thin, high air, slowly breathing: the hush of open space.
        lp += 0.5 * (white - lp);
        d[i] = (white - lp) * 0.16 * (0.55 + 0.45 * Math.sin(2 * Math.PI * (phase + ch * 0.5)));
      } else {
        // A crowd-less dance-floor hum: low and steady.
        lp += 0.02 * (white - lp);
        d[i] = lp * 1.2;
      }
    }
    // Crossfade the ends so the loop has no seam.
    const fade = Math.floor(rate * 0.25);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      d[i] = d[i] * k + d[len - fade + i] * (1 - k);
    }
  }
  return buf;
}

export class Mixer {
  /**
   * @param {BaseAudioContext} ctx
   * @param {object} mix Contents of mix.json.
   * @param {Record<string, object>} rooms Per-vibe room settings (`song.room`), keyed by vibe id.
   */
  constructor(ctx, mix, rooms) {
    this.ctx = ctx;
    this.mix = mix;
    const g = (v) => { const n = ctx.createGain(); n.gain.value = v; return n; };

    this.master = g(mix.buses.master);
    this.limiter = ctx.createDynamicsCompressor();
    Object.assign(this.limiter.threshold, { value: mix.limiter.threshold });
    this.limiter.knee.value = mix.limiter.knee;
    this.limiter.ratio.value = mix.limiter.ratio;
    this.limiter.attack.value = mix.limiter.attack;
    this.limiter.release.value = mix.limiter.release;
    this.makeup = g(mix.limiter.makeup);
    this.clip = ctx.createWaveShaper();
    this.clip.curve = softClipCurve(mix.softClip.knee, mix.softClip.ceiling);
    this.mute = g(1);
    /** Faders of the parts that rest while the player answers a dance. */
    this.focusFaders = [];
    this.focusLevel = 1;
    /** Fades out while the page is hidden. */
    this.presence = g(1);
    this.master.connect(this.limiter).connect(this.makeup).connect(this.clip).connect(this.mute).connect(this.presence).connect(ctx.destination);

    this.music = g(mix.buses.music);
    /** Ducks the music under big moments. */
    this.duckGain = g(1);
    /** The "door": closed (muffled) until the player joins. */
    this.door = ctx.createBiquadFilter();
    this.door.type = 'lowpass';
    this.door.frequency.value = 20000;
    this.door.Q.value = 0.5;
    /** A little air on top: synthesised parts are dark next to recorded music, most of all on laptop speakers. */
    this.air = ctx.createBiquadFilter();
    this.air.type = 'highshelf';
    this.air.frequency.value = mix.air.hz;
    this.air.gain.value = mix.air.db;
    this.music.connect(this.duckGain).connect(this.door).connect(this.air).connect(this.master);
    this.sfx = g(mix.buses.sfx);
    this.sfx.connect(this.master);
    this.voice = g(mix.buses.voice);
    this.voice.connect(this.master);
    this.ambience = g(mix.buses.ambience);
    this.ambience.connect(this.door);

    /** @type {Record<string, ReturnType<Mixer['buildRoom']>>} */
    this.rooms = {};
    for (const [id, room] of Object.entries(rooms)) this.rooms[id] = this.buildRoom(id, room);
    this.tap = null;
  }

  /**
   * One vibe's acoustic space: a pass-through with the vibe's signature
   * processing, a reverb and a tempo-synced echo, and its room tone.
   */
  buildRoom(id, room) {
    const ctx = this.ctx;
    const g = (v) => { const n = ctx.createGain(); n.gain.value = v; return n; };
    const input = g(1);
    /** Instruments that should "breathe" with the kick go through here (disco). */
    const pump = g(1);
    pump.connect(input);
    let tail = input;
    /** @type {AudioScheduledSourceNode[]} */
    const lfos = [];

    if (room.lowpass) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = room.lowpass.hz;
      f.Q.value = room.lowpass.q ?? 0.7;
      if (room.lowpass.lfoHz) {
        const l = ctx.createOscillator();
        l.frequency.value = room.lowpass.lfoHz;
        const d = g(room.lowpass.lfoDepth);
        l.connect(d).connect(f.frequency);
        l.start();
        lfos.push(l);
      }
      tail.connect(f);
      tail = f;
    }
    if (room.wobble) {
      // Tape wow: a very short delay whose length drifts, bending the pitch a hair.
      const d = ctx.createDelay(0.05);
      d.delayTime.value = room.wobble.baseSec;
      const l = ctx.createOscillator();
      l.frequency.value = room.wobble.hz;
      const depth = g(room.wobble.depthSec);
      l.connect(depth).connect(d.delayTime);
      l.start();
      lfos.push(l);
      tail.connect(d);
      tail = d;
    }
    const out = g(room.level ?? 1);
    tail.connect(out).connect(this.music);
    /** Closes during a transition so the old room sinks away. */
    const sweep = ctx.createBiquadFilter();
    sweep.type = 'lowpass';
    sweep.frequency.value = 20000;
    sweep.Q.value = 0.9;
    out.disconnect();
    out.connect(sweep).connect(this.music);

    const reverbSend = g(1);
    const convolver = ctx.createConvolver();
    convolver.buffer = makeImpulse(ctx, room.reverb);
    const reverbReturn = g(room.reverb.level);
    reverbSend.connect(convolver).connect(reverbReturn).connect(sweep);

    const delaySend = g(1);
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = room.delay ? (60 / room.bpm) * room.delay.beats : 0.3;
    const fb = g(room.delay?.feedback ?? 0);
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = room.delay?.toneHz ?? 3000;
    const delayReturn = g(room.delay?.level ?? 0);
    delaySend.connect(delay).connect(tone).connect(delayReturn).connect(sweep);
    tone.connect(fb).connect(delay);
    if (room.delay?.toReverb) tone.connect(g(room.delay.toReverb)).connect(convolver);

    let ambGain = null;
    if (room.ambience) {
      const src = ctx.createBufferSource();
      src.buffer = makeAmbience(ctx, room.ambience.kind);
      src.loop = true;
      ambGain = g(0);
      src.connect(ambGain).connect(this.ambience);
      src.start();
      lfos.push(src);
    }
    return { id, room, input, pump, out, sweep, reverbSend, delaySend, delay, ambGain, lfos, strips: new Map() };
  }

  /**
   * A channel strip in a vibe's room: volume, left–right position, and how
   * much goes to the reverb and the echo. Made once per track and reused.
   * @param {string} vibe
   * @param {string} key Track id.
   * @param {{gain?: number, pan?: number, reverb?: number, delay?: number, pump?: boolean}} o
   * @returns {GainNode} Connect notes here.
   */
  strip(vibe, key, o = {}) {
    const room = this.rooms[vibe];
    let s = room.strips.get(key);
    if (s) return s;
    const ctx = this.ctx;
    s = ctx.createGain();
    s.gain.value = o.gain ?? 1;
    let node = s;
    if (o.pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = o.pan;
      s.connect(p);
      node = p;
    }
    if (o.focus) {
      // Parts that step back while the player answers go through one fader, so they can be turned down at once.
      const f = ctx.createGain();
      f.gain.value = this.focusLevel;
      this.focusFaders.push(f);
      node.connect(f);
      node = f;
    }
    node.connect(o.pump ? room.pump : room.input);
    if (o.reverb) { const r = ctx.createGain(); r.gain.value = o.reverb; node.connect(r).connect(room.reverbSend); }
    if (o.delay) { const d = ctx.createGain(); d.gain.value = o.delay; node.connect(d).connect(room.delaySend); }
    room.strips.set(key, s);
    return s;
  }

  /**
   * A place to play a one-off sound (effect or voice) so it sits in a vibe's room.
   * @param {'sfx'|'voice'} bus
   * @param {string} vibe Whose reverb to use.
   * @param {{gain?: number, pan?: number, reverb?: number, delay?: number, lowpass?: number}} o `lowpass` in Hz muffles it.
   * @param {number} until Audio time after which the nodes can be dropped.
   * @returns {GainNode}
   */
  oneShot(bus, vibe, o, until) {
    const ctx = this.ctx;
    const room = this.rooms[vibe];
    const s = ctx.createGain();
    s.gain.value = o.gain ?? 1;
    let node = s;
    if (o.pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = o.pan;
      s.connect(p);
      node = p;
    }
    if (o.lowpass) {
      // Heard through something (a door, an eggshell).
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = o.lowpass;
      f.Q.value = 0.5;
      node.connect(f);
      node = f;
    }
    node.connect(this[bus]);
    if (o.reverb && room) { const r = ctx.createGain(); r.gain.value = o.reverb * (room.room.reverb.sfxScale ?? 1); node.connect(r).connect(room.reverbSend); }
    if (o.delay && room) { const d = ctx.createGain(); d.gain.value = o.delay; node.connect(d).connect(room.delaySend); }
    return s;
  }

  /** Dips instruments on the pump bus at `t` and lets them swell back (the disco "breathing"). */
  pumpAt(vibe, t, depth, release) {
    const p = this.rooms[vibe].pump.gain;
    p.setValueAtTime(1 - depth, t);
    p.linearRampToValueAtTime(1, t + release);
  }

  /** Lowers the music for `seconds` so a big moment stands out, then brings it back. */
  duck(t, amount, seconds) {
    const p = this.duckGain.gain;
    const a = this.mix.duck.attackSec;
    p.cancelScheduledValues(t);
    p.setTargetAtTime(1 - amount, t, a);
    p.setTargetAtTime(1, t + seconds, 0.25);
  }

  /** Brings a vibe's room tone up and every other one down around time `t`. */
  setAmbience(vibe, t, seconds = 1.5) {
    for (const r of Object.values(this.rooms)) {
      if (!r.ambGain) continue;
      const target = r.id === vibe ? r.room.ambience.level : 0;
      r.ambGain.gain.setTargetAtTime(target, t, seconds / 3);
    }
  }

  /** Closes a room's filter over a transition (`from` → `to` seconds) and reopens it afterwards for next time. */
  sweepClosed(vibe, from, to, hz) {
    const p = this.rooms[vibe].sweep.frequency;
    p.setValueAtTime(18000, from);
    p.exponentialRampToValueAtTime(hz, to);
    p.setValueAtTime(hz, to + 0.4);
    p.exponentialRampToValueAtTime(18000, to + 3);
  }

  /** Opens the door: the music goes from muffled to clear. */
  openDoor(t) {
    const { doorSec, doorFromHz } = this.mix.start;
    const p = this.door.frequency;
    p.setValueAtTime(doorFromHz, t);
    p.exponentialRampToValueAtTime(18000, t + doorSec);
    const m = this.music.gain;
    m.setValueAtTime(this.mix.buses.music * 0.3, t);
    m.linearRampToValueAtTime(this.mix.buses.music, t + doorSec);
  }

  /** Turns the lead and choir down (`on`) or back up, starting at `t`. */
  setFocus(on, t) {
    this.focusLevel = on ? 0 : 1;
    for (const f of this.focusFaders) {
      f.gain.cancelScheduledValues(t);
      f.gain.setTargetAtTime(this.focusLevel, t, on ? 0.03 : 0.08);
    }
  }

  /**
   * Puts every fader back where it belongs at `t`, dropping whatever fades were
   * under way. Used when sound returns after the browser took it away, so that
   * no half-finished fade can leave the music turned down.
   * @param {number} t
   * @param {string} vibe The vibe that is playing.
   * @param {{muted: boolean, away: boolean}} o
   */
  settle(t, vibe, o) {
    const set = (param, v) => { param.cancelScheduledValues(0); param.setValueAtTime(v, t); };
    set(this.music.gain, this.mix.buses.music);
    set(this.door.frequency, 18000);
    set(this.duckGain.gain, 1);
    set(this.mute.gain, o.muted ? 0 : 1);
    set(this.presence.gain, o.away ? 0 : 1);
    for (const f of this.focusFaders) set(f.gain, this.focusLevel);
    for (const r of Object.values(this.rooms)) {
      set(r.sweep.frequency, 18000);
      if (r.pump) set(r.pump.gain, 1);
    }
    this.setAmbience(vibe, t);
  }

  /** Fades the whole output to `level` (0 or 1) starting at `t` over `seconds`. */
  setPresence(level, t, seconds) {
    const p = this.presence.gain;
    p.cancelScheduledValues(t);
    p.setTargetAtTime(level, t, seconds / 3);
  }

  /** @param {boolean} muted */
  setMuted(muted, t) {
    this.mute.gain.setTargetAtTime(muted ? 0 : 1, t, 0.02);
  }

  /** A MediaStream of the final mix, for recording a clip. Live contexts only. */
  stream() {
    if (!this.ctx.createMediaStreamDestination) return null;
    if (!this.tap) {
      this.tap = this.ctx.createMediaStreamDestination();
      this.presence.connect(this.tap);
    }
    return this.tap.stream;
  }
}

/**
 * The output safety curve: a straight line up to `knee`, then bending over so
 * it never passes `ceiling`.
 * @param {number} knee
 * @param {number} ceiling
 * @param {number} [n] Table size.
 */
export function softClipCurve(knee, ceiling, n = 2049) {
  const curve = new Float32Array(n);
  const span = ceiling - knee;
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    const a = Math.abs(x);
    const y = a <= knee ? a : knee + span * Math.tanh((a - knee) / span);
    curve[i] = Math.sign(x) * y;
  }
  return curve;
}

export { noiseBuffer };
