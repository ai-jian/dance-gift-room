/**
 * Read the Room · 察言观室 — procedural soundscape (Web Audio API only, no files, no libraries).
 * Implements design/audio.md; places and their sound sources follow design/art-bible.md §6.
 *
 * Harmonic world: everything is tuned to the 50 Hz mains hum of the building. The tonal centre is
 * "G" = 100 Hz (G2, about 35 cents sharp), so every fridge, ballast and chiller is already in key.
 * The three hues of the art bible are three chords over that centre (see HUES).
 */

/** Tuning. All gameplay-audible levels and timings live here, not in the synthesis code. */
const CONFIG = {
  rootHz: 100, // tonal centre: second harmonic of 50 Hz mains
  masterGain: 0.8,
  reverb: { seconds: 2.8, preDelay: 0.012, returnGain: 0.9 },
  fade: { normal: 1.5, immediate: 0.15 },
  door: { leakGain: 0.5, lowpassMin: 250, lowpassRange: 1400 },
  /** Per-place bed trim and reverb send. */
  places: {
    home: { level: 1.0, send: 0.12 },
    corridor: { level: 1.0, send: 0.35 },
    laundromat: { level: 1.0, send: 0.22 },
    platform: { level: 1.0, send: 0.6 },
    konbini: { level: 1.0, send: 0.1 },
    rooftop: { level: 1.0, send: 0.18 },
    unnamed: { level: 1.0, send: 0.7 },
  },
  /** Slow random events: [min, max] seconds between occurrences. */
  events: {
    clockTick: 1.0,
    clockStutter: [7, 13], // in ticks
    fridgeOn: [40, 70],
    fridgeOff: [25, 50],
    radio: [5, 13],
    lift: [30, 70],
    flicker: [8, 22],
    drip: [9, 25],
    railRing: [12, 30],
    paChime: [35, 75],
    train: [50, 110],
    doorChime: [40, 100],
    gust: [10, 25],
    tankKnock: [15, 40],
    beacon: 2.0,
  },
};

/** Semitones above the tonal centre → Hz. */
const st = (n) => CONFIG.rootHz * Math.pow(2, n / 12);

/**
 * The three hues as three related chords over G.
 *  orange: stacked fifths (G D A)          — warm, open
 *  green:  suspended + whole-tone shimmer  — (A D G C#), reading rises a whole tone
 *  violet: minor ninth (G D F Bb A)        — the secret figure spans a minor ninth
 */
const HUES = {
  orange: { chord: [0, 7, 14, 19, 26], read: [31, 38], secret: [31, 38, 45] },
  green: { chord: [2, 7, 12, 18, 26], read: [36, 38], secret: [36, 38, 42] },
  violet: { chord: [0, 7, 10, 15, 26], read: [31, 39], secret: [26, 31, 39] },
};

const SURFACES = {
  wood: { thud: 95, thudLevel: 0.09, type: 'lowpass', f: 420, q: 1.2, level: 0.1, decay: 0.07 },
  tile: { thud: 130, thudLevel: 0.04, type: 'bandpass', f: 1900, q: 1.5, level: 0.06, decay: 0.04 },
  concrete: { thud: 110, thudLevel: 0.05, type: 'bandpass', f: 750, q: 0.8, level: 0.09, decay: 0.06 },
  lino: { thud: 120, thudLevel: 0.045, type: 'bandpass', f: 1100, q: 0.9, level: 0.05, decay: 0.05 },
};

/** PA chime fragments (semitones); each stops on a note that is not the root. */
const PA_PHRASES = [[26, 22, 19], [19, 22, 26], [26, 24], [22, 19, 21], [31, 26, 27]];
/** Radio melody note pairs (semitones): two-tone fragments heard through a neighbour's door. */
const RADIO_PAIRS = [[24, 27], [26, 31], [22, 24], [19, 26]];
const RAIL_PARTIALS = [1730, 2410, 3120, 4050];
const PLACE_IDS = ['home', 'corridor', 'laundromat', 'platform', 'konbini', 'rooftop', 'unnamed'];
const EMPTY = Object.freeze({});

const rnd = (a, b) => a + Math.random() * (b - a);
const rndIn = (range) => rnd(range[0], range[1]);

/**
 * Creates the audio system. Nothing sounds until start() is called from a user gesture.
 *
 * Every method is silent and safe before start(), and for ever if Web Audio is unavailable (it never
 * throws). The place, door amount and mute flag set before start() are remembered and applied when
 * the context comes up, so the game may call setPlace('home') during boot.
 *
 * Returned object:
 *  - start(): create/resume the AudioContext; safe to call repeatedly.
 *  - setPlace(id, { immediate }): crossfade to a place bed over ~1.5 s (immediate: 0.15 s). Ids:
 *    'home' | 'corridor' | 'laundromat' | 'platform' | 'konbini' | 'rooftop' | 'unnamed'.
 *  - setDoorOpen(amount, destId): 0..1, lets destId's bed leak in low-passed, proportional to amount.
 *  - sfx(name, opts): one-shots — 'step' (opts.surface), 'pick', 'place', 'door-open', 'door-close',
 *    'reading' / 'reading-confirm' / 'reading-secret' (opts.hue: 'orange'|'green'|'violet'), 'cross',
 *    'wish-far', 'wish-near', 'wish-granted', 'annex', 'microwave-start' (starts a hum unless
 *    opts.loop === false), 'microwave-loop-stop', 'microwave-ding' (stops the hum), 'postcard', 'ui'.
 *    opts.volume (default 1) scales any of them.
 *  - setMuted(bool) / muted.
 *  - update(dt): call every frame; drives slow random events without allocating per frame.
 *
 * @param {{ AudioContext?: typeof AudioContext }} [options] inject a context class (tests).
 */
export function createAudio(options = {}) {
  const AC =
    (options && options.AudioContext) ||
    (typeof globalThis !== 'undefined' && (globalThis.AudioContext || globalThis.webkitAudioContext)) ||
    null;

  let ctx = null;
  let ready = false;
  let failed = false;
  let muted = false;
  let place = null;
  let doorAmount = 0;
  let doorDest = null;

  // Core graph (created in start()).
  let bus = null; // everything → compressor
  let reverbIn = null;
  let muteGain = null;
  let white = null;
  let brown = null;
  let microwave = null;
  let stepFoot = 0;
  const beds = {}; // id → bed, built once on first use
  const bedList = []; // same beds, for allocation-free iteration in update()

  // ───────────────────────────── node helpers ─────────────────────────────

  function gain(v) {
    const g = ctx.createGain();
    g.gain.value = v;
    return g;
  }
  function filter(type, f, q) {
    const n = ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    if (q !== undefined) n.Q.value = q;
    return n;
  }
  function pan(v) {
    if (typeof ctx.createStereoPanner !== 'function') return gain(1);
    const p = ctx.createStereoPanner();
    p.pan.value = v;
    return p;
  }
  /** Connects the given nodes in series and returns the last one. */
  function chain() {
    for (let i = 0; i < arguments.length - 1; i++) arguments[i].connect(arguments[i + 1]);
    return arguments[arguments.length - 1];
  }
  /** A running oscillator. */
  function osc(type, f, detune) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    if (detune) o.detune.value = detune;
    o.start();
    return o;
  }
  /** A looping noise source ('white' | 'brown'), started at a random offset. */
  function noise(kind) {
    const s = ctx.createBufferSource();
    s.buffer = kind === 'brown' ? brown : white;
    s.loop = true;
    s.start(0, Math.random() * s.buffer.duration);
    return s;
  }
  /** Slow sine LFO added to an AudioParam. */
  function lfo(rate, depth, param) {
    const o = osc('sine', rate);
    chain(o, gain(depth)).connect(param);
    return o;
  }
  /** Continuous layer: source → [nodes…] → gain(level) → dest. Returns the level gain. */
  function layer(dest, level, source) {
    let n = source;
    for (let i = 3; i < arguments.length; i++) n = chain(n, arguments[i]);
    const g = gain(level);
    chain(n, g, dest);
    return g;
  }
  /** Envelope on a persistent gain: silence → peak → exponential fall. No nodes created. */
  function hit(param, t, peak, attack, decay) {
    param.setValueAtTime(0, t);
    param.linearRampToValueAtTime(peak, t + attack);
    param.setTargetAtTime(0, t + attack, decay / 5);
  }
  /** Swell on a persistent gain: up, hold, down. */
  function swell(param, t, peak, up, hold, down) {
    param.cancelScheduledValues(t);
    param.setValueAtTime(0, t);
    param.linearRampToValueAtTime(peak, t + up);
    param.setValueAtTime(peak, t + up + hold);
    param.linearRampToValueAtTime(0, t + up + hold + down);
  }

  /** One-shot pitched voice. o: { f, f2?, glide?, type?, t, a?, d, level, detune? } */
  function tone(dest, o) {
    const a = o.a || 0.005;
    const v = ctx.createOscillator();
    v.type = o.type || 'sine';
    v.frequency.setValueAtTime(o.f, o.t);
    if (o.f2) v.frequency.exponentialRampToValueAtTime(o.f2, o.t + (o.glide || o.d));
    if (o.detune) v.detune.value = o.detune;
    const g = gain(0);
    g.gain.setValueAtTime(0, o.t);
    g.gain.linearRampToValueAtTime(o.level, o.t + a);
    g.gain.setTargetAtTime(0, o.t + a, o.d / 6);
    chain(v, g, dest);
    v.start(o.t);
    v.stop(o.t + a + o.d + 0.05);
    v.onended = () => g.disconnect();
    return v;
  }
  /** One-shot filtered noise. o: { kind?, type?, f, f2?, q?, t, a?, d, level } */
  function burst(dest, o) {
    const a = o.a || 0.002;
    const s = ctx.createBufferSource();
    s.buffer = o.kind === 'brown' ? brown : white;
    s.loop = true;
    const fl = filter(o.type || 'bandpass', o.f, o.q === undefined ? 1 : o.q);
    fl.frequency.setValueAtTime(o.f, o.t);
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, o.t + a + o.d);
    const g = gain(0);
    g.gain.setValueAtTime(0, o.t);
    g.gain.linearRampToValueAtTime(o.level, o.t + a);
    g.gain.setTargetAtTime(0, o.t + a, o.d / 6);
    chain(s, fl, g, dest);
    s.start(o.t, Math.random() * (s.buffer.duration - 0.1));
    s.stop(o.t + a + o.d + 0.05);
    s.onended = () => g.disconnect();
  }
  /** Glassy note: fundamental, a beating twin and two inharmonic partials. */
  function glass(dest, f, t, level, decay) {
    tone(dest, { f, t, a: 0.012, d: decay, level });
    tone(dest, { f, t, a: 0.012, d: decay, level: level * 0.6, detune: 7 });
    tone(dest, { f: f * 2.76, t, a: 0.004, d: decay * 0.45, level: level * 0.18 });
    tone(dest, { f: f * 5.4, t, a: 0.002, d: decay * 0.2, level: level * 0.06 });
  }
  /** Soft bell: sine partials of a struck bar. */
  function bell(dest, f, t, level, decay) {
    tone(dest, { f, t, a: 0.004, d: decay, level });
    tone(dest, { f: f * 2, t, a: 0.004, d: decay * 0.7, level: level * 0.35 });
    tone(dest, { f: f * 2.4, t, a: 0.003, d: decay * 0.45, level: level * 0.18 });
    tone(dest, { f: f * 3, t, a: 0.003, d: decay * 0.35, level: level * 0.12 });
    tone(dest, { f: f * 4.5, t, a: 0.002, d: decay * 0.2, level: level * 0.06 });
  }
  /** Per-call output group for a one-shot: dry to the bus, wet to the shared reverb. */
  function sfxOut(opts, dry, wet) {
    const vol = typeof opts.volume === 'number' ? opts.volume : 1;
    const g = gain(1);
    chain(g, gain(dry * vol), bus);
    if (wet > 0) chain(g, gain(wet * vol), reverbIn);
    return g;
  }
  /** Fluorescent ballast: 100 Hz saw seen only through its upper harmonics, plus the hum itself. */
  function ballast(dest, level) {
    const g = gain(1);
    layer(g, level, osc('sawtooth', 100), filter('highpass', 1500, 0.7), filter('bandpass', 3200, 0.8));
    layer(g, level * 1.5, osc('sine', 100));
    g.connect(dest);
    return g;
  }
  /** A tube that almost fails: the buzz drops out for a moment with a tiny tick. */
  function flicker(dest, buzz, t) {
    buzz.gain.setValueAtTime(0.25, t);
    buzz.gain.setValueAtTime(1, t + 0.05);
    buzz.gain.setValueAtTime(0.4, t + 0.11);
    buzz.gain.setValueAtTime(1, t + 0.14);
    burst(dest, { type: 'bandpass', f: 4200, q: 3, t, d: 0.02, level: 0.012 });
  }

  // ───────────────────────────── core graph ─────────────────────────────

  function makeNoiseBuffer(kind) {
    const sr = ctx.sampleRate;
    const n = Math.floor(sr * 4);
    const fade = 4096;
    const buf = ctx.createBuffer(1, n, sr);
    const out = buf.getChannelData(0);
    const tmp = new Float32Array(n + fade);
    let last = 0;
    let peak = 0;
    for (let i = 0; i < n + fade; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') {
        last = (last + 0.02 * w) / 1.02;
        tmp[i] = last;
      } else tmp[i] = w;
      if (Math.abs(tmp[i]) > peak) peak = Math.abs(tmp[i]);
    }
    const norm = peak > 0 ? 0.95 / peak : 1;
    // Crossfade the tail into the head so the loop point is seamless.
    for (let i = 0; i < n; i++) {
      const k = i < fade ? i / fade : 1;
      out[i] = (tmp[i] * k + (i < fade ? tmp[n + i] * (1 - k) : 0)) * norm;
    }
    return buf;
  }

  /** Procedural impulse response: stereo noise, exponential decay, darkening with time. */
  function makeImpulse() {
    const sr = ctx.sampleRate;
    const n = Math.floor(sr * CONFIG.reverb.seconds);
    const pre = Math.floor(sr * CONFIG.reverb.preDelay);
    const buf = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      let lp = 0;
      for (let i = pre; i < n; i++) {
        const x = (i - pre) / (n - pre);
        const cutoff = 9000 * Math.pow(0.11, x); // 9 kHz → ~1 kHz
        const k = 1 - Math.exp((-2 * Math.PI * cutoff) / sr);
        lp += k * (Math.random() * 2 - 1 - lp);
        const onset = Math.min(1, (i - pre) / (sr * 0.005));
        d[i] = lp * onset * Math.exp(-6.9 * x);
      }
    }
    return buf;
  }

  function buildCore() {
    white = makeNoiseBuffer('white');
    brown = makeNoiseBuffer('brown');

    // One compressor doubles as limiter; its automatic make-up gain is absorbed by the master gain,
    // so a full-scale input still leaves the chain several dB under 0 dBFS.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 8;
    comp.ratio.value = 12;
    comp.attack.value = 0.004;
    comp.release.value = 0.25;
    bus = comp;
    muteGain = gain(muted ? 0 : 1);
    chain(comp, gain(CONFIG.masterGain), muteGain, ctx.destination);

    const conv = ctx.createConvolver();
    conv.buffer = makeImpulse();
    reverbIn = gain(1);
    chain(reverbIn, conv, gain(CONFIG.reverb.returnGain), bus);
  }

  // ───────────────────────────── place beds ─────────────────────────────
  // Each builder wires its continuous layers into `mix` once and returns a tick(dt) function that
  // schedules that place's slow events. Frequent events reuse persistent nodes (gain automation).

  const BUILDERS = {
    /** Fridge compressor (root + fifth, cycling), far city air, a clock that ticks but never advances. */
    home(mix) {
      const E = CONFIG.events;
      const fridge = gain(1);
      layer(fridge, 0.035, osc('sine', 50));
      layer(fridge, 0.02, osc('sine', 100));
      layer(fridge, 0.006, osc('triangle', 150));
      layer(fridge, 0.03, noise('brown'), filter('bandpass', 190, 2));
      fridge.connect(mix);
      const air = layer(mix, 0.1, noise('brown'), filter('lowpass', 300, 0.5));
      lfo(0.06, 0.03, air.gain);
      const clock = layer(mix, 0, noise('white'), filter('bandpass', 2600, 4));
      const clockPan = pan(0.3);
      clock.disconnect();
      chain(clock, clockPan, mix);

      let tickIn = 0.5;
      let stutterIn = 9;
      let fridgeOn = true;
      let fridgeIn = rndIn(E.fridgeOn);
      return function tick(dt) {
        const t = ctx.currentTime + 0.02;
        tickIn -= dt;
        if (tickIn <= 0) {
          tickIn += E.clockTick;
          if (tickIn < 0) tickIn = E.clockTick;
          hit(clock.gain, t, 0.022, 0.001, 0.03);
          if (--stutterIn <= 0) {
            // The second hand tries again and falls back: same tick, never a tock.
            stutterIn = Math.round(rndIn(E.clockStutter));
            hit(clock.gain, t + 0.13, 0.012, 0.001, 0.03);
          }
        }
        fridgeIn -= dt;
        if (fridgeIn <= 0) {
          fridgeOn = !fridgeOn;
          fridgeIn = rndIn(fridgeOn ? E.fridgeOn : E.fridgeOff);
          fridge.gain.setTargetAtTime(fridgeOn ? 1 : 0.04, t, 0.5);
          if (!fridgeOn) burst(mix, { kind: 'brown', type: 'lowpass', f: 160, t: t + 0.4, d: 0.25, level: 0.05 });
        }
      };
    },

    /** Ballast buzz, a muffled radio behind a neighbour's door, the lift cable somewhere in the shaft. */
    corridor(mix) {
      const E = CONFIG.events;
      const buzz = ballast(mix, 0.011);
      layer(mix, 0.05, noise('brown'), filter('lowpass', 240, 0.5));
      // Radio: static syllables + a triangle melody, all behind one door-shaped low-pass.
      const radio = filter('lowpass', 520, 0.7);
      chain(radio, pan(-0.4), gain(0.6), mix);
      const stat = layer(radio, 0, noise('white'), filter('bandpass', 1500, 1.5));
      const melOsc = osc('triangle', st(24));
      const mel = layer(radio, 0, melOsc);
      // Lift: low motor groan + a taut-cable resonance.
      const lift = gain(0);
      layer(lift, 1, osc('sawtooth', 33), filter('lowpass', 120, 0.7));
      layer(lift, 0.5, noise('white'), filter('bandpass', 430, 14));
      chain(lift, pan(0.5), mix);

      let radioIn = rnd(2, 6);
      let liftIn = rnd(10, 30);
      let flickIn = rndIn(E.flicker);
      return function tick(dt) {
        const t = ctx.currentTime + 0.03;
        radioIn -= dt;
        if (radioIn <= 0) {
          radioIn = rndIn(E.radio);
          let at = t;
          if (Math.random() < 0.45) {
            const pair = RADIO_PAIRS[(Math.random() * RADIO_PAIRS.length) | 0];
            const count = 3 + ((Math.random() * 4) | 0);
            for (let i = 0; i < count; i++) {
              melOsc.frequency.setValueAtTime(st(pair[Math.random() < 0.5 ? 0 : 1]), at);
              hit(mel.gain, at, 0.05, 0.02, 0.4);
              at += Math.random() < 0.3 ? 0.56 : 0.28;
            }
          } else {
            const count = 4 + ((Math.random() * 6) | 0);
            for (let i = 0; i < count; i++) {
              hit(stat.gain, at, rnd(0.05, 0.12), 0.015, rnd(0.08, 0.16));
              at += rnd(0.12, 0.26);
            }
          }
        }
        liftIn -= dt;
        if (liftIn <= 0) {
          liftIn = rndIn(E.lift);
          swell(lift.gain, t, 0.05, 1.8, rnd(2, 5), 2.2);
        }
        flickIn -= dt;
        if (flickIn <= 0) {
          flickIn = rndIn(E.flicker);
          flicker(mix, buzz, t);
        }
      };
    },

    /** Four drums turning at slightly different rates, each with its one sock; dryer whirr; tubes. */
    laundromat(mix) {
      const E = CONFIG.events;
      const rates = [0.83, 0.91, 1.02, 1.1];
      const phases = new Float32Array([0.1, 0.55, 0.3, 0.8]);
      for (let i = 0; i < rates.length; i++) {
        const p = pan(-0.75 + i * 0.5);
        p.connect(mix);
        const rumble = layer(p, 0.05, noise('brown'), filter('lowpass', 250 + i * 35, 0.6));
        lfo(rates[i], 0.04, rumble.gain);
        const swish = layer(p, 0.006, noise('white'), filter('bandpass', 850 + i * 90, 0.8));
        lfo(rates[i] * 2, 0.005, swish.gain);
      }
      // The sock landing: one shared soft thump, triggered as each drum's phase wraps.
      const sock = gain(0);
      layer(sock, 1, osc('sine', 62));
      layer(sock, 0.6, noise('brown'), filter('lowpass', 180, 0.7));
      sock.connect(mix);
      const whirr = osc('sawtooth', 148);
      lfo(5.3, 1.5, whirr.frequency);
      layer(mix, 0.011, whirr, filter('lowpass', 500, 0.7));
      layer(mix, 0.009, noise('white'), filter('bandpass', 1100, 0.9));
      const buzz = ballast(mix, 0.009);

      let dripIn = rndIn(E.drip);
      let flickIn = rndIn(E.flicker);
      return function tick(dt) {
        const t = ctx.currentTime + 0.02;
        for (let i = 0; i < rates.length; i++) {
          phases[i] += dt * rates[i];
          if (phases[i] >= 1) {
            phases[i] -= Math.floor(phases[i]);
            hit(sock.gain, t, 0.035, 0.01, 0.16);
          }
        }
        dripIn -= dt;
        if (dripIn <= 0) {
          dripIn = rndIn(E.drip);
          const f = rnd(1100, 1700);
          tone(mix, { f, f2: f * 0.55, glide: 0.05, t, a: 0.002, d: 0.09, level: 0.02 });
          tone(mix, { f: f * 1.5, t: t + 0.06, a: 0.002, d: 0.06, level: 0.008 });
        }
        flickIn -= dt;
        if (flickIn <= 0) {
          flickIn = rndIn(E.flicker);
          flicker(mix, buzz, t);
        }
      };
    },

    /** Huge tunnel air resonating on root and fifth, distant rail ring, PA chimes that never resolve. */
    platform(mix) {
      const E = CONFIG.events;
      const air = layer(mix, 0.2, noise('brown'), filter('lowpass', 180, 0.5));
      lfo(0.045, 0.07, air.gain);
      const mid = layer(mix, 0.03, noise('brown'), filter('bandpass', 480, 0.6));
      lfo(0.08, 0.015, mid.gain);
      layer(mix, 0.05, noise('white'), filter('bandpass', st(0), 9));
      const fifth = layer(mix, 0.028, noise('white'), filter('bandpass', st(7), 11));
      lfo(0.03, 0.02, fifth.gain);
      layer(mix, 0.018, osc('sine', 50));
      const train = layer(mix, 0, noise('brown'), filter('lowpass', 90, 0.7));

      let ringIn = rnd(4, 12);
      let paIn = rnd(12, 30);
      let trainIn = rnd(20, 60);
      return function tick(dt) {
        const t = ctx.currentTime + 0.03;
        ringIn -= dt;
        if (ringIn <= 0) {
          ringIn = rndIn(E.railRing);
          const k = rnd(0.96, 1.04);
          for (let i = 0; i < 3; i++) {
            const f = RAIL_PARTIALS[(Math.random() * RAIL_PARTIALS.length) | 0] * k;
            tone(mix, { f, t: t + i * rnd(0.02, 0.09), a: 0.004, d: rnd(2, 3.5), level: rnd(0.004, 0.009) });
          }
        }
        paIn -= dt;
        if (paIn <= 0) {
          paIn = rndIn(E.paChime);
          const phrase = PA_PHRASES[(Math.random() * PA_PHRASES.length) | 0];
          burst(mix, { type: 'bandpass', f: 2400, q: 0.7, t, a: 0.08, d: phrase.length * 0.7 + 0.8, level: 0.004 });
          for (let i = 0; i < phrase.length; i++) {
            const at = t + 0.25 + i * 0.72;
            tone(mix, { f: st(phrase[i]), t: at, a: 0.01, d: 2.2, level: 0.026 });
            tone(mix, { f: st(phrase[i]) * 2, type: 'triangle', t: at, a: 0.01, d: 0.9, level: 0.005 });
          }
        }
        trainIn -= dt;
        if (trainIn <= 0) {
          trainIn = rndIn(E.train);
          swell(train.gain, t, 0.24, 6, 1.5, 9);
        }
      };
    },

    /** Chiller compressors beating against each other, bright ceiling hum, a two-note door chime. */
    konbini(mix) {
      const E = CONFIG.events;
      const chill = gain(1);
      layer(chill, 0.03, osc('sine', 50));
      layer(chill, 0.028, osc('sine', 100));
      const lp = filter('lowpass', 320, 0.7);
      chain(osc('sawtooth', 99.5), lp);
      chain(osc('sawtooth', 100.4), lp);
      chain(lp, gain(0.02), chill);
      layer(chill, 0.08, noise('brown'), filter('bandpass', 240, 0.8));
      lfo(0.03, 0.22, chill.gain);
      chill.connect(mix);
      layer(mix, 0.004, noise('white'), filter('highpass', 4500, 0.5));
      layer(mix, 0.01, osc('sine', st(12)));
      layer(mix, 0.005, osc('sine', st(24)));
      const fifth = layer(mix, 0.004, osc('triangle', st(19)));
      lfo(0.05, 0.003, fifth.gain);
      const buzz = ballast(mix, 0.012);

      let chimeIn = rnd(15, 40);
      let flickIn = rndIn(E.flicker) * 2;
      return function tick(dt) {
        const t = ctx.currentTime + 0.03;
        chimeIn -= dt;
        if (chimeIn <= 0) {
          chimeIn = rndIn(E.doorChime);
          // Ding-dong, a major third falling onto the root: the door opens for nobody.
          bell(mix, st(40), t, 0.03, 1.4);
          bell(mix, st(36), t + 0.46, 0.03, 1.9);
        }
        flickIn -= dt;
        if (flickIn <= 0) {
          flickIn = rndIn(E.flicker) * 2;
          flicker(mix, buzz, t);
        }
      };
    },

    /** Wind, a water tank ringing on the root (comb filter), the city far below, the mast beacon. */
    rooftop(mix) {
      const E = CONFIG.events;
      const windF = filter('bandpass', 380, 0.9);
      const wind = layer(mix, 0.06, noise('white'), windF);
      lfo(0.07, 160, windF.frequency);
      lfo(0.19, 70, windF.frequency);
      lfo(0.05, 0.03, wind.gain);
      lfo(0.13, 0.015, wind.gain);
      const whistleF = filter('bandpass', 1250, 9);
      const whistle = layer(mix, 0.006, noise('white'), whistleF);
      lfo(0.11, 220, whistleF.frequency);
      lfo(0.09, 0.006, whistle.gain);
      const gust = layer(mix, 0, noise('brown'), filter('lowpass', 520, 0.5));
      // Water tank: band-passed low noise through a feedback comb tuned to the root (10 ms = 100 Hz).
      const tankIn = gain(0.22);
      const delay = ctx.createDelay(0.1);
      delay.delayTime.value = 1 / st(0);
      const fb = gain(0.86);
      chain(noise('brown'), filter('bandpass', st(0), 1.5), tankIn, delay);
      chain(delay, filter('lowpass', 1200, 0.5), fb, delay);
      chain(delay, gain(0.05), pan(-0.45), mix);
      // City far below.
      layer(mix, 0.17, noise('brown'), filter('lowpass', 140, 0.5));
      const city = layer(mix, 0.009, osc('sine', st(-5)));
      lfo(0.04, 0.006, city.gain);
      const beacon = layer(mix, 0, osc('sine', st(48)));
      const train = layer(mix, 0, noise('brown'), filter('lowpass', 110, 0.7));

      let gustIn = rnd(4, 12);
      let knockIn = rndIn(E.tankKnock);
      let beaconIn = 1;
      let trainIn = rnd(30, 80);
      return function tick(dt) {
        const t = ctx.currentTime + 0.03;
        gustIn -= dt;
        if (gustIn <= 0) {
          gustIn = rndIn(E.gust);
          swell(gust.gain, t, rnd(0.06, 0.12), rnd(1.5, 3), 0.5, rnd(3, 5));
        }
        knockIn -= dt;
        if (knockIn <= 0) {
          knockIn = rndIn(E.tankKnock);
          // Thermal knock in the steel, rung by the tank's own comb.
          burst(tankIn, { kind: 'brown', type: 'lowpass', f: 400, t, d: 0.05, level: 0.5 });
        }
        beaconIn -= dt;
        if (beaconIn <= 0) {
          beaconIn += E.beacon;
          if (beaconIn < 0) beaconIn = E.beacon;
          hit(beacon.gain, t, 0.005, 0.01, 0.12);
        }
        trainIn -= dt;
        if (trainIn <= 0) {
          trainIn = rndIn(E.train);
          swell(train.gain, t, 0.12, 7, 1, 10);
        }
      };
    },

    /** Almost silent: one chord whose voices drift in and out, passing through all three hues. */
    unnamed(mix) {
      const voices = [0, 7, 14, 15, 18, 26, 31];
      for (let i = 0; i < voices.length; i++) {
        const level = i < 3 ? 0.016 : 0.007;
        const g = gain(level);
        chain(osc('sine', st(voices[i]), -3), g);
        chain(osc('sine', st(voices[i]), 3), g);
        chain(g, pan(((i % 3) - 1) * 0.5), mix);
        lfo(0.011 + i * 0.0047, i % 2 ? -level : level, g.gain);
      }
      layer(mix, 0.03, noise('brown'), filter('lowpass', 200, 0.5));
      return null;
    },
  };

  function ensureBed(id) {
    if (id in beds) return beds[id];
    beds[id] = null;
    if (!BUILDERS[id]) return null;
    try {
      const cfg = CONFIG.places[id];
      const mix = gain(1);
      const main = gain(0);
      const leakLP = filter('lowpass', CONFIG.door.lowpassMin, 0.5);
      const leak = gain(0);
      chain(mix, main, bus);
      chain(main, gain(cfg.send), reverbIn);
      chain(mix, leakLP, leak, bus);
      const bed = { id, cfg, main, leakLP, leak, tick: null, audible: false, leakShown: -1 };
      bed.tick = BUILDERS[id](mix);
      beds[id] = bed;
      bedList.push(bed);
    } catch (e) {
      beds[id] = null;
    }
    return beds[id];
  }

  /** Ramps every built bed to its target for the current place and door state. */
  function applyLevels(seconds, mainsToo) {
    const t = ctx.currentTime;
    const tc = seconds / 3;
    for (let i = 0; i < bedList.length; i++) {
      const b = bedList[i];
      const isPlace = b.id === place;
      const leakAmt = b.id === doorDest && !isPlace ? doorAmount : 0;
      if (mainsToo) {
        b.main.gain.cancelScheduledValues(t);
        b.main.gain.setTargetAtTime(isPlace ? b.cfg.level : 0, t, tc);
      }
      if (mainsToo || Math.abs(leakAmt - b.leakShown) > 0.004) {
        b.leakShown = leakAmt;
        b.leak.gain.setTargetAtTime(leakAmt * CONFIG.door.leakGain * b.cfg.level, t, mainsToo ? tc : 0.04);
        b.leakLP.frequency.setTargetAtTime(CONFIG.door.lowpassMin + CONFIG.door.lowpassRange * leakAmt, t, 0.04);
      }
      b.audible = isPlace || leakAmt > 0.01;
    }
  }

  // ───────────────────────────── one-shots ─────────────────────────────

  function hue(opts) {
    return HUES[opts.hue] || HUES.orange;
  }

  function ensureMicrowave() {
    if (microwave) return microwave;
    const g = gain(0);
    const body = gain(1);
    layer(body, 0.03, osc('sine', 50));
    layer(body, 0.03, osc('sine', 100));
    layer(body, 0.012, osc('sawtooth', 100), filter('lowpass', 400, 0.7));
    layer(body, 0.03, noise('white'), filter('bandpass', 600, 0.7));
    lfo(0.4, 0.12, body.gain); // the turntable
    chain(body, g, bus);
    microwave = g;
    return g;
  }
  function microwaveHum(on, t) {
    if (!on && !microwave) return;
    const g = ensureMicrowave();
    g.gain.cancelScheduledValues(t);
    g.gain.setTargetAtTime(on ? 1 : 0, t, on ? 0.12 : 0.06);
  }

  const SFX = {
    step(o, t) {
      const s = SURFACES[o.surface] || SURFACES.wood;
      const out = sfxOut(o, 1, 0.12);
      stepFoot = 1 - stepFoot;
      const k = rnd(0.88, 1.12) * (stepFoot ? 1.04 : 0.97);
      const lv = rnd(0.7, 1);
      tone(out, { f: s.thud * k, f2: s.thud * k * 0.6, t, a: 0.004, d: 0.09, level: s.thudLevel * lv });
      burst(out, { type: s.type, f: s.f * k, q: s.q, t, a: 0.003, d: s.decay, level: s.level * lv });
      burst(out, { type: s.type, f: s.f * k * 1.3, q: s.q, t: t + rnd(0.04, 0.07), a: 0.004, d: s.decay * 0.8, level: s.level * lv * 0.45 });
    },
    pick(o, t) {
      const out = sfxOut(o, 1, 0.15);
      tone(out, { f: st(26), f2: st(31), glide: 0.07, t, a: 0.006, d: 0.14, level: 0.05 });
      burst(out, { type: 'bandpass', f: 2600, q: 1.2, t, d: 0.03, level: 0.03 });
    },
    place(o, t) {
      const out = sfxOut(o, 1, 0.15);
      tone(out, { f: 165, f2: 92, glide: 0.08, t, a: 0.004, d: 0.14, level: 0.09 });
      burst(out, { type: 'lowpass', f: 700, q: 0.7, t, d: 0.05, level: 0.06 });
      tone(out, { f: st(24), t: t + 0.01, a: 0.004, d: 0.1, level: 0.015 });
    },
    'door-open'(o, t) {
      const out = sfxOut(o, 1, 0.25);
      burst(out, { type: 'bandpass', f: 2200, q: 2, t, d: 0.02, level: 0.07 });
      burst(out, { type: 'bandpass', f: 1300, q: 2, t: t + 0.07, d: 0.03, level: 0.06 });
      tone(out, { f: 140, f2: 90, glide: 0.05, t: t + 0.07, a: 0.003, d: 0.08, level: 0.05 });
      // Creak: a slow saw rising through a narrow, wandering resonance.
      const creakF = filter('bandpass', 850, 9);
      creakF.frequency.setValueAtTime(700, t + 0.15);
      creakF.frequency.linearRampToValueAtTime(1150, t + 0.9);
      chain(creakF, gain(0.6), out);
      const v = tone(creakF, { type: 'sawtooth', f: 84, f2: 132, glide: 0.75, t: t + 0.15, a: 0.2, d: 0.75, level: 0.07 });
      const wob = ctx.createOscillator();
      wob.frequency.value = 11;
      chain(wob, gain(6), v.frequency);
      wob.start(t + 0.15);
      wob.stop(t + 1.2);
    },
    'door-close'(o, t) {
      const out = sfxOut(o, 1, 0.3);
      tone(out, { f: 86, f2: 50, glide: 0.15, t, a: 0.006, d: 0.3, level: 0.16 });
      burst(out, { kind: 'brown', type: 'lowpass', f: 320, q: 0.6, t, a: 0.004, d: 0.14, level: 0.14 });
      burst(out, { type: 'bandpass', f: 1500, q: 2, t: t + 0.03, d: 0.025, level: 0.03 });
    },
    reading(o, t) {
      const h = hue(o);
      const out = sfxOut(o, 0.8, 0.5);
      glass(out, st(h.read[0]), t, 0.04, 0.9);
      glass(out, st(h.read[1]), t + 0.16, 0.045, 1.3);
    },
    'reading-confirm'(o, t) {
      const h = hue(o);
      const out = sfxOut(o, 0.8, 0.5);
      glass(out, st(h.read[0]), t, 0.03, 1.1);
      glass(out, st(h.read[1]), t + 0.03, 0.03, 1.2);
      glass(out, st(h.read[1] + 12), t + 0.09, 0.022, 1.5);
      tone(out, { f: st(h.chord[0] + 12), t, a: 0.03, d: 1.2, level: 0.035 });
      tone(out, { f: st(h.chord[1] + 12), t, a: 0.03, d: 1.2, level: 0.025 });
    },
    'reading-secret'(o, t) {
      const h = hue(o);
      const out = sfxOut(o, 0.7, 0.75);
      // The hue's chord breathing in underneath, as if heard backwards.
      for (let i = 0; i < h.chord.length; i++) {
        tone(out, { f: st(h.chord[i] + 12), t, a: 1.3, d: 1.8, level: 0.012, detune: i % 2 ? 6 : -6 });
      }
      glass(out, st(h.secret[0]), t + 0.1, 0.035, 1.6);
      glass(out, st(h.secret[1]), t + 0.52, 0.035, 1.8);
      glass(out, st(h.secret[2]), t + 1.08, 0.04, 2.6);
      // The last note has a quarter-tone-shy shadow an octave up.
      tone(out, { f: st(h.secret[2] + 12), t: t + 1.3, a: 0.5, d: 2, level: 0.01, detune: -28 });
    },
    cross(o, t) {
      const out = sfxOut(o, 1, 0.3);
      const s = ctx.createBufferSource();
      s.buffer = white;
      s.loop = true;
      const f = filter('bandpass', 300, 0.9);
      f.frequency.setValueAtTime(280, t);
      f.frequency.exponentialRampToValueAtTime(1700, t + 0.28);
      f.frequency.exponentialRampToValueAtTime(220, t + 0.75);
      const g = gain(0);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.26);
      g.gain.setTargetAtTime(0, t + 0.3, 0.12);
      chain(s, f, g, out);
      s.start(t, Math.random() * 3);
      s.stop(t + 1.1);
      tone(out, { f: 62, f2: 38, glide: 0.5, t, a: 0.2, d: 0.6, level: 0.12 }); // pressure in the ears
      tone(out, { f: 900, f2: 210, glide: 0.04, t: t + 0.3, a: 0.002, d: 0.06, level: 0.04 }); // the pop
    },
    'wish-far'(o, t) {
      const out = sfxOut(o, 1, 0);
      tone(out, { f: 112, f2: 84, glide: 0.1, t, a: 0.008, d: 0.16, level: 0.09 });
      burst(out, { kind: 'brown', type: 'lowpass', f: 260, q: 0.5, t, a: 0.005, d: 0.09, level: 0.07 });
    },
    'wish-near'(o, t) {
      // Root's fifth up to the ninth: a question, left open.
      const out = sfxOut(o, 0.8, 0.45);
      glass(out, st(31), t, 0.035, 0.8);
      glass(out, st(38), t + 0.2, 0.035, 1.4);
      tone(out, { f: st(19), t, a: 0.08, d: 1.2, level: 0.02 });
    },
    'wish-granted'(o, t) {
      const out = sfxOut(o, 0.85, 0.6);
      // Warm G add9 swelling through an opening low-pass, then a bell on the root.
      const lp = filter('lowpass', 400, 0.6);
      lp.frequency.setValueAtTime(380, t);
      lp.frequency.exponentialRampToValueAtTime(2600, t + 1.5);
      lp.connect(out);
      const notes = [0, 7, 12, 16, 19, 26];
      for (let i = 0; i < notes.length; i++) {
        const at = t + i * 0.05;
        tone(lp, { type: 'triangle', f: st(notes[i]), t: at, a: 1.2, d: 2.4, level: 0.034, detune: -5 });
        tone(lp, { f: st(notes[i]), t: at, a: 1.2, d: 2.4, level: 0.03, detune: 5 });
      }
      tone(out, { f: 50, t, a: 1.0, d: 2.2, level: 0.05 });
      bell(out, st(36), t + 1.15, 0.06, 2.6);
      bell(out, st(43), t + 1.45, 0.022, 2.2);
    },
    annex(o, t) {
      // A lock giving way in another room: mostly reverb, dulled, then a fifth hanging in the air.
      const lp = filter('lowpass', 900, 0.5);
      lp.connect(sfxOut(o, 0.3, 0.95));
      tone(lp, { f: 74, f2: 48, glide: 0.2, t, a: 0.005, d: 0.35, level: 0.22 });
      burst(lp, { type: 'bandpass', f: 520, q: 5, t, d: 0.18, level: 0.25 });
      burst(lp, { type: 'bandpass', f: 1400, q: 2, t: t + 0.09, d: 0.03, level: 0.1 });
      const out = sfxOut(o, 0.25, 0.9);
      tone(out, { f: st(19), t: t + 0.35, a: 0.25, d: 2.4, level: 0.035 });
      tone(out, { f: st(26), t: t + 0.5, a: 0.3, d: 2.6, level: 0.028 });
    },
    'microwave-start'(o, t) {
      const out = sfxOut(o, 1, 0.1);
      tone(out, { f: st(48), t, a: 0.004, d: 0.12, level: 0.035 });
      tone(out, { f: 120, f2: 80, glide: 0.06, t: t + 0.14, a: 0.004, d: 0.1, level: 0.06 });
      burst(out, { type: 'bandpass', f: 1100, q: 1.5, t: t + 0.14, d: 0.03, level: 0.04 });
      if (o.loop !== false) microwaveHum(true, t + 0.18);
    },
    'microwave-loop-stop'(o, t) {
      microwaveHum(false, t);
    },
    'microwave-ding'(o, t) {
      microwaveHum(false, t);
      const out = sfxOut(o, 0.9, 0.35);
      bell(out, st(48), t + 0.12, 0.05, 1.8);
      burst(out, { type: 'bandpass', f: 3000, q: 2, t: t + 0.12, d: 0.015, level: 0.02 });
    },
    postcard(o, t) {
      const out = sfxOut(o, 1, 0.12);
      burst(out, { type: 'highpass', f: 3000, q: 0.7, t, d: 0.012, level: 0.07 });
      tone(out, { f: 180, f2: 110, glide: 0.03, t, a: 0.002, d: 0.05, level: 0.05 });
      burst(out, { type: 'highpass', f: 2400, q: 0.7, t: t + 0.07, d: 0.018, level: 0.05 });
      // Paper sliding out, in three small catches.
      for (let i = 0; i < 3; i++) {
        burst(out, { type: 'bandpass', f: 2600 + i * 700, f2: 4800, q: 0.8, t: t + 0.24 + i * 0.09, a: 0.02, d: 0.12, level: 0.03 });
      }
    },
    ui(o, t) {
      const out = sfxOut(o, 1, 0);
      tone(out, { f: st(43), t, a: 0.002, d: 0.035, level: 0.03 });
    },
  };

  // ───────────────────────────── public API ─────────────────────────────

  return {
    /** Creates or resumes the AudioContext. Call from a user gesture; safe to call repeatedly. */
    start() {
      if (failed) return;
      try {
        if (!ctx) {
          if (!AC) {
            failed = true;
            return;
          }
          ctx = new AC();
          buildCore();
          ready = true;
          if (place) ensureBed(place);
          if (doorDest && doorAmount > 0) ensureBed(doorDest);
          applyLevels(CONFIG.fade.normal, true);
        }
        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
          const p = ctx.resume();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch (e) {
        failed = true;
        ready = false;
        ctx = null;
      }
    },

    /** Crossfades to a place's ambience bed. Unknown ids are ignored. */
    setPlace(id, opts) {
      if (PLACE_IDS.indexOf(id) < 0 || id === place) return;
      place = id;
      if (!ready) return;
      try {
        ensureBed(id);
        applyLevels(opts && opts.immediate ? CONFIG.fade.immediate : CONFIG.fade.normal, true);
      } catch (e) {
        /* audio must never break the game */
      }
    },

    /** Lets destId's bed leak through the front door, low-passed; amount 0 is silent. */
    setDoorOpen(amount, destId) {
      const a = amount > 0 ? (amount < 1 ? amount : 1) : 0;
      const dest = PLACE_IDS.indexOf(destId) >= 0 ? destId : doorDest;
      if (a === doorAmount && dest === doorDest) return;
      const destChanged = dest !== doorDest;
      doorAmount = a;
      doorDest = dest;
      if (!ready) return;
      try {
        if (a > 0 && dest) ensureBed(dest);
        if (destChanged) for (let i = 0; i < bedList.length; i++) bedList[i].leakShown = -1;
        applyLevels(CONFIG.fade.immediate, false);
      } catch (e) {
        /* ignore */
      }
    },

    /** Plays a one-shot by name; unknown names are ignored. */
    sfx(name, opts) {
      if (!ready || !Object.prototype.hasOwnProperty.call(SFX, name)) return;
      try {
        SFX[name](opts || EMPTY, ctx.currentTime + 0.005);
      } catch (e) {
        /* ignore */
      }
    },

    /** Mutes or unmutes everything with a short ramp. */
    setMuted(value) {
      muted = !!value;
      if (!ready) return;
      try {
        muteGain.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.03);
      } catch (e) {
        /* ignore */
      }
    },

    get muted() {
      return muted;
    },

    /** Per-frame tick: advances the slow random events of whichever beds are audible. */
    update(dt) {
      if (!ready || ctx.state !== 'running' || !(dt > 0)) return;
      const step = dt > 0.25 ? 0.25 : dt;
      try {
        for (let i = 0; i < bedList.length; i++) {
          const b = bedList[i];
          if (b.audible && b.tick) b.tick(step);
        }
      } catch (e) {
        /* ignore */
      }
    },
  };
}
