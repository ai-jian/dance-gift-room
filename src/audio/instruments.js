/**
 * The band: every sound in the game is built here from oscillators, noise and
 * filters. Nothing is sampled or recorded.
 *
 * Each instrument is a function `(ctx, out, t, o)` that builds a few Web Audio
 * nodes, schedules them to play at time `t` into `out`, and lets them clean
 * themselves up. `ctx` may be a live AudioContext or an OfflineAudioContext.
 *
 * Common options (`o`): `midi` or `freq` (pitch), `vel` 0–1 (how hard),
 * `dur` seconds (how long a held note lasts).
 *
 * Implements design/audio/audio-direction.md, "Palette".
 */
import { mtof } from './theory.js';

const noiseCache = new WeakMap();

/** Two seconds of white noise, made once per audio context (same every time). */
export function noiseBuffer(ctx) {
  let buf = noiseCache.get(ctx);
  if (!buf) {
    const len = Math.floor(ctx.sampleRate * 2);
    buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let seed = 22222;
    for (let i = 0; i < len; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      d[i] = (seed / 0x7fffffff) * 2 - 1;
    }
    noiseCache.set(ctx, buf);
  }
  return buf;
}

const hz = (o) => o.freq ?? mtof(o.midi ?? 60);
const SILENT = 0.0001;

/** A gain node that rises fast and dies away: the shape of every struck or plucked sound. */
function perc(ctx, out, t, peak, attack, decay) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(Math.max(SILENT, peak * 0.001), t + attack + decay);
  g.gain.linearRampToValueAtTime(0, t + attack + decay + 0.01);
  g.connect(out);
  return g;
}

/** A gain node for a held note: attack, fall to a sustain level, release after `dur`. Returns the node and when it is silent. */
function held(ctx, out, t, dur, peak, { a = 0.01, d = 0.1, s = 0.7, r = 0.1 } = {}) {
  const g = ctx.createGain();
  const hold = Math.max(dur, a + 0.01);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setTargetAtTime(peak * s, t + a, d / 3);
  g.gain.setTargetAtTime(0, t + hold, r / 4);
  g.connect(out);
  return { g, end: t + hold + r * 1.6 };
}

function osc(ctx, type, freq, t, end, dest, detune = 0) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (detune) o.detune.setValueAtTime(detune, t);
  o.connect(dest);
  o.start(t);
  o.stop(end);
  return o;
}

function filter(ctx, type, freq, q = 0.7) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

/** A burst of filtered noise. `offset` picks which part of the noise, so repeated hits differ slightly yet repeatably. */
function noise(ctx, dest, t, dur, offset = 0) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  src.loop = true;
  src.connect(dest);
  src.start(t, offset % 1.9);
  src.stop(t + dur + 0.02);
  return src;
}

/** Two-operator FM: a sine whose pitch is wobbled by another sine `ratio` times higher, by `index` (falling to `indexEnd` over `indexDecay` s). */
function fm(ctx, dest, t, end, freq, ratio, index, indexEnd, indexDecay) {
  const car = osc(ctx, 'sine', freq, t, end, dest);
  const mod = ctx.createOscillator();
  mod.frequency.setValueAtTime(Math.min(freq * ratio, ctx.sampleRate * 0.45), t); // above Nyquist it only aliases
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(index * freq, t);
  depth.gain.exponentialRampToValueAtTime(Math.max(SILENT, indexEnd * freq), t + indexDecay);
  mod.connect(depth).connect(car.frequency);
  mod.start(t);
  mod.stop(end);
  return car;
}

// ───────────────────────── Drums and percussion ─────────────────────────

/** Bass drum. `o.tone` start pitch, `o.low` end pitch, `o.decay`, `o.click` amount of beater click. */
function kick(ctx, out, t, o) {
  const { vel = 0.8, tone = 150, low = 46, decay = 0.28, click = 0.3 } = o;
  const g = perc(ctx, out, t, vel, 0.002, decay);
  const body = osc(ctx, 'sine', tone, t, t + decay + 0.05, g);
  body.frequency.exponentialRampToValueAtTime(low, t + 0.09);
  if (click > 0) {
    const cg = perc(ctx, out, t, vel * click, 0.001, 0.018);
    const f = filter(ctx, 'bandpass', 2800, 0.8);
    f.connect(cg);
    noise(ctx, f, t, 0.03, t * 7);
  }
}

/** Snare drum: a short tuned thump under a burst of bright noise. */
function snare(ctx, out, t, o) {
  const { vel = 0.8, tone = 190, decay = 0.16, bright = 1800 } = o;
  const bg = perc(ctx, out, t, vel * 0.5, 0.001, 0.09);
  const b = osc(ctx, 'triangle', tone, t, t + 0.12, bg);
  b.frequency.exponentialRampToValueAtTime(tone * 0.75, t + 0.08);
  const ng = perc(ctx, out, t, vel * 0.7, 0.001, decay);
  const f = filter(ctx, 'highpass', bright, 0.6);
  f.connect(ng);
  noise(ctx, f, t, decay + 0.02, t * 3);
}

/** Hand clap: three quick slaps and a tail. */
function clap(ctx, out, t, o) {
  const { vel = 0.8, decay = 0.16, tone = 1300 } = o;
  const f = filter(ctx, 'bandpass', tone, 1.1);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  for (let i = 0; i < 3; i++) {
    const at = t + i * 0.011;
    g.gain.setValueAtTime(vel * 0.9, at);
    g.gain.exponentialRampToValueAtTime(vel * 0.15, at + 0.009);
  }
  g.gain.setValueAtTime(vel, t + 0.033);
  g.gain.exponentialRampToValueAtTime(SILENT, t + 0.033 + decay);
  f.connect(g).connect(out);
  noise(ctx, f, t, decay + 0.06, t * 5);
}

/** Finger snap: tighter and higher than a clap. */
function snap(ctx, out, t, o) {
  const { vel = 0.7 } = o;
  const f = filter(ctx, 'bandpass', 2400, 2.2);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vel * 0.5, t);
  g.gain.exponentialRampToValueAtTime(vel * 0.05, t + 0.006);
  g.gain.setValueAtTime(vel, t + 0.012);
  g.gain.exponentialRampToValueAtTime(SILENT, t + 0.09);
  f.connect(g).connect(out);
  noise(ctx, f, t, 0.11, t * 9);
}

/** Hi-hat. `o.open` true for the long sizzle. */
function hat(ctx, out, t, o) {
  const { vel = 0.5, open = false, tone = 8200 } = o;
  const decay = o.decay ?? (open ? 0.28 : 0.045);
  const g = perc(ctx, out, t, vel * 0.55, 0.001, decay);
  const hp = filter(ctx, 'highpass', tone, 0.8);
  const peak = filter(ctx, 'peaking', 10500, 1.5);
  peak.gain.value = 6;
  hp.connect(peak).connect(g);
  noise(ctx, hp, t, decay + 0.02, t * 11);
}

/** Shaker: a soft swish. */
function shaker(ctx, out, t, o) {
  const { vel = 0.5, tone = 5600 } = o;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.45, t + 0.014);
  g.gain.exponentialRampToValueAtTime(SILENT, t + 0.075);
  const f = filter(ctx, 'bandpass', tone, 1.4);
  f.connect(g).connect(out);
  noise(ctx, f, t, 0.09, t * 13);
}

/** Tambourine: jingles ringing over a slap. */
function tamb(ctx, out, t, o) {
  const { vel = 0.5 } = o;
  const g = perc(ctx, out, t, vel * 0.5, 0.002, 0.16);
  const f = filter(ctx, 'highpass', 6800, 0.9);
  const trem = ctx.createGain();
  trem.gain.value = 0.7;
  const depth = ctx.createGain();
  depth.gain.value = 0.3;
  depth.connect(trem.gain);
  osc(ctx, 'sine', 38, t, t + 0.2, depth);
  f.connect(trem).connect(g);
  noise(ctx, f, t, 0.18, t * 17);
}

/** Rim click / wood block: a dry, pitched knock. */
function rim(ctx, out, t, o) {
  const { vel = 0.6, tone = 1150, decay = 0.035 } = o;
  const g = perc(ctx, out, t, vel * 0.6, 0.0008, decay);
  const f = filter(ctx, 'bandpass', tone, 4);
  f.connect(g);
  osc(ctx, 'triangle', tone, t, t + decay + 0.03, f);
  osc(ctx, 'sine', tone * 1.48, t, t + decay + 0.03, f);
}

/** Conga / bongo: a hand drum with a little pitch drop. */
function conga(ctx, out, t, o) {
  const { vel = 0.7, decay = 0.18 } = o;
  const f0 = hz({ midi: 55, ...o });
  const g = perc(ctx, out, t, vel * 0.7, 0.002, decay);
  const b = osc(ctx, 'sine', f0 * 1.25, t, t + decay + 0.04, g);
  b.frequency.exponentialRampToValueAtTime(f0, t + 0.03);
  const sg = perc(ctx, out, t, vel * 0.18, 0.001, 0.02);
  const f = filter(ctx, 'bandpass', 3200, 1);
  f.connect(sg);
  noise(ctx, f, t, 0.03, t * 19);
}

/** Tom: a deep, round drum for fills. */
function tom(ctx, out, t, o) {
  const { vel = 0.7, decay = 0.26 } = o;
  const f0 = hz({ midi: 48, ...o });
  const g = perc(ctx, out, t, vel * 0.8, 0.002, decay);
  const up = o.rise ?? 0;
  const b = osc(ctx, 'sine', up ? f0 : f0 * 1.6, t, t + decay + 0.04, g);
  // `o.rise` (a ratio above 1) makes the drum fall upward instead: the zero-gravity tom.
  b.frequency.exponentialRampToValueAtTime(up ? f0 * up : f0, t + (up ? decay * 0.8 : 0.07));
}

/** Cowbell: two clashing square waves through a narrow filter. */
function cowbell(ctx, out, t, o) {
  const { vel = 0.5, decay = 0.2 } = o;
  const g = perc(ctx, out, t, vel * 0.3, 0.001, decay);
  const f = filter(ctx, 'bandpass', 1500, 2.5);
  f.connect(g);
  osc(ctx, 'square', 545, t, t + decay + 0.03, f);
  osc(ctx, 'square', 815, t, t + decay + 0.03, f);
}

/** Crash cymbal: a long wash of bright noise. */
function crash(ctx, out, t, o) {
  const { vel = 0.6, decay = 1.4 } = o;
  const g = perc(ctx, out, t, vel * 0.5, 0.002, decay);
  const hp = filter(ctx, 'highpass', 4200, 0.5);
  const bp = filter(ctx, 'peaking', 7500, 0.8);
  bp.gain.value = 5;
  hp.connect(bp).connect(g);
  noise(ctx, hp, t, decay + 0.03, t * 23);
}

/** Teacup tapped with a spoon (cozy): a tiny glassy ping. */
function cup(ctx, out, t, o) {
  const { vel = 0.5, decay = 0.22 } = o;
  const f0 = hz({ midi: 91, ...o });
  osc(ctx, 'sine', f0, t, t + decay + 0.03, perc(ctx, out, t, vel * 0.32, 0.001, decay));
  osc(ctx, 'sine', f0 * 2.76, t, t + decay * 0.5 + 0.03, perc(ctx, out, t, vel * 0.1, 0.001, decay * 0.45));
  const cg = perc(ctx, out, t, vel * 0.12, 0.0005, 0.008);
  const f = filter(ctx, 'highpass', 5000, 0.7);
  f.connect(cg);
  noise(ctx, f, t, 0.012, t * 29);
}

/** Disco "pew" drum: a tom whose pitch dives. */
function pew(ctx, out, t, o) {
  const { vel = 0.6, from = 1500, to = 180, decay = 0.22 } = o;
  const g = perc(ctx, out, t, vel * 0.42, 0.002, decay);
  const b = osc(ctx, 'sine', from, t, t + decay + 0.04, g);
  b.frequency.exponentialRampToValueAtTime(to, t + decay * 0.8);
}

/** Bubble (ocean): a blip whose pitch rises, like air escaping upward. */
function bubble(ctx, out, t, o) {
  const { vel = 0.5, rise = 2.2, decay = 0.07 } = o;
  const f0 = hz({ midi: 79, ...o });
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.5, t + 0.006);
  g.gain.exponentialRampToValueAtTime(SILENT, t + decay);
  g.connect(out);
  const b = osc(ctx, 'sine', f0, t, t + decay + 0.02, g);
  b.frequency.exponentialRampToValueAtTime(f0 * rise, t + decay);
}

/** Sonar ping (ocean): one clear note that hangs in the water. */
function sonar(ctx, out, t, o) {
  const { vel = 0.5, decay = 0.9 } = o;
  const f0 = hz({ midi: 88, ...o });
  osc(ctx, 'sine', f0, t, t + decay + 0.03, perc(ctx, out, t, vel * 0.3, 0.004, decay));
  osc(ctx, 'sine', f0 * 2.01, t, t + decay * 0.4, perc(ctx, out, t, vel * 0.06, 0.004, decay * 0.3));
}

/** Twinkle (starlight): a tiny star, two glassy partials. */
function twinkle(ctx, out, t, o) {
  const { vel = 0.4, decay = 0.5 } = o;
  const f0 = hz({ midi: 96, ...o });
  osc(ctx, 'sine', f0, t, t + decay + 0.03, perc(ctx, out, t, vel * 0.22, 0.002, decay));
  osc(ctx, 'sine', f0 * 3.01, t, t + decay * 0.4, perc(ctx, out, t, vel * 0.05, 0.002, decay * 0.3));
}

/** A rising or falling whoosh of filtered noise. `o.from`/`o.to` filter sweep in Hz over `o.dur`. */
function whoosh(ctx, out, t, o) {
  const { vel = 0.5, dur = 1, from = 300, to = 6000, q = 1.2, fadeOut = 0.08 } = o;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.4, t + dur * (o.swell ?? 0.9));
  g.gain.linearRampToValueAtTime(0, t + dur + fadeOut);
  const f = filter(ctx, 'bandpass', from, q);
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  f.connect(g).connect(out);
  noise(ctx, f, t, dur + fadeOut, t * 31);
}

// ───────────────────────────── Bass ─────────────────────────────

/** Round sub bass with a touch of second harmonic so it is heard on small speakers. `o.glideFrom` slides in from another pitch. */
function bassSub(ctx, out, t, o) {
  const { vel = 0.8, dur = 0.25 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.5, { a: 0.008, d: 0.12, s: 0.8, r: 0.08 });
  const a = osc(ctx, 'sine', f0, t, end, g);
  const h = ctx.createGain();
  h.gain.value = 0.28;
  h.connect(g);
  const b = osc(ctx, 'triangle', f0 * 2, t, end, h);
  if (o.glideFrom) {
    const from = mtof(o.glideFrom);
    a.frequency.setValueAtTime(from, t);
    a.frequency.exponentialRampToValueAtTime(f0, t + 0.09);
    b.frequency.setValueAtTime(from * 2, t);
    b.frequency.exponentialRampToValueAtTime(f0 * 2, t + 0.09);
  }
}

/** Disco bass: a sawtooth with a filter that opens on every note. */
function bassSaw(ctx, out, t, o) {
  const { vel = 0.8, dur = 0.18, cutoff = 900 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.34, { a: 0.004, d: 0.1, s: 0.6, r: 0.05 });
  const f = filter(ctx, 'lowpass', cutoff, 3);
  f.frequency.setValueAtTime(cutoff * 2.4, t);
  f.frequency.exponentialRampToValueAtTime(cutoff * 0.6, t + 0.14);
  f.connect(g);
  osc(ctx, 'sawtooth', f0, t, end, f);
  const sub = ctx.createGain();
  sub.gain.value = 0.7;
  sub.connect(g);
  osc(ctx, 'sine', f0, t, end, sub);
}

/** Tuba-ish "boop" bass (cozy): soft start, a small scoop up to the note. */
function bassTuba(ctx, out, t, o) {
  const { vel = 0.8, dur = 0.2 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.42, { a: 0.018, d: 0.15, s: 0.65, r: 0.07 });
  const f = filter(ctx, 'lowpass', 520, 1.2);
  f.frequency.setValueAtTime(900, t);
  f.frequency.exponentialRampToValueAtTime(420, t + 0.12);
  f.connect(g);
  const a = osc(ctx, 'sawtooth', f0 * 0.94, t, end, f);
  a.frequency.exponentialRampToValueAtTime(f0, t + 0.035);
  const sub = ctx.createGain();
  sub.gain.value = 0.8;
  sub.connect(g);
  osc(ctx, 'sine', f0, t, end, sub);
}

// ───────────────────────────── Keys, plucks, pads ─────────────────────────────

/** Electric piano: warm FM body with a bell-like "tine" on the attack. */
function epiano(ctx, out, t, o) {
  const { vel = 0.7, dur = 0.4 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.3, { a: 0.004, d: 0.5, s: 0.35, r: 0.25 });
  fm(ctx, g, t, end, f0, 1, 0.9 + vel, 0.15, 0.35);
  const tg = perc(ctx, out, t, vel * 0.07, 0.002, 0.12);
  fm(ctx, tg, t, t + 0.16, f0 * 2, 7, 1.2, 0.05, 0.06);
}

/** Ukulele-like pluck (cozy): bright at the start, quickly mellow. */
function pluck(ctx, out, t, o) {
  const { vel = 0.7, decay = 0.45, bright = 3600 } = o;
  const f0 = hz(o);
  const g = perc(ctx, out, t, vel * 0.3, 0.002, decay);
  const f = filter(ctx, 'lowpass', bright, 1.5);
  f.frequency.setValueAtTime(bright, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(500, f0 * 1.5), t + decay * 0.4);
  f.connect(g);
  osc(ctx, 'triangle', f0, t, t + decay + 0.03, f);
  const sg = ctx.createGain();
  sg.gain.value = 0.35;
  sg.connect(f);
  osc(ctx, 'sawtooth', f0, t, t + decay + 0.03, sg, 4);
}

/** Muted funk guitar "chick" (disco): a short scratch with a wah. */
function chick(ctx, out, t, o) {
  const { vel = 0.6, decay = 0.07 } = o;
  const f0 = hz(o);
  const g = perc(ctx, out, t, vel * 0.26, 0.002, decay);
  const f = filter(ctx, 'bandpass', 900, 2.2);
  f.frequency.setValueAtTime(o.wah ?? 900, t);
  f.frequency.exponentialRampToValueAtTime((o.wah ?? 900) * 2.6, t + decay);
  f.connect(g);
  osc(ctx, 'sawtooth', f0, t, t + decay + 0.03, f);
  osc(ctx, 'square', f0 * 2, t, t + decay + 0.03, f, 5);
}

/** String section: three detuned saws. Short `dur` gives a disco stab, long a bed. */
function strings(ctx, out, t, o) {
  const { vel = 0.6, dur = 0.3, attack = 0.03, release = 0.18, bright = 4200 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.12, { a: attack, d: 0.3, s: 0.85, r: release });
  const hp = filter(ctx, 'highpass', 240, 0.5);
  const lp = filter(ctx, 'lowpass', bright, 0.6);
  hp.connect(lp).connect(g);
  osc(ctx, 'sawtooth', f0, t, end, hp, -9);
  osc(ctx, 'sawtooth', f0, t, end, hp, 8);
  osc(ctx, 'sawtooth', f0 * 2, t, end, hp, 3);
}

/** Soft pad: slow, dark and wide. */
function pad(ctx, out, t, o) {
  const { vel = 0.6, dur = 1.5, attack = 0.35, release = 0.9, bright = 1400 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.11, { a: attack, d: 0.5, s: 0.9, r: release });
  const lp = filter(ctx, 'lowpass', bright, 0.8);
  lp.frequency.setValueAtTime(bright * 0.6, t);
  lp.frequency.linearRampToValueAtTime(bright, t + attack * 1.5);
  lp.connect(g);
  osc(ctx, 'sawtooth', f0, t, end, lp, -7);
  osc(ctx, 'sawtooth', f0, t, end, lp, 7);
  const sg = ctx.createGain();
  sg.gain.value = 0.5;
  sg.connect(g);
  osc(ctx, 'sine', f0, t, end, sg);
}

/** Steel pan (ocean): a bright FM "bong" with a shimmering overtone. */
function steelpan(ctx, out, t, o) {
  const { vel = 0.7, decay = 0.55 } = o;
  const f0 = hz(o);
  const g = perc(ctx, out, t, vel * 0.3, 0.003, decay);
  fm(ctx, g, t, t + decay + 0.03, f0, 2, 1.6 * (0.6 + vel * 0.6), 0.25, 0.16);
  const og = perc(ctx, out, t, vel * 0.07, 0.003, decay * 0.45);
  osc(ctx, 'sine', f0 * 3.98, t, t + decay * 0.5, og);
}

/** Marimba: woody knock, short. */
function marimba(ctx, out, t, o) {
  const { vel = 0.7, decay = 0.32 } = o;
  const f0 = hz(o);
  const g = perc(ctx, out, t, vel * 0.34, 0.002, decay);
  fm(ctx, g, t, t + decay + 0.03, f0, 3.5, 1.4, 0.02, 0.035);
  osc(ctx, 'sine', f0 * 4, t, t + 0.08, perc(ctx, out, t, vel * 0.05, 0.001, 0.05));
}

/** Glockenspiel / music-box bell. */
function bell(ctx, out, t, o) {
  const { vel = 0.6, decay = 0.9 } = o;
  const f0 = hz(o);
  osc(ctx, 'sine', f0, t, t + decay + 0.03, perc(ctx, out, t, vel * 0.24, 0.002, decay));
  osc(ctx, 'sine', f0 * 2.76, t, t + decay * 0.55, perc(ctx, out, t, vel * 0.08, 0.002, decay * 0.5));
  osc(ctx, 'sine', f0 * 5.4, t, t + decay * 0.3, perc(ctx, out, t, vel * 0.035, 0.001, decay * 0.25));
}

/** Synth arpeggio note: a square wave through a filter that snaps shut. */
function arp(ctx, out, t, o) {
  const { vel = 0.6, decay = 0.2, bright = 2600 } = o;
  const f0 = hz(o);
  const g = perc(ctx, out, t, vel * 0.16, 0.003, decay);
  const f = filter(ctx, 'lowpass', bright, 3.5);
  f.frequency.setValueAtTime(bright, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(300, bright * 0.25), t + decay);
  f.connect(g);
  osc(ctx, 'square', f0, t, t + decay + 0.03, f);
  osc(ctx, 'sawtooth', f0, t, t + decay + 0.03, f, 9);
}

/** Whistled melody (cozy): a pure tone that scoops up, then wobbles, with a little breath. */
function whistle(ctx, out, t, o) {
  const { vel = 0.7, dur = 0.3 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.2, { a: 0.035, d: 0.1, s: 0.85, r: 0.09 });
  const a = osc(ctx, 'sine', f0 * 0.965, t, end, g);
  a.frequency.exponentialRampToValueAtTime(f0, t + 0.05);
  const vib = ctx.createOscillator();
  vib.frequency.value = 5.6;
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(0, t);
  depth.gain.setValueAtTime(0, t + 0.12);
  depth.gain.linearRampToValueAtTime(f0 * 0.008, t + 0.3);
  vib.connect(depth).connect(a.frequency);
  vib.start(t);
  vib.stop(end);
  const bg = ctx.createGain();
  bg.gain.value = 0.5;
  const bf = filter(ctx, 'bandpass', f0 * 2, 3);
  bf.connect(bg).connect(g);
  noise(ctx, bf, t, end - t, t * 37);
}

/** Theremin (starlight): slides from the previous note (`o.glideFrom`), wide slow vibrato. */
function theremin(ctx, out, t, o) {
  const { vel = 0.7, dur = 0.5, glide = 0.14 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.17, { a: 0.07, d: 0.2, s: 0.9, r: 0.3 });
  const lp = filter(ctx, 'lowpass', 3200, 0.5);
  lp.connect(g);
  const a = osc(ctx, 'sine', f0, t, end, lp);
  const h = ctx.createGain();
  h.gain.value = 0.16;
  h.connect(lp);
  const b = osc(ctx, 'triangle', f0 * 2, t, end, h);
  if (o.glideFrom) {
    const from = mtof(o.glideFrom);
    for (const [node, k] of [[a, 1], [b, 2]]) {
      node.frequency.setValueAtTime(from * k, t);
      node.frequency.exponentialRampToValueAtTime(f0 * k, t + glide);
    }
  }
  const vib = ctx.createOscillator();
  vib.frequency.value = 5;
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(0, t);
  depth.gain.linearRampToValueAtTime(f0 * 0.011, t + 0.35);
  vib.connect(depth);
  depth.connect(a.frequency);
  vib.start(t);
  vib.stop(end);
}

/** Disco lead: saw and square in unison, vibrato arriving late on long notes. */
function lead(ctx, out, t, o) {
  const { vel = 0.7, dur = 0.3, bright = 3000 } = o;
  const f0 = hz(o);
  const { g, end } = held(ctx, out, t, dur, vel * 0.15, { a: 0.012, d: 0.2, s: 0.75, r: 0.12 });
  const lp = filter(ctx, 'lowpass', bright, 1.2);
  lp.connect(g);
  const a = osc(ctx, 'sawtooth', f0, t, end, lp, -5);
  const sq = ctx.createGain();
  sq.gain.value = 0.5;
  sq.connect(lp);
  const b = osc(ctx, 'square', f0, t, end, sq, 5);
  const vib = ctx.createOscillator();
  vib.frequency.value = 5.5;
  const depth = ctx.createGain();
  depth.gain.setValueAtTime(0, t);
  depth.gain.setValueAtTime(0, t + 0.2);
  depth.gain.linearRampToValueAtTime(f0 * 0.009, t + 0.4);
  vib.connect(depth);
  depth.connect(a.frequency);
  depth.connect(b.frequency);
  vib.start(t);
  vib.stop(end);
}

// ───────────────────────────── Voice ─────────────────────────────

/** Formant frequencies (Hz) for five vowels, for a small creature's mouth. */
export const VOWELS = {
  a: [850, 1350, 2900],
  e: [560, 2050, 2900],
  i: [330, 2500, 3300],
  o: [480, 900, 2800],
  u: [350, 760, 2700],
};

/**
 * One sung or spoken syllable from a creature's throat: a buzzy source through
 * three vowel filters.
 *
 * `o.freq`/`o.midi` start pitch; `o.toMidi` (optional) pitch to slide to;
 * `o.bend` shape of the slide: 'up' / 'down' are plain slides, 'bounce' dips
 * and springs back, 'wobble' swings around the note.
 * `o.vowel` and `o.toVowel` (letters of `VOWELS`); `o.size` scales the mouth
 * (>1 = smaller creature, higher formants); `o.breath` 0–1 adds air;
 * `o.cons` 'm' (hum into the vowel), 'b' (pop), 'h' (puff) or '' ;
 * `o.vibrato` 0–1.
 */
function vox(ctx, out, t, o) {
  const { vel = 0.7, dur = 0.18, vowel = 'a', size = 1.2, breath = 0.1, cons = '', vibrato = 0.3, attack = 0.015, release = 0.06 } = o;
  const f0 = hz(o);
  const f1 = o.toMidi != null ? mtof(o.toMidi) : f0;
  const end = t + dur + release * 1.8;
  const g = ctx.createGain();
  const a = cons === 'm' ? attack + 0.03 : attack;
  g.gain.setValueAtTime(0, t);
  if (cons === 'b') {
    g.gain.linearRampToValueAtTime(vel * 0.5, t + 0.004);
    g.gain.setTargetAtTime(vel * 0.36, t + 0.004, 0.02);
  } else {
    g.gain.linearRampToValueAtTime(vel * 0.36, t + a);
  }
  g.gain.setTargetAtTime(0, t + dur, release / 4);
  g.connect(out);

  const src = ctx.createGain();
  const s1 = osc(ctx, 'sawtooth', f0, t, end, src);
  const s2g = ctx.createGain();
  s2g.gain.value = 0.5;
  s2g.connect(src);
  const s2 = osc(ctx, 'square', f0, t, end, s2g, 6);
  for (const s of [s1, s2]) {
    const p = s.frequency;
    if (o.bend === 'bounce') {
      p.setValueAtTime(f0 * 1.12, t);
      p.exponentialRampToValueAtTime(f0 * 0.84, t + dur * 0.35);
      p.exponentialRampToValueAtTime(f1 * 1.06, t + dur * 0.75);
      p.exponentialRampToValueAtTime(f1, t + dur);
    } else if (o.bend === 'wobble') {
      const n = Math.max(2, Math.round(dur / 0.11));
      p.setValueAtTime(f0, t);
      for (let i = 1; i <= n; i++) {
        const k = i / n;
        const centre = f0 * Math.pow(f1 / f0, k);
        p.exponentialRampToValueAtTime(centre * (i % 2 ? 1.14 : 0.9), t + dur * k);
      }
    } else if (f1 !== f0) {
      p.setValueAtTime(f0, t);
      p.setValueAtTime(f0, t + dur * 0.15);
      p.exponentialRampToValueAtTime(f1, t + dur * 0.9);
    }
  }
  if (vibrato > 0 && dur > 0.2) {
    const vib = ctx.createOscillator();
    vib.frequency.value = 6;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(f0 * 0.012 * vibrato, t + 0.2);
    vib.connect(depth);
    depth.connect(s1.frequency);
    depth.connect(s2.frequency);
    vib.start(t);
    vib.stop(end);
  }

  const from = VOWELS[vowel] ?? VOWELS.a;
  const to = VOWELS[o.toVowel] ?? from;
  const gains = [1, 0.55, 0.2];
  const qs = [5, 9, 9];
  for (let i = 0; i < 3; i++) {
    const f = filter(ctx, 'bandpass', from[i] * size, qs[i]);
    const start = cons === 'm' && i === 0 ? 260 * size : from[i] * size;
    f.frequency.setValueAtTime(start, t);
    if (cons === 'm') f.frequency.exponentialRampToValueAtTime(from[i] * size, t + 0.05);
    if (to !== from) f.frequency.exponentialRampToValueAtTime(to[i] * size, t + dur * 0.85);
    const fg = ctx.createGain();
    fg.gain.value = gains[i];
    src.connect(f).connect(fg).connect(g);
  }
  if (breath > 0 || cons === 'h') {
    const bg = ctx.createGain();
    const amount = cons === 'h' ? Math.max(breath, 0.5) : breath;
    bg.gain.setValueAtTime(amount * 1.6, t);
    if (cons === 'h') bg.gain.setTargetAtTime(breath * 1.6, t + 0.03, 0.02);
    const bf = filter(ctx, 'bandpass', from[1] * size, 1.5);
    bf.connect(bg).connect(g);
    noise(ctx, bf, t, end - t, t * 41);
  }
}

/** Every instrument by name. */
export const INSTRUMENTS = {
  kick, snare, clap, snap, hat, shaker, tamb, rim, conga, tom, cowbell, crash, cup, pew, bubble, sonar, twinkle, whoosh,
  bassSub, bassSaw, bassTuba,
  epiano, pluck, chick, strings, pad, steelpan, marimba, bell, arp, lead, whistle, theremin,
  vox,
};

/**
 * Plays one note.
 * @param {BaseAudioContext} ctx
 * @param {AudioNode} out Where the sound goes.
 * @param {keyof typeof INSTRUMENTS} name
 * @param {number} t Audio-clock time to start.
 * @param {object} [o] Options; see the instrument.
 */
export function playNote(ctx, out, name, t, o = {}) {
  const fn = INSTRUMENTS[name];
  if (!fn) throw new Error(`Unknown instrument: ${name}`);
  fn(ctx, out, Math.max(t, ctx.currentTime), o);
}
